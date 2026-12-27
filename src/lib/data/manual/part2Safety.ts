import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART2_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 5,
    slug: '05-generics-traits-macros',
    partId: 'part2',
    difficulty: 'core',
    estimatedMinutes: 18,
    runtimeScope: 'browser',
    title: {
      ko: '5장. 제네릭, 트레이트, 위생 매크로와 조건부 컴파일 `#[cfg]`',
      en: 'Ch 5. Generics, Traits, Hygienic Macros & `#[cfg]`'
    },
    summary: {
      ko: '런타임 박싱 없는 단형화 제네릭, `trait`/`impl`(`E84`) 및 `dyn Trait` 동적 디스패치, 반복·폴딩 `macro_rules!`, 그리고 OS·아키텍처·엔진(`#[cfg(vm|aot)]`) 조건부 컴파일을 익힙니다.',
      en: 'Master zero-boxing monomorphized generics, `trait`/`impl` (`E84`) and `dyn Trait` vtables, `macro_rules!` repetition & folding, and `#[cfg(...)]` conditional compilation.'
    },
    objectives: [
      { ko: '단형화 제네릭(`fn<T>`)과 `impl Trait for Struct`(`E84`) 규약 이해하기', en: 'Write monomorphized generics and checked trait impls (`E84`)' },
      { ko: '`macro_rules!` 가변 반복(`$( $x:expr ),*`)과 연산자 폴딩(`+*`, `**`) 작성하기', en: 'Author variadic `macro_rules!` with fold expansions' },
      { ko: '`#[cfg(target_os|target_arch|vm|aot|all|any|not)]`로 단일 소스 멀티타깃 작성하기', en: 'Branch cleanly across OS, arch, and VM/AOT with `#[cfg]`' }
    ],
    keywords: ['generics', 'trait', 'E84', 'dyn Trait', 'macro_rules', 'cfg', 'vm', 'aot'],
    sections: [
      {
        id: 'generics-and-traits-manual',
        title: { ko: '제네릭 단형화와 트레이트 계약 (`E84` · `dyn Trait`)', en: 'Monomorphized Generics & Trait Contracts (`E84`, `dyn Trait`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '제네릭 함수와 구조체는 컴파일 전처리 단계(`snc_generics.sn`)에서 실제로 사용되는 구체 타입마다 전용 함수로 복제(단형화)되므로 런타임 박싱 비용이 0입니다. 공통 인터페이스는 `trait`으로 정의하며, `impl Trait for Type`에 필수 메서드가 하나라도 누락되면 `E84 (SN-TRAIT-001)`로 즉시 차단됩니다. 런타임에 이종 타입을 하나의 목록에서 호출해야 할 때는 `dyn Trait` vtable 디스패치를 사용합니다.',
              en: 'Generic functions and structs monomorphize at compile time (`snc_generics.sn`) with zero runtime boxing. Missing a required method in `impl Trait for Type` fails with `E84`. Use `dyn Trait` when runtime vtable polymorphism is needed.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'trait_and_generic.sn',
            code: `trait Measurable {
  fn size(self) -> i64 effects { pure };
}

struct Packet { bytes: i64 }

impl Measurable for Packet {
  pub fn size(self: Packet) -> i64 effects { pure } {
    return self.bytes;
  }
}

fn identity<T>(x: T) -> T effects { pure } { return x; }`
          }
        ]
      },
      {
        id: 'macros-and-cfg-manual',
        title: { ko: '위생 매크로(`macro_rules!`) & `#[cfg(...)]` 조건부 컴파일', en: 'Hygienic Macros (`macro_rules!`) & `#[cfg(...)]`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`macro_rules!`는 반복되는 보일러플레이트를 컴파일 초반에 전개하면서 `// @sn_file` 원본 줄 번호를 보존합니다. 조건부 컴파일 `#[cfg(...)]`는 `target_os`(`windows`/`linux`/`macos`/`wasm`), `target_arch`(`x86_64`/`aarch64`/`wasm32`), `target_env`(`msvc`/`gnu`/`static`), 그리고 **`vm` / `aot` / `engine = "vm"|"aot"`** 프레디케이트를 `all(...)`, `any(...)`, `not(...)`로 임의 중첩 조합할 수 있습니다.',
              en: '`macro_rules!` expands boilerplate early while preserving source line spans. `#[cfg(...)]` supports `target_os`, `target_arch`, `target_env`, and `vm`/`aot`/`engine` predicates with arbitrary `all`/`any`/`not` nesting.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'macro_and_cfg.sn',
            code: `macro_rules! sum_all {
  ( $( $v:expr ),* ) => { $( $v )+* };
}

#[cfg(vm)]
fn mode_code() -> i64 effects { pure } { return 100; }

#[cfg(aot)]
fn mode_code() -> i64 effects { pure } { return 200; }`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch05-cfg-engine',
      title: { ko: '실습 5: `#[cfg(vm)]` / `#[cfg(aot)]` 엔진 분기 완성하기', en: 'Lab 5: Complete `#[cfg(vm)]` / `#[cfg(aot)]` Branching' },
      runtimeScope: 'browser',
      prompt: {
        ko: '브라우저 WASM 환경은 `#[cfg(vm)]` 분기를 활성화합니다. 아래 `engine_bonus()`의 `#[cfg(vm)]` 반환값을 `42`로 채워 실행 결과 `42`를 확인하세요.',
        en: 'The browser WASM runtime compiles the `#[cfg(vm)]` branch. Update `engine_bonus()` under `#[cfg(vm)]` so it prints `42`.'
      },
      filename: 'ch05_lab.sn',
      starterCode: `#[cfg(vm)]
fn engine_bonus() -> i64 effects { pure } {
  // TODO: VM 환경에서 42를 반환하도록 수정하세요
  return 0;
}

#[cfg(aot)]
fn engine_bonus() -> i64 effects { pure } {
  return 100;
}

pub fn main() -> i64 effects { io } {
  print_i64(engine_bonus());
  return 0;
}`,
      solutionCode: `#[cfg(vm)]
fn engine_bonus() -> i64 effects { pure } {
  return 42;
}

#[cfg(aot)]
fn engine_bonus() -> i64 effects { pure } {
  return 100;
}

pub fn main() -> i64 effects { io } {
  print_i64(engine_bonus());
  return 0;
}`,
      expectedOutputContains: ['42'],
      expectedExitCode: 0,
      hint: {
        ko: '`#[cfg(vm)]` 블록의 `return 0;`을 `return 42;`로 바꾸면 브라우저 WASM VM이 `42`를 출력합니다.',
        en: 'Change `return 0;` inside `#[cfg(vm)]` to `return 42;`.'
      }
    },
    quiz: [
      {
        id: 'q-ch05-1',
        question: {
          ko: '`impl Scorable for Player`에서 `Scorable` 트레이트가 요구하는 메서드를 하나 빠뜨리면 발생하는 오류 코드는?',
          en: 'Which diagnostic fires when an `impl Trait for Struct` block omits a required method?'
        },
        options: [
          { ko: '`E45 (SN-MUT-001)`', en: '`E45 (SN-MUT-001)`' },
          { ko: '`E84 (SN-TRAIT-001)`', en: '`E84 (SN-TRAIT-001)`' },
          { ko: '`E92 (E_OWN_GC_EFFECT_MISSING)`', en: '`E92 (E_OWN_GC_EFFECT_MISSING)`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '트레이트 필수 메서드 누락은 컴파일 타임에 `E84 (SN-TRAIT-001)`로 차단됩니다.',
          en: 'Missing required trait methods fail statically with `E84 (SN-TRAIT-001)`.'
        }
      }
    ],
    relatedDocSlugs: ['generics-traits-macros', 'error-codes']
  },
  {
    number: 6,
    slug: '06-ownership-raii-pointers',
    partId: 'part2',
    difficulty: 'core',
    estimatedMinutes: 18,
    runtimeScope: 'browser',
    title: {
      ko: '6장. Zero-Lifetime 소유권(`let own` · `move` · `defer` · `region`)과 원시 메모리',
      en: 'Ch 6. Zero-Lifetime Ownership (`let own`, `move`, `defer`, `region`) & Raw Memory'
    },
    summary: {
      ko: '복잡한 라이프타임 기호 없이 메모리 누수와 이중 해제를 막는 4가지 결정론 도구(`let own`, `move`, `defer`, `region`)와 입문자가 가장 많이 실수하는 `mem_get_i64` 8바이트 인덱스 규약을 확실히 익힙니다.',
      en: 'Eliminate memory leaks and double-frees without lifetime annotations using `let own`, `move` (`E48`), `defer`, and `region`, and master the 8-byte slot rule for `mem_get_i64`.'
    },
    objectives: [
      { ko: '`let own` 자동 해제, `move(x)` 이후 재사용 차단(`E48`), `defer` LIFO 역순 실행 이해하기', en: 'Apply `let own`, `move` (`E48`), and LIFO `defer` cleanup' },
      { ko: '`region r(cap) { ... }` O(1) 임시 아레나 패턴 익히기', en: 'Use `region` arenas for O(1) scoped bulk deallocation' },
      { ko: '`mem_get_i64(p, idx)`(8B 슬롯) vs `mem_get_u8(p, off)`(1B 오프셋) 정확히 구분하기', en: 'Distinguish 8-byte slot indexing (`mem_get_i64`) from byte offsets (`mem_get_u8`)' }
    ],
    keywords: ['let own', 'move', 'E48', 'defer', 'region', 'mem_alloc', 'mem_free', 'mem_get_i64', 'leak-fail'],
    sections: [
      {
        id: 'four-raii-tools',
        title: { ko: '메모리 누수 0B를 만드는 4가지 도구 (LIFO 자동 정리)', en: 'Four Deterministic Cleanup Tools (LIFO Order)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '구문', en: 'Construct' } },
              { label: { ko: '동작 원리', en: 'Semantics' } },
              { label: { ko: '권장 상황', en: 'Best For' } }
            ],
            rows: [
              ['`let own p = mem_alloc(64);`', { ko: '스코프 종료·조기 `return` 시 자동으로 `mem_free(p)` (구조체면 `drop`) 호출', en: 'Auto-calls `mem_free(p)` (or struct `drop`) on every exit path' }, { ko: '단일 함수 안에서 쓰고 버리는 원시 힙 버퍼', en: 'Scoped raw heap buffers' }],
              ['`let own q = move(p);`', { ko: '소유권을 `q`로 이전. 이후 `p`를 읽거나 쓰면 컴파일 오류 **`E48`** 차단', en: 'Transfers ownership to `q`; reusing `p` fails with **`E48`**' }, { ko: '버퍼 소유권을 다른 바인딩이나 반환 경로로 넘길 때', en: 'Explicit ownership transfer' }],
              ['`defer { vec_free(v); }`', { ko: '등록한 역순(LIFO)으로 함수 탈출 직전 실행 보장', en: 'Executes in LIFO reverse order on every exit path' }, { ko: '`std.vec`, `std.map`, `std.str`, `island_drop` 등 전용 해제 함수 호출', en: 'Releasing containers (`vec_free`, `map_free`, `str_free`)' }],
              ['`region r(4096) { ... }`', { ko: '블록 안에서 `r.alloc(n)` O(1) 범프 할당, 블록 종료 시 통째로 1회 해제', en: 'O(1) bump allocations freed all at once at block exit' }, { ko: '파서·렌더러 프레임 내 다수의 단명 임시 객체', en: 'Short-lived frame/parse scratch allocations' }]
            ]
          }
        ]
      },
      {
        id: 'slot-vs-byte-indexing',
        title: { ko: '필수 주의사항: `mem_get_i64`는 바이트가 아니라 8B 슬롯 인덱스!', en: 'Critical Rule: `mem_get_i64` Indexes 8-Byte Slots, Not Bytes!' },
        blocks: [
          {
            kind: 'callout',
            tone: 'warning',
            title: { ko: '가장 흔한 버그: `mem_set_i64(buf, 8, val)`은 64바이트 오프셋에 씁니다!', en: 'Common Pitfall: `mem_set_i64(buf, 8, val)` Writes at Byte Offset 64!' },
            body: {
              ko: '`mem_alloc(16)`으로 16바이트(i64 2개)를 잡았다면, 첫 번째 정수는 `idx = 0`(바이트 0..7), 두 번째 정수는 **`idx = 1`**(바이트 8..15)입니다. `idx = 8`을 넣으면 16B 버퍼를 넘어가 `--sandbox`에서 즉시 `E_VM_OOB (109)` 트랩이 발생합니다.',
              en: 'In a 16-byte buffer (`mem_alloc(16)`), the two 64-bit words live at indices `0` and **`1`**, not `0` and `8`. Indexing `8` writes past the end and triggers `E_VM_OOB (109)` in `--sandbox`.'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch06-own-and-index',
      title: { ko: '실습 6: 누수 없는 `let own` + 올바른 8B 슬롯 인덱스로 고치기', en: 'Lab 6: Fix Heap Leak & 8B Slot Index for `--leak-fail`' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드에는 두 가지 결함이 있습니다: ① `mem_alloc(16)`을 해제하지 않아 `--leak-fail`에서 `E_VM_LEAK (111)`이 발생하고, ② 2번째 정수 슬롯을 잘못된 인덱스 `8`로 접근해 `E_VM_OOB (109)`가 발생합니다. `let own`과 인덱스 `1`로 고쳐 `30`이 출력되고 누수 0B로 통과시키세요.',
        en: 'Fix two bugs: (1) use `let own` (or `mem_free`) so `--leak-fail` passes with 0 leaks, and (2) replace out-of-bounds slot index `8` with `1` so the sum prints `30`.'
      },
      filename: 'ch06_lab.sn',
      starterCode: `pub fn main() -> i64 effects { io, mem } {
  let buf = mem_alloc(16);
  mem_set_i64(buf, 0, 12);
  // 버그: 16B 버퍼의 2번째 i64 슬롯은 인덱스 1입니다!
  mem_set_i64(buf, 8, 18);
  let sum = mem_get_i64(buf, 0) + mem_get_i64(buf, 8);
  print_i64(sum);
  return 0;
}`,
      solutionCode: `pub fn main() -> i64 effects { io, mem } {
  let own buf = mem_alloc(16);
  mem_set_i64(buf, 0, 12);
  mem_set_i64(buf, 1, 18);
  let sum = mem_get_i64(buf, 0) + mem_get_i64(buf, 1);
  print_i64(sum);
  return 0;
}`,
      expectedOutputContains: ['30'],
      expectedExitCode: 0,
      requiresSandboxLeakCheck: true,
      hint: {
        ko: '`let buf = ...`를 `let own buf = ...`로 바꾸고, 두 군데의 인덱스 `8`을 `1`로 수정하세요.',
        en: 'Change `let buf` to `let own buf` and change slot index `8` to `1` in both `mem_set_i64` and `mem_get_i64`.'
      }
    },
    quiz: [
      {
        id: 'q-ch06-1',
        question: {
          ko: '`let own b = move(a);` 이후 원본 변수 `a`를 다시 사용하면 발생하는 컴파일 오류는?',
          en: 'Which compile-time error triggers if you reuse `a` after `let own b = move(a);`?'
        },
        options: [
          { ko: '`E48 (SN-OWN-001)` Use-After-Move', en: '`E48 (SN-OWN-001)` Use-After-Move' },
          { ko: '`E45 (SN-MUT-001)`', en: '`E45 (SN-MUT-001)`' },
          { ko: '`E81 (SN-TAINT-001)`', en: '`E81 (SN-TAINT-001)`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '소유권 이전(`move`) 후 원본 변수 재사용은 컴파일 타임에 `E48 (SN-OWN-001)`로 차단됩니다.',
          en: 'Reusing a moved binding is statically rejected with `E48 (SN-OWN-001)`.'
        }
      }
    ],
    relatedDocSlugs: ['effects-contracts', 'syntax-types']
  },
  {
    number: 7,
    slug: '07-smt-contracts-security',
    partId: 'part2',
    difficulty: 'core',
    estimatedMinutes: 20,
    runtimeScope: 'browser',
    title: {
      ko: '7장. 정적 SMT 계약(`requires`/`ensures`/`invariant`)과 `Tainted`/`Secret` 보안',
      en: 'Ch 7. Static SMT Contracts & `Tainted`/`Secret` Information-Flow Security'
    },
    summary: {
      ko: '3-Hop 차분 그래프 SMT 솔버로 0-나눗셈과 범위 위반을 컴파일 타임에 증명하는 법(`--strict`와 `clamp` 구간 닫기), 그리고 `Tainted` 살균(`E81`)·`Secret` 출력 차단(`E82`)·Micro-TCB 감사를 익힙니다.',
      en: 'Prove bounds and non-zero division statically with the 3-hop SMT solver (`--strict`, `clamp` intervals), enforce `Tainted` sanitization (`E81`) and `Secret` isolation (`E82`), and run Micro-TCB audits.'
    },
    objectives: [
      { ko: '`requires`, `ensures` (`result`), `while ... invariant { ... }` 작성하고 `E71`~`E74` 이해하기', en: 'Write `requires`, `ensures`, and `invariant` contracts (`E71`–`E74`)' },
      { ko: '`--strict` Fail-Closed 모드에서 나눗셈·구간 증명을 통과시키는 `clamp` 패턴 익히기', en: 'Close intervals with `clamp` to pass `--strict` Fail-Closed proofs' },
      { ko: '`Tainted<T>` → `sanitize_i32` → `Trusted<T>` 승격(`E81`) 및 `Secret<T>` 유출 차단(`E82`) 적용하기', en: 'Apply `Tainted`/`Trusted` promotion (`E81`) and `Secret` blocking (`E82`)' }
    ],
    keywords: ['smt', 'requires', 'ensures', 'invariant', 'E71', 'E72', 'E73', 'tainted', 'secret', 'trusted', 'E81', 'E82', 'verify'],
    sections: [
      {
        id: 'smt-proof-mental-model',
        title: { ko: '3-Hop SMT 계약의 멘탈 모델 & `--strict` 통과 요령', en: 'Mental Model of 3-Hop SMT & Passing `--strict`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'SMT 검증기(`snc_verify_smt.sn`)는 변수의 가능한 최소·최대 구간과 변수 간 차이 관계(`x - y <= c`)를 추적합니다. `snc verify --strict`는 증명할 수 없는 계약을 Fail-Closed로 거부합니다. 특히 **나눗셈(`/`)**은 분모가 `0`이 아님(`E71`)을 증명한 뒤에도 결과 구간을 닫으려면 `clamp(total / count, 0, total)`처럼 범위를 명시해 주면 `ensures`와 호출 측 `requires`가 깔끔하게 증명됩니다.',
              en: 'The 3-hop SMT solver tracks numeric intervals and difference bounds (`x - y <= c`). Under `snc verify --strict`, unproved contracts fail closed — bound both ends in `requires`, attach `invariant` to loops, and wrap divisions with `clamp(...)` when proving postcondition bounds.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'strict_smt_example.sn',
            code: `fn safe_bucket(total: i64, shards: i64) -> i64
  requires { total >= 0 && total <= 100000 && shards >= 1 && shards <= 16 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return clamp(total / shards, 0, total);
}`
          }
        ]
      },
      {
        id: 'taint-and-secret-flow',
        title: { ko: '정보 흐름 보안: `Tainted<T>` · `Trusted<T>` · `Secret<T>`', en: 'Information-Flow Security: `Tainted`, `Trusted` & `Secret`' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '`Tainted<T>` → 살균 없이 싱크 전달 시 `E81` 차단', en: '`Tainted<T>` → Blocked at Sinks with `E81`' },
                text: {
                  ko: '외부 사용자 입력이나 네트워크 페이로드는 `Tainted<T>`로 표시합니다. `sanitize_i32(raw, lo, hi)` 또는 `std.sanitize`를 통과해 `Trusted<T>`로 승격되기 전에는 파일 쓰기·프로세스 실행·출력·FFI 싱크에 넣을 수 없습니다.',
                  en: 'Mark untrusted inputs `Tainted<T>`. They cannot reach sinks until sanitized into `Trusted<T>` via `sanitize_i32` or `std.sanitize`.'
                }
              },
              {
                lead: { ko: '`Secret<T>` → stdout/로그 유출 시 `E82` 차단', en: '`Secret<T>` → Blocked from Output/Logs with `E82`' },
                text: {
                  ko: 'API 키·토큰·비밀번호는 `Secret<T>`로 선언하면 실수로 `print_i64(token)` 같은 디버그 출력을 남겨도 컴파일 단계에서 `E82`로 막아줍니다.',
                  en: 'Typing tokens or keys as `Secret<T>` statically prevents accidental logging via `print_i64` (`E82`).'
                }
              }
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch07-smt-secret',
      title: { ko: '실습 7: `Secret` 유출(`E82`)을 제거하고 살균 파이프라인 통과시키기', en: 'Lab 7: Remove `Secret` Leak (`E82`) & Pass Sanitization' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드에는 `Secret<i64>` 타입의 `api_key`를 `print_i64`로 출력하는 보안 결함(`E82`)이 들어 있습니다. 기밀 출력을 제거하고 살균된 `safe_ratio` 결과(`42`)만 안전하게 출력되도록 고치세요.',
        en: 'The code leaks `api_key: Secret<i64>` into `print_i64`, triggering `E82`. Remove the secret print so only the verified `42` result prints.'
      },
      filename: 'ch07_lab.sn',
      starterCode: `use std.sanitize;

fn safe_ratio(total: i64, count: i64) -> i64
  requires { total >= 0 && count > 0 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return total / count;
}

fn process(raw_id: Tainted<i64>, api_key: Secret<i64>) -> i64 effects { io } {
  let clean: Trusted<i64> = sanitize_i32(raw_id, 1, 100);
  // 보안 결함: Secret 값을 출력 싱크로 보내면 E82 발생!
  print_i64(api_key);
  print_i64(safe_ratio(clean * 84, 2));
  return 0;
}

pub fn main() -> i64 effects { io } {
  return process(1, 999999);
}`,
      solutionCode: `use std.sanitize;

fn safe_ratio(total: i64, count: i64) -> i64
  requires { total >= 0 && count > 0 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return total / count;
}

fn process(raw_id: Tainted<i64>, api_key: Secret<i64>) -> i64 effects { io } {
  let clean: Trusted<i64> = sanitize_i32(raw_id, 1, 100);
  if api_key == 0 { return 1; }
  print_i64(safe_ratio(clean * 84, 2));
  return 0;
}

pub fn main() -> i64 effects { io } {
  return process(1, 999999);
}`,
      expectedOutputContains: ['42'],
      expectedExitCode: 0,
      hint: {
        ko: '`print_i64(api_key);` 줄을 지우거나 내부 비교(`if api_key == 0 { return 1; }`)로만 사용하세요.',
        en: 'Remove `print_i64(api_key);` (you may still inspect `api_key` in internal conditionals).'
      }
    },
    quiz: [
      {
        id: 'q-ch07-1',
        question: {
          ko: '독립 Micro-TCB 감사를 Fail-Closed 및 unsafe 금지 모드로 실행하는 CLI 명령은?',
          en: 'Which CLI command runs Fail-Closed Micro-TCB verification forbidding unsafe code?'
        },
        options: [
          { ko: '`snc verify app.sn --strict --forbid-unsafe`', en: '`snc verify app.sn --strict --forbid-unsafe`' },
          { ko: '`snc run app.sn -O0`', en: '`snc run app.sn -O0`' },
          { ko: '`snc clean`', en: '`snc clean`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`snc verify --strict --forbid-unsafe`는 독립 Micro-TCB로 SMT·소유권·이펙트·unsafe 0건을 강제 검증하며 `--emit-verdict`로 JSON 판정서를 생성할 수 있습니다.',
          en: '`snc verify --strict --forbid-unsafe` runs the independent Micro-TCB checker and optionally writes a verdict JSON via `--emit-verdict`.'
        }
      }
    ],
    relatedDocSlugs: ['effects-contracts', 'error-codes']
  }
];
