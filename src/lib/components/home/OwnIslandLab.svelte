<script lang="ts">
  import { HOME_MOTION_CONFIG } from '../../config/homeMotion';
  import { wikiStore } from '../../stores/wiki.svelte';

  interface Props {
    onGuardEvent?: (label: string) => void;
  }

  let { onGuardEvent }: Props = $props();

  let usedSlots = $state<number>(HOME_MOTION_CONFIG.islandInitialUsed);
  let frozen = $state(false);
  let blockedE91 = $state(false);
  let statusMessage = $state<{ ko: string; en: string }>({
    ko: '팁: [+ ALLOC 16B]로 범프 할당 후 [❄ FREEZE(isl)]를 켜고 다시 할당을 눌러 E91 정적 동결 가드를 확인하세요.',
    en: 'Tip: Bump-allocate with [+ ALLOC 16B], lock with [❄ FREEZE(isl)], then try allocating again to trigger the E91 guard.'
  });

  const slotIndices = Array.from({ length: HOME_MOTION_CONFIG.islandTotalSlots }, (_, i) => i);
  let usedBytes = $derived(usedSlots * HOME_MOTION_CONFIG.islandSlotBytes);
  let totalBytes = HOME_MOTION_CONFIG.islandTotalSlots * HOME_MOTION_CONFIG.islandSlotBytes;

  function handleAlloc(): void {
    if (frozen) {
      blockedE91 = true;
      statusMessage = {
        ko: '[E91 · E_OWN_FROZEN_MUTATE] 동결된 Island에 가변 할당이 컴파일 타임에 차단되었습니다!',
        en: '[E91 · E_OWN_FROZEN_MUTATE] Mutable allocation into a frozen Island is statically rejected!'
      };
      onGuardEvent?.('E91 GUARD // FROZEN ISLAND MUTATION BLOCKED');
      return;
    }
    blockedE91 = false;
    if (usedSlots < HOME_MOTION_CONFIG.islandTotalSlots) {
      usedSlots += 1;
      const bytes = usedSlots * HOME_MOTION_CONFIG.islandSlotBytes;
      statusMessage = {
        ko: `SSA 인라인 범프 포인터 +16B 전진 완료 (객체 헤더 0B · 현재 ${bytes}B / ${totalBytes}B).`,
        en: `SSA inline bump pointer advanced +16B (0B object header · ${bytes}B / ${totalBytes}B).`
      };
    } else {
      statusMessage = {
        ko: '슬랩이 가득 찼습니다. [O(1) DROP]으로 일괄 회수하거나 [❄ FREEZE(isl)]로 불변 공유하세요.',
        en: 'Slab is full. Reclaim in O(1) with [O(1) DROP] or share immutably with [❄ FREEZE(isl)].'
      };
    }
  }

  function handleToggleFreeze(): void {
    frozen = !frozen;
    blockedE91 = false;
    statusMessage = frozen
      ? {
          ko: 'Tier 4 freeze(isl) 활성화: 제로-카피 멀티스레드 공유 가능, 이후 가변 할당은 E91으로 차단됩니다.',
          en: 'Tier 4 freeze(isl) active: zero-copy cross-thread sharing enabled; mutations blocked by E91.'
        }
      : {
          ko: 'Tier 1 가변 Owned Island 모드로 복귀했습니다.',
          en: 'Returned to Tier 1 mutable Owned Island mode.'
        };
  }

  function handleDrop(): void {
    usedSlots = 0;
    frozen = false;
    blockedE91 = false;
    statusMessage = {
      ko: 'island_drop(isl): O(1) 단일 연산으로 전체 슬랩 일괄 회수 완료 (누수 0B).',
      en: 'island_drop(isl): reclaimed entire slab in one O(1) bulk operation (0B leaked).'
    };
  }
</script>

