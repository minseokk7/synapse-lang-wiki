import type { WikiArticle } from '../../types/wiki';

export const LANGUAGE_CORE_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'syntax-types',
    category: 'language',
    badge: { ko: '언어 핵심', en: 'Language Core' },
    title: {
      ko: '문법 · 타입 시스템 · 제네릭 · 트레이트',
      en: 'Syntax, Types, Generics & Traits'
    },
    summary: {
      ko: '기본 불변 바인딩, `struct`/`enum`/`match` 망라성 검사(`E83`), 단형화 제네릭, `dyn Trait`, 위생 매크로, `#[cfg(...)]` 조건부 컴파일, 16-파라미터 ABI(`E96`) 및 패닉 스택 트레이스를 다룹니다.',
      en: 'Covers immutable-by-default bindings, exhaustive `enum`/`match` (`E83`), monomorphized generics, `dyn Trait`, hygienic macros, `#[cfg(...)]`, 16-parameter ABI (`E96`), and runtime panic backtraces.'
    },
    keywords: [
      'syntax',
      'types',
      'struct',
      'enum',
      'match',
      'generics',
      'trait',
      'macro_rules',
      'cfg',
      'panic',
      'assert',
      '16 params',
      'E83',
      'E84',
      'E96'
    ],
    sections: [
      {
        id: 'bindings-primitives',
        title: { ko: '바인딩과 원시 타입', en: 'Bindings & Primitive Types' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang의 모든 변수는 기본적으로 불변(`let`)입니다. 수정이 필요한 경우에만 `let mut`을 명시해야 하며, 불변 변수 재대입 시 `E45` (`SN-MUT-001`)가 발생합니다. 정수(`i64`, `i32`, `u8`, `bool`)와 IEEE-754 부동소수점(`f64`, `f32`) 간 암시적 손실 변환은 금지됩니다(`E49`).',
              en: 'Bindings are immutable by default (`let`). Mutation requires `let mut`; reassigning an immutable binding triggers `E45` (`SN-MUT-001`). Implicit lossy conversions between integers (`i64`, `i32`, `u8`, `bool`) and floats (`f64`, `f32`) are rejected (`E49`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'types_and_expr.sn',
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
  // E83: 모든 enum 변형을 망라하지 않으면 컴파일 오류
  match cmd {
    Command::Idle => 0,
    Command::Move(dx, dy) => dx + dy,
    Command::Stop => -1,
  }
}`
          }
        ]
      },
      {
        id: 'generics-traits-macros',
        title: { ko: '제네릭 · 트레이트 · 매크로 · #[cfg]', en: 'Generics, Traits, Macros & #[cfg]' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '단형화 제네릭 (`snc_generics.sn`)', en: 'Monomorphized Generics (`snc_generics.sn`)' },
                text: {
                  ko: '`struct Box<T>`, `fn clamp::<T>(...)`를 컴파일 타임에 구체 타입별로 단형화하여 런타임 박싱 오버헤드 0%를 유지합니다.',
                  en: 'Specializes `struct Box<T>` and `fn clamp::<T>` at compile time with zero runtime boxing overhead.'
                }
              },
              {
                lead: { ko: '트레이트 (`snc_traits.sn`)', en: 'Traits (`snc_traits.sn`)' },
                text: {
                  ko: '정적 디스패치 `where` 제약, 연관 타입, `dyn Trait` vtable, 그리고 필수 메서드 누락 시 `E84` (`SN-TRAIT-001`) 진단을 제공합니다.',
                  en: 'Supports static dispatch `where` bounds, associated types, `dyn Trait` vtables, and `E84` (`SN-TRAIT-001`) missing-method diagnostics.'
                }
              },
              {
                lead: { ko: '위생 매크로 & 조건부 컴파일', en: 'Hygienic Macros & Conditional Compilation' },
                text: {
                  ko: '`macro_rules!` 및 `#[cfg(all(target_os = "linux", not(target_arch = "wasm32")))]` 복합 프레디케이트를 지원하며, 생성 코드에도 `// @sn_file` 소스맵이 보존됩니다.',
                  en: 'Supports `macro_rules!` and composite `#[cfg(all/any/not/target_os/target_arch/target_env)]` predicates while preserving `// @sn_file` source maps.'
                }
              }
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'cfg_and_trait.sn',
            code: `trait Measurable {
  fn score(self) -> i64 effects { pure };
}

#[cfg(target_os = "windows")]
fn os_tag() -> i64 effects { pure } { return 1; }

#[cfg(not(target_os = "windows"))]
fn os_tag() -> i64 effects { pure } { return 2; }`
          }
        ]
      },
      {
        id: 'abi-and-panic',
        title: { ko: '16-파라미터 ABI & 런타임 패닉 백트레이스', en: '16-Param ABI & Panic Backtrace' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '함수 파라미터 상한은 **최대 16개**입니다(`E96`은 16개 초과 시 발생). Windows x64, System V AMD64, AArch64(`X0..X7` + 스택 슬롯 `[X29+16+(i-8)*8]`), `.snb` VM 모두 일관되게 동작합니다. 또한 `panic("msg")` / `assert(cond)` 실패 시 RBP/FP 프레임 체인을 워킹해 최대 16단계 백트레이스를 출력하고 종료 코드 `101`로 종료합니다.',
              en: 'Functions support up to **16 parameters** (`E96` triggers above 16) uniformly across Windows x64, System V AMD64, AArch64 (`X0..X7` + stack slots), and the `.snb` VM. Failing `panic("msg")` or `assert(cond)` walks frame pointers (up to 16 frames) and exits with code `101`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'panic_and_16_params.sn',
            code: `fn weighted_sum12(
  a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64,
  a6: i64, a7: i64, a8: i64, a9: i64, a10: i64, a11: i64
) -> i64 effects { pure } {
  return a0 + a1 * 2 + a2 * 3 + a3 * 4 + a4 * 5 + a5 * 6
       + a6 * 7 + a7 * 8 + a8 * 9 + a9 * 10 + a10 * 11 + a11 * 12;
}

pub fn main() -> i32 effects { io } {
  let total = weighted_sum12(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);
  assert(total == 78); // 실패 시 stderr 백트레이스 + exit 101
  print_i64(total);
  return 0;
}`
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
      ko: '함수 능력 이펙트 격리(`E47`), 3-Hop 차분 그래프 SMT(`requires`/`ensures`), 계약 기반 최적화(CGO), 라이프타임 표기 없는 소유권(`let own`/`borrow`/`region`), `async fn`(`E87`), 그리고 `Tainted`/`Secret` 정보 흐름 보안을 설명합니다.',
      en: 'Explains capability effect isolation (`E47`), 3-hop difference-graph SMT (`requires`/`ensures`), Contract-Guided Optimization (CGO), zero-lifetime ownership (`let own`/`borrow`/`region`), `async fn` (`E87`), and `Tainted`/`Secret` information-flow security.'
    },
    keywords: [
      'effects',
      'pure',
      'smt',
      'requires',
      'ensures',
      'cgo',
      'ownership',
      'let own',
      'borrow',
      'region',
      'async',
      'tainted',
      'secret',
      'E47',
      'E48',
      'E72',
      'E73',
      'E81',
      'E82',
      'E87'
    ],
    sections: [
      {
        id: 'capability-effects',
        title: { ko: '능력 이펙트 시스템 (Capability Effects)', en: 'Capability Effect System' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 Synapse 함수는 수행할 수 있는 부작용을 시그니처에 명시합니다. 상위 함수가 선언하지 않은 이펙트를 가진 하위 함수를 호출하면 즉시 `E47` (`SN-EFF-001`) 컴파일 오류가 발생합니다.',
              en: 'Every Synapse function declares the side effects it may perform. Calling a callee whose capability is absent from the caller triggers `E47` (`SN-EFF-001`) at compile time.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이펙트', en: 'Effect' } },
              { label: { ko: '허용 연산', en: 'Permitted Operations' } },
              { label: { ko: '대표 사용처', en: 'Typical Usage' } }
            ],
            rows: [
              ['pure', { ko: '부작용 없음 (결정론 순수 계산)', en: 'No side effects (deterministic pure compute)' }, { ko: '수학 커널, SMT 검증 로직, FMA', en: 'Math kernels, SMT logic, FMA' }],
              ['mem', { ko: '힙 할당/해제, 포인터 읽기·쓰기, 아일랜드', en: 'Heap alloc/free, memory ops, islands' }, { ko: '자료구조, 버퍼, Tier 1/2/4 아일랜드', en: 'Data structures, buffers, Tier 1/2/4 islands' }],
              ['io', { ko: '표준입출력, 파일, 콘솔, 타이머', en: 'Stdio, files, console, clocks' }, { ko: 'CLI, 로거, 직렬화 입출력', en: 'CLI, logging, file I/O' }],
              ['net', { ko: 'TCP/UDP 소켓, HTTPS, 비동기 폴링', en: 'TCP/UDP sockets, HTTPS, async poll' }, { ko: '서버, 클라이언트, 봇 런타임', en: 'Servers, clients, bot runtimes' }],
              ['gc', { ko: 'Tier 3 순환 Micro-GC 할당/수집 (`E92`)', en: 'Tier 3 cyclic Micro-GC alloc/collect (`E92`)' }, { ko: '장수명 순환 그래프, DOM/AST 편집기', en: 'Long-lived cyclic graphs, editors' }],
              ['unsafe', { ko: '원시 FFI / 저수준 메모리 (`--forbid-unsafe` 차단)', en: 'Raw FFI / low-level ops (blocked by `--forbid-unsafe`)' }, { ko: 'OS 커널 브리지(최소 격리)', en: 'Minimal OS bridge layers' }]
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
              ko: '`snc_verify_smt.sn`은 Bellman-Ford 3-Hop 희소 차분 그래프(`x - y <= c`)를 통해 변수 간 관계 부등식과 단조 루프 불변식을 정적으로 증명합니다. `requires` 위반은 `E73`, `ensures` 미증명은 `E72`, 정적 0 나눗셈은 `E71`로 차단됩니다. 증명된 범위 계약은 코드 생성기(CGO)에 전달되어 불필요한 경계 검사·나눗셈 가드를 제거하고 매직 상수 곱셈으로 치환합니다.',
              en: '`snc_verify_smt.sn` solves 3-hop Bellman-Ford sparse difference constraints (`x - y <= c`) to prove relational bounds and monotone loop invariants. Violated `requires` fail with `E73`, unproved `ensures` with `E72`, and static div-by-zero with `E71`. Proven bounds feed Contract-Guided Optimization (CGO) to elide redundant checks and strength-reduce divisions.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'smt_contract_cgo.sn',
            code: `fn bounded_div(n: i64, d: i64) -> i64
  requires { n >= 0 && d > 0 }
  ensures { result >= 0 && result <= n }
  effects { pure }
{
  // SMT가 d > 0 및 0 <= n/d <= n 을 정적 증명 -> 런타임 0-나눗셈 트랩 생략
  return n / d;
}`
          }
        ]
      },
      {
        id: 'ownership-async',
        title: { ko: 'Zero-Lifetime 소유권 & async fn', en: 'Zero-Lifetime Ownership & async fn' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse는 복잡한 라이프타임 파라미터(`\'a`) 대신 `let own`(RAII 자동 드롭), 이동 후 사용 금지(`E48`), 필드 분할 대여(`borrow`), 스코프 `region` 아레나를 제공합니다. `async fn`은 최대 128개 지역 변수·상태 머신 단계, 중첩 `while`/`if`/`else if`/`break`/`continue`, 다중 `.await`를 컴파일하며, 참조가 `.await` 경계를 넘을 경우 `E87` (`SN-ASYNC-001`)로 정적 차단합니다.',
              en: 'Instead of lifetime annotations (`\'a`), Synapse provides `let own` (RAII auto-drop), use-after-move rejection (`E48`), field split-borrows, and scoped `region` arenas. `async fn` compiles up to 128 locals/states with nested `while`/`else if`/`break`/`continue`, statically rejecting borrows held across `.await` with `E87` (`SN-ASYNC-001`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'security_and_own.sn',
            code: `use std.sanitize;

fn handle_request(raw_input: Tainted<i64>, api_key: Secret<i64>) -> i64 effects { io, mem } {
  // E82 방지: Secret 값은 print/log 싱크로 직접 전달 불가
  // E81 방지: Tainted 값은 살균 후 Trusted 로 승격해야 민감 싱크 도달 가능
  let safe_val: Trusted<i64> = sanitize_sql(raw_input);
  let own buf = mem_alloc(128);
  mem_set_i64(buf, 0, safe_val);
  // 스코프 종료 시 let own buf 자동 드롭 (RAII)
  return 0;
}`
          }
        ]
      }
    ]
  }
];
