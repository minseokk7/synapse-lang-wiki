import type { BenchmarkSuite } from '../types/wiki';

export const BENCHMARK_SUITES: readonly BenchmarkSuite[] = [
  {
    id: 'binary-trees',
    title: {
      ko: 'binary-trees (N = 18)',
      en: 'binary-trees (N = 18)'
    },
    workload: {
      ko: 'Windows x86-64 동일 머신 · 5회 중앙값 · 수백만 노드 트리 할당/해제 스트레스',
      en: 'Same Windows x86-64 machine · 5-run median · millions of tree allocations & drops'
    },
    checksum: 'stretch=524287, long-lived=524287 (8개 언어 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'OWN-ISLAND Tier 2(단일 캐시라인 직접 범프 포인터 + 콜드 슬로우패스 침강 + O(1) 벌크 증발)에 RBP-less Non-Leaf 프레임, 누산 꼬리재귀 제거(Accumulator TCO), 리프 Early-Exit Shrink-Wrap을 결합해 280.4 ms(최솟값 277.8 ms)를 달성했습니다. Rust 아레나(329.4 ms)를 49 ms 추월하며 Go 1.25 대비 6.6×, Bun 1.4 대비 2.02×, Python 3.14 대비 34.1× 빠르고 실행 파일은 단 8.0 KB입니다.',
      en: 'OWN-ISLAND Tier 2 (single-cacheline direct bump-pointer + cold slow-path sinking + O(1) bulk drop) combined with RBP-less non-leaf frames, Accumulator TCO, and leaf Early-Exit Shrink-Wrap reaches 280.4 ms (min 277.8 ms) — beating Rust Arena (329.4 ms) by 49 ms, running 6.6× faster than Go 1.25, 2.02× faster than Bun 1.4, and 34.1× faster than Python 3.14 in an 8.0 KB binary.'
    },
    entries: [
      { language: 'C (gcc -O3)', runtime: 'Arena · 67.1 KB', medianMs: 130.9, binaryKb: 67.1 },
      {
        language: 'Synapse (snc)',
        runtime: 'OWN-ISLAND DirectBump + Mode3 · 8.0 KB',
        medianMs: 280.4,
        minMs: 277.8,
        binaryKb: 8.0,
        isSynapse: true
      },
      { language: 'Rust (-O3)', runtime: 'Arena · 130 KB', medianMs: 329.4, binaryKb: 130 },
      { language: 'Bun 1.4', runtime: 'JSC JIT', medianMs: 567.5 },
      { language: 'Node.js 24', runtime: 'V8 JIT', medianMs: 783.6 },
      { language: 'Java 21', runtime: 'HotSpot (min 505.8 ms)', medianMs: 1485.4, minMs: 505.8 },
      { language: 'Go 1.25', runtime: 'GC · 2,288 KB', medianMs: 1846.9, binaryKb: 2288 },
      { language: 'Python 3.14', runtime: 'CPython', medianMs: 9565.2 }
    ]
  },
  {
    id: 'fannkuch-redux',
    title: {
      ko: 'fannkuch-redux (N = 10)',
      en: 'fannkuch-redux (N = 10)'
    },
    workload: {
      ko: 'Windows x86-64 동일 머신 · 15라운드 ABBA 인터리브(30샘플) · 정수 순열 뒤집기 & 분기 집약 루프',
      en: 'Same Windows x86-64 machine · 15-round ABBA interleaved (30 samples) · permutation & branch-heavy loop'
    },
    checksum: 'checksum=73196, Pfannkuchen(10)=38 (8개 언어 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'v6.1의 Pattern 7-fast 128-bit XMM 직선 복사(CPUID/vzeroupper 0회)·중첩 핫 루프 1-회전 필링·역방향 IV 강도절감·Multi-SELECT Fused CMP·잔여 구간 스필러로 중앙값 147.7 ms(최솟값 138.5 ms, 14/15 페어 승)를 기록해 Rust -O3(157.7 ms)를 6.29% 추월했습니다. 출력 바이너리는 단 5.6 KB(Rust 대비 23.5× 작음)입니다.',
      en: 'v6.1 Pattern 7-fast straight-line XMM copy (0 CPUID/vzeroupper), hot inner loop 1-iter peeling, reverse IV strength reduction, multi-SELECT fused CMP, and remaining-span spilling reach 147.7 ms median (min 138.5 ms, 14/15 paired wins) — beating Rust -O3 (157.7 ms) by 6.29% in a 5.6 KB binary (23.5× smaller).'
    },
    entries: [
      {
        language: 'Synapse (snc v6.1)',
        runtime: '--release · 5.6 KB · 14/15 ABBA wins',
        medianMs: 147.7,
        minMs: 138.5,
        binaryKb: 5.6,
        buildMs: 10.0,
        isSynapse: true
      },
      { language: 'Rust (-O3)', runtime: 'LLVM · 132.6 KB', medianMs: 157.7, minMs: 146.9, binaryKb: 132.6 },
      { language: 'Go 1.25', runtime: 'gc native · 2,343 KB', medianMs: 174.3, binaryKb: 2342.9 },
      { language: 'C (gcc -O3)', runtime: 'GCC native · 65 KB', medianMs: 177.7, binaryKb: 65.1 },
      { language: 'Bun 1.4', runtime: 'JSC JIT', medianMs: 264.2 },
      { language: 'Node.js 24', runtime: 'V8 JIT', medianMs: 269.0 },
      { language: 'Java 21', runtime: 'HotSpot (min 311.8 ms)', medianMs: 1308.6, minMs: 311.8 },
      { language: 'Python 3.14', runtime: 'CPython', medianMs: 9825.2 }
    ]
  },
  {
    id: 'n-body',
    title: {
      ko: 'n-body (5,000,000 steps)',
      en: 'n-body (5,000,000 steps)'
    },
    workload: {
      ko: 'Windows x86-64 동일 머신 · 15라운드 ABBA 인터리브(30샘플) · 배정밀도 부동소수점(f64) 5체 중력 적분',
      en: 'Same Windows x86-64 machine · 15-round ABBA interleaved (30 samples) · double-precision f64 5-body orbital simulation'
    },
    checksum: '-0.169075163 -> -0.169083133 (AVX1 4-Wide SLP / SSE2 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'v6.1의 다중 블록 SESE 소형 언롤 + 최상단 파이프라이닝 4-wide f64 SLP(vsqrtpd/vmulpd/vdivpd 4+4+2) + 생애구간 분할 클로닝 + XMM Remat 메모리 폴딩으로 중앙값 170.5 ms(최솟값 160.7 ms, 8.7 KB)를 기록해 Rust -O3(182.5 ms)를 6.58%(13/15승), GCC -O3 -march=native(211.7 ms)를 21.52%(10/10 전승) 추월했습니다.',
      en: 'v6.1 multi-block SESE small unroll + top-pipelined 4-wide f64 SLP (vsqrtpd/vmulpd/vdivpd 4+4+2) + live-range cloning + XMM remat memory folding reach 170.5 ms median (min 160.7 ms, 8.7 KB) — beating Rust -O3 (182.5 ms) by 6.58% (13/15 wins) and GCC -O3 -march=native (211.7 ms) by 21.52% (10/10 wins).'
    },
    entries: [
      {
        language: 'Synapse (snc v6.1)',
        runtime: '4-Wide SLP + FMA3 + Remat · 8.7 KB',
        medianMs: 170.5,
        minMs: 160.7,
        binaryKb: 8.7,
        isSynapse: true
      },
      { language: 'Rust (-O3)', runtime: 'LLVM · 137.2 KB', medianMs: 182.5, minMs: 174.5, binaryKb: 137.2 },
      { language: 'C (gcc -O3 -march=native)', runtime: 'GCC native · 66.0 KB', medianMs: 211.7, minMs: 203.7, binaryKb: 66.0 },
      { language: 'Go 1.25', runtime: 'gc native · 2,290 KB', medianMs: 293.0, binaryKb: 2290 },
      { language: 'Bun 1.4', runtime: 'JSC JIT', medianMs: 442.8 },
      { language: 'Node.js 24', runtime: 'V8 JIT', medianMs: 666.8 },
      { language: 'Java 21', runtime: 'HotSpot (min 371.8 ms)', medianMs: 1363.2, minMs: 371.8 },
      { language: 'Python 3.14', runtime: 'CPython', medianMs: 48061.5 }
    ]
  },
  {
    id: 'vm-vs-interpreters',
    title: {
      ko: '프로덕션 VM (`--vm`) vs 인터프리터 · JIT 비교',
      en: 'Production VM (`--vm`) vs Interpreters & JITs'
    },
    workload: {
      ko: '동일 4종 커널(2M 루프 + 500K 배열 읽기/쓰기 + fib(25) + 500K 꼬리합) 실측 합계',
      en: 'Same 4-kernel suite (2M loop + 500K array R/W + fib(25) + 500K tail sum) total time'
    },
    checksum: '1999999000000 / 374999750000 / 75025 / 125000250000 (비트 일치)',
    unit: 'ms',
    insight: {
      ko: '균형 이진 디스패치·레지스터 MRU 힙 가드·루프 증감+점프 슈퍼인스트럭션 융합·호출 프레임 가드 최적화로 JIT 없는 순수 바이트코드 VM(`--vm`)이 C 작성 CPython 3.14(304.8 ms)보다 1.63배 빠른 186.8 ms(최솟값 184.5 ms)를 기록하며, 동일 소스를 AOT(`--release`)로 빌드하면 19.0 ms로 즉시 가속됩니다.',
      en: 'Balanced binary dispatch, register MRU heap guard, counter+jump superinstruction fusion, and call-site frame guards make the zero-JIT sandboxed VM (`--vm`) run 1.63× faster than CPython 3.14 (186.8 ms vs 304.8 ms), while compiling the exact same source via AOT (`--release`) drops execution to 19.0 ms.'
    },
    entries: [
      { language: 'Synapse AOT (--release)', runtime: 'Native · 5.5 KB', medianMs: 19.0, minMs: 18.7, binaryKb: 5.5, isSynapse: true },
      { language: 'Node.js 24', runtime: 'V8 JIT', medianMs: 28.5 },
      { language: 'Bun 1.4', runtime: 'JSC JIT', medianMs: 47.5 },
      {
        language: 'Synapse VM (--vm)',
        runtime: '0-JIT Bytecode VM + SuperInst + MRU',
        medianMs: 186.8,
        minMs: 184.5,
        isSynapse: true
      },
      { language: 'Python 3.14', runtime: 'CPython Interpreter', medianMs: 304.8, minMs: 299.1 }
    ]
  },
  {
    id: 'vs-rust-micro',
    title: {
      ko: 'Synapse vs Rust -O3 마이크로 벤치',
      en: 'Synapse vs Rust -O3 Micro-Benchmarks'
    },
    workload: {
      ko: 'examples/bench_vs_rust.sn 동일 머신 실측 · AVX2 자동 벡터화 & 계약 기반 최적화(CGO)',
      en: 'examples/bench_vs_rust.sn same-machine run · AVX2 auto-vectorization & Contract-Guided Optimization'
    },
    checksum: '4개 커널 체크섬 비트 단위 완전 일치',
    unit: 'ms',
    insight: {
      ko: '2억 회 타이트 루프는 AVX2 8-lane 자동 벡터화로 Rust -O3(30.3 ms) 대비 2.0× 빠른 15.5 ms를 기록하며, 계약 기반 최적화(CGO)가 적용된 1억 회 나눗셈 루프도 Rust(118.8 ms)보다 빠른 94 ms로 실행됩니다.',
      en: 'AVX2 8-lane auto-vectorization runs the 200M tight loop 2.0× faster than Rust -O3 (15.5 ms vs 30.3 ms), while Contract-Guided Optimization (CGO) beats Rust on the 100M division loop (94 ms vs 118.8 ms).'
    },
    entries: [
      {
        language: 'Synapse — tight_loop(200M)',
        runtime: 'AVX2 8-lane AutoVec',
        medianMs: 15.5,
        isSynapse: true
      },
      { language: 'Rust -O3 — tight_loop(200M)', runtime: 'rustc -C opt-level=3', medianMs: 30.3 },
      {
        language: 'Synapse — fib(38)',
        runtime: '2-level leaf inline',
        medianMs: 93.0,
        isSynapse: true
      },
      { language: 'Rust -O3 — fib(38)', runtime: 'rustc -C opt-level=3', medianMs: 92.9 },
      {
        language: 'Synapse — cgo_loop(100M, 7)',
        runtime: 'Reg-resident Magic Mul (CGO)',
        medianMs: 94.0,
        isSynapse: true
      },
      { language: 'Rust -O3 — cgo_loop(100M, 7)', runtime: 'rustc -C opt-level=3', medianMs: 118.8 }
    ]
  }
] as const;
