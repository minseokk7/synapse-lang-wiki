import type { WikiArticle } from '../../types/wiki';

export const LANGUAGE_CORE_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'syntax-types',
    category: 'language',
    badge: { ko: '문법 & 타입 · 내장 함수', en: 'Syntax, Types & Builtins' },
    title: {
      ko: '문법 · 타입 시스템 · 제어문 · 내장 함수 완전 레퍼런스',
      en: 'Complete Reference: Syntax, Types, Control Flow & Builtins'
    },
    summary: {
      ko: '원시 타입과 리터럴, 연산자 우선순위, `if`/`while`/`for`/`match` 제어문, `struct`/`enum`/`impl`, 배열·원시 메모리, 컴파일러 내장 함수 전체 표(필수 `effects` 포함), 렉시컬 클로저, 16-파라미터 ABI를 총정리합니다.',
      en: 'Complete reference covering primitive types and literals, operator precedence, `if`/`while`/`for`/`match` control flow, `struct`/`enum`/`impl`, arrays & raw memory, every compiler builtin with required `effects`, lexical closures, and the 16-parameter ABI.'
    },
    keywords: [
      'syntax',
      'types',
      'struct',
      'enum',
      'match',
      'closure',
      'lambda',
      'tuple',
      'builtins',
      'mem_alloc',
      'print_i64',
      'for',
      'while',
      'const',
      '16 params',
      'E45',
      'E49',
      'E83',
      'E96',
      '내장 함수',
      '문법'
    ],
    sections: [
      {
        id: 'bindings-primitives',
        title: { ko: '바인딩 (`let` / `let mut` / `const`) & 원시 타입 표', en: 'Bindings (`let` / `let mut` / `const`) & Primitive Types' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang의 모든 지역 변수와 함수 파라미터는 기본적으로 **불변(`let`)**입니다. 값을 변경하려면 반드시 `let mut`을 명시해야 하며, 불변 변수 재대입 시 `E45` (`SN-MUT-001`) 컴파일 오류가 발생합니다. 모듈 최상위 상수는 `const NAME: i64 = 1024;`로 선언하며 정수·부동소수점·불리언 상수 리터럴을 지원합니다.',
              en: 'All locals and parameters are **immutable by default (`let`)**. Add `mut` explicitly when mutation is required; reassigning an immutable binding fails with `E45` (`SN-MUT-001`). Top-level constants use `const NAME: i64 = 1024;` for integer, float, and boolean literals.'
            }
          },
          {
            kind: 'table',
            caption: { ko: '내장 타입 및 메모리 표현', en: 'Built-In Types & Representation' },
            columns: [
              { label: { ko: '타입', en: 'Type' } },
              { label: { ko: '크기 / 표현', en: 'Size / Repr' }, align: 'center' },
              { label: { ko: '리터럴 & 설명', en: 'Literals & Notes' } }
            ],
            rows: [
              ['i64', '8B (부호 정수)', { ko: '기본 정수 타입(`42`, `-7`, `0xFF`, `\'A\'` 문자 코드). 포인터 및 `std/*` 핸들 값도 64비트 워드로 표현됩니다.', en: 'Default signed integer (`42`, `-7`, `0xFF`, char literal `\'A\'`). Raw pointers and `std/*` handles also occupy 64-bit words.' }],
              ['i32', '4B (부호 확장)', { ko: '종료 코드(`pub fn main() -> i32`) 및 C FFI 상호운용용 32비트 부호 정수(레지스터 전달 시 64비트 부호 확장).', en: '32-bit signed integer for `main()` exit codes and C FFI interop (sign-extended in registers).' }],
              ['u8', '1B (바이트)', { ko: '바이트 버퍼 요소(`mem_get_u8` / `mem_set_u8`).', en: 'Byte buffer element (`mem_get_u8` / `mem_set_u8`).' }],
              ['bool', '8B (0 / 1)', { ko: '`true` (`1`), `false` (`0`). `if` / `while` 조건식에서 `0`은 거짓, `0`이 아니면 참으로 평가됩니다.', en: '`true` (`1`), `false` (`0`). Conditions treat `0` as false and non-zero as true.' }],
              ['f64 / f32', '8B / 4B (IEEE-754)', { ko: '`3.14`, `-0.5`, `0.001` (소수점 이하 최대 15자리, 지수 표기 `1.0e-3` 미지원). `f64`는 SSE2/Pure-VEX 직결, `f32`는 `f32_from_f64` / `f32_to_f64`로 정밀 변환합니다.', en: '`3.14`, `-0.5`, `0.001` (up to 15 fractional digits; scientific notation `1.0e-3` is unsupported). `f64` lowers directly to SSE2/Pure-VEX; convert `f32` explicitly with `f32_from_f64` / `f32_to_f64`.' }],
              ['str', '8B (NUL 종료 포인터)', { ko: '읽기 전용 문자열 풀의 NUL 종료 UTF-8 C 문자열 포인터(`"hello\\n"`). `s1 + s2` 연산으로 새 문자열을 연결할 수 있습니다.', en: 'NUL-terminated UTF-8 pointer into the read-only string pool (`"hello\\n"`). Supports `s1 + s2` concatenation.' }],
              ['struct / enum', '명목 힙/스칼라 타입', { ko: '명목 타입 검사(`E49`) 적용. 비탈출 소형 구조체는 `--release` SSA-O3 SROA에서 힙 할당 0회 스칼라 레지스터로 분해됩니다.', en: 'Nominally type-checked (`E49`). Non-escaping structs undergo zero-alloc scalar replacement (SROA) under `--release`.' }]
            ]
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: { ko: '안전한 정수 나눗셈 규칙 (x86-64/ARM64 공통)', en: 'Safe Integer Division Semantics (x86-64 & ARM64)' },
            body: {
              ko: '네이티브 코드젠은 `x / 0`, `x % 0` 및 `i64::MIN / -1` 하드웨어 `#DE` 크래시를 방어하며, 프로덕션 VM(`--vm`)은 0 나눗셈 시 `E_VM_DIV_ZERO (102)` 트랩을 발생시킵니다. 계약(`requires { d != 0 }`)으로 0이 아님을 증명하면 CGO가 가드 분기를 제거합니다.',
              en: 'Native codegen guards against `x / 0`, `x % 0`, and `i64::MIN / -1` hardware `#DE` faults, while `--vm` raises `E_VM_DIV_ZERO (102)`. Proving `requires { d != 0 }` allows CGO to elide the runtime guard.'
            }
          }
        ]
      },
      {
        id: 'operators-control-flow',
        title: { ko: '연산자 우선순위 & 제어문 (`if` / `while` / `for` / `break` / `continue`)', en: 'Operator Precedence & Control Flow' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '우선순위', en: 'Precedence' }, align: 'center' },
              { label: { ko: '연산자', en: 'Operators' } },
              { label: { ko: '설명', en: 'Meaning' } }
            ],
            rows: [
              ['1 (최고)', '`expr(...)`, `expr[idx]`, `expr.field`, `expr.method(...)`, `T::item`', { ko: '호출, 배열 인덱싱, 필드/메서드 접근, 연관 함수·Enum 배리언트', en: 'Calls, indexing, field/method access, associated items' }],
              ['2', '`-x`, `!x`, `&x`, `&mut x`, `*p`', { ko: '단항 부호 반전, 논리 부정, 차용, 역참조', en: 'Unary negation, logical NOT, borrow, dereference' }],
              ['3', '`*`, `/`, `%`', { ko: '곱셈, 나눗셈, 나머지 (`f64`는 `*`/`/` 지원)', en: 'Multiply, divide, remainder (`*`/`/` for `f64`)' }],
              ['4', '`+`, `-`', { ko: '덧셈, 뺄셈 (`str + str`은 문자열 연결)', en: 'Add, subtract (`str + str` concatenates strings)' }],
              ['5', '`==`, `!=`, `<`, `<=`, `>`, `>=`', { ko: '비교 연산 (`f64`는 IEEE-754 `ucomisd` NaN 안전 비교)', en: 'Comparisons (IEEE-754 NaN-safe `ucomisd` for `f64`)' }],
              ['6', '`&&`', { ko: '단락(short-circuit) 논리 AND', en: 'Short-circuit logical AND' }],
              ['7 (최저)', '`||`', { ko: '단락(short-circuit) 논리 OR', en: 'Short-circuit logical OR' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'control_flow.sn',
            code: `const MAX_LIMIT: i64 = 100;

pub fn control_demo(n: i64) -> i64 effects { pure } {
  let mut acc = 0;

  // 배타적 범위 (0..n) 및 포괄적 범위 (1..=n)
  for i in 1..=n {
    if i % 2 == 0 { continue; }
    if acc > MAX_LIMIT { break; }
    acc = acc + i;
  }

  // while + 선택적 SMT 불변식(invariant)
  let mut k = 0;
  while k < 5 invariant { k >= 0 && k <= 5 } {
    acc = acc + k;
    k = k + 1;
  }

  // 조건 분기
  if acc > 50 {
    return acc;
  } else if acc > 10 {
    return acc + 10;
  } else {
    return 0;
  }
}`
          }
        ]
      },
      {
        id: 'structs-enums-arrays',
        title: { ko: '구조체(`struct`/`impl`), 열거형(`enum`/`match`), 배열 & 원시 메모리', en: 'Structs, Enums, Exhaustive Match, Arrays & Raw Memory' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`struct`는 필드당 8바이트 슬롯으로 배치되며 `impl StructName { ... }` 블록에 연관 함수(`Struct::new(...)`)와 인스턴스 메서드(`self`)를 정의합니다. `enum`에 페이로드가 하나라도 있으면 자동으로 태그드 박스 `[tag, p0, p1, ...]`로 표현되며, `match` 문에서 와일드카드(`_`) 없이 배리언트를 누락하면 `E83` 오류가 발생합니다. 배열 리터럴 `[e0, e1, ...]` 및 힙 버퍼는 `arr[idx]` 또는 `mem_get_i64`/`mem_set_i64`로 8바이트 단위 접근합니다.',
              en: 'Structs lay out 8-byte fields with associated functions (`Struct::new(...)`) and methods (`self`) inside `impl` blocks. Enums carrying any payload automatically box as `[tag, p0, p1, ...]`, and non-exhaustive `match` arms without `_` trigger `E83`. Array literals `[e0, e1, ...]` and heap buffers support `arr[idx]` and `mem_get_i64`/`mem_set_i64`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'structs_enums_arrays.sn',
            code: `pub struct Vec2 {
  x: f64,
  y: f64,
}

impl Vec2 {
  pub fn new(x: f64, y: f64) -> Vec2 effects { mem } {
    return Vec2 { x: x, y: y };
  }

  pub fn mag_sq(self: Vec2) -> f64 effects { pure } {
    return self.x * self.x + self.y * self.y;
  }
}

pub enum Command {
  Idle,
  Move(i64, i64),
  Stop,
}

pub fn eval_cmd(cmd: Command) -> i64 effects { mem } {
  let weights = [10, 20, 30];
  let mut delta = 0;
  // E83: 모든 enum 배리언트를 망라하거나 '_' 와일드카드 필요
  match cmd {
    Command::Idle => { delta = weights[0]; },
    Command::Move(dx, dy) => { delta = dx + dy + weights[1]; },
    Command::Stop => { delta = -weights[2]; },
  }
  return delta;
}`
          }
        ]
      },
      {
        id: 'compiler-builtins-table',
        title: { ko: '컴파일러 내장 함수(Builtins) 전체 표 & 필수 `effects`', en: 'Complete Compiler Builtins Table & Required `effects`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '아래 함수들은 별도의 `use` 임포트 없이 어느 파일에서나 즉시 호출할 수 있는 `snc` 컴파일러 내장 프리미티브입니다. 각 행의 **필수 `effects`**를 호출 함수 시그니처에 선언하지 않으면 `E47` (`SN-EFF-001`) 오류가 발생합니다.',
              en: 'These compiler primitives are available without any `use` import. Omitting the listed **required `effects`** from the calling function triggers `E47` (`SN-EFF-001`).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '분류', en: 'Group' } },
              { label: { ko: '내장 함수 시그니처', en: 'Builtin Signature' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: '동작 설명', en: 'Behavior' } }
            ],
            rows: [
              ['표준 I/O', '`print_i64(n)` · `print_i32(n)`', '`io`', { ko: '정수를 개행과 함께 stdout 출력 (`Secret`/`Tainted` 차단)', en: 'Print integer + newline to stdout (blocks `Secret`/`Tainted`)' }],
              ['표준 I/O', '`sys_write_buf(ptr, len)` · `sys_read_stdin(buf, cap)`', '`io`', { ko: '바이트 버퍼를 stdout에 기록 / stdin에서 최대 `cap`바이트 읽기', en: 'Write byte buffer to stdout / read up to `cap` bytes from stdin' }],
              ['시스템', '`cli_arg_copy(idx, dst, cap)` · `sys_time_ms()`', '`io`', { ko: '`idx`번째 CLI 인자를 `dst`에 복사(길이 반환) / 밀리초 타임스탬프', en: 'Copy CLI arg `idx` into `dst` (returns len) / monotonic ms clock' }],
              ['파일 읽기', '`fs_read_bytes(path_cstr, buf, max_len) -> i64`', '`fs_read`', { ko: '파일을 읽어 `buf`에 채우고 읽은 바이트 수 반환 (실패 시 `<= 0`)', en: 'Read file into `buf`, returning byte count (`<= 0` on error)' }],
              ['파일 쓰기', '`fs_write_bytes(path, buf, len)` · `fs_mkdir(p)` · `fs_remove(p)` · `fs_rename(old, new)`', '`fs_write`', { ko: '파일 생성/덮어쓰기, 디렉터리 생성, 삭제, 이동 (`Tainted` 경로 차단)', en: 'Write file, mkdir, remove, rename (`Tainted` paths blocked)' }],
              ['프로세스', '`proc_run(cmd_cstr) -> i64`', '`shell`', { ko: '외부 프로세스 실행 후 종료 코드 반환 (`Tainted` 차단)', en: 'Spawn subprocess and return exit code (`Tainted` blocked)' }],
              ['힙 메모리', '`mem_alloc(bytes) -> ptr` · `mem_free(ptr)` · `region_alloc(r, sz)`', '`mem`', { ko: '0-초기화 힙 할당, 해제, 리전 O(1) 범프 할당', en: 'Zeroed heap alloc, free, and O(1) region bump allocation' }],
              ['원시 접근', '`mem_get_i64(p, idx)` · `mem_set_i64(p, idx, v)` · `mem_get_u8(p, off)` · `mem_set_u8(p, off, b)`', '`mem`', { ko: '`i64`는 8바이트 슬롯 인덱스(`p + idx*8`), `u8`은 1바이트 오프셋(`p + off`) 접근', en: '`i64` indexes 8-byte slots (`p + idx*8`); `u8` indexes byte offsets (`p + off`)' }],
              ['소유권', '`move(x)` · `borrow(x)` · `borrow_mut(x)` · `drop(x)`', '`pure` (`drop`: `mem`)', { ko: '소유권 이전(`E48` 추적), 제로비용 차용, 즉시 해제', en: 'Ownership transfer (`E48`), zero-cost borrow, immediate drop' }],
              ['정수/비트', '`abs(x)` · `min(a,b)` · `max(a,b)` · `clamp(v,lo,hi)` · `shl`/`shr`/`sar(x,n)` · `bit_and`/`bit_or`/`bit_xor(a,b)`', '`pure`', { ko: '분기 없는 `cmov` 수학 및 논리(`shr`)/산술(`sar`) 시프트·비트 연산', en: 'Branchless `cmov` math, logical (`shr`)/arithmetic (`sar`) shifts, bitwise ops' }],
              ['실수/문자열', '`f64_from_i64` · `f64_to_i64` · `f64_sqrt` · `f64_add/sub/mul/div/lt/eq` · `f32_from_f64` · `f32_to_f64` · `str_from_i64(n)`', '`pure`', { ko: 'IEEE-754 `f64`/`f32` 명시적 변환·SSE2 직결 연산 및 정수→문자열 변환', en: 'Explicit IEEE-754 `f64`/`f32` conversions, SSE2 ops, and `i64`→`str`' }],
              ['보안/검증', '`sanitize_i32(v, lo, hi)` · `assert(cond)` · `panic(msg)`', '`pure`', { ko: '`Tainted`를 범위 고정 후 `Trusted`로 승격 / 불변식 실패 시 백트레이스+`exit(101)`', en: 'Clamp & promote `Tainted` to `Trusted` / abort with backtrace & `exit(101)`' }],
              ['FFI/패킹', '`dll_open(p)` · `dll_sym(h,n)` · `dll_call0..12(fn,...)` · `dll_call_f64_1..4(...)` · `fn_addr(fn)` · `pack_u8_4` · `pack_u32_2` · `unpack_lo32/hi32`', '`ffi` (패킹 `pure`)', { ko: '런타임 DLL/SO 심볼 호출, PIC 함수 포인터, C 값 전달 구조체 레지스터 패킹', en: 'Dynamic DLL/SO calls, PIC fn pointers, and by-value C struct register packing' }],
              ['원자/SIMD', '`atomic_load/store/add/cas/fence` · `f64_fma` · `simd_*` · `cpu_features()`', '`mem` (`f64_fma`/`cpu_*`: `pure`)', { ko: '하드웨어 락프리 원자 연산, AVX2/FMA3/NEON 벡터 커널, CPUID 탐지', en: 'Hardware lock-free atomics, AVX2/FMA3/NEON kernels, and CPUID probe' }]
            ]
          }
        ]
      },
      {
        id: 'closures-and-tuples',
        title: { ko: '렉시컬 캡처 클로저 & 16-파라미터 통일 ABI · TCO', en: 'Lexical Capture Closures, Unified 16-Param ABI & TCO' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '인라인 람다(`|a, b| expr`, `|| expr`, `|v| { ... return ...; }`)는 외부 지역 변수를 **최대 4개**까지 자동 캡처하여 W^X 안전한 클로저 객체 `[fn_ptr, cap0..cap3]`로 생성됩니다. 함수 파라미터 상한은 **최대 16개**(`E96`은 16개 초과 시 발생)이며 Windows x64, System V AMD64, AArch64(`X0..X7` + 스택 슬롯), `.snb` VM에서 동일하게 동작합니다. 꼬리 위치 `return fn(...);`는 AOT와 VM(`OP_TAIL_CALL`) 양쪽에서 O(1) 스택으로 최적화됩니다.',
              en: 'Inline lambdas (`|a, b| expr`, `|| expr`, `|v| { ... }`) capture up to **4 outer locals** into a W^X-safe closure record `[fn_ptr, cap0..cap3]`. Functions accept up to **16 parameters** (`E96` above 16) uniformly across Win64, SysV AMD64, AArch64, and `.snb` VM. Tail calls optimize to O(1) stack frames in both AOT and VM (`OP_TAIL_CALL`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'closures_tuples.sn',
            code: `use std.slice;

fn tail_sum(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  return tail_sum(n - 1, acc + n); // AOT & VM 모두 O(1) 스택 프레임
}

pub fn demo_closures() -> i64 effects { mem } {
  let factor = 10;
  let bias = 7;
  let affine = |a, b| a * factor + b + bias;
  let t = tup2(affine(3, 5), tail_sum(10, 0)); // (42, 55)
  let total = t.0 + t.1;
  tup_free(t);
  return total; // 97
}`
          }
        ]
      },
      {
        id: 'language-gotchas-and-limits',
        title: { ko: '세밀한 언어 규약 · 상한표 & 흔한 함정 (Gotchas)', en: 'Language Rules, Hard Limits & Common Gotchas' },
        blocks: [
          {
            kind: 'table',
            caption: { ko: '컴파일러 정적 상한 & 규약 요약', en: 'Compiler Static Limits & Conventions' },
            columns: [
              { label: { ko: '항목', en: 'Construct' } },
              { label: { ko: '정확한 규약 / 상한', en: 'Rule / Limit' } },
              { label: { ko: '초과·위반 시 대응', en: 'Remedy / Alternative' } }
            ],
            rows: [
              ['`mem_get_i64` vs `mem_get_u8`', '`mem_get_i64(p, idx)`는 **8바이트 워드 인덱스(`p + idx * 8`)**, `mem_get_u8(p, off)`는 **1바이트 오프셋(`p + off`)**', { ko: '바이트 단위 구조체 필드를 8B 인덱스로 혼동하지 않도록 주의 (`std.ffi`의 `ffi_put_u32` 등 활용)', en: 'Never mix 8-byte slot indices with byte offsets (use `std.ffi` helpers for packed structs)' }],
              ['정수 ↔ 실수 변환', '`i64`와 `f64` 간 암묵적 자동 형변환 없음 (`E49`)', { ko: '`f64_from_i64(n)`, `f64_to_i64(x)`, `f32_from_f64(x)`, `f32_to_f64(y)` 명시 호출', en: 'Always call `f64_from_i64`, `f64_to_i64`, `f32_from_f64`, `f32_to_f64` explicitly' }],
              ['문자·문자열 리터럴', '문자 `\'A\'`는 `i64(65)` · 문자열은 NUL-종료 읽기 전용 UTF-8 포인터 · 이스케이프 `\\n`, `\\r`, `\\t`, `\\\\`, `\\"`, `\\\'`, `\\0`', { ko: '런타임 가변 문자열은 `std.str`, 유니코드 문자 수/검증은 `std.utf8` 사용', en: 'Use `std.str` for mutable strings and `std.utf8` for Unicode scalar iteration' }],
              ['배열 리터럴 & 람다 캡처', '인라인 배열 리터럴 `[e0, ...]` 최대 64요소 · 람다 값 캡처 최대 4개 외부 변수', { ko: '가변 길이 데이터는 `std.vec` / `mem_alloc`, 캡처가 많으면 `struct`로 묶어 1개 전달', en: 'Use `std.vec` for >64 elements; bundle >4 captures into a struct' }],
              ['연산자 · 리터럴 · 반환 규약', '복합 대입(`+=`/`++`)·중위 비트 연산(`&`/`|`/`>>`)·숫자 밑줄(`1_000`)·`0b`·지수(`1.0e-3`)·문자열 보간·암묵적 꼬리 반환 없음', { ko: '`x = x + 1;`, `bit_and`/`sar`, `0xFF`, `0.001`, 명시적 `return expr;` (빈 `return;` = `0`) 사용', en: 'Use `x = x + 1;`, `bit_and`/`sar`, `0xFF`, `0.001`, and explicit `return expr;` (bare `return;` returns `0`)' }],
              ['키워드 순서 & `const` 규칙', '가변 소유 바인딩은 반드시 **`let own mut x = ...;`** 순서 · `const` 초기값은 리터럴, 순수 `const fn` CTFE 수식, 또는 `const_table(N, f)` LUT 지원(`E100`/`E101`) · `/* */` 주석은 비중첩', { ko: '`let mut own` 대신 `let own mut`, `const fn`은 `pure`/`mem` 전용, `for`는 정수 범위(`a..b`, `a..=b`) 전용', en: 'Write `let own mut` (not `let mut own`), keep `const fn` pure/mem-only (`E100`/`E101`), and use integer ranges in `for`' }],
              ['파라미터 · 지역 변수 · 스코프', '함수 파라미터 최대 16개(`E96`) · 함수당 지역 변수 최대 1,024개(`E31`) · `let own`/`defer`/`region` LIFO 역순 정리', { ko: '파라미터가 많으면 설정 `struct` 전달 · 함수가 크면 헬퍼로 분할', en: 'Group >16 args into a struct; split large functions into helpers' }],
              ['가시성 (`pub fn` vs `fn`)', '`use`로 임포트한 모듈 외부에서는 `pub fn`만 공개 호출 가능 · 테스트 파일은 `pub fn test_*() -> i64` 필수', { ko: '모듈 내부 구현 헬퍼는 `fn`으로 숨기고 공개 API만 `pub fn` 선언', en: 'Keep internal helpers private (`fn`); expose public APIs and `test_*` as `pub fn`' }]
            ]
          },
          {
            kind: 'callout',
            tone: 'warning',
            title: { ko: '가장 흔한 입문자 실수 TOP 3', en: 'Top 3 Beginner Pitfalls' },
            body: {
              ko: '① `let x = 0; x = 1;` → 불변 기본값 위반(`E45`), 반드시 `let mut x = 0;` 선언. ② `mem_get_i64(buf, 8)`을 바이트 오프셋 8로 착각 → 실제 주소는 `buf + 64`이므로 2번째 `i64` 슬롯은 인덱스 `1`! ③ `ui_dom_mount_str`·`net_*`·`thread_spawn` 호출 함수에 `ffi` 누락 → `E47` 발생, 호출 체인과 `main()`에 `effects { ffi, mem }` 선언.',
              en: '1) Forgetting `mut` triggers `E45`. 2) `mem_get_i64(buf, 1)` reads byte offset `8` (slot index, not byte offset). 3) Calling `ui_dom_mount_str`, `net_*`, or `thread_spawn` requires `effects { ffi, mem }` all the way up to `main()` (`E47`).'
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
      ko: '제네릭 · 트레이트 · 위생 매크로 · #[cfg] 완전 가이드',
      en: 'Complete Guide: Generics, Traits, Hygienic Macros & #[cfg]'
    },
    summary: {
      ko: '단형화 제네릭(`snc_generics.sn`), 정적/동적 트레이트 디스패치(`impl Trait for Struct`, `E84`, `dyn Trait`), 반복 패턴·폴딩 `macro_rules!`, 그리고 플랫폼·엔진 조건부 컴파일 `#[cfg(...)]` 전체 프레디케이트를 상세히 다룹니다.',
      en: 'Detailed guide to monomorphized generics, static/dynamic trait dispatch (`E84`, `dyn Trait`), `macro_rules!` repetition & folding, and every `#[cfg(...)]` platform/engine predicate.'
    },
    keywords: ['generics', 'monomorphization', 'trait', 'dyn', 'where', 'macro_rules', 'cfg', 'E84', 'vm', 'aot'],
    sections: [
      {
        id: 'generics-and-traits',
        title: { ko: '단형화 제네릭 & 트레이트 (`E84` · `dyn Trait`)', en: 'Monomorphized Generics & Traits (`E84` · `dyn Trait`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_generics.sn` 전처리기는 제네릭 함수와 구조체를 실제 호출·선언 타입별로 단형화(monomorphization)하여 런타임 박싱 오버헤드 0으로 컴파일합니다. `trait` 구현 시 필수 메서드가 하나라도 빠지면 `E84` (`SN-TRAIT-001`)로 즉시 차단되며, 런타임 다형성이 필요할 때는 `snc_traits.sn`의 `dyn Trait` vtable 디스패치를 AOT와 VM 양쪽에서 동일하게 사용할 수 있습니다.',
              en: '`snc_generics.sn` monomorphizes generic functions and structs per concrete type with zero runtime boxing. Missing any required trait method triggers `E84` (`SN-TRAIT-001`), while `dyn Trait` vtable dispatch works identically in both AOT and VM.'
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
}

pub fn demo_trait_generic() -> i64 effects { mem } {
  let p = Player { points: 21 };
  let x = identity(p.score()); // 42 (단형화: 박싱 0B)
  return x;
}`
          }
        ]
      },
      {
        id: 'hygienic-macros',
        title: { ko: '위생 매크로 (`macro_rules!`) 캡처 · 반복 · 폴딩', en: 'Hygienic Macros (`macro_rules!`) Captures, Repetition & Folding' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_macro.sn` 전처리기는 단일 파라미터(`$x:expr`, `$name:ident`)와 가변 반복 패턴(`$( $x:expr ),*`) 및 이항 연산자 폴딩(`$( $x )+*`, `$( $x )**`)을 컴파일 파이프라인 초반에 전개합니다. 또한 구조체 위의 **`#[derive(Clone, PartialEq, Default, Copy, Hash, Debug)]`**는 `S_clone`, `S_eq`, `S_default`, `S_copy`, `S_hash`(FNV-1a), `S_debug` 함수를 자동 생성하고, `unsafe { ... }` 블록 개수를 Micro-TCB 감사에 기록합니다. 전개 후에도 원본 줄 번호와 `// @sn_file` 매핑을 유지하므로 오류 위치가 깨지지 않습니다.',
              en: '`snc_macro.sn` expands single captures (`$x:expr`, `$name:ident`), variadic repetition (`$( $x:expr ),*`), and binary fold operators (`$( $x )+*`, `$( $x )**`) early in the pipeline. It also expands **`#[derive(Clone, PartialEq, Default, Copy, Hash, Debug)]`** into `S_clone`, `S_eq`, `S_default`, `S_copy`, `S_hash` (FNV-1a), and `S_debug`, and counts `unsafe { ... }` blocks for Micro-TCB audits while preserving `// @sn_file` spans.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'macro_repeat.sn',
            code: `macro_rules! sum_all {
  ( $( $v:expr ),* ) => { $( $v )+* };
}

macro_rules! prod_all {
  ( $( $v:expr ),* ) => { $( $v )** };
}

macro_rules! square {
  ( $x:expr ) => { ($x) * ($x) };
}

pub fn main() -> i32 effects { io } {
  let s = sum_all!(10, 20, 12);     // 42
  let p = prod_all!(2, 3, 5, 7);    // 210
  let q = square!(6 + 1);           // 49
  print_i64(s + p + q);             // 301
  return 0;
}`
          }
        ]
      },
      {
        id: 'cfg-conditional',
        title: { ko: '조건부 컴파일 (`#[cfg(...)]`) 전체 프레디케이트 표', en: 'Conditional Compilation (`#[cfg(...)]`) Complete Predicate Table' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '프레디케이트', en: 'Predicate' } },
              { label: { ko: '가능한 값', en: 'Possible Values' } },
              { label: { ko: '활성 타깃 / 용도', en: 'Active Targets & Use Case' } }
            ],
            rows: [
              ['`target_os = "..."`', '`windows`, `linux`, `macos`, `wasm`', { ko: 'OS별 FFI DLL/libc 선언, Win32 vs POSIX 소켓·스레드 분기', en: 'OS-specific FFI DLL/libc imports, Win32 vs POSIX sockets/threads' }],
              ['`target_arch = "..."`', '`x86_64`, `aarch64`, `wasm32`', { ko: 'x86-64 AVX2/SSE2 vs ARM64 NEON vs WASM32 분기', en: 'x86-64 AVX2/SSE2 vs ARM64 NEON vs WASM32 paths' }],
              ['`target_env = "..."`', '`msvc`, `gnu`, `static`, `musl`, `darwin`, `wasm`', { ko: '정적 PIE ELF64(`static`) vs 동적 링크(`gnu`) vs MSVC ABI 분기', en: 'Static PIE ELF64 (`static`) vs dynamic (`gnu`) vs MSVC ABI' }],
              ['`vm` / `aot` / `engine = "..."`', '`#[cfg(vm)]`, `#[cfg(aot)]`, `engine = "vm"|"aot"`', { ko: '프로덕션 VM / 웹 WASM 경로와 네이티브 AOT 경로를 단일 소스에서 분기', en: 'Branch VM/WASM interpreter paths vs native AOT paths in one file' }],
              ['조합 연산자', '`all(a, b, ...)`, `any(a, b, ...)`, `not(a)`', { ko: '임의 중첩 불리언 조건 지원', en: 'Arbitrarily nested boolean combinations' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'cfg_platform.sn',
            code: `#[cfg(all(target_os = "windows", aot))]
fn runtime_tag() -> i64 effects { pure } { return 101; }

#[cfg(all(target_os = "linux", target_arch = "aarch64"))]
fn runtime_tag() -> i64 effects { pure } { return 202; }

#[cfg(vm)]
fn runtime_tag() -> i64 effects { pure } { return 303; }

#[cfg(not(any(all(target_os = "windows", aot), all(target_os = "linux", target_arch = "aarch64"), vm)))]
fn runtime_tag() -> i64 effects { pure } { return 404; }`
          }
        ]
      },
      {
        id: 'v7-generics-lifetimes-dyn',
        title: { ko: 'v7.0 제네릭 v2(`where`), 명시적 수명 `\'a`, 0-Leak `dyn Trait` (`E102`–`E104`)', en: 'v7.0 Generics v2 (`where`), Explicit `\'a` Lifetimes & 0-Leak `dyn Trait` (`E102`–`E104`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`v7.0.0` Track C-1은 타입 시스템을 3축으로 완성했습니다. ① 중첩 제네릭(`Box<Pair<T, U>>`)·메서드 제네릭·모듈 간 단형화 및 `where T: Trait` 바운드 위반 정적 차단(`E102`), ② 반환 참조가 입력 수명에서 유래함을 증명하고 지역/단명 참조 탈출을 막는 명시적 수명 `\'a` outlives 검사(`E103`), ③ `impl Trait for Type`의 인자 수·반환형·이펙트 부분집합 계약을 검증하고 `--leak-fail`에서 0바이트 누수로 동작하는 정적 타입 태그 `dyn Trait`(`E104`)입니다.',
              en: 'v7.0.0 Track C-1 upgrades the type system across three axes: (1) multi-pass Generics v2 with nested structs, cross-module monomorphization, and `where T: Trait` enforcement (`E102`); (2) explicit `\'a` lifetime outlives checking blocking local/short-lived reference escapes (`E103`); and (3) strict Trait contract validation paired with 0-leak static type-tag `dyn Trait` dispatch (`E104`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'v7_generics_lifetimes_dyn.sn',
            code: `trait Score {
  fn score(self: i64) -> i64 effects { pure };
}

struct FastNode { val: i64 }
impl Score for FastNode {
  fn score(self: i64) -> i64 effects { pure } {
    return self.val * 2;
  }
}

// 1) Generics v2 + where 바운드 검증 (미구현 타입 전달 시 E102)
fn eval_generic<T>(x: T) -> i64 where T: Score effects { pure } {
  return x.score();
}

// 2) 명시적 수명 'a outlives 검사 (지역 변수 &local 반환 시 E103)
fn pick_first<'a>(a: &'a i64, _b: &'a i64) -> &'a i64 effects { pure } {
  return a;
}

// 3) 0-Leak 정적 타입 태그 dyn Trait 동적 디스패치 (시그니처/이펙트 불일치 시 E104)
fn score_dyn(item: dyn Score) -> i64 effects { pure } {
  return item.score();
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'effects-contracts',
    category: 'language',
    badge: { ko: '이펙트 · 소유권 · SMT · 보안', en: 'Effects, Ownership, SMT & Security' },
    title: {
      ko: '능력 이펙트 · RAII 소유권 · SMT 계약 · 정보 흐름 보안',
      en: 'Capability Effects, RAII Ownership, SMT Contracts & Security Types'
    },
    summary: {
      ko: '함수 능력 이펙트 8종과 전파 규칙(`E47`), `let own`/`defer`/`region`/`move` Zero-Lifetime 소유권, 3-Hop 차분 그래프 SMT(`requires`/`ensures`/`invariant`), `Tainted`/`Secret`/`Trusted` 보안 타입과 Micro-TCB 감사를 상세히 정리합니다.',
      en: 'Comprehensive guide to all 8 capability effects and propagation (`E47`), `let own`/`defer`/`region`/`move` RAII ownership, 3-hop SMT contracts, `Tainted`/`Secret`/`Trusted` information-flow security, and Micro-TCB audits.'
    },
    keywords: [
      'effects',
      'pure',
      'smt',
      'requires',
      'ensures',
      'invariant',
      'cgo',
      'ownership',
      'let own',
      'defer',
      'region',
      'move',
      'tainted',
      'secret',
      'trusted',
      'verify',
      'E47',
      'E48',
      'E71',
      'E72',
      'E73',
      'E74',
      'E81',
      'E82'
    ],
    sections: [
      {
        id: 'capability-effects',
        title: { ko: '능력 이펙트 8종 & 전파 규칙 (`E47`)', en: 'The 8 Capability Effects & Propagation Rules (`E47`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 Synapse 함수는 수행할 수 있는 부작용을 시그니처에 명시합니다(`effects` 절을 생략하면 기본값은 `effects { pure }`). 호출 대상 함수나 내장 함수가 요구하는 이펙트 비트가 현재 함수에 선언되어 있지 않으면 컴파일 타임에 즉시 `E47` (`SN-EFF-001`) 오류가 발생합니다. 예를 들어 `ui_dom_mount_str`처럼 내부에서 커스텀 태그 vtable 콜백을 호출하는 표준 라이브러리 함수는 `effects { ffi, mem }`을 요구하므로, 이를 호출하는 상위 함수와 `main()`에도 `ffi, mem`이 포함되어야 합니다.',
              en: 'Every Synapse function declares its allowed side effects (omitting `effects` defaults to `effects { pure }`). Calling any callee or builtin whose effect mask is not a subset of the caller’s fails at compile time with `E47` (`SN-EFF-001`). For instance, `ui_dom_mount_str` invokes custom tag vtable callbacks (`effects { ffi, mem }`), so callers and `main()` must also declare `ffi, mem`.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이펙트', en: 'Effect' } },
              { label: { ko: '비트', en: 'Bit' }, align: 'center' },
              { label: { ko: '허용 연산 & 대표 표준 모듈', en: 'Permitted Operations & Key Modules' } }
            ],
            rows: [
              ['pure', '1', { ko: '부작용 없음 (결정론 수학·비트 연산·`std.math`, `std.float`, `std.f128`)', en: 'No side effects (pure math, bitwise ops, `std.math`, `std.float`, `std.f128`)' }],
              ['io', '2', { ko: '`print_i64`, `print_i32`, `sys_write_buf`, `sys_read_stdin`, `sys_time_ms`, `cli_arg_copy`, `std.env`', en: '`print_i64`, `print_i32`, `sys_write_buf`, `sys_read_stdin`, `sys_time_ms`, `cli_arg_copy`, `std.env`' }],
              ['fs_read', '4', { ko: '`fs_read_bytes`, `std.snn_md` / `std.snn_jev` 파일 로드', en: '`fs_read_bytes`, `std.snn_md` / `std.snn_jev` file loading' }],
              ['fs_write', '8', { ko: '`fs_write_bytes`, `fs_mkdir`, `fs_remove`, `fs_rename`, `std.snn_md` 바이너리 출력', en: '`fs_write_bytes`, `fs_mkdir`, `fs_remove`, `fs_rename`, `std.snn_md` binary emit' }],
              ['shell', '16', { ko: '`proc_run` 외부 프로세스 실행 (`Tainted` 입력 차단)', en: '`proc_run` external subprocess execution (blocks `Tainted`)' }],
              ['ffi', '32', { ko: '`extern "C"`, `dll_open`/`dll_sym`/`dll_call*`, `std.net`/`std.https`/`std.thread`/`std.audio`, `std.ui_dom` 커스텀 태그 마운트', en: '`extern "C"`, dynamic DLL calls, `std.net`/`std.https`/`std.thread`/`std.audio`, `std.ui_dom` custom tag mount' }],
              ['mem', '64', { ko: '`mem_alloc`/`mem_free`, `mem_get_*`/`mem_set_*`, `region`, `std.vec`/`std.map`/`std.str`/`std.island` Tier 1·2·4, 원자/SIMD', en: '`mem_alloc`/`mem_free`, raw memory access, `region`, `std.vec`/`std.map`/`std.island` Tier 1/2/4, atomics/SIMD' }],
              ['gc', '128', { ko: 'OWN-ISLAND Tier 3 순환 Side-Bitmap Micro-GC (`cslab_*`, `gcdom_*`, 누락 시 `E92`)', en: 'OWN-ISLAND Tier 3 cyclic Side-Bitmap Micro-GC (`cslab_*`, `gcdom_*`; `E92` if missing)' }]
            ]
          }
        ]
      },
      {
        id: 'raii-ownership-region',
        title: { ko: 'Zero-Lifetime 소유권 (`let own` · `move` · `defer` · `region`)', en: 'Zero-Lifetime Ownership (`let own`, `move`, `defer`, `region`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse는 복잡한 라이프타임 어노테이션 없이 4가지 직관적인 결정론 정리 도구로 메모리 누수와 이중 해제를 방지합니다. 함수 종료나 조기 `return` 시 등록된 `let own`·`defer`·`region`은 **LIFO(역순)**으로 자동 실행됩니다.',
              en: 'Synapse prevents leaks and double-frees without lifetime annotations using four deterministic cleanup constructs. On function exit or early `return`, all registered `let own`, `defer`, and `region` cleanups run in **LIFO (reverse) order**.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'raii_defer_region.sn',
            code: `struct Handle {
  ptr: i64,
}

impl Handle {
  pub fn drop(self: Handle) -> i64 effects { mem } {
    if self.ptr != 0 { mem_free(self.ptr); }
    return 0;
  }
}

pub fn demo_raii() -> i64 effects { mem } {
  // 1) let own: 스코프 종료 시 자동 해제 (구조체면 커스텀 drop 호출, 포인터면 mem_free)
  let own raw = mem_alloc(64);
  mem_set_i64(raw, 0, 10);

  // 2) move(x): 소유권 이전 — 이후 raw 재사용 시 E48 컴파일 오류!
  let own moved = move(raw);
  let v1 = mem_get_i64(moved, 0);

  // 3) defer { ... }: 어떤 return 경로로 빠져나가든 역순 실행 보장
  let tmp = mem_alloc(32);
  defer { mem_free(tmp); }
  mem_set_i64(tmp, 0, 12);

  // 4) region r(cap) { ... }: 임시 범프 아레나, 블록 탈출 시 O(1) 일괄 해제
  let mut v2 = 0;
  region scratch(4096) {
    let p = scratch.alloc(64);
    mem_set_i64(p, 0, 20);
    v2 = mem_get_i64(p, 0);
  }

  return v1 + mem_get_i64(tmp, 0) + v2; // 42
}`
          }
        ]
      },
      {
        id: 'smt-and-cgo',
        title: { ko: '3-Hop SMT 계약 (`requires` / `ensures` / `invariant`) & CGO', en: '3-Hop SMT Contracts (`requires` / `ensures` / `invariant`) & CGO' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_verify_smt.sn`은 구간 해석(interval arithmetic)과 Bellman-Ford 3-Hop 희소 차분 그래프(`x - y <= c`)를 결합해 함수 사전조건(`requires`), 사후조건(`ensures`, 반환값 키워드 `result`), 루프 불변식(`while cond invariant { ... }`), 변수 기반 0 나눗셈(`E71`)을 정적으로 증명합니다. `snc verify --strict` 모드에서는 증명되지 않은 계약(`E72`/`E73`/`E74`)을 Fail-Closed로 거부합니다.',
              en: '`snc_verify_smt.sn` combines interval arithmetic with a 3-hop Bellman-Ford sparse difference graph (`x - y <= c`) to prove `requires` preconditions, `ensures` postconditions (using `result`), `while cond invariant { ... }` loop invariants, and zero-division freedom (`E71`). Pass `--strict` to `snc verify` for Fail-Closed proof enforcement (`E72`/`E73`/`E74`).'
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
}

fn safe_avg(total: i64, count: i64) -> i64
  requires { total >= 0 && count > 0 }
  ensures { result >= 0 }
  effects { pure }
{
  // count > 0 이 정적으로 증명되어 CGO가 런타임 0-나눗셈 분기를 제거
  return total / count;
}`
          }
        ]
      },
      {
        id: 'taint-secret-tcb',
        title: { ko: '정보 흐름 보안 (`Tainted` / `Secret` / `Trusted`) & Micro-TCB 감사', en: 'Information-Flow Security (`Tainted`/`Secret`/`Trusted`) & Micro-TCB' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '외부 입력(`Tainted<T>`)은 살균기(`sanitize_i32` 또는 `std.sanitize` 모듈)를 거쳐 `Trusted<T>`로 승격하기 전까지 `print_i64`, `sys_write_buf`, `fs_write_bytes`, `proc_run`, `extern "C"` 등 민감 싱크에 전달할 수 없습니다(`E81`). 비밀번호·토큰(`Secret<T>`)은 표준출력/로그 싱크 유출이 정적으로 차단됩니다(`E82`).',
              en: 'Untrusted inputs (`Tainted<T>`) cannot reach sensitive sinks (`print_i64`, `sys_write_buf`, `fs_write_bytes`, `proc_run`, `extern "C"`) until promoted to `Trusted<T>` via `sanitize_i32` or `std.sanitize` (`E81`). Sensitive credentials (`Secret<T>`) are blocked from stdout/log sinks (`E82`).'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Micro-TCB Audit Verdict',
            code: `# 독립 Micro-TCB 정적 감사 + 기계 판독 가능 판정서 JSON 생성
snc verify src\\app.sn --strict --forbid-unsafe --emit-verdict out\\verdict.json`
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: { ko: 'SMT 증명 통과 실전 요령 (`--strict` Fail-Closed 대응)', en: 'Practical Tips for Passing `--strict` SMT Proofs' },
            body: {
              ko: '`snc verify --strict`는 구간 해석 + 3-Hop 차분 그래프(`x - y <= c`)로 증명할 수 없는 계약을 Fail-Closed로 거부합니다. ① `requires`에 상한과 하한을 함께 적으면(`n >= 0 && n <= 1000`) 산술 구간이 닫혀 사후조건(`ensures`) 증명이 쉬워집니다. ② 루프 누적 변수가 `ensures`에 등장하면 `while ... invariant { i >= 0 && acc >= 0 }`를 명시하세요. ③ 나눗셈 직전 `if d != 0` 가드 또는 `requires { d > 0 }`을 두면 `E71`이 해소되며, 나눗셈 결과에 `ensures` 범위를 증명할 때는 `clamp(a / b, 0, a)`로 구간을 명시하세요.',
              en: 'Under `--strict` Fail-Closed mode, bound both lower and upper intervals in `requires` (e.g. `n >= 0 && n <= 1000`), attach `invariant { ... }` to loops affecting `ensures`, guard divisors with `if d != 0` or `requires { d > 0 }` to clear `E71`, and wrap division results in `clamp(a / b, 0, a)` when proving postcondition bounds.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'error-handling',
    category: 'language',
    badge: { ko: '오류 처리 · 패닉 · 크래시 추적', en: 'Error Handling, Panic & Backtrace' },
    title: {
      ko: '오류 처리: Result · Option · ? 전파 · 패닉 백트레이스',
      en: 'Error Handling: Result, Option, ? Propagation & Panic Backtrace'
    },
    summary: {
      ko: '복구 가능한 오류(`enum` 결과 타입, `std.result`, `std.option`, `?` 조기 반환)와 복구 불가능한 불변식 위반(`panic`/`assert` 16-프레임 백트레이스 + `exit 101` vs VM `E_VM_PANIC 113`)의 설계 기준과 실전 패턴을 정리합니다.',
      en: 'Practical patterns distinguishing recoverable errors (`enum`, `std.result`, `std.option`, `?` early return) from unrecoverable invariant violations (`panic`/`assert` 16-frame native backtrace with exit `101` vs VM `E_VM_PANIC 113`).'
    },
    keywords: ['result', 'option', 'ok', 'err', 'panic', 'assert', 'backtrace', 'snc trace', 'error handling', '예외', '에러'],
    sections: [
      {
        id: 'error-strategy-table',
        title: { ko: '상황별 오류 처리 전략 선택 표', en: 'Choosing the Right Error Strategy' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '패턴', en: 'Pattern' } },
              { label: { ko: '권장 상황', en: 'Best For' } },
              { label: { ko: '비용 & 특징', en: 'Cost & Characteristics' } }
            ],
            rows: [
              ['정수 상태 코드 (`0 = OK`, `< 0` 실패)', { ko: '저수준 I/O, FFI 래퍼, 48kHz 무할당 오디오 콜백', en: 'Low-level I/O, FFI wrappers, zero-alloc 48kHz audio callbacks' }, { ko: '힙 할당 0회, 레지스터 1개 반환 (`fs_read_bytes`, `ring_try_push`)', en: 'Zero heap allocs, single-register return (`fs_read_bytes`, `ring_try_push`)' }],
              ['`enum` / `std.option` / `std.result`', { ko: '도메인 파서, 설정 검증, 비즈니스 로직 오류 분기', en: 'Parsers, config validation, domain error branching' }, { ko: '`match` 망라성 검사(`E83`)로 오류 처리 누락을 컴파일 타임 차단', en: 'Compile-time exhaustiveness (`E83`) guarantees every error case is handled' }],
              ['`assert(cond)` / `panic(msg)`', { ko: '내부 불변식 위반, 도달 불가 코드, 테스트 실패', en: 'Internal invariant violations, unreachable paths, test assertions' }, { ko: '즉시 중단 + 최대 16-프레임 백트레이스(AOT `exit 101` / VM `113`)', en: 'Immediate abort + 16-frame backtrace (AOT `exit 101` / VM `113`)' }]
            ]
          }
        ]
      },
      {
        id: 'recoverable-errors',
        title: { ko: '복구 가능한 오류 (`enum` / `std.result` / `std.option`)', en: 'Recoverable Errors (`enum`, `std.result`, `std.option`)' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recoverable.sn',
            code: `use std.option;
use std.result;

enum ParseRes {
  OkVal(i64),
  ErrBadRange(i64),
}

fn parse_port(p: i64) -> ParseRes effects { mem } {
  if p < 1 || p > 65535 {
    return ParseRes::ErrBadRange(p);
  }
  return ParseRes::OkVal(p);
}

pub fn resolve_port(input: i64) -> i64 effects { mem } {
  let mut port = 8080;
  match parse_port(input) {
    ParseRes::OkVal(v) => { port = v; },
    ParseRes::ErrBadRange(_) => { port = 8080; },
  }

  // std.option / std.result 태그드 헬퍼 활용 예
  let opt = opt_some(port);
  let final_port = opt_unwrap_or(opt, 8080);
  opt_free(opt);
  return final_port;
}`
          }
        ]
      },
      {
        id: 'panic-and-backtrace',
        title: { ko: '복구 불가 불변식 위반 (`panic` / `assert` & `snc trace`)', en: 'Unrecoverable Invariants (`panic`/`assert` & `snc trace`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '네이티브 x86-64/ARM64 바이너리는 `panic("reason")` 또는 `assert(cond)` 실패 시 RBP/X29 프레임 포인터 체인을 최대 16단계 역추적해 파일·줄 번호·RVA 주소를 stderr에 출력하고 종료 코드 **`101`**로 종료합니다. 바이트코드 VM(`--vm`)에서는 프로세스를 죽이지 않고 `E_VM_PANIC (113)`과 심볼릭 콜스택을 반환합니다.',
              en: 'Native x86-64/ARM64 binaries unwind up to 16 RBP/X29 frame-pointer frames on `panic("reason")` or failed `assert(cond)`, printing file/line/RVA info to stderr and exiting with code **`101`**. In `--vm`, the interpreter traps safely with `E_VM_PANIC (113)` and a symbolic call stack.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Symbolizing Native Crash RVA',
            code: `# 1) --debug 플래그로 빌드해 .snc.dbg / DWARF v5 / PDB 심볼 생성
snc build src\\app.sn --release --debug -o out\\app.exe

# 2) 크래시 백트레이스의 RVA 주소를 원본 .sn 파일·줄 번호로 역매핑
snc trace out\\app.snc.dbg 0x14A0`
          }
        ]
      }
    ]
  },
  {
    slug: 'provide-pbt-concurrency-derive',
    category: 'language',
    badge: { ko: '테스트 · 검증 · 동시성 · 파생 매크로', en: 'Testing, PBT, Concurrency & Derives' },
    title: {
      ko: '`provide` 모킹 · CEGAR 자동 축소 PBT · 구조적 동시성 · `#[derive(Json, Cli, SqlRow)]`',
      en: '`provide` Mocking, CEGAR Shrinking PBT, Structured Concurrency & `#[derive(Json, Cli, SqlRow)]`'
    },
    summary: {
      ko: '전역 상태 없이 OS/파일/시계/HTTP 의존성을 교체하는 RAII `provide` 문법, 반례 자동 축소와 CEGAR 경계 힌트를 출력하는 `std.prop`·`b5:` 인과 테스트 캐시·SMT Witness, 결정론적 구조적 동시성(`race`/`timeout`/`fut_scope_*`), 선언적 `#[derive(Json, Cli, SqlRow)]`를 총정리합니다.',
      en: 'Complete guide to RAII `provide` service mocking, auto-shrinking CEGAR Property-Based Testing (`std.prop`, `b5:` incremental cache, SMT counterexample witnesses), structured concurrency (`race`, `timeout`, `fut_scope_*`, deterministic ticks), and declarative `#[derive(Json, Cli, SqlRow)]`.'
    },
    keywords: [
      'provide',
      'mock',
      'memfs',
      'mockclock',
      'httploopback',
      'pbt',
      'prop',
      'shrinking',
      'cegar',
      'smt witness',
      'b5',
      'incremental',
      'race',
      'timeout',
      'fut_scope',
      'deterministic',
      'derive',
      'json',
      'cli',
      'sqlrow',
      '모킹',
      '속성 테스트',
      '동시성'
    ],
    sections: [
      {
        id: 'provide-raii-mocking',
        title: { ko: 'RAII `provide` 이펙트/서비스 모킹 (`std.provide`)', en: 'RAII `provide` Effect & Service Mocking (`std.provide`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`provide` 블록은 전역 가변 상태 없이 파일시스템(`MemFs`), 시간(`MockClock`), HTTP(`HttpLoopback` · `loopback_register_method` · `svc_http_post` · `prov_set_http_live_hook`), 사용자 슬롯(`Custom`)을 지역 스코프 단위로 주입하고 블록 종료 또는 조기 `return` 시 RAII로 자동 해제합니다. `provide inner from parent { ... }` 형태로 부모 환경을 상속하며 필요한 서비스만 부분 오버라이드할 수 있고, CLI `--mock-time <ms>`로 VM/AOT 시계까지 결정론적으로 고정할 수 있습니다.',
              en: 'A `provide` block injects scoped services (`MemFs`, `MockClock`, `HttpLoopback` with `loopback_register_method`/`svc_http_post`/`prov_set_http_live_hook`, `Custom`) with zero global mutable state and unwinds automatically on block exit or early `return`. Combine `provide inner from parent { ... }` with `--mock-time <ms>` for deterministic time across both AOT and `--vm --sandbox --leak-fail`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'provide_mock_demo.sn',
            code: `use std.provide;

pub fn check_service() -> i64 effects { io, fs_read, fs_write, mem, ffi } {
  let fs = memfs_new();
  memfs_put(fs, "/cfg.txt", "ready");

  provide env { MemFs(fs), MockClockAt(1700000000000) } {
    let t0 = svc_time_ms(env);
    provide inner from env { MockClockAt(1700000005000) } {
      let dt = svc_time_ms(inner) - t0; // 5000ms 결정론적 경과
      if svc_fs_exists(inner, "/cfg.txt") != 0 {
        return dt; // 조기 return 시 inner·env 자동 해제 (누수 0B)
      }
    }
  }
  return 0;
}`
          }
        ]
      },
      {
        id: 'cegar-pbt-and-smt-witness',
        title: { ko: 'CEGAR 자동 축소 PBT (`std.prop`) · `b5:` 인과 캐시 · SMT 구체 반례 Witness', en: 'CEGAR Shrinking PBT (`std.prop`), `b5:` Cache & SMT Concrete Witness' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc test`는 AOT와 `--vm` 모두에서 `fn test_<name>()`뿐 아니라 `fn prop_<name>(tape: i64) -> i32` 함수를 자동 스캔해 SplitMix64 결정론 테이프(`prop_i64`, `prop_bytes`)로 속성 테스트를 실행합니다. 실패가 발견되면 이진/경계 자동 축소(Shrinking)로 최소 반례와 구조화 경계 힌트(`prop_cegar_hint`, `cegar_hint: boundary(pass=..., fail=...)`) 및 재현 플래그(`--replay <seed>`)를 출력합니다. `--incremental` 옵션은 테스트 파일별 `.snc_cache/test_b5_<hash>.cache`에 전이적 `use` 그래프와 빌드 플래그 지문(`b5:`)을 저장해 다중 테스트 실행에서도 0ms `CACHED PASS`로 스킵하며, `snc verify --strict --emit-verdict <path>`는 구체 반례를 JSON `smtWitness` 필드로 함께 기록합니다.',
              en: '`snc test` (both AOT and `--vm`) auto-discovers `fn prop_<name>(tape: i64) -> i32` alongside `test_*`, running deterministic SplitMix64 (`prop_i64`, `prop_bytes`) tests with automatic shrinking, structured CEGAR hints (`prop_cegar_hint`), and `--replay <seed>`. Passing `--incremental` caches per-file `b5:` SHA-256 fingerprints under `.snc_cache/test_b5_<hash>.cache` for 0 ms multi-file cache hits, and `snc verify --strict --emit-verdict <path>` emits concrete counterexamples in the JSON `smtWitness` field.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'CEGAR PBT, b5 Cache & SMT Witness CLI',
            code: `# 1) test_* + prop_* 자동 스캔 (시드 및 케이스 수 지정)
snc test tests\\prop_shrink_test.sn --seed 42 --cases 200

# 2) 실패 시 자동 축소 + CEGAR 경계 힌트 출력 예시:
# [snc prop] FAIL prop_buggy_page | seed=0 | shrunk: 547 -> 1 | cegar_hint: boundary(pass=0, fail=1) | replay: --replay 0
snc test tests\\prop_shrink_test.sn --replay 0

# 3) b5: 전이적 내용 지문 기반 증분 테스트 캐시 (변경 없으면 0ms CACHED PASS)
snc test tests\\prop_shrink_test.sn --incremental

# 4) SMT 계약 검증 구체 반례 Witness 출력
# [snc verify] smt_witness: kind=requires line=5 counterexample=3 bound=10
snc verify src\\app.sn --strict`
          }
        ]
      },
      {
        id: 'structured-concurrency-sugar',
        title: { ko: '구조적 동시성 (`rt_tick` · `scope sc { ... }` · `race` · `timeout`)', en: 'Structured Concurrency (`rt_tick`, `scope sc { ... }`, `race`, `timeout`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.async_rt`는 OS 슬립 없이 가상 틱 단위로 100% 재현 가능한 `rt_new_deterministic(cap)`·`rt_tick(rt)`, 제한 틱 초과 시 자식을 즉시 취소·해제하는 `fut_timeout_ticks(child, max_ticks, fallback)`, 최대 64개 태스크를 묶는 `fut_scope_*` API를 제공합니다. 언어 문법 차원에서는 `async fn` 내부 논블로킹 `.await`로 전개되는 `race { a, b, ... }`·`timeout(ticks, fallback) { expr }`와 조기 `return` 시에도 `fut_scope_free(sc)`를 자동 보장하는 RAII `scope sc { ... }` 블록을 지원합니다.',
              en: '`std.async_rt` provides `rt_new_deterministic(cap)` & `rt_tick(rt)` for reproducible single-tick stepping, `fut_timeout_ticks(child, max_ticks, fallback)` with 0-leak cancellation, and `fut_scope_*` task scopes (up to 64 tasks). Language syntax supports non-blocking `.await` expansion for `race { a, b, ... }` and `timeout(ticks, fallback) { expr }` inside `async fn`, plus RAII `scope sc { ... }` blocks that guarantee `fut_scope_free(sc)` even on early `return`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'structured_concurrency_demo.sn',
            code: `use std.async_rt;

async fn fetch_part(delay_ticks: i64, val: i64) -> i64 effects { mem, ffi } {
  let x = fut_yield_n(delay_ticks, val).await;
  return x + 10;
}

pub fn run_concurrent() -> i64 effects { mem, ffi } {
  // 1) 다중 경합: 가장 빠른 태스크가 이기고 나머지는 즉시 취소(누수 0B)
  let fastest = race { fetch_part(12, 100), fetch_part(1, 42), fetch_part(8, 200) };

  // 2) 제한 틱 초과 시 fallback(-1) 반환 및 자식 Future 자동 해제
  let guarded = timeout(3, -1) { fetch_part(20, 999) };

  // 3) RAII 구조적 Scope: 블록 종료/조기 return 시 fut_scope_free(sc) 자동 호출 (누수 0B)
  let mut sum = 0;
  scope sc {
    fut_scope_spawn(sc, fetch_part(1, 10));
    fut_scope_spawn(sc, fetch_part(2, 20));
    sum = fut_scope_wait_all(sc);
  }
  return fastest + guarded + sum;
}`
          }
        ]
      },
      {
        id: 'declarative-derive-macros',
        title: { ko: '선언적 `#[derive(Json, Cli, SqlRow)]` 자동 코드 생성', en: 'Declarative `#[derive(Json, Cli, SqlRow)]` Code Generation' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '파생 속성', en: 'Derive Trait' } },
              { label: { ko: '자동 생성 함수', en: 'Generated Functions' } },
              { label: { ko: '특징', en: 'Details' } }
            ],
            rows: [
              ['`Json`', '`S_to_json(src, out, cap) -> len` · `S_from_json(buf, len) -> S`', { ko: '`i64`/`f64`/`bool`/`str` 4종 필드 완전 지원 · `std.json` 연동 0-복사 버퍼 직렬화', en: 'Supports `i64`/`f64`/`bool`/`str` fields with caller-owned `std.json` buffer serialization' }],
              ['`Cli`', '`S_from_cli() -> S` · `S_from_cli_str(cmd, len) -> S`', { ko: '외부 의존성 없이 `--field val` 및 `--field=val`(정수/실수/`bool`/`str`) 자동 파싱', en: 'Zero-dep parser supporting `--field val` and `--field=val` for `i64`, `f64`, `bool`, and `str`' }],
              ['`SqlRow`', '`S_sql_columns() -> str` · `S_to_row(src, row) -> n` · `S_from_row(row) -> S`', { ko: '컬럼 CSV 문자열 및 `i64`/`f64`/`bool`/`str` 무손실 행 버퍼 왕복 변환', en: 'Column CSV plus lossless `i64`/`f64`/`bool`/`str` row buffer marshaling' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'derive_demo.sn',
            code: `use std.json;

#[derive(Clone, PartialEq, Default, Json, Cli, SqlRow)]
pub struct ServerCfg {
  port: i64,
  workers: i64,
  rate: f64
}

pub fn roundtrip_cfg() -> i64 effects { mem } {
  let cfg = ServerCfg_from_cli_str("--port 8080 --workers=16 --rate 2.5", 35);
  let buf = mem_alloc(256);
  let len = ServerCfg_to_json(cfg, buf, 256);
  let back = ServerCfg_from_json(buf, len);
  let ok = ServerCfg_eq(cfg, back);
  mem_free(buf); mem_free(back); mem_free(cfg);
  return ok; // 1
}`
          }
        ]
      }
    ]
  }
];
