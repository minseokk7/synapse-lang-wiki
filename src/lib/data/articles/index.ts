import type { CategoryId, WikiArticle } from '../../types/wiki';
import { GETTING_STARTED_ARTICLES } from './gettingStarted';
import { LANGUAGE_CORE_ARTICLES } from './languageCore';
import { STDLIB_GUIDES_ARTICLES } from './stdlibGuides';
import { RUNTIME_AND_VM_ARTICLES } from './runtimeAndVm';
import { DOMAINS_AND_INTEROP_ARTICLES } from './domainsAndInterop';
import { SPECS_AND_COOKBOOK_ARTICLES } from './specsAndCookbook';
import { COMPILER_AND_DEPLOY_ARTICLES } from './compilerAndDeploy';
import { RELEASES_AND_SECURITY_ARTICLES } from './releasesAndSecurity';
import { REFERENCE_DOCS_ARTICLES } from './referenceDocs';

export const WIKI_ARTICLES: readonly WikiArticle[] = [
  ...GETTING_STARTED_ARTICLES,
  ...SPECS_AND_COOKBOOK_ARTICLES.filter((a) => a.category === 'start'),
  ...LANGUAGE_CORE_ARTICLES,
  ...STDLIB_GUIDES_ARTICLES.filter((a) => a.category === 'language'),
  ...RUNTIME_AND_VM_ARTICLES,
  ...STDLIB_GUIDES_ARTICLES.filter((a) => a.category === 'runtime'),
  ...DOMAINS_AND_INTEROP_ARTICLES,
  ...SPECS_AND_COOKBOOK_ARTICLES.filter((a) => a.category === 'domains'),
  ...STDLIB_GUIDES_ARTICLES.filter((a) => a.category === 'domains'),
  ...COMPILER_AND_DEPLOY_ARTICLES,
  ...RELEASES_AND_SECURITY_ARTICLES.filter((a) => a.category === 'compiler'),
  ...REFERENCE_DOCS_ARTICLES,
  ...RELEASES_AND_SECURITY_ARTICLES.filter((a) => a.category === 'reference')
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
