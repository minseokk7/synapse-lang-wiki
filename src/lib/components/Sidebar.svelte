<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, TOP_NAV_ITEMS, UI_LABELS, WIKI_CATEGORIES, t } from '../config/site';
  import { MANUAL_META_BY_SLUG, getArticleMetasByCategory } from '../data/routeManifest';
  import { wikiStore } from '../stores/wiki.svelte';
  import { renderInlineProse } from '../utils/snHighlight';

  const MANUAL_ITEMS = Array.from(MANUAL_META_BY_SLUG.values());

  const CATEGORY_GROUPS = WIKI_CATEGORIES.map((category) => ({
    category,
    items: getArticleMetasByCategory(category.id)
  })).filter((group) => group.items.length > 0);

  let drawerEl = $state<HTMLDialogElement | null>(null);
  let scrollerEl = $state<HTMLDivElement | null>(null);
  let sheetEl = $state<HTMLElement | null>(null);

  async function openDrawerElement(): Promise<void> {
    if (!drawerEl || !scrollerEl) return;
    if (!drawerEl.open) {
      drawerEl.showModal();
    }

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scrollerEl.scrollTo({ left: scrollerEl.offsetWidth, behavior: 'instant' });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scrollerEl.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawerElement(): void {
    wikiStore.drawerOpen = false;
    if (!drawerEl || !scrollerEl || !drawerEl.open) return;
    scrollerEl.scrollTo({ left: scrollerEl.offsetWidth, behavior: 'auto' });
  }

  $effect(() => {
    if (wikiStore.drawerOpen) {
      void openDrawerElement();
    } else if (drawerEl?.open) {
      closeDrawerElement();
    }
  });

  onMount(() => {
    if (!drawerEl || !scrollerEl || !sheetEl) return;
    const drawer = drawerEl;
    const scroller = scrollerEl;
    const sheet = sheetEl;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          wikiStore.drawerOpen = false;
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    const onScrollFallback = () => {
      const sheetWidth = Math.max(sheet.offsetWidth, 1);
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheetWidth));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', onScrollFallback, { passive: true });
    }

    const onBackdropClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !sheet.contains(event.target)) {
        closeDrawerElement();
      }
    };

    const onCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawerElement();
      } else {
        wikiStore.drawerOpen = false;
      }
    };

    drawer.addEventListener('click', onBackdropClick);
    drawer.addEventListener('cancel', onCancel);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', onScrollFallback);
      }
      drawer.removeEventListener('click', onBackdropClick);
      drawer.removeEventListener('cancel', onCancel);
    };
  });
</script>

