<script lang="ts">
  import { onMount } from 'svelte';
  import { HOME_MOTION_CONFIG } from '../../config/homeMotion';
  import { t } from '../../config/site';
  import { BENCHMARK_SUITES } from '../../data/benchmarks';
  import { wikiStore } from '../../stores/wiki.svelte';

  type MetricMode = 'time' | 'size';

  const TRACK_SUITES = BENCHMARK_SUITES.slice(0, 3);

  let sectionEl = $state<HTMLElement | null>(null);
  let activeSuiteIdx = $state(0);
  let metricMode = $state<MetricMode>('time');
  let raceActive = $state(false);
  let raceNonce = $state(0);
  let snFinished = $state(false);
  let finishTimer: ReturnType<typeof setTimeout> | null = null;

  let activeSuite = $derived(TRACK_SUITES[activeSuiteIdx]);

  let computedRows = $derived.by(() => {
    const entries = [...activeSuite.entries];
    if (metricMode === 'time') {
      entries.sort((a, b) => a.medianMs - b.medianMs);
      const maxVal = Math.max(...entries.map((e) => e.medianMs), 1);
      return entries.map((entry, idx) => ({
        rank: idx + 1,
        entry,
        pct: Math.max(6, Math.round((entry.medianMs / maxVal) * 100)),
        raceMs: Math.max(
          HOME_MOTION_CONFIG.raceMinDurationMs,
          Math.round((entry.medianMs / maxVal) * HOME_MOTION_CONFIG.raceMaxDurationMs)
        ),
        valueLabel: `${entry.medianMs} ms`,
        subLabel: entry.binaryKb ? `${entry.binaryKb} KB · ${entry.runtime}` : entry.runtime
      }));
    }

    const withSize = entries.map((entry) => {
      const isVmRuntime = /JIT|CPython|HotSpot/i.test(entry.runtime);
      return {
        entry,
        kb: entry.binaryKb ?? (isVmRuntime ? 2500 : 1200),
        isRuntime: entry.binaryKb === undefined && isVmRuntime,
        isUnmeasured: entry.binaryKb === undefined && !isVmRuntime
      };
    });
    withSize.sort((a, b) => a.kb - b.kb);
    const maxKb = Math.max(...withSize.map((w) => w.kb), 1);
    return withSize.map((w, idx) => ({
      rank: idx + 1,
      entry: w.entry,
      pct: Math.max(5, Math.round((w.kb / maxKb) * 100)),
      raceMs: Math.max(
        HOME_MOTION_CONFIG.raceMinDurationMs,
        Math.round((w.kb / maxKb) * HOME_MOTION_CONFIG.raceMaxDurationMs)
      ),
      valueLabel: w.isRuntime
        ? 'Runtime VM'
        : w.isUnmeasured
          ? 'Native (N/A)'
          : w.kb >= 1000
            ? `${(w.kb / 1024).toFixed(2)} MB`
            : `${w.kb.toFixed(1)} KB`,
      subLabel: `${w.entry.medianMs} ms · ${w.entry.runtime}`
    }));
  });

  function startRace(instant = false): void {
    if (finishTimer) {
      clearTimeout(finishTimer);
      finishTimer = null;
    }
    if (instant) {
      raceActive = true;
      snFinished = true;
      return;
    }
    raceActive = false;
    snFinished = false;
    raceNonce += 1;

    const snRow = computedRows.find((r) => r.entry.isSynapse);
    const waitMs = snRow?.raceMs ?? HOME_MOTION_CONFIG.raceMinDurationMs;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        raceActive = true;
        finishTimer = setTimeout(() => {
          snFinished = true;
        }, waitMs);
      });
    });
  }

  function selectSuite(idx: number): void {
    activeSuiteIdx = idx;
    startRace(false);
  }

  function selectMetric(mode: MetricMode): void {
    metricMode = mode;
    startRace(false);
  }

  onMount(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      startRace(true);
      return () => {
        if (finishTimer) clearTimeout(finishTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startRace(false);
          observer.disconnect();
        }
      },
      { threshold: HOME_MOTION_CONFIG.raceObserverThreshold }
    );
    if (sectionEl) observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      if (finishTimer) clearTimeout(finishTimer);
    };
  });
</script>

