<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { ERROR_CODES } from '../data/errors';
  import { wikiStore } from '../stores/wiki.svelte';
  import { renderInlineProse } from '../utils/snHighlight';
  import type { ErrorCodeItem, LocalizedText } from '../types/wiki';

  type StageFilter = 'all' | ErrorCodeItem['stage'];

  const STAGES: readonly { id: StageFilter; label: LocalizedText }[] = [
    { id: 'all', label: { ko: `전체 (${ERROR_CODES.length})`, en: `All (${ERROR_CODES.length})` } },
    { id: 'lexer', label: { ko: '렉서 (E10)', en: 'Lexer (E10)' } },
    { id: 'parser', label: { ko: '파서 (E20·E42)', en: 'Parser (E20·E42)' } },
    { id: 'island', label: { ko: 'OWN-ISLAND (E90–E95)', en: 'OWN-ISLAND (E90–E95)' } },
    { id: 'security', label: { ko: '보안 · 상수-시간 (E81–E88)', en: 'Security & CT (E81–E88)' } },
    { id: 'contract', label: { ko: 'SMT · 증명 · 락 (E71–E89)', en: 'SMT, Prove & Locks' } },
    { id: 'ownership', label: { ko: '소유권 · Async', en: 'Ownership & Async' } },
    { id: 'effect', label: { ko: '이펙트', en: 'Effects' } },
    { id: 'type', label: { ko: '타입 · 트레이트', en: 'Types & Traits' } },
    { id: 'codegen', label: { ko: '코드젠 · FFI', en: 'Codegen & FFI' } }
  ];

  let stage = $state<StageFilter>('all');
  let query = $state('');

  let filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return ERROR_CODES.filter((item) => {
      if (stage !== 'all' && item.stage !== stage) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.diagnosticId.toLowerCase().includes(q) ||
        item.summary.ko.toLowerCase().includes(q) ||
        item.summary.en.toLowerCase().includes(q) ||
        item.fix.ko.toLowerCase().includes(q) ||
        item.fix.en.toLowerCase().includes(q)
      );
    });
  });
</script>

<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <div class="space-y-2.5 border-b border-white/10 bg-white/[0.02] p-3.5">
    <div class="flex flex-wrap gap-1">
      {#each STAGES as st (st.id)}
        <button
          type="button"
          aria-pressed={stage === st.id}
          class={[
            'dsp-btn rounded-md border px-2.5 py-1 text-xs font-medium',
            stage === st.id
              ? 'border-[var(--accent-btn)] bg-[var(--accent-btn)] text-white'
              : 'border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.07] hover:text-white/90'
          ]}
          onclick={() => {
            stage = st.id;
          }}
        >
          {t(st.label, wikiStore.locale)}
        </button>
      {/each}
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2">
      <input
        bind:value={query}
        type="search"
        placeholder={t(UI_LABELS.errorFilterPlaceholder, wikiStore.locale)}
        aria-label={t(UI_LABELS.errorFilterPlaceholder, wikiStore.locale)}
        class="h-8 w-full flex-1 rounded-md border border-[var(--border-fg)] bg-[var(--bg)] px-3 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] sm:max-w-sm"
      />
      <span class="tabular font-mono text-[11px] text-white/50">
        {t(UI_LABELS.totalErrors, wikiStore.locale)}: <strong class="text-white/90">{filtered.length}</strong> / {ERROR_CODES.length}
      </span>
    </div>
  </div>

  <div class="overflow-x-auto">
    <table class="w-full border-collapse text-left text-[0.875rem]">
      <thead>
        <tr class="border-b border-white/10 bg-white/[0.03]">
          <th scope="col" class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '코드' : 'Code'}</th>
          <th scope="col" class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '진단 ID' : 'Diagnostic'}</th>
          <th scope="col" class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '원인' : 'Cause'}</th>
          <th scope="col" class="gestalt-sublabel whitespace-nowrap px-4 py-3">{wikiStore.locale === 'ko' ? '권장 조치' : 'Fix-It'}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-white/[0.07]">
        {#if filtered.length === 0}
          <tr>
            <td colspan="4" class="px-4 py-8 text-center text-xs text-[var(--muted)]">
              {wikiStore.locale === 'ko'
                ? '검색 조건에 일치하는 오류 코드가 없습니다.'
                : 'No error codes match the current filter.'}
            </td>
          </tr>
        {:else}
          {#each filtered as err (err.code)}
            <tr class="align-top transition-colors duration-150 hover:bg-white/[0.025]">
              <td class="tabular whitespace-nowrap px-4 py-3 font-mono font-bold text-[var(--err)]">{err.code}</td>
              <td class="px-4 py-3 font-mono text-xs text-white/85">{err.diagnosticId}</td>
              <td class="px-4 py-3 leading-[1.68] text-white">
                {t(err.summary, wikiStore.locale)}
              </td>
              <td class="px-4 py-3 leading-[1.68] text-[var(--ink-secondary)]">
                {@html renderInlineProse(t(err.fix, wikiStore.locale))}
              </td>
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>
</div>
