<script lang="ts">
  import { onMount } from 'svelte';
  import { getRouteMeta } from './lib/config/routes';
  import { UI_LABELS, t } from './lib/config/site';
  import { wikiStore } from './lib/stores/wiki.svelte';
  import ArticleView from './lib/components/ArticleView.svelte';
  import BenchmarksView from './lib/components/BenchmarksView.svelte';
  import ExamplesView from './lib/components/ExamplesView.svelte';
  import Header from './lib/components/Header.svelte';
  import HomeView from './lib/components/HomeView.svelte';
  import InstallView from './lib/components/InstallView.svelte';
  import PlaygroundView from './lib/components/PlaygroundView.svelte';
  import SearchModal from './lib/components/SearchModal.svelte';
  import Sidebar from './lib/components/Sidebar.svelte';
  import TableOfContents from './lib/components/TableOfContents.svelte';

  onMount(() => wikiStore.init());

  $effect(() => {
    const meta = getRouteMeta(wikiStore.pageKind, wikiStore.currentArticle, wikiStore.locale);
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
  class="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 py-1.5 focus:text-xs focus:font-semibold focus:text-white"
>
  {t(UI_LABELS.skipToContent, wikiStore.locale)}
</a>

<div class="flex min-h-svh flex-col bg-[var(--bg-canvas)]">
  <Header />

  {#if wikiStore.isDocs}
    <div class="mx-auto flex w-full max-w-[1380px] flex-1 items-stretch">
      <Sidebar />
      <ArticleView />
      <TableOfContents />
    </div>
  {:else}
    <!-- 모바일 드로어만 마운트(데스크톱 좌측 레일은 /docs/* 전용) -->
    <Sidebar />
    {#if wikiStore.pageKind === 'home'}
      <HomeView />
    {:else if wikiStore.pageKind === 'playground'}
      <PlaygroundView />
    {:else if wikiStore.pageKind === 'install'}
      <InstallView />
    {:else if wikiStore.pageKind === 'benchmarks'}
      <BenchmarksView />
    {:else if wikiStore.pageKind === 'examples'}
      <ExamplesView />
    {/if}
  {/if}
</div>

<SearchModal />
