<script lang="ts">
  import { SILICON_DIE_BLOCKS } from '../../config/homeMotion';
  import { t } from '../../config/site';
  import { wikiStore } from '../../stores/wiki.svelte';

  let activeIndex = $state(0);
  let activeBlock = $derived(SILICON_DIE_BLOCKS[activeIndex]);
</script>

<section class="braun-crosshair border-b border-[var(--border-fg)]">
  <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
          RACK 01 // SILICON DIE SCHEMATIC
        </div>
        <h2 class="mt-1.5 mb-0 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
          {wikiStore.locale === 'ko'
            ? '1.99 MiB 단일 바이너리 내부 해부도'
            : 'Inside the 1.99 MiB Single Binary (Silicon Die Floorplan)'}
        </h2>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class="tabular font-mono text-xs font-semibold text-[var(--ok)]">
          2,082,304 BYTES · ZERO EXTERNAL DEPS
        </span>
        <button
          type="button"
          class="dsp-btn rounded-[3px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--bg-panel-hover)]"
          onclick={() => wikiStore.navigate('migration-guides')}
        >
          {wikiStore.locale === 'ko' ? 'Rust · C++ · Go · TS 비교 →' : 'Compare vs Rust, C++, Go →'}
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--border-fg)] lg:grid-cols-12">
      <!-- Left 7 cols: Die Floorplan Grid -->
      <div
        class="grid grid-cols-6 gap-px bg-[var(--border-fg)] lg:col-span-7"
        role="tablist"
        aria-label={wikiStore.locale === 'ko' ? '단일 바이너리 서브시스템 블록' : 'Single binary subsystem blocks'}
      >
        {#each SILICON_DIE_BLOCKS as block, idx (block.id)}
          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            class={[
              block.spanClass,
              'dsp-btn flex flex-col justify-between p-4 text-left',
              activeIndex === idx
                ? 'border-l-4 border-l-[var(--accent)] bg-[var(--bg-panel-hover)]'
                : 'bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-hover)]'
            ]}
            onclick={() => {
              activeIndex = idx;
            }}
          >
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold">
              <span
                class={activeIndex === idx
                  ? 'text-[var(--accent-text)]'
                  : block.accentOk
                    ? 'text-[var(--ok)]'
                    : 'text-[var(--muted)]'}
              >
                {block.code} · {block.share}
              </span>
              {#if block.id === 'tooling'}
                <span class="text-[var(--ok)]">{block.sub}</span>
              {/if}
            </div>
            <div class="mt-1 text-sm font-bold text-[var(--ink)]">
              {t(block.name, wikiStore.locale)}
            </div>
            {#if block.id !== 'tooling'}
              <div class="mt-1 truncate font-mono text-[11px] text-[var(--muted)]">
                {block.sub}
              </div>
            {/if}
          </button>
        {/each}
      </div>

      <!-- Right 5 cols: Telemetry Readout Pane -->
      <div class="flex flex-col justify-between bg-[var(--bg-rail)] p-6 lg:col-span-5">
        <div>
          <div class="flex items-center justify-between gap-2 border-b border-[var(--border-fg)] pb-3">
            <span class="font-mono text-xs font-bold text-[var(--accent-text)]">
              {activeBlock.code} // {t(activeBlock.name, wikiStore.locale)}
            </span>
            <span class="tabular shrink-0 whitespace-nowrap rounded-[3px] border border-[var(--ok)]/40 bg-[var(--ok-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ok)]">
              {activeBlock.badge}
            </span>
          </div>

          <h3 class="mt-4 mb-2 text-lg font-bold tracking-tight text-[var(--ink)]">
            {t(activeBlock.title, wikiStore.locale)}
          </h3>
          <p class="m-0 text-sm leading-[1.75] text-[var(--ink-secondary)]">
            {t(activeBlock.desc, wikiStore.locale)}
          </p>
        </div>

        <div class="mt-6 flex items-center justify-between border-t border-[var(--border-fg)] pt-3.5 font-mono text-xs">
          <span class="text-[var(--muted)]">SPEC // SELF-HOSTING SILICON</span>
          <a
            href={activeBlock.docSlug === 'benchmarks' ? '/benchmarks' : `/docs/${activeBlock.docSlug}`}
            class="font-semibold text-[var(--accent-text)] no-underline hover:underline"
            onclick={(e) => {
              e.preventDefault();
              if (activeBlock.docSlug === 'benchmarks') {
                wikiStore.navigatePath('/benchmarks');
              } else {
                wikiStore.navigate(activeBlock.docSlug);
              }
            }}
          >
            {wikiStore.locale === 'ko' ? '문서 보기 →' : 'Read Docs →'}
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
