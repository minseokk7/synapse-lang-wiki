/**
 * 브라우저 클라이언트 WebAssembly 1.0 Synapse Lang 플레이그라운드 로더
 * - 서버 의존성 0% (정적 /wasm/synapse_playground.wasm 직접 로드)
 * - 선형 메모리 C-ABI: sn_alloc, sn_dealloc, sn_execute, sn_result_ptr, sn_result_len
 */

export const PLAYGROUND_WASM_URL = '/wasm/synapse_playground.wasm';
export const DEFAULT_PLAYGROUND_MAX_STEPS = 500_000;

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

export interface PlaygroundResult {
  readonly ok: boolean;
  readonly mode: 'run' | 'verify';
  readonly exitCode: number;
  readonly returnValue: number;
  readonly stdout: string;
  readonly fnCount: number;
  readonly diagnostics: readonly PlaygroundDiagnostic[];
  readonly trap: PlaygroundTrap | null;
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

let enginePromise: Promise<LoadedEngine> | null = null;
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function loadPlaygroundEngine(): Promise<LoadedEngine> {
  if (enginePromise) return enginePromise;

  enginePromise = (async () => {
    try {
      const response = await fetch(PLAYGROUND_WASM_URL);
      if (!response.ok) {
        throw new Error(`WASM 엔진을 불러오지 못했습니다 (HTTP ${response.status}).`);
      }
      const bytes = await response.arrayBuffer();
      const { instance } = await WebAssembly.instantiate(bytes);
      const raw = instance.exports as unknown as WasmExports;
      if (typeof raw.sn_execute !== 'function' || !raw.memory) {
        throw new Error('WASM 모듈에서 필수 C-ABI 심볼(sn_execute/memory)을 찾지 못했습니다.');
      }
      return {
        exports: raw,
        sizeBytes: bytes.byteLength
      };
    } catch (err) {
      enginePromise = null;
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
  const modeNum = options.mode === 'verify' ? 1 : 0;
  const flags = (options.forbidUnsafe ? 1 : 0) | (options.leakFail ? 2 : 0);
  const maxSteps = options.maxSteps ?? DEFAULT_PLAYGROUND_MAX_STEPS;

  const t0 = performance.now();
  const ptr = encoded.length > 0 ? ex.sn_alloc(encoded.length) : 0;
  try {
    if (ptr !== 0 && encoded.length > 0) {
      new Uint8Array(ex.memory.buffer, ptr, encoded.length).set(encoded);
    }
    ex.sn_execute(ptr, encoded.length, modeNum, flags, maxSteps);
  } finally {
    if (ptr !== 0 && encoded.length > 0) {
      ex.sn_dealloc(ptr, encoded.length);
    }
  }
  const elapsedMs = Math.max(0.01, Number((performance.now() - t0).toFixed(2)));

  const rptr = ex.sn_result_ptr();
  const rlen = ex.sn_result_len();
  const rawJson = textDecoder.decode(new Uint8Array(ex.memory.buffer, rptr, rlen));
  const parsed = JSON.parse(rawJson) as Omit<PlaygroundResult, 'elapsedMs'>;

  return {
    ...parsed,
    elapsedMs
  };
}

export function encodeCodeToHash(code: string): string {
  try {
    const bytes = textEncoder.encode(code);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    const b64 = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    return `code=${b64}`;
  } catch {
    return '';
  }
}

export function decodeCodeFromHash(rawHash: string): string | null {
  try {
    const clean = rawHash.replace(/^#/, '');
    if (!clean.startsWith('code=')) return null;
    const b64url = clean.slice('code='.length);
    const b64 = b64url.replaceAll('-', '+').replaceAll('_', '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const binary = atob(b64 + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return textDecoder.decode(bytes);
  } catch {
    return null;
  }
}
