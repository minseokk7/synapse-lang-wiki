<script lang="ts">
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
</script>

<header
  class="sticky top-0 z-30 h-[52px] border-b border-white/10 bg-[#0e0e10]/85 backdrop-blur-md"
  aria-label={t(UI_LABELS.brandSubtitle, wikiStore.locale)}
>
  <div class="mx-auto flex h-full max-w-[1380px] items-center justify-between gap-4 px-4 lg:px-5">
    <!-- Left Identity Cluster (Proximity: tight 8px gap) -->
    <div class="flex min-w-0 items-center gap-2">
      <button
        type="button"
        id="drawer-open-btn"
        class="dsp-btn inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white/85 hover:bg-white/[0.08] lg:hidden"
        aria-label={t(UI_LABELS.openMenu, wikiStore.locale)}
        aria-controls="wiki-mobile-drawer"
        aria-expanded={wikiStore.drawerOpen}
        onclick={() => {
          wikiStore.drawerOpen = true;
        }}
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <a
        href="/"
        class="flex min-w-0 items-center gap-2 rounded-md py-1 text-left no-underline transition-opacity duration-150 hover:opacity-85"
        onclick={(e) => {
          e.preventDefault();
          wikiStore.navigateHome();
        }}
      >
        <img
          src="/icon.png"
          alt="Synapse Lang"
          width="24"
          height="24"
          class="h-6 w-6 shrink-0 rounded-[5px] border border-white/12 bg-black/50 object-contain p-0.5"
        />
        <span class="truncate text-sm font-semibold tracking-tight text-white/92">
          {SITE_CONFIG.name}
        </span>
        <span class="hidden text-white/25 sm:inline" aria-hidden="true">/</span>
        <span class="hidden font-mono text-xs text-white/55 sm:inline">
          Wiki
        </span>
      </a>
    </div>

    <!-- Right Control Cluster (Proximity: 6px tight action group) -->
    <div class="flex items-center gap-1.5">
      <button
        type="button"
        class="dsp-btn flex h-8 items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 text-xs text-white/60 hover:border-white/20 hover:bg-white/[0.07] hover:text-white/90 sm:w-52 md:w-64"
        aria-label={t(UI_LABELS.searchButton, wikiStore.locale)}
        onclick={() => {
          wikiStore.searchOpen = true;
        }}
      >
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0 text-white/50" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="m20 20-3.5-3.5" />
        </svg>
        <span class="hidden flex-1 truncate text-left sm:inline">
          {t(UI_LABELS.searchButton, wikiStore.locale)}…
        </span>
        <kbd class="tabular hidden rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white/50 sm:inline-block">
          Ctrl K
        </kbd>
      </button>

      <div
        class="inline-flex h-8 items-center rounded-md border border-white/10 bg-white/[0.03] p-0.5"
        role="group"
        aria-label={t(UI_LABELS.languageToggleLabel, wikiStore.locale)}
      >
        <button
          type="button"
          class={[
            'dsp-btn h-full rounded-[4px] px-2 font-mono text-[11px] font-semibold',
            wikiStore.locale === 'ko'
              ? 'bg-[var(--accent)] text-white'
              : 'text-white/50 hover:text-white/85'
          ]}
          aria-pressed={wikiStore.locale === 'ko'}
          onclick={() => wikiStore.setLocale('ko')}
        >
          KO
        </button>
        <button
          type="button"
          class={[
            'dsp-btn h-full rounded-[4px] px-2 font-mono text-[11px] font-semibold',
            wikiStore.locale === 'en'
              ? 'bg-[var(--accent)] text-white'
              : 'text-white/50 hover:text-white/85'
          ]}
          aria-pressed={wikiStore.locale === 'en'}
          onclick={() => wikiStore.setLocale('en')}
        >
          EN
        </button>
      </div>

      <a
        href={SITE_CONFIG.links.github}
        target="_blank"
        rel="noopener noreferrer"
        class="dsp-btn hidden h-8 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 text-xs font-medium text-white/75 no-underline hover:border-white/20 hover:bg-white/[0.07] hover:text-white md:inline-flex"
      >
        <span>GitHub</span>
        <span class="text-[10px] text-white/40" aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</header>
