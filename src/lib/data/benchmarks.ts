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
      ko: 'OWN-ISLAND Tier 2(SSA 인라인 범프 할당 + O(1) 벌크 증발)로 Rust 아레나(329.4 ms)와 사실상 동급(335.6 ms, 최솟값 330.3 ms)을 달성하며, Go 1.25 대비 5.5×, Bun 1.4 대비 1.69×, Python 3.14 대비 28.5× 빠르고 실행 파일은 단 8.5 KB입니다.',
      en: 'OWN-ISLAND Tier 2 (SSA inline bump allocation + O(1) bulk drop) matches Rust Arena (329.4 ms vs 335.6 ms, min 330.3 ms) while running 5.5× faster than Go 1.25, 1.69× faster than Bun 1.4, and 28.5× faster than Python 3.14 in an 8.5 KB binary.'
    },
    entries: [
      { language: 'C (gcc -O3)', runtime: 'Arena · 67.1 KB', medianMs: 130.9, binaryKb: 67.1 },
      { language: 'Rust (-O3)', runtime: 'Arena · 130 KB', medianMs: 329.4, binaryKb: 130 },
      {
        language: 'Synapse (snc)',
        runtime: 'Tier 2 OWN-ISLAND · 8.5 KB · build 48.7 ms',
        medianMs: 335.6,
        minMs: 330.3,
        binaryKb: 8.5,
        buildMs: 48.7,
        isSynapse: true
      },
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
      ko: 'SSA-O3 레지스터 할당과 Pure-VEX 파이프라인으로 C gcc -O3(176.6 ms)의 95% 성능(186.5 ms, 최솟값 184.8 ms)에 도달하며, 컴파일 시간 83.1 ms, 바이너리 크기 단 6.0 KB를 기록합니다.',
      en: 'SSA-O3 register allocation reaches 95% of C gcc -O3 speed (186.5 ms vs 176.6 ms, min 184.8 ms) while compiling in 83.1 ms into a 6.0 KB native executable.'
    },
    entries: [
      { language: 'Rust (-O3)', runtime: 'LLVM 19', medianMs: 152.9 },
      { language: 'Go 1.25', runtime: 'gc native', medianMs: 168.8 },
      { language: 'C (gcc -O3)', runtime: 'GCC native', medianMs: 176.6 },
      {
        language: 'Synapse (snc)',
        runtime: '--release · 6.0 KB · build 83.1 ms',
        medianMs: 186.5,
        minMs: 184.8,
        binaryKb: 6.0,
        buildMs: 83.1,
        isSynapse: true
      },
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
    checksum: '-0.169075164 -> -0.169096567 (IEEE-754 비트 일치)',
    unit: 'ms',
    insight: {
      ko: 'Pure-VEX(vmovsd/vaddsd/vmulsd/vsqrtsd) + 단일 반올림 FMA3(vfmadd231sd/vfnmadd231sd) 도입으로 최적화 이전(424.6 ms) 대비 정확히 2.00× 가속되어 211.9 ms를 달성했으며, C gcc -O3(206.4 ms)와 불과 2.6% 차이, Go 1.25 대비 1.38× 빠릅니다.',
      en: 'Pure-VEX + single-rounding FMA3 (vfmadd231sd/vfnmadd231sd) delivers a 2.00× speedup over pre-opt (424.6 ms → 211.9 ms), within 2.6% of C gcc -O3 (206.4 ms) and 1.38× faster than Go 1.25.'
    },
    entries: [
      { language: 'Rust (-O3)', runtime: 'LLVM 19', medianMs: 181.4 },
      { language: 'C (gcc -O3)', runtime: 'GCC native', medianMs: 206.4 },
      {
        language: 'Synapse (snc)',
        runtime: 'Pure-VEX + FMA3 · 6.5 KB · build 31.7 ms',
        medianMs: 211.9,
        minMs: 211.1,
        binaryKb: 6.5,
        buildMs: 31.7,
        isSynapse: true
      },
      { language: 'Go 1.25', runtime: 'gc native', medianMs: 293.0 },
      { language: 'Bun 1.4', runtime: 'JSC JIT', medianMs: 442.8 },
      { language: 'Node.js 24', runtime: 'V8 JIT', medianMs: 666.8 },
      { language: 'Java 21', runtime: 'HotSpot (min 371.8 ms)', medianMs: 1363.2, minMs: 371.8 },
      { language: 'Python 3.14', runtime: 'CPython', medianMs: 48061.5 }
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
