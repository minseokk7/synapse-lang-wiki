/**
 * 브라우저 클라이언트 WebAssembly 1.0 Synapse Lang 플레이그라운드 로더
 * - 서버 의존성 0% (정적 /wasm/synapse_playground.wasm 직접 로드)
 * - 선형 메모리 C-ABI: sn_alloc, sn_dealloc, sn_execute, sn_result_ptr, sn_result_len
 */

export const PLAYGROUND_WASM_URL = '/wasm/synapse_playground.wasm';
export const DEFAULT_PLAYGROUND_MAX_STEPS = 500_000;
export const MAX_PLAYGROUND_SOURCE_BYTES = 64 * 1024;
export const MAX_PLAYGROUND_HASH_CHARS = 96 * 1024;

export interface PlaygroundDiagnostic {
  readonly code: string;
  readonly id: string;
  readonly line: number;
  readonly col: number;
  readonly message: string;
  readonly fix: string;
}

export interface PlaygroundTrap {
  readonly exitCode: number;
  readonly code: string;
  readonly line: number;
  readonly message: string;
}

export interface PlaygroundStats {
  readonly steps: number;
  readonly allocs: number;
  readonly frees: number;
  readonly liveBlocks: number;
  readonly islandBytes: number;
  readonly engine: string;
}

export interface PlaygroundSmtWitness {
  readonly kind: string;
  readonly line: number;
  readonly counterexample: number;
  readonly bound: number;
  readonly knownFacts?: readonly string[];
  readonly suggestedContract?: string;
}

export interface PlaygroundResult {
  readonly ok: boolean;
  readonly mode: 'run' | 'verify';
  readonly exitCode: number;
  readonly returnValue: number;
  readonly returnValueStr?: string;
  readonly stdout: string;
  readonly fnCount: number;
  readonly diagnostics: readonly PlaygroundDiagnostic[];
  readonly trap: PlaygroundTrap | null;
  readonly smtWitness?: PlaygroundSmtWitness | null;
  readonly stats: PlaygroundStats;
  readonly elapsedMs: number;
}

export interface PlaygroundRunOptions {
  readonly mode: 'run' | 'verify';
  readonly forbidUnsafe: boolean;
  readonly leakFail: boolean;
  readonly maxSteps?: number;
}

interface WasmExports {
  readonly memory: WebAssembly.Memory;
  readonly sn_alloc: (len: number) => number;
  readonly sn_dealloc: (ptr: number, len: number) => void;
  readonly sn_execute: (
    srcPtr: number,
    srcLen: number,
    mode: number,
    flags: number,
    maxSteps: number
  ) => number;
  readonly sn_result_ptr: () => number;
  readonly sn_result_len: () => number;
}

interface LoadedEngine {
  readonly exports: WasmExports;
  readonly sizeBytes: number;
}

const WASM_ERROR_MESSAGES = {
  loadHttpFailed: (status: number) => `WASM 엔진을 불러오지 못했습니다 (HTTP ${status}).`,
  missingExports:
    'WASM 모듈에서 필수 C-ABI 심볼(sn_alloc/sn_dealloc/sn_execute/sn_result_ptr/sn_result_len/memory)을 찾지 못했습니다.',
  sourceTooLarge: (actual: number, limit: number) =>
    `코드 크기(${actual}B)가 허용 상한(${limit}B)을 초과했습니다.`,
  allocFailed: 'WASM 메모리 할당에 실패했습니다.',
  runtimeTrap:
    'WebAssembly 실행 중 예기치 않은 트랩이 발생하여 엔진 상태를 초기화했습니다. 다시 실행해 주세요.',
  invalidResult:
    'WASM 실행 결과를 해석하지 못해 엔진 상태를 초기화했습니다. 다시 실행해 주세요.'
} as const;

let enginePromise: Promise<LoadedEngine> | null = null;
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

/**
 * 트랩 또는 메모리 이상이 발생한 WASM 싱글톤 인스턴스를 해제해 다음 실행 시 깨끗한 상태로 복구합니다.
 */
export function resetPlaygroundEngine(): void {
  enginePromise = null;
}

