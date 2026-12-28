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
        pct: Math.max(5, Math.round((entry.medianMs / maxVal) * 100)),
        raceMs: Math.max(
          HOME_MOTION_CONFIG.raceMinDurationMs,
          Math.round((entry.medianMs / maxVal) * HOME_MOTION_CONFIG.raceMaxDurationMs)
        ),
        valueLabel: `${entry.medianMs} ms`,
        subLabel: entry.binaryKb ? `${entry.binaryKb} KB` : entry.runtime
      }));
    }

    // Size mode: native compiled entries with measured binaryKb first, then JIT/VM runtimes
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
      pct: Math.max(4, Math.round((w.kb / maxKb) * 100)),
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
      subLabel: `${w.entry.medianMs} ms`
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

<section bind:this={sectionEl} class="braun-crosshair border-b border-[var(--border-fg)]">
  <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div class="gestalt-sublabel font-mono text-[var(--ok)]">
          RACK 03 // CHRONOGRAPH BENCHMARK TRACK
        </div>
        <h2 class="mt-1.5 mb-0 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
          {wikiStore.locale === 'ko'
            ? '동일 머신 8개 언어 실측 크로노그래프'
            : '8-Language Same-Machine Chronograph Track'}
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Suite Selector -->
        <div
          class="inline-flex overflow-hidden rounded-[3px] border border-[var(--rule)]"
          role="tablist"
          aria-label="Benchmark suites"
        >
          {#each TRACK_SUITES as suite, idx (suite.id)}
            <button
              type="button"
              role="tab"
              aria-selected={activeSuiteIdx === idx}
              class={[
                'dsp-btn px-2.5 py-1.5 font-mono text-xs font-semibold',
                activeSuiteIdx === idx
                  ? 'on-accent bg-[var(--accent-btn)] text-white'
                  : 'bg-[var(--bg-panel)] text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]'
              ]}
              onclick={() => selectSuite(idx)}
            >
              {suite.id}
            </button>
          {/each}
        </div>

        <!-- Time (ms) <-> Binary Size (KB) Switch -->
        <div
          class="inline-flex overflow-hidden rounded-[3px] border border-[var(--rule)]"
          role="group"
          aria-label="Benchmark metric unit"
        >
          <button
            type="button"
            class={[
              'dsp-btn px-2.5 py-1.5 font-mono text-xs font-semibold',
              metricMode === 'time'
                ? 'bg-[var(--rule)] text-[var(--bg)]'
                : 'bg-[var(--bg-panel)] text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]'
            ]}
            onclick={() => selectMetric('time')}
          >
            {wikiStore.locale === 'ko' ? '시간 (ms)' : 'Time (ms)'}
          </button>
          <button
            type="button"
            class={[
              'dsp-btn px-2.5 py-1.5 font-mono text-xs font-semibold',
              metricMode === 'size'
                ? 'bg-[var(--rule)] text-[var(--bg)]'
                : 'bg-[var(--bg-panel)] text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]'
            ]}
            onclick={() => selectMetric('size')}
          >
            {wikiStore.locale === 'ko' ? '크기 (KB)' : 'Size (KB)'}
          </button>
        </div>

        <button
          type="button"
          class="dsp-btn rounded-[3px] border border-[var(--accent)] bg-[var(--accent-tint)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-btn)] hover:text-white"
          onclick={() => startRace(false)}
        >
          ↻ {wikiStore.locale === 'ko' ? '다시 보기' : 'Replay'}
        </button>

        <button
          type="button"
          class="dsp-btn rounded-[3px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]"
          onclick={() => wikiStore.navigatePath('/benchmarks')}
        >
          {wikiStore.locale === 'ko' ? '전체 차트 →' : 'Full Charts →'}
        </button>
      </div>
    </div>

    <div class="overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--bg-panel)]">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-fg)] bg-[var(--bg-rail)] px-4 py-2.5 font-mono text-xs">
        <span class="font-bold text-[var(--ink)]">{t(activeSuite.title, wikiStore.locale)}</span>
        <span class="text-[var(--muted)]">{t(activeSuite.workload, wikiStore.locale)}</span>
      </div>

      {#key `${activeSuite.id}-${metricMode}-${raceNonce}`}
        <div class="divide-y divide-[var(--border-aux)]">
          {#each computedRows as row (row.entry.language)}
            <div
              class={[
                'grid grid-cols-12 items-center gap-3 px-4 py-3 font-mono text-xs',
                row.entry.isSynapse ? 'bg-[var(--accent-tint)]' : ''
              ]}
            >
              <div class="col-span-5 flex min-w-0 items-center gap-2 sm:col-span-4">
                <span class="tabular shrink-0 text-[11px] text-[var(--muted)]">
                  {String(row.rank).padStart(2, '0')}.
                </span>
                <span
                  class={[
                    'truncate',
                    row.entry.isSynapse
                      ? 'font-bold text-[var(--accent-text)]'
                      : 'font-medium text-[var(--ink)]'
                  ]}
                >
                  {row.entry.language}
                </span>
              </div>

              <div class="col-span-4 h-3 overflow-hidden rounded-[2px] border border-[var(--border-aux)] bg-[var(--bg)] sm:col-span-5">
                <div class="h-full" style={`width: ${row.pct}%;`}>
                  <div
                    class={[
                      'race-bar-fill h-full w-full',
                      row.entry.isSynapse ? 'bg-[var(--accent)]' : 'bg-[var(--ink-secondary)]/55'
                    ]}
                    data-racing={raceActive ? 'true' : 'false'}
                    style={`transition-duration: ${row.raceMs}ms;`}
                  ></div>
                </div>
              </div>

              <div class="col-span-3 flex items-center justify-end gap-2 text-right">
                {#if row.entry.isSynapse && snFinished}
                  <span class="hero-terminal-reveal hidden shrink-0 whitespace-nowrap rounded-[2px] border border-[var(--ok)]/40 bg-[var(--ok-tint)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ok)] sm:inline">
                    {row.rank === 1 ? '1ST · FINISH' : 'FINISH'}
                  </span>
                {/if}
                <span
                  class={[
                    'tabular shrink-0 whitespace-nowrap font-semibold',
                    row.entry.isSynapse ? 'text-[var(--ok)]' : 'text-[var(--ink)]'
                  ]}
                >
                  {row.valueLabel}
                </span>
              </div>
            </div>
          {/each}
        </div>
      {/key}

      <div class="border-t border-[var(--border-fg)] bg-[var(--bg-rail)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {t(activeSuite.insight, wikiStore.locale)}
      </div>
    </div>
  </div>
</section>
