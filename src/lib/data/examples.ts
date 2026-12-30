import type { ExampleCategoryId, ExampleShowcaseItem, LocalizedText } from '../types/wiki';

export const EXAMPLE_CATEGORIES: readonly {
  readonly id: ExampleCategoryId;
  readonly label: LocalizedText;
}[] = [
  { id: 'all', label: { ko: '전체 (7)', en: 'All (7)' } },
  { id: 'systems', label: { ko: '시스템 · SMT', en: 'Systems & SMT' } },
  { id: 'memory', label: { ko: 'OWN-ISLAND', en: 'OWN-ISLAND' } },
  { id: 'vm_sandbox', label: { ko: '프로덕션 VM · 샌드박스', en: 'Prod VM & Sandbox' } },
  { id: 'ffi_net', label: { ko: '네트워크 · JSON · FFI', en: 'Net, JSON & FFI' } },
  { id: 'snn_dsp', label: { ko: 'SNN · 오디오 DSP', en: 'SNN & Audio DSP' } },
  { id: 'ui_wasm', label: { ko: 'Zero-WebView UI · WASM', en: 'Zero-WebView UI & WASM' } }
] as const;

export const EXAMPLE_SHOWCASES: readonly ExampleShowcaseItem[] = [
  {
    id: 'smt-contracts-taint',
    category: 'systems',
    runtimeScope: 'browser',
    badge: { ko: 'SMT 계약 · 정보흐름', en: 'SMT Contracts & Taint' },
    title: {
      ko: '정적 증명 나눗셈 & Tainted/Secret 보안 파이프라인',
      en: 'Statically Proved Division & Tainted/Secret Security Pipeline'
    },
    summary: {
      ko: '3-Hop 차분 그래프 SMT(`requires`/`ensures`)로 0-나눗셈과 범위 초과를 컴파일 시점에 증명하고, `Tainted` 살균과 `Secret` 출력 차단을 강제합니다.',
      en: 'Proves non-zero division and bounds at compile time via 3-hop SMT (`requires`/`ensures`), while enforcing `Tainted` sanitization and `Secret` output isolation.'
    },
    filename: 'examples/secure_pipeline.sn',
    command: 'snc verify examples/secure_pipeline.sn --strict --forbid-unsafe && snc run examples/secure_pipeline.sn --release',
    output: '[snc verify] PASSED | smt=0\n42',
    highlights: [
      { ko: '런타임 0-나눗셈 가드 생략 (CGO 최적화)', en: 'Elides runtime div-by-zero checks (CGO)' },
      { ko: 'Secret 값 print/log 유출 시 E82 정적 차단', en: 'Blocks Secret leak to print/log with E82' },
      { ko: 'let own 스코프 종료 시 RAII 자동 해제', en: 'Automatic RAII cleanup on let own exit' }
    ],
    code: `use std.sanitize;

fn safe_ratio(total: i64, count: i64) -> i64
  requires { total >= 0 && count > 0 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return total / count;
}

fn process_request(raw_id: Tainted<i64>, token: Secret<i64>) -> i64 effects { io, mem } {
  let clean_id: Trusted<i64> = sanitize_i32(raw_id, 1, 1000);
  let own scratch = mem_alloc(32);
  mem_set_i64(scratch, 0, safe_ratio(clean_id * 84, 2));
  let out = mem_get_i64(scratch, 0);
  // token 은 Secret<i64> 이므로 print_i64(token) 호출 시 컴파일 오류 E82 발생
  print_i64(out);
  return 0;
}

pub fn main() -> i32 effects { io, mem } {
  return process_request(1, 999999);
}`,
    relatedDocSlug: 'effects-contracts'
  },
  {
    id: 'own-island-multithread',
    category: 'memory',
    runtimeScope: 'browser',
    badge: { ko: 'OWN-ISLAND Tier 2 + Tier 4', en: 'OWN-ISLAND Tier 2 + Tier 4' },
    title: {
      ko: 'SSA 인라인 범프 할당 + Frozen Island 제로-카피 공유',
      en: 'SSA Inline Bump Allocation + Frozen Island Zero-Copy Sharing'
    },
    summary: {
      ko: '단일 스레드에서 순환 그래프를 Owned Island에 구축한 뒤 `freeze()`로 동결하여 8개 OS 스레드가 락 없이 제로-카피 읽기 후 O(1) 일괄 증발시킵니다.',
      en: 'Builds a cyclic graph inside an Owned Island, freezes it for lock-free zero-copy sharing across OS threads, then reclaims the entire slab in O(1).'
    },
    filename: 'tests/frozen_island_mt_stress_test.sn',
    command: 'snc run tests/frozen_island_mt_stress_test.sn --release',
    output: '9100\n4000000\n48',
    highlights: [
      { ko: '--release 에서 island_alloc 인라인 범프 하강', en: 'island_alloc lowers to inline bump under --release' },
      { ko: '동결 후 수정/할당 시도 시 E91 정적 차단', en: 'Post-freeze mutation rejected at compile time (E91)' },
      { ko: '4,000,000회 멀티스레드 경합 읽기 오류 0건 실증', en: '4,000,000 multi-threaded reads verified with 0 errors' }
    ],
    code: `use std.island;

pub fn build_frozen_ring() -> i64 effects { io, mem } {
  let isl = island_new(8192);
  let a = island_alloc(isl, 24);
  let b = island_alloc(isl, 24);
  let c = island_alloc(isl, 24);

  // 순환 그래프 A -> B -> C -> A 구축 (헤더 오버헤드 0B)
  mem_set_i64(a, 0, 100); mem_set_i64(a, 1, b);
  mem_set_i64(b, 0, 200); mem_set_i64(b, 1, c);
  mem_set_i64(c, 0, 300); mem_set_i64(c, 1, a);

  // Tier 4 동결: 읽기 전용 전환 + 섬 헤더 1회 원자 RC 공유 가능
  freeze(isl);
  let sum = mem_get_i64(a, 0) + mem_get_i64(b, 0) + mem_get_i64(c, 0);
  print_i64(sum); // 600

  island_share_release(isl); // O(1) 벌크 증발
  return 0;
}

pub fn main() -> i64 effects { io, mem } {
  return build_frozen_ring();
}`,
    relatedDocSlug: 'own-island'
  },
  {
    id: 'prod-vm-closures-tco',
    category: 'vm_sandbox',
    runtimeScope: 'browser',
    badge: { ko: '프로덕션 VM · TCO · 클로저', en: 'Prod VM, TCO & Closures' },
    title: {
      ko: '동일 소스 AOT & 프로덕션 VM 이중 실행 (TCO · 클로저 · FFI)',
      en: 'Dual AOT & Production VM Execution (TCO, Closures & FFI)'
    },
    summary: {
      ko: '50,000 깊이 꼬리 재귀(`OP_TAIL_CALL`), 렉시컬 캡처 클로저, 태그드 `fn_addr` 콜백, `extern "C"` FFI, `.snb` 캐시까지 AOT와 `--vm`에서 비트 동일하게 실행합니다.',
      en: 'Executes 50,000-deep tail recursion (`OP_TAIL_CALL`), lexical capture closures, tagged `fn_addr` callbacks, and `extern "C"` FFI identically across AOT and `--vm`.'
    },
    filename: 'tests/vm_prod_interpreter_test.sn',
    command: 'snc run tests/vm_prod_interpreter_test.sn --vm && snc run tests/vm_prod_interpreter_test.sn --release',
    output: '7777\n7777',
    highlights: [
      { ko: '일반 --vm: 스텝 무제한 · 512 MB · O(1) 동적 힙 재활용', en: 'Standard --vm: unlimited steps, 512 MB, O(1) dynamic heap' },
      { ko: '--sandbox: UAF(107) / Double-Free(108) / Leak(111) 격리 감사', en: '--sandbox: UAF(107) / Double-Free(108) / Leak(111) quarantine' },
      { ko: '5-모드 차등 퍼저 250/250 실패 0건 검증', en: 'Verified 250/250 passes in 5-mode differential fuzzer' }
    ],
    code: `fn tail_sum(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  // AOT 및 VM(OP_TAIL_CALL) 모두 O(1) 스택 프레임으로 실행
  return tail_sum(n - 1, acc + n);
}

fn add2(a: i64, b: i64) -> i64 effects { pure } {
  return a + b;
}

pub fn main() -> i64 effects { io, ffi, mem } {
  let factor = 10;
  let bias = 7;
  let affine = |a, b| a * factor + b + bias;

  assert(tail_sum(50000, 0) == 1250025000);
  assert(affine(3, 5) == 42);
  assert(dll_call2(fn_addr(add2), 17, 25) == 42);

  print_i64(7777);
  return 0;
}`,
    relatedDocSlug: 'vm-interpreter'
  },
  {
    id: 'http-json-client',
    category: 'ffi_net',
    runtimeScope: 'local',
    dependencyNote: {
      ko: '`std.json` 모듈 파일을 로드하므로 웹 Playground가 아닌 로컬 `snc` CLI 또는 GitHub Codespaces에서 실행하세요.',
      en: 'Loads `std/json.sn` from disk — run with local `snc` CLI or GitHub Codespaces instead of the single-file browser playground.'
    },
    badge: { ko: 'TCP/HTTP · JSON · 크로스OS', en: 'TCP/HTTP, JSON & Cross-OS' },
    title: {
      ko: '크로스플랫폼 HTTP 요청 & std.json 빌더/파서',
      en: 'Cross-Platform HTTP Client & std.json Builder/Parser'
    },
    summary: {
      ko: '`#[cfg]` 단일 모듈로 Windows(`ws2_32.dll`)와 Linux(`libc.so.6`) 소켓을 추상화하고, `std.json`으로 `i64::MIN`·이스케이프·중첩 객체까지 안전하게 직렬화합니다.',
      en: 'Abstracts Windows (`ws2_32.dll`) and Linux (`libc.so.6`) sockets behind `#[cfg]`, paired with `std.json` serialization supporting `i64::MIN`, escapes, and nested objects.'
    },
    filename: 'examples/http_json_demo.sn',
    command: 'snc run examples/http_json_demo.sn --vm',
    output: '{"service":"synapse","ok":true,"min":-9223372036854775808}',
    highlights: [
      { ko: '외부 OpenSSL/curl 없이 순수 .sn JSON 빌더·파서', en: 'Zero external deps pure .sn JSON builder & parser' },
      { ko: 'i64::MIN 및 제어문자(\\u00xx) 완전 이스케이프', en: 'Handles i64::MIN and control-char (\\u00xx) escaping' },
      { ko: 'AOT 네이티브 및 프로덕션 --vm 양쪽 실행 지원', en: 'Runs natively in AOT and inside production --vm' }
    ],
    code: `use std.json;

pub fn main() -> i32 effects { io, mem } {
  let own jb = mem_alloc(512);
  let mut p = 0;
  p = json_b_ch(jb, p, 512, '{');
  p = json_b_key(jb, p, 512, "service", 0);
  p = json_b_str(jb, p, 512, "synapse");
  p = json_b_key(jb, p, 512, "ok", 1);
  p = json_b_bool(jb, p, 512, 1);
  p = json_b_key(jb, p, 512, "min", 1);
  p = json_b_i64(jb, p, 512, -9223372036854775807 - 1);
  p = json_b_ch(jb, p, 512, '}');

  sys_write_buf(jb, p);
  return 0;
}`,
    relatedDocSlug: 'io-net-json'
  },
  {
    id: 'realtime-snn-audio-dsp',
    category: 'snn_dsp',
    runtimeScope: 'local',
    dependencyNote: {
      ko: '`std.snn_dsp`·`std.ring` 및 외부 패키지 `dsp_ui`를 사용합니다. `synapse.toml`의 `[dependencies]`에 `dsp_ui = "packages/synapse-dsp-ui/src"`를 등록한 뒤 로컬 `snc` CLI 또는 Codespaces에서 실행하세요.',
      en: 'Requires `std.snn_dsp`, `std.ring`, and external package `dsp_ui`. Add `dsp_ui = "packages/synapse-dsp-ui/src"` under `[dependencies]` in `synapse.toml` and run with local `snc` CLI or Codespaces.'
    },
    badge: { ko: '48kHz SNN · 무할당 DSP', en: '48kHz SNN & Zero-Alloc DSP' },
    title: {
      ko: '48kHz 실시간 RSNN 스마트 노이즈 게이트 & 오디오 분류',
      en: '48kHz Real-Time RSNN Smart Noise Gate & Audio Classifier'
    },
    summary: {
      ko: '순수 정수 Q16.16 결정론 SNN과 16채널 필터뱅크 특징 추출기로 48kHz 128-샘플 오디오 블록을 블록당 50 µs 미만, 동적 할당 0회로 처리합니다.',
      en: 'Processes 48kHz 128-sample audio blocks in under 50 µs with zero heap allocations using deterministic Q16.16 SNNs and a 16-channel filterbank.'
    },
    filename: 'examples/snn_dsp_audio.sn',
    command: 'snc run examples/snn_dsp_audio.sn --release',
    output: '4400\n192\n19999\n60621',
    highlights: [
      { ko: '4-클래스 오디오 분류(노이즈/킥/하모닉/하이햇) 100% 정확도', en: '100% 4-class audio accuracy (noise/kick/harmonic/hi-hat)' },
      { ko: 'x86-64 AVX2 ↔ Raspberry Pi ARM64 NEON 비트 동일 결정론', en: 'Bit-exact determinism across x86-64 AVX2 and ARM64 NEON' },
      { ko: 'std.ring 락프리 링버퍼로 UI 미터와 무경합 연동', en: 'Lock-free std.ring telemetry binding to DSP meters' }
    ],
    code: `use std.snn_dsp;
use std.ring;
use dsp_ui;

pub fn audio_callback(det: i64, pcm_q16: i64, meter_ring: i64) -> i64 effects { mem } {
  // 실시간 오디오 콜백: 힙 할당 0회(Zero-Alloc), Denormal/NaN 0건
  snn_dsp_process_gate_inplace(det, pcm_q16, 128, 0);

  let env_milli = (snn_dsp_get_env_q16(det) * 1000) / 65536;
  let gate_milli = (snn_dsp_get_gate_gain_q16(det) * 1000) / 65536;
  ring_try_push(meter_ring, dsp_meter_pack(env_milli, gate_milli));
  return 0;
}`,
    relatedDocSlug: 'snn-dsp'
  },
  {
    id: 'zero-webview-dsp-ui',
    category: 'ui_wasm',
    runtimeScope: 'local',
    dependencyNote: {
      ko: '외부 패키지 `use dsp_ui;`와 `std/ui_*` 12모듈은 브라우저 WASM Playground에 포함되지 않습니다. `synapse.toml` `[dependencies]`에 `dsp_ui = "packages/synapse-dsp-ui/src"`를 추가한 뒤 로컬 `snc` CLI 또는 Codespaces에서 실행하세요.',
      en: 'External package `use dsp_ui;` and the 12 `std/ui_*` modules are not bundled in the browser WASM playground. Add `dsp_ui = "packages/synapse-dsp-ui/src"` under `[dependencies]` in `synapse.toml` and run via local `snc` CLI or Codespaces.'
    },
    badge: { ko: 'Zero-WebView HTML/CSS UI', en: 'Zero-WebView HTML/CSS UI' },
    title: {
      ko: '웹뷰 없는 네이티브 HTML/CSS + <dsp-*> 오디오 콘솔',
      en: 'Native HTML/CSS + <dsp-*> Audio Console Without WebView'
    },
    summary: {
      ko: 'Chromium/WebView2 없이 `std/ui_*` 12모듈과 `packages/synapse-dsp-ui`로 Flex/Grid HTML 마크업을 OpenGL 3.3 또는 AVX2 소프트웨어 렌더러로 직접 출력합니다.',
      en: 'Mounts Flex/Grid HTML markup with `<dsp-knob>`, `<dsp-meter>`, `<dsp-eq>`, and `<dsp-scope>` custom tags directly to OpenGL 3.3 or AVX2 software rasterization.'
    },
    filename: 'tests/p4_win32_smoke_test.sn',
    command: 'snc run tests/p4_win32_smoke_test.sn --release',
    output: '1\n1007',
    highlights: [
      { ko: '브라우저 번들 0 MB · 순수 네이티브 단일 실행 파일', en: '0 MB browser runtime · single native executable' },
      { ko: 'OCP 커스텀 태그 ABI로 외부 위젯 자유 확장', en: 'Extensible via OCP custom tag registry vtable ABI' },
      { ko: 'WASM 타깃(--target wasm --emit-wit)으로 브라우저 캔버스 공유', en: 'Shares layout & scene code on web via --target wasm --emit-wit' }
    ],
    code: `use std.ring;
use std.ui_theme;
use std.ui_text;
use std.ui_dom;
use std.ui_scene;
use dsp_ui;

// ui_dom_mount_str 는 커스텀 태그 vtable ABI를 호출하므로 effects { ffi, mem } 필요
pub fn mount_rack(dom: i64, meter_ring: i64, scope_ring: i64) -> i64 effects { ffi, mem } {
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "meter_ring", meter_ring);
  dsp_ui_bind_ring(dom, "scope_ring", scope_ring);

  let html = "<div class=\\"flex flex-row gap-4 p-4 w-full h-full\\">
    <dsp-knob label=\\"GAIN\\" bind:value=\\"gain_db\\" min=\\"-24\\" max=\\"12\\" unit=\\"dB\\" />
    <dsp-meter label=\\"OUT\\" source=\\"meter_ring\\" />
    <dsp-eq label=\\"EQ\\" bind:freq=\\"eq_freq\\" class=\\"flex-1\\" />
    <dsp-scope label=\\"SCOPE\\" source=\\"scope_ring\\" class=\\"flex-1\\" />
  </div>";
  return ui_dom_mount_str(dom, html, ui_cstr_len(html), 0, 0);
}

pub fn main() -> i64 effects { io, ffi, mem } {
  let th = ui_theme_dark();
  let fa = ui_font_atlas_new(1);
  let dom = ui_dom_new(th, fa);
  let mr = ring_new(32);
  let sr = ring_new(256);

  let mounted = mount_rack(dom, mr, sr);
  print_i64(mounted);

  ring_free(mr);
  ring_free(sr);
  ui_dom_free(dom);
  ui_font_atlas_free(fa);
  ui_theme_free(th);
  return 0;
}`,
    relatedDocSlug: 'zero-webview-ui'
  },
  {
    id: 'v62-algebraic-effects-ctfe',
    category: 'systems',
    runtimeScope: 'local',
    badge: { ko: 'v6.2 · 대수적 이펙트 & CTFE', en: 'v6.2 · Algebraic Effects & CTFE' },
    title: {
      ko: '재개 가능 대수적 이펙트(`perform`/`resume`) & `const fn` 컴파일 타임 LUT',
      en: 'Resumable Algebraic Effects (`perform`/`resume`) & `const fn` Compile-Time LUT'
    },
    summary: {
      ko: '스택리스 상태 머신 기반 1-shot/다중 재개(`resume_clone`) 대수적 이펙트와 내장 `snc_vm` 순수 샌드박스 `const_table` `.rodata`/WASM Data Section 생성을 함께 시연합니다.',
      en: 'Demonstrates stackless 1-shot & multi-shot (`resume_clone`) algebraic effects alongside compile-time `const_table` `.rodata` / WASM Data Section LUT generation via the built-in sandboxed `snc_vm`.'
    },
    filename: 'tests/v6_2_algebraic_effects_test.sn',
    command: 'snc run tests/v6_2_algebraic_effects_test.sn --release && snc run tests/v6_2_ctfe_qspec_test.sn --sandbox --leak-fail',
    output: '0\n0',
    highlights: [
      { ko: 'OS 스택 스위칭·FFI 0개 — x64/ARM64/WASM/--sandbox 100% 동일 실행', en: 'Zero OS stack switching or FFI — runs identically on x64, ARM64, WASM & --sandbox' },
      { ko: 'E97(미처리)·E98(perform 경계 차용)·E99(선형 k 이중 재개) 정적 차단', en: 'Static E97 (unhandled), E98 (borrow across perform), E99 (double linear resume) guards' },
      { ko: 'const_table(256, crc32_entry) 컴파일 타임 1회 계산 -> .rodata/WASM Data Section 직결', en: 'const_table(256, crc32_entry) baked directly into .rodata & WASM Data Section (ID 11)' }
    ],
    code: `effect Yield { fn emit(v: i64) -> i64; }

const fn crc32_entry(n: i64) -> i64 effects { pure } {
  let mut c = n;
  let mut k = 0;
  while k < 8 {
    if bit_and(c, 1) != 0 { c = bit_xor(shr(c, 1), 0xEDB88320); }
    else { c = shr(c, 1); }
    k = k + 1;
  }
  return c;
}
const CRC_LUT: [i64; 256] = const_table(256, crc32_entry);

eff fn range_gen(n: i64) -> i64 effects { Yield } {
  let mut i = 0;
  let mut sum = 0;
  while i < n {
    sum = sum + perform Yield::emit(i);
    i = i + 1;
  }
  return sum;
}

pub fn main() -> i64 effects { io, mem } {
  let r = handle { range_gen(5) } with {
    Yield::emit(v, k) => { resume(k, v * 10); }
  };
  print_i64(r + bit_and(CRC_LUT[42], 255));
  return 0;
}`,
    relatedDocSlug: 'effects-contracts'
  },
  {
    id: 'c-rust-ffi-bindgen',
    category: 'ffi_net',
    runtimeScope: 'local',
    dependencyNote: {
      ko: 'OS FFI(`extern "C"`) 및 동적 DLL 로딩(`dll_open`)은 브라우저 WASM 샌드박스에서 보안상 차단됩니다. 로컬 `snc` CLI 또는 Codespaces에서 실행하세요.',
      en: 'OS FFI (`extern "C"`) and dynamic DLL loading (`dll_open`) are blocked in the browser WASM sandbox. Run via local `snc` CLI or GitHub Codespaces.'
    },
    badge: { ko: 'FFI · C/Rust/Tauri v2', en: 'FFI · C, Rust & Tauri v2' },
    title: {
      ko: '외부 C 라이브러리 선언(`extern "C"`) & 동적 DLL 플러그인 호스팅',
      en: 'External C Declarations (`extern "C"`) & Dynamic DLL Hosting'
    },
    summary: {
      ko: '정적 IAT/PLT `extern "C"` 호출과 런타임 `dll_open`/`dll_sym`/`dll_call*` 플러그인 로딩을 `effects { ffi }` 능력 체계 아래 안전하게 통합합니다.',
      en: 'Integrates static IAT/PLT `extern "C"` imports and runtime `dll_open`/`dll_sym`/`dll_call*` plugin loading under strict `effects { ffi }` capability gating.'
    },
    filename: 'tests/dll_runtime_host_test.sn',
    command: 'snc build tests/dll_runtime_lib.sn --dll -o tests/dll_runtime_lib.dll && snc run tests/dll_runtime_host_test.sn --vm',
    output: '0 (15150, len=6, hw=SSE2+AVX2)',
    highlights: [
      { ko: 'snc build --dll / --target elf64-so 로 직접 공유 라이브러리 생성', en: 'Emit .dll / .so shared libraries directly with snc' },
      { ko: 'snc cimport / rsimport / cppimport / bindgen 자동 바인딩', en: 'Auto-generate C, Rust, C++, and Tauri v2 bindings' },
      { ko: 'Tainted 입력이 FFI 싱크로 유입 시 E81 정적 차단', en: 'Blocks Tainted data flowing into FFI sinks (E81)' }
    ],
    code: `#[cfg(target_os = "windows")]
extern "C" from "kernel32.dll" {
  fn get_pid() -> i64 as "GetCurrentProcessId";
}

pub fn load_plugin() -> i64 effects { io, ffi, mem } {
  let pid = get_pid();
  let h = dll_open("tests\\\\dll_runtime_lib.dll");
  if h == 0 { return 1; }
  let f_sum = dll_sym(h, "dll_alloc_sum");
  let total = dll_call1(f_sum, 100); // 15150
  print_i64(pid);
  print_i64(total);
  return 0;
}`,
    relatedDocSlug: 'ffi-interop'
  }
];