export function loadPlaygroundEngine(): Promise<LoadedEngine> {
  if (enginePromise) return enginePromise;

  enginePromise = (async () => {
    try {
      const response = await fetch(PLAYGROUND_WASM_URL);
      if (!response.ok) {
        throw new Error(WASM_ERROR_MESSAGES.loadHttpFailed(response.status));
      }
      const bytes = await response.arrayBuffer();
      const { instance } = await WebAssembly.instantiate(bytes);
      const raw = instance.exports as unknown as WasmExports;
      if (
        typeof raw.sn_alloc !== 'function' ||
        typeof raw.sn_dealloc !== 'function' ||
        typeof raw.sn_execute !== 'function' ||
        typeof raw.sn_result_ptr !== 'function' ||
        typeof raw.sn_result_len !== 'function' ||
        !raw.memory
      ) {
        throw new Error(WASM_ERROR_MESSAGES.missingExports);
      }
      return {
        exports: raw,
        sizeBytes: bytes.byteLength
      };
    } catch (err) {
      resetPlaygroundEngine();
      throw err;
    }
  })();

  return enginePromise;
}

export async function executePlaygroundCode(
  source: string,
  options: PlaygroundRunOptions
): Promise<PlaygroundResult> {
  const { exports: ex } = await loadPlaygroundEngine();
  const encoded = textEncoder.encode(source);
  if (encoded.length > MAX_PLAYGROUND_SOURCE_BYTES) {
    throw new Error(
      WASM_ERROR_MESSAGES.sourceTooLarge(encoded.length, MAX_PLAYGROUND_SOURCE_BYTES)
    );
  }
  const modeNum = options.mode === 'verify' ? 1 : 0;
  const flags = (options.forbidUnsafe ? 1 : 0) | (options.leakFail ? 2 : 0);
  const maxSteps = options.maxSteps ?? DEFAULT_PLAYGROUND_MAX_STEPS;

  const t0 = performance.now();
  let ptr = 0;
  let trapped = false;

  if (encoded.length > 0) {
    try {
      ptr = ex.sn_alloc(encoded.length);
    } catch (err) {
      resetPlaygroundEngine();
      const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
      throw new Error(`${WASM_ERROR_MESSAGES.allocFailed}${detail}`);
    }
    if (ptr === 0) {
      resetPlaygroundEngine();
      throw new Error(WASM_ERROR_MESSAGES.allocFailed);
    }
  }

  try {
    if (ptr !== 0 && encoded.length > 0) {
      new Uint8Array(ex.memory.buffer, ptr, encoded.length).set(encoded);
    }
    ex.sn_execute(ptr, encoded.length, modeNum, flags, maxSteps);
  } catch (err) {
    trapped = true;
    resetPlaygroundEngine();
    if (err instanceof WebAssembly.RuntimeError) {
      throw new Error(`${WASM_ERROR_MESSAGES.runtimeTrap} (${err.message})`);
    }
    const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
    throw new Error(`${WASM_ERROR_MESSAGES.runtimeTrap}${detail}`);
  } finally {
    if (!trapped && ptr !== 0 && encoded.length > 0) {
      try {
        ex.sn_dealloc(ptr, encoded.length);
      } catch {
        // 메모리 해제 중 예기치 않은 트랩이 발생하면 다음 실행에서 새 WASM 인스턴스로 복구
        resetPlaygroundEngine();
      }
    }
  }
  const elapsedMs = Math.max(0.01, Number((performance.now() - t0).toFixed(2)));

  try {
    const rptr = ex.sn_result_ptr();
    const rlen = ex.sn_result_len();
    const rawJson = textDecoder.decode(new Uint8Array(ex.memory.buffer, rptr, rlen));
    const parsed = JSON.parse(rawJson) as Omit<PlaygroundResult, 'elapsedMs'>;

    return {
      ...parsed,
      elapsedMs
    };
  } catch (err) {
    resetPlaygroundEngine();
    const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
    throw new Error(`${WASM_ERROR_MESSAGES.invalidResult}${detail}`);
  }
}

export function encodeCodeToHash(code: string): string {
  try {
    const bytes = textEncoder.encode(code);
    if (bytes.length > MAX_PLAYGROUND_SOURCE_BYTES) return '';
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    const b64 = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    if (b64.length + 5 > MAX_PLAYGROUND_HASH_CHARS) return '';
    return `code=${b64}`;
  } catch {
    return '';
  }
}

export function decodeCodeFromHash(rawHash: string): string | null {
  try {
    if (!rawHash || rawHash.length > MAX_PLAYGROUND_HASH_CHARS) return null;
    const clean = rawHash.replace(/^#/, '');
    if (!clean.startsWith('code=')) return null;
    const b64url = clean.slice('code='.length);
    if (b64url.length === 0 || b64url.length > MAX_PLAYGROUND_HASH_CHARS) return null;
    const b64 = b64url.replaceAll('-', '+').replaceAll('_', '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const binary = atob(b64 + pad);
    if (binary.length > MAX_PLAYGROUND_SOURCE_BYTES) return null;
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return textDecoder.decode(bytes);
  } catch {
    return null;
  }
}
