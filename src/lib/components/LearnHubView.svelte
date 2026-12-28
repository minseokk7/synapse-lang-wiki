<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../config/site';
  import {
    MANUAL_CHAPTERS,
    MANUAL_CHAPTERS_BY_SLUG,
    MANUAL_PARTS,
    getChaptersByPart
  } from '../data/manual';
  import { manualStore } from '../stores/manual.svelte';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { ManualDifficulty } from '../types/manual';
  import Footer from './Footer.svelte';

  let partGroups = $derived.by(() =>
    MANUAL_PARTS.map((part) => {
      const rows = getChaptersByPart(part.id).map((ch) => ({
        ch,
        done: manualStore.isCompleted(ch.slug),
        labDone: manualStore.isLabPassed(ch.lab.id),
        diff: DIFFICULTY_LABEL[ch.difficulty]
      }));
      return {
        part,
        rows,
        doneCount: rows.filter((r) => r.done).length
      };
    })
  );

  const DIFFICULTY_LABEL: Record<ManualDifficulty, { ko: string; en: string; cls: string }> = {
    beginner: { ko: '입문', en: 'Beginner', cls: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300' },
    core: { ko: '핵심', en: 'Core', cls: 'border-sky-400/35 bg-sky-500/10 text-sky-300' },
    intermediate: { ko: '중급', en: 'Intermediate', cls: 'border-amber-400/35 bg-amber-500/10 text-amber-300' },
    advanced: { ko: '고급', en: 'Advanced', cls: 'border-violet-400/35 bg-violet-500/10 text-violet-300' }
  };

  const TRACKS = [
    {
      id: 'beginner',
      badge: { ko: '추천 경로 01', en: 'Track 01' },
      title: { ko: '처음부터 끝까지 완전 정복', en: 'Complete A-to-Z Mastery' },
      desc: {
        ko: '0장 문법 치트시트(✅/❌ 대조표)부터 16장 프로덕션 배포까지 순서대로 따라 하며 브라우저 WASM 실습과 퀴즈를 모두 완주합니다.',
        en: 'Follow Chapters 0 (Grammar Cheatsheet) through 16 in order with inline browser WASM labs and quizzes.'
      },
      startSlug: '00-grammar-cheatsheet',
      chaptersLabel: 'Ch 00 → Ch 16'
    },
    {
      id: 'systems',
      badge: { ko: '추천 경로 02', en: 'Track 02' },
      title: { ko: 'Rust · C/C++ 시스템 개발자', en: 'Rust & C/C++ Systems Track' },
      desc: {
        ko: '능력 이펙트(3장) → Zero-Lifetime 소유권(6장) → 3-Hop SMT(7장) → OWN-ISLAND 5계층(9장) → SIMD·FFI(13장)로 핵심 차별점만 빠르게 익힙니다.',
        en: 'Jump straight into Capability Effects (Ch 3), Ownership (Ch 6), SMT (Ch 7), OWN-ISLAND (Ch 9), and SIMD/FFI (Ch 13).'
      },
      startSlug: '06-ownership-raii-pointers',
      chaptersLabel: 'Ch 03 · 06 · 07 · 09 · 13'
    },
    {
      id: 'domain',
      badge: { ko: '추천 경로 03', en: 'Track 03' },
      title: { ko: 'Zero-WebView UI · SNN 오디오 앱', en: 'Native UI & SNN Audio Track' },
      desc: {
        ko: '프로젝트/JSON(12장) → Zero-WebView UI & synapse-dsp-ui(14장) → Q16.16 SNN & Markdown 가중치(15장) → 크로스 배포(16장)를 집중 학습합니다.',
        en: 'Focus on projects/JSON (Ch 12), Zero-WebView UI & synapse-dsp-ui (Ch 14), Q16.16 SNN/MDW (Ch 15), and deployment (Ch 16).'
      },
      startSlug: '14-zero-webview-ui-dsp',
      chaptersLabel: 'Ch 12 · 14 · 15 · 16'
    }
  ] as const;

  let confirmReset = $state<boolean>(false);

  onMount(() => {
    manualStore.ensureLoaded();
  });

  let completedCount = $derived(manualStore.completedSlugs.length);
  let passedLabCount = $derived(manualStore.passedLabIds.length);
  let totalCount = MANUAL_CHAPTERS.length;
  let browserLabCount = MANUAL_CHAPTERS.filter((c) => c.runtimeScope === 'browser').length;
  let progressPct = $derived(Math.round((completedCount / totalCount) * 100));

  let resumeChapter = $derived.by(() => {
    if (manualStore.lastVisitedSlug && MANUAL_CHAPTERS_BY_SLUG.has(manualStore.lastVisitedSlug)) {
      return MANUAL_CHAPTERS_BY_SLUG.get(manualStore.lastVisitedSlug)!;
    }
    const firstIncomplete = MANUAL_CHAPTERS.find((c) => !manualStore.isCompleted(c.slug));
    return firstIncomplete ?? MANUAL_CHAPTERS[0];
  });
</script>

<main id="main-content" class="mx-auto flex w-full max-w-[1160px] flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
  <!-- Hero & Progress Dashboard -->
  <section class="border-b border-white/10 pb-8">
    <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
      <span>THE SYNAPSE LANG MANUAL</span>
      <span class="text-white/25">·</span>
      <span class="text-white/60">5 PARTS · {totalCount} CHAPTERS · {browserLabCount} IN-BROWSER WASM LABS</span>
    </div>

    <h1 class="mt-2.5 mb-0 text-3xl font-bold tracking-tight text-white/95 sm:text-4xl">
      {wikiStore.locale === 'ko'
        ? 'Synapse Lang 공식 학습 매뉴얼'
        : 'The Complete Synapse Lang Learning Manual'}
    </h1>

    <p class="mt-3 max-w-3xl text-[0.98rem] leading-[1.78] text-[var(--ink-secondary)]">
      {wikiStore.locale === 'ko'
        ? '사전식 레퍼런스 문서(/docs)와 별도로, 0장 문법 치트시트(✅/❌ 대조표)와 1장 Hello World부터 불변성·능력 이펙트·제네릭/매크로·Zero-Lifetime 소유권·SMT 계약·OWN-ISLAND·프로덕션 VM·SIMD/FFI·Zero-WebView UI·SNN/MDW·8종 배포까지 순서대로 읽고 직접 실행하며 마스터하는 완전판 교과서입니다.'
        : `Separate from the reference docs (/docs), this structured ${totalCount}-chapter book starts with a Ch 0 Grammar Cheatsheet and teaches every part of Synapse Lang with inline browser WASM labs, quizzes, and saved progress.`}
    </p>

    <!-- Action Bar + Personal Progress Strip -->
    <div class="mt-6 grid gap-4 lg:grid-cols-[1fr_360px]">
      <div class="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          class="dsp-btn inline-flex items-center gap-2 rounded-md bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)]"
          onclick={() => wikiStore.navigateLearn(resumeChapter.slug)}
        >
          <span>
            {completedCount > 0 || manualStore.lastVisitedSlug
              ? wikiStore.locale === 'ko'
                ? `${resumeChapter.number}장 이어서 학습하기`
                : `Resume Chapter ${resumeChapter.number}`
              : wikiStore.locale === 'ko'
                ? '0장 문법 치트시트부터 시작하기'
                : 'Start Chapter 0 (Grammar Guide)'}
          </span>
          <span aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          class="dsp-btn inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-white/85 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          onclick={() => wikiStore.navigate('overview')}
        >
          <span>{wikiStore.locale === 'ko' ? '레퍼런스 문서(/docs) 보기' : 'Browse Reference Docs'}</span>
        </button>

        <button
          type="button"
          class="dsp-btn inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-transparent px-3.5 py-2.5 text-sm font-medium text-white/68 hover:border-white/25 hover:text-white"
          onclick={() => wikiStore.navigatePath('/playground')}
        >
          <span>{wikiStore.locale === 'ko' ? 'WASM 플레이그라운드' : 'WASM Playground'}</span>
        </button>
      </div>

      <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-3.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-white/85">
            {wikiStore.locale === 'ko' ? '나의 학습 진도' : 'Your Progress'}
          </span>
          <span class="tabular font-mono font-semibold text-[var(--accent-text)]">{progressPct}%</span>
        </div>
        <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            class="h-full rounded-full bg-[var(--accent)] transition-all duration-150"
            style={`width: ${progressPct}%`}
          ></div>
        </div>
        <div class="mt-2 flex items-center justify-between text-xs text-[var(--muted)]">
          <span class="tabular">
            {completedCount}/{totalCount} {wikiStore.locale === 'ko' ? '장 완료' : 'chapters'} · {passedLabCount}/{totalCount} {wikiStore.locale === 'ko' ? '실습 통과' : 'labs'}
          </span>
          {#if completedCount > 0 || passedLabCount > 0}
            {#if confirmReset}
              <span class="flex items-center gap-1.5">
                <button
                  type="button"
                  class="text-red-300 underline hover:text-red-200"
                  onclick={() => {
                    manualStore.resetAll();
                    confirmReset = false;
                  }}
                >
                  {wikiStore.locale === 'ko' ? '확인' : 'Confirm'}
                </button>
                <button
                  type="button"
                  class="text-white/50 hover:text-white"
                  onclick={() => {
                    confirmReset = false;
                  }}
                >
                  {wikiStore.locale === 'ko' ? '취소' : 'Cancel'}
                </button>
              </span>
            {:else}
              <button
                type="button"
                class="text-[var(--muted)] hover:text-white/90"
                onclick={() => {
                  confirmReset = true;
                }}
              >
                {wikiStore.locale === 'ko' ? '초기화' : 'Reset'}
              </button>
            {/if}
          {/if}
        </div>
      </div>
    </div>
  </section>

  <!-- Recommended Study Tracks -->
  <section class="mt-8">
    <div class="gestalt-sublabel mb-3">
      {wikiStore.locale === 'ko' ? '목적별 추천 학습 경로' : 'Recommended Study Tracks'}
    </div>
    <div class="grid gap-3 md:grid-cols-3">
      {#each TRACKS as tr (tr.id)}
        <button
          type="button"
          class="dsp-btn group flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-4 text-left hover:border-[var(--accent-border)] hover:bg-[var(--bg-panel-hover)]"
          onclick={() => wikiStore.navigateLearn(tr.startSlug)}
        >
          <div>
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[var(--accent-text)]">{t(tr.badge, wikiStore.locale)}</span>
              <span class="font-mono text-[11px] text-[var(--muted)]">{tr.chaptersLabel}</span>
            </div>
            <h2 class="mt-2 mb-0 text-[0.95rem] font-semibold text-white group-hover:text-white">
              {t(tr.title, wikiStore.locale)}
            </h2>
            <p class="mt-1.5 mb-0 text-[0.84rem] leading-[1.68] text-[var(--ink-secondary)]">
              {t(tr.desc, wikiStore.locale)}
            </p>
          </div>
          <div class="mt-3 text-xs font-semibold text-[var(--accent-text)]">
            {wikiStore.locale === 'ko' ? '이 경로로 시작 →' : 'Start this track →'}
          </div>
        </button>
      {/each}
    </div>
  </section>

  <!-- 5-Part Complete Curriculum -->
  <section class="mt-10 space-y-8">
    {#each partGroups as group (group.part.id)}
      <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] overflow-hidden">
        <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 bg-white/[0.025] px-4 py-3.5">
          <div>
            <h2 class="m-0 text-base font-bold text-white">
              {t(group.part.title, wikiStore.locale)}
            </h2>
            <p class="mt-1 mb-0 text-[0.84rem] leading-relaxed text-[var(--muted)]">
              {t(group.part.subtitle, wikiStore.locale)}
            </p>
          </div>
          <span class="tabular font-mono text-xs text-[var(--muted)]">
            {group.doneCount} / {group.rows.length}
          </span>
        </div>

        <div class="grid gap-px bg-white/[0.08] md:grid-cols-2">
          {#each group.rows as row (row.ch.slug)}
            <a
              href={`/learn/${row.ch.slug}`}
              class="group flex flex-col justify-between bg-[var(--bg-panel)] p-4 no-underline transition-colors duration-150 hover:bg-[var(--bg-panel-hover)]"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigateLearn(row.ch.slug);
              }}
            >
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span class="tabular font-mono font-semibold text-[var(--muted)]">
                      CH {String(row.ch.number).padStart(2, '0')}
                    </span>
                    <span class={`rounded border px-1.5 py-0.5 font-medium ${row.diff.cls}`}>
                      {wikiStore.locale === 'ko' ? row.diff.ko : row.diff.en}
                    </span>
                    <span class="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[var(--ink-secondary)]">
                      {row.ch.runtimeScope === 'browser'
                        ? wikiStore.locale === 'ko'
                          ? 'WASM 실습'
                          : 'WASM Lab'
                        : wikiStore.locale === 'ko'
                          ? '로컬 snc'
                          : 'Local CLI'}
                    </span>
                  </div>

                  <div class="flex items-center gap-1.5 text-[11px]">
                    <span class="tabular font-mono text-[var(--muted)]">~{row.ch.estimatedMinutes}m</span>
                    {#if row.done}
                      <span class="rounded border border-emerald-400/35 bg-emerald-500/12 px-1.5 py-0.5 font-semibold text-emerald-300">
                        ✓ {wikiStore.locale === 'ko' ? '완료' : 'Done'}
                      </span>
                    {/if}
                  </div>
                </div>

                <h3 class="mt-2.5 mb-0 text-[0.98rem] font-semibold leading-snug text-white group-hover:text-[var(--accent-text)]">
                  {t(row.ch.title, wikiStore.locale)}
                </h3>

                <p class="mt-1.5 mb-0 text-[0.84rem] leading-[1.68] text-[var(--ink-secondary)]">
                  {t(row.ch.summary, wikiStore.locale)}
                </p>
              </div>

              <div class="mt-3.5 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-xs text-[var(--muted)]">
                <span>
                  {row.ch.sections.length} {wikiStore.locale === 'ko' ? '섹션' : 'sections'} · 1 {wikiStore.locale === 'ko' ? '실습' : 'lab'} · {row.ch.quiz.length} {wikiStore.locale === 'ko' ? '퀴즈' : 'quiz'}
                  {#if row.labDone}
                    · <span class="font-medium text-emerald-400">Lab ✓</span>
                  {/if}
                </span>
                <span class="text-white/70 group-hover:text-[var(--accent-text)]">→</span>
              </div>
            </a>
          {/each}
        </div>
      </div>
    {/each}
  </section>

  <Footer />
</main>
