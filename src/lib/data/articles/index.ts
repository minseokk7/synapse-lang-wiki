import type { CategoryId, WikiArticle } from '../../types/wiki';
import { GETTING_STARTED_ARTICLES } from './gettingStarted';
import { LANGUAGE_CORE_ARTICLES } from './languageCore';
import { MEMORY_AND_DOMAINS_ARTICLES } from './memoryAndDomains';
import { COMPILER_AND_REF_ARTICLES } from './compilerAndRef';

export const WIKI_ARTICLES: readonly WikiArticle[] = [
  ...GETTING_STARTED_ARTICLES,
  ...LANGUAGE_CORE_ARTICLES,
  ...MEMORY_AND_DOMAINS_ARTICLES,
  ...COMPILER_AND_REF_ARTICLES
];

export const ARTICLES_BY_SLUG: ReadonlyMap<string, WikiArticle> = new Map(
  WIKI_ARTICLES.map((article) => [article.slug, article])
);

export function getArticlesByCategory(category: CategoryId): readonly WikiArticle[] {
  return WIKI_ARTICLES.filter((article) => article.category === category);
}

export function getAdjacentArticles(slug: string): {
  prev: WikiArticle | null;
  next: WikiArticle | null;
} {
  const index = WIKI_ARTICLES.findIndex((article) => article.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? WIKI_ARTICLES[index - 1] : null,
    next: index < WIKI_ARTICLES.length - 1 ? WIKI_ARTICLES[index + 1] : null
  };
}
