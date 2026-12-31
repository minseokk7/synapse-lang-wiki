/**
 * 공식 사이트 빌드 무결성 · WASM 프리셋 E2E · CSP/폰트/SSG 자동 검증 스크립트
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { WIKI_ARTICLES } from '../src/lib/data/articles';
import { MANUAL_CHAPTERS } from '../src/lib/data/manual';
import { PLAYGROUND_PRESETS } from '../src/lib/data/playgroundPresets';

const ROOT = resolve(import.meta.dir, '..');
const DIST = join(ROOT, 'dist');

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

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    throw new Error(`[verify-site] 검증 실패: ${msg}`);
  }
}

async function verifyWasmPresets(): Promise<number> {
  const wasmPath = join(ROOT, 'public', 'wasm', 'synapse_playground.wasm');
  assert(existsSync(wasmPath), `WASM 파일이 존재하지 않습니다: ${wasmPath}`);
  const wasmBytes = readFileSync(wasmPath);
  const { instance } = await WebAssembly.instantiate(wasmBytes);
  const ex = instance.exports as unknown as WasmExports;

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  for (const preset of PLAYGROUND_PRESETS) {
    const src = enc.encode(preset.code);
    const ptr = ex.sn_alloc(src.length);
    assert(ptr > 0, `프리셋(${preset.id}) sn_alloc 실패`);
    new Uint8Array(ex.memory.buffer, ptr, src.length).set(src);
    ex.sn_execute(ptr, src.length, 0, 3, 500_000);
    const outPtr = ex.sn_result_ptr();
    const outLen = ex.sn_result_len();
    const jsonText = dec.decode(new Uint8Array(ex.memory.buffer, outPtr, outLen));
    ex.sn_dealloc(ptr, src.length);

    const parsed = JSON.parse(jsonText) as { ok: boolean; exitCode: number; stdout: string };
    if (preset.id === 'sandbox-uaf') {
      assert(parsed.exitCode === 107, `sandbox-uaf 기대 exitCode=107, 실측=${parsed.exitCode}`);
    } else if (preset.id === 'security-ct-fix') {
      assert(!parsed.ok && jsonText.includes('E82'), `security-ct-fix 기대 E82 정적 차단, 실측=${jsonText}`);
      assert(preset.fixCode, 'security-ct-fix fixCode 누락');
      const fixSrc = enc.encode(preset.fixCode);
      const fixPtr = ex.sn_alloc(fixSrc.length);
      assert(fixPtr > 0, 'security-ct-fix fixCode sn_alloc 실패');
      new Uint8Array(ex.memory.buffer, fixPtr, fixSrc.length).set(fixSrc);
      ex.sn_execute(fixPtr, fixSrc.length, 0, 3, 500_000);
      const fixJson = dec.decode(new Uint8Array(ex.memory.buffer, ex.sn_result_ptr(), ex.sn_result_len()));
      ex.sn_dealloc(fixPtr, fixSrc.length);
      const fixParsed = JSON.parse(fixJson) as { ok: boolean; exitCode: number; stdout: string };
      assert(
        fixParsed.ok && fixParsed.exitCode === 0 && fixParsed.stdout.trim() === '1',
        `security-ct-fix 수정 코드 실행 실패: ${fixJson}`
      );
    } else {
      assert(
        parsed.ok && parsed.exitCode === 0,
        `프리셋(${preset.id}) 실행 실패: ok=${parsed.ok} exitCode=${parsed.exitCode}`
      );
    }
  }
  let passedLabs = 0;
  for (const ch of MANUAL_CHAPTERS) {
    if (ch.lab.runtimeScope !== 'browser') continue;
    const src = enc.encode(ch.lab.solutionCode);
    const ptr = ex.sn_alloc(src.length);
    assert(ptr > 0, `매뉴얼 랩(${ch.lab.id}) sn_alloc 실패`);
    new Uint8Array(ex.memory.buffer, ptr, src.length).set(src);
    ex.sn_execute(ptr, src.length, 0, 3, 500_000);
    const outPtr = ex.sn_result_ptr();
    const outLen = ex.sn_result_len();
    const jsonText = dec.decode(new Uint8Array(ex.memory.buffer, outPtr, outLen));
    ex.sn_dealloc(ptr, src.length);

    const parsed = JSON.parse(jsonText) as { ok: boolean; exitCode: number; stdout: string };
    const expectedExit = ch.lab.expectedExitCode ?? 0;
    assert(
      parsed.ok && parsed.exitCode === expectedExit,
      `매뉴얼 랩(${ch.lab.id}) 정답 실행 실패: ok=${parsed.ok} exitCode=${parsed.exitCode} stdout=${parsed.stdout}`
    );
    for (const token of ch.lab.expectedOutputContains) {
      assert(
        parsed.stdout.includes(token),
        `매뉴얼 랩(${ch.lab.id}) 기대 출력 누락: "${token}" not in "${parsed.stdout}"`
      );
    }
    passedLabs++;
  }
  return PLAYGROUND_PRESETS.length + passedLabs;
}

function verifyHeadersAndHtml(): void {
  const headersPath = join(ROOT, 'public', '_headers');
  const headers = readFileSync(headersPath, 'utf8');
  assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(headers), '_headers에 외부 Google Fonts 출처가 남아 있습니다.');
  assert(headers.includes("script-src 'self' 'wasm-unsafe-eval'"), 'CSP script-src 누락');
  assert(headers.includes("frame-ancestors 'none'"), 'CSP frame-ancestors 누락');
  assert(headers.includes("object-src 'none'"), 'CSP object-src 누락');

  const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf8');
  assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(indexHtml), 'dist/index.html에 외부 Google Fonts 링크가 남아 있습니다.');
  assert(indexHtml.includes('integrity="sha384-'), 'Pretendard SHA-384 SRI 무결성 속성 누락');

  const assets = readdirSync(join(DIST, 'assets'));
  const hasSelfHostedMono = assets.some((f) => f.includes('jetbrains-mono-latin') && f.endsWith('.woff2'));
  assert(hasSelfHostedMono, '셀프호스팅 JetBrains Mono WOFF2 자산이 dist/assets에 없습니다.');

  const jsChunks = assets.filter((f) => f.endsWith('.js'));
  assert(jsChunks.length >= 4, `코드 스플리팅 청크 수 부족 (${jsChunks.length}개)`);
}

function verifyPrerenderedRoutes(): number {
  const hubFiles = ['index.html', 'learn.html', 'playground.html', 'install.html', 'benchmarks.html', 'examples.html', '404.html'];
  let checked = 0;
  for (const file of hubFiles) {
    const p = join(DIST, file);
    assert(existsSync(p), `프리렌더 허브 누락: ${file}`);
    checked++;
  }

  for (const ch of MANUAL_CHAPTERS) {
    const p = join(DIST, 'learn', `${ch.slug}.html`);
    assert(existsSync(p), `프리렌더 학습 매뉴얼 누락: learn/${ch.slug}.html`);
    const html = readFileSync(p, 'utf8');
    assert(html.includes('data-ssg-snapshot="true"'), `학습 매뉴얼 SSG 스냅샷 누락: ${ch.slug}`);
    checked++;
  }

  for (const article of WIKI_ARTICLES) {
    const p = join(DIST, 'docs', `${article.slug}.html`);
    assert(existsSync(p), `프리렌더 문서 누락: docs/${article.slug}.html`);
    const html = readFileSync(p, 'utf8');
    assert(html.includes('data-ssg-snapshot="true"'), `SSG 스냅샷 누락: ${article.slug}`);
    checked++;
  }

  // 풍부 SSG 검증: cli-tooling에 table 본문(snc snn)이 직접 포함되어야 함
  const cliHtml = readFileSync(join(DIST, 'docs', 'cli-tooling.html'), 'utf8');
  assert(cliHtml.includes('<table>') && cliHtml.includes('snc snn'), 'cli-tooling SSG에 CLI 표(snc snn)가 포함되지 않았습니다.');

  // snn-dsp에 MDW/SNJV 코드 및 설명이 포함되어야 함
  const snnHtml = readFileSync(join(DIST, 'docs', 'snn-dsp.html'), 'utf8');
  assert(snnHtml.includes('MDW') && snnHtml.includes('SNJV') && snnHtml.includes('<pre><code>'), 'snn-dsp SSG 풍부 본문 검증 실패');

  // AI 에이전트용 llms.txt / llms-full.txt 및 Atom 피드 feed.xml 검증
  const llmsTxt = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  assert(llmsTxt.includes('v8.0.0') && llmsTxt.includes('llms-full.txt'), 'dist/llms.txt 내용 누락');
  const llmsFull = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
  assert(llmsFull.includes('std.container') && llmsFull.includes('std.sqlite') && llmsFull.includes('E104') && llmsFull.includes('SN-LIFE-001'), 'dist/llms-full.txt 내용 누락');
  const feedXml = readFileSync(join(DIST, 'feed.xml'), 'utf8');
  assert(feedXml.includes('<feed xmlns="http://www.w3.org/2005/Atom">') && feedXml.includes('v8.0.0'), 'dist/feed.xml Atom 검증 실패');

  return checked;
}

function verifyThemeContrastGuards(): void {
  const compDir = join(ROOT, 'src', 'lib', 'components');
  const walk = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (entry.name.endsWith('.svelte')) out.push(full);
    }
    return out;
  };
  for (const file of walk(compDir)) {
    const rel = file.slice(ROOT.length + 1);
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (
        (line.includes('bg-[var(--bg-code)]') || line.includes('bg-[var(--bg-console)]')) &&
        !line.includes('espresso-screen')
      ) {
        throw new Error(
          `[verify-site] Warm Braun 대비 회귀: ${rel}:${i + 1}의 다크 코드 컨테이너에 .espresso-screen 클래스가 누락되었습니다.`
        );
      }
      if (/57모듈|57 modules/.test(line)) {
        throw new Error(`[verify-site] 구버전 모듈 수 표기 잔존: ${rel}:${i + 1}`);
      }
    }
  }
  const themeInit = join(DIST, 'theme-init.js');
  assert(existsSync(themeInit), 'FOUC 방지 스크립트 dist/theme-init.js가 누락되었습니다.');
}

async function main(): Promise<void> {
  try {
    const presetCount = await verifyWasmPresets();
    verifyHeadersAndHtml();
    verifyThemeContrastGuards();
    const routeCount = verifyPrerenderedRoutes();
    process.stdout.write(
      `[verify-site] PASS | wasm_presets=${presetCount} | prerender_routes=${routeCount} | csp_fonts_split=OK | contrast_guard=OK\n`
    );
  } catch (err) {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  }
}

void main();
