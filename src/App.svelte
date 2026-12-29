<script lang="ts">
  import { onMount, type Component } from 'svelte';
  import { getRouteMeta } from './lib/config/routes';
  import { UI_LABELS, t } from './lib/config/site';
  import { wikiStore } from './lib/stores/wiki.svelte';
  import Header from './lib/components/Header.svelte';
  import Sidebar from './lib/components/Sidebar.svelte';

  type AsyncViewLoader = () => Promise<{ default: Component }>;

  const VIEW_LOADERS: Readonly<Record<string, AsyncViewLoader>> = {
    home: () => import('./lib/components/HomeView.svelte'),
    learn: () => import('./lib/components/LearnHubView.svelte'),
    learnChapter: () => import('./lib/components/LearnChapterView.svelte'),
    learnSidebar: () => import('./lib/components/LearnSidebar.svelte'),
    docsArticle: () => import('./lib/components/ArticleView.svelte'),
    docsToc: () => import('./lib/components/TableOfContents.svelte'),
    playground: () => import('./lib/components/PlaygroundView.svelte'),
    install: () => import('./lib/components/InstallView.svelte'),
    benchmarks: () => import('./lib/components/BenchmarksView.svelte'),
    examples: () => import('./lib/components/ExamplesView.svelte'),
    searchModal: () => import('./lib/components/SearchModal.svelte')
  };

  const viewCache = new Map<string, Promise<Component>>();

  function loadView(key: keyof typeof VIEW_LOADERS): Promise<Component> {
    const existing = viewCache.get(key);
    if (existing) {
      return existing;
    }
    const pending = VIEW_LOADERS[key]().then((mod) => mod.default);
    viewCache.set(key, pending);
    return pending;
  }

  let searchMounted = $state(false);

  $effect(() => {
    if (wikiStore.searchOpen && !searchMounted) {
      searchMounted = true;
    }
  });

  onMount(() => wikiStore.init());

  $effect(() => {
    const meta = getRouteMeta(
      wikiStore.pageKind,
      wikiStore.currentArticleMeta,
      wikiStore.locale,
      wikiStore.currentManualMeta
    );
    document.title = meta.title;

    try {
      const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (descEl) descEl.content = meta.description;

      const ogTitleEl = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
      if (ogTitleEl) ogTitleEl.content = meta.title;

      const ogDescEl = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
      if (ogDescEl) ogDescEl.content = meta.description;

      const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (ogUrlEl) ogUrlEl.content = meta.canonicalUrl;

      const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.href = meta.canonicalUrl;
    } catch {
      // 헤드 메타 태그 접근 불가 환경 무시
    }
  });
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-md focus:bg-[var(--accent-btn)] focus:px-3 py-1.5 focus:text-xs focus:font-semibold focus:text-white"
>
  {t(UI_LABELS.skipToContent, wikiStore.locale)}
</a>

<div class="flex min-h-svh flex-col bg-[var(--bg-canvas)]">
  <Header />

  {#if wikiStore.isDocs}
    <div class="mx-auto flex w-full max-w-[1380px] flex-1 items-stretch">
      <Sidebar />
      {#await loadView('docsArticle')}
        <main id="main-content" class="flex-1 px-6 py-10 text-sm text-[var(--muted)]" aria-busy="true">
          {wikiStore.locale === 'ko' ? '문서를 불러오는 중…' : 'Loading documentation…'}
        </main>
      {:then ArticleViewComp}
        <ArticleViewComp />
      {:catch}
        <main id="main-content" class="flex-1 px-6 py-10 text-sm text-[var(--err)]">
          {wikiStore.locale === 'ko' ? '문서를 불러오지 못했습니다. 새로고침해 주세요.' : 'Failed to load documentation. Please refresh.'}
        </main>
      {/await}
      {#await loadView('docsToc') then TocComp}
        <TocComp />
      {:catch}
        <!-- 목차 로딩 실패 시 본문만 유지 -->
      {/await}
    </div>
  {:else if wikiStore.isLearnChapter}
    <div class="mx-auto flex w-full max-w-[1380px] flex-1 items-stretch">
      <Sidebar />
      {#await loadView('learnSidebar') then LearnSidebarComp}
        <LearnSidebarComp />
      {:catch}
        <!-- 사이드바 로딩 실패 시 본문만 유지 -->
      {/await}
      {#await loadView('learnChapter')}
        <main id="main-content" class="flex-1 px-6 py-10 text-sm text-[var(--muted)]" aria-busy="true">
          {wikiStore.locale === 'ko' ? '학습 매뉴얼 챕터를 불러오는 중…' : 'Loading manual chapter…'}
        </main>
      {:then LearnChapterComp}
        <LearnChapterComp />
      {:catch}
        <main id="main-content" class="flex-1 px-6 py-10 text-sm text-[var(--err)]">
          {wikiStore.locale === 'ko' ? '챕터를 불러오지 못했습니다. 새로고침해 주세요.' : 'Failed to load chapter. Please refresh.'}
        </main>
      {/await}
      {#await loadView('docsToc') then TocComp}
        <TocComp />
      {:catch}
        <!-- 목차 로딩 실패 시 본문만 유지 -->
      {/await}
    </div>
  {:else}
    <!-- 모바일 드로어만 마운트(데스크톱 좌측 레일은 /docs/* 전용) -->
    <Sidebar />
    {#await loadView(wikiStore.pageKind)}
      <main id="main-content" class="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-6 py-16 text-sm text-[var(--muted)]" aria-busy="true">
        {wikiStore.locale === 'ko' ? '페이지를 불러오는 중…' : 'Loading page…'}
      </main>
    {:then ActiveViewComp}
      <ActiveViewComp />
    {:catch}
      <main id="main-content" class="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-6 py-16 text-sm text-[var(--err)]">
        {wikiStore.locale === 'ko' ? '페이지를 불러오지 못했습니다. 새로고침해 주세요.' : 'Failed to load page. Please refresh.'}
      </main>
    {/await}
  {/if}
</div>

{#if searchMounted}
  {#await loadView('searchModal') then SearchModalComp}
    <SearchModalComp />
  {:catch}
    <!-- 검색 모달 로딩 실패 무시 -->
  {/await}
{/if}