{#snippet docsTree(includeHubs: boolean)}
  <div class="flex flex-col gap-5">
    {#if includeHubs}
      <div class="border-b border-white/[0.08] pb-3">
        <div class="gestalt-sublabel mb-1.5 px-2.5">
          {wikiStore.locale === 'ko' ? '사이트 탐색' : 'Site Navigation'}
        </div>
        <ul class="m-0 list-none space-y-0.5 p-0">
          <li>
            <a
              href="/"
              class={[
                'dsp-btn flex items-center justify-between border-l-2 py-1.5 pl-2.5 pr-2 text-[0.84rem] no-underline',
                wikiStore.isHome
                  ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white/95'
                  : 'border-transparent text-white/65 hover:bg-white/[0.035] hover:text-white/92'
              ]}
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigateHome();
              }}
            >
              <span>{t(UI_LABELS.siteHome, wikiStore.locale)}</span>
              <span class="font-mono text-[10px] text-[var(--muted)]">/</span>
            </a>
          </li>
          {#each TOP_NAV_ITEMS as hub (hub.id)}
            <li>
              <a
                href={hub.path}
                class={[
                  'dsp-btn flex items-center justify-between border-l-2 py-1.5 pl-2.5 pr-2 text-[0.84rem] no-underline',
                  wikiStore.pageKind === hub.id
                    ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white/95'
                    : 'border-transparent text-white/65 hover:bg-white/[0.035] hover:text-white/92'
                ]}
                onclick={(e) => {
                  e.preventDefault();
                  wikiStore.navigatePath(hub.path);
                }}
              >
                <span>{t(hub.label, wikiStore.locale)}</span>
                <span class="font-mono text-[10px] text-[var(--muted)]">{hub.path}</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    {/if}

    {#each CATEGORY_GROUPS as group (group.category.id)}
      <div>
        <div class="gestalt-sublabel mb-1.5 px-2.5">
          {t(group.category.title, wikiStore.locale)}
        </div>
        <ul class="m-0 list-none space-y-0.5 p-0">
          {#each group.items as article (article.slug)}
              <li>
                <a
                  href={`/docs/${article.slug}`}
                  class={[
                    'dsp-btn flex items-center border-l-2 py-1.5 pl-2.5 pr-2 text-[0.85rem] leading-snug no-underline',
                    wikiStore.isDocs && wikiStore.activeSlug === article.slug
                      ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white'
                      : 'border-transparent text-[var(--ink-secondary)] hover:bg-white/[0.035] hover:text-white'
                  ]}
                  aria-current={
                    wikiStore.isDocs && wikiStore.activeSlug === article.slug ? 'page' : undefined
                  }
                  onclick={(e) => {
                    e.preventDefault();
                    wikiStore.navigate(article.slug);
                  }}
                >
                  <span class="truncate">{@html renderInlineProse(t(article.title, wikiStore.locale))}</span>
                </a>
              </li>
            {/each}
        </ul>
      </div>
    {/each}

    <div class="border-t border-white/[0.07] pt-3">
      <div class="space-y-0.5 text-xs">
        <a
          href={SITE_CONFIG.links.npm}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md px-2.5 py-1.5 text-white/55 no-underline transition-colors duration-150 hover:bg-white/[0.04] hover:text-white/90"
        >
          <span>{t(UI_LABELS.npmLink, wikiStore.locale)}</span>
          <span class="text-[10px] text-white/55" aria-hidden="true">↗</span>
        </a>
        <a
          href={SITE_CONFIG.links.releases}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md px-2.5 py-1.5 text-white/55 no-underline transition-colors duration-150 hover:bg-white/[0.04] hover:text-white/90"
        >
          <span>{t(UI_LABELS.releasesLink, wikiStore.locale)}</span>
          <span class="text-[10px] text-white/55" aria-hidden="true">↗</span>
        </a>
        <a
          href={SITE_CONFIG.links.synapseKit}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md px-2.5 py-1.5 text-white/55 no-underline transition-colors duration-150 hover:bg-white/[0.04] hover:text-white/90"
        >
          <span>{t(UI_LABELS.ecosystemLink, wikiStore.locale)}</span>
          <span class="text-[10px] text-white/55" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
{/snippet}

<!-- Desktop Grounded Left Rail: shown ONLY inside /docs/* portal -->
{#if wikiStore.isDocs}
  <aside
    class="hidden w-[256px] shrink-0 border-r border-white/[0.08] bg-[var(--bg-rail)] lg:block"
    aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}
  >
    <nav class="sticky top-[var(--header-h)] max-h-[calc(100svh-var(--header-h))] overflow-y-auto px-3 py-5">
      {@render docsTree(false)}
    </nav>
  </aside>
{/if}

<!-- Mobile Swipeable Navigation Drawer (available on every route) -->
<dialog
  bind:this={drawerEl}
  id="wiki-mobile-drawer"
  class="drawer-dialog"
  aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}
>
  <div bind:this={scrollerEl} class="drawer-scroller">
    <nav bind:this={sheetEl} class="drawer-sheet" aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}>
      <div class="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div class="flex items-center gap-2">
          <img
            src="/icon.png"
            alt="Synapse Lang"
            width="20"
            height="20"
            class="h-5 w-5 rounded-[4px] border border-white/12 bg-black/50 object-contain p-0.5"
          />
          <span class="text-sm font-semibold text-white/95">{SITE_CONFIG.name}</span>
        </div>
        <button
          type="button"
          class="dsp-btn inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-xs text-white/75 hover:bg-white/[0.08] hover:text-white"
          aria-label={t(UI_LABELS.closeMenu, wikiStore.locale)}
          onclick={closeDrawerElement}
        >
          ✕
        </button>
      </div>

      {#if wikiStore.isLearn}
        <div class="mb-4 border-b border-[var(--border-fg)] pb-4">
          <div class="mb-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            {wikiStore.locale === 'ko' ? '학습 매뉴얼 17장' : 'Learning Manual (17 Chapters)'}
          </div>
          <ul class="m-0 list-none space-y-0.5 p-0">
            {#each MANUAL_ITEMS as ch (ch.slug)}
              <li>
                <a
                  href={`/learn/${ch.slug}`}
                  class={[
                    'dsp-btn block rounded-[3px] px-2.5 py-1.5 text-xs no-underline',
                    wikiStore.activeManualSlug === ch.slug
                      ? 'bg-[var(--accent-tint)] font-semibold text-[var(--accent-text)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-panel-hover)] hover:text-[var(--ink)]'
                  ]}
                  onclick={(e) => {
                    e.preventDefault();
                    closeDrawerElement();
                    wikiStore.navigateLearn(ch.slug);
                  }}
                >
                  {t(ch.title, wikiStore.locale)}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/if}

      {@render docsTree(true)}
    </nav>
    <div class="drawer-dismiss" aria-hidden="true"></div>
  </div>
</dialog>
