<script lang="ts">
  import { RELEASE_ASSETS, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';

  let copiedFile = $state<string | null>(null);
  let timer: ReturnType<typeof setTimeout> | null = null;

  async function copyHash(file: string, sha256: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(sha256);
      }
      copiedFile = file;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        copiedFile = null;
      }, 1500);
    } catch {
      copiedFile = null;
    }
  }
</script>

<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <div class="divide-y divide-white/[0.07]">
    {#each RELEASE_ASSETS as asset (asset.file)}
      <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <a
              href={asset.url}
              target="_blank"
              rel="noopener noreferrer"
              class="font-mono text-sm font-semibold text-[var(--accent-text)] no-underline hover:underline"
            >
              {asset.file}
            </a>
            <span class="text-xs text-white/70">{t(asset.platform, wikiStore.locale)}</span>
            <span class="tabular font-mono text-[11px] text-[var(--ok)]">
              {asset.sizeLabel} ({asset.sizeBytes.toLocaleString('en-US')} B)
            </span>
          </div>
          <p class="mt-0.5 mb-0 text-xs text-white/50">{t(asset.note, wikiStore.locale)}</p>
        </div>

        <button
          type="button"
          class={[
            'dsp-btn shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] hover:border-white/20 hover:bg-white/[0.08]',
            copiedFile === asset.file ? 'border-[var(--ok)]/40 text-[var(--ok)]' : 'text-white/75'
          ]}
          onclick={() => copyHash(asset.file, asset.sha256)}
        >
          {copiedFile === asset.file
            ? `✓ ${t(UI_LABELS.copied, wikiStore.locale)}`
            : `SHA-256 ${t(UI_LABELS.copy, wikiStore.locale)}`}
        </button>
      </div>
    {/each}
  </div>

  <!-- Gestalt Progressive Disclosure: raw 64-char SHA-256 hashes collapsed by default -->
  <details class="border-t border-white/10 bg-white/[0.02]">
    <summary class="cursor-pointer select-none px-4 py-2 font-mono text-[11px] text-white/55 transition-colors duration-150 hover:text-white/85">
      {wikiStore.locale === 'ko'
        ? `SHA-256 체크섬 원문 펼치기 (${RELEASE_ASSETS.length}개 아티팩트)`
        : `Show raw SHA-256 checksums (${RELEASE_ASSETS.length} artifacts)`}
    </summary>
    <div class="espresso-screen space-y-1.5 border-t border-white/[0.06] bg-[var(--bg-code)] px-4 py-3 font-mono text-[11px] text-white/70">
      {#each RELEASE_ASSETS as asset (asset.file)}
        <div class="overflow-x-auto whitespace-nowrap">
          <span class="text-[var(--muted)]">{asset.file.padEnd(18, ' ')}</span>
          <span class="tabular">{asset.sha256}</span>
        </div>
      {/each}
    </div>
  </details>
</div>
