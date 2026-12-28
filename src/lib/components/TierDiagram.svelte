<script lang="ts">
  import { t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText } from '../types/wiki';

  interface TierRow {
    readonly tier: string;
    readonly name: LocalizedText;
    readonly effect: string;
    readonly overhead: LocalizedText;
    readonly cycles: LocalizedText;
    readonly summary: LocalizedText;
    readonly kind: 'zero' | 'primary' | 'gc';
  }

  const TIERS: readonly TierRow[] = [
    {
      tier: 'TIER 1',
      name: { ko: 'Static Zero-Branch FBIP Pool', en: 'Static Zero-Branch FBIP Pool' },
      effect: 'effects { mem } · @fbip',
      overhead: { ko: '0 B 헤더 · 분기 0 · malloc 0', en: '0 B header · 0 branch · 0 malloc' },
      cycles: { ko: '비순환 (@acyclic / E95)', en: 'Acyclic (@acyclic / E95)' },
      summary: {
        ko: '정적 유일 소유(own)가 증명된 슬롯을 제자리에서 즉시 재사용합니다 (E94 정적 검증).',
        en: 'Reuses statically proven unique `own` slots in place with zero allocator traffic (E94).'
      },
      kind: 'zero'
    },
    {
      tier: 'TIER 2',
      name: { ko: 'Owned Island (SSA 인라인 범프)', en: 'Owned Island (SSA Inline Bump)' },
      effect: 'effects { mem } · E90',
      overhead: { ko: '인라인 3~4명령 · O(1) 벌크 증발', en: '3–4 inline ops · O(1) bulk drop' },
      cycles: { ko: '섬 내부 순환 무제한', en: 'Unrestricted internal cycles' },
      summary: {
        ko: '요청·프레임·트리 수명 객체를 청크 아레나에 고속 할당하고 스코프 종료 시 O(1) 벌크 증발합니다.',
        en: 'Fast chunked bump allocation for trees and frames with O(1) bulk drop and deferred finalizers.'
      },
      kind: 'primary'
    },
    {
      tier: 'TIER 3A',
      name: { ko: 'Headerless Side-Bitmap Micro-GC', en: 'Headerless Side-Bitmap Micro-GC' },
      effect: 'effects { mem, gc } · E92',
      overhead: { ko: '0 B 객체 헤더 · 점진 SATB', en: '0 B object header · incremental SATB' },
      cycles: { ko: '동종 순환 그래프 추적', en: 'Homogeneous cyclic graphs' },
      summary: {
        ko: '할당·마크·핀 비트를 별도 64비트 비트맵으로 분리하고 할당 비례 점진 수집으로 긴 STW를 제거합니다.',
        en: 'Separates alloc/mark/pin bits into 64-bit side bitmaps with allocation-paced incremental collection.'
      },
      kind: 'gc'
    },
    {
      tier: 'TIER 3B',
      name: { ko: 'Heterogeneous GC Domain (gdom)', en: 'Heterogeneous GC Domain (gdom)' },
      effect: 'effects { mem, gc } · E92/E93',
      overhead: { ko: '64비트 핸들 [gen:23|slab:8|idx:32]', en: '64-bit [gen:23|slab:8|idx:32]' },
      cycles: { ko: '256종 이종 상호 순환', en: 'Up to 256 hetero cycles' },
      summary: {
        ko: 'A <-> B <-> C 이종 구조체 순환을 통합 추적하며 세대 한도 도달 슬롯은 영구 격리해 ABA/UAF를 차단합니다.',
        en: 'Traces cross-type A <-> B <-> C cycles across 256 slabs with permanent slot quarantine on overflow.'
      },
      kind: 'gc'
    },
    {
      tier: 'TIER 4',
      name: { ko: 'Frozen Island (불변 스냅샷)', en: 'Frozen Island (Immutable Snapshot)' },
      effect: 'effects { mem } · E91',
      overhead: { ko: '섬 헤더 RC 1회 · 제로-카피 공유', en: '1 island RC · zero-copy share' },
      cycles: { ko: '읽기 전용 동결 공유', en: 'Read-only shared snapshot' },
      summary: {
        ko: 'island_freeze() 이후 모든 쓰기·할당을 정적(E91)·동적 이중 차단하며 스레드 간 복사 없이 공유합니다.',
        en: 'After `island_freeze()`, writes and allocations fail statically (E91) and at runtime while sharing zero-copy.'
      },
      kind: 'zero'
    }
  ];
</script>

<!-- Unified 5-Row Architectural Rack (Gestalt Similarity + Continuity, zero rainbow cards) -->
<div class="my-4 overflow-hidden rounded-lg border border-white/10 bg-[var(--bg-panel)]">
  <div class="hidden grid-cols-[100px_1fr_210px] border-b border-white/10 bg-white/[0.02] px-4 py-2 md:grid">
    <span class="gestalt-sublabel">{wikiStore.locale === 'ko' ? '계층' : 'Tier'}</span>
    <span class="gestalt-sublabel">{wikiStore.locale === 'ko' ? '역할 및 동작' : 'Role & Mechanics'}</span>
    <span class="gestalt-sublabel text-right">{wikiStore.locale === 'ko' ? '오버헤드 · 이펙트' : 'Overhead · Effects'}</span>
  </div>

  <div class="divide-y divide-white/[0.07]">
    {#each TIERS as item (item.tier)}
      <div
        class={[
          'grid grid-cols-1 gap-2 border-l-2 px-4 py-3 md:grid-cols-[100px_1fr_210px] md:items-start md:gap-4',
          item.kind === 'primary'
            ? 'border-[var(--accent)] bg-[var(--accent-tint)]'
            : item.kind === 'zero'
              ? 'border-[var(--ok)]/70'
              : 'border-white/25'
        ]}
      >
        <div class="flex items-center justify-between md:block">
          <div class="tabular font-mono text-xs font-bold text-white/92">{item.tier}</div>
          <div
            class={[
              'mt-0.5 font-mono text-[10px] uppercase tracking-wider',
              item.kind === 'primary'
                ? 'text-[var(--accent-text)]'
                : item.kind === 'zero'
                  ? 'text-[var(--ok)]'
                  : 'text-white/50'
            ]}
          >
            {item.kind === 'gc' ? 'GC ISOLATED' : item.kind === 'primary' ? 'HOT PATH' : 'ZERO GC'}
          </div>
        </div>

        <div class="min-w-0">
          <div class="text-sm font-semibold text-white/92">{t(item.name, wikiStore.locale)}</div>
          <p class="mt-1 mb-0 text-xs leading-relaxed text-white/65">
            {t(item.summary, wikiStore.locale)}
          </p>
        </div>

        <div class="tabular flex flex-col gap-0.5 font-mono text-[11px] text-white/55 md:text-right">
          <span class="text-white/80">{item.effect}</span>
          <span>{t(item.overhead, wikiStore.locale)}</span>
          <span class="text-[var(--muted)]">{t(item.cycles, wikiStore.locale)}</span>
        </div>
      </div>
    {/each}
  </div>
</div>
