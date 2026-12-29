<script lang="ts">
  import { onMount } from 'svelte';
  import { UI_LABELS, t } from '../config/site';
  import { ARTICLE_META_BY_SLUG } from '../data/routeManifest';
  import {
    MANUAL_CHAPTERS,
    MANUAL_CHAPTERS_BY_SLUG,
    MANUAL_PARTS_BY_ID,
    getAdjacentChapters
  } from '../data/manual';
  import { manualStore } from '../stores/manual.svelte';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { CalloutTone } from '../types/wiki';
  import { renderInlineProse } from '../utils/snHighlight';
  import ChapterQuiz from './ChapterQuiz.svelte';
  import CodeBlock from './CodeBlock.svelte';
  import Footer from './Footer.svelte';
  import InlineLab from './InlineLab.svelte';

  const CALLOUT_ACCENTS: Record<CalloutTone, string> = {
    info: 'border-l-[var(--accent)]',
    tip: 'border-l-[var(--ok)]',
    warning: 'border-l-[var(--accent)]',
    security: 'border-l-[var(--err)]'
  };

  let chapter = $derived(
    (wikiStore.activeManualSlug ? MANUAL_CHAPTERS_BY_SLUG.get(wikiStore.activeManualSlug) : null) ??
      MANUAL_CHAPTERS[0]
  );
  let chapterPos = $derived(Math.max(1, MANUAL_CHAPTERS.findIndex((c) => c.slug === chapter.slug) + 1));
  let part = $derived(MANUAL_PARTS_BY_ID.get(chapter.partId));
  let adjacent = $derived(getAdjacentChapters(chapter.slug));
  let completed = $derived(manualStore.isCompleted(chapter.slug));

  let relatedDocs = $derived.by(() =>
    chapter.relatedDocSlugs
      .map((slug) => ARTICLE_META_BY_SLUG.get(slug))
      .filter((a): a is NonNullable<typeof a> => a !== undefined)
  );

  $effect(() => {
    const items = chapter.sections.map((s) => ({ id: s.id, title: s.title }));
    items.push({
      id: 'chapter-lab',
      title: { ko: '직접 해보기 (실습)', en: 'Hands-On Lab' }
    });
    if (chapter.quiz.length > 0) {
      items.push({
        id: 'chapter-quiz',
        title: { ko: '이해도 체크 퀴즈', en: 'Knowledge Quiz' }
      });
    }
    wikiStore.tocItems = items;
  });

  onMount(() => {
    manualStore.ensureLoaded();
  });

  $effect(() => {
    manualStore.markVisited(chapter.slug);
  });
</script>

