import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { HUB_ROUTES_META } from '../src/lib/config/routes';
import { RELEASE_ASSETS, SITE_CONFIG, TOP_NAV_ITEMS } from '../src/lib/config/site';
import { WIKI_ARTICLES } from '../src/lib/data/articles';
import { ERROR_CODES } from '../src/lib/data/errors';
import { EXAMPLE_SHOWCASES } from '../src/lib/data/examples';
import { MANUAL_CHAPTERS } from '../src/lib/data/manual';
import { PLAYGROUND_PRESETS } from '../src/lib/data/playgroundPresets';
import { STD_MODULES } from '../src/lib/data/stdlib';
import { STD_MODULE_API_DETAILS } from '../src/lib/data/stdlibSignatures';
import type { ManualChapter } from '../src/lib/types/manual';
import type { ContentBlock, WikiArticle } from '../src/lib/types/wiki';

interface PrerenderTarget {
  readonly routePath: string;
  readonly outFile: string;
  readonly title: string;
  readonly description: string;
  readonly ogType: 'website' | 'article';
  readonly schemaJson: string;
  readonly priority: string;
  readonly staticBodyHtml: string;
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

function renderTopNavHtml(): string {
  const links = [
    `<a href="/">${escapeHtmlText(SITE_CONFIG.name)}</a>`,
    ...TOP_NAV_ITEMS.map(
      (item) => `<a href="${escapeHtmlAttr(item.path)}">${escapeHtmlText(item.label.en)} / ${escapeHtmlText(item.label.ko)}</a>`
    )
  ].join(' · ');
  return `<header><nav aria-label="Primary">${links}</nav></header>`;
}

function renderCellText(cell: string | { readonly ko: string; readonly en: string }): string {
  if (typeof cell === 'string') {
    return escapeHtmlText(cell);
  }
  return escapeHtmlText(`${cell.ko} (${cell.en})`);
}

function extractParagraphSnippets(blocks: readonly ContentBlock[]): string {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.kind === 'paragraph') {
      out.push(`<p>${escapeHtmlText(b.text.ko)}</p><p>${escapeHtmlText(b.text.en)}</p>`);
    } else if (b.kind === 'list' && b.items.length > 0) {
      const items = b.items
        .map((it) => {
          const lead = it.lead ? `<strong>${escapeHtmlText(it.lead.ko)} / ${escapeHtmlText(it.lead.en)}</strong>: ` : '';
          return `<li>${lead}${escapeHtmlText(it.text.ko)} — ${escapeHtmlText(it.text.en)}</li>`;
        })
        .join('');
      out.push(`<ul>${items}</ul>`);
    } else if (b.kind === 'callout') {
      out.push(
        `<aside><strong>${escapeHtmlText(b.title.ko)} / ${escapeHtmlText(b.title.en)}</strong><p>${escapeHtmlText(b.body.ko)}</p><p>${escapeHtmlText(b.body.en)}</p></aside>`
      );
    } else if (b.kind === 'metrics' && b.items.length > 0) {
      const items = b.items
        .map(
          (m) =>
            `<li><strong>${escapeHtmlText(m.label.ko)} (${escapeHtmlText(m.label.en)})</strong>: ${escapeHtmlText(m.value)} — ${escapeHtmlText(m.detail.en)}</li>`
        )
        .join('');
      out.push(`<ul>${items}</ul>`);
    } else if (b.kind === 'table' && b.rows.length > 0) {
      const thead = b.columns
        .map((c) => `<th>${escapeHtmlText(c.label.ko)} / ${escapeHtmlText(c.label.en)}</th>`)
        .join('');
      const tbody = b.rows
        .slice(0, 24)
        .map((row) => `<tr>${row.map((cell) => `<td>${renderCellText(cell)}</td>`).join('')}</tr>`)
        .join('');
      out.push(`<table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table>`);
    } else if (b.kind === 'code') {
      const snippet = b.code.length > 900 ? `${b.code.slice(0, 900)}\n...` : b.code;
      out.push(`<pre><code>${escapeHtmlText(snippet)}</code></pre>`);
    } else if (b.kind === 'stdCatalog') {
      const rows = STD_MODULES.map((mod) => {
        const detail = STD_MODULE_API_DETAILS[mod.name];
        const eff = detail && detail.effects.length > 0 ? `effects { ${detail.effects.join(', ')} }` : 'effects { pure }';
        const cnt = detail ? detail.functions.length : mod.apis.length;
        return `<tr><td><code>${escapeHtmlText(mod.name)}</code></td><td>${escapeHtmlText(eff)} (${cnt} fns)</td><td>${escapeHtmlText(mod.summary.ko)} — ${escapeHtmlText(mod.summary.en)}</td></tr>`;
      }).join('');
      const dspDetail = STD_MODULE_API_DETAILS['dsp_ui'];
      const dspRow = dspDetail
        ? `<tr><td><code>dsp_ui</code></td><td>effects { ${escapeHtmlText(dspDetail.effects.join(', '))} } (${dspDetail.functions.length} fns)</td><td>독립 오디오 DSP 커스텀 태그 패키지 (packages/synapse-dsp-ui/src)</td></tr>`
        : '';
      out.push(`<table><thead><tr><th>Module</th><th>Effects / APIs</th><th>Summary</th></tr></thead><tbody>${rows}${dspRow}</tbody></table>`);
    } else if (b.kind === 'errorTable') {
      const rows = ERROR_CODES.map(
        (err) =>
          `<tr><td><code>${escapeHtmlText(err.code)}</code></td><td><code>${escapeHtmlText(err.diagnosticId)}</code></td><td>${escapeHtmlText(err.summary.ko)} — ${escapeHtmlText(err.fix.ko)}</td></tr>`
      ).join('');
      out.push(`<table><thead><tr><th>Code</th><th>Diagnostic</th><th>Summary &amp; Fix</th></tr></thead><tbody>${rows}</tbody></table>`);
    }
  }
  return out.join('');
}

