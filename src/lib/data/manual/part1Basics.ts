import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART1_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 1,
    slug: '01-hello-and-dual-engine',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    runtimeScope: 'browser',
    title: {
      ko: '1장. 첫 프로그램과 AOT · VM 이중 실행 엔진',
      en: 'Ch 1. Your First Program & Dual AOT + VM Engine'
    },
    summary: {
      ko: '외부 링커나 런타임 없이 단일 `snc` 바이너리 하나로 첫 `.sn` 프로그램을 작성하고, AOT 네이티브 빌드와 프로덕션 바이트코드 VM(`--vm`) 실행 흐름을 이해합니다.',
      en: 'Write your first `.sn` program using the single zero-dependency `snc` binary and understand how AOT native compilation and the production bytecode VM (`--vm`) share one language.'
    },
    objectives: [
      { ko: '`pub fn main()` 진입점과 반환 코드 규약 이해하기', en: 'Understand `pub fn main()` entry points and exit codes' },
      { ko: '콘솔 출력에 `effects { io }`가 필요한 이유 익히기', en: 'Learn why console output requires `effects { io }`' },
      { ko: '`snc run`, `snc run --vm`, `snc eval`, `snc repl` 차이 구분하기', en: 'Distinguish `snc run`, `snc run --vm`, `snc eval`, and `snc repl`' }
    ],
    keywords: ['hello', 'main', 'io', 'aot', 'vm', 'repl', 'eval', '입문', '첫 프로그램'],
    sections: [
      {
        id: 'why-dual-engine',
        title: { ko: '왜 AOT 컴파일러와 VM 인터프리터가 하나에 들어 있나요?', en: 'Why Unite an AOT Compiler and a Bytecode VM?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '보통 시스템 언어는 빠른 기계어를 얻는 대신 컴파일 대기 시간과 무거운 SDK(LLVM·MSVC·GCC)를 감수해야 하고, 스크립트 언어는 바로 실행되는 대신 배포 속도와 메모리 효율을 포기합니다. Synapse Lang은 **하나의 단일 바이너리 `snc`** 안에 두 엔진을 모두 통합해 개발 중에는 `--vm` / `snc repl`로 즉시 실행하고, 배포할 때는 `--release`로 수 KB~수십 KB의 네이티브 기계어 실행 파일을 뽑아냅니다.',
              en: 'Traditional systems languages demand heavyweight toolchains (LLVM, MSVC, GCC), while scripting languages trade away native performance. Synapse Lang puts both an AOT compiler and a production bytecode VM inside one `snc` binary — iterate instantly with `--vm`/`snc repl`, then ship tiny native binaries with `--release`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'hello.sn',
            code: `// 모든 실행 파일의 시작점은 pub fn main() 입니다.
// stdout 출력을 수행하므로 시그니처에 effects { io }를 명시합니다.
pub fn main() -> i64 effects { io } {
  println("Hello, Synapse Lang!");
  print_str("Answer = ");
  print_i64(21 * 2);
  return 0;
}`
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: '동일한 소스를 두 엔진으로 실행하기',
            code: `# 1) 바이트코드 VM으로 즉시 실행 (바이너리 생성 없이 바로 동작)
snc run hello.sn --vm

# 2) 네이티브 기계어로 컴파일 후 실행
snc run hello.sn --release

# 3) 파일 없이 한 줄 표현식 평가 또는 대화형 REPL
snc eval "21 * 2"
snc repl`
          }
        ]
      },
      {
        id: 'anatomy-of-main',
        title: { ko: '첫 코드 한 줄씩 해부하기', en: 'Dissecting Every Piece of `main()`' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '`pub fn main() -> i64` (또는 `-> i32`)', en: '`pub fn main() -> i64` (or `-> i32`)' },
                text: {
                  ko: '`pub`은 외부(실행 런타임·타 모듈)에서 호출 가능한 공개 함수를 뜻합니다. 반환값 `0`은 정상 종료, `0` 이외의 정수는 오류 종료 코드로 운영체제에 전달됩니다.',
                  en: '`pub` marks the entry point visible to the runtime. Returning `0` signals success; non-zero values indicate an error exit code.'
                }
              },
              {
                lead: { ko: '`effects { io }`', en: '`effects { io }`' },
                text: {
                  ko: 'Synapse의 모든 함수는 자신이 일으키는 부작용을 시그니처에 선언합니다. `effects` 절을 생략하면 순수 함수(`effects { pure }`)로 간주되어, `print_i64`나 `println`을 호출하면 컴파일러가 `E47 (SN-EFF-001)`로 즉시 알려줍니다.',
                  en: 'Every function declares its side effects. Omitting `effects` defaults to `effects { pure }`, so calling `print_i64` or `println` without `io` is caught immediately with `E47 (SN-EFF-001)`.'
                }
              },
              {
                lead: { ko: '출력 함수 선택 (`print_i64` · `print_str` · `println`)', en: 'Output Builtins (`print_i64`, `print_str`, `println`)' },
                text: {
                  ko: '`print_i64(n)`은 정수와 개행을 출력합니다. 브라우저 WASM 샌드박스에서는 `print_str`/`println`도 내장 지원하며, 로컬 네이티브 바이너리에서는 `sys_write_buf(ptr, len)`로 바이트 버퍼를 직접 출력합니다.',
                  en: '`print_i64(n)` prints a signed integer plus newline; browser WASM also offers `print_str`/`println`, while native binaries write arbitrary byte buffers via `sys_write_buf(ptr, len)`.'
                }
              }
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch01-hello',
      title: { ko: '실습 1: 누락된 이펙트를 고쳐 첫 프로그램 실행하기', en: 'Lab 1: Fix the Missing Effect and Run Your First Program' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드는 `effects { pure }` 함수 안에서 `print_i64`를 호출해 `E47` 오류가 발생합니다. `main` 시그니처를 수정해 `42`가 정상 출력되도록 고친 뒤 실행해 보세요.',
        en: 'The code below fails with `E47` because it calls `print_i64` inside an `effects { pure }` function. Fix the effect declaration so it prints `42`.'
      },
      filename: 'ch01_lab.sn',
      starterCode: `pub fn main() -> i64 effects { pure } {
  let answer = 21 * 2;
  print_i64(answer);
  return 0;
}`,
      solutionCode: `pub fn main() -> i64 effects { io } {
  let answer = 21 * 2;
  print_i64(answer);
  return 0;
}`,
      expectedOutputContains: ['42'],
      expectedExitCode: 0,
      hint: {
        ko: '콘솔 출력(`print_i64`)에는 `io` 능력 이펙트가 필요합니다. `effects { pure }`를 `effects { io }`로 바꿔보세요.',
        en: 'Console output (`print_i64`) requires the `io` capability. Replace `effects { pure }` with `effects { io }`.'
      }
    },
    quiz: [
      {
        id: 'q-ch01-1',
        question: {
          ko: '함수 선언에서 `effects { ... }` 절을 생략하고 `print_i64(1)`을 호출하면 어떤 일이 일어나나요?',
          en: 'What happens if you omit `effects { ... }` and call `print_i64(1)`?'
        },
        options: [
          { ko: '런타임에 경고가 출력되지만 실행은 계속된다.', en: 'It prints a runtime warning and continues.' },
          { ko: '기본값이 `effects { pure }`이므로 컴파일 시점에 `E47 (SN-EFF-001)` 오류가 발생한다.', en: 'It defaults to `effects { pure }` and fails at compile time with `E47 (SN-EFF-001)`.' },
          { ko: '`--vm`에서만 실행되고 AOT에서는 실패한다.', en: 'It runs in `--vm` but fails in AOT.' }
        ],
        correctIndex: 1,
        explanation: {
          ko: 'Synapse는 이펙트 미선언 함수를 순수(`pure`)로 취급하며, AOT와 VM 모두 컴파일 단계에서 `E47`로 차단합니다.',
          en: 'Undeclared functions default to `pure`; both AOT and VM enforce `E47` statically.'
        }
      },
      {
        id: 'q-ch01-2',
        question: {
          ko: '컴파일 대기 없이 코드를 즉시 실행하고 싶을 때 사용하는 명령 조합으로 알맞은 것은?',
          en: 'Which command runs a `.sn` file immediately without producing a native binary?'
        },
        options: [
          { ko: '`snc run app.sn --vm`', en: '`snc run app.sn --vm`' },
          { ko: '`snc build app.sn --target elf64`', en: '`snc build app.sn --target elf64`' },
          { ko: '`snc trace app.snc.dbg 0x100`', en: '`snc trace app.snc.dbg 0x100`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`--vm`은 내장 프로덕션 바이트코드 인터프리터로 소스를 즉시 실행합니다.',
          en: '`--vm` executes directly on the built-in production bytecode interpreter.'
        }
      }
    ],
    relatedDocSlugs: ['overview', 'tour', 'cli-tooling']
  },
  {
    number: 2,
    slug: '02-bindings-types-control',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    runtimeScope: 'browser',
    title: {
      ko: '2장. 불변성, 원시 타입, 명시적 형변환과 제어 흐름',
      en: 'Ch 2. Immutability, Primitive Types, Explicit Casts & Control Flow'
    },
    summary: {
      ko: '왜 Synapse가 기본 불변(`let`)과 암묵 형변환 금지를 택했는지 이해하고, `i64`/`f64`/`bool`/`str`, `const`, 연산자 우선순위, `if`/`while`/`for`/`break`/`continue`를 마스터합니다.',
      en: 'Learn why Synapse defaults to immutability (`let`) and forbids implicit numeric coercion, and master primitives, `const`, operator precedence, and `if`/`while`/`for`.'
    },
    objectives: [
      { ko: '`let` vs `let mut` vs `const` 차이와 `E45` 진단 이해하기', en: 'Distinguish `let`, `let mut`, and `const`, and understand `E45`' },
      { ko: '`i64` ↔ `f64` 명시적 변환 규칙(`f64_from_i64` / `f64_to_i64`) 익히기', en: 'Convert explicitly between `i64` and `f64`' },
      { ko: '`if` / `else if`, `while`, `for a..b` / `a..=b`, `break`/`continue` 작성하기', en: 'Write structured loops and branches cleanly' }
    ],
    keywords: ['let', 'mut', 'const', 'i64', 'f64', 'bool', 'while', 'for', 'if', 'E45', 'E49'],
    sections: [
      {
        id: 'immutability-by-default',
        title: { ko: '기본 불변(`let`)과 가변(`let mut`) · 상수(`const`)', en: 'Immutable by Default (`let`), `let mut` & `const`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '버그의 상당수는 "바뀌지 않을 줄 알았던 값이 루프 어딘가에서 덮어써지는 순간" 발생합니다. Synapse는 모든 지역 변수와 함수 인자를 기본적으로 **불변(`let`)**으로 잠급니다. 의도적으로 상태를 누적하거나 갱신할 때만 `let mut`을 선언해 코드만 봐도 변경 지점이 한눈에 드러나게 합니다.',
              en: 'Many bugs start when a value unexpectedly mutates mid-function. Synapse locks all bindings as immutable (`let`) by default, requiring explicit `let mut` wherever mutation is intended.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'bindings_and_const.sn',
            code: `const TAX_PERCENT: i64 = 10; // 모듈 최상위 컴파일 타임 상수

pub fn calc_total(base: i64) -> i64 effects { pure } {
  let tax = (base * TAX_PERCENT) / 100; // 불변 바인딩
  let mut total = base;                 // 가변 바인딩
  total = total + tax;
  return total;
}`
          }
        ]
      },
      {
        id: 'primitive-types-and-casts',
        title: { ko: '원시 타입과 암묵적 형변환 금지 (`E49`)', en: 'Primitives & Zero Implicit Coercion (`E49`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '타입', en: 'Type' } },
              { label: { ko: '크기', en: 'Size' }, align: 'center' },
              { label: { ko: '리터럴 & 핵심 규칙', en: 'Literals & Key Rules' } }
            ],
            rows: [
              ['`i64`', '8B', { ko: '기본 부호 정수 (`42`, `-7`, `0xFF`, 문자 리터럴 `\'A\'` = `65`)', en: 'Default signed integer (`42`, `-7`, `0xFF`, char `\'A\'` = `65`)' }],
              ['`i32` / `u8`', '4B / 1B', { ko: '`main()` 종료 코드·C FFI용 32비트 정수 / 바이트 버퍼 요소', en: 'Exit codes & C FFI 32-bit int / raw buffer byte' }],
              ['`f64` / `f32`', '8B / 4B', { ko: 'IEEE-754 부동소수점. `i64`와 섞어 연산하면 `E49` 발생 → `f64_from_i64` / `f64_to_i64` 사용', en: 'IEEE-754 float. Mixing with `i64` fails (`E49`) — use `f64_from_i64` / `f64_to_i64`' }],
              ['`bool`', '8B', { ko: '`true (1)`, `false (0)`. `&&`·`||`는 단락(short-circuit) 평가', en: '`true (1)`, `false (0)` with short-circuit `&&`/`||`' }],
              ['`str`', '8B ptr', { ko: '읽기 전용 NUL-종료 UTF-8 문자열 포인터 (`"hello\\n"`). `s1 + s2` 연결 지원', en: 'Read-only NUL-terminated UTF-8 pointer (`"hello\\n"`) with `+` concat' }]
            ]
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: { ko: '정수 나눗셈과 비트 시프트 주의점', en: 'Integer Division & Bit Shifts' },
            body: {
              ko: 'Synapse는 부호 있는 우시프트와 논리 우시프트의 혼동을 없애기 위해 `>>` 대신 명시적 내장 함수 `sar(x, n)`(산술 부호유지 시프트), `shr(x, n)`(논리 0-채움 시프트), `shl(x, n)`을 사용합니다.',
              en: 'To avoid signed vs unsigned shift ambiguity, Synapse uses explicit builtins `sar(x, n)` (arithmetic), `shr(x, n)` (logical), and `shl(x, n)`.'
            }
          }
        ]
      },
      {
        id: 'control-flow',
        title: { ko: '조건 분기와 반복문 (`if`, `while`, `for`)', en: 'Branching & Loops (`if`, `while`, `for`)' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'control_flow_guide.sn',
            code: `pub fn sum_odd_up_to(limit: i64) -> i64 effects { pure } {
  let mut acc = 0;
  let mut i = 1;
  while i <= limit {
    if i % 2 == 0 {
      i = i + 1;
      continue;
    }
    acc = acc + i;
    i = i + 1;
  }
  return acc;
}`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch02-mut-loop',
      title: { ko: '실습 2: `E45` 불변 오류를 고쳐 1~10 홀수 합 구하기', en: 'Lab 2: Fix `E45` Immutability to Sum Odd Numbers 1..10' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드는 `acc`와 `i`가 불변(`let`)으로 선언되어 재대입 시 `E45` 오류가 납니다. `let mut`으로 수정해 1+3+5+7+9 = `25`가 출력되게 만드세요.',
        en: '`acc` and `i` are declared immutable (`let`), causing `E45` on reassignment. Change them to `let mut` so the program outputs `25`.'
      },
      filename: 'ch02_lab.sn',
      starterCode: `pub fn main() -> i64 effects { io } {
  let acc = 0;
  let i = 1;
  while i <= 10 {
    if (i % 2) != 0 {
      acc = acc + i;
    }
    i = i + 1;
  }
  print_i64(acc);
  return 0;
}`,
      solutionCode: `pub fn main() -> i64 effects { io } {
  let mut acc = 0;
  let mut i = 1;
  while i <= 10 {
    if (i % 2) != 0 {
      acc = acc + i;
    }
    i = i + 1;
  }
  print_i64(acc);
  return 0;
}`,
      expectedOutputContains: ['25'],
      expectedExitCode: 0,
      hint: {
        ko: '루프 안에서 값이 바뀌는 `acc`와 `i` 선언에 `mut` 키워드를 추가해 `let mut acc = 0;`, `let mut i = 1;`로 고치세요.',
        en: 'Add `mut` to both bindings mutated inside the loop: `let mut acc = 0;` and `let mut i = 1;`.'
      }
    },
    quiz: [
      {
        id: 'q-ch02-1',
        question: {
          ko: '`i64` 정수 `n`을 `f64` 부동소수점으로 변환하는 올바른 방법은?',
          en: 'How do you convert an `i64` integer `n` to `f64`?'
        },
        options: [
          { ko: '`let x: f64 = n;` (자동 변환)', en: '`let x: f64 = n;` (implicit coercion)' },
          { ko: '`let x = f64_from_i64(n);`', en: '`let x = f64_from_i64(n);`' },
          { ko: '`let x = n as f64;`', en: '`let x = n as f64;`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: 'Synapse는 암묵적 형변환을 금지하며 `f64_from_i64` / `f64_to_i64` 내장 함수로 명시 변환합니다.',
          en: 'Synapse forbids implicit numeric coercion and provides explicit `f64_from_i64` / `f64_to_i64` builtins.'
        }
      },
      {
        id: 'q-ch02-2',
        question: {
          ko: '음수 정수에서 부호 비트를 유지한 채 오른쪽으로 16비트 시프트(Q16.16 스케일 다운)하려면 어떤 함수를 써야 하나요?',
          en: 'Which builtin performs a sign-preserving right shift by 16 bits (for Q16.16 math)?'
        },
        options: [
          { ko: '`sar(v, 16)`', en: '`sar(v, 16)`' },
          { ko: '`shr(v, 16)`', en: '`shr(v, 16)`' },
          { ko: '`shl(v, 16)`', en: '`shl(v, 16)`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`sar`은 산술 시프트(부호 유지), `shr`은 논리 시프트(상위 비트 0 채움)입니다.',
          en: '`sar` is arithmetic shift right (sign-preserving); `shr` is logical zero-fill shift right.'
        }
      }
    ],
    relatedDocSlugs: ['syntax-types', 'error-codes']
  },
  {
    number: 3,
    slug: '03-functions-effects-closures',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    runtimeScope: 'browser',
    title: {
      ko: '3장. 함수, 8대 능력 이펙트, 렉시컬 클로저와 꼬리 재귀',
      en: 'Ch 3. Functions, 8 Capability Effects, Closures & Tail Calls'
    },
    summary: {
      ko: 'Synapse의 핵심 설계인 능력 이펙트 8종(`pure`~`gc`)의 전파 규칙, 최대 16-파라미터 통일 ABI, 외부 변수를 캡처하는 렉시컬 클로저, 그리고 O(1) 스택 꼬리 재귀 최적화(TCO)를 익힙니다.',
      en: 'Master the 8 capability effects and propagation rules, the unified 16-parameter ABI, lexical capture closures (up to 4 captures), and O(1)-stack tail-call optimization.'
    },
    objectives: [
      { ko: '8종 능력 이펙트(`pure|io|fs_read|fs_write|shell|ffi|mem|gc`)와 상위 전파 원리 이해하기', en: 'Understand all 8 capability effects and caller propagation' },
      { ko: '인라인 람다(`|a, b| ...`)의 최대 4캡처 규칙과 W^X 안전한 동작 익히기', en: 'Use lexical capture closures (`|a, b| ...`, up to 4 captures)' },
      { ko: '꼬리 위치 `return f(...);`로 스택 오버플로우 없는 50,000+ 재귀 작성하기', en: 'Write O(1)-stack tail-recursive functions' }
    ],
    keywords: ['function', 'effects', 'E47', 'closure', 'lambda', 'tco', 'tail call', '16 params', 'E96'],
    sections: [
      {
        id: 'effects-propagation',
        title: { ko: '능력 이펙트 8종과 호출 체인 전파 (`E47`)', en: 'The 8 Capability Effects & Call-Chain Propagation' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '대형 프로젝트에서 "이 수학 함수가 혹시 파일을 지우거나 네트워크를 치지 않을까?"를 코드 끝까지 뒤질 필요가 없다면 얼마나 좋을까요? Synapse의 이펙트 시스템은 함수가 사용하는 모든 부작용을 **호출 체인의 상위 함수 시그니처까지 전파**하도록 강제합니다. 즉, `effects { pure }` 함수는 하위에 어떤 함수를 호출하더라도 100% 결정론적 무부작용임이 컴파일 타임에 보장됩니다.',
              en: 'Synapse requires every caller to declare a superset of its callees’ effects. That guarantees any `effects { pure }` function cannot transitively touch files, shells, FFI, or heap allocation.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이펙트', en: 'Effect' } },
              { label: { ko: '허용 기능', en: 'Permitted Capabilities' } }
            ],
            rows: [
              ['`pure`', { ko: '순수 연산·정수/실수 수학·비트 연산 (부작용 0)', en: 'Pure computation, math, bitwise ops (zero side effects)' }],
              ['`io`', { ko: '표준 입출력(`print_i64`, `sys_write_buf`, `cli_arg_copy`, `sys_time_ms`)', en: 'Console I/O, CLI args, monotonic clock' }],
              ['`fs_read` / `fs_write`', { ko: '파일 읽기(`fs_read_bytes`) / 쓰기·삭제·디렉터리(`fs_write_bytes`, `fs_mkdir`)', en: 'File read (`fs_read_bytes`) vs write/mkdir/remove/rename' }],
              ['`shell`', { ko: '외부 프로세스 실행(`proc_run`)', en: 'External subprocess execution (`proc_run`)' }],
              ['`ffi`', { ko: '`extern "C"`, 동적 `dll_call*`, 소켓/HTTPS/스레드, `ui_dom_mount_str` vtable 콜백', en: 'C FFI, dynamic DLL/SO calls, sockets/HTTPS/threads, custom UI tag vtables' }],
              ['`mem`', { ko: '힙 할당/해제(`mem_alloc`/`mem_free`), 원시 메모리, `region`, `std.vec`/`map`/`island` Tier 1·2·4', en: 'Heap alloc/free, raw memory, `region`, containers, OWN-ISLAND Tiers 1/2/4' }],
              ['`gc`', { ko: 'OWN-ISLAND Tier 3 순환 Side-Bitmap Micro-GC (`cslab_*`/`gcdom_*`, 누락 시 `E92`)', en: 'OWN-ISLAND Tier 3 cyclic Micro-GC (`cslab_*`/`gcdom_*`, `E92` if missing)' }]
            ]
          }
        ]
      },
      {
        id: 'closures-and-tco',
        title: { ko: '렉시컬 클로저와 O(1) 꼬리 호출 최적화(TCO)', en: 'Lexical Closures & O(1) Tail-Call Optimization' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '클로저는 `|매개변수| 본문` 문법으로 작성하며 외부 지역 변수를 **최대 4개**까지 값으로 캡처해 W^X 안전한 클로저 레코드로 생성합니다. 함수의 마지막 문장이 `return 자기자신(...);` 형태(꼬리 위치)라면 AOT와 `--vm`(`OP_TAIL_CALL`) 양쪽 모두 현재 스택 프레임을 재사용해 50,000번 이상 재귀해도 스택이 전혀 늘어나지 않습니다.',
              en: 'Inline lambdas (`|a, b| expr`) capture up to 4 outer locals into a W^X-safe closure record. Tail-position `return fn(...);` calls reuse the current frame in both AOT and `--vm`, running 50,000+ deep recursion in O(1) stack.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'closures_and_tco.sn',
            code: `fn fact_tail(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 1 { return acc; }
  return fact_tail(n - 1, acc * n); // 꼬리 호출: 스택 프레임 O(1)
}

pub fn run_demo() -> i64 effects { pure } {
  let weight = 3;
  let offset = 6;
  let score = |x| x * weight + offset; // 외부 변수 2개 캡처
  return score(fact_tail(4, 1));       // 24 * 3 + 6 = 78
}`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch03-closure-tco',
      title: { ko: '실습 3: 꼬리 재귀 `sum_tail`과 클로저 `scale_add` 완성하기', en: 'Lab 3: Complete Tail-Recursive `sum_tail` & Capturing Closure' },
      runtimeScope: 'browser',
      prompt: {
        ko: '`sum_tail(100, 0)`이 1부터 100까지의 합(`5050`)을 구하도록 재귀 호출을 완성하고, 외부 변수 `bonus`를 캡처하는 클로저를 호출해 `5150`이 출력되게 만들어 보세요.',
        en: 'Finish `sum_tail(100, 0)` to return `5050`, then apply the closure capturing `bonus` so the program prints `5150`.'
      },
      filename: 'ch03_lab.sn',
      starterCode: `fn sum_tail(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  // TODO: 꼬리 위치 재귀 호출로 n - 1 과 acc + n 을 전달하세요
  return acc;
}

pub fn main() -> i64 effects { io } {
  let bonus = 100;
  let add_bonus = |v| v + bonus;
  let total = sum_tail(100, 0);
  print_i64(add_bonus(total));
  return 0;
}`,
      solutionCode: `fn sum_tail(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  return sum_tail(n - 1, acc + n);
}

pub fn main() -> i64 effects { io } {
  let bonus = 100;
  let add_bonus = |v| v + bonus;
  let total = sum_tail(100, 0);
  print_i64(add_bonus(total));
  return 0;
}`,
      expectedOutputContains: ['5150'],
      expectedExitCode: 0,
      hint: {
        ko: '`return acc;` 대신 `return sum_tail(n - 1, acc + n);`를 작성하면 100+99+...+1 = 5050이 누적됩니다.',
        en: 'Replace `return acc;` with `return sum_tail(n - 1, acc + n);`.'
      }
    },
    quiz: [
      {
        id: 'q-ch03-1',
        question: {
          ko: 'Synapse 함수 파라미터 상한(초과 시 `E96`)과 클로저 외부 캡처 상한은 각각 몇 개인가요?',
          en: 'What are the maximum function parameter count (`E96`) and lexical closure capture count?'
        },
        options: [
          { ko: '파라미터 최대 8개, 클로저 캡처 최대 2개', en: 'Max 8 parameters, 2 captures' },
          { ko: '파라미터 최대 16개, 클로저 캡처 최대 4개', en: 'Max 16 parameters, 4 captures' },
          { ko: '파라미터 무제한, 클로저 캡처 무제한', en: 'Unlimited for both' }
        ],
        correctIndex: 1,
        explanation: {
          ko: 'Win64 · SysV AMD64 · ARM64 · `.snb` VM 모두 최대 16-파라미터 통일 ABI(`E96`)와 최대 4-캡처 클로저를 지원합니다.',
          en: 'All targets share the 16-parameter ABI (`E96`) and up to 4 captured outer locals per closure.'
        }
      }
    ],
    relatedDocSlugs: ['syntax-types', 'effects-contracts']
  },
  {
    number: 4,
    slug: '04-structs-enums-match',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    runtimeScope: 'browser',
    title: {
      ko: '4장. 구조체, 메서드, 열거형, 망라적 `match`와 오류 처리',
      en: 'Ch 4. Structs, Methods, Enums, Exhaustive `match` & Error Handling'
    },
    summary: {
      ko: '명목 타입 `struct`/`impl`로 도메인 모델을 설계하고, 페이로드 `enum`과 컴파일 타임 망라성 검사(`E83`)가 적용되는 `match`, 그리고 복구 가능 오류 vs `panic`/`assert` 구분 기준을 익힙니다.',
      en: 'Model data with nominal `struct`/`impl`, tagged payload `enum`, exhaustive `match` (`E83`), and choose cleanly between recoverable errors and `panic`/`assert`.'
    },
    objectives: [
      { ko: '`struct` 필드 배치(8B 슬롯)와 `impl` 연관 함수·인스턴스 메서드 작성하기', en: 'Define `struct` types with `impl` constructors and methods' },
      { ko: '페이로드 `enum`과 망라적 `match`(`E83`)로 분기 누락 원천 차단하기', en: 'Use tagged `enum` + exhaustive `match` (`E83`)' },
      { ko: '정수 상태 코드 · `enum`/`std.option`/`std.result` · `panic`/`assert` 선택 기준 이해하기', en: 'Choose between error codes, `Option`/`Result`, and `panic`/`assert`' }
    ],
    keywords: ['struct', 'impl', 'enum', 'match', 'E83', 'option', 'result', 'panic', 'assert'],
    sections: [
      {
        id: 'structs-and-impl',
        title: { ko: '`struct`와 `impl` 블록 — 명목 타입과 제로-할당 SROA', en: '`struct` & `impl` Blocks — Nominal Typing & SROA' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`struct`는 필드당 8바이트 슬롯으로 배치되며 이름이 다르면 필드가 같아도 서로 다른 타입(`E49` 명목 검사)으로 취급됩니다. `--release` SSA-O3에서는 함수 밖으로 탈출하지 않는 소형 구조체를 컴파일러가 스칼라 레지스터로 자동 분해(SROA)해 힙 할당을 0회로 줄입니다.',
              en: 'Structs store 8-byte fields with nominal type checking (`E49`). Under `--release` SSA-O3, non-escaping small structs undergo scalar replacement (SROA) with zero heap allocations.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'struct_method.sn',
            code: `struct Box2D {
  w: i64,
  h: i64,
}

impl Box2D {
  pub fn area(self: Box2D) -> i64 effects { pure } {
    return self.w * self.h;
  }
}`
          }
        ]
      },
      {
        id: 'enum-match-and-errors',
        title: { ko: '페이로드 `enum`, 망라적 `match`(`E83`) & 오류 처리 전략', en: 'Payload `enum`, Exhaustive `match` (`E83`) & Error Strategy' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '예외(`try/catch`)를 던져 제어 흐름을 숨기는 대신 Synapse는 **값으로서의 오류**를 지향합니다. 상태 분기는 페이로드 `enum`으로 표현하고 `match`에서 모든 배리언트를 처리하지 않으면 컴파일러가 `E83`으로 즉시 잡아줍니다. 반면 "절대 일어나선 안 되는 내부 불변식 위반"에만 `assert(cond)`나 `panic(msg)`를 사용합니다(네이티브 AOT는 최대 16-프레임 백트레이스 출력 후 종료 코드 `101`, VM은 `E_VM_PANIC 113`).',
              en: 'Instead of hidden exceptions, Synapse treats recoverable failures as values (`enum`, `std.option`, `std.result`, or status codes in zero-alloc hot loops). `match` enforces exhaustiveness (`E83`). Reserve `assert`/`panic` strictly for unrecoverable invariant bugs (AOT prints a 16-frame backtrace and exits `101`; VM traps with `113`).'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch04-enum-match',
      title: { ko: '실습 4: 비망라적 `match` (`E83`) 해결하고 도형 넓이 계산하기', en: 'Lab 4: Fix Non-Exhaustive `match` (`E83`) to Compute Area' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 `match` 문은 `Shape::Rect(w, h)` 분기가 빠져 있어 컴파일 오류 `E83`이 발생합니다. `Shape::Rect(w, h)` 암을 추가해 `Square(5)`(25) + `Rect(4, 6)`(24) = `49`가 출력되게 고치세요.',
        en: 'The `match` below omits `Shape::Rect(w, h)`, triggering `E83`. Add the missing arm so `Square(5)` + `Rect(4, 6)` prints `49`.'
      },
      filename: 'ch04_lab.sn',
      starterCode: `enum Shape {
  Empty,
  Square(i64),
  Rect(i64, i64),
}

fn area(s: Shape) -> i64 effects { pure } {
  let mut out = 0;
  match s {
    Shape::Empty => { out = 0; },
    Shape::Square(side) => { out = side * side; },
  }
  return out;
}

pub fn main() -> i64 effects { io } {
  let total = area(Shape::Square(5)) + area(Shape::Rect(4, 6));
  print_i64(total);
  return 0;
}`,
      solutionCode: `enum Shape {
  Empty,
  Square(i64),
  Rect(i64, i64),
}

fn area(s: Shape) -> i64 effects { pure } {
  let mut out = 0;
  match s {
    Shape::Empty => { out = 0; },
    Shape::Square(side) => { out = side * side; },
    Shape::Rect(w, h) => { out = w * h; },
  }
  return out;
}

pub fn main() -> i64 effects { io } {
  let total = area(Shape::Square(5)) + area(Shape::Rect(4, 6));
  print_i64(total);
  return 0;
}`,
      expectedOutputContains: ['49'],
      expectedExitCode: 0,
      hint: {
        ko: '`match s { ... }` 블록 안에 `Shape::Rect(w, h) => { out = w * h; },` 분기를 추가하세요.',
        en: 'Add `Shape::Rect(w, h) => { out = w * h; },` inside the `match` block.'
      }
    },
    quiz: [
      {
        id: 'q-ch04-1',
        question: {
          ko: '네이티브 AOT 바이너리에서 `assert(false)`가 실패할 때의 종료 코드와 동작은?',
          en: 'What happens when `assert(false)` fails in a native AOT executable?'
        },
        options: [
          { ko: '종료 코드 0으로 조용히 무시된다.', en: 'Silently ignored with exit code 0.' },
          { ko: '최대 16-프레임 백트레이스를 출력하고 종료 코드 `101`로 중단한다.', en: 'Prints up to 16 stack frames and exits with code `101`.' },
          { ko: '자동으로 `Option::None`을 반환한다.', en: 'Automatically returns `Option::None`.' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '네이티브 AOT는 RBP/X29 프레임 체인을 역추적해 백트레이스를 출력하고 `exit(101)`로 종료합니다 (`snc trace`로 RVA 심볼화 가능).',
          en: 'Native AOT unwinds up to 16 RBP/X29 frames and exits with code `101` (symbolizable via `snc trace`).'
        }
      }
    ],
    relatedDocSlugs: ['syntax-types', 'error-handling']
  }
];
