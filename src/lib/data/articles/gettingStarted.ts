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
    keywords: [
      'synapse',
      'snc',
      'self-hosting',
      'bootstrap',
      'overview',
      '개요',
      '설계',
      '고정점',
      'disambiguation'
    ],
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
                value: '1.99 MB',
                detail: {
                  ko: '2,089,984 B · Stage2 == Stage3 비트 동일 고정점',
                  en: '2,089,984 B · Stage2 == Stage3 bit-identical fixed point'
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
                  ko: '-O0 / -O1 / avx2 / sse2 / --vm · 100케이스 실패 0건',
                  en: '-O0 / -O1 / avx2 / sse2 / --vm · 100 cases, 0 failures'
                },
                accent: 'cyan'
              },
              {
                label: { ko: 'n-body 가속 & 크기', en: 'n-body Speedup & Size' },
                value: '211.9 ms',
                detail: {
                  ko: 'Pure-VEX+FMA3 2.00× 가속 · 출력 실행 파일 6.5 KB',
                  en: '2.00× Pure-VEX+FMA3 speedup · 6.5 KB native binary'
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
                  ko: '외부 링커·LLVM·MSVC·GCC 없이 단일 `snc` 바이너리가 8종 타깃(PE32+/DLL, ELF64/SO, Linux ARM64, macOS Mach-O, WASM 1.0+SIMD128, `.snb` 바이트코드)을 생성하며, 동시에 O(1) 힙 슬롯 재활용·동적 확장, O(1) 꼬리 호출 최적화(TCO), 클로저·`extern "C"` FFI·SIMD를 지원하는 프로덕션 바이트코드 인터프리터(`--vm`)와 격리 샌드박스(`--sandbox`)를 내장합니다.',
                  en: 'A single `snc` binary emits 8 targets (PE32+/DLL, ELF64/SO, Linux ARM64, macOS Mach-O, WASM 1.0+SIMD128, `.snb` bytecode) with zero external toolchain, and also includes a production bytecode VM interpreter (`--vm`) with O(1) heap recycling & dynamic growth, O(1) tail-call optimization, closures, `extern "C"` FFI, hardware SIMD, and strict `--sandbox` quarantine.'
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
                  ko: '모든 함수가 `effects { pure | io | mem | net | gc }`를 선언하며, 3-Hop 차분 그래프 SMT(`requires`/`ensures`)와 `Tainted`/`Secret` 정보 흐름 추적이 컴파일 시점에 결함을 차단합니다.',
                  en: 'Functions declare `effects { pure | io | mem | net | gc }`, while 3-hop difference-graph SMT contracts (`requires`/`ensures`) and `Tainted`/`Secret` tracking stop defects at compile time.'
                }
              },
              {
                lead: { ko: '실시간 SNN & Zero-WebView DSP UI', en: 'Real-Time SNN & Zero-WebView DSP UI' },
                text: {
                  ko: 'Q16.16 고정소수점 결정론 SNN(LIF/ALIF/e-prop/R-STDP)과 48kHz 무할당 오디오 DSP, 그리고 웹뷰 없이 HTML/CSS와 `<dsp-*>` 커스텀 태그를 OpenGL/SW로 직접 그리는 네이티브 UI 스택을 내장합니다.',
                  en: 'Ships deterministic Q16.16 neuromorphic SNN (LIF/ALIF/e-prop/R-STDP), zero-alloc 48kHz audio DSP, and a native HTML/CSS + `<dsp-*>` UI renderer without Chromium or WebView.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'hello-world',
        title: { ko: '한눈에 보는 Synapse 코드', en: 'Synapse at a Glance' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '아래 예제는 계약(`requires`/`ensures`), Pure-VEX FMA3(`f64_fma`), OWN-ISLAND Tier 2 인라인 범프 할당 + 동결(`island_freeze`), 그리고 런타임 백트레이스를 포함한 `assert`를 한 파일에서 보여줍니다.',
              en: 'This example combines SMT contracts (`requires`/`ensures`), single-rounding `f64_fma`, OWN-ISLAND Tier 2 inline bump allocation + freeze, and backtrace-enabled `assert`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'hello.sn',
            code: `use std.island;

fn safe_scale(x: i64, divisor: i64) -> i64
  requires { divisor > 0 }
  ensures { result >= 0 }
  effects { pure }
{
  let pos = if x < 0 { 0 - x } else { x };
  return pos / divisor;
}

pub fn main() -> i32 effects { io, mem } {
  // 1) 단일 반올림 FMA3 (--cpu avx2) 또는 Dekker 무오차 폴백 (--cpu sse2)
  let acc = f64_fma(3.5, 4.0, 2.0);
  assert(f64_to_i64(acc) == 16);

  // 2) Tier 2 Owned Island: SSA 인라인 범프 할당 + O(1) 동결/증발
  let isl = island_new(4096);
  let slot = island_alloc(isl, 16);
  mem_set_i64(slot, 0, safe_scale(42, 2));
  island_freeze(isl);

  print_i64(mem_get_i64(slot, 0));
  island_drop(isl);
  return 0;
}`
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
                'Stage2 == Stage3 (1.99 MB)'
              ],
              [
                { ko: '로컬 통합 테스트 스위트', en: 'Local Integration Test Suite' },
                'Windows x64 (-O1 & --release)',
                '46 / 46 PASS'
              ],
              [
                { ko: 'Rust 참조 워크스페이스 테스트', en: 'Rust Reference Workspace Suite' },
                'cargo test --workspace',
                '41 / 41 PASS'
              ],
              [
                { ko: 'ARM64 실기 검증 (OpticPi)', en: 'Real ARM64 Hardware (OpticPi)' },
                'Raspberry Pi Cortex-A53 Linux',
                'PASS + Panic Backtrace (exit 101)'
              ],
              [
                { ko: 'GitHub Actions 멀티 OS CI', en: 'GitHub Actions Multi-OS CI' },
                'Windows / Linux+QEMU / macOS ARM64',
                'ALL GREEN (#51898421632)'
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
    slug: 'installation',
    category: 'start',
    badge: { ko: '설치 & 빠른 시작', en: 'Install & Quick Start' },
    title: {
      ko: '설치 및 빠른 시작',
      en: 'Installation & Quick Start'
    },
    summary: {
      ko: '관리자 권한 없이 3초 만에 설치하는 1줄 스크립트(Windows/Linux), Bun/npm 레지스트리(`synapse-lang`), Scoop/WinGet 패키지 매니저, 공식 바이너리 SHA-256 무결성 검증, VS Code/Open VSX 확장 설치까지 안내합니다.',
      en: 'Install in 3 seconds with zero admin rights via 1-line scripts (Windows/Linux), Bun/npm (`synapse-lang`), Scoop/WinGet, verified standalone binaries with SHA-256 checksums, and official VS Code / Open VSX extensions.'
    },
    keywords: [
      'install',
      'bun',
      'bunx',
      'npm',
      'synapse-lang',
      'scoop',
      'winget',
      'sha256',
      'vscode',
      'open-vsx',
      '설치',
      '다운로드',
      'quick start',
      'init'
    ],
    sections: [
      {
        id: 'one-line-install',
        title: { ko: '1줄 공식 설치 스크립트 (권장)', en: 'One-Line Official Installers (Recommended)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Windows에서는 `snc.exe` 다운로드, 사용자 `PATH` 등록, 그리고 탐색기 `.sn`/`.snb` 파일 아이콘 연결까지 한 번에 자동화합니다. 관리자 권한이 필요하지 않습니다.',
              en: 'On Windows, the installer downloads `snc.exe`, updates user `PATH`, and registers `.sn`/`.snb` Explorer file icons automatically without administrator privileges.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Windows PowerShell',
            code: `# Windows x86-64 (PATH + .sn/.snb 아이콘 자동 등록)
irm https://synapse.minseok.online/install.ps1 | iex`
          },
          {
            kind: 'code',
            lang: 'bash',
            filename: 'Linux x86-64 (sh / bash)',
            code: `# Linux x86-64 정적 PIE 바이너리 자동 설치
curl -fsSL https://synapse.minseok.online/install.sh | sh`
          }
        ]
      },
      {
        id: 'package-managers',
        title: { ko: '패키지 매니저 (Bun · npm 레지스트리 · Scoop)', en: 'Package Managers (Bun, npm Registry & Scoop)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'npm 레지스트리 패키지 `synapse-lang`은 외부 의존성 0개이며, 첫 실행 시 호스트 OS(`win32-x64` / `linux-x64`)에 맞는 공식 네이티브 바이너리를 다운로드해 SHA-256 무결성 검증 후 로컬 캐시에 저장합니다. Windows에서 AVX2 미지원 CPU 감지 시 자동으로 SSE2 바이너리로 폴백합니다.',
              en: 'The zero-dependency `synapse-lang` npm package fetches the official native binary for `win32-x64` or `linux-x64`, verifies its SHA-256 digest before caching, and automatically falls back to `snc-sse2.exe` on CPUs without AVX2.'
            }
          },
          {
            kind: 'code',
            lang: 'bash',
            filename: 'Bun / npm Registry',
            code: `# Bun 전역 설치 (권장 — snc 명령 바로 등록)
bun add -g synapse-lang
snc --version

# 전역 설치 없이 즉시 실행
bunx synapse-lang eval "1 + 2 * 3"

# 구형 x86-64 CPU에서 SSE2 바이너리 강제 선택
SYNAPSE_CPU=sse2 snc --version`
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Scoop',
            code: `# Scoop 1줄 설치 (PATH 및 .sn/.snb 아이콘 자동 구성)
scoop install https://synapse.minseok.online/scoop.json

# 또는 공식 Scoop 버킷 등록 후 설치
scoop bucket add synapse https://github.com/synapse-sn/synapse-lang
scoop install synapse

# 설치 버전 확인
snc --version`
          }
        ]
      },
      {
        id: 'release-checksums',
        title: { ko: '공식 바이너리 & SHA-256 검증', en: 'Official Binaries & SHA-256 Verification' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '구형 AVX2 미지원 x86-64 CPU(예: 오래된 가상머신·서버)에서는 `snc-sse2.exe`를 사용하세요. 모든 에셋은 GitHub Releases에서 직접 다운로드하고 SHA-256 해시로 대조할 수 있습니다.',
              en: 'Use `snc-sse2.exe` on legacy x86-64 CPUs without AVX2/FMA3. Every release asset can be verified directly against its SHA-256 digest.'
            }
          },
          {
            kind: 'releaseAssets'
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'SHA-256 Check',
            code: `# Windows PowerShell 해시 검증
Get-FileHash .\\snc.exe -Algorithm SHA256

# snc 자체 내장 FIPS 180-4 해시 검증
snc hash .\\snc.exe`
          }
        ]
      },
      {
        id: 'editor-extensions',
        title: { ko: 'VS Code / Cursor / VSCodium 공식 확장', en: 'Official Editor Extensions' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '공식 확장은 `snc lsp`(LSP 3.0 실시간 진단·호버·정의 이동·이름 변경·인레이 힌트), `snc dap`(라이브 브레이크포인트 디버거), 구문 강조 및 코드 스니펫을 기본 통합합니다.',
              en: 'The official extension integrates `snc lsp` (LSP 3.0 diagnostics, hover, go-to-definition, rename, inlay hints), `snc dap` (live breakpoint debugger), syntax grammar, and snippets.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'VS Code / Open VSX',
            code: `# Visual Studio Code Marketplace 공식 확장
code --install-extension synapse-sn.synapse-snc

# Open VSX Registry (Cursor / VSCodium / Windsurf)
# Extension ID: synapse-sn.synapse-lang`
          }
        ]
      },
      {
        id: 'first-project',
        title: { ko: '첫 프로젝트 생성 · 검증 · 빌드', en: 'Create, Verify, Build & Run' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Quick Start Workflow',
            code: `snc init my_app
cd my_app

# 1) 엄격한 Micro-TCB 정적 감사 (unsafe 금지 + SMT 계약 + 이펙트 + 소유권)
snc verify src\\main.sn --strict --forbid-unsafe

# 2) 바이트코드 VM 즉시 실행 (샌드박스 + 메모리 누수 실패 모드)
snc run src\\main.sn --vm --sandbox --leak-fail

# 3) 최적화된 네이티브 실행 파일 빌드 (증분 캐시 + Perfetto 트레이스)
snc build src\\main.sn --release --incremental --trace build_trace.json -o out\\my_app.exe

# 4) 구형 x86-64 호환 빌드 (VEX 0개 SSE2 타깃)
snc build src\\main.sn --release --cpu sse2 -o out\\my_app_sse2.exe`
          }
        ]
      }
    ]
  }
];
