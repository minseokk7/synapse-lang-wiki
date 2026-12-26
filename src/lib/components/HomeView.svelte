<script lang="ts">
  import { SITE_CONFIG, UI_LABELS, WIKI_CATEGORIES, t } from '../config/site';
  import { getArticlesByCategory } from '../data/articles';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText } from '../types/wiki';

  type InstallTab = 'win' | 'linux' | 'bun' | 'scoop';

  const INSTALL_SNIPPETS: Record<InstallTab, { label: string; cmd: string }> = {
    win: {
      label: 'Windows',
      cmd: `irm ${SITE_CONFIG.links.installPs1} | iex`
    },
    linux: {
      label: 'Linux x64',
      cmd: `curl -fsSL ${SITE_CONFIG.links.installSh} | sh`
    },
    bun: {
      label: 'Bun / npm',
      cmd: 'bun add -g synapse-lang'
    },
    scoop: {
      label: 'Scoop',
      cmd: `scoop install ${SITE_CONFIG.links.scoopManifest}`
    }
  };

  const KPI_STRIP: readonly {
    label: LocalizedText;
    value: string;
    detail: LocalizedText;
    ok?: boolean;
  }[] = [
    {
      label: { ko: '이중 실행 엔진 (0-Dep)', en: 'Dual Engine (0-Dep)' },
      value: 'AOT + VM',
      detail: { ko: 'Stage2 == Stage3 고정점 · 단일 바이너리', en: 'Stage2 == Stage3 fixed point · single binary' }
    },
    {
      label: { ko: 'Micro-TCB 자가 감사', en: 'Micro-TCB Self-Audit' },
      value: '885 fns',
      detail: { ko: 'unsafe 0건 · SMT 0건 통과', en: '0 unsafe · 0 SMT violations' },
      ok: true
    },
    {
      label: { ko: 'n-body (5M steps)', en: 'n-body (5M steps)' },
      value: '211.9 ms',
      detail: { ko: 'Pure-VEX+FMA3 · 출력 6.5 KB', en: 'Pure-VEX+FMA3 · 6.5 KB binary' }
    },
    {
      label: { ko: '표준 모듈 / 빌드 타깃', en: 'Stdlib / Build Targets' },
      value: '55 / 8',
      detail: { ko: 'std/*.sn · Native / WASM / .snb VM', en: 'std/*.sn · Native / WASM / .snb VM' }
    }
  ];

  const VERIFY_BADGES: readonly { label: LocalizedText; status: string }[] = [
    { label: { ko: '3-Stage 고정점', en: '3-Stage Fixed Point' }, status: 'PASS' },
    { label: { ko: '5-모드 차등 퍼저', en: '5-Mode Diff Fuzzer' }, status: '500/500' },
    { label: { ko: '프로덕션 VM · 샌드박스', en: 'Prod VM · Sandbox' }, status: 'PASS' },
    { label: { ko: '멀티 OS CI · ARM64', en: 'Multi-OS CI · ARM64' }, status: 'GREEN' }
  ];

  let installTab = $state<InstallTab>('win');
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | null = null;

  async function copyInstallCmd(): Promise<void> {
    const text = INSTALL_SNIPPETS[installTab].cmd;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      copied = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, 1500);
    } catch {
      copied = false;
    }
  }
</script>