<main id="main-content" class="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
  <article class="mx-auto max-w-[820px]">
    <!-- Breadcrumb & Chapter Meta -->
    <header class="border-b border-white/10 pb-6">
      <div class="gestalt-sublabel mb-2.5 flex flex-wrap items-center gap-2">
        <a
          href="/learn"
          class="text-[var(--muted)] no-underline hover:text-white/95"
          onclick={(e) => {
            e.preventDefault();
            wikiStore.navigateLearn();
          }}
        >
          {wikiStore.locale === 'ko' ? '학습 매뉴얼' : 'learn'}
        </a>
        <span class="text-white/25" aria-hidden="true">/</span>
        {#if part}
          <span class="text-[var(--muted)]">{t(part.title, wikiStore.locale)}</span>
          <span class="text-white/25" aria-hidden="true">/</span>
        {/if}
        <span class="tabular font-mono text-[var(--accent-text)]">
          CH {String(chapter.number).padStart(2, '0')} · {chapterPos} / {MANUAL_CHAPTERS.length}
        </span>
      </div>

      <h1 class="m-0 text-2xl font-bold tracking-[-0.015em] text-white sm:text-[2rem] sm:leading-[1.3]">
        {t(chapter.title, wikiStore.locale)}
      </h1>

      <p class="mt-3 mb-0 text-[1rem] leading-[1.78] text-[var(--ink-secondary)]">
        {@html renderInlineProse(t(chapter.summary, wikiStore.locale))}
      </p>

      <div class="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span class="tabular rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 font-medium text-white/85">
          ~{chapter.estimatedMinutes} {wikiStore.locale === 'ko' ? '분' : 'min'}
        </span>
        <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 font-medium text-[var(--accent-text)]">
          {chapter.runtimeScope === 'browser'
            ? wikiStore.locale === 'ko'
              ? '브라우저 WASM 실습 지원'
              : 'In-Browser WASM Lab'
            : wikiStore.locale === 'ko'
              ? '로컬 snc CLI · Codespaces'
              : 'Local snc CLI / Codespaces'}
        </span>
        <button
          type="button"
          class={[
            'dsp-btn ml-auto rounded border px-3 py-1 text-xs font-semibold',
            completed
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              : 'border-white/15 bg-white/[0.04] text-white/85 hover:border-white/30 hover:text-white'
          ]}
          onclick={() => manualStore.toggleCompleted(chapter.slug)}
        >
          {completed
            ? wikiStore.locale === 'ko'
              ? '✓ 학습 완료됨'
              : '✓ Completed'
            : wikiStore.locale === 'ko'
              ? '○ 이 장 완료 표시'
              : '○ Mark Complete'}
        </button>
      </div>

      <!-- Learning Objectives -->
      <div class="mt-5 rounded-lg border border-white/10 bg-[var(--bg-panel)] p-4">
        <div class="gestalt-sublabel mb-2.5 text-[var(--accent-text)]">
          {wikiStore.locale === 'ko' ? '이 장에서 배우는 것' : 'What You Will Learn'}
        </div>
        <ul class="m-0 list-none space-y-2 p-0 text-[0.9rem] leading-[1.68] text-[var(--ink-body)]">
          {#each chapter.objectives as obj, oi (oi)}
            <li class="flex items-start gap-2">
              <span class="mt-0.5 font-mono text-[10px] text-[var(--accent-text)]">▸</span>
              <span>{@html renderInlineProse(t(obj, wikiStore.locale))}</span>
            </li>
          {/each}
        </ul>
      </div>
    </header>

    <!-- Chapter Lesson Sections -->
    <div class="mt-8 space-y-10">
      {#each chapter.sections as section (section.id)}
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
              {/if}
            {/each}
          </div>
        </section>
      {/each}

      <!-- Hands-on Lab Section -->
      <section id="chapter-lab" tabindex="-1" class="scroll-mt-20 outline-none">
        <h2 class="mt-0 mb-3.5 text-lg font-semibold tracking-tight text-white/92 sm:text-[1.2rem]">
          {wikiStore.locale === 'ko' ? '직접 해보기 (Hands-On 실습)' : 'Hands-On Lab'}
        </h2>
        <InlineLab lab={chapter.lab} />
      </section>

      <!-- Concept Check Quiz Section -->
      {#if chapter.quiz.length > 0}
        <section id="chapter-quiz" tabindex="-1" class="scroll-mt-20 outline-none">
          <h2 class="mt-0 mb-3.5 text-lg font-semibold tracking-tight text-white/92 sm:text-[1.2rem]">
            {wikiStore.locale === 'ko' ? '이해도 체크 퀴즈' : 'Knowledge Check Quiz'}
          </h2>
          <ChapterQuiz questions={chapter.quiz} />
        </section>
      {/if}

      <!-- Related Reference Docs -->
      {#if relatedDocs.length > 0}
        <section class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-4">
          <div class="gestalt-sublabel mb-2.5">
            {wikiStore.locale === 'ko' ? '심화 레퍼런스 문서 (/docs) 바로가기' : 'Deep Reference Docs (/docs)'}
          </div>
          <div class="flex flex-wrap gap-2">
            {#each relatedDocs as doc (doc.slug)}
              <a
                href={`/docs/${doc.slug}`}
                class="dsp-btn inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs text-white/80 no-underline hover:border-[var(--accent-border)] hover:text-white"
                onclick={(e) => {
                  e.preventDefault();
                  wikiStore.navigate(doc.slug);
                }}
              >
                <span>{t(doc.title, wikiStore.locale)}</span>
                <span class="font-mono text-[10px] text-white/55">↗</span>
              </a>
            {/each}
          </div>
        </section>
      {/if}
    </div>

    <!-- Complete Toggle + Prev/Next Chapter Navigation -->
    <div class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
      <button
        type="button"
        class={[
          'dsp-btn rounded-md border px-4 py-2 text-xs font-semibold',
          completed
            ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
            : 'border-[var(--accent-btn)] bg-[var(--accent-btn)] text-white hover:bg-[var(--accent-btn-hover)]'
        ]}
        onclick={() => {
          manualStore.markCompleted(chapter.slug);
          if (adjacent.next) {
            wikiStore.navigateLearn(adjacent.next.slug);
          }
        }}
      >
        {#if adjacent.next}
          {wikiStore.locale === 'ko'
            ? `✓ ${chapter.number}장 완료하고 ${adjacent.next.number}장으로 →`
            : `✓ Complete Ch ${chapter.number} & Continue to Ch ${adjacent.next.number} →`}
        {:else}
          {wikiStore.locale === 'ko'
            ? `✓ ${chapter.number}장 완주 완료 표시`
            : '✓ Complete Final Chapter'}
        {/if}
      </button>

      <a
        href="/learn"
        class="text-xs text-white/55 no-underline hover:text-white"
        onclick={(e) => {
          e.preventDefault();
          wikiStore.navigateLearn();
        }}
      >
        {wikiStore.locale === 'ko'
          ? `전체 ${MANUAL_CHAPTERS.length}장 목차로 돌아가기`
          : `Back to all ${MANUAL_CHAPTERS.length} chapters`}
      </a>
    </div>

    <nav
      class="mt-6 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2"
      aria-label="Chapter pagination"
    >
      {#if adjacent.prev}
        <a
          href={`/learn/${adjacent.prev.slug}`}
          class="dsp-btn group flex flex-col gap-1 bg-[var(--bg-panel)] px-4 py-3 no-underline hover:bg-[var(--bg-panel-hover)]"
          onclick={(e) => {
            e.preventDefault();
            wikiStore.navigateLearn(adjacent.prev!.slug);
          }}
        >
          <span class="gestalt-sublabel">← {t(UI_LABELS.previous, wikiStore.locale)}</span>
          <span class="text-xs font-semibold text-white/88 group-hover:text-[var(--accent-text)]">
            {t(adjacent.prev.title, wikiStore.locale)}
          </span>
        </a>
      {:else}
        <div class="bg-[var(--bg-panel)]"></div>
      {/if}

      {#if adjacent.next}
        <a
          href={`/learn/${adjacent.next.slug}`}
          class="dsp-btn group flex flex-col items-end gap-1 bg-[var(--bg-panel)] px-4 py-3 text-right no-underline hover:bg-[var(--bg-panel-hover)]"
          onclick={(e) => {
            e.preventDefault();
            wikiStore.navigateLearn(adjacent.next!.slug);
          }}
        >
          <span class="gestalt-sublabel">{t(UI_LABELS.next, wikiStore.locale)} →</span>
          <span class="text-xs font-semibold text-white/88 group-hover:text-[var(--accent-text)]">
            {t(adjacent.next.title, wikiStore.locale)}
          </span>
        </a>
      {:else}
        <div class="bg-[var(--bg-panel)]"></div>
      {/if}
    </nav>

    <Footer />
  </article>
</main>
