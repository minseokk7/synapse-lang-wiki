<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { ARTICLES_BY_SLUG, WIKI_ARTICLES, getAdjacentArticles } from '../data/articles';
  import { wikiStore } from '../stores/wiki.svelte';
  import { renderInlineProse } from '../utils/snHighlight';
  import type { CalloutTone } from '../types/wiki';
  import BenchmarkChart from './BenchmarkChart.svelte';
  import CodeBlock from './CodeBlock.svelte';
  import ReleaseAssetsBox from './ReleaseAssetsBox.svelte';
  import TierDiagram from './TierDiagram.svelte';

  let article = $derived(ARTICLES_BY_SLUG.get(wikiStore.activeSlug) ?? WIKI_ARTICLES[0]);
  let adjacent = $derived(getAdjacentArticles(article.slug));

  $effect(() => {
    wikiStore.tocItems = article.sections.map((s) => ({ id: s.id, title: s.title }));
  });

  const CALLOUT_ACCENTS: Record<CalloutTone, string> = {
    info: 'border-l-[var(--accent)]',
    tip: 'border-l-[var(--ok)]',
    warning: 'border-l-[var(--accent)]',
    security: 'border-l-[var(--err)]'
  };
</script>

<main id="main-content" class="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
  <!-- Continuity Axis: single 820px column, no outer wrapper card -->
  <article class="mx-auto max-w-[820px]">
    <!-- Top Status / Meta Strip -->
    <header class="border-b border-white/10 pb-6">
      <div class="gestalt-sublabel mb-2.5 flex items-center gap-2">
        <a
          href="/docs/overview"
          class="text-[var(--muted)] no-underline hover:text-white/95"
          onclick={(e) => {
            e.preventDefault();
            wikiStore.navigate('overview');
          }}
        >
          docs
        </a>
        <span class="text-white/25" aria-hidden="true">/</span>
        <span class="text-[var(--accent-text)]">{t(article.badge, wikiStore.locale)}</span>
      </div>

      <h1 class="m-0 text-2xl font-bold tracking-[-0.015em] text-white sm:text-[2rem] sm:leading-[1.3]">
        {t(article.title, wikiStore.locale)}
      </h1>

      <p class="mt-3 mb-0 text-[1rem] leading-[1.78] text-[var(--ink-secondary)]">
        {@html renderInlineProse(t(article.summary, wikiStore.locale))}
      </p>
    </header>

    <!-- Sections (Gestalt Proximity: 40px between sections, 16px within sections) -->
    <div class="mt-8 space-y-10">
      {#each article.sections as section (section.id)}
        <section id={section.id} tabindex="-1" class="scroll-mt-20 outline-none">
          <h2 class="group mt-0 mb-4 flex items-center gap-2 text-lg font-bold tracking-[-0.012em] text-white sm:text-[1.3rem]">
            <span>{t(section.title, wikiStore.locale)}</span>
            <a
              href={`#${section.id}`}
              class="font-mono text-sm font-normal text-white/55 no-underline opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus:opacity-100"
              aria-label={t(section.title, wikiStore.locale)}
              onclick={(e) => {
                e.preventDefault();
                wikiStore.scrollToSection(section.id);
              }}
            >
              #
            </a>
          </h2>

          <div class="space-y-4">
            {#each section.blocks as block, idx (`${section.id}-${idx}`)}
              {#if block.kind === 'paragraph'}
                <p class="m-0 text-[0.98rem] leading-[1.82] text-[var(--ink-body)]">
                  {@html renderInlineProse(t(block.text, wikiStore.locale))}
                </p>
              {:else if block.kind === 'code'}
                <CodeBlock
                  code={block.code}
                  lang={block.lang}
                  filename={block.filename}
                  caption={block.caption}
                />
              {:else if block.kind === 'callout'}
                <div
                  class={`rounded-r-lg border border-white/[0.09] border-l-2 bg-white/[0.035] px-4 py-3.5 ${CALLOUT_ACCENTS[block.tone]}`}
                >
                  <div class="text-[0.9rem] font-semibold text-white">
                    {t(block.title, wikiStore.locale)}
                  </div>
                  <p class="mt-1.5 mb-0 text-[0.88rem] leading-[1.72] text-[var(--ink-secondary)]">
                    {@html renderInlineProse(t(block.body, wikiStore.locale))}
                  </p>
                </div>
              {:else if block.kind === 'list'}
                {#if block.ordered}
                  <ol class="m-0 space-y-2.5 pl-5 text-[0.95rem] leading-[1.76] text-[var(--ink-body)]">
                    {#each block.items as item, liIdx (liIdx)}
                      <li>
                        {#if item.lead}
                          <strong class="font-semibold text-white">
                            {t(item.lead, wikiStore.locale)}:
                          </strong>{' '}
                        {/if}
                        {@html renderInlineProse(t(item.text, wikiStore.locale))}
                      </li>
                    {/each}
                  </ol>
                {:else}
                  <ul class="m-0 space-y-2.5 pl-5 text-[0.95rem] leading-[1.76] text-[var(--ink-body)]">
                    {#each block.items as item, liIdx (liIdx)}
                      <li>
                        {#if item.lead}
                          <strong class="font-semibold text-white">
                            {t(item.lead, wikiStore.locale)}:
                          </strong>{' '}
                        {/if}
                        {@html renderInlineProse(t(item.text, wikiStore.locale))}
                      </li>
                    {/each}
                  </ul>
                {/if}
              {:else if block.kind === 'table'}
                <div class="overflow-x-auto rounded-lg border border-white/10 bg-[var(--bg-panel)]">
                  <table class="w-full border-collapse text-left text-[0.875rem]">
                    <thead>
                      <tr class="border-b border-white/10 bg-white/[0.03]">
                        {#each block.columns as col, cIdx (cIdx)}
                          <th
                            class={[
                              'gestalt-sublabel px-4 py-3',
                              col.align === 'center' && 'text-center',
                              col.align === 'right' && 'text-right'
                            ]}
                          >
                            {t(col.label, wikiStore.locale)}
                          </th>
                        {/each}
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-white/[0.07]">
                      {#each block.rows as row, rIdx (rIdx)}
                        <tr class="transition-colors duration-150 hover:bg-white/[0.025]">
                          {#each row as cell, cellIdx (cellIdx)}
                            <td
                              class={[
                                'px-4 py-3 leading-[1.68]',
                                cellIdx === 0 && typeof cell === 'string'
                                  ? 'tabular font-semibold text-white'
                                  : 'text-[var(--ink-body)]',
                                block.columns[cellIdx]?.align === 'center' && 'tabular text-center',
                                block.columns[cellIdx]?.align === 'right' && 'tabular text-right'
                              ]}
                            >
                              {@html renderInlineProse(
                                typeof cell === 'string' ? cell : t(cell, wikiStore.locale)
                              )}
                            </td>
                          {/each}
                        </tr>
                      {/each}
                    </tbody>
                  </table>
                </div>
              {:else if block.kind === 'metrics'}
                <!-- Unified Hairline KPI Strip (Gestalt Similarity + 1-Second Scan + tabular-nums) -->
                <div
                  class={[
                    'grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10',
                    block.items.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
                  ]}
                >
                  {#each block.items as metric, mIdx (mIdx)}
                    <div class="flex flex-col justify-between bg-[var(--bg-panel)] px-3.5 py-3">
                      <div class="gestalt-sublabel">
                        {t(metric.label, wikiStore.locale)}
                      </div>
                      <div
                        class={[
                          'tabular mt-1.5 font-mono text-xl font-semibold tracking-tight',
                          metric.accent === 'green' ? 'text-[var(--ok)]' : 'text-white/95'
                        ]}
                      >
                        {metric.value}
                      </div>
                      <div class="tabular mt-1 text-[11px] leading-snug text-white/50">
                        {t(metric.detail, wikiStore.locale)}
                      </div>
                    </div>
                  {/each}
                </div>
              {:else if block.kind === 'benchmarks'}
                <BenchmarkChart />
              {:else if block.kind === 'tierDiagram'}
                <TierDiagram />
              {:else if block.kind === 'stdCatalog'}
                {#await import('./StdCatalog.svelte')}
                  <div class="rounded-lg border border-[var(--border-fg)] bg-[var(--bg-panel)] p-6 text-xs text-[var(--muted)]">
                    {wikiStore.locale === 'ko' ? '표준 라이브러리 API 카탈로그(1,107 API)를 불러오는 중…' : 'Loading Standard Library API Catalog (1,107 APIs)…'}
                  </div>
                {:then mod}
                  <mod.default />
                {/await}
              {:else if block.kind === 'errorTable'}
                {#await import('./ErrorTable.svelte')}
                  <div class="rounded-lg border border-[var(--border-fg)] bg-[var(--bg-panel)] p-6 text-xs text-[var(--muted)]">
                    {wikiStore.locale === 'ko' ? '진단 코드 테이블을 불러오는 중…' : 'Loading diagnostic reference table…'}
                  </div>
                {:then mod}
                  <mod.default />
                {/await}
              {:else if block.kind === 'releaseAssets'}
                <ReleaseAssetsBox />
              {/if}
            {/each}
          </div>
        </section>
      {/each}
    </div>

    <!-- Compact Hairline Pagination -->
    <nav
      class="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2"
      aria-label="Article pagination"
    >
      {#if adjacent.prev}
        <a
          href={`/docs/${adjacent.prev.slug}`}
          class="dsp-btn group flex flex-col gap-1 bg-[var(--bg-panel)] px-4 py-3 no-underline hover:bg-[var(--bg-panel-hover)]"
          onclick={(e) => {
            e.preventDefault();
            if (adjacent.prev) wikiStore.navigate(adjacent.prev.slug);
          }}
        >
          <span class="gestalt-sublabel">← {t(UI_LABELS.previous, wikiStore.locale)}</span>
          <span class="text-sm font-medium text-white/88 group-hover:text-[var(--accent-text)]">
            {t(adjacent.prev.title, wikiStore.locale)}
          </span>
        </a>
      {:else}
        <div class="bg-[var(--bg-panel)]"></div>
      {/if}

      {#if adjacent.next}
        <a
          href={`/docs/${adjacent.next.slug}`}
          class="dsp-btn group flex flex-col items-end gap-1 bg-[var(--bg-panel)] px-4 py-3 text-right no-underline hover:bg-[var(--bg-panel-hover)]"
          onclick={(e) => {
            e.preventDefault();
            if (adjacent.next) wikiStore.navigate(adjacent.next.slug);
          }}
        >
          <span class="gestalt-sublabel">{t(UI_LABELS.next, wikiStore.locale)} →</span>
          <span class="text-sm font-medium text-white/88 group-hover:text-[var(--accent-text)]">
            {t(adjacent.next.title, wikiStore.locale)}
          </span>
        </a>
      {:else}
        <div class="bg-[var(--bg-panel)]"></div>
      {/if}
    </nav>

    <footer class="mt-8 border-t border-white/[0.06] pt-4 pb-6 text-[11px] leading-relaxed text-[var(--muted)]">
      <p class="m-0">{t(UI_LABELS.footerNotice, wikiStore.locale)}</p>
    </footer>
  </article>
</main>
