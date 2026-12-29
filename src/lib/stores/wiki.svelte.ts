import { LEGACY_REDIRECTS, SITE_CONFIG, STORAGE_KEYS } from '../config/site';
import type { ChassisTheme } from '../config/tokens';
import {
  ARTICLE_META_BY_SLUG,
  ARTICLE_METAS,
  MANUAL_META_BY_SLUG,
  type ArticleMeta,
  type ManualChapterMeta
} from '../data/routeManifest';
import type { Locale, LocalizedText, PageKind } from '../types/wiki';

export interface ActiveTocItem {
  readonly id: string;
  readonly title: LocalizedText;
}

interface ResolvedRoute {
  readonly pageKind: PageKind;
  readonly slug: string;
  readonly manualSlug: string | null;
  readonly sectionId: string | null;
  readonly rawHash: string | null;
  readonly canonicalPath: string;
  readonly redirected: boolean;
}

function readInitialLocale(): Locale {
  try {
    const saved =
      window.localStorage.getItem(STORAGE_KEYS.locale) ??
      window.localStorage.getItem('synapse-lang-wiki:locale');
    if (saved === 'ko' || saved === 'en') {
      return saved;
    }
  } catch {
    // 스토리지 접근이 제한된 환경에서는 기본 언어(한국어)로 폴백
  }
  return 'ko';
}

function readInitialTheme(): ChassisTheme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'braun' || saved === 'espresso') {
      return saved;
    }
  } catch {
    // 스토리지 접근 제한 환경에서는 기본 Warm Braun 섀시 사용
  }
  return 'braun';
}

function applyThemeToDom(theme: ChassisTheme): void {
  try {
    if (theme === 'espresso') {
      document.documentElement.setAttribute('data-theme', 'espresso');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = theme === 'espresso' ? '#15100c' : '#efe9dc';
    }
  } catch {
    // DOM 접근 불가 환경 무시
  }
}

