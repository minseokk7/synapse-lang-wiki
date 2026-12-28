import type { WikiArticle } from '../../types/wiki';

export const GETTING_STARTED_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'overview',
    category: 'start',
    badge: { ko: '개요', en: 'Overview' },
    title: {
      ko: 'Synapse Lang 개요',
      en: 'Synapse Lang Overview'
    },
    summary: {
      ko: 'Cargo·Rust·LLVM·MSVC 의존성 0%의 순수 자가 호스팅 시스템 프로그래밍 언어. AOT 네이티브 컴파일러와 프로덕션 바이트코드 VM 인터프리터를 단일 `snc` 바이너리에 통합하고 OWN-ISLAND 5계층 메모리, 정적 SMT 계약, 능력 이펙트, SNN 오디오 DSP, Zero-WebView UI를 제공합니다.',
      en: 'A zero-dependency, self-hosting systems programming language uniting an AOT native compiler and a production bytecode VM interpreter inside a single `snc` binary — with OWN-ISLAND 5-tier memory, static SMT contracts, capability effects, SNN DSP, and Zero-WebView UI.'
    },
    keywords: ['synapse', 'snc', 'self-hosting', 'bootstrap', 'overview', 'dual engine', '개요', '설계'],
    sections: [
      {
        id: 'verified-snapshot',
        title: { ko: '실증 지표 요약', en: 'Verified Snapshot' },
        blocks: [
          {
            kind: 'metrics',
            items: [
              {
                label: { ko: '자가 호스팅 바이너리', en: 'Self-Hosted Binary' },
                value: 'AOT + VM',
                detail: {
                  ko: 'Stage2 == Stage3 비트 동일 고정점 · 외부 툴체인 0%',
                  en: 'Stage2 == Stage3 bit-identical fixed point · zero deps'
                },
                accent: 'blue'
              },
              {
                label: { ko: 'Micro-TCB 자가 감사', en: 'Micro-TCB Self-Audit' },
                value: '885 fns',
                detail: {
                  ko: '--strict --forbid-unsafe · unsafe 0건 · SMT 0건',
                  en: '--strict --forbid-unsafe · 0 unsafe · 0 SMT violations'
                },
                accent: 'green'
              },
              {
                label: { ko: '5-모드 차등 퍼저', en: '5-Mode Diff Fuzzer' },
                value: '500 / 500',
                detail: {
                  ko: '-O0 / -O1 / avx2 / sse2 / --vm · 실패 0건',
                  en: '-O0 / -O1 / avx2 / sse2 / --vm · 0 failures'
                },
                accent: 'cyan'
              },
              {
                label: { ko: 'n-body 가속 & 크기', en: 'n-body Speedup & Size' },
                value: '201.0 ms',
                detail: {
                  ko: 'Pure-VEX+FMA3 MemFold · C gcc -O3 추월 · 6.5 KB',
                  en: 'Pure-VEX+FMA3 MemFold · beats C gcc -O3 · 6.5 KB'
                },
                accent: 'violet'
              }
            ]
          },
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: '동명 프로젝트 구분 (Disambiguation)', en: 'Project Disambiguation' },
            body: {
              ko: 'Synapse Lang(`synapse-sn/synapse-lang`, 컴파일러 `snc`, 확장자 `.sn`)은 독립적인 0-의존성 자가 호스팅 시스템 언어입니다. Microsoft Azure Synapse Analytics나 양자 컴퓨팅 DSL 등 동명의 외부 프로젝트와 무관합니다. 형제 생태계 프로젝트인 Synapse Kit(`synapse.minseok.online`)과는 별도 저장소로 운영됩니다.',
              en: 'Synapse Lang (`synapse-sn/synapse-lang`, compiler `snc`, `.sn` files) is an independent zero-dependency self-hosting systems language. It is not affiliated with Microsoft Azure Synapse Analytics or unrelated DSLs. Sibling ecosystem tools live at Synapse Kit (`synapse.minseok.online`).'
            }
          }
        ]
      },
      {
        id: 'design-pillars',
        title: { ko: '핵심 설계 기둥', en: 'Core Architectural Pillars' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'AOT 컴파일러 + 프로덕션 바이트코드 VM 이중 엔진', en: 'Dual Engine: AOT Compiler + Production Bytecode VM' },
                text: {
                  ko: '외부 링커·LLVM·MSVC·GCC 없이 단일 `snc` 바이너리가 8종 타깃(PE32+/DLL, ELF64/SO, Linux ARM64, macOS Mach-O, WASM 1.0+SIMD128, `.snb` 바이트코드)을 생성하며, 동시에 O(1) 동적 힙·TCO·클로저·`extern "C"` FFI·SIMD를 지원하는 프로덕션 바이트코드 인터프리터(`--vm`)와 격리 샌드박스(`--sandbox`)를 내장합니다.',
                  en: 'A single `snc` binary emits 8 targets (PE32+/DLL, ELF64/SO, Linux ARM64, macOS Mach-O, WASM 1.0+SIMD128, `.snb` bytecode) with zero external toolchain, alongside a production VM (`--vm`) with O(1) dynamic heap, TCO, closures, `extern "C"` FFI, SIMD, and `--sandbox` quarantine.'
                }
              },
              {
                lead: { ko: 'OWN-ISLAND 5계층 하이브리드 메모리', en: 'OWN-ISLAND 5-Tier Hybrid Memory' },
                text: {
                  ko: '라이프타임 어노테이션 지옥 없이 정적 유일소유(FBIP) · O(1) 벌크 증발 Owned Island · 0바이트 헤더 Side-Bitmap Micro-GC · 이종 GC 도메인 · 제로-카피 Frozen Island를 하나의 타입/이펙트 규칙으로 통합합니다.',
                  en: 'Unifies static unique-ownership FBIP, O(1) bulk-drop Owned Islands, 0-byte-header Side-Bitmap Micro-GC, heterogeneous GC domains, and zero-copy Frozen Islands under one effect/escape model.'
                }
              },
              {
                lead: { ko: '정적 검증: 능력 이펙트 · SMT 계약 · 정보 흐름 보안', en: 'Static Verification: Effects, SMT Contracts & Taint/Secret' },
                text: {
                  ko: '모든 함수가 `effects { pure | io | fs_read | fs_write | shell | ffi | mem | gc }`를 선언하며, 3-Hop 차분 그래프 SMT(`requires`/`ensures`)와 `Tainted`/`Secret` 정보 흐름 추적이 컴파일 시점에 결함을 차단합니다.',
                  en: 'Functions declare capability effects while 3-hop difference-graph SMT (`requires`/`ensures`) and `Tainted`/`Secret` tracking catch defects at compile time.'
                }
              },
              {
                lead: { ko: '실시간 SNN & Zero-WebView DSP UI', en: 'Real-Time SNN & Zero-WebView DSP UI' },
                text: {
                  ko: 'Q16.16 고정소수점 결정론 SNN(LIF/ALIF/e-prop/R-STDP)과 48kHz 무할당 오디오 DSP, 그리고 웹뷰 없이 HTML/CSS와 `<dsp-*>` 커스텀 태그를 OpenGL/SW로 직접 그리는 네이티브 UI 스택을 내장합니다.',
                  en: 'Ships deterministic Q16.16 neuromorphic SNN, zero-alloc 48kHz audio DSP, and a native HTML/CSS + `<dsp-*>` UI renderer without Chromium or WebView.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ci-verification-matrix',
        title: { ko: '멀티 OS 프로덕션 검증 현황', en: 'Multi-OS Production Verification Matrix' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '검증 항목', en: 'Verification Target' } },
              { label: { ko: '환경', en: 'Environment' } },
              { label: { ko: '검증 결과', en: 'Verified Result' }, align: 'center' }
            ],
            rows: [
              [
                { ko: '3-Stage 자가 호스팅 고정점', en: '3-Stage Self-Hosting Fixed Point' },
                'Windows x64 & Linux x64',
                'Stage2 == Stage3 (Bit-Identical)'
              ],
              [
                { ko: '프로덕션 VM & 샌드박스 게이트', en: 'Production VM & Sandbox Gate' },
                'Windows x64 & Linux x64 CI',
                '26+ Tests + 5 Security Traps PASS'
              ],
              [
                { ko: '5-모드 차등 퍼저', en: '5-Mode Differential Fuzzer' },
                '-O0 / -O1 / avx2 / sse2 / --vm',
                '500 / 500 PASS (0 failures)'
              ],
              [
                { ko: 'Rust 참조 Micro-TCB 워크스페이스', en: 'Rust Reference Micro-TCB Suite' },
                'cargo test --workspace',
                '41 / 41 PASS'
              ],
              [
                { ko: 'ARM64 실기 & QEMU 검증', en: 'Real ARM64 & QEMU Verification' },
                'Raspberry Pi Cortex-A53 + QEMU',
                'PASS + Panic Backtrace (exit 101)'
              ],
              [
                { ko: '--cpu sse2 VEX 무포함 감사', en: '--cpu sse2 Zero-VEX Audit' },
                'objdump / byte scanner',
                'SSE2_VEX_INSTR_COUNT = 0'
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'tour',
    category: 'start',
    badge: { ko: '빠른 시작', en: 'Quickstart' },
    title: {
      ko: '빠른 시작 가이드',
      en: 'Quickstart Guide'
    },
    summary: {
      ko: 'Hello World부터 불변 바인딩, 함수와 능력 이펙트, 구조체·열거형·패턴 매칭, Zero-Lifetime 소유권(`let own`/`defer`/`region`), 그리고 AOT·VM 이중 실행까지 5단계로 익힙니다.',
      en: 'Learn Synapse Lang in 5 progressive steps: Hello World, bindings & capability effects, structs/enums/match, zero-lifetime ownership (`let own`/`defer`/`region`), and dual AOT + VM execution.'
    },
    keywords: ['quickstart', 'tour', 'tutorial', 'hello world', 'learn', 'getting started', '빠른 시작', '입문', '튜토리얼'],
    sections: [
      {
        id: 'step-1-hello',
        title: { ko: '1단계: Hello World와 AOT / VM 즉시 실행', en: 'Step 1: Hello World in AOT & VM' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 Synapse 실행 파일의 진입점은 `pub fn main()`입니다. 콘솔에 출력하려면 시그니처에 `effects { io }`를 명시해야 합니다. 같은 파일을 네이티브(`snc run`) 또는 바이트코드 인터프리터(`snc run --vm`) 어느 쪽으로나 바로 실행할 수 있습니다.',
              en: 'Every Synapse program starts at `pub fn main()`. Console output requires declaring `effects { io }`. You can execute the exact same source either natively (`snc run`) or through the built-in production VM (`snc run --vm`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'hello.sn',
            code: `pub fn main() -> i32 effects { io } {
  let answer = 21 * 2;
  print_i64(answer); // 42
  return 0;
}`
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Run Native or VM',
            code: `# 프로덕션 바이트코드 VM으로 즉시 실행 (링킹/바이너리 생성 없음)
snc run hello.sn --vm

# 네이티브 x86-64 기계어로 컴파일 후 실행
snc run hello.sn --release

# 한 줄 표현식은 파일 없이 snc eval 또는 대화형 snc repl 사용
snc eval "21 * 2"`
          }
        ]
      },
      {
        id: 'step-2-bindings-control',
        title: { ko: '2단계: 불변 바인딩, 제어흐름, 클로저', en: 'Step 2: Immutability, Control Flow & Closures' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`let`은 기본적으로 불변이며 변경이 필요할 때만 `let mut`을 씁니다. `if` 표현식, `while`/`for`/`loop`, 렉시컬 캡처 클로저(`|x| ...`), 그리고 O(1) 스택 꼬리 재귀를 지원합니다.',
              en: '`let` is immutable by default; add `mut` only when mutation is needed. Synapse supports `if` expressions, `while`/`for`/`loop`, lexical capture closures (`|x| ...`), and O(1) tail-call optimization.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'basics.sn',
            code: `fn sum_range(limit: i64) -> i64 effects { pure } {
  let mut acc = 0;
  for i in 1..=limit {
    acc = acc + i;
  }
  return acc;
}

pub fn main() -> i32 effects { io, mem } {
  let bias = 5;
  let boost = |v| v * 2 + bias;
  let total = sum_range(10); // 55
  let label = if total > 50 { boost(total) } else { 0 };
  print_i64(label); // 115
  return 0;
}`
          }
        ]
      },
      {
        id: 'step-3-data-modeling',
        title: { ko: '3단계: Struct · Impl · Enum · 망라적 Match', en: 'Step 3: Structs, Impls, Enums & Exhaustive Match' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`struct`와 `impl`로 데이터와 메서드를 묶고, 페이로드가 있는 `enum`을 `match`로 분기합니다. 하나라도 빠진 배리언트가 있으면 컴파일러가 `E83`으로 즉시 잡아냅니다.',
              en: 'Group fields and methods with `struct` + `impl`, and model variants cleanly with tagged `enum` + `match`. Missing any variant triggers compile error `E83`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'modeling.sn',
            code: `struct Rect {
  w: i64,
  h: i64,
}

impl Rect {
  pub fn area(self: Rect) -> i64 effects { pure } {
    return self.w * self.h;
  }
}

enum Shape {
  Empty,
  Square(i64),
  Boxed(i64, i64),
}

fn shape_area(s: Shape) -> i64 effects { pure } {
  let mut out = 0;
  match s {
    Shape::Empty => { out = 0; },
    Shape::Square(side) => { out = side * side; },
    Shape::Boxed(w, h) => { out = w * h; },
  }
  return out;
}`
          }
        ]
      },
      {
        id: 'step-4-memory-raii',
        title: { ko: '4단계: 소유권 (`let own`), `defer`, `region` 아레나', en: 'Step 4: Ownership (`let own`), `defer` & `region` Arenas' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '힙 메모리는 `effects { mem }`을 선언한 함수에서 다룹니다. `let own`은 스코프 종료 시 자동 해제(RAII)되며, `move(x)` 이후 재사용하면 `E48` 컴파일 오류가 발생합니다. 임시 객체가 많을 때는 `region r(cap) { ... }` 블록으로 O(1) 일괄 해제합니다.',
              en: 'Heap allocations require `effects { mem }`. `let own` automatically drops on scope exit (RAII), use-after-move fails with `E48`, and `region r(cap) { ... }` frees an entire temporary arena in O(1).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'raii_region.sn',
            code: `pub fn compute_with_arena() -> i64 effects { mem } {
  let mut sum = 0;
  region scratch(4096) {
    let buf = scratch.alloc(64);
    mem_set_i64(buf, 0, 17);
    mem_set_i64(buf, 1, 25);
    sum = mem_get_i64(buf, 0) + mem_get_i64(buf, 1);
  } // 블록 탈출 시 scratch 전체 자동 O(1) 해제
  return sum; // 42
}`
          }
        ]
      },
      {
        id: 'step-5-verify-ship',
        title: { ko: '5단계: Micro-TCB 검증 & 배포 바이너리 빌드', en: 'Step 5: Micro-TCB Verify & Ship' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Verify, Test, Build',
            code: `# 1) 정적 감사 (소유권 + 이펙트 + SMT 계약 + unsafe 금지)
snc verify modeling.sn --strict --forbid-unsafe

# 2) 샌드박스 누수 감사 실행 (누수 1바이트라도 있으면 종료 코드 111)
snc run raii_region.sn --sandbox --leak-fail

# 3) Windows / Linux 정적 실행 파일 크로스 빌드
snc build hello.sn --release -o out\\hello.exe
snc build hello.sn --target elf64 --release -o out\\hello-linux`
          }
        ]
      }
    ]
  },
  {
    slug: 'project-structure',
    category: 'start',
    badge: { ko: '프로젝트 구성', en: 'Project Layout' },
    title: {
      ko: '프로젝트 구조 · synapse.toml · 모듈 · 테스트',
      en: 'Project Structure, synapse.toml, Modules & Testing'
    },
    summary: {
      ko: '`snc init`으로 생성되는 표준 프로젝트 디렉터리 구조, `synapse.toml` 매니페스트, `use` 모듈 해결 규칙, 그리고 `snc test` 유닛/통합 테스트 작성법을 안내합니다.',
      en: 'Covers standard `snc init` project layout, `synapse.toml` manifest fields, `use` module resolution rules, and writing unit/integration tests with `snc test`.'
    },
    keywords: ['synapse.toml', 'init', 'use', 'module', 'test', 'project', '모듈', '테스트'],
    sections: [
      {
        id: 'layout-and-manifest',
        title: { ko: '표준 디렉터리 구조 & synapse.toml', en: 'Standard Directory Layout & synapse.toml' },
        blocks: [
          {
            kind: 'code',
            lang: 'text',
            filename: 'Project Tree',
            code: `my_app/
├── synapse.toml        # 패키지 메타데이터, 진입점, 의존성, 타깃 설정
├── sn.lock             # Ed25519 서명 + SHA-256 잠금 파일
├── src/
│   ├── main.sn         # 실행 진입점 (pub fn main)
│   └── helper.sn       # 로컬 모듈 (use helper;)
├── tests/
│   └── app_test.sn     # pub fn test_*() 유닛 테스트
└── out/                # snc build 기본 출력 디렉터리`
          },
          {
            kind: 'code',
            lang: 'toml',
            filename: 'synapse.toml',
            code: `[package]
name = "my_app"
version = "0.1.0"
entry = "src/main.sn"
target = "native"
strict = true

[build]
out_dir = "out"
selfhost = true

[dependencies]
# 로컬 패키지 경로 매핑 (use dsp_ui; -> <경로>/lib.sn 또는 <경로>.sn)
dsp_ui = "packages/synapse-dsp-ui/src"
synapse-dsp-ui = "packages/synapse-dsp-ui/src"`
          },
          {
            kind: 'table',
            caption: { ko: '`synapse.toml` 주요 섹션 및 설정 키', en: '`synapse.toml` Schema Reference' },
            columns: [
              { label: { ko: '섹션 · 키', en: 'Section & Key' } },
              { label: { ko: '기본값', en: 'Default' } },
              { label: { ko: '설명', en: 'Description' } }
            ],
            rows: [
              ['`[package].name`', '`"app"`', { ko: '기본 출력 바이너리 파일명 (`out/<name>.exe` 또는 `out/<name>`)', en: 'Default output binary stem (`out/<name>.exe` or `out/<name>`)' }],
              ['`[package].entry`', '`"src/main.sn"`', { ko: '`snc build` / `snc run` 인자 생략 시 사용할 기본 진입 파일', en: 'Default entry file when `snc build` / `snc run` is invoked with no path' }],
              ['`[build].out_dir`', '`"out"`', { ko: '`-o` 플래그 미지정 시 빌드 산출물 출력 디렉터리', en: 'Output directory used when `-o` is omitted' }],
              ['`[dependencies].<alias>`', '(없음)', { ko: '`use <alias>;` 또는 `use <alias>.<sub>;`의 로컬 패키지 소스 디렉터리 경로 (`<dir>/lib.sn`, `<dir>.sn`, `<dir>/<sub>.sn`)', en: 'Maps `use <alias>;` or `use <alias>.<sub>;` to a local package source directory (`<dir>/lib.sn`, `<dir>.sn`, `<dir>/<sub>.sn`)' }]
            ]
          }
        ]
      },
      {
        id: 'module-imports',
        title: { ko: '모듈 임포트 (`use`) 해석 우선순위 & 소스맵 보존', en: 'Module Import (`use`) Resolution Order & SourceMap' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc`는 소스 파일의 `use` 선언을 다음 4단계 우선순위로 자동 탐색해 중복 없이 1회만 병합합니다. 병합 시 모든 파일 경계에 `// @sn_file <path>` 마커를 삽입하므로 어느 모듈에서 오류가 나든 정확한 원본 파일명과 줄/열 번호를 표시합니다.',
              en: '`snc` resolves `use` declarations in a deterministic 4-step search order, deduplicating repeated imports and injecting `// @sn_file <path>` markers so diagnostics always point to the exact source file, line, and column.'
            }
          },
          {
            kind: 'list',
            ordered: true,
            items: [
              {
                lead: { ko: '`synapse.toml` `[dependencies]` 매핑', en: '`synapse.toml` `[dependencies]`' },
                text: {
                  ko: '`use dsp_ui;`처럼 `std.*`가 아닌 임포트는 먼저 `synapse.toml`의 `[dependencies]`에서 `<dep>/lib.sn`, `<dep>.sn` (하위 모듈은 `<dep>/<sub>.sn`) 순으로 탐색합니다.',
                  en: 'Non-`std` imports check `[dependencies]` first (`<dep>/lib.sn`, `<dep>.sn`, or `<dep>/<sub>.sn` for submodules).'
                }
              },
              {
                lead: { ko: '진입 파일 기준 상대 경로', en: 'Relative to Entry File Directory' },
                text: {
                  ko: '`use helper;` → `<entry_dir>/helper.sn`, `use net.codec;` → `<entry_dir>/net/codec.sn`.',
                  en: '`use helper;` → `<entry_dir>/helper.sn`, `use net.codec;` → `<entry_dir>/net/codec.sn`.'
                }
              },
              {
                lead: { ko: '현재 작업 디렉터리(CWD) 기준 경로', en: 'Relative to Current Working Directory' },
                text: {
                  ko: '프로젝트 루트 기준 `std/<mod>.sn` 또는 `<mod>.sn`을 탐색합니다.',
                  en: 'Checks `std/<mod>.sn` or `<mod>.sn` relative to CWD.'
                }
              },
              {
                lead: { ko: '컴파일러 루트(`std/`) 폴백', en: 'Compiler Root (`std/`) Fallback' },
                text: {
                  ko: '`use std.<mod>;`는 실행 중인 `snc` 바이너리 인접 `std/` 폴더에서 표준 라이브러리 57종을 자동 로드합니다.',
                  en: '`use std.<mod>;` falls back to the `std/` directory installed alongside the `snc` binary.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'writing-tests',
        title: { ko: '테스트 작성 (`snc test` & `--vm`)', en: 'Writing Tests (`snc test` & `--vm`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '테스트 파일에 `pub fn test_<name>() -> i64` 함수를 정의하고 성공 시 `0`, 실패 시 `0`이 아닌 오류 코드를 반환하면 `snc test`가 모든 `test_*` 함수를 자동 탐색해 실행합니다. `--vm --leak-fail`을 붙이면 테스트별 메모리 누수와 SNN 회귀 이력까지 자동 검사합니다.',
              en: 'Define `pub fn test_<name>() -> i64` functions returning `0` on pass and non-zero on failure. `snc test` auto-discovers and runs all `test_*` functions; add `--vm --leak-fail` to audit per-test memory leaks.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'tests/math_test.sn',
            code: `pub fn test_addition() -> i64 effects { pure } {
  if 20 + 22 != 42 { return 1; }
  return 0;
}

pub fn test_heap_zero_leak() -> i64 effects { mem } {
  let buf = mem_alloc(32);
  mem_set_i64(buf, 0, 99);
  let ok = mem_get_i64(buf, 0) == 99;
  mem_free(buf);
  if !ok { return 2; }
  return 0;
}`
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Run Test Suites',
            code: `# 네이티브 -O1 / --release 테스트
snc test tests\\math_test.sn
snc test tests\\math_test.sn --release

# 바이트코드 VM + 누수 감사 + JSON 리포트
snc test tests\\math_test.sn --vm --leak-fail --json`
          }
        ]
      }
    ]
  },
  {
    slug: 'migration-guides',
    category: 'start',
    badge: { ko: '마이그레이션', en: 'Migration Guides' },
    title: {
      ko: '타 언어에서 Synapse Lang으로 넘어오기',
      en: 'Coming from Rust, C/C++, Go/Zig & TypeScript'
    },
    summary: {
      ko: 'Rust, C/C++, Go/Zig, TypeScript/Python 개발자가 기존 멘탈 모델을 Synapse Lang의 OWN-ISLAND, 능력 이펙트, SMT 계약, AOT+VM 이중 엔진으로 빠르게 매핑할 수 있는 대조표입니다.',
      en: 'Side-by-side mental-model mapping for developers coming from Rust, C/C++, Go/Zig, and TypeScript/Python into Synapse Lang’s OWN-ISLAND, capability effects, SMT contracts, and dual AOT+VM engine.'
    },
    keywords: ['rust', 'cpp', 'c++', 'go', 'zig', 'typescript', 'python', 'compare', 'migration', '비교'],
    sections: [
      {
        id: 'language-comparison-matrix',
        title: { ko: '핵심 개념 1:1 매핑표', en: 'Core Concept 1:1 Mapping' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '관심사', en: 'Concern' } },
              { label: { ko: 'Rust / C++ / Zig', en: 'Rust / C++ / Zig' } },
              { label: { ko: 'Go / TypeScript / Python', en: 'Go / TypeScript / Python' } },
              { label: { ko: 'Synapse Lang', en: 'Synapse Lang' } }
            ],
            rows: [
              [
                { ko: '메모리 모델', en: 'Memory Model' },
                { ko: '라이프타임(`\'a`)·수동 `malloc`/Allocator', en: 'Lifetimes (`\'a`) or manual allocators' },
                { ko: '전역 STW GC (예측 불가 멈춤)', en: 'Global STW GC pauses' },
                { ko: 'OWN-ISLAND 5계층 (FBIP·Island·Side-Bitmap GC·Freeze)', en: 'OWN-ISLAND 5-tier (FBIP, Island, Side-Bitmap GC, Freeze)' }
              ],
              [
                { ko: '부작용 제어', en: 'Side-Effect Control' },
                { ko: '`unsafe` 블록 중심 (I/O·네트워크 구분 없음)', en: '`unsafe` blocks only (no I/O/net split)' },
                { ko: '런타임 권한 또는 미격리', en: 'Runtime permissions or unrestricted' },
                { ko: '함수 단위 `effects { pure|io|mem|ffi|gc }` (`E47`)', en: 'Per-function `effects { pure|io|mem|ffi|gc }` (`E47`)' }
              ],
              [
                { ko: '실행 방식', en: 'Execution Mode' },
                { ko: 'AOT 컴파일 전용 (외부 LLVM/링커 의존)', en: 'AOT-only (LLVM / system linker deps)' },
                { ko: '인터프리터 / JIT VM 전용', en: 'Interpreter / JIT VM only' },
                { ko: '단일 `snc` 내 **AOT 네이티브 + 프로덕션 VM** 동시 내장', en: 'Both **AOT Native + Production VM** in one `snc` binary' }
              ],
              [
                { ko: '컴파일 툴체인', en: 'Toolchain Footprint' },
                { ko: '500 MB ~ 4 GB (LLVM + MSVC/GCC)', en: '500 MB – 4 GB (LLVM + system SDK)' },
                { ko: '50 MB ~ 150 MB 런타임', en: '50 – 150 MB runtime' },
                { ko: '**~2 MB 단일 0-Dep 바이너리** (8종 크로스 타깃)', en: '**~2 MB single 0-dep binary** (8 cross targets)' }
              ]
            ]
          }
        ]
      },
      {
        id: 'from-rust',
        title: { ko: 'Rust 개발자를 위한 핵심 차이점', en: 'For Rust Developers' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '라이프타임 파라미터 없음', en: 'No Lifetime Parameters' },
                text: {
                  ko: "`fn foo<'a>(x: &'a T)` 대신 단명 스코프는 `region` / `Owned Island`(Tier 2), 순환 그래프는 `effects { gc }` 격리 슬랩(Tier 3), 멀티스레드 공유는 `freeze()`(Tier 4)로 해결합니다.",
                  en: "Replace `<'a>` lifetime plumbing with `region` / `Owned Island` (Tier 2) for scoped graphs, `effects { gc }` (Tier 3) for cycles, and `freeze()` (Tier 4) for zero-copy multi-threaded sharing."
                }
              },
              {
                lead: { ko: '명시적 능력 이펙트 & SMT 계약', en: 'Explicit Capability Effects & SMT Contracts' },
                text: {
                  ko: '순수 계산 함수는 `effects { pure }`로 파일·네트워크·할당 혼입을 컴파일 타임에 원천 봉쇄하며, `requires`/`ensures`로 범위 검증을 타입 수준에서 증명합니다.',
                  en: 'Mark pure kernels `effects { pure }` to statically forbid accidental I/O or heap allocation, and attach `requires`/`ensures` contracts checked by the 3-hop SMT solver.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'from-ts-py',
        title: { ko: 'TypeScript / Python 개발자를 위한 빠른 적응', en: 'For TypeScript & Python Developers' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '즉시 실행 워크플로우 유지', en: 'Keep Your Instant Run Loop' },
                text: {
                  ko: '개발 중에는 `snc run app.sn --vm`, `snc eval`, `snc repl`로 파이썬/Bun처럼 즉시 실행하고, 배포할 때만 `snc build app.sn --release`로 6.5 KB~수십 KB 네이티브 바이너리를 뽑습니다.',
                  en: 'Iterate instantly with `snc run app.sn --vm`, `snc eval`, and `snc repl` like Bun or Python, then emit a tiny native executable with `snc build app.sn --release` for production.'
                }
              },
              {
                lead: { ko: '익숙한 HTML/CSS UI 선언', en: 'Familiar HTML/CSS Declarative UI' },
                text: {
                  ko: 'Electron/WebView2 없이도 `std/ui_*`로 익숙한 Flexbox/Grid HTML 마크업과 커스텀 태그를 네이티브 OpenGL 창에 바로 렌더링할 수 있습니다.',
                  en: 'Write familiar Flexbox/Grid HTML markup and custom tags directly on OpenGL/SW without shipping Electron or WebView2.'
                }
              }
            ]
          }
        ]
      }
    ]
  }
];
