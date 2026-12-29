<script lang="ts">
  import { EXAMPLE_CATEGORIES, EXAMPLE_SHOWCASES } from '../data/examples';
  import { t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import { renderInlineProse } from '../utils/snHighlight';
  import type { ExampleCategoryId } from '../types/wiki';
  import CodeBlock from './CodeBlock.svelte';
  import Footer from './Footer.svelte';

  let activeCategory = $state<ExampleCategoryId>('all');

  let visibleExamples = $derived(
    activeCategory === 'all'
      ? EXAMPLE_SHOWCASES
      : EXAMPLE_SHOWCASES.filter((item) => item.category === activeCategory)
  );
</script>

<main id="main-content" class="min-w-0 flex-1">
  <div class="mx-auto max-w-[1080px] space-y-10 px-5 py-12 sm:px-8">
    <header class="space-y-3 border-b border-white/10 pb-8">
      <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
        EXAMPLES · VERIFIED IN CI
      </div>
      <h1 class="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {wikiStore.locale === 'ko' ? '실전 코드 & 프로젝트 쇼케이스' : 'Real-World Examples & Showcase'}
      </h1>
      <p class="m-0 max-w-[66ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
        {wikiStore.locale === 'ko'
          ? '실제 Synapse Lang 저장소와 CI에서 검증된 코드 예제들입니다. SMT 정적 증명, OWN-ISLAND 동시성, 프로덕션 VM, 48kHz SNN 오디오 DSP, Zero-WebView UI, FFI까지 바로 실행해 볼 수 있습니다.'
          : 'Production-tested examples verified in the Synapse Lang repository and CI — covering SMT verification, OWN-ISLAND concurrency, production VM, 48kHz SNN audio DSP, Zero-WebView UI, and FFI.'}
      </p>

      <!-- Category Filter Chips -->
      <div class="flex flex-wrap gap-1.5 pt-2" role="tablist" aria-label="Filter examples">
        {#each EXAMPLE_CATEGORIES as cat (cat.id)}
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            class={[
              'dsp-btn rounded-md border px-3 py-1.5 font-mono text-xs',
              activeCategory === cat.id
                ? 'border-[var(--accent-btn)] bg-[var(--accent-btn)] font-semibold text-white'
                : 'border-white/10 bg-[var(--bg-panel)] text-white/65 hover:border-white/20 hover:text-white'
            ]}
            onclick={() => {
              activeCategory = cat.id;
            }}
          >
            {t(cat.label, wikiStore.locale)}
          </button>
        {/each}
      </div>
    </header>

    <div class="space-y-8">
      {#each visibleExamples as ex (ex.id)}
        <article
          id={ex.id}
          class="scroll-mt-20 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]"
        >
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="gestalt-sublabel font-mono text-[var(--accent-text)]">
                  {t(ex.badge, wikiStore.locale)}
                </span>
                {#if ex.runtimeScope === 'local'}
                  <span class="rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                    {wikiStore.locale === 'ko'
                      ? '로컬 CLI · Codespaces 전용'
                      : 'Local CLI / Codespaces Only'}
                  </span>
                {:else}
                  <span class="rounded border border-[var(--ok)]/35 bg-[var(--ok-tint)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ok)]">
                    {wikiStore.locale === 'ko'
                      ? '브라우저 Playground 호환'
                      : 'Browser Playground Ready'}
                  </span>
                {/if}
              </div>
              <h2 class="m-0 text-lg font-semibold tracking-tight text-white/95">
                {t(ex.title, wikiStore.locale)}
              </h2>
              <p class="m-0 max-w-[68ch] text-xs leading-relaxed text-[var(--ink-secondary)]">
                {@html renderInlineProse(t(ex.summary, wikiStore.locale))}
              </p>
            </div>

            <button
              type="button"
              class="dsp-btn shrink-0 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/80 hover:border-white/25 hover:text-white"
              onclick={() => wikiStore.navigate(ex.relatedDocSlug)}
            >
              {wikiStore.locale === 'ko' ? '관련 문서 →' : 'Related Docs →'}
            </button>
          </div>

          <div class="space-y-4 p-6">
            <ul class="m-0 flex flex-wrap gap-2 list-none p-0">
              {#each ex.highlights as hl, idx (idx)}
                <li class="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/75">
                  ✓ {t(hl, wikiStore.locale)}
                </li>
              {/each}
            </ul>

            <CodeBlock code={ex.code} lang="sn" filename={ex.filename} />

            {#if ex.dependencyNote}
              <div class="rounded-md border border-amber-400/25 bg-amber-500/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-amber-100/90">
                <span class="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  {wikiStore.locale === 'ko' ? '실행 환경 · 의존성' : 'RUNTIME · DEPENDENCY'}
                </span>
                {@html renderInlineProse(t(ex.dependencyNote, wikiStore.locale))}
              </div>
            {/if}

            <div class="espresso-screen grid grid-cols-1 gap-3 rounded-md border border-[var(--screen-line)] bg-[var(--bg-code)] p-3.5 font-mono text-xs md:grid-cols-2">
              <div>
                <div class="gestalt-sublabel mb-1">COMMAND</div>
                <div class="overflow-x-auto whitespace-nowrap text-white/85">$ {ex.command}</div>
              </div>
              <div class="border-t border-white/[0.06] pt-2 md:border-t-0 md:border-l md:pt-0 md:pl-3.5">
                <div class="gestalt-sublabel mb-1">OUTPUT</div>
                <pre class="m-0 whitespace-pre-wrap text-[var(--ok)]">{ex.output}</pre>
              </div>
            </div>
          </div>
        </article>
      {/each}
    </div>
  </div>

  <Footer />
</main>
