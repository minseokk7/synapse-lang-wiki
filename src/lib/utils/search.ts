import { HUB_ROUTES_META } from '../config/routes';
import { SEARCH_CONFIG } from '../config/site';
import { WIKI_ARTICLES } from '../data/articles';
import { ERROR_CODES } from '../data/errors';
import { EXAMPLE_SHOWCASES } from '../data/examples';
import { MANUAL_CHAPTERS } from '../data/manual';
import { STD_MODULES } from '../data/stdlib';
import { STD_MODULE_API_DETAILS } from '../data/stdlibSignatures';
import type { ContentBlock, Locale, SearchHit } from '../types/wiki';

interface IndexedDocument {
  readonly id: string;
  readonly kind: SearchHit['kind'];
  readonly path: string;
  readonly sectionId?: string;
  readonly titleKo: string;
  readonly titleEn: string;
  readonly subtitleKo: string;
  readonly subtitleEn: string;
  readonly badgeKo: string;
  readonly badgeEn: string;
  readonly primaryHaystack: string;
  readonly secondaryHaystack: string;
}

function extractBlockText(block: ContentBlock): string {
  switch (block.kind) {
    case 'paragraph':
      return `${block.text.ko} ${block.text.en}`;
    case 'callout':
      return `${block.title.ko} ${block.title.en} ${block.body.ko} ${block.body.en}`;
    case 'code':
      return `${block.filename ?? ''} ${block.code}`;
    case 'list':
      return block.items
        .map((item) => `${item.lead?.ko ?? ''} ${item.lead?.en ?? ''} ${item.text.ko} ${item.text.en}`)
        .join(' ');
    case 'table':
      return block.rows
        .flat()
        .map((cell) => (typeof cell === 'string' ? cell : `${cell.ko} ${cell.en}`))
        .join(' ');
    case 'metrics':
      return block.items
        .map((m) => `${m.label.ko} ${m.label.en} ${m.value} ${m.detail.ko} ${m.detail.en}`)
        .join(' ');
    default:
      return '';
  }
}

