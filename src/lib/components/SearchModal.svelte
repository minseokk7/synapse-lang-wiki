<script lang="ts">
  import { onMount } from 'svelte';
  import { UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import { searchWiki } from '../utils/search';
  import type { SearchHit } from '../types/wiki';

  let dialogEl = $state<HTMLDialogElement | null>(null);
  let inputEl = $state<HTMLInputElement | null>(null);
  let query = $state('');
  let selectedIndex = $state(0);

  let results = $derived<readonly SearchHit[]>(searchWiki(query, wikiStore.locale));

  $effect(() => {
    void results.length;
    selectedIndex = 0;
  });

  $effect(() => {
    if (!dialogEl) return;
    if (wikiStore.searchOpen) {
      if (!dialogEl.open) {
        dialogEl.showModal();
      }
      queueMicrotask(() => {
        inputEl?.focus();
        inputEl?.select();
      });
    } else if (dialogEl.open) {
      dialogEl.close();
    }
  });

  function selectHit(hit: SearchHit): void {
    wikiStore.navigatePath(hit.path, hit.sectionId);
    query = '';
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        selectedIndex = (selectedIndex + 1) % results.length;
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        selectedIndex = (selectedIndex - 1 + results.length) % results.length;
      }
    } else if (event.key === 'Enter' && results[selectedIndex]) {
      event.preventDefault();
      selectHit(results[selectedIndex]);
    }
  }

  onMount(() => {
    if (!dialogEl) return;
    const dialog = dialogEl;

    const onClose = () => {
      dialog.returnValue = '';
      wikiStore.searchOpen = false;
    };

    dialog.addEventListener('close', onClose);

    let cleanupFallback: (() => void) | null = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', onClose);
      cleanupFallback?.();
    };
  });
</script>

<dialog
  bind:this={dialogEl}
  class="search-dialog"
  closedby="any"
  aria-labelledby="search-modal-title"
>
  <h2 id="search-modal-title" class="sr-only">
    {t(UI_LABELS.searchButton, wikiStore.locale)}
  </h2>

  <div class="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
    <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 text-[var(--accent-text)]" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path stroke-linecap="round" d="m20 20-3.5-3.5" />
    </svg>
    <!-- HTML <dialog> 명세에 따라 showModal() 시 검색창으로 초기 포커스 지정 -->
    <!-- svelte-ignore a11y_autofocus -->
    <input
      bind:this={inputEl}
      bind:value={query}
      type="search"
      autofocus
      placeholder={t(UI_LABELS.searchPlaceholder, wikiStore.locale)}
      aria-label={t(UI_LABELS.searchPlaceholder, wikiStore.locale)}
      class="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] outline-none"
      onkeydown={handleKeyDown}
    />
    <button
      type="button"
      class="dsp-btn shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/60 hover:bg-white/[0.09] hover:text-white"
      onclick={() => {
        wikiStore.searchOpen = false;
      }}
    >
      ESC
    </button>
  </div>

  <div class="flex-1 overflow-y-auto p-1.5" role="listbox" aria-label="Search results">
    {#if results.length === 0}
      <div class="px-4 py-10 text-center text-xs text-white/50">
        {t(UI_LABELS.searchEmpty, wikiStore.locale)}
      </div>
    {:else}
      <ul class="m-0 list-none divide-y divide-white/[0.05] p-0" role="presentation">
        {#each results as hit, idx (hit.id)}
          <li role="presentation">
            <button
              type="button"
              role="option"
              aria-selected={idx === selectedIndex}
              class={[
                'dsp-btn flex w-full items-center justify-between gap-3 border-l-2 px-3 py-2.5 text-left',
                idx === selectedIndex
                  ? 'border-[var(--accent)] bg-white/[0.06]'
                  : 'border-transparent hover:bg-white/[0.035]'
              ]}
              onmouseenter={() => {
                selectedIndex = idx;
              }}
              onclick={() => selectHit(hit)}
            >
              <div class="min-w-0 flex-1">
                <div class="truncate text-sm font-medium text-white/92">
                  {hit.title}
                </div>
                <div class="mt-0.5 line-clamp-1 text-xs text-white/50">
                  {hit.subtitle}
                </div>
              </div>
              <span class="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                {hit.badge}
              </span>
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <div class="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-[11px] text-[var(--muted)]">
    <span>{t(UI_LABELS.searchHint, wikiStore.locale)}</span>
    <span class="tabular font-mono">{results.length}</span>
  </div>
</dialog>