<main id="main-content" class="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-12">
  <div class="mx-auto max-w-[920px] space-y-12">
    <!-- Chunk 1: Spacious Hero + Full-Width 1-Line Install Strip -->
    <section class="space-y-6 border-b border-white/10 pb-10">
      <div class="space-y-3">
        <div class="flex items-center gap-3">
          <img
            src="/icon.png"
            alt="Synapse Lang"
            width="40"
            height="40"
            class="h-10 w-10 shrink-0 rounded-lg border border-white/12 bg-black/50 object-contain p-1"
          />
          <div>
            <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
              {SITE_CONFIG.compilerBinary} · {t(UI_LABELS.brandSubtitle, wikiStore.locale)}
            </div>
            <h1 class="m-0 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-[2.15rem] sm:leading-tight">
              Synapse Lang Wiki
            </h1>
          </div>
        </div>

        <p class="m-0 max-w-[60ch] text-[0.98rem] leading-[1.7] text-[var(--ink-secondary)]">
          {t(UI_LABELS.homeTagline, wikiStore.locale)}
        </p>
      </div>

      <!-- Primary Actions -->
      <div class="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          class="dsp-btn inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[#e55100]"
          onclick={() => wikiStore.navigate('installation')}
        >
          <span>{t(UI_LABELS.homeStartBtn, wikiStore.locale)}</span>
          <span aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          class="dsp-btn inline-flex h-10 items-center rounded-md border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-[var(--ink)] hover:border-white/25 hover:bg-white/[0.08]"
          onclick={() => wikiStore.navigate('overview')}
        >
          {t(UI_LABELS.homeOverviewBtn, wikiStore.locale)}
        </button>

        <button
          type="button"
          class="dsp-btn inline-flex h-10 items-center gap-2.5 rounded-md border border-white/12 bg-[var(--bg-code)] px-3.5 text-sm text-[var(--muted)] hover:border-white/25 hover:text-[var(--ink)]"
          onclick={() => {
            wikiStore.searchOpen = true;
          }}
        >
          <span>{t(UI_LABELS.searchButton, wikiStore.locale)}…</span>
          <kbd class="tabular rounded border border-white/12 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">
            Ctrl K
          </kbd>
        </button>
      </div>

      <!-- Full-Width Uncramped 1-Line Install Command Bar -->
      <div class="overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)]">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5">
          <span class="gestalt-sublabel">{t(UI_LABELS.homeInstallLabel, wikiStore.locale)}</span>
          <div class="inline-flex flex-wrap gap-1">
            {#each (['win', 'linux', 'bun', 'scoop'] as const) as tab (tab)}
              <button
                type="button"
                class={[
                  'dsp-btn rounded-md px-2.5 py-1 font-mono text-xs',
                  installTab === tab
                    ? 'bg-white/14 font-semibold text-white'
                    : 'text-[var(--muted)] hover:bg-white/[0.05] hover:text-[var(--ink)]'
                ]}
                onclick={() => {
                  installTab = tab;
                  copied = false;
                }}
              >
                {INSTALL_SNIPPETS[tab].label}
              </button>
            {/each}
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 bg-[var(--bg-code)] px-4 py-3.5">
          <code class="overflow-x-auto whitespace-nowrap text-[0.86rem] text-[var(--ink)]">
            {INSTALL_SNIPPETS[installTab].cmd}
          </code>
          <button
            type="button"
            class={[
              'dsp-btn shrink-0 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs hover:border-white/25 hover:bg-white/[0.08]',
              copied ? 'border-[var(--ok)]/50 text-[var(--ok)]' : 'text-[var(--ink-secondary)]'
            ]}
            onclick={copyInstallCmd}
          >
            {copied
              ? `✓ ${t(UI_LABELS.copied, wikiStore.locale)}`
              : t(UI_LABELS.copy, wikiStore.locale)}
          </button>
        </div>
      </div>
    </section>

    <!-- Chunk 2: High-Contrast 4-Column Verified KPI Strip -->
    <section aria-label="Verified compiler metrics">
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/12 bg-white/10 md:grid-cols-4">
        {#each KPI_STRIP as item, idx (idx)}
          <div class="flex flex-col justify-between bg-[var(--bg-panel)] px-4 py-4">
            <div class="text-xs font-medium text-[var(--muted)]">{t(item.label, wikiStore.locale)}</div>
            <div
              class={[
                'tabular mt-2 font-mono text-2xl font-semibold tracking-tight',
                item.ok ? 'text-[var(--ok)]' : 'text-[var(--ink)]'
              ]}
            >
              {item.value}
            </div>
            <div class="tabular mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
              {t(item.detail, wikiStore.locale)}
            </div>
          </div>
        {/each}
      </div>
    </section>

    <!-- Chunk 3: Roomy 2-Column Documentation Guide (Eliminates cramped 3-col wall) -->
    <section aria-labelledby="home-doc-index" class="space-y-4">
      <div class="flex items-baseline justify-between">
        <h2 id="home-doc-index" class="m-0 text-sm font-semibold tracking-tight text-[var(--ink)]">
          {t(UI_LABELS.homeIndexTitle, wikiStore.locale)}
        </h2>
        <span class="tabular font-mono text-xs text-[var(--muted)]">
          6 {wikiStore.locale === 'ko' ? '분류' : 'categories'} · 11 {wikiStore.locale === 'ko' ? '문서' : 'articles'}
        </span>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        {#each WIKI_CATEGORIES as category (category.id)}
          <div class="flex flex-col rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
            <div class="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
              <span class="text-[0.82rem] font-semibold text-[var(--ink)]">
                {t(category.title, wikiStore.locale)}
              </span>
              <span class="tabular font-mono text-xs text-[var(--muted)]">
                0{category.order}
              </span>
            </div>

            <ul class="m-0 flex-1 list-none divide-y divide-white/[0.06] p-0">
              {#each getArticlesByCategory(category.id) as article (article.slug)}
                <li>
                  <a
                    href={`/${article.slug}`}
                    class="dsp-btn group flex items-center justify-between gap-3 py-2.5 no-underline"
                    onclick={(e) => {
                      e.preventDefault();
                      wikiStore.navigate(article.slug);
                    }}
                  >
                    <span class="text-[0.92rem] font-medium leading-snug text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)]">
                      {t(article.title, wikiStore.locale)}
                    </span>
                    <span class="shrink-0 font-mono text-sm text-white/35 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
    </section>

    <!-- Chunk 4: Compact Single-Row Verification Status Strip -->
    <section aria-labelledby="home-verify-strip" class="space-y-3">
      <h2 id="home-verify-strip" class="m-0 text-sm font-semibold tracking-tight text-[var(--ink)]">
        {t(UI_LABELS.homeVerifyTitle, wikiStore.locale)}
      </h2>
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-4">
        {#each VERIFY_BADGES as badge, bIdx (bIdx)}
          <div class="flex items-center justify-between gap-2 bg-[var(--bg-panel)] px-4 py-3">
            <span class="text-xs text-[var(--ink-secondary)]">{t(badge.label, wikiStore.locale)}</span>
            <span class="tabular shrink-0 font-mono text-xs font-semibold text-[var(--ok)]">
              {badge.status}
            </span>
          </div>
        {/each}
      </div>
    </section>

    <footer class="border-t border-white/[0.08] pt-5 pb-6 text-xs leading-relaxed text-[var(--muted)]">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="m-0">{t(UI_LABELS.footerNotice, wikiStore.locale)}</p>
        <div class="flex items-center gap-4 font-mono text-xs">
          <a
            href={SITE_CONFIG.links.npm}
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--ink-secondary)] no-underline hover:text-white"
          >
            npm ↗
          </a>
          <a
            href={SITE_CONFIG.links.releases}
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--ink-secondary)] no-underline hover:text-white"
          >
            Releases ↗
          </a>
          <a
            href={SITE_CONFIG.links.synapseKit}
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--ink-secondary)] no-underline hover:text-white"
          >
            Synapse Kit ↗
          </a>
        </div>
      </div>
    </footer>
  </div>
</main>
