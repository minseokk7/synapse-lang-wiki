import type { Locale, LocalizedText, PageKind } from '../types/wiki';
import { SITE_CONFIG } from './site';

interface RouteContentMeta {
  readonly slug: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export interface RouteSeoMeta {
  readonly path: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly schemaType: 'SoftwareApplication' | 'WebPage' | 'TechArticle';
}

export const HUB_ROUTES_META: Readonly<Record<Exclude<PageKind, 'docs'>, RouteSeoMeta>> = {
  home: {
    path: '/',
    title: {
      ko: 'Synapse Lang — 0-의존성 자가 호스팅 시스템 프로그래밍 언어',
      en: 'Synapse Lang — Zero-Dependency Self-Hosting Systems Language'
    },
    description: {
      ko: 'Cargo·Rust·LLVM·MSVC 의존성 0% — AOT 네이티브 컴파일러와 프로덕션 바이트코드 VM 인터프리터를 단일 바이너리에 통합한 자가 호스팅 시스템 언어. OWN-ISLAND 5계층 메모리, SMT 계약, SNN DSP, Zero-WebView UI.',
      en: 'Zero-dependency self-hosting systems programming language uniting an AOT native compiler and production bytecode VM interpreter in one binary. OWN-ISLAND 5-tier memory, SMT contracts, SNN DSP, Zero-WebView UI.'
    },
    schemaType: 'SoftwareApplication'
  },
  learn: {
    path: '/learn',
    title: {
      ko: 'Synapse Lang 공식 학습 매뉴얼 (0~16장 완전판) — Synapse Lang',
      en: 'The Complete Synapse Lang Learning Manual (Ch 0–16) — Synapse Lang'
    },
    description: {
      ko: '0장 문법 치트시트(✅/❌ 대조표)와 1장 첫 프로그램부터 불변성·능력 이펙트·제네릭/트레이트/매크로·Zero-Lifetime 소유권·SMT 계약·OWN-ISLAND·프로덕션 VM·SIMD/FFI·Zero-WebView UI·SNN/MDW·8종 배포까지 단계별 실습과 퀴즈로 마스터하는 공식 학습 매뉴얼.',
      en: 'Master Synapse Lang from Chapter 0 (Grammar Cheatsheet) to 16 with interactive browser WASM labs, quizzes, and progress tracking: syntax, effects, generics/macros, ownership, SMT, OWN-ISLAND, VM, SIMD/FFI, Zero-WebView UI, SNN/MDW, and 8-target shipping.'
    },
    schemaType: 'WebPage'
  },
  playground: {
    path: '/playground',
    title: {
      ko: '브라우저 WASM 플레이그라운드 — Synapse Lang',
      en: 'Browser WASM Playground — Synapse Lang'
    },
    description: {
      ko: '설치 없이 브라우저에서 바로 실행하는 Synapse Lang WebAssembly 플레이그라운드. 정적 Micro-TCB 검증, OWN-ISLAND, SMT 계약, 격리 힙 UAF 샌드박스, 50,000 깊이 TCO와 Q16.16 SNN을 100% 클라이언트에서 체험하세요.',
      en: 'Zero-install client-side Synapse Lang WebAssembly Playground. Run Micro-TCB static verification, OWN-ISLAND, SMT contracts, quarantined heap UAF sandbox, 50k-depth TCO, and Q16.16 SNN directly in your browser.'
    },
    schemaType: 'SoftwareApplication'
  },
  install: {
    path: '/install',
    title: {
      ko: '설치 및 다운로드 — Synapse Lang',
      en: 'Install & Downloads — Synapse Lang'
    },
    description: {
      ko: 'Windows PowerShell, Linux/macOS Shell, Bun/npm, Scoop 1줄 설치와 SHA-256 검증 공식 바이너리(AVX2, SSE2, Linux Static ELF64), VS Code/Open VSX 확장 안내.',
      en: 'One-line installers for Windows PowerShell, Linux/macOS Shell, Bun/npm, and Scoop, plus SHA-256 verified official binaries (AVX2, SSE2, Linux Static ELF64) and VS Code / Open VSX extensions.'
    },
    schemaType: 'WebPage'
  },
  benchmarks: {
    path: '/benchmarks',
    title: {
      ko: '공식 8개 언어 벤치마크 & 바이너리 감사 — Synapse Lang',
      en: 'Official 8-Language Benchmarks & Binary Audit — Synapse Lang'
    },
    description: {
      ko: '동일 Windows x86-64 머신 8개 언어 Benchmarks Game 실측 비교(binary-trees, fannkuch-redux, n-body), 6.5 KB 출력 바이너리 크기 감사, AOT vs 프로덕션 VM vs 샌드박스 비교.',
      en: 'Measured 8-language Benchmarks Game comparison (binary-trees, fannkuch-redux, n-body), 6.5 KB output binary audit, and AOT vs Production VM vs Sandbox engine comparison.'
    },
    schemaType: 'WebPage'
  },
  examples: {
    path: '/examples',
    title: {
      ko: '실전 코드 예제 쇼케이스 — Synapse Lang',
      en: 'Real-World Code Examples — Synapse Lang'
    },
    description: {
      ko: 'CI에서 실제 빌드·검증된 Synapse Lang 예제 7선: SMT 계약·Taint 보안, OWN-ISLAND 동결 공유, AOT/VM 이중 실행, HTTP/JSON, 48kHz SNN DSP, Zero-WebView UI, C/DLL FFI.',
      en: '7 CI-verified Synapse Lang examples covering SMT contracts & taint security, OWN-ISLAND frozen sharing, dual AOT/VM execution, HTTP/JSON, 48kHz SNN DSP, Zero-WebView UI, and C/DLL FFI.'
    },
    schemaType: 'WebPage'
  }
} as const;

export function getRouteMeta(
  pageKind: PageKind,
  article: RouteContentMeta,
  locale: Locale,
  manualChapter?: RouteContentMeta | null
): {
  readonly title: string;
  readonly description: string;
  readonly canonicalUrl: string;
} {
  if (pageKind === 'docs') {
    const path = `/docs/${article.slug}`;
    return {
      title: `${article.title[locale]} — ${SITE_CONFIG.name} Docs`,
      description: article.summary[locale],
      canonicalUrl: `${SITE_CONFIG.canonicalOrigin}${path}`
    };
  }

  if (pageKind === 'learn' && manualChapter) {
    const path = `/learn/${manualChapter.slug}`;
    return {
      title: `${manualChapter.title[locale]} — ${SITE_CONFIG.name} Manual`,
      description: manualChapter.summary[locale],
      canonicalUrl: `${SITE_CONFIG.canonicalOrigin}${path}`
    };
  }

  const hub = HUB_ROUTES_META[pageKind];
  return {
    title: hub.title[locale],
    description: hub.description[locale],
    canonicalUrl: `${SITE_CONFIG.canonicalOrigin}${hub.path}`
  };
}