function buildIndex(): readonly IndexedDocument[] {
  const docs: IndexedDocument[] = [];

  const hubEntries: readonly {
    readonly key: keyof typeof HUB_ROUTES_META;
    readonly keywords: string;
    readonly badgeKo: string;
    readonly badgeEn: string;
  }[] = [
    {
      key: 'learn',
      keywords: 'learn manual book tutorial course curriculum grammar cheatsheet 17 chapters quiz lab 학습 매뉴얼 문법 치트시트 대조표 튜토리얼 강좌 실습',
      badgeKo: '학습 매뉴얼',
      badgeEn: 'Manual'
    },
    {
      key: 'playground',
      keywords: 'playground wasm sandbox run try online codespaces editor verify 플레이그라운드 실행 웹어셈블리 코드스페이스',
      badgeKo: '플레이그라운드',
      badgeEn: 'Playground'
    },
    {
      key: 'install',
      keywords: 'install download setup scoop bun npm powershell curl sha256 vscode open-vsx 설치 다운로드',
      badgeKo: '설치 허브',
      badgeEn: 'Install Hub'
    },
    {
      key: 'benchmarks',
      keywords: 'benchmarks shootout performance binary-trees fannkuch n-body size aot vm sandbox 벤치마크 성능',
      badgeKo: '벤치마크',
      badgeEn: 'Benchmarks'
    },
    {
      key: 'examples',
      keywords: 'examples showcase snippets code samples demo tutorial 예제 샘플 코드',
      badgeKo: '예제 허브',
      badgeEn: 'Examples'
    }
  ];

  for (const hub of hubEntries) {
    const meta = HUB_ROUTES_META[hub.key];
    docs.push({
      id: `page:${hub.key}`,
      kind: 'page',
      path: meta.path,
      titleKo: meta.title.ko.replace(/ — Synapse Lang$/, ''),
      titleEn: meta.title.en.replace(/ — Synapse Lang$/, ''),
      subtitleKo: meta.description.ko,
      subtitleEn: meta.description.en,
      badgeKo: hub.badgeKo,
      badgeEn: hub.badgeEn,
      primaryHaystack: `${meta.path} ${meta.title.ko} ${meta.title.en} ${hub.keywords}`.toLowerCase(),
      secondaryHaystack: `${meta.description.ko} ${meta.description.en}`.toLowerCase()
    });
  }

  for (const ch of MANUAL_CHAPTERS) {
    const chPath = `/learn/${ch.slug}`;
    const bodyText = ch.sections
      .map((s) => `${s.title.ko} ${s.title.en} ${s.blocks.map(extractBlockText).join(' ')}`)
      .join(' ');
    docs.push({
      id: `manual:${ch.slug}`,
      kind: 'manual',
      path: chPath,
      titleKo: ch.title.ko,
      titleEn: ch.title.en,
      subtitleKo: ch.summary.ko,
      subtitleEn: ch.summary.en,
      badgeKo: `매뉴얼 ${ch.number}장`,
      badgeEn: `Manual Ch ${ch.number}`,
      primaryHaystack: `${ch.slug} ch${ch.number} ${ch.number}장 ${ch.title.ko} ${ch.title.en} ${ch.keywords.join(' ')}`.toLowerCase(),
      secondaryHaystack: `${ch.summary.ko} ${ch.summary.en} ${bodyText}`.toLowerCase()
    });
  }

  for (const article of WIKI_ARTICLES) {
    const articlePath = `/docs/${article.slug}`;
    docs.push({
      id: `article:${article.slug}`,
      kind: 'article',
      path: articlePath,
      titleKo: article.title.ko,
      titleEn: article.title.en,
      subtitleKo: article.summary.ko,
      subtitleEn: article.summary.en,
      badgeKo: article.badge.ko,
      badgeEn: article.badge.en,
      primaryHaystack: `${article.slug} ${article.title.ko} ${article.title.en} ${article.keywords.join(' ')}`.toLowerCase(),
      secondaryHaystack: `${article.summary.ko} ${article.summary.en}`.toLowerCase()
    });

    for (const section of article.sections) {
      const bodyText = section.blocks.map(extractBlockText).join(' ');
      docs.push({
        id: `section:${article.slug}#${section.id}`,
        kind: 'section',
        path: articlePath,
        sectionId: section.id,
        titleKo: section.title.ko,
        titleEn: section.title.en,
        subtitleKo: article.title.ko,
        subtitleEn: article.title.en,
        badgeKo: '문서 섹션',
        badgeEn: 'Section',
        primaryHaystack: `${section.id} ${section.title.ko} ${section.title.en}`.toLowerCase(),
        secondaryHaystack: `${article.title.ko} ${article.title.en} ${bodyText}`.toLowerCase()
      });
    }
  }

  for (const ex of EXAMPLE_SHOWCASES) {
    docs.push({
      id: `example:${ex.id}`,
      kind: 'example',
      path: '/examples',
      sectionId: ex.id,
      titleKo: ex.title.ko,
      titleEn: ex.title.en,
      subtitleKo: ex.summary.ko,
      subtitleEn: ex.summary.en,
      badgeKo: '예제 코드',
      badgeEn: 'Example',
      primaryHaystack: `${ex.id} ${ex.filename} ${ex.title.ko} ${ex.title.en} ${ex.badge.ko} ${ex.badge.en}`.toLowerCase(),
      secondaryHaystack: `${ex.summary.ko} ${ex.summary.en} ${ex.command} ${ex.code}`.toLowerCase()
    });
  }

  for (const mod of STD_MODULES) {
    const detail = STD_MODULE_API_DETAILS[mod.name];
    const fnNames = detail ? detail.functions.map((f) => f.name).join(' ') : mod.apis.join(' ');
    const fnDocs = detail
      ? `${detail.headerNotes.join(' ')} ${detail.functions.map((f) => f.doc).join(' ')}`
      : '';
    docs.push({
      id: `std:${mod.name}`,
      kind: 'stdlib',
      path: '/docs/stdlib-catalog',
      sectionId: `std-mod-${mod.name}`,
      titleKo: `${mod.name} (${mod.file})`,
      titleEn: `${mod.name} (${mod.file})`,
      subtitleKo: mod.summary.ko,
      subtitleEn: mod.summary.en,
      badgeKo: 'std 모듈',
      badgeEn: 'Stdlib',
      primaryHaystack: `${mod.name} ${mod.file} ${mod.apis.join(' ')} ${fnNames}`.toLowerCase(),
      secondaryHaystack: `${mod.summary.ko} ${mod.summary.en} ${mod.targets} ${fnDocs}`.toLowerCase()
    });
  }

  const dspDetail = STD_MODULE_API_DETAILS['dsp_ui'];
  if (dspDetail) {
    docs.push({
      id: 'std:dsp_ui',
      kind: 'stdlib',
      path: '/docs/stdlib-catalog',
      sectionId: 'std-mod-dsp_ui',
      titleKo: 'dsp_ui (packages/synapse-dsp-ui/src/lib.sn)',
      titleEn: 'dsp_ui (packages/synapse-dsp-ui/src/lib.sn)',
      subtitleKo: '독립 오디오 DSP 커스텀 태그 패키지 (synapse.toml 등록)',
      subtitleEn: 'External audio DSP custom tag package (mapped via synapse.toml)',
      badgeKo: '외부 패키지',
      badgeEn: 'External Pkg',
      primaryHaystack: `dsp_ui synapse-dsp-ui ${dspDetail.functions.map((f) => f.name).join(' ')}`.toLowerCase(),
      secondaryHaystack: `${dspDetail.headerNotes.join(' ')} ${dspDetail.functions.map((f) => f.doc).join(' ')}`.toLowerCase()
    });
  }

  for (const err of ERROR_CODES) {
    docs.push({
      id: `err:${err.code}`,
      kind: 'error',
      path: '/docs/error-codes',
      sectionId: 'diagnostic-index',
      titleKo: `${err.code} · ${err.diagnosticId}`,
      titleEn: `${err.code} · ${err.diagnosticId}`,
      subtitleKo: err.summary.ko,
      subtitleEn: err.summary.en,
      badgeKo: '오류 코드',
      badgeEn: 'Error',
      primaryHaystack: `${err.code} ${err.diagnosticId} ${err.stage}`.toLowerCase(),
      secondaryHaystack: `${err.summary.ko} ${err.summary.en} ${err.fix.ko} ${err.fix.en}`.toLowerCase()
    });
  }

  return docs;
}