<section bind:this={sectionEl} class="border-b border-[var(--border-fg)] bg-[var(--bg)]">
  <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
          02 // VERIFIED 5-RUN MEDIAN BENCHMARKS
        </div>
        <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.7rem]">
          {wikiStore.locale === 'ko'
            ? '동일 머신 8개 언어 실측 속도 & 바이너리 크기'
            : '8-Language Same-Machine Speed & Binary Size'}
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Unified Segmented Control: Suite Selector -->
        <div class="seg-group" role="tablist" aria-label="Benchmark suites">
          {#each TRACK_SUITES as suite, idx (suite.id)}
            <button
              type="button"
              role="tab"
              aria-selected={activeSuiteIdx === idx}
              class="seg-btn"
              onclick={() => selectSuite(idx)}
            >
              {suite.id}
            </button>
          {/each}
        </div>

        <!-- Unified Segmented Control: Metric Unit -->
        <div class="seg-group" role="group" aria-label="Benchmark metric unit">
          <button
            type="button"
            aria-pressed={metricMode === 'time'}
            class="seg-btn"
            onclick={() => selectMetric('time')}
          >
            {wikiStore.locale === 'ko' ? '시간 (ms)' : 'Time (ms)'}
          </button>
          <button
            type="button"
            aria-pressed={metricMode === 'size'}
            class="seg-btn"
            onclick={() => selectMetric('size')}
          >
            {wikiStore.locale === 'ko' ? '크기 (KB)' : 'Size (KB)'}
          </button>
        </div>

        <button
          type="button"
          class="dsp-btn rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
          onclick={() => startRace(false)}
        >
          ↻ {wikiStore.locale === 'ko' ? '다시 보기' : 'Replay'}
        </button>

        <button
          type="button"
          class="dsp-btn rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]"
          onclick={() => wikiStore.navigatePath('/benchmarks')}
        >
          {wikiStore.locale === 'ko' ? '전체 차트 →' : 'Full Charts →'}
        </button>
      </div>
    </div>

    <div class="overflow-hidden rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)]">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-fg)] bg-[var(--bg-rail)] px-5 py-3 font-mono text-xs">
        <span class="font-bold text-[var(--ink)]">{t(activeSuite.title, wikiStore.locale)}</span>
        <span class="text-[var(--muted)]">{t(activeSuite.workload, wikiStore.locale)}</span>
      </div>

      {#key `${activeSuite.id}-${metricMode}-${raceNonce}`}
        <div class="divide-y divide-[var(--border-aux)]">
          {#each computedRows as row (row.entry.language)}
            <div
              class={[
                'space-y-2 px-5 py-3.5',
                row.entry.isSynapse ? 'bg-[var(--accent-tint)]' : ''
              ]}
            >
              <!-- High-contrast external label row (never crammed inside bar) -->
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <div class="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span class="tabular font-mono text-xs font-semibold text-[var(--muted)]">
                    {String(row.rank).padStart(2, '0')}.
                  </span>
                  <span
                    class={[
                      'text-sm',
                      row.entry.isSynapse
                        ? 'font-bold text-[var(--ink)]'
                        : 'font-semibold text-[var(--ink-body)]'
                    ]}
                  >
                    {row.entry.language}
                  </span>
                  <span class="font-mono text-xs text-[var(--muted)]">
                    {row.subLabel}
                  </span>
                </div>

                <div class="flex items-center gap-2">
                  {#if row.entry.isSynapse && snFinished}
                    <span class="hero-terminal-reveal rounded-[4px] border border-[var(--ok)]/40 bg-[var(--ok-tint)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--ok)]">
                      {row.rank === 1 ? '1ST · FASTEST' : 'FINISH'}
                    </span>
                  {/if}
                  <span
                    class={[
                      'tabular font-mono text-sm font-bold',
                      row.entry.isSynapse ? 'text-[var(--accent-text)]' : 'text-[var(--ink-secondary)]'
                    ]}
                  >
                    {row.valueLabel}
                  </span>
                </div>
              </div>

              <!-- Clean pure gauge track -->
              <div class="h-3 overflow-hidden rounded-[3px] bg-[var(--bg-rail)]">
                <div class="h-full" style={`width: ${row.pct}%;`}>
                  <div
                    class={[
                      'race-bar-fill h-full w-full rounded-[3px]',
                      row.entry.isSynapse ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    ]}
                    data-racing={raceActive ? 'true' : 'false'}
                    style={`transition-duration: ${row.raceMs}ms;`}
                  ></div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {/key}

      <div class="border-t border-[var(--border-fg)] bg-[var(--bg-rail)] px-5 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {t(activeSuite.insight, wikiStore.locale)}
      </div>
    </div>
  </div>
</section>
