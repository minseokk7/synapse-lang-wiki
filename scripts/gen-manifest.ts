import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { WIKI_ARTICLES } from '../src/lib/data/articles';
import { MANUAL_CHAPTERS } from '../src/lib/data/manual';

const articleMetas = WIKI_ARTICLES.map((a) => ({
  slug: a.slug,
  category: a.category,
  title: a.title,
  summary: a.summary
}));

const manualMetas = MANUAL_CHAPTERS.map((ch) => ({
  slug: ch.slug,
  number: ch.number,
  title: ch.title,
  summary: ch.summary
}));

const out = `/**
 * 초경량 라우팅 · 내비게이션 · SEO 메타데이터 매니페스트
 * - 초기 메인 번들(index.js)에 문서/매뉴얼 전체 본문(~400KB)이 동기 포함되지 않도록 메타 정보만 분리합니다.
 */
import type { CategoryId, LocalizedText } from '../types/wiki';

export interface ArticleMeta {
  readonly slug: string;
  readonly category: CategoryId;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export interface ManualChapterMeta {
  readonly slug: string;
  readonly number: number;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export const ARTICLE_METAS: readonly ArticleMeta[] = ${JSON.stringify(articleMetas, null, 2)} as const;

export const MANUAL_CHAPTER_METAS: readonly ManualChapterMeta[] = ${JSON.stringify(manualMetas, null, 2)} as const;

export const ARTICLE_META_BY_SLUG: ReadonlyMap<string, ArticleMeta> = new Map(
  ARTICLE_METAS.map((a) => [a.slug, a])
);

export const MANUAL_META_BY_SLUG: ReadonlyMap<string, ManualChapterMeta> = new Map(
  MANUAL_CHAPTER_METAS.map((c) => [c.slug, c])
);

export function getArticleMetasByCategory(category: CategoryId): readonly ArticleMeta[] {
  return ARTICLE_METAS.filter((a) => a.category === category);
}
`;

const target = join(import.meta.dir, '..', 'src', 'lib', 'data', 'routeManifest.ts');
writeFileSync(target, out, 'utf8');
process.stdout.write(`WROTE ${target} (${Buffer.byteLength(out, 'utf8')} B)\n`);