function buildHubStaticBody(key: keyof typeof HUB_ROUTES_META): string {
  const meta = HUB_ROUTES_META[key];
  const docLinks = WIKI_ARTICLES.map(
    (a) =>
      `<li><a href="/docs/${escapeHtmlAttr(a.slug)}">${escapeHtmlText(a.title.en)} — ${escapeHtmlText(a.title.ko)}</a></li>`
  ).join('');

  if (key === 'learn') {
    const chItems = MANUAL_CHAPTERS.map(
      (ch) =>
        `<li><a href="/learn/${escapeHtmlAttr(ch.slug)}">${escapeHtmlText(ch.title.ko)} — ${escapeHtmlText(ch.title.en)}</a>: ${escapeHtmlText(ch.summary.ko)}</li>`
    ).join('');
    return `${renderTopNavHtml()}<main><h1>${escapeHtmlText(meta.title.en)} — ${escapeHtmlText(meta.title.ko)}</h1><p>${escapeHtmlText(meta.description.ko)}</p><p>${escapeHtmlText(meta.description.en)}</p><section><h2>Complete ${MANUAL_CHAPTERS.length}-Chapter Curriculum</h2><ol>${chItems}</ol></section></main>`;
  }

  if (key === 'playground') {
    const presetItems = PLAYGROUND_PRESETS.map(
      (p) =>
        `<li><strong>${escapeHtmlText(p.label.en)} (${escapeHtmlText(p.label.ko)})</strong>: ${escapeHtmlText(p.description.en)}</li>`
    ).join('');
    return `${renderTopNavHtml()}<main><h1>${escapeHtmlText(meta.title.en)}</h1><p>${escapeHtmlText(meta.description.ko)}</p><p>${escapeHtmlText(meta.description.en)}</p><section><h2>Interactive Browser WASM Presets</h2><ul>${presetItems}</ul><p><a href="${escapeHtmlAttr(SITE_CONFIG.links.codespaces)}">Open full CLI environment in GitHub Codespaces</a></p></section></main>`;
  }

  if (key === 'install') {
    const assetItems = RELEASE_ASSETS.map(
      (a) =>
        `<li><code>${escapeHtmlText(a.file)}</code> (${escapeHtmlText(a.sizeLabel)}) — SHA-256: <code>${escapeHtmlText(a.sha256)}</code></li>`
    ).join('');
    return `${renderTopNavHtml()}<main><h1>${escapeHtmlText(meta.title.en)}</h1><p>${escapeHtmlText(meta.description.ko)}</p><p>${escapeHtmlText(meta.description.en)}</p><section><h2>Official Release Binaries</h2><ul>${assetItems}</ul></section></main>`;
  }

  if (key === 'examples') {
    const exItems = EXAMPLE_SHOWCASES.map(
      (ex) =>
        `<li><a href="/examples#${escapeHtmlAttr(ex.id)}">${escapeHtmlText(ex.title.en)}</a>: ${escapeHtmlText(ex.summary.en)}</li>`
    ).join('');
    return `${renderTopNavHtml()}<main><h1>${escapeHtmlText(meta.title.en)}</h1><p>${escapeHtmlText(meta.description.ko)}</p><p>${escapeHtmlText(meta.description.en)}</p><section><h2>Verified Examples</h2><ul>${exItems}</ul></section></main>`;
  }

  return `${renderTopNavHtml()}<main><h1>${escapeHtmlText(meta.title.en)}</h1><p>${escapeHtmlText(meta.description.ko)}</p><p>${escapeHtmlText(meta.description.en)}</p><section><h2>Official Documentation</h2><ul>${docLinks}</ul></section></main>`;
}

