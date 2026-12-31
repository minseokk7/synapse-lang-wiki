<script lang="ts">
  import { wikiStore } from '../stores/wiki.svelte';
  import BenchmarkChart from './BenchmarkChart.svelte';
  import CodeBlock from './CodeBlock.svelte';
  import Footer from './Footer.svelte';

  const BINARY_METRICS: readonly {
    target: string;
    binary: string;
    size: string;
    time: string;
    note: { ko: string; en: string };
  }[] = [
    {
      target: 'n-body (5M steps)',
      binary: 'PE32+ x86-64 (v6.1 --release)',
      size: '8.7 KB',
      time: '170.5 ms',
      note: { ko: '4-Wide f64 SLP + SESE 언롤 + Remat 폴딩 · Rust -O3(182.5 ms) 6.58% 추월 (13/15승)', en: '4-Wide f64 SLP + SESE unroll + remat folding · beats Rust -O3 (182.5 ms) by 6.58% (13/15 wins)' }
    },
    {
      target: 'fannkuch-redux (N=10)',
      binary: 'PE32+ x86-64 (v6.1 --release)',
      size: '5.6 KB',
      time: '147.7 ms',
      note: { ko: 'Pattern 7-fast XMM + 루프 필링 + 역방향 IV · Rust -O3(157.7 ms) 6.29% 추월 (14/15승)', en: 'Pattern 7-fast XMM + loop peeling + reverse IV · beats Rust -O3 (157.7 ms) by 6.29% (14/15 wins)' }
    },
    {
      target: 'binary-trees (N=18)',
      binary: 'PE32+ x86-64 (OWN-ISLAND)',
      size: '8.0 KB',
      time: '280.4 ms',
      note: { ko: '직접 범프 포인터 + RBP-less 프레임 + 콜드 침강 · Rust 아레나(329.4 ms) 49 ms 추월', en: 'Direct bump-pointer + RBP-less frame + cold sinking · beats Rust Arena (329.4 ms) by 49 ms' }
    },
    {
      target: 'snc Self-Hosting (v9.0.0 Frontier)',
      binary: '4-Target Native Self-Hosting (Win/Lin/ARM64/macOS)',
      size: '2.18 MiB',
      time: '1.15 s',
      note: { ko: 'Stage2 == Stage3 비트 동일 고정점 · 1,372 fns · O3 TV 폴백 0 · 값 타입 · 패턴 2.0 · SMT 2.0 · -j 병렬 · DWARF5/PDB · snc fmt/lint/box · 69 std/*', en: 'Stage2 == Stage3 bit-identical fixed point · 1,372 fns · 0 O3 TV fallbacks · value types · Pattern 2.0 · SMT 2.0 · -j parallel · DWARF5/PDB · snc fmt/lint/box · 69 std/*' }
    },
    {
      target: 'Production VM (--vm)',
      binary: '0-JIT Bytecode VM',
      size: '내장 (0B 추가)',
      time: '186.8 ms',
      note: { ko: '4종 커널(2M루프·500K배열·fib25·500K꼬리합) CPython 3.14(304.8 ms) 대비 1.63× 가속', en: '1.63× faster than CPython 3.14 (304.8 ms) with superinstruction fusion & MRU guard' }
    },
    {
      target: 'SNN 16→16→4 (T=8, 10k)',
      binary: 'Q16.16 AVX2 / NEON',
      size: '~18 KB',
      time: '94 ms (9.4 µs/op)',
      note: { ko: '초당 106,000 추론 · 48kHz 오디오 콜백 무할당', en: '106k inferences/sec · zero-alloc 48kHz callbacks' }
    }
  ];
</script>

