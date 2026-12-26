<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, UI_LABELS, WIKI_CATEGORIES, t } from '../config/site';
  import { getArticlesByCategory } from '../data/articles';
  import { wikiStore } from '../stores/wiki.svelte';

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

{#snippet navTree()}
  <!-- Gestalt Proximity: 20px between semantic groups, 2px inside each group -->
  <div class="flex flex-col gap-5">
    <div>
      <a
        href="/"
        class={[
          'dsp-btn flex items-center justify-between border-l-2 py-1.5 pl-2.5 pr-2 text-[0.835rem] leading-snug no-underline',
          wikiStore.isHome
            ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white/95'
            : 'border-transparent text-white/65 hover:bg-white/[0.035] hover:text-white/92'
        ]}
        aria-current={wikiStore.isHome ? 'page' : undefined}
        onclick={(e) => {
          e.preventDefault();
          wikiStore.navigateHome();
        }}
      >
        <span>{t(UI_LABELS.wikiHome, wikiStore.locale)}</span>
        <span class="font-mono text-[10px] text-white/35">/</span>
      </a>
    </div>

    {#each WIKI_CATEGORIES as category (category.id)}
      <div>
        <div class="gestalt-sublabel mb-1.5 px-2.5">
          {t(category.title, wikiStore.locale)}
        </div>
        <ul class="m-0 list-none space-y-0.5 p-0">
          {#each getArticlesByCategory(category.id) as article (article.slug)}
            <li>
              <a
                href={`/${article.slug}`}
                class={[
                  'dsp-btn flex items-center border-l-2 py-1.5 pl-2.5 pr-2 text-[0.835rem] leading-snug no-underline',
                  wikiStore.activeSlug === article.slug
                    ? 'border-[var(--accent)] bg-white/[0.06] font-semibold text-white/95'
                    : 'border-transparent text-white/60 hover:bg-white/[0.035] hover:text-white/90'
                ]}
                aria-current={wikiStore.activeSlug === article.slug ? 'page' : undefined}
                onclick={(e) => {
                  e.preventDefault();
                  wikiStore.navigate(article.slug);
                }}
              >
                <span class="truncate">{t(article.title, wikiStore.locale)}</span>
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
          <span class="text-[10px] text-white/40" aria-hidden="true">↗</span>
        </a>
        <a
          href={SITE_CONFIG.links.releases}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md px-2.5 py-1.5 text-white/55 no-underline transition-colors duration-150 hover:bg-white/[0.04] hover:text-white/90"
        >
          <span>{t(UI_LABELS.releasesLink, wikiStore.locale)}</span>
          <span class="text-[10px] text-white/40" aria-hidden="true">↗</span>
        </a>
        <a
          href={SITE_CONFIG.links.synapseKit}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between rounded-md px-2.5 py-1.5 text-white/55 no-underline transition-colors duration-150 hover:bg-white/[0.04] hover:text-white/90"
        >
          <span>{t(UI_LABELS.ecosystemLink, wikiStore.locale)}</span>
          <span class="text-[10px] text-white/40" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
{/snippet}

<!-- Desktop Grounded Left Rail (Figure-Ground: #111114 rail vs #0E0E10 canvas) -->
<aside
  class="hidden w-[252px] shrink-0 border-r border-white/[0.08] bg-[var(--bg-rail)] lg:block"
  aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}
>
  <nav class="sticky top-[52px] max-h-[calc(100svh-52px)] overflow-y-auto px-3 py-5">
    {@render navTree()}
  </nav>
</aside>

<!-- Mobile Swipeable Navigation Drawer (native <dialog>) -->
<dialog
  bind:this={drawerEl}
  id="wiki-mobile-drawer"
  class="drawer-dialog lg:hidden"
  aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}
>
  <div bind:this={scrollerEl} class="drawer-scroller">
    <nav bind:this={sheetEl} class="drawer-sheet">
      <div class="flex h-[52px] items-center justify-between border-b border-white/10 px-3.5">
        <div class="flex items-center gap-2">
          <img src="/icon.png" alt="" width="20" height="20" class="h-5 w-5 rounded-[4px]" />
          <span class="text-sm font-semibold text-white/92">{SITE_CONFIG.name}</span>
          <span class="font-mono text-[11px] text-white/50">Wiki</span>
        </div>
        <!-- HTML <dialog> 드로어 명세에 따라 닫기 버튼에 초기 포커스 지정 -->
        <!-- svelte-ignore a11y_autofocus -->
        <button
          type="button"
          class="dsp-btn inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white/85 hover:bg-white/[0.1]"
          aria-label={t(UI_LABELS.closeMenu, wikiStore.locale)}
          autofocus
          onclick={closeDrawerElement}
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div class="flex-1 overflow-y-auto px-3 py-5">
        {@render navTree()}
      </div>
    </nav>
  </div>
</dialog>
