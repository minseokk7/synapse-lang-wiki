<script lang="ts">
  import { UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import { sanitizeHighlightedCode } from '../utils/snHighlight';
  import type { CodeLang, LocalizedText } from '../types/wiki';

  interface Props {
    code: string;
    lang: CodeLang;
    filename?: string;
    caption?: LocalizedText;
  }

  let { code, lang, filename, caption }: Props = $props();

  let copyState = $state<'idle' | 'copied' | 'error'>('idle');
  let timer: ReturnType<typeof setTimeout> | null = null;

  let sanitizedHtml = $derived(sanitizeHighlightedCode(code, lang));

  async function handleCopy(): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const area = document.createElement('textarea');
        area.value = code;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      copyState = 'copied';
    } catch {
      copyState = 'error';
    }

    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      copyState = 'idle';
    }, 1600);
  }
</script>

<figure class="espresso-screen my-4 overflow-hidden rounded-[4px] border border-[var(--border-fg)] bg-[var(--screen-bg)]">
  <div class="flex h-9 items-center justify-between gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3.5">
    <div class="flex min-w-0 items-center gap-2">
      <span class="gestalt-sublabel font-mono text-[var(--accent-text)]">{lang}</span>
      {#if filename}
        <span class="text-white/20" aria-hidden="true">/</span>
        <span class="truncate text-xs text-[var(--muted)]">{filename}</span>
      {/if}
    </div>

    <button
      type="button"
      class={[
        'dsp-btn inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs font-medium hover:border-white/20 hover:bg-white/[0.07]',
        copyState === 'copied'
          ? 'border-[var(--ok)]/40 text-[var(--ok)]'
          : copyState === 'error'
            ? 'border-[var(--err)]/40 text-[var(--err)]'
            : 'text-white/75 hover:text-white'
      ]}
      onclick={handleCopy}
    >
      {#if copyState === 'copied'}
        <span>✓ {t(UI_LABELS.copied, wikiStore.locale)}</span>
      {:else if copyState === 'error'}
        <span>! {t(UI_LABELS.copyFailed, wikiStore.locale)}</span>
      {:else}
        <span>{t(UI_LABELS.copy, wikiStore.locale)}</span>
      {/if}
    </button>
  </div>

  <div class="overflow-x-auto px-4 py-4">
    <pre class="m-0 text-[0.875rem] leading-[1.72] text-[var(--ink-code)]"><code>{@html sanitizedHtml}</code></pre>
  </div>

  {#if caption}
    <figcaption class="border-t border-white/[0.06] bg-white/[0.015] px-4 py-2.5 text-xs text-[var(--muted)]">
      {t(caption, wikiStore.locale)}
    </figcaption>
  {/if}
</figure>
