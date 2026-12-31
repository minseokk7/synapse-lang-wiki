import type { WikiArticle } from '../../types/wiki';

export const REFERENCE_DOCS_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'cli-tooling',
    category: 'reference',
    badge: { ko: 'CLI & 툴체인 · 전체 플래그', en: 'CLI, Flags & Exit Codes' },
    title: {
      ko: 'CLI 명령 · 전체 빌드 플래그 · 종료 코드 완전 레퍼런스',
      en: 'Complete Reference: CLI Commands, Flags & Exit Codes'
    },
    summary: {
      ko: '단일 `snc` 바이너리에 통합된 모든 CLI 서브커맨드, 빌드·최적화·CPU·하드닝·VM·검증 전체 플래그 표, 종료 코드(Exit Code) 규약, 그리고 REPL/eval/VM-RPC 사용법을 총정리합니다.',
      en: 'Complete reference for every `snc` subcommand, all build/optimization/CPU/hardening/VM/verify flags, exit code conventions, and REPL/eval/VM-RPC usage.'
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
      'fuel',
      'exit code'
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
              ['`snc init [dir]`', { ko: '`synapse.toml`, `src/main.sn`, `tests/basic_test.sn` 표준 프로젝트 생성', en: 'Scaffold `synapse.toml`, `src/main.sn`, and `tests/basic_test.sn`' }],
              ['`snc build <in.sn> [flags]`', { ko: '8개 타깃 네이티브·WASM·바이트코드 컴파일 (`b4:` 전체 콘텐츠 SHA-256 증분 캐시)', en: 'Compile to 8 native/WASM/bytecode targets with `b4:` full-content SHA-256 incremental cache' }],
              ['`snc run <in.sn> [--release|--vm|--sandbox]`', { ko: 'AOT 네이티브 즉시 실행 또는 프로덕션 바이트코드 VM / 샌드박스 실행', en: 'Execute natively or inside the production bytecode VM / sandbox' }],
              ['`snc check <in.sn> [--strict] [--json] [--no-cache]`', { ko: '`b6:` 길이-프레이밍 Opaque 인터페이스 Early-Cutoff 캐시(의존 본문 수정 시 0ms HIT) + 타입·이펙트·소유권·SMT 검사', en: '`b6:` length-framed opaque-interface early-cutoff cache (0ms HIT on dependency body edits) + type/effect/ownership/SMT check' }],
              ['`snc verify <in.sn> [--strict] [--json] [--forbid-unsafe]`', { ko: '독립 Micro-TCB 정적 증명(`prove`/`#[never_panics]`/`#[total]`/계층 락) 및 AI 진단(`knownFacts`/`suggestedContract`) JSON 출력', en: 'Independent Micro-TCB formal verification (`prove`/`#[never_panics]`/`#[total]`/leveled locks) with AI diagnostics (`knownFacts`/`suggestedContract`) JSON' }],
              ['`snc fmt [--check] [--write] [--stdout] <files...>`', { ko: '결정론적·멱등(`fmt(fmt(x)) == fmt(x)`) 공식 코드 포매터 (주석/제네릭/수명 100% 보존, 구문 오류 시 Fail-Closed 원본 보호, LSP `textDocument/formatting` 연동)', en: 'Deterministic, idempotent (`fmt(fmt(x)) == fmt(x)`) official code formatter preserving comments/generics/lifetimes with fail-closed syntax safety & LSP `textDocument/formatting`' }],
              ['`snc box <check|run> [--vm] [--mem MB] [--cpu S] [--strict-isolate] <target>`', { ko: 'Docker 없는 초경량 네이티브 컨테이너(Linux `unshare`+`setrlimit`+`seccomp-bpf` / Windows Job Object) 및 전 OS 공통 결정론 VM 샌드박스 실행', en: 'Zero-Docker ultra-lightweight native container (Linux `unshare`+`setrlimit`+`seccomp-bpf` / Windows Job Object) and cross-OS deterministic VM sandbox' }],
              ['`snc test <path.sn> [--release|--vm] [--incremental] [--leak-fail]`', { ko: '`pub fn test_*()` 및 `fn prop_*(tape: i64)` 자동 탐색·실행 (`b6:` 길이-프레이밍 증분 캐시 및 누수 감사 포함)', en: 'Auto-discover & execute `pub fn test_*()` and `fn prop_*(tape: i64)` with `b6:` length-framed incremental cache & leak auditing' }],
              ['`snc inspect [--expanded] [--with-uses] <in.sn>`', { ko: '`#[cfg]`, `macro_rules!`, `#[derive(Json/Cli/SqlRow/HttpApi)]`, `island`, `async`, `gen` 전개 소스 원문 출력', en: 'Print expanded `.sn` source after `#[cfg]`, `macro_rules!`, `#[derive(Json/Cli/SqlRow/HttpApi)]`, `island`, `async`, and `gen`' }],
              ['`snc cache prune [--dry-run]`', { ko: '`.snc_cache/manifest.txt`에 추적된 `b6:`/VM 바이트코드 캐시 파일 안전 정리 (0-셸 `fs_remove`)', en: 'Safely prune `b6:` and VM bytecode cache files tracked in `.snc_cache/manifest.txt` (zero-shell `fs_remove`)' }],
              ['`snc eval "<expr>" [--json]` · `snc repl` · `snc vm-rpc`', { ko: '단일 표현식 즉시 평가, 대화형 REPL, 지속형 NDJSON AI/MCP RPC 워커', en: 'Instant expression eval, interactive REPL, and persistent NDJSON RPC worker' }],
              ['`snc lsp` · `snc dap`', { ko: '0-Dep stdio JSON-RPC 2.0 LSP 3.0 서버 및 실시간 브레이크포인트 DAP 디버거', en: 'Zero-dep stdio JSON-RPC 2.0 LSP 3.0 server & live breakpoint DAP debugger' }],
              ['`snc cimport | rsimport | cppimport | bindgen`', { ko: 'C 헤더, Rust(`catch_unwind`), C++(`try/catch`), Tauri v2 자동 FFI 바인딩 생성', en: 'Generate C, Rust (`catch_unwind`), C++ (`try/catch`), and Tauri v2 FFI bindings' }],
              ['`snc pkg <search|publish|install|lock|keygen|sign-pk|verify-pk>`', { ko: '중앙 레지스트리, SemVer 해결, 0-Dep RFC 8032 Ed25519 패키지 서명·검증', en: 'Registry client, SemVer solver, and 0-Dep RFC 8032 Ed25519 signing/verification' }],
              ['`snc snn <status|bench|compile-md|keygen|sign|verify|export-md|inspect>`', { ko: 'SNN 엔진 진단·벤치마크, `.md` → `SNJV` 0-Copy 컴파일, Ed25519 가중치 서명·검증 및 감사 카드 검사', en: 'SNN status/bench, `.md` → `SNJV` 0-Copy compilation, Ed25519 weight signing/verification & card inspection' }],
              ['`snc hash <file>` · `snc trace <dbg> <rva>` · `snc bootstrap` · `snc clean`', { ko: 'FIPS 180-4 SHA-256, 크래시 RVA 심볼화, 3-Stage 자가 부트스트랩, 캐시 정리', en: 'FIPS 180-4 SHA-256, crash RVA symbolizer, 3-stage bootstrap, cache cleanup' }]
            ]
          }
        ]
      },
      {
        id: 'build-flags',
        title: { ko: '전체 빌드 · 최적화 · 보안 플래그 상세 표', en: 'Complete Build, Optimization & Security Flags Table' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '플래그', en: 'Flag' } },
              { label: { ko: '기본값', en: 'Default' }, align: 'center' },
              { label: { ko: '설명', en: 'Effect' } }
            ],
            rows: [
              ['`-o <path>`', '`out/<pkg>.exe`', { ko: '출력 바이너리 경로 지정', en: 'Output binary path' }],
              ['`--release` / `-O3` / `--notes`', '`-O1`', { ko: '최적화 수준 (`--release`는 SSA-O3 + 사후 번역 검증 활성화; `--notes`로 O3 폴백 카운트 출력)', en: 'Optimization level (`--release` enables SSA-O3 + post-opt translation validation; `--notes` reports fallback count)' }],
              ['`--target <tgt>`', '호스트 OS', { ko: '`native`, `native-dll`, `elf64`, `elf64-dyn`, `elf64-so`, `arm64-linux`, `arm64-macos`, `wasm`, `bytecode`', en: '`native`, `native-dll`, `elf64`, `elf64-dyn`, `elf64-so`, `arm64-linux`, `arm64-macos`, `wasm`, `bytecode`' }],
              ['`--cpu <avx2|sse2>`', '`avx2`', { ko: '`sse2` 지정 시 VEX/AVX/FMA 명령어 0개 보장 + Dekker 무오차 소프트웨어 FMA 폴백', en: '`sse2` guarantees zero VEX/AVX/FMA instructions + exact Dekker FMA fallback' }],
              ['`--lto` · `--incremental`', '비활성', { ko: '미도달 함수 제거(LTO/DFE) / 전체 소스 SHA-256(`b4:`) 증분 빌드 캐시', en: 'Dead-function elimination (LTO/DFE) / full-source SHA-256 (`b4:`) incremental build cache' }],
              ['`--debug` · `--emit-map <p>` · `--trace <p>`', '비활성', { ko: '`.snc.dbg`+DWARF v5+Windows PDB 방출 / 심볼 맵 JSON / Perfetto 타임라인 JSON', en: 'Emit `.snc.dbg` + DWARF v5 + PDB / symbol map JSON / Perfetto trace JSON' }],
              ['`--subsystem <gui|console>` · `--icon <.ico>`', '`console`', { ko: 'Windows GUI 서브시스템(콘솔 창 숨김) 및 PE `.rsrc` 아이콘 임베딩', en: 'Windows GUI subsystem (hide console window) and PE `.rsrc` icon embedding' }],
              ['`--hardened` · `--fuel <N>`', '비활성', { ko: '모든 루프에 결정론 연료 카운터 주입 (소진 시 즉시 `ud2` 트랩)', en: 'Inject deterministic loop fuel counters (traps with `ud2` on exhaustion)' }],
              ['`--emit-wit`', '비활성', { ko: '`--target wasm` 시 WIT 인터페이스 정의 및 JS 로더 글루 동시 생성', en: 'Emit WIT definitions and JS glue alongside `--target wasm`' }],
              ['`--strict` · `--forbid-unsafe` · `--json` · `--emit-verdict <p>`', '비활성', { ko: '`snc verify` 엄격 SMT 증명(Fail-Closed), unsafe/FFI 차단, `knownFacts`/`suggestedContract` 포함 감사 판정 JSON 출력', en: 'Fail-closed SMT proofs, unsafe/FFI prohibition, and audit verdict JSON with `knownFacts` & `suggestedContract`' }],
              ['`--sandbox` · `--seed <N>` · `--trace-tail` · `--check-ct`', '비활성', { ko: 'Miri형 시드 할당 무작위화 샌드박스, 크래시 직전 256-이벤트 링 버퍼 + `locals` 스냅샷, `Secret<T>` 상수-시간 감사(위반 시 종료 114)', en: 'Miri-style seeded allocation randomization sandbox, 256-event crash ring buffer + `locals` snapshot, and constant-time `Secret<T>` audit (exit 114)' }],
              ['`--cases` · `--replay` · `--mock-time <ms>`', '자동', { ko: 'AOT/VM `snc test`의 `prop_*` 케이스·재현 및 결정론 시계 고정 브리지', en: 'Deterministic `prop_*` cases/replay for AOT & VM `snc test` plus deterministic `--mock-time` clock bridge' }]
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Build & Runtime Flag Recipes',
            code: `# 최고 성능 릴리즈 빌드 (SSA-O3 + Pure-VEX + FMA3 + LTO)
snc build app.sn --release --lto -o app.exe

# 구형 x86-64 CPU 호환 (VEX 0개 + Dekker 무오차 FMA 폴백)
snc build app.sn --release --cpu sse2 -o app_sse2.exe

# 프로덕션 VM 실행 vs 격리 샌드박스 실행 (누수 감사 + JSON 스냅샷)
snc run app.sn --vm
snc run untrusted.sn --sandbox --leak-fail --max-steps=500000 --json

# Chrome / Perfetto 타임라인 프로파일링 & 결정론 루프 연료 하드닝
snc build app.sn --release --trace build_trace.json -o app.exe
snc build plugin.sn --hardened --fuel 10000000 -o plugin_safe.exe

# Windows GUI 앱 (콘솔 숨김 + .ico 아이콘 내장)
snc build studio.sn --release --subsystem gui --icon assets\\synapse.ico -o studio.exe`
          }
        ]
      },
      {
        id: 'exit-codes',
        title: { ko: '프로세스 종료 코드(Exit Code) 규약', en: 'Process Exit Code Conventions' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '종료 코드 범위', en: 'Exit Code Range' }, align: 'center' },
              { label: { ko: '의미', en: 'Meaning' } }
            ],
            rows: [
              ['`0`', { ko: '정상 성공 (빌드·검증·테스트·실행 모두 통과)', en: 'Success (build, verification, tests, or execution passed)' }],
              ['`1 – 9`', { ko: 'CLI 인자 오류(`1–3`), 파일 읽기 실패(`4`), 렉싱(`5`), 코드젠/타깃 오류(`6`), 컴파일/소유권 진단 실패(`7`), 패치(`8`), 출력 쓰기 실패(`9`)', en: 'CLI arg error (`1–3`), file read (`4`), lex (`5`), target (`6`), compile/ownership error (`7`), patch (`8`), output write (`9`)' }],
              ['`71 – 77`', { ko: '`snc verify` / `snc check` SMT 증명 실패 (`71` 0-나눗셈, `72` `ensures`, `73` `requires`, `74` `invariant`, `75` `#[never_panics]`, `76` `#[total]`, `77` `prove`)', en: 'SMT verification failure (`71` div0, `72` `ensures`, `73` `requires`, `74` `invariant`, `75` `#[never_panics]`, `76` `#[total]`, `77` `prove`)' }],
              ['`88 – 89`', { ko: '상수-시간 `Secret<T>` 타이밍 누설(`88`) / 계층 락 순서 위반 정적 데드락 위험(`89`)', en: 'Constant-time `Secret<T>` timing leak (`88`) / leveled lock order inversion (`89`)' }],
              ['`101`', { ko: '네이티브 AOT 런타임 `panic()` / `assert()` 실패 (16-프레임 백트레이스 출력 후 종료) 또는 VM 스택 오버플로우', en: 'Native AOT `panic()`/`assert()` abort (with 16-frame backtrace) or VM stack overflow' }],
              ['`102 – 114`', { ko: 'VM/샌드박스 안전 트랩 (`102` Div0, `104` MaxSteps, `106` EffectDenied, `107` UAF, `108` DoubleFree, `109` OOB, `110` OOM, `111` Leak, `113` VM Panic, `114` Constant-Time Violation)', en: 'VM/Sandbox traps (`102` Div0, `104` Steps, `106` Effect, `107` UAF, `108` DF, `109` OOB, `110` OOM, `111` Leak, `113` Panic, `114` Constant-Time Violation)' }]
            ]
          },
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: '증분 빌드 & 바이트코드 캐시 (`.synapse/cache/`)', en: 'Incremental Build & Bytecode Cache (`.synapse/cache/`)' },
            body: {
              ko: '`snc build --incremental`은 모든 임포트 모듈 본문 + 빌드 플래그 + 아이콘을 합산한 `b4:` SHA-256 키로 증분 캐시를 관리하며, `snc run --vm`은 `.synapse/cache/<h1>_<h2>.snb`에 사전 검증된 바이트코드를 캐싱합니다. 캐시를 완전히 초기화하려면 `snc clean`을 실행하세요.',
              en: '`snc build --incremental` hashes every imported module body, build flags, and icons under a `b4:` SHA-256 key, while `snc run --vm` caches validated `.snb` bytecode under `.synapse/cache/`. Run `snc clean` to purge caches.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'stdlib-catalog',
    category: 'reference',
    badge: { ko: '표준 라이브러리 · 69모듈 · 1,200+ API', en: 'Standard Library · 69 Modules · 1,200+ APIs' },
    title: {
      ko: '표준 라이브러리 전체 API 카탈로그 (std/* 69종 + dsp_ui)',
      en: 'Standard Library Full API Catalog (69 std/* Modules + dsp_ui)'
    },
    summary: {
      ko: '실제 std/*.sn 69개 모듈(std.container·제네릭 Vec<T>/Map<K,V>/Option<T>/Result<T,E>·0-Shell std.https_posix·std.regex·std.sqlite·std.verify 포함)과 packages/synapse-dsp-ui의 공개 시그니처와 필수 effects를 실시간 검색·딥링크(#std.container)로 탐색하세요.',
      en: 'Browse and search ground-truth public function signatures, layout notes, and required effects extracted from all 69 std/*.sn modules (including std.container, generic Vec<T>/Map<K,V>/Option<T>/Result<T,E>, 0-shell std.https_posix, std.regex, std.sqlite, and std.verify) plus packages/synapse-dsp-ui.'
    },
    keywords: [
      'std',
      'stdlib',
      'modules',
      'library',
      'vec',
      'map',
      'str',
      'json',
      'regex',
      'time',
      'fs_ext',
      'sqlite',
      'island',
      'ring',
      'snn',
      'snn_jev',
      'snn_md',
      'ui_dom',
      'dsp_ui',
      '표준 라이브러리'
    ],
    sections: [
      {
        id: 'interactive-stdlib',
        title: { ko: '전체 69개 표준 모듈 + dsp_ui 시그니처 탐색기', en: 'Interactive 69-Module + dsp_ui Signature Explorer' },
        blocks: [
          {
            kind: 'stdCatalog'
          }
        ]
      },
      {
        id: 'stdlib-recipes',
        title: { ko: '핵심 자료구조 실전 레시피 (`std.vec` · `std.map` · `std.str`)', en: 'Core Data Structures Recipe (`std.vec`, `std.map`, `std.str`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '표준 컨테이너(`vec_new`, `map_new`, `str_new`)는 모두 `effects { mem }`을 요구하며, 사용이 끝난 뒤 `vec_free`/`map_free`/`str_free`를 호출하거나 `defer { ... }`로 감싸 누수를 방지합니다.',
              en: 'Standard containers (`vec_new`, `map_new`, `str_new`) require `effects { mem }`. Release them with `vec_free`/`map_free`/`str_free` or wrap cleanup in `defer { ... }` to pass `--leak-fail`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'stdlib_core_recipe.sn',
            code: `use std.vec;
use std.map;
use std.str;

pub fn main() -> i32 effects { io, mem } {
  // 1) 동적 벡터 (std.vec)
  let v = vec_new(8);
  defer { vec_free(v); }
  vec_push(v, 10);
  vec_push(v, 32);
  let sum = vec_get(v, 0) + vec_get(v, 1); // 42

  // 2) 해시맵 (std.map)
  let m = map_new(16);
  defer { map_free(m); }
  map_put(m, 1001, sum);
  let own out = mem_alloc(8);
  let found = map_try_get(m, 1001, out);

  // 3) 문자열 빌더 (std.str)
  let s = str_new(32);
  defer { str_free(s); }
  str_push_byte(s, 'O');
  str_push_byte(s, 'K');

  if found != 0 && str_len(s) == 2 {
    print_i64(mem_get_i64(out, 0)); // 42
  }
  return 0;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'error-codes',
    category: 'reference',
    badge: { ko: '진단 레퍼런스 · E10–E104', en: 'Diagnostics · E10–E104' },
    title: {
      ko: '컴파일러 오류 코드 & 실전 수정 패턴 (E10–E104)',
      en: 'Compiler Error Codes & Real Fix Patterns (E10–E104)'
    },
    summary: {
      ko: '렉서·파서(`E10`–`E20`), 타입·소유권·이펙트(`E40`–`E49`), SMT·증명·전체성(`E71`–`E77`), 보안·상수-시간·계층 락·트레이트·비동기(`E81`–`E89`), OWN-ISLAND(`E90`–`E95`), 대수적 이펙트·CTFE(`E97`–`E101`), 제네릭 `where`·명시적 수명 `\'a`·트레이트 시그니처(`E102`–`E104`) 전체 진단 코드와 실전 수정 예제를 제공합니다.',
      en: 'Complete searchable index of `snc` diagnostics (`E10`–`E104`) covering lexer/parser, types/effects, SMT/`prove`/`#[never_panics]`/`#[total]` (`E71`–`E77`), security/constant-time/leveled locks (`E81`–`E89`), OWN-ISLAND (`E90`–`E95`), algebraic effects/CTFE (`E97`–`E101`), and Generics v2/\'a lifetimes/Trait contracts (`E102`–`E104`).'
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
      'E97',
      'E98',
      'E99',
      'E100',
      'E101',
      'E102',
      'E103',
      'E104',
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
      },
      {
        id: 'common-fix-patterns',
        title: { ko: '자주 마주치는 오류 4종 (E47 · E45 · E82 · E91) 즉시 수정 패턴', en: 'Quick Fix Patterns for Frequent Errors (E47, E45, E82, E91)' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'common_error_fixes.sn',
            code: `// [E47] SN-EFF-001: undeclared capability effect
// 원인: ui_dom_mount_str, net_*, thread_spawn 등은 effects { ffi, mem } 필요
// 잘못됨: pub fn mount(dom: i64, h: i64) -> i64 effects { mem } { return ui_dom_mount_str(...); }
// 수정됨: 호출 함수와 main() 모두 effects { ffi, mem } (또는 { io, ffi, mem }) 선언!

// [E45] SN-MUT-001: cannot assign to immutable variable
// 잘못됨: let acc = 0; acc = acc + 1;
// 수정됨: let mut acc = 0; acc = acc + 1;

// [E82] SN-SECRET-001: Secret<T> cannot flow to io/log sink
// 잘못됨: fn bad(tok: Secret<i64>) effects { io } { print_i64(tok); }
// 수정됨: Secret 값은 해시·비교 등 내부 로직에만 사용하고 stdout/로그 출력 금지

// [E91] E_OWN_FROZEN_MUTATE: cannot allocate/mutate frozen island
// 잘못됨: freeze(isl); let p = island_alloc(isl, 16);
// 수정됨: 모든 island_alloc 및 초기화 완료 후 마지막에 freeze(isl) 호출`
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
      ko: '외부 툴체인 의존성, AOT vs VM 인터프리터 선택 기준, 웹 Playground vs 로컬 CLI 지원 범위, OWN-ISLAND vs Rust Borrow Checker 차이, 동명 프로젝트 구분 등 핵심 질문에 답합니다.',
      en: 'Direct answers on zero-dependency self-hosting, AOT vs Production VM, browser playground vs local CLI scope, OWN-ISLAND vs Rust borrow checking, and disambiguation.'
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
      'playground',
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
        id: 'faq-playground-vs-cli',
        title: { ko: '웹 Playground에서 `use std.ui_dom;`이나 `use dsp_ui;`가 안 돌아가는 이유는?', en: 'Why do `use std.ui_dom;` or `use dsp_ui;` fail in the Web Playground?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '브라우저 WASM 플레이그라운드는 설치 없이 코어 문법·SMT 계약(`smtWitness`)·OWN-ISLAND·`provide`/`scope` 모킹·`std.algebra`·`std.prop`·보안 검증(`E81`/`E82`)·샌드박스 누수 감사를 체험하는 경량 단일 파일 샌드박스입니다. 전체 68개 `std/*.sn` 파일 임포트, `packages/synapse-dsp-ui` 외부 패키지, OS 창/OpenGL/DLL FFI 실행은 로컬 `snc` CLI 또는 브라우저에서 1클릭으로 열리는 GitHub Codespaces 환경에서 완전하게 동작합니다.',
              en: 'The browser WASM playground is a lightweight single-file sandbox for testing core syntax, SMT contracts (`smtWitness`), OWN-ISLAND, `provide`/`scope` mocking, `std.algebra`, `std.prop`, `E81`/`E82` security, and leak auditing. Full 68-module `std/*.sn` loading, external packages (`packages/synapse-dsp-ui`), OpenGL windows, and OS FFI run in local `snc` CLI or 1-click GitHub Codespaces.'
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
