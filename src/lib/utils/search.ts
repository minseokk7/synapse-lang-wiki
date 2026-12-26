import { SEARCH_CONFIG } from '../config/site';
import { WIKI_ARTICLES } from '../data/articles';
import { ERROR_CODES } from '../data/errors';
import { STD_MODULES } from '../data/stdlib';
import type { ContentBlock, Locale, SearchHit } from '../types/wiki';

interface IndexedDocument {
  readonly id: string;
  readonly kind: SearchHit['kind'];
  readonly articleSlug: string;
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

  for (const article of WIKI_ARTICLES) {
    docs.push({
      id: `article:${article.slug}`,
      kind: 'article',
      articleSlug: article.slug,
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
        articleSlug: article.slug,
        sectionId: section.id,
        titleKo: section.title.ko,
        titleEn: section.title.en,
        subtitleKo: article.title.ko,
        subtitleEn: article.title.en,
        badgeKo: '섹션',
        badgeEn: 'Section',
        primaryHaystack: `${section.id} ${section.title.ko} ${section.title.en}`.toLowerCase(),
        secondaryHaystack: `${article.title.ko} ${article.title.en} ${bodyText}`.toLowerCase()
      });
    }
  }

  for (const mod of STD_MODULES) {
    docs.push({
      id: `std:${mod.name}`,
      kind: 'stdlib',
      articleSlug: 'stdlib-catalog',
      sectionId: 'interactive-stdlib',
      titleKo: `${mod.name} (${mod.file})`,
      titleEn: `${mod.name} (${mod.file})`,
      subtitleKo: mod.summary.ko,
      subtitleEn: mod.summary.en,
      badgeKo: 'std 모듈',
      badgeEn: 'Stdlib',
      primaryHaystack: `${mod.name} ${mod.file} ${mod.apis.join(' ')}`.toLowerCase(),
      secondaryHaystack: `${mod.summary.ko} ${mod.summary.en} ${mod.targets}`.toLowerCase()
    });
  }

  for (const err of ERROR_CODES) {
    docs.push({
      id: `err:${err.code}`,
      kind: 'error',
      articleSlug: 'error-codes',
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
    return WIKI_ARTICLES.map((article, idx) => ({
      id: `article:${article.slug}`,
      kind: 'article',
      articleSlug: article.slug,
      title: article.title[locale],
      subtitle: article.summary[locale],
      badge: article.badge[locale],
      score: 100 - idx
    }));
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

    if (doc.kind === 'article') score += 18;
    else if (doc.kind === 'error' && /^e\d+/i.test(query)) score += 50;
    else if (doc.kind === 'stdlib' && query.includes('std')) score += 22;

    scored.push({
      id: doc.id,
      kind: doc.kind,
      articleSlug: doc.articleSlug,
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
