import type { WikiArticle } from '../../types/wiki';

export const REFERENCE_DOCS_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'cli-tooling',
    category: 'reference',
    badge: { ko: 'CLI & 툴체인', en: 'CLI & Tooling' },
    title: {
      ko: 'CLI 명령 · 빌드 플래그 · 하드닝 · 프로파일링 레퍼런스',
      en: 'CLI Commands, Build Flags, Hardening & Profiling Reference'
    },
    summary: {
      ko: '단일 `snc` 바이너리에 통합된 모든 CLI 서브커맨드, 최적화·CPU 프로필·하드닝·트레이싱 플래그, REPL/eval/VM-RPC 및 0-Dep 패키지 서명 명령을 총정리합니다.',
      en: 'Complete reference for every `snc` subcommand, optimization/CPU/hardening/tracing flags, REPL/eval/VM-RPC tools, and 0-Dep package signing commands.'
    },
    keywords: [
      'cli',
      'snc',
      'build',
      'run',
      'check',
      'verify',
      'test',
      'eval',
      'repl',
      'vm-rpc',
      'lsp',
      'dap',
      'cimport',
      'rsimport',
      'cppimport',
      'bindgen',
      'pkg',
      'snn',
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
              ['snc run <in.sn> [--release] [--cpu ...] [--vm]', { ko: 'AOT 네이티브 즉시 실행 또는 프로덕션 바이트코드 VM 실행 (`--sandbox`, `--leak-fail`)', en: 'Execute natively or inside the production bytecode VM (`--sandbox`, `--leak-fail`)' }],
              ['snc check <in.sn> [--strict] [--json] [--no-cache]', { ko: '타입·이펙트·오염도·소유권 고속 검사 및 AI Fix-It JSON 출력', en: 'Fast type/effect/taint/ownership checker with optional Fix-It JSON' }],
              ['snc verify <in.sn> [--strict] [--forbid-unsafe]', { ko: '독립 Micro-TCB 정적 감사 및 `--emit-verdict <path>` 판정 JSON 생성', en: 'Independent Micro-TCB audit with optional `--emit-verdict <path>` JSON' }],
              ['snc test <path.sn> [--vm] [--leak-fail]', { ko: '`pub fn test_*()` 자동 탐색·실행 (`#[cfg]` 프리패스 및 누수 감사 포함)', en: 'Auto-discover & execute `pub fn test_*()` suites with leak auditing' }],
              ['snc eval "<expr>" [--json] | snc repl | snc vm-rpc', { ko: '단일 표현식 즉시 평가, 대화형 REPL, 지속형 NDJSON AI/MCP RPC 워커', en: 'Instant expression eval, interactive REPL, and persistent NDJSON RPC worker' }],
              ['snc lsp | snc dap', { ko: '0-Dep stdio JSON-RPC 2.0 LSP 3.0 서버 및 실시간 브레이크포인트 DAP 디버거', en: 'Zero-dep stdio JSON-RPC 2.0 LSP 3.0 server & live breakpoint DAP debugger' }],
              ['snc cimport | rsimport | cppimport | bindgen', { ko: 'C 헤더, Rust(`catch_unwind`), C++(`try/catch`), Tauri v2 자동 FFI 바인딩 생성', en: 'Generate C, Rust (`catch_unwind`), C++ (`try/catch`), and Tauri v2 FFI bindings' }],
              ['snc pkg <search|publish|install|lock|keygen|sign-pk|verify-pk>', { ko: '중앙 레지스트리, SemVer 해결, 0-Dep RFC 8032 Ed25519 패키지 서명·검증', en: 'Registry client, SemVer solver, and 0-Dep RFC 8032 Ed25519 signing/verification' }],
              ['snc snn <status|bench|compile-md|keygen|sign|verify|export-md|inspect>', { ko: 'SNN 엔진 진단·벤치마크, `.md` → `SNJV` 0-Copy 컴파일, Ed25519 가중치 서명·검증 및 감사 카드 검사', en: 'SNN status/bench, `.md` → `SNJV` 0-Copy compilation, Ed25519 weight signing/verification & card inspection' }],
              ['snc hash <file> | snc trace <dbg> <rva> | snc bootstrap | snc clean', { ko: 'FIPS 180-4 SHA-256, 크래시 RVA 심볼화, 3-Stage 자가 부트스트랩, 캐시 정리', en: 'FIPS 180-4 SHA-256, crash RVA symbolizer, 3-stage bootstrap, cache cleanup' }]
            ]
          }
        ]
      },
      {
        id: 'build-flags',
        title: { ko: '주요 빌드 · VM · 보안 하드닝 플래그', en: 'Key Build, VM & Security Hardening Flags' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Build & Runtime Flags',
            code: `# 최고 성능 릴리즈 빌드 (SSA-O3 + Pure-VEX + FMA3 + AVX2 AutoVec)
snc build app.sn --release --lto -o app.exe

# 구형 x86-64 CPU 호환 (VEX 0개 + Dekker 무오차 FMA 폴백)
snc build app.sn --release --cpu sse2 -o app_sse2.exe

# 프로덕션 VM 실행 vs 격리 샌드박스 실행 (누수 감사 + JSON 스냅샷)
snc run app.sn --vm
snc run untrusted.sn --sandbox --leak-fail --max-steps=500000 --json

# Chrome / Perfetto 타임라인 프로파일링 (ui.perfetto.dev 호환)
snc build app.sn --release --trace build_trace.json -o app.exe

# 비신뢰 플러그인용 결정론 루프 연료(fuel) 하드닝 (소진 시 ud2 트랩)
snc build plugin.sn --hardened --fuel 10000000 -o plugin_safe.exe

# Windows PE32+ 실행 파일에 .ico 아이콘 리소스(.rsrc) 직접 내장
snc build app.sn --release --icon assets\\synapse.ico -o app.exe`
          }
        ]
      }
    ]
  },
  {
    slug: 'stdlib-catalog',
    category: 'reference',
    badge: { ko: '표준 라이브러리 · 57모듈', en: 'Standard Library · 57 Modules' },
    title: {
      ko: '표준 라이브러리 카탈로그 (std/* 57종)',
      en: 'Standard Library Catalog (57 std/* Modules)'
    },
    summary: {
      ko: '코어 자료구조, OWN-ISLAND 메모리, 크로스 플랫폼 OS/비동기/네트워크, SNN·MDW·오디오 DSP, Zero-WebView UI 엔진 12모듈, 보안/FFI까지 57개 전체 표준 모듈을 실시간 필터로 탐색하세요.',
      en: 'Browse and filter all 57 `std/*.sn` modules covering core data structures, OWN-ISLAND memory, cross-platform OS/async/net, SNN/MDW/audio DSP, the 12-module Zero-WebView UI engine, and security/FFI.'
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
      'snn_jev',
      'snn_md',
      'ui_dom',
      '표준 라이브러리'
    ],
    sections: [
      {
        id: 'interactive-stdlib',
        title: { ko: '전체 57개 모듈 탐색기', en: 'Interactive 57-Module Explorer' },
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
  },
  {
    slug: 'faq',
    category: 'reference',
    badge: { ko: '자주 묻는 질문', en: 'FAQ & Disambiguation' },
    title: {
      ko: '자주 묻는 질문 (FAQ) & 동명 프로젝트 구분',
      en: 'Frequently Asked Questions (FAQ) & Disambiguation'
    },
    summary: {
      ko: '외부 툴체인 의존성, AOT vs VM 인터프리터 선택 기준, OWN-ISLAND vs Rust Borrow Checker 차이, 라이선스 및 동명 프로젝트 구분 등 핵심 질문에 답합니다.',
      en: 'Direct answers on zero-dependency self-hosting, choosing AOT vs Production VM, OWN-ISLAND vs Rust borrow checking, licensing, and disambiguation from similarly named projects.'
    },
    keywords: [
      'faq',
      'questions',
      'disambiguation',
      'azure',
      'rust',
      'zig',
      'llvm',
      'license',
      'vm',
      'aot',
      '질문'
    ],
    sections: [
      {
        id: 'faq-disambiguation',
        title: { ko: 'Microsoft Azure Synapse나 다른 "Synapse" 프로젝트와 같은 건가요?', en: 'Is this related to Microsoft Azure Synapse or other "Synapse" tools?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '아니요. Synapse Lang(`synapse-sn/synapse-lang`, 컴파일러 `snc`, 소스 확장자 `.sn`, 바이트코드 `.snb`)은 완전히 독립적인 0-의존성 자가 호스팅 시스템 프로그래밍 언어입니다. Microsoft Azure Synapse Analytics, Matrix Synapse 홈서버, 또는 양자 컴퓨팅 DSL과는 전혀 무관합니다.',
              en: 'No. Synapse Lang (`synapse-sn/synapse-lang`, compiler `snc`, `.sn` source, `.snb` bytecode) is a completely independent zero-dependency self-hosting systems language. It is unrelated to Microsoft Azure Synapse Analytics, Matrix Synapse, or quantum DSLs.'
            }
          }
        ]
      },
      {
        id: 'faq-zero-dep',
        title: { ko: '정말 Rust, LLVM, MSVC, GCC를 전혀 설치하지 않아도 되나요?', en: 'Do I really need zero Rust, LLVM, MSVC, or GCC installed?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '네. `snc` 자체가 순수 Synapse 코드로 작성되어 PE32+, ELF64, Mach-O 64, WASM 1.0, `.snb` 바이너리를 직접 방출합니다. 약 2 MB짜리 단일 바이너리 `snc` 하나만 받으면 Windows/Linux/macOS 어디서나 추가 SDK·링커·C 런타임 설치 없이 8개 타깃으로 즉시 빌드·실행할 수 있습니다.',
              en: 'Yes. `snc` is self-hosted in pure Synapse and emits PE32+, ELF64, Mach-O 64, WASM 1.0, and `.snb` binaries directly. Downloading the ~2 MB `snc` binary gives you the full compiler, VM interpreter, LSP, DAP, verifier, and package manager with zero external toolchains.'
            }
          }
        ]
      },
      {
        id: 'faq-aot-vs-vm',
        title: { ko: '언제 AOT 네이티브를 쓰고, 언제 프로덕션 --vm / --sandbox를 쓰나요?', en: 'When should I use AOT Native vs Production --vm vs --sandbox?' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'AOT 네이티브 (`snc build --release`)', en: 'AOT Native (`snc build --release`)' },
                text: {
                  ko: '최고 처리량 서버, 48kHz 실시간 오디오 DSP, Zero-WebView GUI 앱, `FROM scratch` 컨테이너 배포에 사용합니다.',
                  en: 'Best for high-throughput servers, 48kHz real-time audio DSP, Zero-WebView GUI apps, and `FROM scratch` containers.'
                }
              },
              {
                lead: { ko: '프로덕션 VM (`snc run --vm`)', en: 'Production VM (`snc run --vm`)' },
                text: {
                  ko: '컴파일 대기 없는 즉시 스크립팅, `snc eval`/`snc repl`, OS 무관 `.snb` 바이트코드 배포, 실시간 브레이크포인트 DAP 디버깅에 최적입니다.',
                  en: 'Best for instant zero-compile scripting, `snc eval`/`snc repl`, portable `.snb` bytecode deployment, and live DAP debugging.'
                }
              },
              {
                lead: { ko: '격리 샌드박스 (`snc run --sandbox --leak-fail`)', en: 'Quarantined Sandbox (`snc run --sandbox --leak-fail`)' },
                text: {
                  ko: 'AI 에이전트가 생성한 코드, 외부 사용자 플러그인, 테스트 스위트 메모리 누수/UAF/Double-Free 감사에 사용합니다.',
                  en: 'Best for untrusted AI-generated code, user plugins, and strict UAF/Double-Free/OOB/Leak auditing.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'faq-own-island-vs-rust',
        title: { ko: 'OWN-ISLAND는 Rust Borrow Checker나 Go GC와 무엇이 다른가요?', en: 'How does OWN-ISLAND differ from Rust Borrow Checking or Go GC?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Rust는 순환 그래프나 트리를 짤 때 `Rc<RefCell<T>>`나 인덱스 아레나로 우회해야 하고, Go는 전역 STW/백그라운드 GC가 모든 할당에 개입합니다. Synapse의 OWN-ISLAND는 일반적인 트리·요청 버퍼는 SSA 인라인 범프 할당 + O(1) 일괄 해제(Tier 2)와 멀티스레드 제로-카피 동결(Tier 4)로 처리하고, 순환 그래프가 꼭 필요한 지점만 `effects { gc }`가 붙은 함수 안의 0바이트 헤더 Side-Bitmap Micro-GC(Tier 3)로 국소 격리합니다.',
              en: 'Instead of forcing every graph through `Rc<RefCell<T>>` or putting the entire process under a global GC, OWN-ISLAND handles request/tree lifetimes via SSA inline bump + O(1) bulk drop (Tier 2) and lock-free frozen sharing (Tier 4), while confining cyclic graphs strictly to `effects { gc }` functions backed by a 0-byte-header Side-Bitmap Micro-GC (Tier 3).'
            }
          }
        ]
      }
    ]
  }
];
