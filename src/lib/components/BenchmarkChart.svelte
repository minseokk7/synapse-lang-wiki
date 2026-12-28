<script lang="ts">
  import { BENCHMARK_SUITES } from '../data/benchmarks';
  import { t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';

  let activeSuiteId = $state<string>(BENCHMARK_SUITES[0].id);
  let scaleMode = $state<'log' | 'linear'>('log');
  let viewMode = $state<'chart' | 'table'>('chart');

  let suite = $derived(
    BENCHMARK_SUITES.find((s) => s.id === activeSuiteId) ?? BENCHMARK_SUITES[0]
  );

  let maxMs = $derived(Math.max(...suite.entries.map((e) => e.medianMs), 1));
  let synapseEntry = $derived(suite.entries.find((e) => e.isSynapse));

  function computeBarPercent(ms: number): number {
    if (scaleMode === 'linear') {
      return Math.max(3, Math.min(100, (ms / maxMs) * 100));
    }
    const maxLog = Math.log10(maxMs + 1);
    const valLog = Math.log10(ms + 1);
    return Math.max(7, Math.min(100, (valLog / Math.max(maxLog, 1)) * 100));
  }

  function formatMs(ms: number): string {
    return ms >= 1000
      ? `${ms.toLocaleString('en-US', { maximumFractionDigits: 1 })} ms`
      : `${ms.toFixed(1)} ms`;
  }

  function computeRatio(medianMs: number, isSynapse?: boolean): number | null {
    if (!synapseEntry || isSynapse || suite.id === 'vs-rust-micro') return null;
    const ratio = medianMs / synapseEntry.medianMs;
    return ratio > 1.05 ? ratio : null;
  }
</script>

<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <!-- Control Strip (Proximity: 4px intra-group, clean separation of suite tabs vs view controls) -->
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-3.5 py-2.5">
    <div class="flex flex-wrap gap-1" role="tablist" aria-label="Benchmark suites">
      {#each BENCHMARK_SUITES as item (item.id)}
        <button
          type="button"
          role="tab"
          aria-selected={item.id === activeSuiteId}
          class={[
            'dsp-btn rounded-md border px-2.5 py-1 text-xs font-medium',
            item.id === activeSuiteId
              ? 'border-[var(--accent-btn)] bg-[var(--accent-btn)] text-white'
              : 'border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.07] hover:text-white/90'
          ]}
          onclick={() => {
            activeSuiteId = item.id;
          }}
        >
          {t(item.title, wikiStore.locale)}
        </button>
      {/each}
    </div>

    <div class="flex items-center gap-1.5">
      {#if viewMode === 'chart'}
        <div class="inline-flex rounded-md border border-white/10 bg-black/30 p-0.5">
          <button
            type="button"
            class={[
              'dsp-btn rounded-[4px] px-2 py-0.5 font-mono text-[11px]',
              scaleMode === 'log' ? 'bg-white/12 text-white' : 'text-white/50 hover:text-white/85'
            ]}
            onclick={() => {
              scaleMode = 'log';
            }}
          >
            Log
          </button>
          <button
            type="button"
            class={[
              'dsp-btn rounded-[4px] px-2 py-0.5 font-mono text-[11px]',
              scaleMode === 'linear' ? 'bg-white/12 text-white' : 'text-white/50 hover:text-white/85'
            ]}
            onclick={() => {
              scaleMode = 'linear';
            }}
          >
            Linear
          </button>
        </div>
      {/if}

      <div class="inline-flex rounded-md border border-white/10 bg-black/30 p-0.5">
        <button
          type="button"
          class={[
            'dsp-btn rounded-[4px] px-2 py-0.5 text-[11px] font-medium',
            viewMode === 'chart' ? 'bg-white/12 text-white' : 'text-white/50 hover:text-white/85'
          ]}
          onclick={() => {
            viewMode = 'chart';
          }}
        >
          {wikiStore.locale === 'ko' ? '차트' : 'Chart'}
        </button>
        <button
          type="button"
          class={[
            'dsp-btn rounded-[4px] px-2 py-0.5 text-[11px] font-medium',
            viewMode === 'table' ? 'bg-white/12 text-white' : 'text-white/50 hover:text-white/85'
          ]}
          onclick={() => {
            viewMode = 'table';
          }}
        >
          {wikiStore.locale === 'ko' ? '표' : 'Table'}
        </button>
      </div>
    </div>
  </div>

  <!-- Meta Bar -->
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-2 text-[11px] text-white/50">
    <span>{t(suite.workload, wikiStore.locale)}</span>
    <span class="tabular font-mono text-[var(--ok)]">PASS · {suite.checksum}</span>
  </div>

  {#if viewMode === 'chart'}
    <!-- Flat Hairline Meter Rows (No card-inside-card clutter, pure Figure-Ground signal) -->
    <div class="divide-y divide-white/[0.06]" role="tabpanel">
      {#each suite.entries as entry (entry.language)}
        <div
          class={[
            'grid grid-cols-1 gap-2 border-l-2 px-4 py-2.5 sm:grid-cols-[210px_1fr_132px] sm:items-center sm:gap-4',
            entry.isSynapse
              ? 'border-[var(--accent)] bg-[var(--accent-tint)]'
              : 'border-transparent hover:bg-white/[0.02]'
          ]}
        >
          <div class="min-w-0">
            <div
              class={[
                'truncate text-[13px] font-semibold',
                entry.isSynapse ? 'text-white' : 'text-white/82'
              ]}
            >
              {entry.language}
            </div>
            <div class="tabular truncate font-mono text-[11px] text-[var(--muted)]">
              {entry.runtime}
            </div>
          </div>

          <div class="h-1.5 w-full overflow-hidden rounded-sm bg-white/[0.07]">
            <div
              class="h-full rounded-sm transition-[width] duration-150"
              style={`width: ${computeBarPercent(entry.medianMs).toFixed(1)}%; background-color: ${
                entry.isSynapse ? 'var(--accent)' : 'rgba(255, 255, 255, 0.28)'
              };`}
            ></div>
          </div>

          <div class="flex items-baseline justify-between gap-2 sm:justify-end">
            {#if computeRatio(entry.medianMs, entry.isSynapse) !== null}
              <span class="tabular font-mono text-[11px] text-[var(--ok)]">
                {computeRatio(entry.medianMs, entry.isSynapse)!.toFixed(1)}×
              </span>
            {/if}
            <span
              class={[
                'tabular font-mono text-[13px] font-semibold',
                entry.isSynapse ? 'text-[var(--accent-text)]' : 'text-white/88'
              ]}
            >
              {formatMs(entry.medianMs)}
            </span>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-xs">
        <thead>
          <tr class="border-b border-white/10 bg-white/[0.02]">
            <th class="gestalt-sublabel px-4 py-2.5">{wikiStore.locale === 'ko' ? '언어 / 엔진' : 'Language'}</th>
            <th class="gestalt-sublabel px-3 py-2.5">{wikiStore.locale === 'ko' ? '구성' : 'Runtime'}</th>
            <th class="gestalt-sublabel px-3 py-2.5 text-right">{wikiStore.locale === 'ko' ? '중앙값' : 'Median'}</th>
            <th class="gestalt-sublabel px-4 py-2.5 text-right">{wikiStore.locale === 'ko' ? '바이너리' : 'Binary'}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/[0.06]">
          {#each suite.entries as entry (entry.language)}
            <tr class={entry.isSynapse ? 'bg-[var(--accent-tint)]' : 'hover:bg-white/[0.02]'}>
              <td
                class={[
                  'px-4 py-2.5 font-semibold',
                  entry.isSynapse ? 'text-[var(--accent-text)]' : 'text-white/88'
                ]}
              >
                {entry.language}
              </td>
              <td class="tabular px-3 py-2.5 font-mono text-[11px] text-white/50">{entry.runtime}</td>
              <td class="tabular px-3 py-2.5 text-right font-mono font-semibold text-white/90">
                {formatMs(entry.medianMs)}
              </td>
              <td class="tabular px-4 py-2.5 text-right font-mono text-[11px] text-white/55">
                {entry.binaryKb ? `${entry.binaryKb} KB` : '—'}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}

  <div class="border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs leading-relaxed text-white/70">
    {t(suite.insight, wikiStore.locale)}
  </div>
</div>
