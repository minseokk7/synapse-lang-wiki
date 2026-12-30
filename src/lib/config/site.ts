import type { Locale, LocalizedText, PageKind, WikiCategory } from '../types/wiki';
import { VESPER_TOKENS } from './tokens';

export { VESPER_TOKENS };

export const STORAGE_KEYS = {
  locale: 'synapse-lang-site:locale',
  theme: 'synapse-lang-site:theme',
  recentSearches: 'synapse-lang-site:recent-searches',
  manualProgress: 'synapse-lang-site:manual-progress'
} as const;

export const SEARCH_CONFIG = {
  maxResults: 24,
  debounceMs: 40,
  maxRecent: 5
} as const;

export const SITE_CONFIG = {
  name: 'Synapse Lang',
  compilerBinary: 'snc',
  defaultSlug: 'overview',
  canonicalOrigin: 'https://sn.minseok.online',
  ogImagePath: '/og-image.png',
  links: {
    github: 'https://github.com/synapse-sn/synapse-lang',
    codespaces: 'https://codespaces.new/synapse-sn/synapse-lang',
    releases: 'https://github.com/synapse-sn/synapse-lang/releases/latest',
    issues: 'https://github.com/synapse-sn/synapse-lang/issues',
    npm: 'https://www.npmjs.com/package/synapse-lang',
    vscodeMarketplace: 'https://marketplace.visualstudio.com/items?itemName=synapse-sn.synapse-snc',
    openVsx: 'https://open-vsx.org/extension/synapse-sn/synapse-lang',
    synapseKit: 'https://synapse.minseok.online',
    installPs1: 'https://synapse.minseok.online/install.ps1',
    installSh: 'https://synapse.minseok.online/install.sh',
    scoopManifest: 'https://synapse.minseok.online/scoop.json'
  }
} as const;

export const TOP_NAV_ITEMS: readonly {
  readonly id: Exclude<PageKind, 'home'>;
  readonly path: string;
  readonly label: LocalizedText;
}[] = [
  { id: 'learn', path: '/learn', label: { ko: '학습 매뉴얼', en: 'Learn' } },
  { id: 'docs', path: '/docs/overview', label: { ko: '문서', en: 'Docs' } },
  { id: 'playground', path: '/playground', label: { ko: '플레이그라운드', en: 'Playground' } },
  { id: 'install', path: '/install', label: { ko: '설치', en: 'Install' } },
  { id: 'benchmarks', path: '/benchmarks', label: { ko: '벤치마크', en: 'Benchmarks' } },
  { id: 'examples', path: '/examples', label: { ko: '예제', en: 'Examples' } }
] as const;

export const LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  installation: '/install',
  overview: '/docs/overview',
  'syntax-types': '/docs/syntax-types',
  'effects-contracts': '/docs/effects-contracts',
  'own-island': '/docs/own-island',
  'snn-dsp': '/docs/snn-dsp',
  'zero-webview-ui': '/docs/zero-webview-ui',
  'compiler-benchmarks': '/benchmarks',
  'cli-tooling': '/docs/cli-tooling',
  'stdlib-catalog': '/docs/stdlib-catalog',
  'error-codes': '/docs/error-codes'
} as const;

export interface ReleaseAssetItem {
  readonly file: string;
  readonly platform: LocalizedText;
  readonly sizeLabel: string;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly url: string;
  readonly note: LocalizedText;
}