function buildManualChapterStaticBody(ch: ManualChapter): string {
  const objectivesHtml = ch.objectives
    .map((o) => `<li>${escapeHtmlText(o.ko)} — ${escapeHtmlText(o.en)}</li>`)
    .join('');
  const sectionsHtml = ch.sections
    .map(
      (sec) =>
        `<section id="${escapeHtmlAttr(sec.id)}"><h2>${escapeHtmlText(sec.title.en)} — ${escapeHtmlText(sec.title.ko)}</h2>${extractParagraphSnippets(sec.blocks)}</section>`
    )
    .join('');
  const labHtml = `<section id="chapter-lab"><h2>${escapeHtmlText(ch.lab.title.en)} — ${escapeHtmlText(ch.lab.title.ko)}</h2><p>${escapeHtmlText(ch.lab.prompt.ko)}</p><pre><code>${escapeHtmlText(ch.lab.solutionCode)}</code></pre></section>`;
  return `${renderTopNavHtml()}<main><article><h1>${escapeHtmlText(ch.title.en)} — ${escapeHtmlText(ch.title.ko)}</h1><p>${escapeHtmlText(ch.summary.ko)}</p><p>${escapeHtmlText(ch.summary.en)}</p><ul>${objectivesHtml}</ul>${sectionsHtml}${labHtml}</article></main>`;
}

function buildArticleStaticBody(article: WikiArticle): string {
  const sectionsHtml = article.sections
    .map(
      (sec) =>
        `<section id="${escapeHtmlAttr(sec.id)}"><h2>${escapeHtmlText(sec.title.en)} — ${escapeHtmlText(sec.title.ko)}</h2>${extractParagraphSnippets(sec.blocks)}</section>`
    )
    .join('');

  return `${renderTopNavHtml()}<main><article><h1>${escapeHtmlText(article.title.en)} — ${escapeHtmlText(article.title.ko)}</h1><p>${escapeHtmlText(article.summary.ko)}</p><p>${escapeHtmlText(article.summary.en)}</p>${sectionsHtml}</article></main>`;
}

function patchHtml(template: string, target: PrerenderTarget): string {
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
  html = html.replace(
    /<div id="app"><\/div>/,
    `<div id="app"><div class="sr-only" data-ssg-snapshot="true">${target.staticBodyHtml}</div></div>`
  );

  return html;
}

