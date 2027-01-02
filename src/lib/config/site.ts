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
    sizeLabel: '2.30 MiB',
    sizeBytes: 2407936,
    sha256: '92F19D5E94A0F017357B05CAFE13F87655BA78AFA05FFFCA6584EB30C5F03FE2',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc.exe',
    note: {
      ko: 'v9.1.0 (5 MiB Frontier) 3-Stage --release 고정점 (106-bit F128 · IEEE-754 math · SMT 2.0 하드닝 · 69/69 std · 1,442 fns)',
      en: 'v9.1.0 (5 MiB Frontier) 3-Stage --release fixed point (106-bit F128 · IEEE-754 math · SMT 2.0 hardening · 69/69 std · 1,442 fns)'
    }
  },
  {
    file: 'snc-sse2.exe',
    platform: {
      ko: 'Windows x86-64 (SSE2 베이스라인)',
      en: 'Windows x86-64 (SSE2 Baseline)'
    },
    sizeLabel: '2.29 MiB',
    sizeBytes: 2405888,
    sha256: '36C12A7220527198441476BAA5ED16454129F27D1F2CB64B30C838AFFF98E517',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-sse2.exe',
    note: {
      ko: 'v9.1.0 0-VEX SSE2 출력 감사 완료 · 106-bit F128 Dekker 무오차 FMA + 2-Wide SSE2 SLP',
      en: 'v9.1.0 audited 0-VEX SSE2 codegen · 106-bit F128 Dekker exact FMA + 2-Wide SSE2 SLP'
    }
  },
  {
    file: 'snc-linux-x86_64',
    platform: {
      ko: 'Linux x86-64 (Static PIE ELF64)',
      en: 'Linux x86-64 (Static PIE ELF64)'
    },
    sizeLabel: '2.29 MiB',
    sizeBytes: 2402115,
    sha256: 'A121B4A1DDF18F95B38011D1887448394DFF8D27933C0E7170C624449DF7BAEE',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-linux-x86_64',
    note: {
      ko: 'v9.1.0 외부 libc 의존성 없는 단일 정적 PIE ELF64 셀프호스팅 바이너리 (106-bit F128 · Seccomp-BPF 24/26)',
      en: 'v9.1.0 zero-dependency static PIE ELF64 self-hosted binary (106-bit F128 · Seccomp-BPF 24/26)'
    }
  },
  {
    file: 'snc-linux-aarch64',
    platform: {
      ko: 'Linux ARM64 (Static PIE ELF64 + NEON)',
      en: 'Linux ARM64 (Static PIE ELF64 + NEON)'
    },
    sizeLabel: '3.84 MiB',
    sizeBytes: 4023868,
    sha256: '5221C12EB7E5521EB9CD450FA9D50F1C593AE362EB289E4978FB9C8792B94814',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-linux-aarch64',
    note: {
      ko: 'v9.1.0 Linux AArch64 네이티브 셀프호스팅 바이너리 (ARM64 FMADD F128 · 값 타입 · 패턴 2.0 · SMT 2.0)',
      en: 'v9.1.0 Linux AArch64 native self-hosted binary (ARM64 FMADD F128 · value types · Pattern 2.0 · SMT 2.0)'
    }
  },
  {
    file: 'snc-darwin-aarch64',
    platform: {
      ko: 'macOS Apple Silicon (ARM64 Mach-O)',
      en: 'macOS Apple Silicon (ARM64 Mach-O)'
    },
    sizeLabel: '3.85 MiB',
    sizeBytes: 4038564,
    sha256: 'C71286B27929B0A2CBA61FC613C188332255349F4F69545F96BD81DA7BE8EB31',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/snc-darwin-aarch64',
    note: {
      ko: 'v9.1.0 실기 Apple Silicon 2-Stage 고정점 · 14-Cmd Mach-O + 다중 페이지 SHA-256 CodeDirectory + CoreAudio/Cocoa',
      en: 'v9.1.0 verified 2-stage fixed point on Apple Silicon · 14-Cmd Mach-O + multi-page SHA-256 CodeDirectory + CoreAudio/Cocoa'
    }
  },
  {
    file: 'sn-sec.exe',
    platform: {
      ko: 'Windows x86-64 (순수 .sn 보안 검사기)',
      en: 'Windows x86-64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '58.5 KiB',
    sizeBytes: 59904,
    sha256: 'C827A02636510D582706525CC2A0A9543039B693363B537CE2FA7D6054CCB882',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec.exe',
    note: {
      ko: 'v9.1.0 0-FFI / 0-unsafe 순수 .sn 보안 감사기 (18 SARIF 2.1.0 규칙 · PE/Mach-O/ELF/WASM/.snb)',
      en: 'v9.1.0 0-FFI / 0-unsafe pure .sn security scanner (18 SARIF 2.1.0 rules · PE/Mach-O/ELF/WASM/.snb)'
    }
  },
  {
    file: 'sn-sec-linux-x86_64',
    platform: {
      ko: 'Linux x86-64 (순수 .sn 보안 검사기)',
      en: 'Linux x86-64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '56.9 KiB',
    sizeBytes: 58288,
    sha256: 'ED4F17CFD5B0C0D923DAA9E4FAB3E4861E0C4F573A1245DE2DCC098C39E50861',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-linux-x86_64',
    note: {
      ko: 'v9.1.0 Linux Static PIE 0-Dep 보안 감사기 (18 SARIF 2.1.0 규칙 · CI/컨테이너용)',
      en: 'v9.1.0 Linux Static PIE 0-dep security scanner (18 SARIF 2.1.0 rules · CI/containers)'
    }
  },
  {
    file: 'sn-sec-linux-aarch64',
    platform: {
      ko: 'Linux ARM64 (순수 .sn 보안 검사기)',
      en: 'Linux ARM64 (Pure .sn Security Scanner)'
    },
    sizeLabel: '83.0 KiB',
    sizeBytes: 85012,
    sha256: '4D8A840030C5483265764483BDBE1D47432ED604F9CB35A35390B859477A34D4',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-linux-aarch64',
    note: {
      ko: 'v9.1.0 Linux AArch64 Static PIE 0-Dep 보안 감사기',
      en: 'v9.1.0 Linux AArch64 Static PIE 0-dep security scanner'
    }
  },
  {
    file: 'sn-sec-darwin-aarch64',
    platform: {
      ko: 'macOS Apple Silicon (순수 .sn 보안 검사기)',
      en: 'macOS Apple Silicon (Pure .sn Security Scanner)'
    },
    sizeLabel: '96.4 KiB',
    sizeBytes: 98724,
    sha256: '7B849C335C464F133C0C3C3698FAC7E0826DAB189A12DE43BE0034202A4B5EFC',
    url: 'https://github.com/synapse-sn/synapse-lang/releases/latest/download/sn-sec-darwin-aarch64',
    note: {
      ko: 'v9.1.0 macOS ARM64 0-Dep 보안 감사기 (Ad-Hoc 코드 서명)',
      en: 'v9.1.0 macOS ARM64 0-dep security scanner (Ad-Hoc code-signed)'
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
