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
      ko: 'Windows x86-64 동일 머신 · 5회 중앙값 · 정수 순열 뒤집기 & 분기 집약 루프',
      en: 'Same Windows x86-64 machine · 5-run median · integer permutation & branch-heavy loop'
    },
    checksum: 'checksum=73196, Pfannkuchen(10)=38 (8개 언어 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'SSA-O3 Load CSE·Fused SIB 인덱스·크로스-폴스루 Fused CMP+cmovcc·인플레이스 스필 연산·루프 바디 16B 정렬로 173.9 ms(최솟값 170.9 ms)를 기록하여 C gcc -O3(177.7 ms)와 Go 1.25(174.3 ms)를 모두 추월했습니다. 빌드 시간 24.0 ms, 실행 파일은 단 5.5 KB입니다.',
      en: 'SSA-O3 Load CSE, Fused SIB indexing, cross-fallthrough Fused CMP+cmovcc, in-place spill arithmetic, and 16B loop-body alignment reach 173.9 ms (min 170.9 ms) — beating both C gcc -O3 (177.7 ms) and Go 1.25 (174.3 ms) while compiling in 24.0 ms into a 5.5 KB native binary.'
    },
    entries: [
      { language: 'Rust (-O3)', runtime: 'LLVM · 133 KB', medianMs: 158.4, binaryKb: 133.1 },
      {
        language: 'Synapse (snc)',
        runtime: '--release · 5.5 KB · build 24.0 ms',
        medianMs: 173.9,
        minMs: 170.9,
        binaryKb: 5.5,
        buildMs: 24.0,
        isSynapse: true
      },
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
      ko: 'Windows x86-64 동일 머신 · 5회 중앙값 · 배정밀도 부동소수점(f64) 5체 중력 적분',
      en: 'Same Windows x86-64 machine · 5-run median · double-precision f64 5-body orbital simulation'
    },
    checksum: '-0.169075163 -> -0.169083133 (AVX2 FMA3 / SSE2 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'Pure-VEX + AVX/FMA3 메모리 오퍼랜드 융합(vfmadd213sd/vsubsd [base+idx*8]) + 단일 반올림 FMA3 + 루프 가중 XMM 스필로 201.0 ms(최솟값 199.4 ms, 출력 단 6.5 KB)를 기록해 C gcc -O3(206.4 ms)를 추월하고 Go 1.25 대비 1.46×, Python 3.14 대비 239× 빠릅니다.',
      en: 'Pure-VEX + AVX/FMA3 memory-operand folding (`vfmadd213sd`/`vsubsd [base+idx*8]`) + single-rounding FMA3 + loop-weighted XMM spilling reaches 201.0 ms (min 199.4 ms, 6.5 KB binary) — beating C gcc -O3 (206.4 ms) and running 1.46× faster than Go 1.25 and 239× faster than Python 3.14.'
    },
    entries: [
      { language: 'Rust (-O3)', runtime: 'LLVM · 134 KB', medianMs: 181.4, binaryKb: 134.0 },
      {
        language: 'Synapse (snc)',
        runtime: 'Pure-VEX + FMA3 MemFold · 6.5 KB',
        medianMs: 201.0,
        minMs: 199.4,
        binaryKb: 6.5,
        isSynapse: true
      },
      { language: 'C (gcc -O3)', runtime: 'GCC native · 64.5 KB', medianMs: 206.4, binaryKb: 64.5 },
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
