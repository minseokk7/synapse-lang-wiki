<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';

  let tocNavEl = $state<HTMLElement | null>(null);
  let activeId = $state<string>('');

  $effect(() => {
    const sections = wikiStore.currentArticle.sections;
    const sectionIds = sections.map((s) => s.id);
    activeId = sectionIds[0] ?? '';

    if (sectionIds.length === 0) return;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        if (!tocNavEl) return;
        const currentLink = tocNavEl.querySelector<HTMLAnchorElement>('a:target-current');
        const href = currentLink?.getAttribute('href');
        if (href?.startsWith('#')) {
          activeId = href.slice(1);
        }
      };

      const frame = requestAnimationFrame(syncAriaCurrent);
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener('scrollend', syncAriaCurrent);
      };
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  });
</script>

{#if wikiStore.currentArticle.sections.length > 0}
  <aside
    class="hidden w-[220px] shrink-0 xl:block"
    aria-label={t(UI_LABELS.onThisPage, wikiStore.locale)}
  >
    <div class="sticky top-[52px] max-h-[calc(100svh-52px)] overflow-y-auto py-8 pl-4 pr-3">
      <div class="gestalt-sublabel mb-3 pl-3">
        {t(UI_LABELS.onThisPage, wikiStore.locale)}
      </div>
      <nav bind:this={tocNavEl} class="toc-nav border-l border-white/10">
        {#each wikiStore.currentArticle.sections as section (section.id)}
          <a
            href={`#${section.id}`}
            class={['toc-link', activeId === section.id && 'target-current']}
            aria-current={activeId === section.id ? 'true' : undefined}
            onclick={(e) => {
              e.preventDefault();
              activeId = section.id;
              wikiStore.scrollToSection(section.id);
            }}
          >
            {t(section.title, wikiStore.locale)}
          </a>
        {/each}
      </nav>
    </div>
  </aside>
{/if}