function parsePath(rawPath: string, rawHash = ''): ResolvedRoute {
  const hashIdx = rawPath.indexOf('#');
  const pathPart = hashIdx >= 0 ? rawPath.slice(0, hashIdx) : rawPath;
  const embeddedHash = hashIdx >= 0 ? rawPath.slice(hashIdx + 1) : '';
  const cleanPath = pathPart.replace(/^\/+|\/+$/g, '');
  const hash = (rawHash || embeddedHash).replace(/^#/, '');

  if (!cleanPath) {
    if (hash && ARTICLE_META_BY_SLUG.has(hash)) {
      return {
        pageKind: 'docs',
        slug: hash,
        manualSlug: null,
        sectionId: null,
        rawHash: null,
        canonicalPath: `/docs/${hash}`,
        redirected: true
      };
    }
    return {
      pageKind: 'home',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: '/',
      redirected: false
    };
  }

  if (cleanPath === 'learn') {
    return {
      pageKind: 'learn',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: '/learn',
      redirected: false
    };
  }

  if (cleanPath.startsWith('learn/')) {
    const chSlug = cleanPath.slice('learn/'.length).replace(/\/+$/g, '');
    if (MANUAL_META_BY_SLUG.has(chSlug)) {
      return {
        pageKind: 'learn',
        slug: SITE_CONFIG.defaultSlug,
        manualSlug: chSlug,
        sectionId: hash || null,
        rawHash: null,
        canonicalPath: `/learn/${chSlug}`,
        redirected: false
      };
    }
    return {
      pageKind: 'learn',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: null,
      rawHash: null,
      canonicalPath: '/learn',
      redirected: true
    };
  }

  if (cleanPath === 'playground') {
    const isCodeHash = hash.startsWith('code=');
    return {
      pageKind: 'playground',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash && !isCodeHash ? hash : null,
      rawHash: isCodeHash ? hash : null,
      canonicalPath: '/playground',
      redirected: false
    };
  }

  if (cleanPath === 'install') {
    return {
      pageKind: 'install',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: '/install',
      redirected: false
    };
  }

  if (cleanPath === 'benchmarks') {
    return {
      pageKind: 'benchmarks',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: '/benchmarks',
      redirected: false
    };
  }

  if (cleanPath === 'examples') {
    return {
      pageKind: 'examples',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: '/examples',
      redirected: false
    };
  }

  if (cleanPath === 'docs') {
    return {
      pageKind: 'docs',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: `/docs/${SITE_CONFIG.defaultSlug}`,
      redirected: true
    };
  }

  if (cleanPath.startsWith('docs/')) {
    const docSlug = cleanPath.slice('docs/'.length).replace(/\/+$/g, '');
    if (ARTICLE_META_BY_SLUG.has(docSlug)) {
      return {
        pageKind: 'docs',
        slug: docSlug,
        manualSlug: null,
        sectionId: hash || null,
        rawHash: null,
        canonicalPath: `/docs/${docSlug}`,
        redirected: false
      };
    }
    return {
      pageKind: 'docs',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: null,
      rawHash: null,
      canonicalPath: `/docs/${SITE_CONFIG.defaultSlug}`,
      redirected: true
    };
  }

  const legacyTarget = LEGACY_REDIRECTS[cleanPath];
  if (legacyTarget) {
    const redirected = parsePath(legacyTarget, hash);
    return { ...redirected, redirected: true };
  }

  if (ARTICLE_META_BY_SLUG.has(cleanPath)) {
    return {
      pageKind: 'docs',
      slug: cleanPath,
      manualSlug: null,
      sectionId: hash || null,
      rawHash: null,
      canonicalPath: `/docs/${cleanPath}`,
      redirected: true
    };
  }

  return {
    pageKind: 'home',
    slug: SITE_CONFIG.defaultSlug,
    manualSlug: null,
    sectionId: null,
    rawHash: null,
    canonicalPath: '/',
    redirected: true
  };
}

function resolveRouteFromLocation(): ResolvedRoute {
  try {
    return parsePath(window.location.pathname, window.location.hash);
  } catch {
    return {
      pageKind: 'home',
      slug: SITE_CONFIG.defaultSlug,
      manualSlug: null,
      sectionId: null,
      rawHash: null,
      canonicalPath: '/',
      redirected: false
    };
  }
}

class SiteStore {
  locale = $state<Locale>('ko');
  theme = $state<ChassisTheme>('braun');
  pageKind = $state<PageKind>('home');
  activeSlug = $state<string>(SITE_CONFIG.defaultSlug);
  activeManualSlug = $state<string | null>(null);
  activeSectionId = $state<string>('');
  tocItems = $state<readonly ActiveTocItem[]>([]);
  searchOpen = $state<boolean>(false);
  drawerOpen = $state<boolean>(false);

  isHome = $derived<boolean>(this.pageKind === 'home');
  isDocs = $derived<boolean>(this.pageKind === 'docs');
  isLearn = $derived<boolean>(this.pageKind === 'learn');
  isLearnChapter = $derived<boolean>(
    this.pageKind === 'learn' && this.activeManualSlug !== null
  );

  activePath = $derived<string>(
    this.pageKind === 'home'
      ? '/'
      : this.pageKind === 'docs'
        ? `/docs/${this.activeSlug}`
        : this.pageKind === 'learn'
          ? this.activeManualSlug
            ? `/learn/${this.activeManualSlug}`
            : '/learn'
          : `/${this.pageKind}`
  );

  currentArticleMeta = $derived<ArticleMeta>(
    ARTICLE_META_BY_SLUG.get(this.activeSlug) ?? ARTICLE_METAS[0]
  );

  currentManualMeta = $derived<ManualChapterMeta | null>(
    this.activeManualSlug ? (MANUAL_META_BY_SLUG.get(this.activeManualSlug) ?? null) : null
  );

  init(): () => void {
    this.locale = readInitialLocale();
    document.documentElement.lang = this.locale;
    this.theme = readInitialTheme();
    applyThemeToDom(this.theme);

    const initial = resolveRouteFromLocation();
    this.pageKind = initial.pageKind;
    this.activeSlug = initial.slug;
    this.activeManualSlug = initial.manualSlug;
    if (initial.redirected) {
      const target = initial.sectionId
        ? `${initial.canonicalPath}#${initial.sectionId}`
        : initial.canonicalPath;
      try {
        window.history.replaceState({ path: initial.canonicalPath }, '', target);
      } catch {
        // replaceState 불가 환경 무시
      }
    }
    if (initial.sectionId) {
      this.activeSectionId = initial.sectionId;
      queueMicrotask(() => this.scrollToSection(initial.sectionId!));
    }

    const onPopState = () => {
      const next = resolveRouteFromLocation();
      this.pageKind = next.pageKind;
      this.activeSlug = next.slug;
      this.activeManualSlug = next.manualSlug;
      this.drawerOpen = false;
      this.searchOpen = false;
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

  setTheme(next: ChassisTheme): void {
    this.theme = next;
    applyThemeToDom(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // 프라이빗 모드 등 저장 불가 환경 무시
    }
  }

  toggleTheme(): void {
    this.setTheme(this.theme === 'braun' ? 'espresso' : 'braun');
  }

  navigateHome(): void {
    this.navigatePath('/');
  }

  navigatePath(path: string, sectionId?: string): void {
    const resolved = parsePath(path, sectionId ?? '');
    const prevPath = this.activePath;
    this.pageKind = resolved.pageKind;
    this.activeSlug = resolved.slug;
    this.activeManualSlug = resolved.manualSlug;
    this.drawerOpen = false;
    this.searchOpen = false;

    const urlHash = resolved.rawHash ?? resolved.sectionId;
    const targetUrl = urlHash
      ? `${resolved.canonicalPath}#${urlHash}`
      : resolved.canonicalPath;
    try {
      window.history.pushState({ path: resolved.canonicalPath, sectionId: resolved.sectionId }, '', targetUrl);
    } catch {
      // file:// 등 pushState 불가 환경에서는 상태만 전환
    }

    if (resolved.sectionId) {
      this.activeSectionId = resolved.sectionId;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => this.scrollToSection(resolved.sectionId!));
      });
    } else if (prevPath !== resolved.canonicalPath) {
      this.activeSectionId = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  navigateLearn(chapterSlug?: string, sectionId?: string): void {
    if (!chapterSlug) {
      this.navigatePath('/learn', sectionId);
      return;
    }
    this.navigatePath(`/learn/${chapterSlug}`, sectionId);
  }

  navigate(slug: string, sectionId?: string): void {
    if (!slug) {
      this.navigateHome();
      return;
    }
    if (slug.startsWith('/')) {
      this.navigatePath(slug, sectionId);
      return;
    }
    this.navigatePath(`/docs/${slug}`, sectionId);
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    el.focus({ preventScroll: true });
    this.activeSectionId = sectionId;
    try {
      const targetUrl = `${this.activePath}#${sectionId}`;
      window.history.replaceState({ path: this.activePath, sectionId }, '', targetUrl);
    } catch {
      // 히스토리 API 미지원 환경 무시
    }
  }
}

export const wikiStore = new SiteStore();
