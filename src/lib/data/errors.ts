import type { ErrorCodeItem } from '../types/wiki';

export const ERROR_CODES: readonly ErrorCodeItem[] = [
  {
    code: 'E10',
    diagnosticId: 'SN-LEX-010',
    stage: 'lexer',
    summary: { ko: '토큰 버퍼 용량 초과', en: 'Token buffer overflow' },
    fix: {
      ko: '초대형 단일 파일을 논리적 모듈(`use`)로 분리하세요.',
      en: 'Split oversized single source files into smaller modules via `use`.'
    }
  },
  {
    code: 'E20',
    diagnosticId: 'SN-PARSE-020',
    stage: 'parser',
    summary: { ko: '예상치 못한 토큰 (구문 오류)', en: 'Unexpected token (syntax error)' },
    fix: {
      ko: '세미콜론(`;`), 중괄호(`{}`), 함수 시그니처(`-> T effects { ... }`)를 확인하세요.',
      en: 'Check semicolons (`;`), braces (`{}`), and function signatures (`-> T effects { ... }`).'
    }
  },
  {
    code: 'E30',
    diagnosticId: 'SN-SYM-030',
    stage: 'type',
    summary: { ko: '심볼 테이블 용량 초과 (8,192 한도)', en: 'Symbol table capacity exceeded (8,192 limit)' },
    fix: {
      ko: '미사용 전역 심볼을 정리하거나 모듈 경계를 분리하세요.',
      en: 'Prune unused global symbols or isolate build units.'
    }
  },
  {
    code: 'E31',
    diagnosticId: 'SN-LOC-031',
    stage: 'type',
    summary: { ko: '함수 지역 변수 상한 초과 (최대 1,024개)', en: 'Local variable limit exceeded (max 1,024)' },
    fix: {
      ko: '거대 함수를 작은 헬퍼 함수로 분할하세요.',
      en: 'Extract parts of the large function into smaller helper functions.'
    }
  },
  {
    code: 'E40',
    diagnosticId: 'SN-RES-040',
    stage: 'type',
    summary: { ko: '정의되지 않은 함수 또는 enum 변형', en: 'Undefined function or enum variant' },
    fix: {
      ko: '`use` 모듈 임포트 누락이나 오타, `pub` 공개 여부를 확인하세요.',
      en: 'Verify `use` imports, symbol spelling, and `pub` visibility.'
    }
  },
  {
    code: 'E41',
    diagnosticId: 'SN-RES-041',
    stage: 'type',
    summary: { ko: '정의되지 않은 변수 또는 구조체 필드', en: 'Undefined variable or struct field' },
    fix: {
      ko: '변수 스코프와 구조체 필드명을 확인하세요.',
      en: 'Verify variable scope and struct field name.'
    }
  },
  {
    code: 'E42',
    diagnosticId: 'SN-PARSE-042',
    stage: 'parser',
    summary: { ko: '예상치 못한 표현식 또는 루프 외부의 break/continue', en: 'Unexpected expression or invalid break/continue outside loop' },
    fix: {
      ko: '`break`/`continue`는 `while` 또는 `loop` 본문 내부에서만 사용하세요.',
      en: 'Use `break`/`continue` only inside a `while` or `loop` body.'
    }
  },
  {
    code: 'E43',
    diagnosticId: 'SN-ASSIGN-043',
    stage: 'type',
    summary: { ko: '정의되지 않은 대입 대상', en: 'Undefined assignment target' },
    fix: {
      ko: '변수를 먼저 `let mut x = ...;`로 선언하세요.',
      en: 'Declare the variable first with `let mut x = ...;`.'
    }
  },
  {
    code: 'E44',
    diagnosticId: 'SN-ARITY-044',
    stage: 'type',
    summary: { ko: '함수 인자 개수 불일치', en: 'Function argument count mismatch' },
    fix: {
      ko: '호출 인자 수를 함수 정의 파라미터 수와 맞추세요.',
      en: 'Match call argument count to the function signature.'
    }
  },
  {
    code: 'E45',
    diagnosticId: 'SN-MUT-001',
    stage: 'type',
    summary: { ko: '불변 변수에 재대입 불가', en: 'Cannot assign to immutable variable' },
    fix: {
      ko: '변경이 필요한 변수는 `let mut`으로 선언하세요.',
      en: 'Declare the binding with `let mut` if mutation is intended.'
    }
  },
  {
    code: 'E46',
    diagnosticId: 'SN-DIV0-001',
    stage: 'contract',
    summary: { ko: '0으로 나누기 또는 나머지 연산 시도', en: 'Division or modulo by zero' },
    fix: {
      ko: '나누기 전 `if d != 0` 가드 또는 `requires { d != 0 }` 계약을 추가하세요.',
      en: 'Add an `if d != 0` guard or a `requires { d != 0 }` precondition.'
    }
  },
  {
    code: 'E47',
    diagnosticId: 'SN-EFF-001',
    stage: 'effect',
    summary: { ko: '선언되지 않은 능력 이펙트 호출', en: 'Undeclared capability effect' },
    fix: {
      ko: '호출 함수의 `effects { ... }` 절에 필요한 이펙트(`io`, `fs_read`, `fs_write`, `shell`, `ffi`, `mem`, `gc` 등)를 명시하세요.',
      en: 'Declare the required capability (`io`, `fs_read`, `fs_write`, `shell`, `ffi`, `mem`, `gc`, etc.) in `effects { ... }`.'
    }
  },
  {
    code: 'E48',
    diagnosticId: 'SN-OWN-001',
    stage: 'ownership',
    summary: { ko: '이동(move) 또는 해제(drop) 후 사용 시도 (Use-After-Move)', en: 'Use after move or drop (Use-After-Move)' },
    fix: {
      ko: '소유권을 넘기기 전 `borrow(x)`로 빌리거나, 새 값을 재바인딩하세요.',
      en: 'Borrow via `borrow(x)` instead of moving, or rebind before reuse.'
    }
  },
  {
    code: 'E49',
    diagnosticId: 'SN-TYPE-001',
    stage: 'type',
    summary: { ko: '정적 타입 불일치', en: 'Static type mismatch' },
    fix: {
      ko: '`f64_from_i64`, `f64_to_i64` 등 명시적 변환 함수를 사용하세요.',
      en: 'Use explicit conversions such as `f64_from_i64` or `f64_to_i64`.'
    }
  },
  {
    code: 'E50',
    diagnosticId: 'SN-CG-050',
    stage: 'codegen',
    summary: { ko: '코드 생성 단계에서 미해결 라벨 발생', en: 'Unresolved codegen label' },
    fix: {
      ko: '`snc check --strict`로 먼저 제어 흐름 오류를 확인하세요.',
      en: 'Run `snc check --strict` to inspect control-flow diagnostics first.'
    }
  },
  {
    code: 'E66',
    diagnosticId: 'SN-FFI-066',
    stage: 'codegen',
    summary: { ko: '잘못된 extern 라이브러리 선언', en: 'Invalid extern library declaration' },
    fix: {
      ko: '`extern "C" from "kernel32.dll" { fn ...; }` 형식과 올바른 ABI 시그니처를 확인하세요.',
      en: 'Verify `extern "C" from "lib" { fn ...; }` syntax and ABI signatures.'
    }
  },
  {
    code: 'E67',
    diagnosticId: 'SN-FFI-067',
    stage: 'codegen',
    summary: { ko: 'extern 함수 개수 또는 파라미터 한도(>12) 초과', en: 'Extern function limit or arity (>12) exceeded' },
    fix: {
      ko: 'extern 파라미터가 12개를 넘으면 구조체 포인터로 묶어 전달하세요.',
      en: 'Pack >12 FFI arguments into a struct pointer.'
    }
  },
  {
    code: 'E71',
    diagnosticId: 'SN-DIV0-001',
    stage: 'contract',
    summary: { ko: '정적 SMT 분석에 의한 0 나눗셈 탐지', en: 'Static division by zero detected by SMT' },
    fix: {
      ko: '분모가 0이 아님을 SMT가 증명할 수 있도록 분기 가드나 계약을 추가하세요.',
      en: 'Provide a branch guard or `requires` contract proving the divisor is non-zero.'
    }
  },
  {
    code: 'E72',
    diagnosticId: 'SN-CONTRACT-001',
    stage: 'contract',
    summary: { ko: 'ensures 사후 조건 위반 또는 증명 실패', en: 'ensures postcondition violation or unproved' },
    fix: {
      ko: '모든 반환 경로가 `ensures` 조건을 만족하는지 확인하고 범위 가드를 보강하세요.',
      en: 'Ensure every return path satisfies `ensures` with provable bounds.'
    }
  },
  {
    code: 'E73',
    diagnosticId: 'SN-CONTRACT-002',
    stage: 'contract',
    summary: { ko: '호출 지점에서 requires 사전 조건 위반', en: 'requires precondition violation at call site' },
    fix: {
      ko: '호출 직전 인자 값이 피호출 함수의 `requires` 제약을 만족하도록 검증하세요.',
      en: 'Validate arguments before calling so the callee `requires` clause holds.'
    }
  },
  {
    code: 'E74',
    diagnosticId: 'SN-INV-001',
    stage: 'contract',
    summary: { ko: 'while 루프 불변식(invariant) 위반 또는 미증명', en: 'while loop invariant violation or unproved' },
    fix: {
      ko: '루프 진입 전 초기값과 본문 갱신이 `invariant { ... }` 조건을 보존하도록 보강하세요.',
      en: 'Ensure loop entry state and body updates preserve the `invariant { ... }` clause.'
    }
  },
  {
    code: 'E75',
    diagnosticId: 'SN-TOTAL-001',
    stage: 'contract',
    summary: { ko: '#[never_panics] 함수 계약 위반 (panic/assert, 미증명 나눗셈, 비보장 호출)', en: '#[never_panics] violation (panic/assert, unproven division, or non-never_panics callee)' },
    fix: {
      ko: '`panic`/`assert`를 제거하고 분모가 0이 아님을 `requires`/`prove`로 증명하며 `#[never_panics]` 함수만 호출하세요.',
      en: 'Remove `panic`/`assert`, prove divisors non-zero via `requires`/`prove`, and call only `#[never_panics]` functions.'
    }
  },
  {
    code: 'E76',
    diagnosticId: 'SN-TOTAL-002',
    stage: 'contract',
    summary: { ko: '#[total] 전체성 위반 (허용 외 이펙트, 무한 루프, 종료 척도 미증명)', en: '#[total] totality violation (forbidden effect, unbounded loop, or unproven termination)' },
    fix: {
      ko: 'IO/FS/Shell/FFI 이펙트와 `loop`를 제거하고 `while ... decreases { ... }` 또는 감소 재귀로 종료성을 증명하세요.',
      en: 'Remove IO/FS/Shell/FFI effects and `loop`, and prove termination with `while ... decreases { ... }` or decreasing recursion.'
    }
  },
  {
    code: 'E77',
    diagnosticId: 'SN-PROVE-001',
    stage: 'contract',
    summary: { ko: 'prove { ... } 정적 보조정리(Lemma) 증명 실패', en: 'prove { ... } static lemma could not be proved' },
    fix: {
      ko: '`snc verify --json`의 `knownFacts`와 `suggestedContract`를 확인해 `requires`나 분기 가드를 보강하세요.',
      en: 'Inspect `knownFacts` and `suggestedContract` via `snc verify --json` and add the missing guard or `requires`.'
    }
  },
  {
    code: 'E81',
    diagnosticId: 'SN-TAINT-001',
    stage: 'security',
    summary: { ko: '비신뢰 Tainted 값이 살균(sanitize) 없이 민감 싱크로 유입', en: 'Tainted value flows to sensitive sink without sanitization' },
    fix: {
      ko: '`std/sanitize.sn`의 검증·살균 함수를 거쳐 `Trusted` 값으로 승격하세요.',
      en: 'Pass the value through `std/sanitize.sn` before reaching a sink.'
    }
  },
  {
    code: 'E82',
    diagnosticId: 'SN-SECRET-001',
    stage: 'security',
    summary: { ko: '기밀 Secret 값이 출력/로그 싱크로 유출 시도', en: 'Secret value flows to output or log sink' },
    fix: {
      ko: '`Secret` 값은 로깅·표준출력으로 내보내지 말고 해시/마스킹 처리하세요.',
      en: 'Never print or log `Secret` values; hash or redact first.'
    }
  },
  {
    code: 'E83',
    diagnosticId: 'SN-MATCH-001',
    stage: 'type',
    summary: { ko: '비망라적 enum match (누락된 변형 또는 `_` 부재)', en: 'Non-exhaustive enum match (missing variant or `_`)' },
    fix: {
      ko: '모든 enum 변형 암(arm)을 처리하거나 와일드카드 `_ => ...` 분기를 추가하세요.',
      en: 'Handle all enum variants explicitly or add a `_ => ...` arm.'
    }
  },
  {
    code: 'E84',
    diagnosticId: 'SN-TRAIT-001',
    stage: 'type',
    summary: { ko: 'impl 블록에 필수 트레이트 메서드 누락', en: 'impl missing required trait method' },
    fix: {
      ko: '트레이트에 정의된 모든 필수 메서드 시그니처를 `impl`에 구현하세요.',
      en: 'Implement every required trait method inside the `impl` block.'
    }
  },
  {
    code: 'E86',
    diagnosticId: 'SN-UNSAFE-001',
    stage: 'security',
    summary: { ko: '--forbid-unsafe 정책에서 unsafe 블록 사용 금지', en: 'unsafe block forbidden under --forbid-unsafe policy' },
    fix: {
      ko: '`unsafe { ... }` 블록을 제거하고 안전한 `OWN-ISLAND` 또는 표준 라이브러리 API로 대체하세요.',
      en: 'Remove the `unsafe { ... }` block and use safe OWN-ISLAND or standard library APIs.'
    }
  },
  {
    code: 'E87',
    diagnosticId: 'SN-ASYNC-001',
    stage: 'ownership',
    summary: { ko: 'borrow 참조가 .await 중단점을 넘어 생존 불가', en: 'Borrow cannot live across .await suspension point' },
    fix: {
      ko: '`.await` 전에 필요한 값을 복사/소유 형태로 추출하고 참조 스코프를 종료하세요.',
      en: 'End the borrow scope or clone/own the needed value before `.await`.'
    }
  },
  {
    code: 'E88',
    diagnosticId: 'SN-CT-001',
    stage: 'security',
    summary: { ko: '기밀 Secret<T> 값이 분기·인덱스·가변시간 나눗셈에 유입 (타이밍 부채널)', en: 'Secret<T> value used in branch, memory index, or variable-time division (timing side-channel)' },
    fix: {
      ko: '비밀값 의존 분기/인덱싱/나눗셈 대신 상수-시간 비트마스크 선택 연산을 사용하세요 (`--check-ct` VM 종료 코드 114).',
      en: 'Replace secret-dependent branches, indexing, or division with constant-time bitwise masks (`--check-ct` VM exit 114).'
    }
  },
  {
    code: 'E89',
    diagnosticId: 'SN-DEADLOCK-001',
    stage: 'contract',
    summary: { ko: '계층 락(Leveled Lock) 획득 순서 역전 (정적 데드락 위험)', en: 'Leveled lock acquisition order violation (static deadlock risk)' },
    fix: {
      ko: '`lock_acquire_level(mtx, LEVEL)` 호출은 항상 현재 보유 최상위 레벨보다 엄격히 작은 상수 레벨로 획득하세요.',
      en: 'Always call `lock_acquire_level(mtx, LEVEL)` with a constant level strictly less than the currently held top level.'
    }
  },
  {
    code: 'E90',
    diagnosticId: 'E_OWN_ISLAND_ESCAPE',
    stage: 'island',
    summary: { ko: '단명 island 포인터가 외부 스코프로 탈출 시도', en: 'Short-lived island pointer escapes outer scope' },
    fix: {
      ko: '포인터 대신 값 복사, `island_freeze()` 동결 스냅샷 반환, 또는 외부 아일랜드에 할당하세요.',
      en: 'Return a copied value, a frozen snapshot (`island_freeze()`), or allocate in an outer island.'
    }
  },
  {
    code: 'E91',
    diagnosticId: 'E_OWN_FROZEN_MUTATE',
    stage: 'island',
    summary: { ko: '동결된(Frozen) 아일랜드 내부 수정 또는 할당 금지', en: 'Cannot mutate or allocate inside frozen island' },
    fix: {
      ko: '모든 쓰기 작업을 완료한 뒤 마지막에 `island_freeze(isl)`를 호출하세요.',
      en: 'Finish all allocations and mutations before calling `island_freeze(isl)`.'
    }
  },
  {
    code: 'E92',
    diagnosticId: 'E_OWN_GC_EFFECT_MISSING',
    stage: 'island',
    summary: { ko: '순환 Micro-GC(Tier 3) 사용 시 effects { gc } 선언 누락', en: 'Cyclic GC requires effects { gc }' },
    fix: {
      ko: '함수 시그니처에 `effects { mem, gc }`를 명시해 순환 힙 사용을 격리·공개하세요.',
      en: 'Add `gc` to the function signature (`effects { mem, gc }`).'
    }
  },
  {
    code: 'E93',
    diagnosticId: 'E_OWN_GC_LEAK_TO_OWN',
    stage: 'island',
    summary: { ko: '원시 GC 포인터가 own 소유 객체나 타 스레드로 탈출 불가', en: 'Raw GC pointer cannot escape into own or another thread' },
    fix: {
      ko: '64비트 세대 핸들(`cslab` / `gcdom`)을 사용하거나 동결 아일랜드로 직렬화하세요.',
      en: 'Keep references as 64-bit generational handles (`cslab`/`gcdom`) or serialize into a Frozen Island.'
    }
  },
  {
    code: 'E94',
    diagnosticId: 'E_OWN_FBIP_NOT_UNIQUE',
    stage: 'island',
    summary: { ko: '@fbip 함수는 정적 유일 소유(own) 파라미터가 필수', en: '@fbip function requires statically unique owned parameter' },
    fix: {
      ko: '호출 측에서 유일 소유 바인딩(`let own`)을 전달해 제자리 재사용을 증명하세요.',
      en: 'Pass a statically unique `let own` binding so in-place reuse is sound.'
    }
  },
  {
    code: 'E95',
    diagnosticId: 'E_OWN_CYCLIC_IN_ACYCLIC',
    stage: 'island',
    summary: { ko: '@acyclic 구조체 내부에 순환 타입 간선 포함 불가', en: '@acyclic struct contains cyclic type edge' },
    fix: {
      ko: '순환 참조가 필요하면 `@acyclic`을 제거하고 Tier 2 `island` 또는 Tier 3 `cslab`/`gcdom`을 사용하세요.',
      en: 'Remove `@acyclic` and manage cycles in Tier 2 `island` or Tier 3 `cslab`/`gcdom`.'
    }
  },
  {
    code: 'E96',
    diagnosticId: 'SN-LIMIT-001',
    stage: 'codegen',
    summary: { ko: '함수 파라미터 상한(>16개) 초과', en: 'Function parameter limit (>16) exceeded' },
    fix: {
      ko: '함수는 최대 16개 파라미터(x86-64/ARM64/VM 완전 지원)를 제공합니다. 초과 시 설정 구조체로 묶으세요.',
      en: 'Functions support up to 16 parameters across x86-64, ARM64, and VM. Group extras into a config struct.'
    }
  },
  {
    code: 'E97',
    diagnosticId: 'SN-EFF-002',
    stage: 'effect',
    summary: { ko: '미처리 대수적 이펙트 또는 eff fn 외부에서 perform 호출', en: 'Unhandled algebraic effect or perform outside eff fn' },
    fix: {
      ko: '`perform E::op(...)`은 `eff fn ... effects { E }` 내부에서만 호출하고, 호출측에서 `handle { ... } with { E::op(..., k) => ... }`로 모든 이펙트를 처리하세요.',
      en: 'Call `perform E::op(...)` only inside an `eff fn ... effects { E }` and handle every declared effect with `handle { ... } with { ... }`.'
    }
  },
  {
    code: 'E98',
    diagnosticId: 'SN-EFF-003',
    stage: 'ownership',
    summary: { ko: 'borrow 참조가 perform 중단점을 넘어 생존 불가', en: 'Borrow cannot live across perform suspension point' },
    fix: {
      ko: '`perform` 전에 필요한 값을 복사하거나 소유 바인딩으로 추출해 차용 스코프를 종료하세요.',
      en: 'Copy or move the needed value and end the borrow scope before `perform`.'
    }
  },
  {
    code: 'E99',
    diagnosticId: 'SN-EFF-004',
    stage: 'effect',
    summary: { ko: '선형 연속체 k를 일반 resume()로 중복 재개 시도', en: 'Linear continuation k resumed multiple times' },
    fix: {
      ko: '백트래킹 등 다중 재개가 필요하면 명시적으로 `resume_clone(k, val)`을 사용하세요.',
      en: 'Use explicit `resume_clone(k, val)` when multi-shot backtracking resumption is intended.'
    }
  },
  {
    code: 'E100',
    diagnosticId: 'SN-CTFE-001',
    stage: 'effect',
    summary: { ko: 'const fn 컴파일 타임 평가(CTFE) 내부에서 비순수 이펙트(io/fs/shell/ffi/gc) 사용 금지', en: 'Impure effect disallowed inside const fn CTFE evaluation' },
    fix: {
      ko: '`const fn`은 `effects { pure }` 또는 로컬 `mem`만 허용합니다. 입출력/FFI/파일 접근을 제거하세요.',
      en: '`const fn` only permits `pure` or local `mem` effects. Remove I/O, filesystem, shell, or FFI operations.'
    }
  },
  {
    code: 'E101',
    diagnosticId: 'SN-CTFE-002',
    stage: 'codegen',
    summary: { ko: 'const fn CTFE 평가 중 트랩 발생 또는 스텝(2M)/메모리(4MiB)/테이블 크기 한도 초과', en: 'const fn CTFE trapped or exceeded step (2M) / memory (4 MiB) / table limit' },
    fix: {
      ko: '무한 루프·0 나눗셈·범위 초과를 점검하고 `const_table(N, f)`의 `N`이 `1..65536` 이내인지 확인하세요.',
      en: 'Check for infinite loops, division by zero, or OOB accesses, and ensure `const_table(N, f)` has `1 <= N <= 65536`.'
    }
  },
  {
    code: 'E102',
    diagnosticId: 'SN-GEN-001',
    stage: 'type',
    summary: { ko: '제네릭 where 트레이트 바운드 위반 (구현되지 않은 트레이트 타입 인자)', en: 'Generic where trait bound unsatisfied (type argument does not implement required trait)' },
    fix: {
      ko: '제네릭 호출·인스턴스화에 전달하는 구체 타입에 대해 `impl <Trait> for <Type>` 블록을 구현하세요.',
      en: 'Implement `impl <Trait> for <Type>` for the concrete type argument passed to the generic function or struct.'
    }
  },
  {
    code: 'E103',
    diagnosticId: 'SN-LIFE-001',
    stage: 'ownership',
    summary: { ko: '명시적 수명 \'a outlives 제약 위반 (단명 차용 또는 지역 참조 탈출)', en: 'Explicit lifetime \'a outlives violation (short-lived borrow or local reference escapes)' },
    fix: {
      ko: '반환 참조(`-> &\'a T`)는 입력 참조 매개변수 수명에서 유래해야 하며, 함수 지역 변수 참조(`&local`)나 단명 스코프 참조를 외부로 반환하지 마세요.',
      en: 'Ensure returned `-> &\'a T` references derive from input parameters outliving `\'a`, and never return references to locals or shorter-lived borrows.'
    }
  },
  {
    code: 'E104',
    diagnosticId: 'SN-TRAIT-002',
    stage: 'type',
    summary: { ko: '트레이트 impl 메서드 시그니처 불일치 (인자 수·반환형·이펙트 계약 위반)', en: 'Trait impl method signature mismatch (arity, return type, or effect contract violation)' },
    fix: {
      ko: '`impl Trait for Type` 메서드의 파라미터 수·반환 타입을 트레이트 정의와 일치시키고, 트레이트가 선언한 `effects { ... }`의 부분집합만 사용하세요.',
      en: 'Match the trait method parameter count and return type in `impl Trait for Type`, and keep declared `effects { ... }` within the trait contract.'
    }
  }
] as const;