const INDEXED_DOCS = buildIndex();

export function searchWiki(rawQuery: string, locale: Locale): readonly SearchHit[] {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    const featuredHubs: SearchHit[] = (
      ['learn', 'playground', 'install', 'benchmarks', 'examples'] as const
    ).map(
      (key, idx) => {
        const meta = HUB_ROUTES_META[key];
        return {
          id: `page:${key}`,
          kind: 'page',
          path: meta.path,
          title: meta.title[locale].replace(/ — Synapse Lang$/, ''),
          subtitle: meta.description[locale],
          badge: locale === 'ko' ? '허브' : 'Hub',
          score: 200 - idx
        };
      }
    );

    const featuredArticles: SearchHit[] = WIKI_ARTICLES.slice(0, 12).map((article, idx) => ({
      id: `article:${article.slug}`,
      kind: 'article',
      path: `/docs/${article.slug}`,
      title: article.title[locale],
      subtitle: article.summary[locale],
      badge: article.badge[locale],
      score: 120 - idx
    }));

    return [...featuredHubs, ...featuredArticles];
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  const scored: SearchHit[] = [];

  for (const doc of INDEXED_DOCS) {
    let score = 0;
    let allTokensMatched = true;

    for (const token of tokens) {
      const inPrimary = doc.primaryHaystack.includes(token);
      const inSecondary = doc.secondaryHaystack.includes(token);

      if (!inPrimary && !inSecondary) {
        allTokensMatched = false;
        break;
      }

      if (doc.primaryHaystack.startsWith(token)) score += 60;
      else if (inPrimary) score += 35;
      else score += 12;
    }

    if (!allTokensMatched) continue;

    if (doc.kind === 'page') score += 26;
    else if (doc.kind === 'article') score += 18;
    else if (doc.kind === 'example') score += 14;
    else if (doc.kind === 'error' && /^e\d+/i.test(query)) score += 50;
    else if (doc.kind === 'stdlib' && query.includes('std')) score += 22;

    scored.push({
      id: doc.id,
      kind: doc.kind,
      path: doc.path,
      sectionId: doc.sectionId,
      title: locale === 'ko' ? doc.titleKo : doc.titleEn,
      subtitle: locale === 'ko' ? doc.subtitleKo : doc.subtitleEn,
      badge: locale === 'ko' ? doc.badgeKo : doc.badgeEn,
      score
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, SEARCH_CONFIG.maxResults);
}