function buildTargets(distDir: string): readonly PrerenderTarget[] {
  const targets: PrerenderTarget[] = [];

  for (const [key, meta] of Object.entries(HUB_ROUTES_META) as [
    keyof typeof HUB_ROUTES_META,
    (typeof HUB_ROUTES_META)[keyof typeof HUB_ROUTES_META]
  ][]) {
    const outFile = key === 'home' ? join(distDir, 'index.html') : join(distDir, `${key}.html`);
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
      priority: key === 'home' ? '1.0' : '0.9',
      staticBodyHtml: buildHubStaticBody(key)
    });
  }

  for (const ch of MANUAL_CHAPTERS) {
    const routePath = `/learn/${ch.slug}`;
    const canonical = `${SITE_CONFIG.canonicalOrigin}${routePath}`;
    const title = `${ch.title.en} — ${SITE_CONFIG.name} Manual`;
    const description = ch.summary.en;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: ch.title.en,
      alternativeHeadline: ch.title.ko,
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
      outFile: join(distDir, 'learn', `${ch.slug}.html`),
      title,
      description,
      ogType: 'article',
      schemaJson: JSON.stringify(schema),
      priority: '0.88',
      staticBodyHtml: buildManualChapterStaticBody(ch)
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
      outFile: join(distDir, 'docs', `${article.slug}.html`),
      title,
      description,
      ogType: 'article',
      schemaJson: JSON.stringify(schema),
      priority: article.category === 'start' ? '0.85' : '0.8',
      staticBodyHtml: buildArticleStaticBody(article)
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
# AI Agent Reference: ${SITE_CONFIG.canonicalOrigin}/llms.txt
# Full API & Diagnostics Reference: ${SITE_CONFIG.canonicalOrigin}/llms-full.txt
`;
}

function buildLlmsTxt(): string {
  const origin = SITE_CONFIG.canonicalOrigin;
  const totalFns = Object.values(STD_MODULE_API_DETAILS).reduce((acc, m) => acc + m.functions.length, 0);
  const docLines = WIKI_ARTICLES.map((a) => `- [${a.title.en}](${origin}/docs/${a.slug}): ${a.summary.en}`).join('\n');
  const manualLines = MANUAL_CHAPTERS.map(
    (ch) => `- [Chapter ${ch.number}: ${ch.title.en}](${origin}/learn/${ch.slug}): ${ch.summary.en}`
  ).join('\n');

  return `# Synapse Lang (snc) v9.1.0 (5 MiB Frontier — Quad-Precision F128 & Hardening)

> Zero-dependency, self-hosting systems programming language (.sn) uniting an SSA-O3 native AOT compiler, production bytecode VM interpreter (--vm / --sandbox), first-class 106-bit F128 & IEEE-754 math, value types & Pattern Matching 2.0, traits/operators/Iterator, 64-capture FnMut & String, zero-shell -j parallel CLI & b7 cache, SMT 2.0 Octagon + auto-invariants, native DWARF v5 / MSF 7.0 PDB, snc fmt / lint / box, Workspace LSP 3.0, live DAP debugger, pure .sn security scanner (sn-sec v9.1.0), and Dual-Implementation Micro-TCB verification (.snmir v2) in one 2.30 MiB binary.
> Disambiguation: Official project by synapse-sn (https://github.com/synapse-sn/synapse-lang). Not affiliated with Microsoft Azure Synapse Analytics.

## Key Facts (v9.1.0 — 5 MiB Frontier)
- Single binary: 2.30 MiB (2,407,936 B — 2.70 MiB under the 5 MiB ceiling), 3-Stage Fixed Point (Stage2 == Stage3), 0 external dependencies (no LLVM, MSVC, GCC, or Rust toolchain needed).
- Micro-TCB self-verification: 1,442 functions, 0 unsafe, 0 SMT errors (--strict --forbid-unsafe), cross-verified against 0-dep Rust sn-core via .snmir v2 (35/35 cases, 0 divergences).
- Standard library: ${STD_MODULES.length} std/*.sn modules + dsp_ui (${totalFns} public APIs, 69/69 strict verify + 0-warning lint), including 106-bit std.f128, IEEE-754 std.math, value-stride Vec<T>/ValOption<T>/ValResult<T, E>, Map<K, V>, std.container (Seccomp-BPF 24/26), 0-shell std.https_posix, std.regex, std.time, std.fs_ext, std.sqlite (mixed float FFI), zero-stub std.audio (WASAPI/CoreAudio/ALSA), and Zero-WebView UI (Win32/Cocoa/X11).
- Language & Tooling (v9.1.0): first-class 106-bit #[value] F128 + 34-digit _f128 literals across 5 targets, value structs/enums/Vec<T>, first-class tuples & Pattern Matching 2.0, default trait methods + operator/Display/Iterator overloading, 64-capture FnMut closures & String, unified HIR & #[packed], zero-shell -j parallel CLI + b7 function-level SMT cache, SMT 2.0 Octagon + auto loop invariants, native DWARF v5 / MSF 7.0 PDB, snc fmt (import sort), snc lint (L01–L05 --fix), snc box, Workspace LSP 3.0, and v9.1 Browser WASM Playground (571.8 KiB, 0 external crates).
- Diagnostics: ${ERROR_CODES.length} static/security codes (E10–E104), including Generics v2 where bounds (E102), explicit 'a lifetimes (E103), and strict Trait/0-Leak dyn Trait contracts (E104).
- Performance: Beats rustc -O3 on both fannkuch-redux (147.7 ms, 5.6 KB) and n-body (170.5 ms, 8.7 KB); 0-VEX SSE2 fallback audited.

## Complete Reference for Agents
- [Full Syntax, ${STD_MODULES.length} Stdlib Signatures & E10–E104 Diagnostics](${origin}/llms-full.txt)
- [Release Feed (Atom)](${origin}/feed.xml)
- [Browser WASM Playground](${origin}/playground)
- [Installation & SHA-256 Checksums](${origin}/install)
- [8-Language Benchmarks](${origin}/benchmarks)

## Documentation (${WIKI_ARTICLES.length} Guides)
${docLines}

## Interactive Learning Manual (${MANUAL_CHAPTERS.length} Chapters)
${manualLines}
`;
}

function buildLlmsFullTxt(): string {
  const origin = SITE_CONFIG.canonicalOrigin;
  const totalFns = Object.values(STD_MODULE_API_DETAILS).reduce((acc, m) => acc + m.functions.length, 0);

  const errLines = ERROR_CODES.map(
    (e) => `- \`${e.code}\` (\`${e.diagnosticId}\`, stage=${e.stage}): ${e.summary.en} | Fix: ${e.fix.en}`
  ).join('\n');

  const stdSections = Object.entries(STD_MODULE_API_DETAILS)
    .map(([modName, detail]) => {
      const eff = detail.effects.length > 0 ? detail.effects.join(', ') : 'pure';
      const fns = detail.functions.map((f) => `  - \`${f.signature}\` — ${f.doc}`).join('\n');
      return `### ${modName} (${detail.functions.length} APIs, effects: ${eff})\n${fns}`;
    })
    .join('\n\n');

  return `# Synapse Lang (snc) v9.1.0 (5 MiB Frontier — Quad-Precision F128 & Hardening) — Full Machine-Readable Reference
Canonical: ${origin}
Repository: ${SITE_CONFIG.links.github}
Stdlib Modules: ${STD_MODULES.length} std/*.sn + dsp_ui (${totalFns} public APIs)
Diagnostics: ${ERROR_CODES.length} codes (E10–E104)

## 1. Core Syntax & Language Invariants
- Entrypoint: \`pub fn main() -> i32 effects { io, mem } { return 0; }\`
- Mutability: \`let x = 1;\` (immutable) vs \`let mut x = 1;\` (mutable, E45 otherwise).
- Effects: explicit capability sets (\`pure\`, \`io\`, \`mem\`, \`fs_read\`, \`fs_write\`, \`shell\`, \`ffi\`, \`gc\`, user \`effect\`). Undeclared call fails with E47.
- Contracts & Proofs: \`requires { ... }\`, \`ensures { ... }\`, \`invariant { ... }\`, \`decreases { ... }\`, \`prove { ... }\`, \`#[never_panics]\`, \`#[total]\`.
- Ownership (OWN-ISLAND 5-tier): \`let own p = mem_alloc(n);\` (Tier 1), \`island\` / \`region\` (Tier 2), \`cslab\`/\`gcdom\` with \`effects { gc }\` (Tier 3), \`island_freeze()\` (Tier 4), \`Secret<T>\` / \`Tainted<T>\` information-flow & constant-time checks (E81/E82/E88).
- Language Core (v7.0–v9.1): first-class 106-bit \`#[value] F128\` & 34-digit \`_f128\` literals across 5 targets, multi-pass Generics v2 (\`where T: Trait\` E102), explicit \`'a\` lifetimes (E103), 0-leak \`dyn Trait\` (E104), value structs/enums/\`Vec<T>\`/\`ValOption\`/\`ValResult\`, first-class tuples & Pattern Matching 2.0 (OR/range/guard/nested), default trait methods + operator/\`Display\`/\`Iterator\` overloading, 64-capture \`FnMut\` closures & \`String\`, unified HIR expression \`if\`/\`match\` + nested \`f"..."\` (E82 Secret-safe), and \`#[packed]\` layout intrinsics.
- Algebraic Effects & CTFE: \`effect\`, \`eff fn\`, \`perform\`, \`handle ... with ...\`, \`resume\`/\`resume_clone\`/\`abort\` (E97–E99); \`const fn\` & \`const_table(N, f)\` (E100–E101).

## 2. Essential CLI Commands (snc v9.1.0 — 5 MiB Frontier)
- \`snc verify <file.sn> --strict --forbid-unsafe [--incremental] [--emit-snmir out.snmir] [--json]\`
- \`snc run <file.sn> --vm | --sandbox --leak-fail [--check-ct] [--seed N]\`
- \`snc build <file.sn> --release [--debug] [--cpu avx2|sse2] [--hardened] [-j N] [--target native|native-dll|elf64|elf64-dyn|arm64-linux|arm64-macos|wasm|bytecode] [--emit-wit] -o <out>\`
- \`snc check <file.sn...> [-j N] [--strict] [--json]\`
- \`snc fmt <path...> [--check] [--write] [--stdout]\` · \`snc lint <path...> [--fix] [--json] [--deny-warnings]\`
- \`snc box check [--json]\` · \`snc box run <file.sn|bin> [--vm] [--mem-mb N] [--timeout-ms N] [--no-net] [--strict-isolate]\`
- \`snc test <file.sn> [--vm] [--seed N] [--cases N]\`
- \`snc eval "<expr>"\` · \`snc repl\` · \`snc lsp\` · \`snc dap\` · \`snc hash <file>\`
- \`sn-sec <path> [--sarif out.sarif] [--strict]\` (0-Dep pure .sn static & binary W^X/PIE/CodeSig scanner)

## 3. Compiler Diagnostics (${ERROR_CODES.length} Codes: E10–E104)
${errLines}

## 4. Standard Library API Signatures (${STD_MODULES.length} std/* + dsp_ui = ${totalFns} APIs)
${stdSections}
`;
}

function buildFeedXml(): string {
  const origin = SITE_CONFIG.canonicalOrigin;
  const entries = [
    {
      version: 'v9.1.0',
      date: '2027-01-02T11:00:00Z',
      title: 'Synapse Lang v9.1.0 — First-Class 106-bit F128 Quad-Precision & Full-Codebase Hardening (2.30 MiB, 1,442 fns, 69/69 std, WASM v9.1)',
      summary: 'Unified 4-track hardening & precision release (2.30 MiB / 2,407,936 B, 1,442 fns | smt=0 | 0 O3 fallbacks): first-class 106-bit #[value] F128 with 34-digit _f128 literals across 5 targets, full IEEE-754 std.math fixes, SMT 2.0 & compiler/toolchain security hardening (sn-sec v9.1.0), 69/69 cross-platform std/ zero-stub parity (WASAPI/CoreAudio/ALSA, X11/Cocoa/Win32, mixed float FFI, Seccomp-BPF 24/26), and v9.1 Browser WASM Playground (571.8 KiB) + Rust Dual-TCB float MIR parity.'
    },
    {
      version: 'v9.0.1',
      date: '2027-01-01T06:00:00Z',
      title: 'Synapse Lang v9.0.1 — Compiler clos_str & Zero-WebView UI Bugfix Patch (BUG-01..05)',
      summary: 'Patches 5 production bugs: dynamic buffers in snc_clos_str.sn (>4KB string literals), accurate overflow:auto wheel scrolling with content-height clamp, Pass 2 percentage width re-resolution inside flex-1 containers, parenthesis-aware border rgba(...) parsing, and full UTF-8 caret editing for built-in text inputs.'
    },
    {
      version: 'v9.0.0',
      date: '2027-01-01T04:30:00Z',
      title: 'Synapse Lang v9.0.0 — 5 MiB Frontier (2.18 MiB, Value Types, Pattern 2.0, Traits/Ops/Iterator, FnMut/String, -j Parallel & b7 Cache, SMT 2.0, DWARF5/PDB, snc lint, LSP 3.0)',
      summary: 'Major frontier release (2.18 MiB / 2,289,152 B, 1,372 fns | smt=0 | 10/10 Strict Security Audit): value structs/enums/Vec<T>, first-class tuples & Pattern Matching 2.0, default trait methods + operator/Display/Iterator overloading, 64-capture FnMut closures & String, unified HIR & #[packed], zero-shell -j parallel CLI & b7 function-level SMT cache, SMT 2.0 Octagon + auto loop invariants, native DWARF v5 / MSF 7.0 PDB, snc fmt import sorting & snc lint (L01-L05 --fix), and Workspace LSP 3.0.'
    },
    {
      version: 'v8.0.0',
      date: '2026-12-31T03:30:00Z',
      title: 'Synapse Lang v8.0.0 Final LTS — Feature Complete (1.84 MiB, snc fmt, snc box Container, f-strings, Generic Collections, 0-Shell POSIX TLS)',
      summary: 'Official Feature-Complete Long-Term Support release: -251 KB binary relief (1.84 MiB snc.exe, -406 KB ARM64), ARM64/x64 non-entry let own RAII, 0-shell libcurl+fmemopen std.https_posix, 458 KiB WASM v8.0 parity, f"..." interpolation & generalized if let/while let, generic Vec<T>/Map<K, V>/Option<T>/Result<T, E>, official snc fmt + LSP formatting, and zero-Docker std.container + snc box isolation.'
    },
    {
      version: 'v7.0.0',
      date: '2026-12-30T10:00:00Z',
      title: 'Synapse Lang v7.0.0 — Track C Complete (Generics v2, Lifetimes, 0-Leak dyn Trait, 68 Stdlib, Dual-Verifier .snmir v2)',
      summary: 'Multi-pass Generics v2 (E102), explicit lifetime outlives checker (E103), strict Trait & 0-leak dyn Trait (E104), 4 new stdlib modules (std.regex, std.time, std.fs_ext, std.sqlite), cross-platform WASAPI/CoreAudio/ALSA audio streams, macOS Cocoa/Linux Wayland/SVG GUI, and Dual-Implementation .snmir v2 verification against 352-line Rust sn-core.'
    },
    {
      version: 'v6.4.0',
      date: '2026-12-30T07:30:00Z',
      title: 'Synapse Lang v6.4.0 — WASM Imports/call_indirect, WASI WIT, DWARF5/PDB/DAP & Apple Silicon Fixed Point',
      summary: 'WASM Import section & funcref call_indirect, WASI Preview 2 WIT/ESM bindgen, DWARF v5 / PDB MSF 7.0 / live DAP debugger, and real Apple Silicon 2-stage self-hosting fixed point.'
    },
    {
      version: 'v6.3.0',
      date: '2026-12-30T04:00:00Z',
      title: 'Synapse Lang v6.3.0 — Architecture Hardening, ARM64 PIE & Frozen Island Read-Only Guard',
      summary: 'Algebraic Effects v2 (16 params, f64/Secret preservation), Linux ARM64 ET_DYN PIE + ADRP+ADD, Frozen Island static+runtime read-only traps, and unified VM security policy.'
    },
    {
      version: 'v6.2.0',
      date: '2026-12-29T12:00:00Z',
      title: 'Synapse Lang v6.2.0 — Resumable Algebraic Effects, const fn CTFE, Quick-Specialize & sn-sec',
      summary: 'First-class resumable Algebraic Effects (E97–E99), built-in VM CTFE & const_table .rodata baking (E100–E101), quick-specialize (8.75x speedup), NEON/WASM SIMD128 f64x2, and pure .sn security scanner sn-sec.'
    },
    {
      version: 'v6.1.0',
      date: '2026-12-29T09:00:00Z',
      title: 'Synapse Lang v6.1.0 — Beats rustc -O3 on fannkuch-redux & n-body (4-Wide SLP + 0-VEX SSE2)',
      summary: 'Top-pipelined 4-wide f64 SLP, SESE small unroll, loop peeling, reverse IV, Pattern 7-fast XMM copy, and XMM remat folding beating rustc -O3 on both fannkuch-redux (147.7 ms) and n-body (170.5 ms).'
    },
    {
      version: 'v6.0.0',
      date: '2026-12-29T04:00:00Z',
      title: 'Synapse Lang v6.0.0 — Blood x Rattle Hardening, O3 Translation Validation & Constant-Time Secret',
      summary: 'O3 Translation Validation (0 fallbacks), Secret<T> constant-time side-channel checking (E88 / --check-ct), proof-guided BCE, explicit-state model checker (std.verify), and seeded VM.'
    }
  ];

  const entryXml = entries
    .map(
      (e) => `  <entry>
    <id>tag:sn.minseok.online,2026:release:${escapeHtmlText(e.version)}</id>
    <title>${escapeHtmlText(e.title)}</title>
    <updated>${e.date}</updated>
    <link rel="alternate" href="https://github.com/synapse-sn/synapse-lang/releases/tag/${escapeHtmlAttr(e.version)}" />
    <summary>${escapeHtmlText(e.summary)}</summary>
  </entry>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${origin}/feed.xml</id>
  <title>Synapse Lang (snc) Releases</title>
  <subtitle>Official releases for Synapse Lang — Zero-Dependency Self-Hosting Systems Programming Language</subtitle>
  <updated>${entries[0].date}</updated>
  <link rel="self" href="${origin}/feed.xml" />
  <link rel="alternate" href="${origin}/docs/changelog" />
  <author><name>Synapse Lang Team (synapse-sn)</name></author>
${entryXml}
</feed>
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
    writeFileSync(target.outFile, patchHtml(template, target), 'utf8');
  }

  // SPA fallback 404.html (Cloudflare Pages)
  writeFileSync(join(distDir, '404.html'), template, 'utf8');

  // Sitemap, robots.txt, llms.txt, llms-full.txt & Atom release feed
  const sitemapXml = buildSitemapXml(targets);
  const robotsTxt = buildRobotsTxt();
  const llmsTxt = buildLlmsTxt();
  const llmsFullTxt = buildLlmsFullTxt();
  const feedXml = buildFeedXml();
  writeFileSync(join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  writeFileSync(join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  writeFileSync(join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  writeFileSync(join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
  writeFileSync(join(distDir, 'llms.txt'), llmsTxt, 'utf8');
  writeFileSync(join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
  writeFileSync(join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
  writeFileSync(join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
  writeFileSync(join(distDir, 'feed.xml'), feedXml, 'utf8');
  writeFileSync(join(publicDir, 'feed.xml'), feedXml, 'utf8');

  process.stdout.write(
    `[prerender] generated ${targets.length} static routes (with semantic SSG bodies) + 404.html + sitemap.xml + robots.txt + llms.txt + llms-full.txt + feed.xml\n`
  );
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`[prerender] failed: ${message}\n`);
  process.exit(1);
}
