import type { WikiArticle } from '../../types/wiki';

export const COMPILER_AND_REF_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'compiler-benchmarks',
    category: 'compiler',
    badge: { ko: '컴파일러 & 벤치마크', en: 'Compiler & Benchmarks' },
    title: {
      ko: '자가 호스팅 아키텍처 & 8개 언어 벤치마크',
      en: 'Self-Hosting Architecture & 8-Language Benchmarks'
    },
    summary: {
      ko: 'Pure-VEX & FMA3 코드 생성, `--cpu sse2|avx2` 타깃 선택(0-VEX 감사 + Dekker 폴백), SSA-O3/AVX2/NEON 자동 벡터화, 8개 네이티브 타깃, 그리고 동일 머신 Benchmarks Game 실측 차트를 제공합니다.',
      en: 'Explores the 3-stage self-hosting compiler, Pure-VEX + FMA3 codegen, `--cpu sse2|avx2` (0-VEX audit + Dekker fallback), 8 build targets, and interactive 8-language Benchmarks Game charts.'
    },
    keywords: [
      'benchmarks',
      'benchmark',
      'binary-trees',
      'fannkuch',
      'n-body',
      'ssa',
      'avx2',
      'fma3',
      'sse2',
      'dekker',
      'vex',
      'wasm',
      'arm64',
      'macho',
      'elf64',
      'pe32',
      '벤치마크',
      '성능'
    ],
    sections: [
      {
        id: 'interactive-benchmarks',
        title: { ko: 'Benchmarks Game 8개 언어 실측 비교', en: 'Benchmarks Game 8-Language Shootout' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '아래 데이터는 동일 Windows x86-64 머신에서 5회 실행 중앙값(median)을 측정하고 8개 언어 모두 비트 단위로 동일한 체크섬 출력을 검증한 공식 실측치입니다. 상단 탭으로 워크로드와 보기 모드(차트/표)를 전환해 비교할 수 있습니다.',
              en: 'All numbers below are 5-run medians collected on the same Windows x86-64 machine with bit-identical checksum verification across all 8 languages. Switch tabs to inspect each benchmark suite.'
            }
          },
          {
            kind: 'benchmarks'
          }
        ]
      },
      {
        id: 'pure-vex-and-cpu-targets',
        title: { ko: 'Pure-VEX · FMA3 & --cpu sse2|avx2 이중 코드젠', en: 'Pure-VEX, FMA3 & --cpu sse2|avx2 Dual Codegen' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'AVX2 + FMA3 기본 프로필 (`--cpu avx2`)', en: 'Default AVX2 + FMA3 Profile (`--cpu avx2`)' },
                text: {
                  ko: 'SSE 레거시와 VEX 명령 혼용으로 발생하는 AVX-SSE 전환 패널티를 제거하는 Pure-VEX(`vmovsd`/`vaddsd`/`vmulsd`/`vsqrtsd`)와 하드웨어 단일 반올림 `vfmadd231sd`/`vfnmadd231sd`를 방출합니다.',
                  en: 'Emits Pure-VEX scalar/vector ops (`vmovsd`/`vaddsd`/`vmulsd`/`vsqrtsd`) to avoid AVX-SSE transition stalls, plus hardware single-rounding `vfmadd231sd`/`vfnmadd231sd`.'
                }
              },
              {
                lead: { ko: 'SSE2 베이스라인 프로필 (`--cpu sse2`)', en: 'SSE2 Baseline Profile (`--cpu sse2`)' },
                text: {
                  ko: '사용자 코드젠에 VEX/AVX/FMA 명령이 단 1개도 포함되지 않도록 강제(`SSE2_VEX_INSTR_COUNT = 0` 감사 통과)하며, `f64_fma`/`f64_fnma`는 Dekker 무오차 분할 소프트웨어 폴백으로 AVX2 하드웨어와 비트 일치 결과를 보장합니다.',
                  en: 'Audited to emit zero VEX/AVX/FMA instructions (`SSE2_VEX_INSTR_COUNT = 0`) while executing `f64_fma`/`f64_fnma` through a Dekker exact-splitting fallback that matches hardware FMA3 bit-for-bit.'
                }
              },
              {
                lead: { ko: '3-Stage 비트 동일 자가 호스팅 고정점', en: '3-Stage Bit-Identical Self-Hosting Fixed Point' },
                text: {
                  ko: '`snc_self.sn` + 모듈화된 프런트엔드/SSA/VM/백엔드(`885 fns`)가 자신을 컴파일해 `SHA256(Stage2) == SHA256(Stage3)`를 만족하며, Windows와 Linux 모두 크로스 OS 고정점을 달성했습니다.',
                  en: '`snc_self.sn` and its modular compiler & VM passes (`885 fns`) bootstrap themselves to `SHA256(Stage2) == SHA256(Stage3)` across both Windows and Linux.'
                }
              }
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: '3-Stage Bootstrap Verification',
            code: `.\\bin\\snc.exe build selfhost\\snc_self.sn --release -o build\\snc1.exe
.\\build\\snc1.exe build selfhost\\snc_self.sn --release -o build\\snc2.exe
.\\build\\snc2.exe build selfhost\\snc_self.sn --release -o build\\snc3.exe

# Stage2 == Stage3 비트 동일 고정점 확인
(Get-FileHash build\\snc2.exe).Hash -eq (Get-FileHash build\\snc3.exe).Hash
.\\build\\snc3.exe verify selfhost\\snc_self.sn --strict --forbid-unsafe`
          }
        ]
      },
      {
        id: 'eight-build-targets',
        title: { ko: '8종 네이티브 & 포터블 빌드 타깃', en: '8 Native & Portable Build Targets' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '--target 값', en: '--target Flag' } },
              { label: { ko: '출력 포맷', en: 'Output Format' } },
              { label: { ko: '주요 특징', en: 'Highlights' } }
            ],
            rows: [
              ['native (기본)', 'Windows x86-64 PE32+ (.exe)', { ko: 'ASLR/DEP/HighEntropyVA, `--icon` `.rsrc` 임베딩, 4KB 스택 프로브', en: 'ASLR/DEP/HighEntropyVA, `--icon` `.rsrc` embedding, 4KB stack probe' }],
              ['native-dll / --dll', 'Windows x86-64 PE32+ (.dll)', { ko: '`.edata` 심볼 내보내기 + 다중 DLL `.idata` 지원', en: '`.edata` symbol exports + multi-DLL `.idata` imports' }],
              ['elf64', 'Linux x86-64 Static PIE ELF64', { ko: '외부 libc 0%, 자동 `0755` 권한, 7-size-class 슬랩 할당기', en: '0% libc dependency, auto `0755` chmod, 7-size-class slab allocator' }],
              ['elf64-dyn / elf64-so', 'Linux x86-64 Dynamic PIE / .so', { ko: 'System V AMD64 ABI, 동적 공유 라이브러리 링크', en: 'System V AMD64 ABI, dynamic shared library output' }],
              ['arm64-linux', 'Linux AArch64 Static ELF64', { ko: 'NEON 128-bit (`FMLA V0.2D`), 16-파라미터 스택 슬롯, Raspberry Pi 실기 검증', en: 'NEON 128-bit (`FMLA V0.2D`), 16-param stack ABI, verified on Raspberry Pi' }],
              ['arm64-macos', 'macOS Apple Silicon Mach-O 64', { ko: '`LC_UUID` + `LC_BUILD_VERSION` + Ad-Hoc SHA-256 CodeDirectory 서명', en: '`LC_UUID` + `LC_BUILD_VERSION` + Ad-Hoc SHA-256 CodeDirectory signing' }],
              ['wasm', 'WebAssembly 1.0 + SIMD128 (.wasm)', { ko: 'O(1) 프리리스트 선형 메모리 할당기 + `--wit` JS/WIT 글루 생성', en: 'O(1) free-list allocator + optional `--wit` JS/WIT glue' }],
              ['bytecode', 'Synapse Bytecode (.snb)', { ko: '프로덕션 VM 인터프리터: O(1) 힙 재활용·동적 확장, TCO, 클로저, extern FFI, SIMD, `--sandbox`/`--leak-fail`', en: 'Production VM interpreter: O(1) heap recycling & dynamic growth, TCO, closures, extern FFI, SIMD, `--sandbox`/`--leak-fail`' }]
            ]
          }
        ]
      },
      {
        id: 'dual-engine-vm',
        title: { ko: 'AOT 컴파일러 vs 프로덕션 바이트코드 VM 인터프리터', en: 'AOT Compiler vs Production Bytecode VM Interpreter' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang은 동일 프런트엔드(`#[cfg]`, 매크로, OWN-ISLAND, `async`, 제네릭/`dyn Trait`, 소유권 검사)를 공유하는 두 개의 프로덕션 실행 엔진을 단일 `snc` 바이너리에 내장합니다. 일반 `--vm` 모드는 스텝 무제한·512 MB 기본 한도·O(1) 해시 힙 슬롯 재활용 및 동적 확장(최대 100만 동시 객체)·O(1) 꼬리 호출(TCO)·`extern "C"` FFI·SIMD 직결을 제공하며, `--sandbox` 모드는 지연 해제 격리(UAF/Double-Free/OOB/Leak 100% 탐지)와 이펙트·스텝 상한을 강제합니다.',
              en: 'Synapse Lang ships two production execution engines sharing one frontend (`#[cfg]`, macros, OWN-ISLAND, `async`, generics/`dyn Trait`, ownership checker) inside `snc`. Standard `--vm` runs with unlimited steps, 512 MB default cap, O(1) hash-indexed heap recycling & dynamic growth (up to 1M live objects), O(1) tail-call optimization, `extern "C"` FFI, and native SIMD; `--sandbox` enforces quarantine delayed-free auditing (UAF/Double-Free/OOB/Leak) plus strict effect and step limits.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '구분', en: 'Capability' } },
              { label: { ko: 'AOT 네이티브 (`snc run` / `build`)', en: 'AOT Native (`snc run` / `build`)' } },
              { label: { ko: '프로덕션 VM (`snc run --vm`)', en: 'Production VM (`snc run --vm`)' } },
              { label: { ko: '샌드박스 VM (`--sandbox`)', en: 'Sandbox VM (`--sandbox`)' } }
            ],
            rows: [
              [
                { ko: '실행 한도', en: 'Runtime Limits' },
                { ko: 'OS 네이티브 무제한', en: 'Native OS unlimited' },
                { ko: '스텝 무제한 · 512 MB · 동적 힙 확장', en: 'Unlimited steps · 512 MB · dynamic heap' },
                { ko: '2,000만 스텝 · 32 MB · 격리 힙', en: '20M steps · 32 MB · quarantined heap' }
              ],
              [
                { ko: '언어·FFI 지원', en: 'Language & FFI' },
                { ko: '전체 문법 + OS C-콜백(CreateThread/WndProc)', en: 'Full language + OS C-callbacks (CreateThread/WndProc)' },
                { ko: '클로저·TCO·`extern "C"` FFI·`dll_call`·SIMD·`.snb` 캐시', en: 'Closures, TCO, `extern "C"` FFI, `dll_call`, SIMD, `.snb` cache' },
                { ko: '`pure|io|mem|gc` 기본 (FFI/Shell/FS 기본 차단)', en: '`pure|io|mem|gc` default (FFI/Shell/FS blocked)' }
              ],
              [
                { ko: '메모리 안전성', en: 'Memory Safety' },
                { ko: '정적 소유권·이펙트·OWN-ISLAND 컴파일 검증', en: 'Static ownership, effects & OWN-ISLAND checks' },
                { ko: 'O(1) 해시 경계·UAF·OOM 가드 + 즉시 OS 해제', en: 'O(1) hash bounds/UAF/OOM guard + real OS free' },
                { ko: '지연 해제 격리 감사 (UAF 107 / DF 108 / Leak 111)', en: 'Delayed-free quarantine (UAF 107 / DF 108 / Leak 111)' }
              ],
              [
                { ko: '최적 용도', en: 'Best Fit' },
                { ko: '초고속 서버, 실시간 오디오 DSP, GUI, 배포 바이너리', en: 'High-throughput servers, real-time DSP, GUI, release binaries' },
                { ko: '즉시 스크립팅, REPL, `eval`, `.snb` 포터블 실행, DAP 디버깅', en: 'Instant scripting, REPL, `eval`, portable `.snb`, live DAP' },
                { ko: '비신뢰 플러그인, AI 에이전트 코드 실행 (`snc vm-rpc`)', en: 'Untrusted plugins, AI agent execution (`snc vm-rpc`)' }
              ]
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Production VM & Sandbox CLI',
            code: `# 프로덕션 바이트코드 VM 실행 (.snb 캐시 자동 저장·재사용, 스텝 무제한)
snc run app.sn --vm

# 비신뢰 코드 격리 샌드박스 실행 (UAF/Double-Free/OOB/Leak + JSON 스냅샷)
snc run untrusted.sn --sandbox --leak-fail --max-steps=500000 --json

# 즉시 표현식 평가 & 대화형 REPL
snc eval "21 * 2"
snc repl`
          }
        ]
      }
    ]
  },
  {
    slug: 'cli-tooling',
    category: 'reference',
    badge: { ko: 'CLI & 툴체인', en: 'CLI & Tooling' },
    title: {
      ko: 'CLI 명령 · 빌드 플래그 · LSP/DAP · FFI · 패키지 서명',
      en: 'CLI Commands, Build Flags, LSP/DAP, FFI & Package Signing'
    },
    summary: {
      ko: '단일 `snc` 바이너리에 통합된 모든 CLI 서브커맨드, 최적화/하드닝/트레이싱 플래그, LSP 3.0 & DAP 서버, C/Rust/C++/Tauri 바인딩 생성기 및 0-Dep Ed25519 공급망 서명을 정리합니다.',
      en: 'Complete reference for every `snc` subcommand, optimization/hardening/tracing flags, built-in LSP 3.0 & DAP servers, C/Rust/C++/Tauri FFI generators, and 0-Dep RFC 8032 Ed25519 package signing.'
    },
    keywords: [
      'cli',
      'snc',
      'build',
      'run',
      'check',
      'verify',
      'test',
      'lsp',
      'dap',
      'cimport',
      'rsimport',
      'cppimport',
      'bindgen',
      'pkg',
      'ed25519',
      'trace',
      'hardened',
      'fuel'
    ],
    sections: [
      {
        id: 'cli-commands-table',
        title: { ko: 'snc 서브커맨드 전체 레퍼런스', en: 'Complete snc Subcommand Reference' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '명령어', en: 'Command' } },
              { label: { ko: '설명', en: 'Description' } }
            ],
            rows: [
              ['snc init [dir]', { ko: '`synapse.toml` 및 시작 프로젝트 `src/main.sn` 생성', en: 'Scaffold `synapse.toml` and starter `src/main.sn`' }],
              ['snc build <in.sn> [flags]', { ko: '8개 타깃 네이티브·WASM·바이트코드 컴파일 (`b4:` 전체 콘텐츠 SHA-256 증분 캐시)', en: 'Compile to 8 native/WASM/bytecode targets with `b4:` full-content SHA-256 incremental cache' }],
              ['snc run <in.sn> [--release] [--cpu ...] [--vm]', { ko: '네이티브 즉시 실행 또는 세대 가드 VM 실행 (`--sandbox`, `--leak-fail`)', en: 'Execute natively or inside the generational-heap VM (`--sandbox`, `--leak-fail`)' }],
              ['snc check <in.sn> [--strict] [--json] [--no-cache]', { ko: '타입·이펙트·오염도·소유권 고속 검사 및 AI Fix-It JSON 출력', en: 'Fast type/effect/taint/ownership checker with optional Fix-It JSON' }],
              ['snc verify <in.sn> [--strict] [--forbid-unsafe]', { ko: '독립 Micro-TCB 정적 감사 및 `--emit-verdict <path>` 판정 JSON 생성', en: 'Independent Micro-TCB audit with optional `--emit-verdict <path>` JSON' }],
              ['snc test <path.sn> [--vm] [--leak-fail]', { ko: '`pub fn test_*()` 자동 탐색·실행 (`#[cfg]` 프리패스 및 누수 감사 포함)', en: 'Auto-discover & execute `pub fn test_*()` suites with leak auditing' }],
              ['snc eval "<expr>" [--json] | snc repl | snc vm-rpc', { ko: '단일 표현식 즉시 평가, 대화형 REPL, 지속형 NDJSON AI/MCP RPC 워커', en: 'Instant expression eval, interactive REPL, and persistent NDJSON RPC worker' }],
              ['snc lsp | snc dap', { ko: '0-Dep stdio JSON-RPC 2.0 LSP 3.0 서버 및 실시간 브레이크포인트 DAP 디버거', en: 'Zero-dep stdio JSON-RPC 2.0 LSP 3.0 server & live breakpoint DAP debugger' }],
              ['snc cimport | rsimport | cppimport | bindgen', { ko: 'C 헤더, Rust(`catch_unwind`), C++(`try/catch`), Tauri v2 자동 FFI 바인딩 생성', en: 'Generate C, Rust (`catch_unwind`), C++ (`try/catch`), and Tauri v2 FFI bindings' }],
              ['snc pkg <search|publish|install|lock|keygen|sign-pk|verify-pk>', { ko: '중앙 레지스트리, SemVer 해결, 0-Dep RFC 8032 Ed25519 패키지 서명·검증', en: 'Registry client, SemVer solver, and 0-Dep RFC 8032 Ed25519 signing/verification' }],
              ['snc hash <file> | snc trace <dbg> <rva> | snc bootstrap | snc clean', { ko: 'FIPS 180-4 SHA-256, 크래시 RVA 심볼화, 3-Stage 자가 부트스트랩, 캐시 정리', en: 'FIPS 180-4 SHA-256, crash RVA symbolizer, 3-stage bootstrap, cache cleanup' }]
            ]
          }
        ]
      },
      {
        id: 'build-flags',
        title: { ko: '주요 빌드 & 보안 하드닝 플래그', en: 'Key Build & Security Hardening Flags' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Build Flags Examples',
            code: `# 최고 성능 릴리즈 빌드 (SSA-O3 + Pure-VEX + FMA3 + AVX2 AutoVec)
snc build app.sn --release --lto -o app.exe

# 구형 x86-64 CPU 호환 (VEX 0개 + Dekker 무오차 FMA 폴백)
snc build app.sn --release --cpu sse2 -o app_sse2.exe

# Chrome / Perfetto 타임라인 프로파일링 (ui.perfetto.dev 호환)
snc build app.sn --release --trace build_trace.json -o app.exe

# 비신뢰 플러그인/코드용 결정론 루프 연료(fuel) 하드닝 (소진 시 ud2 트랩)
snc build plugin.sn --hardened --fuel 10000000 -o plugin_safe.exe

# Windows PE32+ 실행 파일에 .ico 아이콘 리소스(.rsrc) 직접 내장
snc build app.sn --release --icon assets\\synapse.ico -o app.exe`
          },
          {
            kind: 'callout',
            tone: 'security',
            title: { ko: '0-Dep 공급망 암호화 서명 (RFC 8032 Ed25519)', en: 'Zero-Dep Cryptographic Supply Chain (RFC 8032 Ed25519)' },
            body: {
              ko: '`snc_ed25519.sn`은 외부 암호화 라이브러리 없이 순수 `.sn`으로 FIPS 180-4 SHA-512 및 GF(2^255-19) Ed25519를 구현하며 공식 RFC 8032 테스트 벡터 #2/#3과 비트 단위로 일치합니다. `snc pkg install`은 SHA-256 + Ed25519 서명 변조를 즉시 거부합니다.',
              en: '`snc_ed25519.sn` implements FIPS 180-4 SHA-512 and GF(2^255-19) Ed25519 in pure `.sn`, verified bit-exact against RFC 8032 Test Vectors #2 and #3. `snc pkg install` automatically rejects SHA-256 or signature tampering.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'stdlib-catalog',
    category: 'reference',
    badge: { ko: '표준 라이브러리 · 55모듈', en: 'Standard Library · 55 Modules' },
    title: {
      ko: '표준 라이브러리 카탈로그 (std/* 55종)',
      en: 'Standard Library Catalog (55 std/* Modules)'
    },
    summary: {
      ko: '코어 자료구조, OWN-ISLAND 메모리, 크로스 플랫폼 OS/비동기/네트워크, SNN 오디오 DSP, Zero-WebView UI 엔진 12모듈, 보안/FFI까지 55개 전체 표준 모듈을 실시간 필터로 탐색하세요.',
      en: 'Browse and filter all 55 `std/*.sn` modules covering core data structures, OWN-ISLAND memory, cross-platform OS/async/net, SNN DSP, the 12-module Zero-WebView UI engine, and security/FFI.'
    },
    keywords: [
      'std',
      'stdlib',
      'modules',
      'library',
      'vec',
      'map',
      'json',
      'island',
      'ring',
      'snn',
      'ui_dom',
      '표준 라이브러리'
    ],
    sections: [
      {
        id: 'interactive-stdlib',
        title: { ko: '전체 55개 모듈 탐색기', en: 'Interactive 55-Module Explorer' },
        blocks: [
          {
            kind: 'stdCatalog'
          }
        ]
      }
    ]
  },
  {
    slug: 'error-codes',
    category: 'reference',
    badge: { ko: '진단 레퍼런스 · E10–E96', en: 'Diagnostics · E10–E96' },
    title: {
      ko: '컴파일러 오류 코드 & Fix-It 가이드 (E10–E96)',
      en: 'Compiler Error Codes & Fix-It Guide (E10–E96)'
    },
    summary: {
      ko: '렉서·파서(`E10`–`E20`), 타입·소유권·이펙트(`E40`–`E49`), SMT 계약(`E71`–`E73`), 보안·트레이트·비동기(`E81`–`E87`), OWN-ISLAND(`E90`–`E95`), 16-파라미터 한도(`E96`) 전체 진단 코드와 해결 방법을 제공합니다.',
      en: 'Complete searchable index of `snc` compiler diagnostics from `E10` to `E96` — covering syntax, types, ownership, effects, SMT contracts, security taint/secret, async borrows, and OWN-ISLAND safety.'
    },
    keywords: [
      'error',
      'errors',
      'diagnostics',
      'E10',
      'E45',
      'E47',
      'E48',
      'E72',
      'E73',
      'E81',
      'E82',
      'E83',
      'E87',
      'E90',
      'E91',
      'E92',
      'E93',
      'E94',
      'E95',
      'E96',
      '오류 코드'
    ],
    sections: [
      {
        id: 'diagnostic-index',
        title: { ko: '진단 코드 검색 및 해결 가이드', en: 'Searchable Diagnostic Index' },
        blocks: [
          {
            kind: 'errorTable'
          }
        ]
      }
    ]
  }
];
