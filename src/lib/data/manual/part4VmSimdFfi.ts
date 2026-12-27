import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART4_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 11,
    slug: '11-vm-sandbox-testing',
    partId: 'part4',
    difficulty: 'intermediate',
    estimatedMinutes: 18,
    runtimeScope: 'browser',
    title: {
      ko: '11장. 프로덕션 VM · AI 격리 샌드박스(`--sandbox`) · `snc test`',
      en: 'Ch 11. Production VM, AI Sandbox (`--sandbox`) & `snc test`'
    },
    summary: {
      ko: '일반 프로덕션 `--vm`과 격리 `--sandbox`의 차이, UAF(`107`)·Double-Free(`108`)·OOB(`109`)·Leak(`111`) 트랩 탐지, `.snb` 캐시, `snc vm-rpc` NDJSON 워커, 그리고 `snc test` 자동 테스트 스위트 작성법을 익힙니다.',
      en: 'Compare `--vm` vs `--sandbox`, inspect UAF (`107`), Double-Free (`108`), OOB (`109`), and Leak (`111`) traps, use `.snb` cache & `snc vm-rpc`, and write `snc test` suites.'
    },
    objectives: [
      { ko: '`--vm` (스텝 무제한·512MB·O(1) 힙 재활용) vs `--sandbox` (2천만 스텝·32MB·지연해제 격리) 구분하기', en: 'Contrast `--vm` production runtime vs `--sandbox` quarantine' },
      { ko: '샌드박스 트랩 코드(`101`~`113`)와 `--allow-effects`·`--leak-fail`·`--deterministic` 활용하기', en: 'Use trap codes (`101`–`113`), `--allow-effects`, `--leak-fail`, and `--deterministic`' },
      { ko: '`pub fn test_*() -> i64` 패턴으로 누수 감사가 포함된 자동 테스트 작성하기', en: 'Author `pub fn test_*() -> i64` suites verified with `snc test --vm --leak-fail`' }
    ],
    keywords: ['vm', 'sandbox', 'uaf', '107', '108', '109', '111', 'leak-fail', 'vm-rpc', 'snc test', 'snb'],
    sections: [
      {
        id: 'vm-vs-sandbox-lesson',
        title: { ko: '프로덕션 `--vm` vs 격리 `--sandbox` 언제 무엇을 쓰나요?', en: 'Production `--vm` vs Quarantined `--sandbox`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`--vm`은 장기 실행 스크립트·REPL·DAP 디버깅용으로 스텝 무제한, 512 MB 기본 힙, O(1) 슬롯 재활용을 제공합니다. 반면 `--sandbox`는 AI 에이전트가 만든 코드나 사용자 플러그인처럼 신뢰할 수 없는 코드를 격리 실행하며, 해제된 슬롯을 즉시 재사용하지 않고 격리해 **UAF(`107`)·Double-Free(`108`)·OOB(`109`)·Leak(`111`)을 100% 탐지**하고 파일·셸·FFI를 기본 차단(`106`)합니다.',
              en: '`--vm` runs trusted scripts/REPL/DAP with unlimited steps and O(1) heap recycling. `--sandbox` quarantines untrusted or AI-generated code — capping steps/memory, blocking FS/Shell/FFI (`106`), and delaying slot reuse to catch 100% of UAF (`107`), Double-Free (`108`), OOB (`109`), and Leak (`111`).'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: '테스트 · 샌드박스 · NDJSON RPC 실전 명령',
            code: `# 1) 테스트 파일의 모든 pub fn test_*() 자동 실행 + 누수 감사
snc test tests\\my_test.sn --vm --leak-fail --json

# 2) AI 에이전트 코드 격리 실행 (이펙트 제한 + 결정론 시간/난수)
snc run untrusted.sn --sandbox --allow-effects=pure,io,mem --max-steps=500000 --deterministic --json

# 3) 상주 NDJSON 워커 (MCP/에이전트 파이프라인 연동)
echo '{"method":"eval","code":"21 * 2"}' | snc vm-rpc`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch11-fix-uaf',
      title: { ko: '실습 11: 샌드박스 UAF 트랩(`107`)을 고쳐 안전하게 실행하기', en: 'Lab 11: Fix Sandbox Use-After-Free Trap (`107`)' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드를 그대로 실행하면 `mem_free(ptr)` 이후 `mem_get_i64(ptr, 0)`를 호출해 샌드박스가 **`E_VM_UAF (exitCode=107)`**로 즉시 차단합니다. 값을 먼저 읽어 변수에 저장한 뒤 `mem_free(ptr)`을 호출하도록 순서를 고쳐 `42`가 출력되고 `exitCode=0`으로 통과시키세요.',
        en: 'Running the starter code triggers **`E_VM_UAF (107)`** because it reads `ptr` after `mem_free(ptr)`. Read the value before freeing so it outputs `42` with exit code `0`.'
      },
      filename: 'ch11_lab.sn',
      starterCode: `pub fn main() -> i64 effects { io, mem } {
  let ptr = mem_alloc(16);
  mem_set_i64(ptr, 0, 42);
  mem_free(ptr);
  // 버그: 이미 해제된 포인터 접근 -> E_VM_UAF (107) 트랩!
  let val = mem_get_i64(ptr, 0);
  print_i64(val);
  return 0;
}`,
      solutionCode: `pub fn main() -> i64 effects { io, mem } {
  let ptr = mem_alloc(16);
  mem_set_i64(ptr, 0, 42);
  let val = mem_get_i64(ptr, 0);
  mem_free(ptr);
  print_i64(val);
  return 0;
}`,
      expectedOutputContains: ['42'],
      expectedExitCode: 0,
      requiresSandboxLeakCheck: true,
      hint: {
        ko: '`let val = mem_get_i64(ptr, 0);` 줄을 `mem_free(ptr);` 위로 옮기면 UAF도 없고 누수도 0B가 됩니다.',
        en: 'Move `let val = mem_get_i64(ptr, 0);` before `mem_free(ptr);`.'
      }
    },
    quiz: [
      {
        id: 'q-ch11-1',
        question: {
          ko: '`snc run app.sn --sandbox --leak-fail` 실행 시 힙 블록을 해제하지 않고 종료하면 어떤 트랩 코드가 반환되나요?',
          en: 'Which trap exit code fires when a program leaves unfreed heap blocks under `--leak-fail`?'
        },
        options: [
          { ko: '`107 (E_VM_UAF)`', en: '`107 (E_VM_UAF)`' },
          { ko: '`111 (E_VM_LEAK)`', en: '`111 (E_VM_LEAK)`' },
          { ko: '`102 (E_VM_DIV_ZERO)`', en: '`102 (E_VM_DIV_ZERO)`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '`--leak-fail` 활성화 시 종료 시점에 미해제 블록이 1개라도 남아 있으면 `111 (E_VM_LEAK)`로 실패합니다.',
          en: '`--leak-fail` exits with `111 (E_VM_LEAK)` if any live heap allocations remain.'
        }
      }
    ],
    relatedDocSlugs: ['vm-interpreter', 'cli-tooling']
  },
  {
    number: 12,
    slug: '12-projects-io-net-json',
    partId: 'part4',
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    runtimeScope: 'local',
    title: {
      ko: '12장. `synapse.toml` 프로젝트, 파일 I/O, TCP/HTTPS와 제로-할당 JSON',
      en: 'Ch 12. `synapse.toml` Projects, File I/O, TCP/HTTPS & Zero-Alloc JSON'
    },
    summary: {
      ko: '`snc init` 프로젝트 구조와 `synapse.toml` `[dependencies]` 해석 규칙, 내장 `fs_*` 프리미티브, `std.path`/`std.env`, 외부 OpenSSL 없는 `std.net`/`std.https`, 그리고 제로-할당 `std.json`을 익힙니다.',
      en: 'Structure multi-file `synapse.toml` projects, perform cross-platform file I/O (`fs_*`, `std.path`, `std.env`), open TCP/HTTPS connections (`std.net`, `std.https`), and parse/serialize JSON (`std.json`).'
    },
    objectives: [
      { ko: '`use` 4단계 해석 순서(`[dependencies]` → 진입 파일 기준 → CWD → `std/`) 이해하기', en: 'Understand the 4-step `use` resolution order' },
      { ko: '`fs_read_bytes`/`fs_write_bytes`와 `path_is_safe_rel` 경로 탐색 방어 결합하기', en: 'Pair `fs_*` primitives with `path_is_safe_rel` traversal guards' },
      { ko: '`std.https` OS 네이티브 TLS 요청과 `std.json` 스캐너·빌더 활용하기', en: 'Combine OS-native `std.https` with `std.json` scanning & serialization' }
    ],
    keywords: ['synapse.toml', 'use', 'fs_read_bytes', 'fs_write_bytes', 'path', 'env', 'net', 'https', 'json'],
    sections: [
      {
        id: 'project-toml-use-order',
        title: { ko: '`synapse.toml`과 로컬 패키지 의존성 해석 정확 규칙', en: '`synapse.toml` & Exact Local Dependency Resolution' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc`는 `use <pkg>;`를 만났을 때 `synapse.toml`의 `[dependencies]`에서 `<pkg> = "<dir>"`를 찾아 **`<dir>/lib.sn` 또는 `<dir>.sn`**(하위 모듈 `use <pkg>.<sub>;`는 `<dir>/<sub>.sn`)을 로드합니다. 따라서 `packages/synapse-dsp-ui/src/lib.sn`처럼 `src/` 안에 라이브러리가 들어 있다면 반드시 `/src`까지 포함해 `dsp_ui = "packages/synapse-dsp-ui/src"`로 등록합니다.',
              en: 'When resolving `use <pkg>;`, `snc` looks up `<pkg> = "<dir>"` under `[dependencies]` and opens `<dir>/lib.sn` or `<dir>.sn` (and `<dir>/<sub>.sn` for submodules). Always point to the directory containing `lib.sn`, e.g. `dsp_ui = "packages/synapse-dsp-ui/src"`.'
            }
          },
          {
            kind: 'code',
            lang: 'toml',
            filename: 'synapse.toml',
            code: `[package]
name = "my_service"
entry = "src/main.sn"
target = "native"
strict = true

[dependencies]
std = true
dsp_ui = "packages/synapse-dsp-ui/src"
synapse-dsp-ui = "packages/synapse-dsp-ui/src"`
          }
        ]
      },
      {
        id: 'fs-net-json-lesson',
        title: { ko: '파일(`fs_*`) · 경로(`std.path`) · 네이티브 HTTPS(`std.https`) · JSON(`std.json`)', en: 'Files, Safe Paths, Native HTTPS & Streaming JSON' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '파일 읽기는 `effects { fs_read }` (`fs_read_bytes`), 쓰기·생성은 `effects { fs_write }` (`fs_write_bytes`/`fs_mkdir`/`fs_remove`/`fs_rename`)로 권한이 세밀하게 분리되어 있습니다. 네트워크 소켓(`std.net`)과 OS 네이티브 TLS 1.2/1.3(`std.https`)은 OpenSSL 없이 `effects { ffi, mem }`으로 동작하며, `std.json`은 무거운 DOM 트리 없이 버퍼에서 직접 키 값을 스캔하고 안전하게 직렬화합니다.',
              en: 'File reads (`fs_read`) and writes (`fs_write`) have separate effects. `std.net` and OS-native `std.https` require `effects { ffi, mem }` with zero OpenSSL, and `std.json` parses/emits JSON directly on byte buffers.'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch12-path-json',
      title: { ko: '실습 12 (로컬 `snc`): 경로 검증 + JSON 파싱·응답 직렬화', en: 'Lab 12 (Local `snc`): Path Guard + JSON Parse & Builder' },
      runtimeScope: 'local',
      localCommand: 'snc run ch12_lab.sn --vm --leak-fail',
      prompt: {
        ko: '상위 경로 탈출(`../secret`)을 차단하고, JSON 입력에서 `port`를 읽어 새 JSON 객체 `{"port":8080}`을 조립·출력해 보세요.',
        en: 'Reject `../secret` with `path_is_safe_rel`, extract `port` from JSON, and build `{"port":8080}`.'
      },
      filename: 'ch12_lab.sn',
      starterCode: `use std.path;
use std.json;
use std.collections;

pub fn main() -> i32 effects { io, mem } {
  let safe = path_is_safe_rel("../secret"); // 0
  let raw = "{\\"port\\":8080}";
  let port = json_get_i64(raw, strmap_cstr_len(raw), "port", 3000);

  let own out = mem_alloc(128);
  let mut p = 0;
  p = json_b_ch(out, p, 128, '{');
  p = json_b_key(out, p, 128, "port", 0);
  p = json_b_i64(out, p, 128, port + safe);
  p = json_b_ch(out, p, 128, '}');
  p = json_b_ch(out, p, 128, '\\n');
  sys_write_buf(out, p);
  return 0;
}`,
      solutionCode: `use std.path;
use std.json;
use std.collections;

pub fn main() -> i32 effects { io, mem } {
  let safe = path_is_safe_rel("../secret"); // 0
  let raw = "{\\"port\\":8080}";
  let port = json_get_i64(raw, strmap_cstr_len(raw), "port", 3000);

  let own out = mem_alloc(128);
  let mut p = 0;
  p = json_b_ch(out, p, 128, '{');
  p = json_b_key(out, p, 128, "port", 0);
  p = json_b_i64(out, p, 128, port + safe);
  p = json_b_ch(out, p, 128, '}');
  p = json_b_ch(out, p, 128, '\\n');
  sys_write_buf(out, p);
  return 0;
}`,
      expectedOutputContains: ['{"port":8080}'],
      expectedExitCode: 0,
      hint: {
        ko: '`path_is_safe_rel("../secret")`은 `0`을 반환해 위험 경로를 차단하며, `json_b_*`는 경계 안전 JSON을 출력합니다.',
        en: '`path_is_safe_rel("../secret")` returns `0`, and `json_b_*` builds bounds-checked JSON.'
      }
    },
    quiz: [
      {
        id: 'q-ch12-1',
        question: {
          ko: '`packages/synapse-dsp-ui/src/lib.sn`을 `use dsp_ui;`로 불러오려면 `synapse.toml` `[dependencies]`에 어떻게 적어야 하나요?',
          en: 'How should `[dependencies]` map `packages/synapse-dsp-ui/src/lib.sn` for `use dsp_ui;`?'
        },
        options: [
          { ko: '`dsp_ui = "packages/synapse-dsp-ui/src"`', en: '`dsp_ui = "packages/synapse-dsp-ui/src"`' },
          { ko: '`dsp_ui = "std/dsp_ui"`', en: '`dsp_ui = "std/dsp_ui"`' },
          { ko: '`synapse.toml` 설정 없이 자동 인식된다.', en: 'Auto-detected without `synapse.toml`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`snc`는 `<dep>/lib.sn`과 `<dep>.sn`을 탐색하므로 `lib.sn`이 있는 디렉터리(`packages/synapse-dsp-ui/src`)까지 정확히 지정해야 합니다.',
          en: '`snc` checks `<dep>/lib.sn` and `<dep>.sn`, so point directly to `packages/synapse-dsp-ui/src`.'
        }
      }
    ],
    relatedDocSlugs: ['project-structure', 'io-net-json', 'recipes-cookbook']
  },
  {
    number: 13,
    slug: '13-simd-math-ffi',
    partId: 'part4',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    runtimeScope: 'local',
    title: {
      ko: '13장. SIMD · Pure-VEX/FMA3 · 128-bit `dd128` · 수학/난수와 C/Rust/C++ FFI',
      en: 'Ch 13. SIMD, Pure-VEX/FMA3, 128-Bit `dd128`, Math/RNG & C/Rust/C++ FFI'
    },
    summary: {
      ko: '하드웨어 직결 SIMD·Pure-VEX/FMA3·`--cpu sse2` Dekker 폴백, 106-bit `dd128`(`std.f128`), 0-Dep `std.math`/`std.rand`, 그리고 정적 `extern "C" from "..."`·동적 `dll_call*`·`std.ffi`·4종 자동 바인딩 생성기(`cimport`/`rsimport`/`cppimport`/`bindgen`)를 익힙니다.',
      en: 'Master hardware SIMD, Pure-VEX/FMA3 & `--cpu sse2` Dekker fallback, 106-bit `dd128`, zero-`libm` math & RNG, static `extern "C" from "..."`, dynamic `dll_call*`, `std.ffi`, and auto-bindgen generators.'
    },
    objectives: [
      { ko: '`f64_fma` · `simd_*` · `cpu_features()`와 `--cpu sse2` 0-VEX 호환 프로필 이해하기', en: 'Use `f64_fma`, `simd_*`, `cpu_features()`, and `--cpu sse2` 0-VEX profiles' },
      { ko: '106-bit `std.f128` (`dd128`)과 `std.math` / `std.rand` 활용하기', en: 'Compute 106-bit `dd128`, transcendentals (`std.math`), and unbiased RNG (`std.rand`)' },
      { ko: '`extern "C" from "..."`, `pack_u8_4`/`std.ffi`, `cimport`/`rsimport`/`cppimport`/`bindgen`으로 외부 생태계 연결하기', en: 'Bridge C, Rust, C++, and Tauri ecosystems via FFI & auto-bindgen' }
    ],
    keywords: ['simd', 'avx2', 'fma3', 'sse2', 'dekker', 'dd128', 'f128', 'math', 'rand', 'ffi', 'extern', 'dll', 'cimport', 'rsimport', 'bindgen'],
    sections: [
      {
        id: 'simd-math-dd128-lesson',
        title: { ko: 'Pure-VEX/FMA3 · `--cpu sse2` · 106-bit `dd128` · 0-Dep 수학/난수', en: 'Pure-VEX/FMA3, `--cpu sse2`, 106-Bit `dd128` & Zero-`libm` Math' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`--release` 기본값(`--cpu avx2`)은 AVX-SSE 전환 패널티가 없는 Pure-VEX와 단일 반올림 `vfmadd231sd`를 방출합니다. 구형 x86-64 장비에 배포할 때는 `--cpu sse2`만 붙이면 VEX 명령 0개(`SSE2_VEX_INSTR_COUNT = 0`) + Dekker 무오차 소프트웨어 FMA 폴백으로 비트 동일 결과를 유지합니다. 초정밀 과학·마스터링 오디오에는 106-bit 가수(`-638 dB`)의 `std.f128`(`dd128`)을, 초월함수·무편향 난수에는 `std.math`와 `std.rand`를 사용합니다.',
              en: 'Default `--release` emits Pure-VEX + hardware FMA3; `--cpu sse2` guarantees zero VEX instructions with bit-exact Dekker FMA fallback. Pair `std.f128` (106-bit mantissa) with `std.math` and `std.rand` for zero-`libm` numerics.'
            }
          }
        ]
      },
      {
        id: 'ffi-and-bindgen-lesson',
        title: { ko: '정적 `extern "C" from "..."`, `std.ffi`, C 구조체 패킹 & 4종 바인딩 생성기', en: 'Static `extern "C"`, `std.ffi`, Struct Packing & 4 Auto-Bindgen Tools' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'ffi_interop_syntax.sn',
            code: `#[cfg(target_os = "windows")]
extern "C" from "kernel32.dll" {
  fn get_tick_ms() -> i64 as "GetTickCount64";
}

// --dll / --target elf64-so 로 외부 C/Rust/Python에 내보낼 공개 함수
pub fn sn_mix_q16(a: i64, b: i64) -> i64 effects { pure } {
  return sar(a + b, 1);
}`
          },
          {
            kind: 'paragraph',
            text: {
              ko: '기존 C/Rust/C++ 라이브러리를 수동으로 옮겨 적을 필요 없이 `snc cimport header.h`, `snc rsimport lib.rs`(`catch_unwind` 패닉 방어 래퍼 생성), `snc cppimport api.hpp`(`try/catch` C 래퍼 생성), `snc bindgen mod.sn --tauri`(Tauri v2 / JS / WIT 글루 생성)를 바로 실행할 수 있습니다.',
              en: 'Generate safe wrappers automatically with `snc cimport`, `snc rsimport` (`catch_unwind`), `snc cppimport` (`try/catch`), and `snc bindgen --tauri`.'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch13-f128-ffi',
      title: { ko: '실습 13 (로컬 `snc`): 106-bit `dd128` 나눗셈 + `pack_u8_4` · `std.ffi` 구조체 기록', en: 'Lab 13 (Local `snc`): 106-Bit `dd128` Division + C Struct Packing' },
      runtimeScope: 'local',
      localCommand: 'snc run ch13_lab.sn --vm --leak-fail',
      prompt: {
        ko: '`std.f128`으로 `22 / 7`의 106-bit 몫 정수부(`3`)를 구하고, `pack_u8_4` + `ffi_put_u32`로 C 구조체 직렬화를 검증해 보세요.',
        en: 'Compute `22 / 7` with `std.f128` (`3`) and verify C struct packing via `pack_u8_4` and `ffi_put_u32`.'
      },
      filename: 'ch13_lab.sn',
      starterCode: `use std.f128;
use std.ffi;

pub fn main() -> i32 effects { io, mem } {
  let a = dd128_new();
  let b = dd128_new();
  let q = dd128_new();
  defer { mem_free(a); mem_free(b); mem_free(q); }
  dd128_set_i64(a, 22);
  dd128_set_i64(b, 7);
  dd128_div(q, a, b);
  print_i64(f64_to_i64(dd128_hi(q))); // 3

  let rgba = pack_u8_4(255, 90, 0, 255);
  print_i64(bit_and(unpack_lo32(rgba), 255)); // 255
  return 0;
}`,
      solutionCode: `use std.f128;
use std.ffi;

pub fn main() -> i32 effects { io, mem } {
  let a = dd128_new();
  let b = dd128_new();
  let q = dd128_new();
  defer { mem_free(a); mem_free(b); mem_free(q); }
  dd128_set_i64(a, 22);
  dd128_set_i64(b, 7);
  dd128_div(q, a, b);
  print_i64(f64_to_i64(dd128_hi(q))); // 3

  let rgba = pack_u8_4(255, 90, 0, 255);
  print_i64(bit_and(unpack_lo32(rgba), 255)); // 255
  return 0;
}`,
      expectedOutputContains: ['3', '255'],
      expectedExitCode: 0,
      hint: {
        ko: '`pack_u8_4(r, g, b, a)`는 4바이트 RGBA 구조체를 단일 레지스터에 리틀엔디안 패킹합니다.',
        en: '`pack_u8_4(r, g, b, a)` packs a 4-byte RGBA struct little-endian into a single register.'
      }
    },
    quiz: [
      {
        id: 'q-ch13-1',
        question: {
          ko: '구형 x86-64 CPU에서도 불법 명령(`SIGILL`) 없이 실행되도록 VEX/AVX 명령을 0개로 보장하고 Dekker FMA 폴백을 쓰는 빌드 플래그는?',
          en: 'Which build flag guarantees zero VEX/AVX instructions with bit-exact Dekker FMA fallback?'
        },
        options: [
          { ko: '`--cpu sse2`', en: '`--cpu sse2`' },
          { ko: '`--target bytecode`', en: '`--target bytecode`' },
          { ko: '`--subsystem gui`', en: '`--subsystem gui`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`--cpu sse2`는 CI에서 `SSE2_VEX_INSTR_COUNT = 0`을 감사하며 소프트웨어 Dekker FMA로 동일한 수치 정밀도를 유지합니다.',
          en: '`--cpu sse2` passes the 0-VEX audit and uses exact Dekker software FMA.'
        }
      }
    ],
    relatedDocSlugs: ['simd-performance', 'math-audio-f128', 'ffi-interop']
  }
];