export const RELEASE_ASSETS: readonly ReleaseAssetItem[] = [
  {
    file: 'snc.exe',
    platform: {
      ko: 'Windows x86-64 (AVX2 / FMA3)',
      en: 'Windows x86-64 (AVX2 / FMA3)'
    },
    sizeLabel: '2.08 MiB',
    sizeBytes: 2179072,
    sha256: 'DA80402C7E76F1AE4A3A506A16EDB415703A07E1C11F3A587CB5F22E8B0FBB8E',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc.exe',
    note: {
      ko: 'v7.0.0 3-Stage --release 고정점 (Stage2 == Stage3) · 1,158 fns · 제네릭 v2 · 수명 \'a · 0-Leak dyn Trait · Dual-Verifier .snmir v2',
      en: 'v7.0.0 3-Stage --release fixed point (Stage2 == Stage3) · 1,158 fns · Generics v2 · \'a Lifetimes · 0-Leak dyn Trait · Dual-Verifier .snmir v2'
    }
  },
  {
    file: 'snc-sse2.exe',
    platform: {
      ko: 'Windows x86-64 (SSE2 베이스라인)',
      en: 'Windows x86-64 (SSE2 Baseline)'
    },
    sizeLabel: '2.07 MiB',
    sizeBytes: 2175488,
    sha256: '975679E5CCFF5737B4291767F1CE7334F06ABFCFD8029EE1EBA09C20563C7A64',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-sse2.exe',
    note: {
      ko: 'v7.0.0 0-VEX SSE2 출력 감사 완료 · 2-Wide SSE2 SLP + Dekker 무오차 FMA',
      en: 'v7.0.0 audited 0-VEX SSE2 codegen · 2-Wide SSE2 SLP + Dekker exact FMA'
    }
  },
  {
    file: 'snc-linux-x86_64',
    platform: {
      ko: 'Linux x86-64 (Static PIE ELF64)',
      en: 'Linux x86-64 (Static PIE ELF64)'
    },
    sizeLabel: '2.08 MiB',
    sizeBytes: 2177016,
    sha256: '243A288F586C1A3E2E8DA826C8311412EB04A7B2A762436F6DA43BE6394D44E4',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-linux-x86_64',
    note: {
      ko: 'v7.0.0 외부 libc 의존성 없는 단일 정적 PIE ELF64 셀프호스팅 바이너리',
      en: 'v7.0.0 zero-dependency static PIE ELF64 self-hosted binary'
    }
  },
  {
    file: 'snc-linux-aarch64',
    platform: {
      ko: 'Linux ARM64 (Static PIE ELF64 + NEON)',
      en: 'Linux ARM64 (Static PIE ELF64 + NEON)'
    },
    sizeLabel: '3.48 MiB',
    sizeBytes: 3646784,
    sha256: '8E77D53010BB820CE18AC32392AB8A4E536A1B66BD3B17B1648A16DAB09A7972',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-linux-aarch64',
    note: {
      ko: 'v7.0.0 Linux AArch64 네이티브 셀프호스팅 바이너리 (ET_DYN PIE + NEON f64x2 SLP)',
      en: 'v7.0.0 Linux AArch64 native self-hosted binary (ET_DYN PIE + NEON f64x2 SLP)'
    }
  },
  {
    file: 'snc-darwin-aarch64',
    platform: {
      ko: 'macOS Apple Silicon (ARM64 Mach-O)',
      en: 'macOS Apple Silicon (ARM64 Mach-O)'
    },
    sizeLabel: '3.49 MiB',
    sizeBytes: 3660996,
    sha256: 'BE4591378A934CB713F5917415C57EF395134FB55137D6D7A20A2F0D1D1F71A0',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-darwin-aarch64',
    note: {
      ko: 'v7.0.0 실기 Apple Silicon 2-Stage 고정점 검증 완료 · 14-Cmd Mach-O + 다중 페이지 SHA-256 CodeDirectory',
      en: 'v7.0.0 verified 2-stage fixed point on Apple Silicon · 14-Cmd Mach-O + multi-page SHA-256 CodeDirectory'
    }
  },
  {
    file: 'sn-sec.exe',
    platform: {
      ko: 'Windows x86-64 (순수 .sn 보안 검사기)',
      en: 'Windows x86-64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '54.5 KiB',
    sizeBytes: 55808,
    sha256: '6DB42B1ECE26CF0EFBD7CBB6431933C04D6D4D388ECDCBB5E4FFC0BFA1E3DA20',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec.exe',
    note: {
      ko: 'v7.0.0 0-FFI / 0-unsafe 순수 .sn 보안 감사기 (PE ASLR/DEP · Mach-O W^X/PIE/CodeSig · ELF · WASM · .snb · SARIF 2.1.0)',
      en: 'v7.0.0 0-FFI / 0-unsafe pure .sn security scanner (PE ASLR/DEP · Mach-O W^X/PIE/CodeSig · ELF · WASM · .snb · SARIF 2.1.0)'
    }
  },
  {
    file: 'sn-sec-linux-x86_64',
    platform: {
      ko: 'Linux x86-64 (순수 .sn 보안 검사기)',
      en: 'Linux x86-64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '52.8 KiB',
    sizeBytes: 54058,
    sha256: '32DC8FCF911FEE3D36334F142C38808BDBD73FB97E1F4F3C432C5D23B7FC5E0D',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-linux-x86_64',
    note: {
      ko: 'v7.0.0 Linux Static PIE 0-Dep 보안 감사기 (CI/컨테이너용)',
      en: 'v7.0.0 Linux Static PIE 0-dep security scanner for CI/containers'
    }
  },
  {
    file: 'sn-sec-linux-aarch64',
    platform: {
      ko: 'Linux ARM64 (순수 .sn 보안 검사기)',
      en: 'Linux ARM64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '77.9 KiB',
    sizeBytes: 79812,
    sha256: '60225F095B1AA51F7A55A04360987119E3FA30F51DD3E905F05B46F9D1EDE51D',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-linux-aarch64',
    note: {
      ko: 'v7.0.0 Linux AArch64 Static PIE 0-Dep 보안 감사기',
      en: 'v7.0.0 Linux AArch64 Static PIE 0-dep security scanner'
    }
  },
  {
    file: 'sn-sec-darwin-aarch64',
    platform: {
      ko: 'macOS Apple Silicon (순수 .sn 보안 검사기)',
      en: 'macOS Apple Silicon (Pure .sn Security Scanner)'
    },
    sizeLabel: '80.4 KiB',
    sizeBytes: 82308,
    sha256: '244D287F278B1E6D27741817C6D79FFBF960AAAE05D58D1E8845C0C4AD86DB85',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-darwin-aarch64',
    note: {
      ko: 'v7.0.0 macOS ARM64 0-Dep 보안 감사기 (Ad-Hoc 코드 서명)',
      en: 'v7.0.0 macOS ARM64 0-dep security scanner (Ad-Hoc code-signed)'
    }
  }
] as const;

export const WIKI_CATEGORIES: readonly WikiCategory[] = [
  { id: 'start', title: { ko: '시작하기 & 튜토리얼', en: 'Getting Started & Learn' }, order: 1 },
  { id: 'language', title: { ko: '언어 핵심 가이드', en: 'Language Guide' }, order: 2 },
  { id: 'runtime', title: { ko: '메모리 · VM · 동시성', en: 'Memory, VM & Concurrency' }, order: 3 },
  { id: 'domains', title: { ko: '네트워크 · SNN · UI · FFI', en: 'Net, SNN, UI & FFI' }, order: 4 },
  { id: 'compiler', title: { ko: '컴파일러 · 배포 · IDE', en: 'Compiler, Deploy & IDE' }, order: 5 },
  { id: 'reference', title: { ko: 'CLI · 표준 라이브러리 · 진단', en: 'CLI, Stdlib & Diagnostics' }, order: 6 }
] as const;

export const UI_LABELS = {
  brandSubtitle: { ko: '공식 문서 · 언어 포털', en: 'Official Language & Docs' },
  searchPlaceholder: {
    ko: '문서, 예제, CLI 플래그, std 모듈, 오류 코드(E90) 검색…',
    en: 'Search docs, examples, CLI flags, std modules, errors (E90)…'
  },
  searchButton: { ko: '검색', en: 'Search' },
  searchEmpty: {
    ko: '일치하는 항목이 없습니다. 다른 키워드(예: quickstart, vm, island, f64_fma, E90, docker)로 검색해 보세요.',
    en: 'No matches found. Try keywords like quickstart, vm, island, f64_fma, E90, or docker.'
  },
  searchHint: {
    ko: '방향키로 이동 · Enter로 열기 · Esc로 닫기',
    en: 'Arrows to navigate · Enter to open · Esc to close'
  },
  onThisPage: { ko: '이 페이지 목차', en: 'On this page' },
  copy: { ko: '복사', en: 'Copy' },
  copied: { ko: '복사됨', en: 'Copied' },
  copyFailed: { ko: '복사 실패', en: 'Copy failed' },
  previous: { ko: '이전 문서', en: 'Previous' },
  next: { ko: '다음 문서', en: 'Next' },
  openMenu: { ko: '내비게이션 메뉴 열기', en: 'Open navigation menu' },
  closeMenu: { ko: '내비게이션 메뉴 닫기', en: 'Close navigation menu' },
  closeDialog: { ko: '닫기', en: 'Close' },
  skipToContent: { ko: '본문으로 건너뛰기', en: 'Skip to main content' },
  languageToggleLabel: { ko: '언어 전환 (한국어 / English)', en: 'Switch language (Korean / English)' },
  ecosystemLink: { ko: 'Synapse Kit 사이트', en: 'Synapse Kit Site' },
  githubLink: { ko: 'GitHub 저장소', en: 'GitHub Repo' },
  releasesLink: { ko: '공식 릴리즈', en: 'Releases' },
  npmLink: { ko: 'npm 패키지', en: 'npm Package' },
  stdFilterPlaceholder: { ko: '모듈명 또는 API 검색 (예: island, ring, ui_layout)…', en: 'Filter modules or APIs (e.g. island, ring, ui_layout)…' },
  errorFilterPlaceholder: { ko: '오류 코드 또는 키워드 검색 (예: E90, SN-EFF-001, freeze)…', en: 'Filter error codes or keywords (e.g. E90, SN-EFF-001, freeze)…' },
  totalModules: { ko: '표시 중인 모듈', en: 'Visible modules' },
  totalErrors: { ko: '표시 중인 진단 코드', en: 'Visible diagnostics' },
  siteHome: { ko: '홈', en: 'Home' },
  docsHome: { ko: '문서 개요', en: 'Docs Overview' },
  homeTagline: {
    ko: 'Cargo·Rust·LLVM·MSVC 의존성 0% — AOT 네이티브 컴파일러와 프로덕션 바이트코드 VM 인터프리터를 단일 바이너리에 통합한 자가 호스팅 시스템 프로그래밍 언어',
    en: 'Zero-dependency self-hosting systems programming language uniting an AOT native compiler and a production bytecode VM interpreter in one binary'
  },
  homeStartBtn: { ko: '빠른 시작', en: 'Get Started' },
  homeInstallBtn: { ko: '설치하기', en: 'Install snc' },
  homeDocsBtn: { ko: '공식 문서 보기', en: 'Read Docs' },
  homeInstallLabel: { ko: '1줄 설치 (관리자 권한 불필요)', en: 'One-Line Install (No Admin)' },
  footerNotice: {
    ko: 'Synapse Lang (synapse-sn/synapse-lang) 공식 사이트 · 0-Dependency Self-Hosting Systems Language. Microsoft Azure Synapse Analytics 및 동명의 타 프로젝트와는 무관합니다.',
    en: 'Official Synapse Lang (synapse-sn/synapse-lang) Site · 0-Dependency Self-Hosting Systems Language. Not affiliated with Microsoft Azure Synapse Analytics or unrelated projects.'
  }
} as const satisfies Record<string, LocalizedText>;

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
