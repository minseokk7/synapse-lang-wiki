import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART1_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 0,
    slug: '00-grammar-cheatsheet',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    runtimeScope: 'browser',
    title: {
      ko: '0장. 문법 한눈에 보기 — 완전 구문 공식 & ✅/❌ 대조표',
      en: 'Ch 0. Grammar at a Glance — Syntax Formulas & ✅/❌ Cheat Sheet'
    },
    summary: {
      ko: '실제 자가 호스팅 파서 기준으로 Synapse Lang의 전체 파일 구조, 주석·리터럴, 문장·표현식 공식, 연산자 우선순위, 그리고 다른 언어(C/Rust/Python/JS) 습관으로 가장 많이 실수하는 15가지 ✅/❌ 대조표를 한 페이지에 총정리합니다.',
      en: 'A single-page parser-accurate reference to file anatomy, comments, literals, statement & expression formulas, operator precedence, and 15 common ❌ vs ✅ syntax pitfalls.'
    },
    objectives: [
      { ko: '`.sn` 파일의 최상위 선언 순서와 함수·구조체·열거형 구문 공식 한눈에 파악하기', en: 'Read the top-level file structure and EBNF-style syntax formulas at a glance' },
      { ko: '리터럴·주석·연산자 우선순위·비트 연산 내장 함수 규약 정확히 구분하기', en: 'Know exact literal, comment, precedence, and bitwise builtin rules' },
      { ko: '`+=` 미지원, 암묵적 반환 금지, `let own mut` 순서 등 15가지 ❌/✅ 함정 피하기', en: 'Avoid all 15 cross-language syntax pitfalls (`+=`, tail return, `let own mut`, etc.)' }
    ],
    keywords: [
      'grammar',
      'cheatsheet',
      'syntax',
      'ebnf',
      'keywords',
      'operators',
      'literals',
      'gotchas',
      '문법',
      '치트시트',
      '대조표',
      '공식'
    ],
    sections: [
      {
        id: 'file-anatomy-ebnf',
        title: { ko: '1. 파일 뼈대 & 최상위 선언 공식 (EBNF)', en: '1. File Anatomy & Top-Level Syntax Formulas' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang의 문법은 Rust·C와 닮았지만 훨씬 작고 규칙적입니다. 하나의 `.sn` 파일은 아래 9가지 최상위 선언만으로 구성되며, 모듈 임포트(`use`)는 파일 맨 위에 적는 것이 관례입니다. 문장 끝 세미콜론(`;`)과 함수의 명시적 `return`은 **생략할 수 없습니다**.',
              en: 'Synapse Lang borrows familiar braces and types from Rust and C, yet keeps a much smaller, regular grammar. Every `.sn` file is built from these top-level declarations, with `use` imports placed at the top. Semicolons (`;`) and explicit `return` statements are mandatory.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'grammar_formulas.sn (구문 공식 요약)',
            code: `// 1) 모듈 임포트 (파일 최상단)
use std.math;
use std.vec;

// 2) 전역 상수 (초기값은 단일 리터럴만 허용: 정수 / 음수 / f64 / bool)
const MAX_ITEMS: i64 = 64;
const PI_APPROX: f64 = 3.14159265;

// 3) 구조체 & 메서드 구현 (선택: #[derive(Clone, PartialEq, Default, Copy, Hash, Debug)])
pub struct Point {
  x: i64,
  y: i64,
}

impl Point {
  pub fn new(x: i64, y: i64) -> Point effects { mem } {
    return Point { x: x, y: y };
  }
  pub fn norm1(self: Point) -> i64 effects { pure } {
    return abs(self.x) + abs(self.y);
  }
}

// 4) 열거형 (단위 배리언트 + 페이로드 배리언트 혼합 가능)
pub enum Action {
  Quit,
  Step(i64, i64),
}

// 5) 트레이트 선언 & 구현
trait Resettable {
  fn reset_val(self) -> i64 effects { pure };
}

// 6) 함수 전체 공식:
//    [pub] fn 이름(매개변수: 타입, ...) -> 반환타입
//      [requires { 사전조건 }]
//      [ensures  { 사후조건(result) }]
//      [effects  { pure | io | fs_read | fs_write | shell | ffi | mem | gc }]
//    { 본문; return 값; }
pub fn clamp_add(a: i64, b: i64) -> i64
  requires { a >= 0 && b >= 0 }
  ensures  { result >= 0 }
  effects  { pure }
{
  return a + b;
}`
          },
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: '외워 두면 편한 핵심 예약어 목록', en: 'Core Reserved Keywords' },
            body: {
              ko: '선언: `use`, `const`, `struct`, `enum`, `trait`, `impl`, `for`, `pub`, `fn`, `extern`, `from`, `macro_rules!`, `unsafe` · 바인딩/소유권: `let`, `mut`, `own`, `owned`, `move`, `defer`, `region` · 제어: `if`, `else`, `while`, `for`, `in`, `match`, `break`, `continue`, `return`, `async`, `await` · 검증/이펙트: `requires`, `ensures`, `invariant`, `effects`, `result` · 리터럴/타입: `true`, `false`, `i64`, `i32`, `u8`, `f64`, `f32`, `bool`, `str`, `dyn`, `Tainted`, `Secret`, `Trusted`.',
              en: 'Declarations: `use`, `const`, `struct`, `enum`, `trait`, `impl`, `pub`, `fn`, `extern`, `from`, `macro_rules!`, `unsafe` · Bindings/Ownership: `let`, `mut`, `own`, `owned`, `move`, `defer`, `region` · Control: `if`, `else`, `while`, `for`, `in`, `match`, `break`, `continue`, `return`, `async`, `await` · Contracts/Effects: `requires`, `ensures`, `invariant`, `effects`, `result` · Values/Types: `true`, `false`, `i64`, `i32`, `u8`, `f64`, `f32`, `bool`, `str`, `dyn`, `Tainted`, `Secret`, `Trusted`.'
            }
          }
        ]
      },
      {
        id: 'comments-and-literals',
        title: { ko: '2. 주석 & 리터럴 정확한 표기 규칙', en: '2. Exact Comment & Literal Rules' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '구분', en: 'Kind' } },
              { label: { ko: '허용 문법', en: 'Valid Syntax' } },
              { label: { ko: '파서 세부 규약 (주의사항)', en: 'Parser Notes & Limits' } }
            ],
            rows: [
              ['주석 (Comments)', '`// 한 줄 주석` · `/* 블록 주석 */`', { ko: '`/* ... */` 블록 주석은 **중첩되지 않습니다**(첫 번째 `*/`에서 즉시 종료).', en: '`/* ... */` block comments are **non-nested** (closed by the first `*/`).' }],
              ['정수 (`i64`)', '`42`, `-7`, `0xFF`, `0X1A`', { ko: '10진수와 `0x`/`0X` 16진수만 지원합니다. **`1_000` 밑줄과 `0b1010` 2진수 리터럴은 미지원**입니다.', en: 'Decimal and `0x`/`0X` hex only. **No `_` digit separators (`1_000`) and no `0b` binary literals.**' }],
              ['문자 (`\'c\'`)', '`\'A\'`, `\'\\n\'`, `\'\\t\'`, `\'\\r\'`, `\'\\0\'`, `\'\\\\\'`', { ko: 'ASCII 바이트 코드 `i64` 값(`\'A\'` = `65`)으로 평가됩니다.', en: 'Evaluates to an `i64` ASCII code point (`\'A\'` = `65`).' }],
              ['실수 (`f64`)', '`3.14`, `-0.001`, `0.5`', { ko: '소수점 뒤 최대 15자리까지 파싱합니다. **`1.0e-3` 지수 표기법은 미지원**이므로 `0.001`처럼 소수로 적으세요.', en: 'Up to 15 fractional digits. **No scientific notation (`1.0e-3`)** — write `0.001`.' }],
              ['문자열 (`str`)', '`"hello\\n"`, `"tab\\there"`', { ko: '읽기 전용 NUL-종료 UTF-8 포인터입니다. `s1 + s2` 연결은 되지만 **`"{x}"` 문자열 보간은 미지원**입니다.', en: 'Read-only NUL-terminated UTF-8 pointer. Supports `s1 + s2`, **no `"{x}"` string interpolation**.' }],
              ['불리언 (`bool`)', '`true`, `false`', { ko: '내부 표현은 `1` / `0`. `if`·`while` 조건에서 0은 거짓, 0이 아니면 참입니다.', en: 'Stored as `1` / `0`. Conditions treat `0` as false and non-zero as true.' }],
              ['배열 리터럴', '`[10, 20, 30]`', { ko: '최대 **64개 요소**까지 허용하며 `n * 8`바이트 힙 슬롯을 할당합니다(`effects { mem }` 필요).', en: 'Up to **64 elements**, allocating `n * 8` bytes (`effects { mem }`).' }]
            ]
          }
        ]
      },
      {
        id: 'statements-and-precedence',
        title: { ko: '3. 문장(Statement) 10종 공식 & 연산자 우선순위', en: '3. All 10 Statement Forms & Operator Precedence' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '문장 종류', en: 'Statement' } },
              { label: { ko: '정확한 구문 공식', en: 'Exact Formula' } },
              { label: { ko: '핵심 규칙', en: 'Key Rule' } }
            ],
            rows: [
              ['변수 선언', '`let [own] [mut] x [: T] = expr;`', { ko: '초기값 `= expr;`과 `;` 필수. `own`과 `mut`을 같이 쓸 때는 반드시 **`let own mut x`** 순서!', en: 'Initializer `= expr;` and `;` required. Always write **`let own mut x`**, never `let mut own`.' }],
              ['재대입 (4종)', '`x = v;` · `s.f = v;` · `a[i] = v;` · `*p = v;`', { ko: '단순 대입 `=`만 존재합니다. **`+=`, `-=`, `++` 없음** → `x = x + 1;`로 작성.', en: 'Simple `=` only. **No `+=`, `-=`, or `++`** — write `x = x + 1;`.' }],
              ['조건문', '`if cond { ... } else if cond2 { ... } else { ... }`', { ko: '조건식 괄호 `(...)`는 선택 사항, 본문 중괄호 `{ ... }`는 필수.', en: 'Parens around `cond` are optional; `{ ... }` braces are mandatory.' }],
              ['`while` 루프', '`while cond [invariant { ... }] { ... }`', { ko: '루프 제어는 `break;`와 `continue;`. `invariant`는 SMT 증명용 선택 절.', en: 'Supports `break;` / `continue;` and optional SMT `invariant { ... }`.' }],
              ['`for` 범위 루프', '`for i in a..b { ... }` · `for i in a..=b { ... }`', { ko: '`a..b`는 `b` 미포함, `a..=b`는 `b` 포함. 정수 범위 전용(로컬 `snc` AOT/`--vm` 지원; 브라우저 경량 WASM 실습은 `while` 사용).', en: '`a..b` exclusive, `a..=b` inclusive. Integer ranges only (local `snc` AOT/`--vm`; browser WASM sandbox uses `while`).' }],
              ['`match` 분기', '`match x { pat => body, ... }`', { ko: '정수 리터럴(`-1 =>`), Enum 페이로드(`E::V(a, b) =>`), 와일드카드(`_ =>`) 지원. Enum은 망라성(`E83`) 검사.', en: 'Supports integer literals (including `-1 =>`), Enum destructuring, and `_ =>`. Enums enforce exhaustiveness (`E83`).' }],
              ['반환 (`return`)', '`return expr;` · `return;`', { ko: '모든 함수 경로는 명시적 `return`으로 끝나야 합니다. 값 없는 `return;`은 `0`을 반환합니다.', en: 'Explicit `return` is required on every path; bare `return;` returns `0`.' }],
              ['소유권·정리', '`defer { ... }` · `region r(cap) { r.alloc(n) }`', { ko: '`defer`는 함수 종료 시 LIFO 역순 실행. `region`에서 `(cap)` 생략 시 기본 `65536`B.', en: '`defer` runs LIFO on exit; `region r { ... }` defaults to `65536` bytes if `(cap)` is omitted.' }],
              ['람다/클로저', '`|| expr` · `|a, b| expr` · `|x| { ... return ...; }`', { ko: '외부 변수 최대 4개 자동 값 캡처. 블록 본문 `{ ... }` 안에도 명시적 `return` 필요.', en: 'Captures up to 4 outer locals by value; block bodies need explicit `return`.' }],
              ['포인터·차용', '`&x` · `&mut x` · `&mut s.f` · `*p` · `move(x)` / `move x`', { ko: '차용(`&`/`&mut`)과 역참조 대입(`*p = v;`) 지원. `move` 후 원본 사용은 `E48` 차단.', en: 'Supports borrows, `*p = v;` deref writes, and static use-after-move (`E48`).' }]
            ]
          },
          {
            kind: 'table',
            caption: { ko: '연산자 우선순위 (1이 가장 높음) & 비트 내장 함수', en: 'Operator Precedence (1 = Highest) & Bitwise Builtins' },
            columns: [
              { label: { ko: '순위', en: 'Level' }, align: 'center' },
              { label: { ko: '연산자', en: 'Operators' } },
              { label: { ko: '주의점', en: 'Notes' } }
            ],
            rows: [
              ['1', '`f(...)`, `a[i]`, `s.f`, `s.m(...)`, `T::v`', { ko: '후위 호출·인덱싱·필드·메서드·네임스페이스', en: 'Postfix calls, indexing, fields, methods, paths' }],
              ['2', '`-x`, `!x`, `&x`, `&mut x`, `*p`, `move x`', { ko: '단항 연산 (`!0 == 1`, `!5 == 0`)', en: 'Unary operators (`!0 == 1`, `!5 == 0`)' }],
              ['3', '`*`, `/`, `%`', { ko: '정수 `/`는 0으로 나누기 보호, `f64`는 `*`/`/` 지원', en: 'Safe integer `/`, `%`; `f64` supports `*`, `/`' }],
              ['4', '`+`, `-`', { ko: '`str + str`은 문자열 연결', en: '`str + str` concatenates strings' }],
              ['5', '`==`, `!=`, `<`, `<=`, `>`, `>=`', { ko: '`f64`는 NaN-안전 IEEE-754 비교', en: 'IEEE-754 NaN-safe comparisons for `f64`' }],
              ['6', '`&&`', { ko: '단락 평가 논리 AND', en: 'Short-circuit logical AND' }],
              ['7', '`||`', { ko: '단락 평가 논리 OR', en: 'Short-circuit logical OR' }],
              ['비트 연산', '`bit_and`, `bit_or`, `bit_xor`, `shl`, `shr`, `sar`', { ko: '중위 `&`, `|`, `^`, `<<`, `>>` 없음 — 모두 함수 호출로 명시!', en: 'No infix `&`, `|`, `^`, `<<`, `>>` — always call builtins!' }]
            ]
          }
        ]
      },
      {
        id: 'wrong-vs-right-15',
        title: { ko: '4. 타 언어 습관 ❌ vs Synapse 정답 ✅ 15가지 대조표', en: '4. 15 Common Cross-Language Habits (❌) vs Synapse Syntax (✅)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'C, Rust, Python, TypeScript에 익숙할수록 처음 10분 동안 아래 15곳에서 컴파일 오류를 마주칩니다. 이 표만 한 번 훑고 지나가면 대부분의 문법 막힘이 즉시 사라집니다.',
              en: 'Most first-hour compile errors come from habits carried over from C, Rust, Python, or TypeScript. Skim these 15 pairs once to write clean Synapse code right away.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '#', en: '#' }, align: 'center' },
              { label: { ko: '❌ 잘못된 작성 (타 언어 습관)', en: '❌ Wrong (Other-Language Habit)' } },
              { label: { ko: '✅ Synapse 올바른 작성', en: '✅ Correct Synapse Syntax' } },
              { label: { ko: '이유 / 진단 코드', en: 'Reason / Code' } }
            ],
            rows: [
              ['1', '`x += 1;` / `i++;`', '`x = x + 1;` / `i = i + 1;`', { ko: '복합 대입·증감 연산자 없음', en: 'No compound assign or `++`' }],
              ['2', '`a & 0xFF` / `x >> 4`', '`bit_and(a, 0xFF)` / `sar(x, 4)` 또는 `shr(x, 4)`', { ko: '비트 연산은 내장 함수로 부호·논리 시프트 구분', en: 'Explicit bitwise builtins prevent signed/unsigned bugs' }],
              ['3', '`let n = 1_000_000;` / `0b1010`', '`let n = 1000000;` / `0x0A`', { ko: '밑줄 구분자·`0b` 미지원 (10진·`0x` 16진만)', en: 'No `_` separators or `0b` literals' }],
              ['4', '`let eps = 1.0e-3;`', '`let eps = 0.001;`', { ko: '과학적 지수 표기 미지원 (소수 15자리까지)', en: 'No scientific notation; use decimal float' }],
              ['5', '`fn add(a: i64, b: i64) -> i64 { a + b }`', '`fn add(a: i64, b: i64) -> i64 { return a + b; }`', { ko: '암묵적 꼬리 표현식 반환 없음 (`return ...;` 필수)', en: 'No implicit tail return — explicit `return` required' }],
              ['6', '`let x: i64; x = 10;`', '`let mut x: i64 = 0; x = 10;`', { ko: '선언 시 초기화 `= expr;` 및 `mut` 필수 (`E45`)', en: 'Mandatory initializer and `mut` (`E45`)' }],
              ['7', '`let mut own p = mem_alloc(16);`', '`let own mut p = mem_alloc(16);`', { ko: '`own` 키워드가 반드시 `mut`보다 앞에 와야 함', en: '`own` must precede `mut`' }],
              ['8', '`println("val = {x}");`', '`print_str("val = "); print_i64(x);`', { ko: '문자열 템플릿 보간 미지원 (`str_from_i64` 활용 가능)', en: 'No string interpolation; print parts or use `str_from_i64`' }],
              ['9', '`for item in vec { ... }`', '`for i in 0..vec_len(vec) { let item = vec_get(vec, i); ... }`', { ko: '`for`는 정수 범위(`a..b`, `a..=b`) 전용', en: '`for` loops over integer ranges only' }],
              ['10', '`let y = 10 + 2.5;`', '`let y = f64_from_i64(10) + 2.5;`', { ko: '`i64`↔`f64` 암묵적 형변환 금지 (`E49`)', en: 'Zero implicit numeric coercion (`E49`)' }],
              ['11', '`fn log(v: i64) -> i64 { print_i64(v); return 0; }`', '`fn log(v: i64) -> i64 effects { io } { print_i64(v); return 0; }`', { ko: '이펙트 생략 시 `pure`로 간주 (`E47` 차단)', en: 'Omitted `effects` defaults to `pure` (`E47`)' }],
              ['12', '`const DOUBLE: i64 = 10 * 2;`', '`const DOUBLE: i64 = 20;`', { ko: '`const` 초기값은 단일 리터럴만 허용', en: '`const` initializer accepts a single literal only' }],
              ['13', '`mem_set_i64(buf, 8, 99);` (16B 버퍼 2번째 값)', '`mem_set_i64(buf, 1, 99);`', { ko: '`mem_get_i64`는 바이트가 아니라 **8바이트 슬롯 인덱스**', en: '`mem_get_i64` takes an 8-byte slot index, not byte offset' }],
              ['14', '`match e { E::A => { ... }, }` (배리언트 누락)', '모든 배리언트 나열 또는 `_ => { ... },` 추가', { ko: 'Enum `match`는 컴파일 타임 망라성 검사 (`E83`)', en: 'Exhaustive enum `match` check (`E83`)' }],
              ['15', '`let own q = move(p); print_i64(p);`', '`let own q = move(p); print_i64(mem_get_i64(q, 0));`', { ko: '`move` 이후 원본 `p` 재사용 즉시 차단 (`E48`)', en: 'Use-After-Move statically rejected (`E48`)' }]
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch00-grammar-fix',
      title: { ko: '실습 0: 타 언어 습관 3가지를 Synapse 문법으로 교정하기', en: 'Lab 0: Fix 3 Cross-Language Syntax Mistakes' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드에는 타 언어 습관 3가지가 들어 있습니다: ① 미지원 복합 대입 `sum += i;` (`E20`), ② 불변 변수 `sum`에 재대입 (`E45`), ③ `effects { pure }` 안에서 `print_i64` 호출 (`E47`). 세 곳을 고쳐 `1+2+3+4+5`에 `bit_and(..., 0xFF)`를 적용한 `15`가 출력되도록 만들어 보세요.',
        en: 'Fix 3 cross-language mistakes below: (1) unsupported `sum += i;` (`E20`), (2) missing `mut` on `sum` (`E45`), and (3) missing `io` in `effects` (`E47`) so the masked sum prints `15`.'
      },
      filename: 'ch00_lab.sn',
      starterCode: `pub fn main() -> i64 effects { pure } {
  let sum = 0;
  let mut i = 1;
  while i <= 5 {
    // 타 언어 습관: += 연산자는 없고, sum 은 let mut 이어야 합니다!
    sum += i;
    i = i + 1;
  }
  let masked = bit_and(sum, 0xFF);
  print_i64(masked);
  return 0;
}`,
      solutionCode: `pub fn main() -> i64 effects { io } {
  let mut sum = 0;
  let mut i = 1;
  while i <= 5 {
    sum = sum + i;
    i = i + 1;
  }
  let masked = bit_and(sum, 0xFF);
  print_i64(masked);
  return 0;
}`,
      expectedOutputContains: ['15'],
      expectedExitCode: 0,
      hint: {
        ko: '① `effects { pure }` → `effects { io }`, ② `let sum = 0;` → `let mut sum = 0;`, ③ `sum += i;` → `sum = sum + i;` 세 곳을 수정하세요.',
        en: 'Change `effects { pure }` to `effects { io }`, `let sum = 0;` to `let mut sum = 0;`, and `sum += i;` to `sum = sum + i;`.'
      }
    },
    quiz: [
      {
        id: 'q-ch00-1',
        question: {
          ko: 'Synapse Lang에서 `own`과 `mut`을 동시에 붙여 가변 소유 바인딩을 선언하는 올바른 순서는?',
          en: 'What is the correct keyword order for a mutable owned binding in Synapse Lang?'
        },
        options: [
          { ko: '`let mut own buf = mem_alloc(32);`', en: '`let mut own buf = mem_alloc(32);`' },
          { ko: '`let own mut buf = mem_alloc(32);`', en: '`let own mut buf = mem_alloc(32);`' },
          { ko: '`mut let own buf = mem_alloc(32);`', en: '`mut let own buf = mem_alloc(32);`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '파서는 `let` 직후 `own`(또는 `owned`)을 먼저 확인하고 그다음 `mut`을 읽습니다. 따라서 `let own mut buf = ...;`가 올바른 문법입니다.',
          en: 'The parser checks `own`/`owned` before `mut`, so `let own mut buf = ...;` is required.'
        }
      },
      {
        id: 'q-ch00-2',
        question: {
          ko: '다음 중 Synapse Lang 파서가 정상적으로 컴파일하는 올바른 코드는?',
          en: 'Which of the following lines is valid Synapse Lang syntax?'
        },
        options: [
          { ko: '`let x = 1_000; x += 5;`', en: '`let x = 1_000; x += 5;`' },
          { ko: '`let eps = 1.0e-3;`', en: '`let eps = 1.0e-3;`' },
          { ko: '`let mut x = 1000; x = bit_or(x, 0x0F);`', en: '`let mut x = 1000; x = bit_or(x, 0x0F);`' }
        ],
        correctIndex: 2,
        explanation: {
          ko: '숫자 밑줄(`1_000`), `+=`, 과학적 지수 표기(`1.0e-3`)는 미지원입니다. `let mut`, `=`, `bit_or`, `0x0F`가 정확한 파서 문법입니다.',
          en: 'Digit underscores, `+=`, and scientific float notation are unsupported; `let mut`, `=`, `bit_or`, and `0x0F` are valid.'
        }
      },
      {
        id: 'q-ch00-3',
        question: {
          ko: '모듈 최상위 `const` 선언과 함수 `return`에 대한 설명으로 옳은 것은?',
          en: 'Which statement accurately describes `const` and `return` in Synapse Lang?'
        },
        options: [
          { ko: '`const` 초기값은 단일 리터럴만 허용되며, 함수는 반드시 명시적 `return`으로 끝나야 한다.', en: '`const` accepts a single literal initializer, and functions require an explicit `return`.' },
          { ko: '함수의 마지막 줄에서 세미콜론을 빼면 Rust처럼 자동 반환된다.', en: 'Omitting the semicolon on the last expression returns it implicitly like Rust.' },
          { ko: '`const`에는 임의의 함수 호출 결과를 넣을 수 있다.', en: '`const` can evaluate arbitrary function calls.' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`const`는 정수·음수·`f64`·`bool` 단일 리터럴을 받으며, 함수 본문은 암묵적 꼬리 반환 없이 명시적 `return expr;` (또는 `return;` = `0`)을 작성해야 합니다.',
          en: '`const` expects a single literal, and functions require explicit `return expr;` (or bare `return;` which returns `0`).'
        }
      }
    ],
    relatedDocSlugs: ['syntax-types', 'error-codes', 'migration-guides']
  },
  {
    number: 1,
    slug: '01-hello-and-dual-engine',
    partId: 'part1',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    runtimeScope: 'browser',
    title: {
      ko: '1장. 첫 프로그램, 파일 구조와 AOT · VM 이중 실행 엔진',
      en: 'Ch 1. Your First Program, File Structure & Dual AOT + VM Engine'
    },
    summary: {
      ko: '외부 링커나 런타임 없이 단일 `snc` 바이너리 하나로 첫 `.sn` 프로그램을 작성하고, 파일 해부학(`use`/`pub fn`/`return;`/`//`/`/* */`), 콘솔 출력 규약, 그리고 AOT 네이티브 빌드와 프로덕션 VM(`--vm`)·`eval`·`repl` 실행 흐름을 완전히 익힙니다.',
      en: 'Write your first `.sn` program using the zero-dependency `snc` binary, master file anatomy (`use`, `pub fn`, `return;`, comments), stdout builtins, and the dual AOT + VM (`--vm`/`eval`/`repl`) workflow.'
    },
    objectives: [
      { ko: '`pub fn main()` 진입점, `i64`/`i32` 종료 코드, 빈 `return;` 규약 이해하기', en: 'Understand `pub fn main()`, `i64`/`i32` exit codes, and bare `return;`' },
      { ko: '콘솔 출력(`print_i64`·`sys_write_buf`·브라우저 `println`)에 `effects { io }`가 필요한 이유 익히기', en: 'Learn why stdout requires `effects { io }` and how native vs browser output differs' },
      { ko: '`snc run`, `snc run --vm`, `snc build --release`, `snc eval`, `snc repl` 상황별 선택 기준 익히기', en: 'Choose between `snc run`, `--vm`, `--release`, `eval`, and `repl`' }
    ],
    keywords: ['hello', 'main', 'io', 'aot', 'vm', 'repl', 'eval', 'comments', 'return', '입문', '첫 프로그램'],
    sections: [
      {
        id: 'why-dual-engine',
        title: { ko: '1. 왜 AOT 컴파일러와 VM 인터프리터가 하나에 들어 있나요?', en: '1. Why Unite an AOT Compiler and a Bytecode VM?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '보통 시스템 언어는 빠른 기계어를 얻는 대신 컴파일 대기 시간과 무거운 SDK(LLVM·MSVC·GCC)를 감수해야 하고, 스크립트 언어는 바로 실행되는 대신 배포 속도와 메모리 효율을 포기합니다. Synapse Lang은 **하나의 단일 바이너리 `snc`** 안에 두 엔진을 모두 통합해 개발 중에는 `--vm` / `snc repl`로 즉시 실행하고, 배포할 때는 `--release`로 수 KB~수십 KB의 네이티브 기계어 실행 파일을 뽑아냅니다.',
              en: 'Traditional systems languages demand heavyweight toolchains (LLVM, MSVC, GCC), while scripting languages trade away native performance. Synapse Lang puts both an AOT compiler and a production bytecode VM inside one `snc` binary — iterate instantly with `--vm`/`snc repl`, then ship tiny native binaries with `--release`.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: 'CLI 명령', en: 'CLI Command' } },
              { label: { ko: '실행 엔진', en: 'Engine' }, align: 'center' },
              { label: { ko: '권장 용도', en: 'Best Used For' } }
            ],
            rows: [
              ['`snc run hello.sn --vm`', 'VM', { ko: '디스크에 실행 파일을 쓰지 않고 바이트코드로 즉시 실행 (개발·테스트 루프)', en: 'Instant bytecode execution with zero native binary output' }],
              ['`snc run hello.sn --vm --sandbox --leak-fail`', 'VM Sandbox', { ko: 'UAF/OOB/이중해제/메모리 누수·이펙트 격리 실시간 검증', en: 'Live UAF/OOB/double-free/leak and effect quarantine checking' }],
              ['`snc run hello.sn --release`', 'AOT O3', { ko: 'SSA-O3 네이티브 기계어 컴파일 후 바로 실행 (최고 성능)', en: 'Compile with SSA-O3 native codegen and run immediately' }],
              ['`snc build hello.sn --release -o out/hello.exe`', 'AOT O3', { ko: '단독 배포용 실행 파일 생성 (외부 런타임/DLL 0%)', en: 'Emit standalone native binary for distribution' }],
              ['`snc eval "21 * 2"` / `snc repl`', 'VM', { ko: '파일 없이 한 줄 수식 계산 또는 대화형 탐색', en: 'One-liner evaluation or interactive REPL session' }]
            ]
          }
        ]
      },
      {
        id: 'anatomy-of-file-and-main',
        title: { ko: '2. 첫 `.sn` 파일 한 줄씩 해부하기', en: '2. Dissecting a `.sn` File Line by Line' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'hello_anatomy.sn',
            code: `/*
  블록 주석은 여러 줄 설명에 씁니다.
  주의: /* 안에 또 다른 /* 를 중첩하면 안 됩니다!
*/
const BONUS: i64 = 2; // 한 줄 주석은 // 로 시작합니다.

// 모듈 내부 헬퍼 함수: pub 이 없어도 같은 파일 안에서는 호출 가능
fn double_plus(x: i64) -> i64 effects { pure } {
  return x * 2 + BONUS;
}

// 프로그램 진입점: 반드시 pub fn main() 으로 선언
// 반환 타입은 i64 또는 i32 모두 허용 (0 = 정상 종료)
pub fn main() -> i64 effects { io } {
  let result = double_plus(20);
  print_i64(result); // 42 출력 후 개행
  return 0;          // 빈 return; 도 내부적으로 return 0; 과 동일합니다
}`
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '구문 공식: `pub fn main() -> i64 effects { ... } { ... }`', en: 'Formula: `pub fn main() -> i64 effects { ... } { ... }`' },
                text: {
                  ko: '`pub`은 외부(실행 런타임·다른 `.sn` 모듈)에서 호출 가능한 공개 심볼을 뜻합니다. 같은 파일 안에서만 쓰는 보조 함수는 `fn`만 붙여도 됩니다. `main()`의 반환값이 `0`이면 정상 종료, `1`~`255`면 오류 종료 코드로 운영체제에 전달됩니다.',
                  en: '`pub` exposes a function to the runtime or importing modules; private file helpers can omit `pub`. Returning `0` means success; non-zero values propagate as OS exit codes.'
                }
              },
              {
                lead: { ko: '`effects { io }` 선언과 기본값 `pure`', en: '`effects { io }` & Default `pure`' },
                text: {
                  ko: 'Synapse의 모든 함수는 부작용을 시그니처에 명시합니다. `effects` 절을 생략하면 자동으로 `effects { pure }`가 되며, 순수 함수 안에서 `print_i64`나 `println`을 부르면 컴파일러가 `E47 (SN-EFF-001)`로 즉시 차단합니다.',
                  en: 'Every function declares its side effects. Omitting `effects` defaults to `effects { pure }`, so calling `print_i64` or `println` without `io` is rejected statically with `E47 (SN-EFF-001)`.'
                }
              },
              {
                lead: { ko: '출력 함수 차이: 브라우저 WASM vs 로컬 네이티브', en: 'Stdout Builtins: Browser WASM vs Local Native' },
                text: {
                  ko: '`print_i64(n)`과 `print_i32(n)`은 AOT·로컬 VM·브라우저 WASM 세 환경 모두에서 동일하게 정수와 개행을 출력합니다. 문자열 출력은 브라우저 WASM에서 `print_str("hi")`·`println("hi")`를 바로 쓸 수 있고, 로컬 네이티브 AOT에서는 `let s = "hi\\n"; sys_write_buf(s, 3);`처럼 길이와 함께 기록합니다.',
                  en: '`print_i64(n)` and `print_i32(n)` work identically across AOT, local VM, and browser WASM. For strings, browser WASM provides `print_str`/`println`, while native AOT writes explicit byte slices via `sys_write_buf(ptr, len)`.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'first-program-mistakes',
        title: { ko: '3. 첫 실행에서 가장 자주 만나는 오류 Before / After', en: '3. Most Common First-Run Errors (Before & After)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '오류 코드', en: 'Error' }, align: 'center' },
              { label: { ko: '❌ 실패하는 코드', en: '❌ Broken Code' } },
              { label: { ko: '✅ 고친 코드', en: '✅ Fixed Code' } }
            ],
            rows: [
              ['`E47`', '`pub fn main() -> i64 { print_i64(7); return 0; }`', '`pub fn main() -> i64 effects { io } { print_i64(7); return 0; }`'],
              ['`E20` (구문)', '`fn add(a: i64, b: i64) -> i64 { a + b }`', '`fn add(a: i64, b: i64) -> i64 { return a + b; }`'],
              ['`E20` (세미콜론)', '`let x = 10` (끝에 `;` 누락)', '`let x = 10;`']
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'native_stdout_example.sn (로컬 snc 네이티브 문자열 출력)',
            code: `// 로컬 snc run --release 및 --vm 양쪽에서 동작하는 표준 출력 패턴
pub fn main() -> i32 effects { io } {
  let msg = "Synapse ready!\n";
  sys_write_buf(msg, 15);
  print_i64(42);
  return 0;
}`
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
    estimatedMinutes: 20,
    runtimeScope: 'browser',
    title: {
      ko: '2장. 변수·상수, 원시 타입, 비트 연산과 제어 흐름 완전 정복',
      en: 'Ch 2. Bindings, Primitive Types, Bitwise Ops & Complete Control Flow'
    },
    summary: {
      ko: '`let` / `let mut` / `const` 구문 공식과 불변성(`E45`), 6종 원시 타입과 명시적 형변환(`E49`), 연산자 우선순위와 비트 내장 함수(`sar`/`shr`/`shl`/`bit_*`), 그리고 `if` / `else if` / `while` / `for a..b` / `for a..=b` / `break` / `continue`를 예제로 완전히 익힙니다.',
      en: 'Master `let`/`let mut`/`const` (`E45`), all primitive types and explicit numeric casts (`E49`), operator precedence & bitwise builtins (`sar`/`shr`/`shl`/`bit_*`), and every branching and loop construct.'
    },
    objectives: [
      { ko: '`let [mut] x [: T] = expr;`와 `const`(단일 리터럴 전용) 공식 및 `E45` 진단 익히기', en: 'Master `let [mut]` and single-literal `const` syntax plus `E45`' },
      { ko: '`i64` ↔ `f64` ↔ `f32` 명시적 변환 규칙과 `E49` 해결법 익히기', en: 'Convert explicitly across `i64`, `f64`, and `f32` (`E49`)' },
      { ko: '비트 연산 내장 함수(`bit_and`/`or`/`xor`, `shl`/`shr`/`sar`)와 `for a..b` / `a..=b` 활용하기', en: 'Use bitwise builtins and both exclusive (`..`) and inclusive (`..=`) `for` loops' }
    ],
    keywords: ['let', 'mut', 'const', 'i64', 'f64', 'f32', 'bool', 'while', 'for', 'range', 'if', 'bit_and', 'sar', 'E45', 'E49'],
    sections: [
      {
        id: 'immutability-by-default',
        title: { ko: '1. 변수 선언 공식: `let` · `let mut` · `const`', en: '1. Binding Formulas: `let`, `let mut` & `const`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '버그의 상당수는 "바뀌지 않을 줄 알았던 값이 루프 어딘가에서 덮어써지는 순간" 발생합니다. Synapse는 모든 지역 변수와 함수 인자를 기본적으로 **불변(`let`)**으로 잠그며, 선언할 때 반드시 초기값(`= expr;`)을 주어야 합니다. 값을 바꿀 변수에만 `let mut`을 붙입니다.',
              en: 'Synapse locks every local binding and parameter as immutable (`let`) by default and requires an initializer (`= expr;`). Add `mut` explicitly wherever mutation is intended.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'bindings_and_const.sn',
            code: `// 구문 공식:
//   const 이름: 타입 = 단일리터럴;       (정수, 음수, f64, true/false 만 허용)
//   let 이름 [: 타입] = 표현식;          (불변 — 재대입 시 E45)
//   let mut 이름 [: 타입] = 표현식;      (가변 — 재대입 가능)

const TAX_PERCENT: i64 = 10;
const BASE_FEE: f64 = 2.5;
const ENABLE_AUDIT: bool = true;

pub fn calc_total(base: i64) -> i64 effects { pure } {
  let tax: i64 = (base * TAX_PERCENT) / 100; // 타입 표기 생략해도 자동 추론
  let mut total = base;                      // 가변 바인딩
  total = total + tax;                       // += 는 없으므로 total = total + tax;
  if ENABLE_AUDIT {
    total = total + f64_to_i64(BASE_FEE);    // f64 -> i64 명시 변환 (2)
  }
  return total;
}`
          },
          {
            kind: 'callout',
            tone: 'warning',
            title: { ko: '자주 틀리는 2가지: `const` 수식 금지 & `let` 초기화 누락', en: 'Two Common Mistakes: Expressions in `const` & Uninitialized `let`' },
            body: {
              ko: '① `const LIMIT: i64 = 10 * 2;`처럼 `const`에 연산식을 쓰면 파서가 리터럴만 읽고 실패합니다 → `const LIMIT: i64 = 20;`으로 단일 리터럴을 적으세요. ② `let x: i64; x = 5;`처럼 선언과 초기화를 분리할 수 없습니다 → `let mut x: i64 = 0; x = 5;`로 작성하세요.',
              en: '1) `const` accepts only a single literal (`const LIMIT: i64 = 20;`, not `10 * 2`). 2) `let` always requires `= expr;` at declaration time.'
            }
          }
        ]
      },
      {
        id: 'primitive-types-and-casts',
        title: { ko: '2. 원시 타입 6종, 이스케이프 & 암묵적 형변환 금지 (`E49`)', en: '2. Primitive Types, Escapes & Zero Implicit Coercion (`E49`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '타입', en: 'Type' } },
              { label: { ko: '크기', en: 'Size' }, align: 'center' },
              { label: { ko: '리터럴 & 변환 함수', en: 'Literals & Explicit Casts' } }
            ],
            rows: [
              ['`i64`', '8B', { ko: '기본 부호 정수 (`42`, `-7`, `0xFF`, 문자 `\'A\'` = `65`, `\'\\n\'` = `10`). 포인터·핸들도 64비트 정수.', en: 'Default signed integer (`42`, `-7`, `0xFF`, char `\'A\'` = `65`). Pointers/handles are 64-bit words.' }],
              ['`i32` / `u8`', '4B / 1B', { ko: '`main()` 종료 코드·C FFI 32비트 정수 / 원시 바이트(`mem_get_u8`).', en: 'Exit codes & C FFI 32-bit int / raw buffer byte (`mem_get_u8`).' }],
              ['`f64` / `f32`', '8B / 4B', { ko: '`3.14`, `-0.001` (소수 15자리까지, 지수표기 없음). `i64`와 섞으면 `E49` → `f64_from_i64` / `f64_to_i64` / `f32_from_f64` / `f32_to_f64`.', en: '`3.14`, `-0.001` (no `1e-3`). Mixing with `i64` fails (`E49`) — use `f64_from_i64` / `f64_to_i64` / `f32_from_f64` / `f32_to_f64`.' }],
              ['`bool`', '8B', { ko: '`true` (`1`), `false` (`0`). `!x` 논리 부정, `&&`·`||` 단락 평가.', en: '`true` (`1`), `false` (`0`). Unary `!x`, short-circuit `&&`/`||`.' }],
              ['`str`', '8B ptr', { ko: 'NUL-종료 읽기 전용 UTF-8 포인터. 이스케이프 `\\n`, `\\r`, `\\t`, `\\\\`, `\\"`, `\\\'`, `\\0`. `s1 + s2` 연결 지원.', en: 'Read-only NUL-terminated UTF-8 pointer with standard escapes and `s1 + s2` concatenation.' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'explicit_casts.sn',
            code: `pub fn celsius_to_fahrenheit_int(c: i64) -> i64 effects { pure } {
  // ❌ let f = c * 1.8 + 32.0;        // E49: i64 와 f64 혼용 금지!
  // ✅ 명시적 변환 후 부동소수점 계산
  let cf: f64 = f64_from_i64(c);
  let ff: f64 = cf * 1.8 + 32.0;
  return f64_to_i64(ff);              // 0도 -> 32, 100도 -> 212
}`
          }
        ]
      },
      {
        id: 'bitwise-and-math-builtins',
        title: { ko: '3. 비트 연산과 무분기 수학 내장 함수', en: '3. Bitwise & Branchless Math Builtins' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'C/Rust에서 `>>`가 부호 있는 산술 시프트인지 0-채움 논리 시프트인지 헷갈려 생기는 오디오·암호화 버그를 원천 차단하기 위해, Synapse는 모든 비트 연산을 명시적 함수 호출로 제공합니다. `abs`, `min`, `max`, `clamp`는 분기 없는 하드웨어 `cmov` 명령으로 내려갑니다.',
              en: 'To eliminate signed vs unsigned shift bugs in DSP and crypto code, Synapse exposes every bitwise op as an explicit builtin (`bit_and`, `bit_or`, `bit_xor`, `shl`, `shr`, `sar`). `abs`, `min`, `max`, and `clamp` lower to branchless `cmov` instructions.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'bitwise_q16.sn',
            code: `pub fn pack_and_scale(hi: i64, lo: i64, q16_sample: i64) -> i64 effects { pure } {
  // 상위 8비트 + 하위 8비트 패킹 (중위 <<, | 대신 shl, bit_or 사용)
  let packed = bit_or(shl(bit_and(hi, 0xFF), 8), bit_and(lo, 0xFF));

  // 음수 Q16.16 고정소수점 스케일 다운: 부호 비트를 유지하는 sar() 필수!
  let scaled = sar(q16_sample, 16);

  // 분기 없는 범위 고정 (0..=1000)
  return clamp(packed + scaled, 0, 1000);
}`
          }
        ]
      },
      {
        id: 'control-flow',
        title: { ko: '4. 조건 분기(`if`/`else if`) & 반복문(`while`, `for a..b`, `for a..=b`)', en: '4. Branching (`if`/`else if`) & Loops (`while`, `for a..b`, `for a..=b`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`if`와 `while`의 조건식 괄호는 생략할 수 있지만 본문 중괄호 `{ ... }`는 한 줄이더라도 필수입니다. `for v in start..end`는 `start <= v < end`(배타 범위), `for v in start..=end`는 `start <= v <= end`(포괄 범위)로 1씩 증가하며 루프 변수 `v`는 자동으로 불변 바인딩됩니다.',
              en: 'Parentheses around `if`/`while` conditions are optional, while `{ ... }` braces are always required. `for v in start..end` excludes `end`, whereas `for v in start..=end` includes `end`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'control_flow_complete.sn',
            code: `pub fn classify_and_sum(limit: i64) -> i64 effects { pure } {
  let mut acc = 0;

  // 1) 포괄 범위 for 루프: 1, 2, ..., limit 까지 실행
  for i in 1..=limit {
    if i % 2 == 0 {
      continue;        // 짝수는 건너뜀
    }
    if acc > 500 {
      break;           // 상한 초과 시 즉시 탈출
    }
    acc = acc + i;
  }

  // 2) while 루프: 조건이 참인 동안 반복
  let mut k = 0;
  while k < 3 {
    acc = acc + k;
    k = k + 1;
  }

  // 3) if / else if / else 다중 분기
  if acc == 0 {
    return -1;
  } else if acc < 100 {
    return acc;
  } else {
    return 100;
  }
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
      },
      {
        id: 'q-ch02-3',
        question: {
          ko: '`for i in 0..5`와 `for i in 0..=5`가 각각 반복하는 마지막 `i` 값은?',
          en: 'What is the final value of `i` in `for i in 0..5` vs `for i in 0..=5`?'
        },
        options: [
          { ko: '둘 다 `5`', en: 'Both end at `5`' },
          { ko: '`0..5`는 `4`, `0..=5`는 `5`', en: '`0..5` ends at `4`, `0..=5` ends at `5`' },
          { ko: '`0..5`는 `5`, `0..=5`는 `6`', en: '`0..5` ends at `5`, `0..=5` ends at `6`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '`..`는 끝값 미포함(0, 1, 2, 3, 4), `..=`는 끝값 포함(0, 1, 2, 3, 4, 5)입니다.',
          en: '`..` is half-open (0..4) and `..=` is inclusive (0..5).'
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
    estimatedMinutes: 20,
    runtimeScope: 'browser',
    title: {
      ko: '3장. 함수 공식, 8대 능력 이펙트, 람다 3종과 꼬리 재귀(TCO)',
      en: 'Ch 3. Function Grammar, 8 Capability Effects, 3 Lambda Forms & TCO'
    },
    summary: {
      ko: '함수 시그니처 전체 공식과 16-파라미터 통일 ABI(`E96`), 8대 능력 이펙트(`pure`~`gc`)의 호출 체인 전파(`E47`), 인라인 람다/클로저 3가지 표기법(최대 4캡처), 그리고 AOT·VM 공통 O(1) 스택 꼬리 재귀 최적화(TCO)를 깊이 있게 익힙니다.',
      en: 'Master the full function signature grammar and 16-param ABI (`E96`), call-chain effect propagation (`E47`), all 3 lambda/closure forms (up to 4 captures), and O(1)-stack tail-call optimization.'
    },
    objectives: [
      { ko: '`[pub] fn name(p: T) -> R [requires/ensures/effects]` 전체 공식과 명시적 `return` 숙달하기', en: 'Write complete function signatures with explicit `return` and up to 16 params' },
      { ko: '8종 능력 이펙트(`pure|io|fs_read|fs_write|shell|ffi|mem|gc`)와 상위 전파 `E47` 해결하기', en: 'Diagnose and fix `E47` effect propagation across call chains' },
      { ko: '람다 3가지 문법(`|| expr`, `|a, b| expr`, `|x| { ... return ...; }`)과 TCO 조건 정확히 구분하기', en: 'Use all 3 lambda syntaxes and verify true tail-call position' }
    ],
    keywords: ['function', 'effects', 'E47', 'closure', 'lambda', 'tco', 'tail call', '16 params', 'E96'],
    sections: [
      {
        id: 'function-signature-formula',
        title: { ko: '1. 함수 선언 전체 공식 & 파라미터 규약 (`E96`)', en: '1. Complete Function Formula & Parameter Limits (`E96`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse 함수의 모든 파라미터는 타입을 반드시 명시(`name: Type`)해야 하며 기본 불변입니다. 반환 타입 `-> Type` 뒤에 선택적으로 `requires`, `ensures`, `effects` 절을 순서대로 붙입니다. 매개변수는 **최대 16개**까지 Win64 · SysV AMD64 · ARM64 · `.snb` VM 모두에서 동일한 ABI로 전달되며, 16개를 초과하면 `E96`이 발생합니다(설정값이 많을 때는 `struct` 1개로 묶어 전달하세요).',
              en: 'Every parameter requires an explicit `name: Type` annotation and is immutable by default. Optional `requires`, `ensures`, and `effects` clauses follow `-> ReturnType`. Up to **16 parameters** are supported identically across Win64, SysV AMD64, ARM64, and `.snb` VM (`E96` above 16).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'fn_signature_anatomy.sn',
            code: `// [pub] fn 이름(매개변수: 타입, ...) -> 반환타입
//   [requires { ... }]
//   [ensures  { ... }]
//   [effects  { ... }]
// { ... return 값; }

fn helper_pure(x: i64, y: i64) -> i64 { // effects 생략 => 자동으로 effects { pure }
  return x * x + y * y;
}

pub fn report_norm(x: i64, y: i64) -> i64 effects { io } {
  let v = helper_pure(x, y); // pure 함수는 어떤 이펙트 함수에서도 자유롭게 호출 가능
  print_i64(v);
  return v;
}`
          }
        ]
      },
      {
        id: 'effects-propagation',
        title: { ko: '2. 능력 이펙트 8종과 호출 체인 전파 (`E47`)', en: '2. The 8 Capability Effects & Call-Chain Propagation (`E47`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '하위 함수가 `mem`이나 `ffi`를 쓰면, 그 함수를 호출하는 모든 상위 함수의 `effects { ... }`에도 해당 이펙트가 **상위 전파(superset)**되어야 합니다. 덕분에 함수 시그니처 한 줄만 읽어도 그 아래 전체 호출 트리가 파일·셸·힙·GC를 건드리는지 100% 확신할 수 있습니다.',
              en: 'Every caller must declare a superset of its callees’ effects. Reading a single function signature guarantees whether its entire transitive call tree can touch I/O, files, shells, FFI, heap, or GC.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이펙트', en: 'Effect' } },
              { label: { ko: '허용 기능 & 대표 호출', en: 'Permitted Capabilities' } }
            ],
            rows: [
              ['`pure`', { ko: '순수 연산·정수/실수 수학·비트 연산 (부작용 0)', en: 'Pure computation, math, bitwise ops (zero side effects)' }],
              ['`io`', { ko: '표준 입출력(`print_i64`, `sys_write_buf`, `cli_arg_copy`, `sys_time_ms`)', en: 'Console I/O, CLI args, monotonic clock' }],
              ['`fs_read` / `fs_write`', { ko: '파일 읽기(`fs_read_bytes`) / 쓰기·삭제·디렉터리(`fs_write_bytes`, `fs_mkdir`)', en: 'File read (`fs_read_bytes`) vs write/mkdir/remove/rename' }],
              ['`shell`', { ko: '외부 프로세스 실행(`proc_run`)', en: 'External subprocess execution (`proc_run`)' }],
              ['`ffi`', { ko: '`extern "C"`, 동적 `dll_call*`, 소켓/HTTPS/스레드, `ui_dom_mount_str` vtable 콜백', en: 'C FFI, dynamic DLL/SO calls, sockets/HTTPS/threads, custom UI tag vtables' }],
              ['`mem`', { ko: '힙 할당/해제(`mem_alloc`/`mem_free`), 원시 메모리, `region`, `struct`/배열 리터럴, `std.vec`/`map`/`island`', en: 'Heap alloc/free, raw memory, `region`, structs/arrays, containers, OWN-ISLAND Tiers 1/2/4' }],
              ['`gc`', { ko: 'OWN-ISLAND Tier 3 순환 Side-Bitmap Micro-GC (`cslab_*`/`gcdom_*`, 누락 시 `E92`)', en: 'OWN-ISLAND Tier 3 cyclic Micro-GC (`cslab_*`/`gcdom_*`, `E92` if missing)' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'effect_propagation_fix.sn',
            code: `fn alloc_one(v: i64) -> i64 effects { mem } {
  let own p = mem_alloc(8);
  mem_set_i64(p, 0, v);
  return mem_get_i64(p, 0);
}

// ❌ fn bad_caller() -> i64 effects { io } { ... alloc_one(7) ... }  // E47: mem 누락!
// ✅ 호출하는 alloc_one 이 mem 을 쓰므로 { io, mem } 모두 선언
pub fn good_caller() -> i64 effects { io, mem } {
  let x = alloc_one(7);
  print_i64(x);
  return 0;
}`
          }
        ]
      },
      {
        id: 'three-lambda-forms',
        title: { ko: '3. 인라인 람다/클로저 3가지 문법 & 최대 4-캡처 규약', en: '3. All 3 Lambda Forms & the 4-Capture Rule' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '파서는 인라인 람다를 3가지 형태로 지원합니다: ① 매개변수 없는 `|| expr`, ② 표현식 본문 `|a, b| expr`, ③ 여러 문장을 담는 블록 본문 `|x| { ... return ...; }`. 바깥 지역 변수를 **최대 4개**까지 자동으로 값 캡처해 W^X 안전한 클로저 레코드로 만듭니다. 5개 이상을 넘겨야 한다면 `struct` 1개로 묶어 캡처하세요.',
              en: 'The parser supports three inline lambda forms: zero-arg `|| expr`, expression-body `|a, b| expr`, and multi-statement block `|x| { ... return ...; }`. Up to **4 outer locals** are automatically captured by value into a W^X-safe closure record (bundle >4 values into a `struct`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'three_lambda_forms.sn',
            code: `pub fn lambda_showcase() -> i64 effects { pure } {
  let base = 10;
  let scale = 3;

  // 형태 1: 0-인자 람다 (|| expr)
  let get_base = || base;

  // 형태 2: 다인자 표현식 람다 (|a, b| expr) — 외부 변수 2개(base, scale) 캡처
  let affine = |a, b| a * scale + b + base;

  // 형태 3: 블록 본문 람다 (|x| { ... return ...; }) — 명시적 return 필수!
  let clamped = |x| {
    let v = x * scale;
    if v > 50 { return 50; }
    return v;
  };

  return get_base() + affine(4, 2) + clamped(20); // 10 + 24 + 50 = 84
}`
          }
        ]
      },
      {
        id: 'tco-rules',
        title: { ko: '4. 꼬리 재귀(TCO)가 적용되는 코드 vs 안 되는 코드', en: '4. True Tail-Call Optimization (TCO) vs Non-Tail Recursion' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '함수의 마지막 문장이 **다른 연산 없이** 곧바로 `return 자기자신(인자...);`일 때만 꼬리 호출 최적화(TCO)가 발동합니다. `return n * fact(n - 1);`처럼 재귀 반환값에 곱셈을 덧붙이면 스택 프레임이 쌓이지만, 누적기(`acc`)를 인자로 넘겨 `return fact_tail(n - 1, acc * n);`으로 바꾸면 AOT와 `--vm`(`OP_TAIL_CALL`) 모두 50,000번 이상 재귀해도 스택 사용량이 O(1)로 고정됩니다.',
              en: 'TCO triggers only when `return self_fn(...);` is the exact final operation with no pending arithmetic. Passing an accumulator (`acc`) turns O(n) stack recursion into O(1) frames in both AOT and `--vm` (`OP_TAIL_CALL`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'tco_compare.sn',
            code: `// ❌ 비-꼬리 재귀: 반환 후 (+ n) 연산이 남아 있어 스택이 O(n) 증가
fn sum_non_tail(n: i64) -> i64 effects { pure } {
  if n <= 0 { return 0; }
  return n + sum_non_tail(n - 1);
}

// ✅ 진짜 꼬리 재귀: 반환값이 곧 재귀 호출 자체 -> 50,000 깊이도 O(1) 스택!
fn sum_tail(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  return sum_tail(n - 1, acc + n);
}`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch03-closure-tco',
      title: { ko: '실습 3: 꼬리 재귀 `sum_tail`과 클로저 `add_bonus` 완성하기', en: 'Lab 3: Complete Tail-Recursive `sum_tail` & Capturing Closure' },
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
      },
      {
        id: 'q-ch03-2',
        question: {
          ko: '다음 중 블록 본문 람다를 올바르게 작성한 것은?',
          en: 'Which block-body lambda is syntactically valid in Synapse Lang?'
        },
        options: [
          { ko: '`let f = |x| { let y = x + 1; y };`', en: '`let f = |x| { let y = x + 1; y };`' },
          { ko: '`let f = |x| { let y = x + 1; return y; };`', en: '`let f = |x| { let y = x + 1; return y; };`' },
          { ko: '`let f = (x) => x + 1;`', en: '`let f = (x) => x + 1;`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: 'Synapse 람다는 `|...|` 구문을 사용하며, 중괄호 `{ ... }` 본문 안에서는 반드시 명시적 `return`으로 값을 돌려줘야 합니다.',
          en: 'Synapse lambdas use `|...|` and require an explicit `return` inside `{ ... }` block bodies.'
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
    estimatedMinutes: 22,
    runtimeScope: 'browser',
    title: {
      ko: '4장. 구조체, `#[derive]`, 열거형, `match` 3패턴과 오류 처리',
      en: 'Ch 4. Structs, `#[derive]`, Enums, All 3 `match` Patterns & Errors'
    },
    summary: {
      ko: '명목 타입 `struct`의 생성·필드 수정(`s.field = v;`)·`impl` 메서드, `#[derive(Clone, PartialEq, Default, Copy, Hash, Debug)]` 자동 생성 도우미, 페이로드 `enum`과 `match` 3가지 패턴(정수·Enum 구조분해·`_` 와일드카드, `E83`), 그리고 오류 처리 전략을 완전히 마스터합니다.',
      en: 'Master nominal `struct` creation, field mutation (`s.field = v;`), `impl` methods, `#[derive(...)]` helpers, tagged `enum` + all 3 `match` pattern forms (`E83`), and value-based error handling.'
    },
    objectives: [
      { ko: '`struct` 정의·생성·필드 수정(`s.f = v;`)과 `impl` 연관 함수(`T::new`)·메서드(`self: T`) 작성하기', en: 'Define structs, mutate fields (`s.f = v;`), and author `impl` constructors & methods' },
      { ko: '`#[derive(Clone, PartialEq, Default, Copy, Hash, Debug)]`로 생성되는 `S_clone`/`S_eq` 등 6종 함수 활용하기', en: 'Use the 6 functions generated by `#[derive(...)]` (`S_clone`, `S_eq`, `S_default`, etc.)' },
      { ko: '`match`의 정수 리터럴(음수 포함)·Enum 페이로드 구조분해·와일드카드(`_`)와 망라성(`E83`) 마스터하기', en: 'Master integer, enum-payload, and wildcard `match` arms with exhaustiveness (`E83`)' }
    ],
    keywords: ['struct', 'impl', 'derive', 'Clone', 'PartialEq', 'Default', 'enum', 'match', 'E83', 'option', 'result', 'panic', 'assert'],
    sections: [
      {
        id: 'structs-and-impl',
        title: { ko: '1. `struct` 정의 · 필드 수정(`s.f = v;`) · `impl` 블록', en: '1. `struct` Definition, Field Mutation & `impl` Blocks' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`struct`는 필드당 8바이트 슬롯으로 배치되며 이름이 다르면 필드가 같아도 서로 다른 타입(`E49` 명목 타입 검사)으로 구분합니다. `impl Type` 안에는 타입 이름으로 부르는 **연관 함수**(`Box2D::new(w, h)`)와 인스턴스에서 점(`.`)으로 부르는 **메서드**(`b.area()`)를 정의합니다. 구조체 인스턴스를 생성할 때는 힙 할당이 일어나므로 `effects { mem }`이 필요합니다(`--release` SSA-O3에서는 비탈출 소형 구조체를 스칼라 레지스터로 자동 분해해 할당 0회로 최적화합니다).',
              en: 'Structs lay out 8-byte fields with nominal typing (`E49`). `impl Type` defines both associated constructors (`Box2D::new(w, h)`) and instance methods (`self: Box2D`). Struct literals require `effects { mem }` (under `--release` SSA-O3, non-escaping small structs undergo zero-alloc SROA).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'struct_full.sn',
            code: `struct Box2D {
  w: i64,
  h: i64,
}

impl Box2D {
  // 연관 함수 (생성자): Box2D::new(w, h) 로 호출
  pub fn new(w: i64, h: i64) -> Box2D effects { mem } {
    return Box2D { w: w, h: h };
  }

  // 인스턴스 메서드: 첫 번째 파라미터를 self: Box2D 로 선언
  pub fn area(self: Box2D) -> i64 effects { pure } {
    return self.w * self.h;
  }
}

pub fn resize_and_measure() -> i64 effects { mem } {
  let mut b = Box2D::new(4, 5);
  b.w = 10;              // 구조체 필드 직접 갱신 (s.field = expr;)
  return b.area();       // 10 * 5 = 50
}`
          }
        ]
      },
      {
        id: 'derive-attribute',
        title: { ko: '2. `#[derive(...)]` — 구조체 도우미 함수 6종 자동 생성', en: '2. `#[derive(...)]` — Auto-Generating 6 Struct Helpers' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '컴파일러 매크로 전처리기(`snc_macro.sn`)는 구조체 바로 위에 `#[derive(...)]`를 붙이면 `구조체이름_기능` 형태의 도우미 함수를 자동으로 생성해 줍니다(로컬 `snc` AOT/VM에서 동작). 손으로 복제·동등비교·초기값·FNV-1a 해시 함수를 매번 적을 필요가 없습니다.',
              en: 'The compiler’s macro pass (`snc_macro.sn`) expands `#[derive(...)]` above a `struct` into typed helper functions named `<Struct>_<op>` (available in local `snc` AOT and VM).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: 'derive 항목', en: 'Derive Trait' } },
              { label: { ko: '자동 생성 함수 시그니처', en: 'Generated Function' } },
              { label: { ko: '동작', en: 'Behavior' } }
            ],
            rows: [
              ['`Clone` / `Copy`', '`S_clone(src: S) -> S` / `S_copy(src: S) -> S` (`mem`)', { ko: '모든 필드를 복사한 새 구조체 인스턴스 반환', en: 'Allocates a fresh copy of every field' }],
              ['`PartialEq`', '`S_eq(a: S, b: S) -> i64` (`mem`)', { ko: '필드별 비교 (`f64`는 `f64_eq` 자동 사용), 모두 같으면 `1`', en: 'Field-wise equality (uses `f64_eq` for `f64`), returns `1` if equal' }],
              ['`Default`', '`S_default() -> S` (`mem`)', { ko: '정수 필드는 `0`, `f64` 필드는 `0.0`으로 채운 기본 인스턴스', en: 'Zero-initialized instance (`0` / `0.0` per field)' }],
              ['`Hash`', '`S_hash(src: S) -> i64` (`mem`)', { ko: '모든 필드를 조합한 FNV-1a 64비트 해시 값 반환', en: 'Computes an FNV-1a hash across all fields' }],
              ['`Debug`', '`S_debug(src: S) -> i64` (`io, mem`)', { ko: '각 필드 값을 `print_i64`로 순서대로 출력', en: 'Prints each field value via `print_i64`' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'derive_demo.sn (로컬 snc 실행 예제)',
            code: `#[derive(Clone, PartialEq, Default, Hash, Debug)]
struct Config {
  port: i64,
  workers: i64,
}

pub fn main() -> i64 effects { io, mem } {
  let c0 = Config_default();                  // Config { port: 0, workers: 0 }
  let c1 = Config { port: 8080, workers: 4 };
  let c2 = Config_clone(c1);
  print_i64(Config_eq(c1, c2));               // 1 (같음)
  print_i64(Config_eq(c0, c1));               // 0 (다름)
  print_i64(Config_hash(c1));                 // FNV-1a 해시
  return 0;
}`
          }
        ]
      },
      {
        id: 'enum-and-match-three-patterns',
        title: { ko: '3. `enum` & `match`의 3가지 패턴 전체 공식 (`E83`)', en: '3. `enum` & All 3 `match` Pattern Forms (`E83`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`match 대상 { 패턴 => 본문, ... }`은 **① 정수 리터럴**(음수 `-1 =>` 포함), **② Enum 배리언트 + 페이로드 구조분해**(`Cmd::Move(dx, dy) =>`), **③ 와일드카드**(`_ =>`) 세 가지 패턴을 지원합니다. 각 암(arm)의 본문은 중괄호 블록 `{ ... }` 또는 단일 표현식(`return`·대입·함수 호출)을 쓸 수 있으며, 쉼표 `,`는 마지막 암에서 생략해도 됩니다. Enum을 매칭할 때 와일드카드 `_` 없이 배리언트를 하나라도 빠뜨리면 **`E83` 컴파일 오류**로 즉시 차단됩니다.',
              en: '`match expr { pat => body, ... }` supports three pattern forms: (1) integer literals including negative values (`-1 =>`), (2) Enum variants with payload destructuring (`Cmd::Move(dx, dy) =>`), and (3) wildcard (`_ =>`). Arms accept either `{ ... }` blocks or single expressions. Omitting any Enum variant without `_` fails statically with `E83`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'match_all_patterns.sn',
            code: `// 패턴 1: 정수 리터럴 + 음수 리터럴 + 와일드카드(_)
fn http_bucket(code: i64) -> i64 effects { pure } {
  let mut kind = 0;
  match code {
    -1 => { kind = -1; },          // 음수 정수 패턴 지원!
    200 => { kind = 2; },
    404 => { kind = 4; },
    500 => { kind = 5; },
    _ => { kind = 9; }             // 나머지 모든 정수 포괄
  }
  return kind;
}

// 패턴 2: 단위 + 페이로드 혼합 Enum 구조분해 (망라성 E83 검사)
enum Packet {
  Ping,
  Data(i64, i64),
  Close(i64),
}

fn packet_score(p: Packet) -> i64 effects { pure } {
  let mut score = 0;
  match p {
    Packet::Ping => { score = 1; },
    Packet::Data(len, prio) => { score = len * prio; },
    Packet::Close(code) => { score = -code; },
  }
  return score;
}`
          }
        ]
      },
      {
        id: 'error-handling-strategy',
        title: { ko: '4. 오류 처리 3계층: 값으로 다루는 오류 vs `panic`/`assert`', en: '4. Three-Tier Error Handling: Errors as Values vs `panic`/`assert`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '예외(`try/catch`)를 던져 제어 흐름을 숨기는 대신 Synapse는 **값으로서의 오류**를 지향합니다. 핫 루프·오디오 콜백처럼 힙 할당이 0이어야 하는 곳은 정수 상태 코드(`0 = 성공`, `< 0` 오류), 도메인 로직은 페이로드 `enum`이나 `std.option`/`std.result`를 써서 `match`로 처리합니다. 반면 "절대 일어나선 안 되는 내부 불변식 위반"에만 `assert(cond)`나 `panic(msg)`를 사용합니다(네이티브 AOT는 최대 16-프레임 백트레이스 출력 후 종료 코드 `101`, VM은 `E_VM_PANIC 113`).',
              en: 'Instead of hidden exceptions, Synapse treats recoverable failures as values: integer status codes in zero-alloc hot loops, and tagged `enum` / `std.option` / `std.result` with exhaustive `match` in domain logic. Reserve `assert`/`panic` for unrecoverable bugs (AOT exits `101` with a 16-frame backtrace; VM traps with `113`).'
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
      },
      {
        id: 'q-ch04-2',
        question: {
          ko: '`#[derive(Clone, PartialEq, Default)] struct User { id: i64 }` 선언 시 컴파일러가 자동 생성하는 함수 이름 조합은?',
          en: 'Which helper functions are auto-generated for `#[derive(Clone, PartialEq, Default)] struct User { id: i64 }`?'
        },
        options: [
          { ko: '`User::clone`, `User::eq`, `User::default`', en: '`User::clone`, `User::eq`, `User::default`' },
          { ko: '`User_clone`, `User_eq`, `User_default`', en: '`User_clone`, `User_eq`, `User_default`' },
          { ko: '`clone_User`, `eq_User`, `default_User`', en: '`clone_User`, `eq_User`, `default_User`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '`snc_macro.sn`은 `<Struct>_clone`, `<Struct>_eq`, `<Struct>_default`, `<Struct>_copy`, `<Struct>_hash`, `<Struct>_debug` 함수를 생성합니다.',
          en: '`snc_macro.sn` emits `<Struct>_clone`, `<Struct>_eq`, `<Struct>_default`, `<Struct>_copy`, `<Struct>_hash`, and `<Struct>_debug`.'
        }
      }
    ],
    relatedDocSlugs: ['syntax-types', 'error-handling']
  }
];