<section class="braun-crosshair border-b border-[var(--border-fg)] bg-[var(--bg-rail)]">
  <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
          RACK 02 // OWN-ISLAND MEMORY BENCH
        </div>
        <h2 class="mt-1.5 mb-0 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
          {wikiStore.locale === 'ko'
            ? '라이프타임 지옥 없는 5계층 OWN-ISLAND 슬랩 체험'
            : 'Interactive 5-Tier OWN-ISLAND Memory Slab Bench'}
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="dsp-btn on-accent rounded-[3px] bg-[var(--accent-btn)] px-3.5 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)]"
          onclick={handleAlloc}
        >
          + ALLOC 16B
        </button>
        <button
          type="button"
          class={[
            'dsp-btn rounded-[3px] border px-3.5 py-1.5 font-mono text-xs font-semibold',
            frozen
              ? 'border-[var(--ok)] bg-[var(--ok-tint)] text-[var(--ok)]'
              : 'border-[var(--border-fg)] bg-[var(--bg-panel)] text-[var(--ink)] hover:border-[var(--ok)]'
          ]}
          onclick={handleToggleFreeze}
        >
          {frozen ? '❄ FREEZE(isl) LOCKED' : '❄ FREEZE(isl) OFF'}
        </button>
        <button
          type="button"
          class="dsp-btn rounded-[3px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-panel-hover)] hover:text-[var(--ink)]"
          onclick={handleDrop}
        >
          O(1) DROP
        </button>
        <button
          type="button"
          class="dsp-btn rounded-[3px] border border-transparent px-2.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-text)] hover:underline"
          onclick={() => wikiStore.navigate('own-island')}
        >
          {wikiStore.locale === 'ko' ? '5계층 문서 →' : '5-Tier Docs →'}
        </button>
      </div>
    </div>

    <!-- Inset Espresso Memory Screen -->
    <div class="espresso-screen braun-chassis-frame border border-[var(--rule)] p-5">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--screen-line)] pb-3 font-mono text-xs">
        <span class="text-[var(--screen-ink)]">
          TIER 1 · OWNED ISLAND SLAB (0B HEADER · SSA INLINE BUMP)
        </span>
        <span
          class={[
            'tabular font-semibold',
            frozen ? 'text-[var(--screen-scope-green)]' : 'text-[var(--screen-scope-orange)]'
          ]}
        >
          STATE: {frozen ? 'TIER 4 FROZEN (READ-ONLY)' : 'MUTABLE'} · USED {usedBytes}B / {totalBytes}B
        </span>
      </div>

      <div class="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {#each slotIndices as slotIdx (slotIdx)}
          <div
            class={[
              'tabular rounded-[3px] border p-2.5 text-center font-mono text-[11px] transition-colors duration-150',
              slotIdx < usedSlots
                ? frozen
                  ? 'border-[var(--screen-scope-green)] bg-[var(--ok-tint)] text-[var(--screen-scope-green)]'
                  : 'border-[var(--screen-scope-orange)] bg-[var(--accent-tint)] text-[var(--screen-scope-orange)]'
                : 'border-[var(--screen-line)] bg-[var(--screen-bar)] text-[var(--screen-muted)]'
            ]}
          >
            <div>+0x{(slotIdx * HOME_MOTION_CONFIG.islandSlotBytes).toString(16).padStart(2, '0')}</div>
            <div class="mt-1 font-bold">
              {slotIdx < usedSlots ? (frozen ? 'FROZEN' : '16B') : 'FREE'}
            </div>
          </div>
        {/each}
      </div>

      <div
        class={[
          'mt-4 rounded-[3px] border px-3.5 py-2.5 font-mono text-xs',
          blockedE91
            ? 'border-[var(--err)] bg-[var(--err-tint)] text-[var(--err)]'
            : frozen
              ? 'border-[var(--screen-scope-green)]/50 bg-[var(--screen-bar)] text-[var(--screen-scope-green)]'
              : 'border-[var(--screen-line)] bg-[var(--screen-bar)] text-[var(--screen-muted)]'
        ]}
      >
        {wikiStore.locale === 'ko' ? statusMessage.ko : statusMessage.en}
      </div>
    </div>
  </div>
</section>
