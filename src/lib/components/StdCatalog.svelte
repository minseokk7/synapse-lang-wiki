<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { STD_MODULES } from '../data/stdlib';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText, StdCategoryId } from '../types/wiki';

  const CATEGORIES: readonly { id: StdCategoryId; label: LocalizedText }[] = [
    {
      id: 'all',
      label: { ko: `전체 (${STD_MODULES.length})`, en: `All (${STD_MODULES.length})` }
    },
    { id: 'core', label: { ko: '코어 · 자료구조', en: 'Core & Data' } },
    { id: 'memory', label: { ko: '메모리 · Island', en: 'Memory & Island' } },
    { id: 'os_async', label: { ko: 'OS · 비동기 · 넷', en: 'OS & Async' } },
    { id: 'snn_dsp', label: { ko: 'SNN · DSP', en: 'SNN & DSP' } },
    { id: 'ui_engine', label: { ko: 'Zero-WebView UI (12)', en: 'Zero-WebView UI (12)' } },
    { id: 'security_ffi', label: { ko: '보안 · FFI', en: 'Security & FFI' } }
  ];

  let selectedCategory = $state<StdCategoryId>('all');
  let filterText = $state('');

  let filteredModules = $derived.by(() => {
    const q = filterText.trim().toLowerCase();
    return STD_MODULES.filter((mod) => {
      if (selectedCategory !== 'all' && mod.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.file.toLowerCase().includes(q) ||
        mod.summary.ko.toLowerCase().includes(q) ||
        mod.summary.en.toLowerCase().includes(q) ||
        mod.apis.some((api) => api.toLowerCase().includes(q))
      );
    });
  });
</script>

<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <!-- Unified Filter Strip -->
  <div class="space-y-2.5 border-b border-white/10 bg-white/[0.02] p-3.5">
    <div class="flex flex-wrap gap-1">
      {#each CATEGORIES as cat (cat.id)}
        <button
          type="button"
          class={[
            'dsp-btn rounded-md border px-2.5 py-1 text-xs font-medium',
            selectedCategory === cat.id
              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
              : 'border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.07] hover:text-white/90'
          ]}
          onclick={() => {
            selectedCategory = cat.id;
          }}
        >
          {t(cat.label, wikiStore.locale)}
        </button>
      {/each}
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2">
      <input
        bind:value={filterText}
        type="search"
        placeholder={t(UI_LABELS.stdFilterPlaceholder, wikiStore.locale)}
        aria-label={t(UI_LABELS.stdFilterPlaceholder, wikiStore.locale)}
        class="h-8 w-full flex-1 rounded-md border border-white/10 bg-[var(--bg-code)] px-3 text-xs text-white/90 placeholder-white/40 outline-none focus:border-[var(--accent)] sm:max-w-sm"
      />
      <span class="tabular font-mono text-[11px] text-white/50">
        {t(UI_LABELS.totalModules, wikiStore.locale)}: <strong class="text-white/90">{filteredModules.length}</strong> / {STD_MODULES.length}
      </span>
    </div>

    <div class="rounded border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] leading-relaxed text-white/65">
      {wikiStore.locale === 'ko'
        ? '로컬 snc CLI 및 GitHub Codespaces에서는 `use std.<모듈>;`이 자동 해석되며, 외부 패키지(예: `dsp_ui`)는 `synapse.toml`의 `[dependencies]`에 경로를 등록해 사용합니다. 브라우저 WASM Playground는 단일 파일 코어 내장 기능만 실행합니다.'
        : 'Local `snc` CLI and GitHub Codespaces automatically resolve `use std.<module>;`, while external packages (such as `dsp_ui`) are mapped under `[dependencies]` in `synapse.toml`. The browser WASM playground runs single-file core builtins only.'}
    </div>
  </div>

  <!-- High-Density 1px-Divided Matrix (Closure & Similarity) -->
  <div class="grid gap-px bg-white/[0.08] md:grid-cols-2">
    {#each filteredModules as mod (mod.name)}
      <article class="flex flex-col justify-between bg-[var(--bg-panel)] p-3.5 transition-colors duration-150 hover:bg-[#19191d]">
        <div>
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="m-0 font-mono text-[13px] font-semibold text-white/95">
              {mod.name}
            </h3>
            <span class="shrink-0 font-mono text-[10px] uppercase tracking-wider text-white/45">
              {mod.targets}
            </span>
          </div>
          <p class="mt-1 mb-0 text-xs leading-relaxed text-white/65">
            {t(mod.summary, wikiStore.locale)}
          </p>
        </div>

        <div class="mt-2.5 truncate font-mono text-[11px] text-white/45">
          {mod.apis.join(' · ')}
        </div>
      </article>
    {/each}
  </div>
</div>
