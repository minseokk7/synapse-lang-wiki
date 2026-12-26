import { SITE_CONFIG, STORAGE_KEYS } from '../config/site';
import { ARTICLES_BY_SLUG, WIKI_ARTICLES } from '../data/articles';
import type { Locale, WikiArticle } from '../types/wiki';

function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.locale);
    if (saved === 'ko' || saved === 'en') {
      return saved;
    }
  } catch {
    // 스토리지 접근이 제한된 환경에서는 기본 언어(한국어)로 폴백
  }
  return 'ko';
}

function resolveSlugFromLocation(): { slug: string; sectionId: string | null } {
  try {
    const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const hash = window.location.hash.replace(/^#/, '');
    if (!cleanPath && !hash) {
      return { slug: '', sectionId: null };
    }
    if (cleanPath && ARTICLES_BY_SLUG.has(cleanPath)) {
      return { slug: cleanPath, sectionId: hash || null };
    }
    if (hash && ARTICLES_BY_SLUG.has(hash)) {
      return { slug: hash, sectionId: null };
    }
  } catch {
    // URL 파싱 예외 시 홈으로 안전하게 복귀
  }
  return { slug: '', sectionId: null };
}

class WikiStore {
  locale = $state<Locale>('ko');
  activeSlug = $state<string>('');
  activeSectionId = $state<string>('');
  searchOpen = $state<boolean>(false);
  drawerOpen = $state<boolean>(false);

  isHome = $derived<boolean>(this.activeSlug === '');

  currentArticle = $derived<WikiArticle>(
    ARTICLES_BY_SLUG.get(this.activeSlug) ?? WIKI_ARTICLES[0]
  );

  init(): () => void {
    this.locale = readInitialLocale();
    document.documentElement.lang = this.locale;

    const initial = resolveSlugFromLocation();
    this.activeSlug = initial.slug;
    if (initial.sectionId) {
      this.activeSectionId = initial.sectionId;
      queueMicrotask(() => this.scrollToSection(initial.sectionId!));
    }

    const onPopState = () => {
      const next = resolveSlugFromLocation();
      this.activeSlug = next.slug;
      if (next.sectionId) {
        this.scrollToSection(next.sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const isCtrlK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (isCtrlK) {
        event.preventDefault();
        this.searchOpen = !this.searchOpen;
        return;
      }

      if (
        event.key === '/' &&
        !this.searchOpen &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        this.searchOpen = true;
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  setLocale(next: Locale): void {
    this.locale = next;
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEYS.locale, next);
    } catch {
      // 프라이빗 모드 등 저장 불가 환경 무시
    }
  }

  toggleLocale(): void {
    this.setLocale(this.locale === 'ko' ? 'en' : 'ko');
  }

  navigateHome(): void {
    this.activeSlug = '';
    this.activeSectionId = '';
    this.drawerOpen = false;
    this.searchOpen = false;
    try {
      window.history.pushState({ slug: '', sectionId: null }, '', '/');
    } catch {
      // pushState 불가 환경 무시
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  navigate(slug: string, sectionId?: string): void {
    if (!slug) {
      this.navigateHome();
      return;
    }

    const resolvedSlug = ARTICLES_BY_SLUG.has(slug) ? slug : SITE_CONFIG.defaultSlug;
    const changedArticle = resolvedSlug !== this.activeSlug;
    this.activeSlug = resolvedSlug;
    this.drawerOpen = false;
    this.searchOpen = false;

    const targetUrl = sectionId ? `/${resolvedSlug}#${sectionId}` : `/${resolvedSlug}`;
    try {
      window.history.pushState({ slug: resolvedSlug, sectionId: sectionId ?? null }, '', targetUrl);
    } catch {
      // file:// 등 pushState 불가 환경에서는 상태만 전환
    }

    if (sectionId) {
      this.activeSectionId = sectionId;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => this.scrollToSection(sectionId));
      });
    } else if (changedArticle) {
      this.activeSectionId = this.currentArticle.sections[0]?.id ?? '';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    el.focus({ preventScroll: true });
    this.activeSectionId = sectionId;
  }
}

export const wikiStore = new WikiStore();
