<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, UI_LABELS, t } from './lib/config/site';
  import { wikiStore } from './lib/stores/wiki.svelte';
  import ArticleView from './lib/components/ArticleView.svelte';
  import Header from './lib/components/Header.svelte';
  import HomeView from './lib/components/HomeView.svelte';
  import SearchModal from './lib/components/SearchModal.svelte';
  import Sidebar from './lib/components/Sidebar.svelte';
  import TableOfContents from './lib/components/TableOfContents.svelte';

  onMount(() => wikiStore.init());

  $effect(() => {
    if (wikiStore.isHome) {
      document.title = `${SITE_CONFIG.name} Wiki — ${t(UI_LABELS.brandSubtitle, wikiStore.locale)}`;
    } else {
      const title = t(wikiStore.currentArticle.title, wikiStore.locale);
      document.title = `${title} — ${SITE_CONFIG.name} Wiki`;
    }
  });
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 py-1.5 focus:text-xs focus:font-semibold focus:text-white"
>
  {t(UI_LABELS.skipToContent, wikiStore.locale)}
</a>

<div class="flex min-h-svh flex-col">
  <Header />

  <div class="mx-auto flex w-full max-w-[1380px] flex-1 items-stretch">
    <Sidebar />
    {#if wikiStore.isHome}
      <HomeView />
    {:else}
      <ArticleView />
      <TableOfContents />
    {/if}
  </div>
</div>

<SearchModal />
