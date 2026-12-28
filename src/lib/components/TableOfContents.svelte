<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText } from '../types/wiki';

  interface TocItem {
    readonly id: string;
    readonly title: LocalizedText;
  }

  let tocNavEl = $state<HTMLElement | null>(null);
  let activeId = $state<string>('');

  let tocItems = $derived.by<readonly TocItem[]>(() => {
    if (wikiStore.isLearnChapter && wikiStore.currentManualChapter) {
      const ch = wikiStore.currentManualChapter;
      const items: TocItem[] = ch.sections.map((s) => ({ id: s.id, title: s.title }));
      items.push({
        id: 'chapter-lab',
        title: { ko: '직접 해보기 (실습)', en: 'Hands-On Lab' }
      });
      if (ch.quiz.length > 0) {
        items.push({
          id: 'chapter-quiz',
          title: { ko: '이해도 체크 퀴즈', en: 'Knowledge Quiz' }
        });
      }
      return items;
    }
    return wikiStore.currentArticle.sections.map((s) => ({ id: s.id, title: s.title }));
  });

  $effect(() => {
    const sectionIds = tocItems.map((s) => s.id);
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

{#if tocItems.length > 0}
  <aside
    class="hidden w-[220px] shrink-0 xl:block"
    aria-label={t(UI_LABELS.onThisPage, wikiStore.locale)}
  >
    <div class="sticky top-[var(--header-h)] max-h-[calc(100svh-var(--header-h))] overflow-y-auto py-8 pl-4 pr-3">
      <div class="gestalt-sublabel mb-3 pl-3">
        {t(UI_LABELS.onThisPage, wikiStore.locale)}
      </div>
      <nav bind:this={tocNavEl} class="toc-nav border-l border-white/10">
        {#each tocItems as item (item.id)}
          <a
            href={`#${item.id}`}
            class={['toc-link', activeId === item.id && 'target-current']}
            aria-current={activeId === item.id ? 'true' : undefined}
            onclick={(e) => {
              e.preventDefault();
              activeId = item.id;
              wikiStore.scrollToSection(item.id);
            }}
          >
            {t(item.title, wikiStore.locale)}
          </a>
        {/each}
      </nav>
    </div>
  </aside>
{/if}
