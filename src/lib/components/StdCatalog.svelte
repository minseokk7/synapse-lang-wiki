<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { STD_MODULES } from '../data/stdlib';
  import { STD_MODULE_API_DETAILS, type StdModuleApiDetail } from '../data/stdlibSignatures';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText, StdCategoryId, StdModuleItem } from '../types/wiki';

  const EXTERNAL_PACKAGES: readonly StdModuleItem[] = [
    {
      name: 'dsp_ui',
      file: 'packages/synapse-dsp-ui/src/lib.sn',
      category: 'ui_engine',
      targets: 'Local CLI / Codespaces',
      summary: {
        ko: '독립 오디오 DSP 커스텀 태그 패키지(`<dsp-knob>`, `<dsp-fader>`, `<dsp-meter>`, `<dsp-scope>`, `<dsp-eq>`). `synapse.toml` `[dependencies]`에 등록해 `use dsp_ui;`로 사용합니다.',
        en: 'External audio DSP custom tag package (`<dsp-knob>`, `<dsp-fader>`, `<dsp-meter>`, `<dsp-scope>`, `<dsp-eq>`). Map in `synapse.toml` `[dependencies]` and import via `use dsp_ui;`.'
      },
      apis: ['dsp_ui_register_all', 'dsp_ui_bind_ring', 'dsp_meter_pack', 'dsp_theme_apply']
    }
  ] as const;

  const ALL_CATALOG_MODULES: readonly StdModuleItem[] = [...STD_MODULES, ...EXTERNAL_PACKAGES];

  const CATEGORIES: readonly { id: StdCategoryId; label: LocalizedText }[] = [
    {
      id: 'all',
      label: { ko: `전체 (${ALL_CATALOG_MODULES.length})`, en: `All (${ALL_CATALOG_MODULES.length})` }
    },
    { id: 'core', label: { ko: '코어 · 자료구조', en: 'Core & Data' } },
    { id: 'memory', label: { ko: '메모리 · Island', en: 'Memory & Island' } },
    { id: 'os_async', label: { ko: 'OS · 비동기 · 넷', en: 'OS & Async' } },
    { id: 'snn_dsp', label: { ko: 'SNN · DSP', en: 'SNN & DSP' } },
    { id: 'ui_engine', label: { ko: 'Zero-WebView UI (13)', en: 'Zero-WebView UI (13)' } },
    { id: 'security_ffi', label: { ko: '보안 · FFI', en: 'Security & FFI' } }
  ];

  const EMPTY_DETAIL: StdModuleApiDetail = { effects: [], signatures: [] };

  let selectedCategory = $state<StdCategoryId>('all');
  let filterText = $state('');
  let expandedModules = $state<Record<string, boolean>>({});
  let copiedModule = $state<string>('');

  function getDetail(modName: string): StdModuleApiDetail {
    return STD_MODULE_API_DETAILS[modName] ?? EMPTY_DETAIL;
  }

  let totalPublicFns = $derived.by(() =>
    ALL_CATALOG_MODULES.reduce((acc, m) => acc + getDetail(m.name).signatures.length, 0)
  );

  let filteredModules = $derived.by(() => {
    const q = filterText.trim().toLowerCase();
    return ALL_CATALOG_MODULES.filter((mod) => {
      if (selectedCategory !== 'all' && mod.category !== selectedCategory) return false;
      if (!q) return true;
      const detail = getDetail(mod.name);
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.file.toLowerCase().includes(q) ||
        mod.summary.ko.toLowerCase().includes(q) ||
        mod.summary.en.toLowerCase().includes(q) ||
        mod.apis.some((api) => api.toLowerCase().includes(q)) ||
        detail.effects.some((ef) => ef.toLowerCase().includes(q)) ||
        detail.signatures.some((sig) => sig.toLowerCase().includes(q))
      );
    });
  });

  function isExpanded(modName: string): boolean {
    if (filterText.trim().length >= 3) {
      const q = filterText.trim().toLowerCase();
      const detail = getDetail(modName);
      if (detail.signatures.some((sig) => sig.toLowerCase().includes(q))) {
        return true;
      }
    }
    return Boolean(expandedModules[modName]);
  }

  interface CatalogCardRow {
    readonly mod: StdModuleItem;
    readonly detail: StdModuleApiDetail;
    readonly open: boolean;
  }

  let normalizedQuery = $derived(filterText.trim().toLowerCase());

  let visibleCards = $derived.by<CatalogCardRow[]>(() =>
    filteredModules.map((mod) => ({
      mod,
      detail: getDetail(mod.name),
      open: isExpanded(mod.name)
    }))
  );

  function toggleModule(modName: string): void {
    expandedModules = {
      ...expandedModules,
      [modName]: !expandedModules[modName]
    };
  }

  function setAllExpanded(open: boolean): void {
    const next: Record<string, boolean> = {};
    for (const mod of filteredModules) {
      next[mod.name] = open;
    }
    expandedModules = next;
  }

  async function copyUseStmt(modName: string): Promise<void> {
    const stmt = `use ${modName};`;
    try {
      await navigator.clipboard.writeText(stmt);
      copiedModule = modName;
      setTimeout(() => {
        if (copiedModule === modName) copiedModule = '';
      }, 1600);
    } catch {
      copiedModule = '';
    }
  }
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
        placeholder={wikiStore.locale === 'ko'
          ? '모듈명, 함수 시그니처(예: ui_dom_mount_str), effects(예: ffi) 검색…'
          : 'Filter by module, function signature (e.g. ui_dom_mount_str), or effect (e.g. ffi)…'}
        aria-label={t(UI_LABELS.stdFilterPlaceholder, wikiStore.locale)}
        class="h-8 w-full flex-1 rounded-md border border-white/10 bg-[var(--bg-code)] px-3 text-xs text-white/90 placeholder-white/40 outline-none focus:border-[var(--accent)] sm:max-w-md"
      />
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="dsp-btn rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/70 hover:border-white/25 hover:text-white"
          onclick={() => setAllExpanded(true)}
        >
          {wikiStore.locale === 'ko' ? '전체 시그니처 펼치기' : 'Expand All'}
        </button>
        <button
          type="button"
          class="dsp-btn rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/70 hover:border-white/25 hover:text-white"
          onclick={() => setAllExpanded(false)}
        >
          {wikiStore.locale === 'ko' ? '모두 접기' : 'Collapse All'}
        </button>
        <span class="tabular font-mono text-[11px] text-white/50">
          {t(UI_LABELS.totalModules, wikiStore.locale)}: <strong class="text-white/90">{filteredModules.length}</strong> / {ALL_CATALOG_MODULES.length}
          · <strong class="text-[var(--accent-text)]">{totalPublicFns}</strong> fns
        </span>
      </div>
    </div>

    <div class="rounded border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] leading-relaxed text-white/65">
      {wikiStore.locale === 'ko'
        ? '각 모듈 카드를 클릭하면 실제 .sn 소스에서 추출한 전체 pub fn 시그니처와 필수 effects { ... }를 확인할 수 있습니다. 로컬 snc CLI/Codespaces에서 use std.<모듈>;이 자동 해석되며, 외부 패키지(dsp_ui)는 synapse.toml [dependencies]에 등록합니다.'
        : 'Click any module card to inspect every ground-truth pub fn signature and required effects { ... } extracted directly from the .sn sources. Local snc CLI/Codespaces resolves use std.<module>; automatically; external packages (dsp_ui) are mapped in synapse.toml [dependencies].'}
    </div>
  </div>

  <!-- High-Density Expandable API Matrix -->
  <div class="grid gap-px bg-white/[0.08] md:grid-cols-2">
    {#each visibleCards as row (row.mod.name)}
      <article class="flex flex-col justify-between bg-[var(--bg-panel)] p-3.5 transition-colors duration-150 hover:bg-[#19191d]">
        <div>
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div class="flex items-center gap-2">
              <h3 class="m-0 font-mono text-[13px] font-semibold text-white/95">
                {row.mod.name}
              </h3>
              {#if row.mod.name === 'dsp_ui'}
                <span class="rounded border border-amber-400/35 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-300">
                  EXTERNAL PKG
                </span>
              {/if}
            </div>
            <span class="shrink-0 font-mono text-[10px] uppercase tracking-wider text-white/45">
              {row.mod.targets}
            </span>
          </div>

          <p class="mt-1 mb-0 text-xs leading-relaxed text-white/65">
            {t(row.mod.summary, wikiStore.locale)}
          </p>

          <!-- Required Effects & Function Count Strip -->
          <div class="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
            <span class="rounded border border-white/12 bg-white/[0.04] px-1.5 py-0.5 text-white/75">
              {row.detail.signatures.length} pub fns
            </span>
            {#if row.detail.effects.length > 0}
              <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[var(--accent-text)]">
                effects &#123; {row.detail.effects.join(', ')} &#125;
              </span>
            {/if}
            <span class="text-white/35">{row.mod.file}</span>
          </div>
        </div>

        <div class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <button
            type="button"
            class="dsp-btn rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/80 hover:border-white/25 hover:text-white"
            aria-expanded={row.open}
            onclick={() => toggleModule(row.mod.name)}
          >
            {row.open
              ? wikiStore.locale === 'ko'
                ? '▲ 시그니처 접기'
                : '▲ Hide Signatures'
              : wikiStore.locale === 'ko'
                ? `▼ 전체 API 시그니처 보기 (${row.detail.signatures.length})`
                : `▼ View All Signatures (${row.detail.signatures.length})`}
          </button>

          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-transparent px-2 py-1 font-mono text-[10px] text-white/55 hover:border-white/20 hover:text-white/90"
            onclick={() => void copyUseStmt(row.mod.name)}
          >
            {copiedModule === row.mod.name
              ? wikiStore.locale === 'ko'
                ? '✓ 복사됨'
                : '✓ Copied'
              : `use ${row.mod.name};`}
          </button>
        </div>

        {#if row.open}
          <div class="mt-2.5 max-h-72 overflow-y-auto rounded-md border border-white/10 bg-[var(--bg-code)] p-2.5 font-mono text-[11px] leading-relaxed">
            {#if row.detail.signatures.length === 0}
              <div class="text-white/45">
                {wikiStore.locale === 'ko' ? '공개 함수 시그니처 없음' : 'No public function signatures'}
              </div>
            {:else}
              <ul class="m-0 list-none space-y-1 p-0">
                {#each row.detail.signatures as sig, idx (`${row.mod.name}-${idx}`)}
                  <li
                    class={[
                      'break-all rounded px-1.5 py-0.5',
                      normalizedQuery.length >= 2 && sig.toLowerCase().includes(normalizedQuery)
                        ? 'bg-[var(--accent-tint)] text-white'
                        : 'text-white/82'
                    ]}
                  >
                    {sig}
                  </li>
                {/each}
              </ul>
            {/if}
          </div>
        {/if}
      </article>
    {/each}
  </div>
</div>
