import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { HUB_ROUTES_META } from '../src/lib/config/routes';
import { SITE_CONFIG } from '../src/lib/config/site';
import { WIKI_ARTICLES } from '../src/lib/data/articles';

interface PrerenderTarget {
  readonly routePath: string;
  readonly outFile: string;
  readonly title: string;
  readonly description: string;
  readonly ogType: 'website' | 'article';
  readonly schemaJson: string;
  readonly priority: string;
}

function escapeHtmlAttr(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function patchHtmlHead(template: string, target: PrerenderTarget): string {
  const canonical = `${SITE_CONFIG.canonicalOrigin}${target.routePath}`;
  const ogImage = `${SITE_CONFIG.canonicalOrigin}${SITE_CONFIG.ogImagePath}`;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(target.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtmlAttr(target.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${target.ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(target.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(target.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(target.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(target.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${target.schemaJson}</script>`
  );

  return html;
}

function buildTargets(distDir: string): readonly PrerenderTarget[] {
  const targets: PrerenderTarget[] = [];

  for (const [key, meta] of Object.entries(HUB_ROUTES_META) as [
    keyof typeof HUB_ROUTES_META,
    (typeof HUB_ROUTES_META)[keyof typeof HUB_ROUTES_META]
  ][]) {
    const outFile = key === 'home' ? join(distDir, 'index.html') : join(distDir, key, 'index.html');
    const canonical = `${SITE_CONFIG.canonicalOrigin}${meta.path}`;
    const schema =
      meta.schemaType === 'SoftwareApplication'
        ? {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: SITE_CONFIG.name,
            alternateName: SITE_CONFIG.compilerBinary,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Windows, Linux, macOS, WebAssembly',
            url: canonical,
            codeRepository: SITE_CONFIG.links.github,
            description: meta.description.en
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: meta.title.en,
            url: canonical,
            description: meta.description.en,
            isPartOf: {
              '@type': 'WebSite',
              name: SITE_CONFIG.name,
              url: `${SITE_CONFIG.canonicalOrigin}/`
            }
          };

    targets.push({
      routePath: meta.path,
      outFile,
      title: meta.title.en,
      description: meta.description.en,
      ogType: 'website',
      schemaJson: JSON.stringify(schema),
      priority: key === 'home' ? '1.0' : '0.9'
    });
  }

  for (const article of WIKI_ARTICLES) {
    const routePath = `/docs/${article.slug}`;
    const canonical = `${SITE_CONFIG.canonicalOrigin}${routePath}`;
    const title = `${article.title.en} — ${SITE_CONFIG.name} Docs`;
    const description = article.summary.en;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: article.title.en,
      alternativeHeadline: article.title.ko,
      description,
      url: canonical,
      inLanguage: ['ko', 'en'],
      author: {
        '@type': 'Organization',
        name: SITE_CONFIG.name
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.canonicalOrigin}/`
      }
    };

    targets.push({
      routePath,
      outFile: join(distDir, 'docs', article.slug, 'index.html'),
      title,
      description,
      ogType: 'article',
      schemaJson: JSON.stringify(schema),
      priority: article.category === 'start' ? '0.85' : '0.8'
    });
  }

  return targets;
}

function buildSitemapXml(targets: readonly PrerenderTarget[]): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = targets
    .map(
      (item) => `  <url>
    <loc>${SITE_CONFIG.canonicalOrigin}${item.routePath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt(): string {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_CONFIG.canonicalOrigin}/sitemap.xml
`;
}

function main(): void {
  const projectRoot = resolve(import.meta.dir, '..');
  const distDir = join(projectRoot, 'dist');
  const publicDir = join(projectRoot, 'public');
  const baseHtmlPath = join(distDir, 'index.html');

  const template = readFileSync(baseHtmlPath, 'utf8');
  const targets = buildTargets(distDir);

  for (const target of targets) {
    mkdirSync(dirname(target.outFile), { recursive: true });
    writeFileSync(target.outFile, patchHtmlHead(template, target), 'utf8');
  }

  // SPA fallback 404.html (Cloudflare Pages)
  writeFileSync(join(distDir, '404.html'), template, 'utf8');

  // Sitemap & robots.txt
  const sitemapXml = buildSitemapXml(targets);
  const robotsTxt = buildRobotsTxt();
  writeFileSync(join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  writeFileSync(join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  writeFileSync(join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  writeFileSync(join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

  process.stdout.write(
    `[prerender] generated ${targets.length} static routes + 404.html + sitemap.xml + robots.txt\n`
  );
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`[prerender] failed: ${message}\n`);
  process.exit(1);
}
