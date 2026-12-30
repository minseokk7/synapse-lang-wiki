<script lang="ts">
  import { onMount } from 'svelte';
  import { UI_LABELS, t } from '../config/site';
  import { STD_MODULES } from '../data/stdlib';
  import {
    STD_MODULE_API_DETAILS,
    type StdFunctionApiDoc,
    type StdModuleApiDetail
  } from '../data/stdlibSignatures';
  import { wikiStore } from '../stores/wiki.svelte';
  import { renderInlineProse } from '../utils/snHighlight';
  import type { LocalizedText, StdCategoryId, StdModuleItem } from '../types/wiki';

  const EXTERNAL_PACKAGES: readonly StdModuleItem[] = [
    {
      name: 'dsp_ui',
      file: 'packages/synapse-dsp-ui/src/lib.sn',
      category: 'ui_engine',
      targets: 'Local CLI / Codespaces',
      summary: {
        ko: '독립 오디오 DSP 커스텀 태그 패키지(`<dsp-knob>`, `<dsp-fader>`, `<dsp-meter>`, `<dsp-scope>`, `<dsp-eq>`). `synapse.toml` `[dependencies]`에 `dsp_ui = "packages/synapse-dsp-ui/src"`를 등록해 `use dsp_ui;`로 사용합니다.',
        en: 'External audio DSP custom tag package (`<dsp-knob>`, `<dsp-fader>`, `<dsp-meter>`, `<dsp-scope>`, `<dsp-eq>`). Register `dsp_ui = "packages/synapse-dsp-ui/src"` in `synapse.toml` `[dependencies]` and import via `use dsp_ui;`.'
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

  const EMPTY_DETAIL: StdModuleApiDetail = {
    headerNotes: [],
    effects: [],
    functions: []
  };

  let selectedCategory = $state<StdCategoryId>('all');
  let filterText = $state('');
  let expandedModules = $state<Record<string, boolean>>({});
  let copiedKey = $state<string>('');

  function getDetail(modName: string): StdModuleApiDetail {
    return STD_MODULE_API_DETAILS[modName] ?? EMPTY_DETAIL;
  }

  let totalPublicFns = $derived.by(() =>
    ALL_CATALOG_MODULES.reduce((acc, m) => acc + getDetail(m.name).functions.length, 0)
  );

  let normalizedQuery = $derived(filterText.trim().toLowerCase());

  let filteredModules = $derived.by(() => {
    const q = normalizedQuery;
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
        detail.headerNotes.some((n) => n.toLowerCase().includes(q)) ||
        detail.functions.some(
          (fn) =>
            fn.name.toLowerCase().includes(q) ||
            fn.signature.toLowerCase().includes(q) ||
            fn.doc.toLowerCase().includes(q)
        )
      );
    });
  });

  function isExpanded(modName: string): boolean {
    if (normalizedQuery.length >= 2) {
      const detail = getDetail(modName);
      if (
        detail.functions.some(
          (fn) =>
            fn.name.toLowerCase().includes(normalizedQuery) ||
            fn.signature.toLowerCase().includes(normalizedQuery) ||
            fn.doc.toLowerCase().includes(normalizedQuery)
        )
      ) {
        return true;
      }
    }
    return Boolean(expandedModules[modName]);
  }

  interface CatalogCardRow {
    readonly mod: StdModuleItem;
    readonly detail: StdModuleApiDetail;
    readonly open: boolean;
    readonly visibleFunctions: readonly StdFunctionApiDoc[];
  }

  let visibleCards = $derived.by<CatalogCardRow[]>(() =>
    filteredModules.map((mod) => {
      const detail = getDetail(mod.name);
      const open = isExpanded(mod.name);
      const q = normalizedQuery;
      const visibleFunctions =
        q.length >= 2 &&
        !mod.name.toLowerCase().includes(q) &&
        detail.functions.some(
          (fn) =>
            fn.name.toLowerCase().includes(q) ||
            fn.signature.toLowerCase().includes(q) ||
            fn.doc.toLowerCase().includes(q)
        )
          ? detail.functions.filter(
              (fn) =>
                fn.name.toLowerCase().includes(q) ||
                fn.signature.toLowerCase().includes(q) ||
                fn.doc.toLowerCase().includes(q)
            )
          : detail.functions;

      return { mod, detail, open, visibleFunctions };
    })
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

  async function copyText(key: string, value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      copiedKey = key;
      setTimeout(() => {
        if (copiedKey === key) copiedKey = '';
      }, 1500);
    } catch {
      copiedKey = '';
    }
  }

  function copyModuleAnchor(modName: string): void {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}#${encodeURIComponent(modName)}`;
    void copyText(`link:${modName}`, url);
  }

  onMount(() => {
    if (typeof window === 'undefined') return;
    let rawHash = '';
    try {
      rawHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    } catch {
      return;
    }
    if (!rawHash) return;
    const matched = ALL_CATALOG_MODULES.find((m) => m.name === rawHash);
    if (matched) {
      expandedModules = { ...expandedModules, [matched.name]: true };
      requestAnimationFrame(() => {
        const el = document.getElementById(`std-mod-${matched.name}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  });
</script>

<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <!-- Unified Filter Strip -->
  <div class="space-y-2.5 border-b border-white/10 bg-white/[0.02] p-3.5">
    <div class="flex flex-wrap gap-1">
      {#each CATEGORIES as cat (cat.id)}
        <button
          type="button"
          aria-pressed={selectedCategory === cat.id}
          class={[
            'dsp-btn rounded-md border px-2.5 py-1 text-xs font-medium',
            selectedCategory === cat.id
              ? 'border-[var(--accent-btn)] bg-[var(--accent-btn)] text-white'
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
          ? '모듈명, 함수명(예: vec_try_get), 설명, 레이아웃, effects(예: ffi) 검색…'
          : 'Filter by module, function (e.g. vec_try_get), description, or effect (e.g. ffi)…'}
        aria-label={t(UI_LABELS.stdFilterPlaceholder, wikiStore.locale)}
        class="h-8 w-full flex-1 rounded-md border border-[var(--border-fg)] bg-[var(--bg)] px-3 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] sm:max-w-md"
      />
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="dsp-btn rounded border border-white/12 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80 hover:border-white/25 hover:text-white"
          onclick={() => setAllExpanded(true)}
        >
          {wikiStore.locale === 'ko' ? '전체 API 펼치기' : 'Expand All'}
        </button>
        <button
          type="button"
          class="dsp-btn rounded border border-white/12 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80 hover:border-white/25 hover:text-white"
          onclick={() => setAllExpanded(false)}
        >
          {wikiStore.locale === 'ko' ? '모두 접기' : 'Collapse All'}
        </button>
        <span class="tabular text-xs text-[var(--muted)]">
          {t(UI_LABELS.totalModules, wikiStore.locale)}: <strong class="text-white">{filteredModules.length}</strong> / {ALL_CATALOG_MODULES.length}
          · <strong class="font-mono text-[var(--accent-text)]">{totalPublicFns}</strong> fns
        </span>
      </div>
    </div>

    <div class="rounded border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-xs leading-[1.68] text-[var(--ink-secondary)]">
      {wikiStore.locale === 'ko'
        ? '각 모듈 카드를 펼치면 실제 .sn 소스에서 추출한 메모리 레이아웃 노트, 전체 pub fn 시그니처, 함수별 설명·반환 규약, 필수 effects { ... }를 확인할 수 있습니다. 카드 우측 # 버튼으로 모듈 딥링크를 복사할 수 있습니다.'
        : 'Expand any module card to view ground-truth memory layout notes, every pub fn signature, function behavior/return contracts, and required effects { ... } extracted directly from the .sn sources. Use # to copy a direct module anchor link.'}
    </div>
  </div>

  <!-- High-Density Expandable API Matrix -->
  <div class="grid items-start gap-px bg-white/[0.08] md:grid-cols-2">
    {#each visibleCards as row (row.mod.name)}
      <article
        id={`std-mod-${row.mod.name}`}
        class="flex flex-col justify-between border-b border-[var(--border-aux)] bg-[var(--bg-panel)] p-3.5 transition-colors duration-150 hover:bg-[var(--bg-panel-hover)]"
      >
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
              <button
                type="button"
                title={wikiStore.locale === 'ko' ? '모듈 딥링크 복사' : 'Copy module link'}
                class="rounded px-1 font-mono text-[10px] text-white/55 hover:bg-white/[0.06] hover:text-white/90"
                onclick={() => copyModuleAnchor(row.mod.name)}
              >
                {copiedKey === `link:${row.mod.name}` ? '✓' : '#'}
              </button>
            </div>
            <span class="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
              {row.mod.targets}
            </span>
          </div>

          <p class="mt-1.5 mb-0 text-[0.84rem] leading-[1.66] text-[var(--ink-secondary)]">
            {@html renderInlineProse(t(row.mod.summary, wikiStore.locale))}
          </p>

          <!-- Required Effects & Function Count Strip -->
          <div class="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
            <span class="rounded border border-white/12 bg-white/[0.04] px-1.5 py-0.5 text-white/80">
              {row.detail.functions.length} pub fns
            </span>
            {#if row.detail.effects.length > 0}
              <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[var(--accent-text)]">
                effects &#123; {row.detail.effects.join(', ')} &#125;
              </span>
            {/if}
            <span class="text-[var(--muted)]">{row.mod.file}</span>
          </div>
        </div>

        <div class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <button
            type="button"
            class="dsp-btn rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/85 hover:border-white/25 hover:text-white"
            aria-expanded={row.open}
            onclick={() => toggleModule(row.mod.name)}
          >
            {row.open
              ? wikiStore.locale === 'ko'
                ? '▲ API 문서 접기'
                : '▲ Hide API Docs'
              : wikiStore.locale === 'ko'
                ? `▼ 전체 API·설명 보기 (${row.detail.functions.length})`
                : `▼ View All APIs & Docs (${row.detail.functions.length})`}
          </button>

          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-transparent px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] hover:border-white/20 hover:text-white"
            onclick={() => void copyText(`use:${row.mod.name}`, `use ${row.mod.name};`)}
          >
            {copiedKey === `use:${row.mod.name}`
              ? wikiStore.locale === 'ko'
                ? '✓ 복사됨'
                : '✓ Copied'
              : `use ${row.mod.name};`}
          </button>
        </div>

        {#if row.open}
          <div class="mt-2.5 space-y-2">
            {#if row.detail.headerNotes.length > 0}
              <div class="rounded-md border border-white/10 bg-white/[0.025] px-3 py-2.5 text-xs leading-[1.68] text-[var(--ink-secondary)]">
                {#each row.detail.headerNotes as note, ni (`${row.mod.name}-note-${ni}`)}
                  <div class={ni > 0 ? 'mt-0.5 text-[var(--muted)]' : 'font-medium text-white'}>
                    {note}
                  </div>
                {/each}
              </div>
            {/if}

            <div class="espresso-screen max-h-96 overflow-y-auto rounded-md border border-white/10 bg-[var(--bg-code)] p-3">
              {#if row.visibleFunctions.length === 0}
                <div class="text-xs text-[var(--muted)]">
                  {wikiStore.locale === 'ko' ? '공개 함수 시그니처 없음' : 'No public function signatures'}
                </div>
              {:else}
                <ul class="m-0 list-none space-y-2 p-0">
                  {#each row.visibleFunctions as fn, idx (`${row.mod.name}-${fn.name}-${idx}`)}
                    <li
                      class={[
                        'rounded border px-2.5 py-2',
                        normalizedQuery.length >= 2 &&
                        (fn.signature.toLowerCase().includes(normalizedQuery) ||
                          fn.doc.toLowerCase().includes(normalizedQuery))
                          ? 'border-[var(--accent-border)] bg-[var(--accent-tint)]'
                          : 'border-white/[0.07] bg-white/[0.02]'
                      ]}
                    >
                      <div class="flex items-start justify-between gap-2">
                        <code class="break-all font-mono text-xs leading-relaxed text-[var(--ink-code)]">
                          {fn.signature}
                        </code>
                        <button
                          type="button"
                          title={wikiStore.locale === 'ko' ? '시그니처 복사' : 'Copy signature'}
                          class="shrink-0 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)] hover:border-white/25 hover:text-white"
                          onclick={() => void copyText(`fn:${row.mod.name}:${fn.name}`, fn.signature)}
                        >
                          {copiedKey === `fn:${row.mod.name}:${fn.name}` ? '✓' : 'copy'}
                        </button>
                      </div>
                      {#if fn.doc}
                        <p class="mt-1 mb-0 text-xs leading-[1.65] text-[var(--ink-secondary)]">
                          {fn.doc}
                        </p>
                      {/if}
                    </li>
                  {/each}
                </ul>
              {/if}
            </div>
          </div>
        {/if}
      </article>
    {/each}
  </div>
</div>
