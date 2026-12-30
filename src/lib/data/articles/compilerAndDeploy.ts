import type { WikiArticle } from '../../types/wiki';

export const COMPILER_AND_DEPLOY_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'compiler-architecture',
    category: 'compiler',
    badge: { ko: '컴파일러 내부 구조', en: 'Compiler Internals' },
    title: {
      ko: '자가 호스팅 아키텍처 · 3-Stage 부트스트랩 · Pure-VEX/FMA3',
      en: 'Self-Hosting Architecture, 3-Stage Bootstrap & Pure-VEX/FMA3'
    },
    summary: {
      ko: '`snc` 단일 바이너리가 LLVM·Rust·C 컴파일러 없이 렉싱 → 파싱 → 타입/이펙트/SMT 검증 → SSA-O3 최적화 → Pure-VEX/FMA3/SSE2/ARM64/WASM/VM 코드 생성까지 스스로 수행하는 전체 파이프라인을 해부합니다.',
      en: 'Deep dive into how `snc` runs lexing, parsing, type/effect/SMT verification, SSA-O3 optimization, and Pure-VEX/FMA3/SSE2/ARM64/WASM/VM codegen completely self-hosted with zero LLVM or C toolchain dependencies.'
    },
    keywords: [
      'compiler',
      'self-hosting',
      'bootstrap',
      'stage2',
      'stage3',
      'fixed point',
      'ssa',
      'pure-vex',
      'fma3',
      'sse2',
      'dekker',
      'micro-tcb',
      'pgo',
      'trace',
      'perfetto',
      '아키텍처'
    ],
    sections: [
      {
        id: 'pipeline-stages',
        title: { ko: '0-Dep 단일 파이프라인 단계', en: 'Zero-Dep Unified Compiler Pipeline' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '단계', en: 'Stage' } },
              { label: { ko: '핵심 모듈', en: 'Core Modules' } },
              { label: { ko: '수행 작업', en: 'Responsibilities' } }
            ],
            rows: [
              ['1. Frontend & Preprocess', 'snc_lexer · snc_cfg · snc_macro · snc_island · snc_async · snc_generics', { ko: '`#[cfg]` 조건부 제거, 매크로 확장, `async`/제네릭 단형화, 토큰 스트림 생성', en: '`#[cfg]` pruning, macro expansion, `async`/generics lowering, tokenization' }],
              ['2. Static Verification', 'snc_self · snc_lang_ext · snc_own · snc_verify_smt · snc_tcb_kernel', { ko: '타입·불변성·이펙트·Taint/Secret 상수-시간(E88)·계층 락(E89)·OWN-ISLAND(E90–E95)·`prove`/`#[never_panics]`/`#[total]`(E75–E77)·AI 진단(`knownFacts`/`suggestedContract`)', en: 'Type, mutability, effect, Taint/Secret constant-time (E88), leveled locks (E89), OWN-ISLAND (E90–E95), `prove`/`#[never_panics]`/`#[total]` (E75–E77) & AI diagnostics (`knownFacts`/`suggestedContract`)' }],
              ['3. SSA-O3 Optimizer & TV', 'snc_ssa · snc_ssa_opt · snc_regalloc · snc_opt · snc_autovec · snc_pgo_lto', { ko: 'Braun Mem2Reg, SROA, GVN/LICM/Jump-Threading, Granlund-Montgomery 상수 나눗셈, 일반화 누산 TCO, 밀집 `match` LUT, AVX2 f64 자동벡터화, 증명 기반 가드 제거, 사후 번역 검증(Translation Validation + 자동 O1 폴백)', en: 'Braun Mem2Reg, SROA, GVN/LICM/Jump-Threading, Granlund-Montgomery constant div/mod, generalized accumulator TCO, dense `match` LUT, AVX2 f64 autovec, proof-driven guard elision & post-opt Translation Validation with automatic O1 fallback' }],
              ['4. Multi-Target Emitters', 'snc_pe_elf · snc_elf_dyn · snc_arm64 · snc_macho · snc_wasm · snc_vm · snc_simd', { ko: 'PE32+/DLL, ELF64/SO, ARM64 Linux, Mach-O 64, WASM 1.0 직접 방출 & `.snb` 바이트코드 VM', en: 'Direct PE32+/DLL, ELF64/SO, ARM64 Linux, Mach-O 64, WASM 1.0 emission & `.snb` bytecode VM' }]
            ]
          },
          {
            kind: 'table',
            caption: { ko: '최적화 티어별 동작 비교 (`-O0` vs `-O1` vs `--release/-O3`)', en: 'Optimization Tier Comparison (`-O0` vs `-O1` vs `--release/-O3`)' },
            columns: [
              { label: { ko: '플래그', en: 'Flag' }, align: 'center' },
              { label: { ko: '백엔드 경로', en: 'Backend Path' } },
              { label: { ko: '주요 특징 및 권장 용도', en: 'Features & Recommended Use' } }
            ],
            rows: [
              ['`-O0`', '직접 재귀 하강 코드젠 (최소 최적화)', { ko: '최단 컴파일 속도 · 디버깅 및 차등 퍼저 기준선 검증용', en: 'Fastest compile time · baseline for debugging & differential fuzzing' }],
              ['`-O1` (기본)', '재귀 하강 + 빈도 지향 레지스터 할당 + 소형 인라이닝', { ko: '빠른 개발 사이클(`snc run`/`snc test`)과 균형 잡힌 실행 속도', en: 'Balanced fast dev iteration (`snc run`/`snc test`) and solid runtime speed' }],
              ['`--release` (`-O3`)', 'Flat-Array SSA IR + 사후 번역 검증(TV) + Granlund-Montgomery + Pure-VEX/FMA3 + AVX2 AutoVec + 증명 기반 가드 제거', { ko: '프로덕션 최고 성능(`--notes`로 번역 검증 폴백 0건 감사, 증명된 분모 가드 제거, `island_alloc` 인라인 범프 하강)', en: 'Peak production performance (audit `fallbacks=0` via `--notes`, proof-driven guard elision, inline `island_alloc` bump)' }]
            ]
          }
        ]
      },
      {
        id: 'pure-vex-and-sse2',
        title: { ko: 'Pure-VEX · FMA3 및 --cpu sse2 0-VEX 감사', en: 'Pure-VEX, FMA3 & --cpu sse2 0-VEX Audit' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'AVX2 + FMA3 기본 프로필 (`--cpu avx2`)', en: 'Default AVX2 + FMA3 Profile (`--cpu avx2`)' },
                text: {
                  ko: '레거시 SSE와 VEX 명령이 섞일 때 발생하는 AVX-SSE 전환 패널티를 제거하는 Pure-VEX(`vmovsd`/`vaddsd`/`vmulsd`/`vsqrtsd`)와 하드웨어 단일 반올림 `vfmadd231sd`/`vfnmadd231sd`를 방출합니다.',
                  en: 'Emits Pure-VEX scalar/vector instructions (`vmovsd`/`vaddsd`/`vmulsd`/`vsqrtsd`) to eliminate AVX-SSE transition stalls, alongside hardware single-rounding `vfmadd231sd`/`vfnmadd231sd`.'
                }
              },
              {
                lead: { ko: 'SSE2 베이스라인 프로필 (`--cpu sse2`)', en: 'SSE2 Baseline Profile (`--cpu sse2`)' },
                text: {
                  ko: '생성 기계어에 VEX/AVX/FMA 명령이 단 1개도 들어가지 않도록 CI 디스어셈블리 감사(`SSE2_VEX_INSTR_COUNT = 0`)를 통과하며, `f64_fma`/`f64_fnma`는 Dekker 무오차 분할 소프트웨어 폴백으로 AVX2 하드웨어와 비트 일치 결과를 보장합니다.',
                  en: 'Passes CI disassembly audit (`SSE2_VEX_INSTR_COUNT = 0`) while executing `f64_fma`/`f64_fnma` via a Dekker exact-splitting fallback that matches hardware FMA3 bit-for-bit.'
                }
              },
              {
                lead: { ko: 'Chrome / Perfetto 빌드 트레이싱 (`--trace`)', en: 'Chrome / Perfetto Build Tracing (`--trace`)' },
                text: {
                  ko: '`snc build app.sn --release --trace trace.json`으로 렉싱·타입검사·SSA·코드젠 단계별 마이크로초 타임라인을 출력해 `ui.perfetto.dev`에서 즉시 프로파일링할 수 있습니다.',
                  en: 'Run `snc build app.sn --release --trace trace.json` to emit a microsecond-resolution timeline viewable directly in `ui.perfetto.dev`.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'three-stage-bootstrap',
        title: { ko: '3-Stage 자가 호스팅 고정점 & Micro-TCB 감사', en: '3-Stage Fixed Point & Micro-TCB Self-Audit' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse 컴파일러(`980 fns`)는 자기 자신을 3단계로 연속 빌드하여 `SHA256(Stage2) == SHA256(Stage3)` 비트 동일 고정점과 `O3 translation-validation fallbacks=0`을 매 CI 실행마다 검증합니다. Windows에서 크로스 컴파일한 Linux ELF64 바이너리와 Linux 실기에서 빌드한 Stage2 바이너리 역시 1바이트 차이 없이 일치합니다.',
              en: 'The Synapse compiler (`980 fns`) bootstraps itself across 3 stages on every CI run, proving `SHA256(Stage2) == SHA256(Stage3)` and `O3 translation-validation fallbacks=0`. Cross-compiled Windows-to-Linux ELF64 outputs are also bit-identical to native Linux Stage2 builds.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: '3-Stage Bootstrap & Micro-TCB Gate',
            code: `# 3-Stage 자가 부트스트랩
.\\bin\\snc.exe build selfhost\\snc_self.sn --release -o build\\snc1.exe
.\\build\\snc1.exe build selfhost\\snc_self.sn --release -o build\\snc2.exe
.\\build\\snc2.exe build selfhost\\snc_self.sn --release -o build\\snc3.exe

# Stage2 == Stage3 비트 동일 검증 + Micro-TCB 자가 감사
(Get-FileHash build\\snc2.exe).Hash -eq (Get-FileHash build\\snc3.exe).Hash
.\\build\\snc3.exe verify selfhost\\snc_self.sn --strict --forbid-unsafe`
          }
        ]
      }
    ]
  },
  {
    slug: 'cross-compile-deploy',
    category: 'compiler',
    badge: { ko: '크로스 컴파일 · 배포', en: 'Cross-Compile & Deploy' },
    title: {
      ko: '8종 타깃 크로스 컴파일 · Docker FROM scratch · Raspberry Pi 배포',
      en: '8-Target Cross-Compilation, Docker FROM scratch & Raspberry Pi Deploy'
    },
    summary: {
      ko: '추가 크로스 링커나 sysroot 없이 단일 `snc` 바이너리 하나로 Windows PE32+, Linux Static ELF64, ARM64 Linux(Raspberry Pi), macOS Apple Silicon Mach-O 64, WebAssembly 1.0, `.snb` 바이트코드를 생성하고 초경량 컨테이너로 배포합니다.',
      en: 'Cross-compile from any host to Windows PE32+, Linux Static ELF64, ARM64 Linux (Raspberry Pi), macOS Apple Silicon Mach-O 64, WebAssembly 1.0, and `.snb` bytecode without cross-linkers or sysroots.'
    },
    keywords: [
      'cross compile',
      'target',
      'elf64',
      'pe32',
      'arm64',
      'raspberry pi',
      'macos',
      'macho',
      'wasm',
      'docker',
      'scratch',
      'deploy',
      '크로스 컴파일',
      '배포'
    ],
    sections: [
      {
        id: 'target-matrix',
        title: { ko: '8종 네이티브 & 포터블 타깃 매트릭스', en: '8 Native & Portable Target Matrix' },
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
              ['wasm', 'WebAssembly 1.0 + SIMD128 (.wasm)', { ko: 'O(1) 프리리스트 선형 메모리 할당기 + `--emit-wit` JS/WIT 글루 생성', en: 'O(1) free-list allocator + optional `--emit-wit` JS/WIT glue' }],
              ['bytecode', 'Synapse Bytecode (.snb)', { ko: 'OS 무관 포터블 바이트코드 · 프로덕션 VM / 샌드박스 즉시 실행', en: 'OS-agnostic portable bytecode for production VM & sandbox execution' }]
            ]
          }
        ]
      },
      {
        id: 'one-command-cross-build',
        title: { ko: 'Windows에서 Linux · Raspberry Pi · macOS · WASM 동시 빌드', en: 'Cross-Build Linux, Raspberry Pi, macOS & WASM from One Host' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Cross-Compile Matrix',
            code: `# Linux x86-64 정적 PIE (glibc / musl 0% 의존)
snc build src\\server.sn --release --target elf64 -o dist\\server-linux-x64

# Raspberry Pi 3/4/5 (Linux AArch64 NEON)
snc build src\\edge_snn.sn --release --target arm64-linux -o dist\\edge-arm64

# macOS Apple Silicon (Ad-Hoc SHA-256 서명 포함)
snc build src\\cli.sn --release --target arm64-macos -o dist\\cli-macos-arm64

# WebAssembly 1.0 + JS/WIT 글루
snc build src\\dsp.sn --release --target wasm --emit-wit -o dist\\dsp.wasm`
          }
        ]
      },
      {
        id: 'docker-from-scratch',
        title: { ko: 'Docker FROM scratch 초경량 컨테이너 (< 100 KB)', en: 'Docker FROM scratch Micro-Container (< 100 KB)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`--target elf64` 출력물은 외부 공유 라이브러리(`ld-linux`, `libc.so.6`)를 전혀 요구하지 않는 순수 정적 PIE ELF64 바이너리입니다. 따라서 셸이나 OS 패키지가 전혀 없는 `FROM scratch` 컨테이너에 단일 파일만 복사해 공격 표면(Attack Surface)을 최소화할 수 있습니다.',
              en: 'Outputs from `--target elf64` are pure static PIE ELF64 executables with zero `libc.so.6` or dynamic loader dependencies. Copy the single file directly into `FROM scratch` for a sub-100 KB image with a minimal attack surface.'
            }
          },
          {
            kind: 'code',
            lang: 'text',
            filename: 'Dockerfile',
            code: `FROM scratch
COPY dist/server-linux-x64 /server
EXPOSE 8080
ENTRYPOINT ["/server"]`
          }
        ]
      }
    ]
  },
  {
    slug: 'ide-debugging',
    category: 'compiler',
    badge: { ko: 'IDE · LSP · DAP · 크래시 심볼화', en: 'IDE, LSP, DAP & Tracing' },
    title: {
      ko: 'VS Code / Open VSX · LSP 3.0 · DAP 디버깅 · RVA 크래시 추적',
      en: 'VS Code / Open VSX, LSP 3.0, DAP Debugging & Crash Tracing'
    },
    summary: {
      ko: '단일 `snc` 바이너리에 내장된 0-Dep LSP 3.0 언어 서버, 실시간 브레이크포인트 DAP 디버거, VS Code / Open VSX 공식 확장, 그리고 프로덕션 크래시 RVA 심볼화(`snc trace`) 사용법을 정리합니다.',
      en: 'Set up the official VS Code / Open VSX extension, built-in 0-Dep LSP 3.0 server, live breakpoint DAP debugger, and production RVA crash symbolization (`snc trace`).'
    },
    keywords: [
      'ide',
      'vscode',
      'open-vsx',
      'lsp',
      'dap',
      'debug',
      'breakpoint',
      'trace',
      'rva',
      'dbg',
      '디버깅',
      '자동완성'
    ],
    sections: [
      {
        id: 'vscode-and-lsp',
        title: { ko: 'VS Code / Cursor / Windsurf 확장 & 내장 LSP 3.0', en: 'VS Code / Open VSX Extension & Built-In LSP 3.0' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '공식 확장(`synapse-sn.synapse-snc`)을 설치하면 별도 데몬이나 Node.js 런타임 서버 없이 설치된 `snc lsp` 프로세스를 stdio JSON-RPC 2.0으로 직접 구동합니다.',
              en: 'Once you install the official extension (`synapse-sn.synapse-snc`), your editor spawns `snc lsp` directly over stdio JSON-RPC 2.0 — with zero Node.js server or background daemon dependencies.'
            }
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '실시간 진단 & Quick-Fix 코드 액션', en: 'Live Diagnostics & Quick-Fix Code Actions' },
                text: {
                  ko: '타이핑 즉시 `E10`–`E96` 오류, 누락된 `effects { ... }`, `let` → `let mut` 제안, 미사용 변수 경고를 에디터 인라인으로 표시합니다.',
                  en: 'Surfaces `E10`–`E96` diagnostics, missing `effects { ... }`, `let` → `let mut` quick fixes, and unused-binding hints as you type.'
                }
              },
              {
                lead: { ko: 'Hover 타입/이펙트 요약 · 정의 이동 · 자동완성', en: 'Hover Type/Effect Info, Go-to-Definition & Completions' },
                text: {
                  ko: '함수 심볼 위에 커서를 올리면 시그니처, 선언된 `effects`, `requires`/`ensures` 계약 요약과 `std/*` 모듈 자동완성을 즉시 제공합니다.',
                  en: 'Hover any symbol to inspect its signature, effect set, and `requires`/`ensures` contracts, with full `std/*` module completions.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'dap-debugger-and-rva',
        title: { ko: '실시간 DAP 브레이크포인트 디버깅 & RVA 크래시 심볼화', en: 'Live DAP Breakpoints & Production RVA Symbolization' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc dap`는 프로덕션 바이트코드 VM 엔진과 직결된 Debug Adapter Protocol 서버입니다. 소스 라인 브레이크포인트 설정, `Step Over` / `Step Into` / `Continue`, 콜 스택 및 지역 변수 슬롯 실시간 감사를 지원합니다. 네이티브 릴리즈 바이너리에서 예외가 발생한 경우에는 컴파일 시 생성되는 `.dbg` 테이블과 `snc trace` 명령으로 RVA 주소를 정확한 소스 파일·라인 번호로 역변환합니다.',
              en: '`snc dap` connects the Debug Adapter Protocol directly to the bytecode VM for source-line breakpoints, stepping (`Step Over`/`Step Into`/`Continue`), stack frames, and live local inspection. For native release crash reports, `snc trace` resolves any RVA back to the exact `.sn` file and line using the companion `.dbg` map.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'LSP, DAP & RVA Crash Tracing',
            code: `# 1. 에디터 LSP / DAP 서버 직접 구동 확인
snc lsp
snc dap

# 2. --debug 빌드 후 크래시 RVA 주소를 소스 파일/라인으로 심볼화
snc build src\\app.sn --release --debug -o build\\app.exe
snc trace build\\app.snc.dbg 0x1A4C`
          },
          {
            kind: 'code',
            lang: 'text',
            filename: '.vscode/launch.json (DAP Configuration)',
            code: `{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "synapse",
      "request": "launch",
      "name": "Debug Synapse (.sn) via snc dap",
      "program": "\${workspaceFolder}/src/main.sn",
      "stopOnEntry": false
    }
  ]
}`
          }
        ]
      }
    ]
  }
];