<main id="main-content" class="min-w-0 flex-1">
  <div class="mx-auto max-w-[1080px] space-y-12 px-5 py-12 sm:px-8">
    <header class="space-y-3 border-b border-white/10 pb-8">
      <div class="gestalt-sublabel font-mono text-[var(--ok)]">
        VERIFIED BENCHMARKS · BIT-EXACT CHECKSUMS
      </div>
      <h1 class="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {wikiStore.locale === 'ko'
          ? '공식 8개 언어 벤치마크 & 바이너리 감사'
          : 'Official 8-Language Benchmarks & Binary Audit'}
      </h1>
      <p class="m-0 max-w-[68ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
        {wikiStore.locale === 'ko'
          ? '모든 수치는 동일 Windows x86-64 머신에서 5회 실행 중앙값(median)을 측정하고, 8개 언어 출력 체크섬이 비트 단위로 일치함을 확인한 실측 결과입니다.'
          : 'Every measurement is a 5-run median collected on the same Windows x86-64 machine with bit-identical output checksum verification across all 8 languages.'}
      </p>
    </header>

    <!-- Full Interactive Benchmarks Game Chart -->
    <section class="space-y-4">
      <h2 class="m-0 text-xl font-bold tracking-tight text-white/95">
        {wikiStore.locale === 'ko' ? 'Benchmarks Game 3대 워크로드' : 'Benchmarks Game 3 Core Workloads'}
      </h2>
      <BenchmarkChart />
    </section>

    <!-- Binary Size & Build Speed Table -->
    <section class="space-y-4">
      <h2 class="m-0 text-xl font-bold tracking-tight text-white/95">
        {wikiStore.locale === 'ko' ? '바이너리 크기 & 컴파일 속도 실측' : 'Binary Footprint & Compile Speed'}
      </h2>
      <div class="overflow-x-auto rounded-lg border border-white/10 bg-[var(--bg-panel)]">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-white/10 bg-white/[0.025]">
              <th class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '대상 워크로드' : 'Target Workload'}</th>
              <th class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '포맷' : 'Output'}</th>
              <th class="gestalt-sublabel whitespace-nowrap px-4 py-3 text-right">{wikiStore.locale === 'ko' ? '바이너리 크기' : 'Binary Size'}</th>
              <th class="gestalt-sublabel whitespace-nowrap px-4 py-3 text-right">{wikiStore.locale === 'ko' ? '실측 시간' : 'Measured Time'}</th>
              <th class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '검증 포인트' : 'Notes'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            {#each BINARY_METRICS as row (row.target)}
              <tr class="hover:bg-white/[0.02]">
                <td class="px-4 py-3 font-mono font-semibold text-white/92">{row.target}</td>
                <td class="px-4 py-3 font-mono text-white/65">{row.binary}</td>
                <td class="tabular px-4 py-3 text-right font-mono font-semibold text-[var(--accent-text)]">{row.size}</td>
                <td class="tabular px-4 py-3 text-right font-mono font-semibold text-[var(--ok)]">{row.time}</td>
                <td class="px-4 py-3 text-white/65">
                  {wikiStore.locale === 'ko' ? row.note.ko : row.note.en}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </section>

    <!-- Dual Engine Comparison -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <h2 class="m-0 text-xl font-bold tracking-tight text-white/95">
          {wikiStore.locale === 'ko' ? '실행 엔진별 포지셔닝 (AOT vs 프로덕션 VM vs 샌드박스)' : 'Execution Modes (AOT vs Production VM vs Sandbox)'}
        </h2>
        <button
          type="button"
          class="dsp-btn font-mono text-xs text-[var(--accent-text)] hover:underline"
          onclick={() => wikiStore.navigate('vm-interpreter')}
        >
          {wikiStore.locale === 'ko' ? 'VM 내부 아키텍처 문서 →' : 'VM Internals Docs →'}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
          <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">AOT NATIVE</div>
          <h3 class="mt-1.5 mb-2 text-base font-semibold text-white/95">snc build --release</h3>
          <p class="m-0 text-xs leading-relaxed text-white/65">
            {wikiStore.locale === 'ko'
              ? 'SSA-O3 · Pure-VEX · FMA3 · AVX2/NEON 자동 벡터화 · 0-VEX SSE2 폴백. 최대 처리량이 필요한 서버·실시간 오디오 DSP·GUI·배포 바이너리용.'
              : 'SSA-O3, Pure-VEX, FMA3, AVX2/NEON auto-vectorization, and 0-VEX SSE2 fallback for peak-throughput servers, real-time DSP, GUI, and release binaries.'}
          </p>
        </div>

        <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
          <div class="gestalt-sublabel font-mono text-[var(--ok)]">PRODUCTION VM</div>
          <h3 class="mt-1.5 mb-2 text-base font-semibold text-white/95">snc run --vm</h3>
          <p class="m-0 text-xs leading-relaxed text-white/65">
            {wikiStore.locale === 'ko'
              ? '스텝 무제한 · 512 MB 기본 · O(1) 동적 힙 재활용(최대 100만 객체) · O(1) TCO · 클로저 · extern FFI · SIMD · .snb 캐시. 즉시 스크립팅·REPL·DAP 디버깅용.'
              : 'Unlimited steps, 512 MB cap, O(1) dynamic heap recycling (up to 1M live objects), O(1) TCO, closures, extern FFI, SIMD, and .snb cache for scripting, REPL & DAP.'}
          </p>
        </div>

        <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
          <div class="gestalt-sublabel font-mono text-[var(--err)]">SANDBOX AUDIT</div>
          <h3 class="mt-1.5 mb-2 text-base font-semibold text-white/95">snc run --sandbox</h3>
          <p class="m-0 text-xs leading-relaxed text-white/65">
            {wikiStore.locale === 'ko'
              ? '2,000만 스텝 · 32 MB · 지연 해제 격리 힙으로 UAF(107)·Double-Free(108)·OOB(109)·Leak(111)·FFI 차단(106) 100% 감사. AI 에이전트·비신뢰 플러그인용.'
              : '20M steps, 32 MB cap, delayed-free quarantine catching UAF(107), Double-Free(108), OOB(109), Leak(111), and FFI denial(106) for AI agents and untrusted code.'}
          </p>
        </div>
      </div>
    </section>

    <!-- Reproduction Commands -->
    <section class="space-y-3">
      <h2 class="m-0 text-xl font-bold tracking-tight text-white/95">
        {wikiStore.locale === 'ko' ? '벤치마크 & 차등 퍼저 직접 재현하기' : 'Reproduce Benchmarks & Diff Fuzzing'}
      </h2>
      <CodeBlock
        lang="powershell"
        filename="Reproduce Locally"
        code={`# 1) 3-Stage 자가 호스팅 고정점 & 컴파일 시간 측정
snc build selfhost\\snc_self.sn --release -o build\\snc1.exe
.\\build\\snc1.exe build selfhost\\snc_self.sn --release -o build\\snc2.exe
.\\build\\snc2.exe build selfhost\\snc_self.sn --release -o build\\snc3.exe

# 2) 5-모드 차등 퍼저 (-O0 vs -O1 vs avx2 vs sse2 vs --vm, 500회 실행)
python scripts\\diff_fuzz.py --snc build\\snc3.exe --cases 100

# 3) Micro-TCB 자가 감사 & 프로덕션 VM 메모리 누수 스위트
.\\build\\snc3.exe verify selfhost\\snc_self.sn --strict --forbid-unsafe
.\\build\\snc3.exe test tests\\vm_prod_interpreter_test.sn --vm --leak-fail`}
      />
    </section>
  </div>

  <Footer />
</main>
