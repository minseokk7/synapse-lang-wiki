import type { LocalizedText } from '../types/wiki';

export interface PlaygroundPreset {
  readonly id: string;
  readonly label: LocalizedText;
  readonly description: LocalizedText;
  readonly defaultMode: 'run' | 'verify';
  readonly code: string;
  readonly fixCode?: string;
}

export const PLAYGROUND_PRESETS: readonly PlaygroundPreset[] = [
  {
    id: 'quickstart',
    label: { ko: '빠른 시작 · #[cfg(vm)]', en: 'Quickstart · #[cfg(vm)]' },
    description: {
      ko: '엔진 조건부 컴파일(#[cfg(vm)]/#[cfg(aot)]), let own 자동 해제, defer, 능력 이펙트 기본 예제',
      en: 'Engine conditional compilation (#[cfg(vm)]/#[cfg(aot)]), let own RAII cleanup, defer, and capability effects.'
    },
    defaultMode: 'run',
    code: `// 브라우저 WebAssembly 샌드박스에서 설치 없이 바로 실행됩니다!
#[cfg(vm)]
fn engine_name() -> str effects { pure } {
  return "synapse-wasm-vm";
}

#[cfg(aot)]
fn engine_name() -> str effects { pure } {
  return "synapse-aot-native";
}

fn sum_range(limit: i64) -> i64
  requires { limit >= 0 }
  ensures { result >= 0 }
  effects { pure }
{
  let mut acc = 0;
  let mut i = 1;
  while i <= limit invariant { i >= 1 && acc >= 0 } {
    acc = acc + i;
    i = i + 1;
  }
  return acc;
}

pub fn main() -> i64 effects { io, mem } {
  // let own 은 스코프 종료 시 RAII로 자동 해제됩니다 (--leak-fail 통과!)
  let own buf = mem_alloc(32);
  mem_set_i64(buf, 0, sum_range(100));

  println("Hello from Synapse Lang (Browser WASM)!");
  print_str("Engine: ");
  println(engine_name());
  print_str("sum(1..100) = ");
  print_i64(mem_get_i64(buf, 0));
  return 0;
}`
  },
  {
    id: 'v91-f128-parity',
    label: { ko: 'v9.1 106-bit F128 · 튜플 · 패턴 2.0 · FnMut', en: 'v9.1 106-bit F128 · Tuples · Pattern 2.0' },
    description: {
      ko: 'v9.1.0 브라우저 WASM 패리티: 34자리 _f128 리터럴·106-bit Double-Double F128 정밀 연산, 1급 튜플, 패턴 매칭 2.0(OR/범위/가드), 연산자·Display 오버로딩, FnMut 가변 캡처 및 1급 String을 브라우저에서 즉시 실행합니다.',
      en: 'v9.1.0 browser WASM parity: 34-digit _f128 literals & 106-bit Double-Double F128 math, first-class tuples, Pattern Matching 2.0 (OR/range/guard), operator & Display overloading, FnMut captures, and first-class String.'
    },
    defaultMode: 'run',
    code: `// Synapse Lang v9.1.0 — 106-bit F128 Quad-Precision & v9.1 WASM 패리티 쇼케이스
trait Scale {
  fn magnitude_sq(self: Self) -> i64 effects { pure };
  fn doubled(self: Self) -> i64 effects { pure } {
    return self.magnitude_sq() * 2;
  }
}

struct Vec2 { x: i64, y: i64 }

impl Scale for Vec2 {
  fn magnitude_sq(self: Vec2) -> i64 effects { pure } {
    return self.x * self.x + self.y * self.y;
  }
}

impl Add for Vec2 {
  fn add(self: Vec2, rhs: Vec2) -> Vec2 effects { pure } {
    return Vec2 { x: self.x + rhs.x, y: self.y + rhs.y };
  }
}

impl Display for Vec2 {
  fn fmt(self: Vec2) -> str effects { pure } {
    return f"({self.x}, {self.y})";
  }
}

pub fn main() -> i64 effects { io, mem } {
  // 1) 106-bit Double-Double F128 (f64는 1e16 + 1.0 - 1e16 == 0.0으로 소실되지만 F128은 정확히 1.0 유지!)
  let big = 10000000000000000.0_f128;
  let survived = (big + 1.0_f128) - big;
  assert((survived - 1.0_f128).abs().to_f64() < 1e-30);

  let pi = 3.1415926535897932384626433832795_f128;
  let sqrt2 = F128::from_i64(2).sqrt();
  assert((pi - F128::pi()).abs().to_f64() < 1e-30);
  assert((sqrt2 * sqrt2 - F128::from_i64(2)).abs().to_f64() < 1e-29);

  // 2) 1급 튜플 구조 분해 + 패턴 매칭 2.0 (OR / 범위 / 가드)
  let mut pair = (10, 32);
  pair.0 = 12;
  let (a, b) = pair;
  let tier = match a + b {
    1 | 2 => "tiny",
    40..=50 if a == 12 => "frontier-ok",
    _ => "other",
  };
  assert(tier == "frontier-ok");

  // 3) 연산자 오버로딩 + Display + 트레이트 기본 메서드 + FnMut 가변 캡처 + 1급 String
  let sum_v = Vec2 { x: 3, y: 4 } + Vec2 { x: 5, y: 6 };
  let mut acc = 0;
  let mut bump = |d: i64| { acc = acc + d; acc };
  assert(bump(sum_v.doubled()) == 328);
  let label = String::from("Synapse") + " v9.1.0";
  assert(label.contains("9.1.0"));

  println(f"{label} | tier={tier} | vec={sum_v}");
  println(f"F128 pi    = {pi}");
  println(f"F128 sqrt2 = {sqrt2}");
  println(f"F128 (1e16 + 1) - 1e16 = {survived}");
  return 0;
}`
  },
  {
    id: 'smt-security',
    label: { ko: 'SMT 계약 · Secret/Tainted', en: 'SMT · Secret/Tainted' },
    description: {
      ko: 'requires/ensures 계약 검증과 Tainted 살균 · Secret 출력 차단(E82) 테스트',
      en: 'Runtime & static contract checks with Tainted sanitization and Secret output isolation (E82).'
    },
    defaultMode: 'run',
    code: `use std.sanitize;

fn safe_ratio(total: i64, count: i64) -> i64
  requires { total >= 0 && count > 0 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return total / count;
}

fn handle_request(raw_id: Tainted<i64>, api_secret: Secret<i64>) -> i64 effects { io, mem } {
  // 1) Tainted 입력은 살균 함수를 거쳐 Trusted로 승격해야 합니다
  let clean_id: Trusted<i64> = sanitize_i32(raw_id, 1, 100);
  let ratio = safe_ratio(clean_id * 84, 2);

  // 2) 아래 줄의 주석을 풀고 실행하면 정적 보안 오류 E82(SN-SEC-002)가 즉시 차단합니다!
  // print_i64(api_secret);

  print_str("Verified safe_ratio = ");
  print_i64(ratio);
  return 0;
}

pub fn main() -> i64 effects { io, mem } {
  return handle_request(1, 987654321);
}`
  },
  {
    id: 'own-island',
    label: { ko: 'OWN-ISLAND · freeze()', en: 'OWN-ISLAND · freeze()' },
    description: {
      ko: 'Tier 2 Owned Island 순환 그래프 구축 + Tier 4 freeze() 동결 공유 + E91 정적 가드',
      en: 'Tier 2 Owned Island cyclic graph + Tier 4 freeze() read-only sharing + E91 compile-time guard.'
    },
    defaultMode: 'run',
    code: `use std.island;

pub fn main() -> i64 effects { io, mem } {
  let isl = island_new(8192);

  // 순환 고리 A -> B -> C -> A 구축 (헤더 오버헤드 0B)
  let a = island_alloc(isl, 24);
  let b = island_alloc(isl, 24);
  let c = island_alloc(isl, 24);

  mem_set_i64(a, 0, 100); mem_set_i64(a, 1, b);
  mem_set_i64(b, 0, 200); mem_set_i64(b, 1, c);
  mem_set_i64(c, 0, 300); mem_set_i64(c, 1, a);

  // Tier 4 동결: 이후 가변 할당 시도 시 컴파일 오류 E91 차단!
  freeze(isl);
  // 아래 줄 주석을 해제하면 E91 (E_OWN_FROZEN_MUTATE)이 발생합니다:
  // let illegal = island_alloc(isl, 16);

  let next_b = mem_get_i64(a, 1);
  let next_c = mem_get_i64(next_b, 1);
  let back_a = mem_get_i64(next_c, 1);
  assert(back_a == a);

  let total = mem_get_i64(a, 0) + mem_get_i64(next_b, 0) + mem_get_i64(next_c, 0);
  print_str("Frozen cyclic sum = ");
  print_i64(total);

  // 원자 참조 카운트 복제 및 O(1) 일괄 증발
  let shared = island_share_clone(isl);
  island_share_release(shared);
  island_share_release(isl);
  return 0;
}`
  },
  {
    id: 'sandbox-uaf',
    label: { ko: '샌드박스 트랩 (UAF 107)', en: 'Sandbox Trap (UAF 107)' },
    description: {
      ko: '지연 해제 격리 힙이 Use-After-Free(107)의 할당 줄·해제 줄을 정밀 탐지하는 데모',
      en: 'Demonstrates quarantined delayed-free heap catching Use-After-Free (107) with exact alloc/free lines.'
    },
    defaultMode: 'run',
    code: `// 세대 격리 힙 샌드박스 메모리 안전성 데모
// 실행 시 Use-After-Free(exitCode=107, E_VM_UAF)가 할당/해제 줄 번호와 함께 차단됩니다.
pub fn main() -> i64 effects { io, mem } {
  let ptr = mem_alloc(32);
  mem_set_i64(ptr, 0, 42);
  print_str("Before free: ");
  print_i64(mem_get_i64(ptr, 0));

  mem_free(ptr);

  // 이미 해제된 포인터 역참조 -> E_VM_UAF (107) 트랩 발생!
  // (이 줄을 제거하면 정상 종료 exit=0 됩니다)
  let bad = mem_get_i64(ptr, 0);
  print_i64(bad);
  return 0;
}`
  },
  {
    id: 'tco-closures',
    label: { ko: '5만 깊이 TCO · 클로저 · match', en: '50k TCO · Closures · match' },
    description: {
      ko: 'O(1) 꼬리 재귀 최적화(50,000 깊이), 렉시컬 캡처 클로저, enum/match 망라성 검증',
      en: 'O(1) tail-call recursion (50,000 depth), lexical capture closures, and exhaustive enum/match.'
    },
    defaultMode: 'run',
    code: `enum Op {
  Scale(i64),
  Shift(i64, i64),
  Reset,
}

fn tail_sum(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  // O(1) 꼬리 호출 최적화로 50,000 깊이도 스택 오버플로우 없이 실행
  return tail_sum(n - 1, acc + n);
}

fn apply_op(op: Op, base: i64) -> i64 effects { pure } {
  let mut out = 0;
  match op {
    Op::Scale(k) => { out = base * k; },
    Op::Shift(a, b) => { out = base + a + b; },
    Op::Reset => { out = 0; },
  }
  return out;
}

pub fn main() -> i64 effects { io } {
  let factor = 10;
  let bias = 7;
  let affine = |a, b| a * factor + b + bias;

  print_str("tail_sum(50000) = ");
  print_i64(tail_sum(50000, 0));

  print_str("closure affine(3, 5) = ");
  print_i64(affine(3, 5));

  print_str("match Op::Shift = ");
  print_i64(apply_op(Op::Shift(10, 20), 12));
  return 0;
}`
  },
  {
    id: 'snn-q16',
    label: { ko: 'Q16.16 SNN 뉴런 시뮬레이션', en: 'Q16.16 SNN Neuron Sim' },
    description: {
      ko: '부동소수점 오차 없는 순수 정수 Q16.16 결정론 LIF 스파이킹 뉴런 시뮬레이션',
      en: 'Bit-exact pure-integer Q16.16 deterministic LIF spiking neuron simulation.'
    },
    defaultMode: 'run',
    code: `// 순수 정수 Q16.16 결정론 LIF 스파이킹 뉴런 (1.0 = 65536)
const Q_ONE: i64 = 65536;
const DECAY_Q16: i64 = 52429;   // 0.80 in Q16.16
const THRESH_Q16: i64 = 65536;  // 1.00 firing threshold

fn lif_step(v_mem: i64, input_q16: i64) -> i64 effects { pure } {
  // 막전위 감쇠 + 입력 시냅스 전류 적분 (비트 시프트 결정론 연산)
  let decayed = sar(v_mem * DECAY_Q16, 16);
  return decayed + input_q16;
}

pub fn main() -> i64 effects { io } {
  let mut v = 0;
  let mut spikes = 0;
  let mut t = 0;

  while t < 16 {
    let input = if (t % 3) == 0 { 32768 } else { 19661 }; // 0.50 or 0.30
    v = lif_step(v, input);
    if v >= THRESH_Q16 {
      spikes = spikes + 1;
      v = v - THRESH_Q16; // soft reset
      print_str("SPIKE @ t=");
      print_i64(t);
    }
    t = t + 1;
  }

  print_str("Total Q16.16 spikes = ");
  print_i64(spikes);
  return 0;
}`
  },
  {
    id: 'snn-mdw-guard',
    label: { ko: '3-Channel SNN · 심볼릭 가드', en: '3-Channel SNN · Symbolic Guard' },
    description: {
      ko: '희소 Int8 시냅스 + 수상돌기 동시 발화(AND 게이트) + Channel C hard_false Fail-Closed 가드 결정론 데모',
      en: 'Deterministic demo of sparse Int8 synapses, dendritic AND coincidence gating, and Channel C fail-closed hard_false override.'
    },
    defaultMode: 'run',
    code: `// 3-Channel Hybrid SNN 결정론 시뮬레이터 (Q16.16: 1.0 = 65536)
const Q_ONE: i64 = 65536;
const HARD_FALSE_PROB: i64 = 39; // P ~= 0.0006 (Fail-Closed 강제 차단)

fn clamp_i64(v: i64, lo: i64, hi: i64) -> i64 effects { pure } {
  if v < lo { return lo; }
  if v > hi { return hi; }
  return v;
}

// Q16.16 piecewise-linear sigmoid 근사 (0.0 -> 32768)
fn q16_sigmoid(x_q16: i64) -> i64 effects { pure } {
  let clamped = clamp_i64(x_q16, -262144, 262144);
  return 32768 + sar(clamped, 3);
}

// Channel A(희소 시냅스) + Channel B(수상돌기 AND) + Channel C(심볼릭 가드)
fn eval_hybrid_policy(
  has_opened: i64,
  days_elapsed: i64,
  is_vip: i64,
  is_defective: i64
) -> i64 effects { pure } {
  // Channel C: 예외 정책은 hard_false 우선권으로 즉시 차단
  if is_vip != 0 || is_defective != 0 {
    return HARD_FALSE_PROB;
  }

  // Channel A: 희소 시냅스 가중합 (Q16.16)
  let mut score = 0;
  if has_opened != 0 { score = score + 65536; }
  if days_elapsed > 14 { score = score + 98304; }

  // Channel B: 비선형 수상돌기 AND 분지 (개봉 && 14일 초과 동시 발화)
  if has_opened != 0 && days_elapsed > 14 {
    score = score + 117965; // dendritic gain +1.80
  }

  return q16_sigmoid(score - 98304);
}

pub fn main() -> i64 effects { io } {
  let p_standard = eval_hybrid_policy(1, 25, 0, 0);
  let p_unopened = eval_hybrid_policy(0, 5, 0, 0);
  let p_vip_guard = eval_hybrid_policy(1, 25, 1, 0);

  print_str("Standard (opened, 25d) Q16 prob = ");
  print_i64(p_standard);
  print_str("Unopened (5d) Q16 prob = ");
  print_i64(p_unopened);
  print_str("VIP Guard hard_false Q16 prob = ");
  print_i64(p_vip_guard);
  return 0;
}`
  },
  {
    id: 'provide-algebra-pbt',
    label: { ko: 'provide 모킹 · DualQ16 · GF(2^8)', en: 'provide Mock · DualQ16 · GF(2^8)' },
    description: {
      ko: 'RAII provide(MemFs/MockClockAt) 모킹, DualQ16 자동미분, GF(2^8) 갈루아 역원, SplitMix64 prop_i64 통합 데모',
      en: 'RAII provide (MemFs/MockClockAt) mocking, DualQ16 forward-mode autodiff, GF(2^8) inverse, and deterministic prop_i64.'
    },
    defaultMode: 'run',
    code: `use std.provide;
use std.algebra;
use std.prop;

pub fn main() -> i64 effects { io, mem, fs_read } {
  // 1) 전역 상태 없는 RAII provide 모킹 + 중첩 오버라이드
  let fs = memfs_new();
  memfs_write_cstr(fs, "/cfg.txt", "ready");
  let mut dt = 0;
  provide env { MemFs(fs), MockClockAt(1700000000000) } {
    let t0 = svc_time_ms(env);
    provide inner from env { MockClockAt(1700000005000) } {
      dt = svc_time_ms(inner) - t0;
      assert(svc_fs_exists(inner, "/cfg.txt") == 1);
    }
  }
  memfs_free(fs);

  // 2) DualQ16 자동미분: f(x) = x^2 at x = 3 -> f(3)=9, f'(3)=6
  let x = dual_new(3 * 65536, 65536);
  let y = dual_mul(x, x);
  let f_val = dual_val(y) / 65536;
  let f_der = dual_deriv(y) / 65536;

  // 3) GF(2^8) 갈루아 체 역원 + 트로피컬/p-진 검증
  let inv = gf256_inv(83);
  assert(gf256_mul(83, inv) == 1);
  assert(trop_add(trop_mul(3, 4), 10) == 7);
  assert(padic_val_2(24) == 3);

  // 4) SplitMix64 결정론 속성 테이프
  let tape = prop_tape_new(42);
  let sample = prop_i64(tape, 100, 200);
  prop_tape_free(tape);

  print_i64(dt);     // provide dt(ms) = 5000
  print_i64(f_val);  // DualQ16 f(3) = 9
  print_i64(f_der);  // DualQ16 f'(3) = 6
  print_i64(inv);    // GF(2^8) inv(83) = 202
  print_i64(sample); // prop_i64(seed=42) in [100, 200]
  return 0;
}`
  },
  {
    id: 'formal-proof-locks',
    label: { ko: '증명(prove) · #[total] · 계층 락(E89)', en: 'prove · #[total] · Leveled Locks (E89)' },
    description: {
      ko: '정적 보조정리 prove, 종료성 증명 #[total] + decreases, 데드락 자유 계층 락(E89), 상수-시간 Secret(E88) 통합 데모',
      en: 'Static prove lemmas, #[total] + decreases termination, deadlock-free leveled locks (E89), and constant-time Secret<T> (E88).'
    },
    defaultMode: 'run',
    code: `use std.verify;

#[total]
fn triangular(n: i64) -> i64
  requires { n >= 0 }
  ensures { result >= 0 }
  effects { pure }
{
  let mut i = n;
  let mut acc = 0;
  while i > 0 invariant { acc >= 0 && i >= 0 } decreases { i } {
    acc = acc + i;
    i = i - 1;
  }
  prove { acc >= 0 };
  return acc;
}

// Secret<T> 분기/나눗셈/인덱싱 대신 상수-시간 비트마스크 선택 (E88 통과)
fn ct_select_mask(mask: Secret<i64>, a: i64, b: i64) -> i64 effects { pure } {
  return bit_or(bit_and(a, mask), bit_and(b, bit_xor(mask, -1)));
}

pub fn main() -> i64 effects { io, mem } {
  // 계층 락: 반드시 엄격 감소 레벨(10 -> 5)로만 획득해야 E89 정적 통과!
  let lk_outer = lock_new();
  let lk_inner = lock_new();
  lock_acquire_level(lk_outer, 10);
  lock_acquire_level(lk_inner, 5);

  let sum = triangular(20);
  let selected = ct_select_mask(-1, sum, 0);

  lock_release_level(lk_inner, 5);
  lock_release_level(lk_outer, 10);
  lock_free(lk_inner);
  lock_free(lk_outer);

  print_i64(selected); // triangular(20) proved = 210
  return 0;
}`
  },
  {
    id: 'v80-lts-showcase',
    label: { ko: 'v8.0 Final LTS · f"..." · if let · Trait/수명', en: 'v8.0 Final LTS · f"..." · if let · Traits' },
    description: {
      ko: 'v8.0.0 Final LTS 브라우저 WASM 패리티: f"..." 문자열 보간(Secret E82 자동 차단), 일반화 if let Enum::Variant, where Trait 바운드(E102), 명시적 수명 \'a(E103)을 설치 없이 실행합니다.',
      en: 'v8.0.0 Final LTS browser WASM parity: type-aware f"..." string interpolation (Secret E82 enforced), generalized if let Enum::Variant, where trait bounds (E102), and explicit \'a lifetimes (E103).'
    },
    defaultMode: 'run',
    code: `// Synapse Lang v8.0.0 Final LTS — 브라우저 WASM 패리티 쇼케이스
trait Score {
  fn points(self: Self) -> i64 effects { pure };
}

struct Task {
  weight: i64,
}

impl Score for Task {
  fn points(self: Task) -> i64 effects { pure } {
    return self.weight * 10;
  }
}

enum Metric {
  Empty,
  Ready(i64),
}

fn eval_score<T>(item: T) -> i64 where T: Score effects { pure } {
  return item.points();
}

fn pick_first<'a>(a: &'a i64, _b: &'a i64) -> &'a i64 effects { pure } {
  return a;
}

pub fn main() -> i64 effects { io, mem } {
  let t = Task { weight: 4 };
  let pts = eval_score(t);
  let m = Metric::Ready(pts + 2);

  let mut final_val = 0;
  if let Metric::Ready(v) = m {
    final_val = v;
  }

  let own msg = f"Synapse v8.0 LTS | score={final_val} (hex={final_val:x})";
  println(msg);
  print_i64(final_val);
  return 0;
}`
  },
  {
    id: 'v64-effects-ctfe',
    label: { ko: 'v7.0 대수적 이펙트 · CTFE · &mut', en: 'v7.0 Effects · CTFE · &mut' },
    description: {
      ko: '브라우저 WASM 패리티: for 범위 루프, const_table 룩업 테이블, &mut 참조 역참조, 1-shot 대수적 이펙트(perform/handle/resume) 통합 실행',
      en: 'Browser WASM parity: for range loops, const_table CTFE LUTs, &mut references, and 1-shot algebraic effects (perform/handle/resume).'
    },
    defaultMode: 'run',
    code: `// v7.0.0 브라우저 WASM 플레이그라운드 패리티 쇼케이스
const fn square_plus(n: i64) -> i64 effects { pure } {
  return n * n + 1;
}

const LUT: [i64; 5] = const_table(5, square_plus);

effect Yield {
  fn emit(v: i64) -> i64;
}

eff fn emit_lut_sum() -> i64 effects { Yield } {
  let mut acc = 0;
  for i in 0..5 {
    acc = acc + perform Yield::emit(LUT[i]);
  }
  return acc;
}

fn add_via_ref(dst: &mut i64, delta: i64) -> i64 effects { pure } {
  *dst = *dst + delta;
  return *dst;
}

pub fn main() -> i64 effects { io, mem } {
  let mut total = 0;
  let handled = handle { emit_lut_sum() } with {
    Yield::emit(v, k) => {
      total = total + v;
      resume(k, v * 2);
    }
  };
  let mut bonus = handled;
  add_via_ref(&mut bonus, total);

  // LUT = [1, 2, 5, 10, 17] (i = 0..4) -> total = 35, handled = 70, bonus = 105
  print_i64(total);
  print_i64(handled);
  print_i64(bonus);
  return 0;
}`
  },
  {
    id: 'security-ct-fix',
    label: { ko: '보안 진단 체험 (E82 · 원클릭 수정)', en: 'Security Trap (E82 · 1-Click Fix)' },
    description: {
      ko: 'Secret<i64> 기밀 토큰을 stdout에 직접 출력하려는 취약 코드를 Micro-TCB가 실행 전 E82(SN-SECRET-001)로 즉시 차단합니다. 상단의 「✨ 보안 수정 코드 적용」 버튼으로 안전한 상수-시간 검증 코드로 고쳐 실행해 보세요.',
      en: 'Demonstrates Micro-TCB catching a Secret<i64> stdout leak statically as E82 (SN-SECRET-001) before execution. Click "✨ Apply Safe Fix" to patch it into a leak-free constant-time check.'
    },
    defaultMode: 'verify',
    code: `// [의도된 취약점] Secret<i64> 기밀 토큰을 print_i64로 외부 출력 시도 -> E82 (SN-SECRET-001) 차단!
fn leak_api_key(api_key: Secret<i64>) -> i64 effects { io } {
  print_i64(api_key); // ❌ Micro-TCB 정적 차단 지점 (E82)
  return 0;
}

pub fn main() -> i32 effects { io } {
  let key: Secret<i64> = 987654321;
  leak_api_key(key);
  return 0;
}`,
    fixCode: `// [보안 수정 완료] Secret<i64> 출력 제거 + 분기 없는 상수-시간 비트마스크 선택 (E82 & E88 동시 통과!)
fn ct_select_mask(mask: Secret<i64>, a: i64, b: i64) -> i64 effects { pure } {
  return bit_or(bit_and(a, mask), bit_and(b, bit_xor(mask, -1)));
}

pub fn main() -> i32 effects { io } {
  // Secret 원문 출력이나 if 분기 없이 상수-시간 비트마스크(-1=허용, 0=거부)로 결과 코드만 선택
  let ok = ct_select_mask(-1, 1, 0);
  print_i64(ok);
  return 0;
}`
  }
];
