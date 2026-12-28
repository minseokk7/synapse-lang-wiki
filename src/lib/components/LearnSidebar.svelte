<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../config/site';
  import { MANUAL_CHAPTERS, MANUAL_PARTS, getChaptersByPart } from '../data/manual';
  import { manualStore } from '../stores/manual.svelte';
  import { wikiStore } from '../stores/wiki.svelte';

  let partGroups = $derived.by(() =>
    MANUAL_PARTS.map((part) => ({
      part,
      rows: getChaptersByPart(part.id).map((ch) => ({
        ch,
        active: wikiStore.activeManualSlug === ch.slug,
        done: manualStore.isCompleted(ch.slug)
      }))
    }))
  );

  onMount(() => {
    manualStore.ensureLoaded();
  });

  let completedCount = $derived(manualStore.completedSlugs.length);
  let totalCount = MANUAL_CHAPTERS.length;
  let progressPct = $derived(Math.round((completedCount / totalCount) * 100));
</script>

<aside
  class="hidden w-[268px] shrink-0 border-r border-white/10 lg:block"
  aria-label={wikiStore.locale === 'ko' ? '학습 매뉴얼 목차' : 'Learning Manual Table of Contents'}
>
  <div class="sticky top-[var(--header-h)] max-h-[calc(100svh-var(--header-h))] overflow-y-auto px-3 py-5">
    <!-- Manual Home & Progress Strip -->
    <div class="mb-4 rounded-lg border border-white/10 bg-[var(--bg-panel)] p-3">
      <a
        href="/learn"
        class="flex items-center justify-between text-xs font-semibold text-white/92 no-underline hover:text-[var(--accent-text)]"
        onclick={(e) => {
          e.preventDefault();
          wikiStore.navigateLearn();
        }}
      >
        <span>{wikiStore.locale === 'ko' ? '← 매뉴얼 전체 목차' : '← All Chapters'}</span>
        <span class="tabular font-mono text-[10px] text-[var(--accent-text)]">{progressPct}%</span>
      </a>
      <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          class="h-full rounded-full bg-[var(--accent)] transition-all duration-150"
          style={`width: ${progressPct}%`}
        ></div>
      </div>
      <div class="tabular mt-1.5 text-[11px] text-[var(--muted)]">
        {completedCount} / {totalCount} {wikiStore.locale === 'ko' ? '장 완료' : 'chapters done'}
      </div>
    </div>

    <!-- 5 Parts & Complete Chapters -->
    <div class="space-y-5">
      {#each partGroups as group (group.part.id)}
        <div>
          <div class="gestalt-sublabel mb-1.5 px-2">
            {t(group.part.title, wikiStore.locale)}
          </div>
          <ul class="m-0 list-none space-y-0.5 p-0">
            {#each group.rows as row (row.ch.slug)}
              <li>
                <a
                  href={`/learn/${row.ch.slug}`}
                  class={[
                    'dsp-btn flex items-start justify-between gap-2 border-l-2 py-1.5 pl-2.5 pr-2 text-[0.84rem] leading-snug no-underline',
                    row.active
                      ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white'
                      : 'border-transparent text-[var(--ink-secondary)] hover:bg-white/[0.035] hover:text-white'
                  ]}
                  aria-current={row.active ? 'page' : undefined}
                  onclick={(e) => {
                    e.preventDefault();
                    wikiStore.navigateLearn(row.ch.slug);
                  }}
                >
                  <span class="min-w-0 truncate">{t(row.ch.title, wikiStore.locale)}</span>
                  {#if row.done}
                    <span class="shrink-0 font-mono text-[10px] text-emerald-400" title="Completed">✓</span>
                  {:else}
                    <span class="tabular shrink-0 font-mono text-[10px] text-[var(--muted)]">
                      {String(row.ch.number).padStart(2, '0')}
                    </span>
                  {/if}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</aside>
