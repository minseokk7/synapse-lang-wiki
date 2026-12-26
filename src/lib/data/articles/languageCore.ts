import type { WikiArticle } from '../../types/wiki';

export const LANGUAGE_CORE_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'syntax-types',
    category: 'language',
    badge: { ko: '문법 & 타입', en: 'Syntax & Types' },
    title: {
      ko: '문법 · 타입 시스템 · 클로저 · 16-파라미터 ABI',
      en: 'Syntax, Type System, Closures & 16-Param ABI'
    },
    summary: {
      ko: '기본 불변 바인딩(`let`/`let mut`), 원시 타입(`i64`/`i32`/`u8`/`f64`/`f32`/`bool`/`str`), `struct`/`enum`/`match` 망라성(`E83`), 튜플·배열, 렉시컬 클로저(`|x|`), 16-파라미터 ABI(`E96`)를 다룹니다.',
      en: 'Covers immutable-by-default bindings (`let`/`let mut`), primitives, structs, exhaustive `enum`/`match` (`E83`), tuples/arrays, lexical closures (`|x|`), and the 16-parameter ABI (`E96`).'
    },
    keywords: ['syntax', 'types', 'struct', 'enum', 'match', 'closure', 'lambda', 'tuple', '16 params', 'E45', 'E49', 'E83', 'E96'],
    sections: [
      {
        id: 'bindings-primitives',
        title: { ko: '바인딩과 원시 타입', en: 'Bindings & Primitive Types' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang의 모든 변수는 기본적으로 불변(`let`)입니다. 수정이 필요한 경우에만 `let mut`을 명시해야 하며, 불변 변수 재대입 시 `E45` (`SN-MUT-001`)가 발생합니다. 정수(`i64`, `i32`, `u8`, `bool`)와 IEEE-754 부동소수점(`f64`, `f32`) 간 암시적 손실 변환은 금지됩니다(`E49`).',
              en: 'Bindings are immutable by default (`let`). Mutation requires `let mut`; reassigning an immutable binding triggers `E45` (`SN-MUT-001`). Implicit lossy conversions between integers and IEEE-754 floats are rejected (`E49`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'types_and_match.sn',
            code: `pub struct Vec2 {
  x: f64,
  y: f64,
}

pub enum Command {
  Idle,
  Move(i64, i64),
  Stop,
}

fn eval_cmd(cmd: Command) -> i64 effects { pure } {
  let mut delta = 0;
  // E83: 모든 enum 변형을 망라하지 않으면 컴파일 오류
  match cmd {
    Command::Idle => { delta = 0; },
    Command::Move(dx, dy) => { delta = dx + dy; },
    Command::Stop => { delta = -1; },
  }
  return delta;
}`
          }
        ]
      },
      {
        id: 'closures-and-tuples',
        title: { ko: '렉시컬 캡처 클로저 & 튜플/슬라이스', en: 'Lexical Capture Closures & Tuples/Slices' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '인라인 람다(`|a, b| expr` 또는 `|v| { ... return ...; }`)는 외부 지역 변수를 최대 4개까지 자동 캡처하여 W^X 안전한 클로저 객체 `[fn_ptr, cap0..cap3]`로 생성됩니다. AOT 네이티브와 프로덕션 `--vm` 양쪽에서 동일하게 동작합니다.',
              en: 'Inline lambdas (`|a, b| expr` or `|v| { ... return ...; }`) automatically capture up to 4 outer locals into a W^X-safe closure record `[fn_ptr, cap0..cap3]`, executing identically in both native AOT and production `--vm`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'closures_tuples.sn',
            code: `use std.slice;

pub fn demo_closures() -> i64 effects { mem } {
  let factor = 10;
  let bias = 7;
  let affine = |a, b| a * factor + b + bias;
  let t = tup2(affine(3, 5), 100); // (42, 100)
  let total = t.0 + t.1;
  tup_free(t);
  return total; // 142
}`
          }
        ]
      },
      {
        id: 'abi-16-params',
        title: { ko: '16-파라미터 통일 ABI & 꼬리 호출 최적화 (TCO)', en: 'Unified 16-Param ABI & Tail-Call Optimization' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '함수 파라미터 상한은 **최대 16개**입니다(`E96`은 16개 초과 시 발생). Windows x64, System V AMD64, AArch64(`X0..X7` + 스택 슬롯), `.snb` VM 모두 일관된 호출 규약을 제공합니다. 또한 `return self_or_tail_fn(...);` 형태의 꼬리 호출은 AOT와 VM(`OP_TAIL_CALL`) 모두 O(1) 스택 프레임으로 최적화됩니다.',
              en: 'Functions accept up to **16 parameters** (`E96` triggers above 16) uniformly across Windows x64, System V AMD64, AArch64, and the `.snb` VM. Tail calls optimize to O(1) stack frames in both AOT and VM (`OP_TAIL_CALL`).'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'generics-traits-macros',
    category: 'language',
    badge: { ko: '제네릭 · 트레이트 · 매크로', en: 'Generics, Traits & Macros' },
    title: {
      ko: '제네릭 · 트레이트 · 위생 매크로 · #[cfg]',
      en: 'Generics, Traits, Hygienic Macros & #[cfg]'
    },
    summary: {
      ko: '단형화 제네릭(`snc_generics.sn`), 정적/동적 트레이트 디스패치(`where`, 연관 타입, `dyn Trait`), 반복 패턴 `macro_rules!`, 그리고 `#[cfg(...)]` 크로스플랫폼 조건부 컴파일을 다룹니다.',
      en: 'Deep dive into monomorphized generics, static/dynamic trait dispatch (`where`, associated types, `dyn Trait`), `macro_rules!` repetition, and `#[cfg(...)]` conditional compilation.'
    },
    keywords: ['generics', 'monomorphization', 'trait', 'dyn', 'where', 'macro_rules', 'cfg', 'E84'],
    sections: [
      {
        id: 'generics-and-traits',
        title: { ko: '단형화 제네릭 & 트레이트 (`E84`)', en: 'Monomorphized Generics & Traits (`E84`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '제네릭 함수와 구조체는 컴파일 시 구체 타입별로 단형화되어 런타임 박싱 비용이 0입니다. `trait` 구현 시 필수 메서드가 누락되면 `E84` (`SN-TRAIT-001`)로 차단되며, 동적 다형성이 필요할 때는 `dyn Trait` vtable 디스패치를 사용할 수 있습니다.',
              en: 'Generic structs and functions monomorphize at compile time with zero boxing overhead. Missing required trait methods fail with `E84` (`SN-TRAIT-001`), and `dyn Trait` vtables enable dynamic dispatch in both AOT and VM.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'traits_generics.sn',
            code: `trait Scorable {
  fn score(self) -> i64 effects { pure };
}

struct Player {
  points: i64,
}

impl Scorable for Player {
  pub fn score(self: Player) -> i64 effects { pure } {
    return self.points * 2;
  }
}

fn identity<T>(v: T) -> T effects { pure } {
  return v;
}`
          }
        ]
      },
      {
        id: 'hygienic-macros',
        title: { ko: '위생 매크로 (`macro_rules!`) 반복 패턴', en: 'Hygienic Macros (`macro_rules!`) & Repetition' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_macros.sn` 전처리기는 `$( $x:expr ),*` 반복 캡처와 이항 연산자 폴딩(`$( $x )+*`, `$( $x )**`)을 지원합니다. 확장 후에도 원본 줄 번호와 `// @sn_file` 매핑이 유지됩니다.',
              en: '`snc_macros.sn` expands `$( $x:expr ),*` repetition captures and binary fold expansions (`$( $x )+*`, `$( $x )**`) while preserving original line numbers and `// @sn_file` source spans.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'macro_repeat.sn',
            code: `macro_rules! prod_all {
  ( $( $v:expr ),* ) => { $( $v )** };
}

pub fn main() -> i32 effects { io } {
  let p = prod_all!(2, 3, 5, 7); // 210
  print_i64(p);
  return 0;
}`
          }
        ]
      },
      {
        id: 'cfg-conditional',
        title: { ko: '크로스플랫폼 조건부 컴파일 (`#[cfg(...)]`)', en: 'Cross-Platform Conditional Compilation (`#[cfg(...)]`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`target_os` (`windows`/`linux`/`macos`/`wasm`), `target_arch` (`x86_64`/`aarch64`/`wasm32`), `target_env` (`msvc`/`gnu`/`static`/`musl`/`darwin`/`wasm`)와 `all(...)`/`any(...)`/`not(...)` 중첩 조건을 단일 소스에서 조합합니다.',
              en: 'Combine `target_os`, `target_arch`, and `target_env` with nested `all(...)`, `any(...)`, and `not(...)` predicates in one file.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'cfg_platform.sn',
            code: `#[cfg(target_os = "windows")]
fn platform_code() -> i64 effects { pure } { return 1; }

#[cfg(all(target_os = "linux", target_arch = "x86_64"))]
fn platform_code() -> i64 effects { pure } { return 2; }

#[cfg(all(target_os = "linux", target_arch = "aarch64"))]
fn platform_code() -> i64 effects { pure } { return 3; }

#[cfg(not(any(target_os = "windows", target_os = "linux")))]
fn platform_code() -> i64 effects { pure } { return 4; }`
          }
        ]
      }
    ]
  },
  {
    slug: 'effects-contracts',
    category: 'language',
    badge: { ko: '정적 검증 · 보안', en: 'Verification & Security' },
    title: {
      ko: '이펙트 · SMT 계약 · 소유권 · 보안 타입',
      en: 'Effects, SMT Contracts, Ownership & Security'
    },
    summary: {
      ko: '함수 능력 이펙트 격리(`E47`), 3-Hop 차분 그래프 SMT(`requires`/`ensures`/`invariant`), 계약 기반 최적화(CGO), Zero-Lifetime 소유권, `Tainted`/`Secret` 정보 흐름 보안, Micro-TCB `snc verify`를 설명합니다.',
      en: 'Explains capability effect isolation (`E47`), 3-hop difference-graph SMT (`requires`/`ensures`/`invariant`), Contract-Guided Optimization (CGO), zero-lifetime ownership, `Tainted`/`Secret` tracking, and Micro-TCB `snc verify`.'
    },
    keywords: ['effects', 'pure', 'smt', 'requires', 'ensures', 'invariant', 'cgo', 'ownership', 'tainted', 'secret', 'verify', 'E47', 'E48', 'E72', 'E73', 'E81', 'E82'],
    sections: [
      {
        id: 'capability-effects',
        title: { ko: '능력 이펙트 시스템 (Capability Effects)', en: 'Capability Effect System' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 Synapse 함수는 수행할 수 있는 부작용을 시그니처에 명시합니다. 상위 함수가 선언하지 않은 이펙트를 가진 하위 함수를 호출하면 즉시 `E47` (`SN-EFF-001`) 컴파일 오류가 발생하며, 프로덕션 VM 및 `--sandbox`에서도 동일한 비트마스크로 런타임 격리가 강제됩니다.',
              en: 'Every Synapse function declares the capabilities it requires. Calling a callee whose capability is absent triggers `E47` (`SN-EFF-001`) at compile time, and the exact same bitmask is enforced at runtime inside `--vm` and `--sandbox`.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이펙트', en: 'Effect' } },
              { label: { ko: '비트', en: 'Bit' }, align: 'center' },
              { label: { ko: '허용 연산', en: 'Permitted Operations' } }
            ],
            rows: [
              ['pure', '1', { ko: '부작용 없음 (결정론 순수 계산, 수학 커널, SMT 로직)', en: 'No side effects (deterministic compute, math kernels)' }],
              ['io', '2', { ko: '표준입출력(`print_i64`, `sys_write_buf`, `sys_read_stdin`), 타이머, CLI 인자', en: 'Stdio, timers, CLI args' }],
              ['fs_read', '4', { ko: '파일 읽기(`fs_read_bytes`)', en: 'File reads (`fs_read_bytes`)' }],
              ['fs_write', '8', { ko: '파일 쓰기·디렉터리 생성·삭제·이름 변경', en: 'File writes, mkdir, remove, rename' }],
              ['shell', '16', { ko: '외부 프로세스 실행(`proc_run`)', en: 'Subprocess execution (`proc_run`)' }],
              ['ffi', '32', { ko: '`extern "C"`, `dll_open`/`dll_sym`/`dll_call*`, OS 소켓·스레드', en: '`extern "C"`, dynamic DLL calls, OS sockets/threads' }],
              ['mem', '64', { ko: '힙 할당/해제, 원시 포인터, OWN-ISLAND Tier 1/2/4, SIMD 메모리 연산', en: 'Heap alloc/free, pointers, OWN-ISLAND Tier 1/2/4, SIMD memory ops' }],
              ['gc', '128', { ko: 'OWN-ISLAND Tier 3 순환 Micro-GC 할당/수집 (`E92`)', en: 'OWN-ISLAND Tier 3 cyclic Micro-GC (`E92`)' }]
            ]
          }
        ]
      },
      {
        id: 'smt-and-cgo',
        title: { ko: '3-Hop SMT 계약 검증 & 계약 기반 최적화(CGO)', en: '3-Hop SMT Contracts & Contract-Guided Optimization' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_verify_smt.sn`은 Bellman-Ford 3-Hop 희소 차분 그래프(`x - y <= c`)로 관계 부등식과 단조 루프 불변식(`while cond invariant { ... }`)을 정적으로 증명합니다. 증명된 범위 계약은 코드 생성기(CGO)에 전달되어 불필요한 경계 검사·나눗셈 가드를 제거합니다.',
              en: '`snc_verify_smt.sn` solves 3-hop Bellman-Ford sparse difference constraints (`x - y <= c`) to prove relational bounds and monotone loop invariants (`while cond invariant { ... }`). Proven bounds feed CGO to elide redundant checks.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'smt_invariant.sn',
            code: `fn bounded_sum(n: i64) -> i64
  requires { n >= 0 && n <= 1000 }
  ensures { result >= 0 }
  effects { pure }
{
  let mut i = 0;
  let mut s = 0;
  while i < n invariant { i >= 0 && i <= n && s >= 0 } {
    s = s + i;
    i = i + 1;
  }
  return s;
}`
          }
        ]
      },
      {
        id: 'taint-secret-tcb',
        title: { ko: '정보 흐름 보안 (`Tainted`/`Secret`) & Micro-TCB 감사', en: 'Information-Flow Security & Micro-TCB Audit' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`Tainted<T>`는 `sanitize_*` 함수로 살균하기 전에는 SQL·셸·파일·FFI 싱크에 도달할 수 없고(`E81`), `Secret<T>`는 로그·표준출력으로 내보낼 수 없습니다(`E82`). CI에서는 `snc verify app.sn --strict --forbid-unsafe --emit-verdict verdict.json`으로 독립 감사 판정서를 생성할 수 있습니다.',
              en: '`Tainted<T>` values cannot reach SQL, shell, file, or FFI sinks without sanitization (`E81`), and `Secret<T>` cannot flow into logs or stdout (`E82`). Run `snc verify --strict --forbid-unsafe --emit-verdict verdict.json` in CI for machine-readable verdicts.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'error-handling',
    category: 'language',
    badge: { ko: '오류 처리', en: 'Error Handling' },
    title: {
      ko: '오류 처리: Result · Option · ? 전파 · 패닉 백트레이스',
      en: 'Error Handling: Result, Option, ? Propagation & Panic Trace'
    },
    summary: {
      ko: '복구 가능한 오류(`std.result`, `std.option`, `?` 연산자)와 복구 불가능한 계약 위반(`panic`/`assert` 16-프레임 백트레이스 + exit 101)을 구분하는 Synapse Lang 표준 오류 처리 가이드입니다.',
      en: 'Distinguishes recoverable errors (`std.result`, `std.option`, `?` propagation) from unrecoverable invariant failures (`panic`/`assert` 16-frame backtraces with exit code 101).'
    },
    keywords: ['result', 'option', 'ok', 'err', 'panic', 'assert', 'backtrace', 'error handling', '예외', '에러'],
    sections: [
      {
        id: 'recoverable-errors',
        title: { ko: '복구 가능한 오류 (`std.result` / `std.option` / `?`)', en: 'Recoverable Errors (`std.result` / `std.option` / `?`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '파일 부재, 네트워크 타임아웃, 잘못된 사용자 입력처럼 호출자가 복구해야 하는 상황은 `Result`/`Option` 또는 명시적 상태 코드로 반환합니다. `expr?` 전파 문법은 전처리기에서 조기 반환 분기로 자동 전개됩니다.',
              en: 'Return `Result`, `Option`, or explicit status codes for recoverable failures such as missing files, timeouts, or invalid input. Postfix `?` expands automatically into structured early-return branches.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recoverable.sn',
            code: `enum ParseRes {
  OkVal(i64),
  ErrBadRange(i64),
}

fn parse_port(p: i64) -> ParseRes effects { pure } {
  if p < 1 || p > 65535 {
    return ParseRes::ErrBadRange(p);
  }
  return ParseRes::OkVal(p);
}

pub fn resolve_port(input: i64) -> i64 effects { pure } {
  let mut port = 8080;
  match parse_port(input) {
    ParseRes::OkVal(v) => { port = v; },
    ParseRes::ErrBadRange(_) => { port = 8080; },
  }
  return port;
}`
          }
        ]
      },
      {
        id: 'panic-and-backtrace',
        title: { ko: '복구 불가 불변식 위반 (`panic` / `assert` 백트레이스)', en: 'Unrecoverable Invariants (`panic` / `assert` Backtrace)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '절대 깨져서는 안 되는 내부 불변식은 `assert(cond)` 또는 `panic("message")`로 즉시 중단합니다. 네이티브 x86-64/ARM64에서는 RBP/X29 프레임 포인터 체인을 최대 16단계 역추적해 출력하고 종료 코드 `101`로 종료하며, 바이트코드 VM에서는 `E_VM_PANIC (113)`과 함수 콜스택을 리포트합니다.',
              en: 'Use `assert(cond)` or `panic("message")` for broken invariants. Native x86-64/ARM64 unwinds up to 16 frame-pointer frames and exits with code `101`; the bytecode VM traps cleanly with `E_VM_PANIC (113)` and a symbolic stack trace.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Symbolizing Native Crash RVA',
            code: `# 디버그 심볼(.snc.dbg)이 함께 생성된 경우 RVA 주소를 원본 소스 줄로 역매핑
snc trace out\\app.snc.dbg 0x14A0`
          }
        ]
      }
    ]
  }
];
