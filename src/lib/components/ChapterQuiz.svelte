<script lang="ts">
  import { t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { ManualQuizQuestion } from '../types/manual';
  import { renderInlineProse } from '../utils/snHighlight';

  let { questions }: { questions: readonly ManualQuizQuestion[] } = $props();

  let selectedAnswers = $state<Record<string, number>>({});

  $effect(() => {
    // 챕터 변경 시 선택 초기화
    const _key = questions.map((q) => q.id).join(',');
    if (_key) {
      selectedAnswers = {};
    }
  });

  let correctCount = $derived.by(() =>
    questions.reduce((acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0), 0)
  );

  function choose(questionId: string, optIdx: number): void {
    selectedAnswers = {
      ...selectedAnswers,
      [questionId]: optIdx
    };
  }
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <p class="m-0 text-sm text-[var(--muted)]">
      {wikiStore.locale === 'ko'
        ? '선택지를 클릭하면 즉시 정답 여부와 컴파일러 동작 해설을 확인할 수 있습니다.'
        : 'Select an option to check your understanding with immediate compiler explanations.'}
    </p>
    <span class="tabular rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-white/85">
      {correctCount} / {questions.length} {wikiStore.locale === 'ko' ? '정답' : 'correct'}
    </span>
  </div>

  {#each questions as q, qIdx (q.id)}
    <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-4">
      <div class="text-[0.95rem] font-semibold leading-[1.55] text-white">
        <span class="mr-1.5 font-mono text-xs text-[var(--accent-text)]">Q{qIdx + 1}.</span>
        {@html renderInlineProse(t(q.question, wikiStore.locale))}
      </div>

      <div class="mt-3 space-y-2">
        {#each q.options as opt, optIdx (`${q.id}-${optIdx}`)}
          <button
            type="button"
            class={[
              'dsp-btn flex w-full items-start gap-2.5 rounded-md border px-3.5 py-2.5 text-left text-[0.875rem] leading-[1.65]',
              selectedAnswers[q.id] === undefined
                ? 'border-white/10 bg-white/[0.025] text-[var(--ink-body)] hover:border-white/25 hover:bg-white/[0.055]'
                : optIdx === q.correctIndex
                  ? 'border-emerald-400/45 bg-emerald-500/12 text-emerald-100'
                  : selectedAnswers[q.id] === optIdx
                    ? 'border-red-400/45 bg-red-500/12 text-red-100'
                    : 'border-white/[0.06] bg-white/[0.01] text-white/50'
            ]}
            onclick={() => choose(q.id, optIdx)}
          >
            <span class="mt-0.5 shrink-0 font-mono text-xs text-[var(--muted)]">
              {String.fromCharCode(65 + optIdx)}.
            </span>
            <span>{@html renderInlineProse(t(opt, wikiStore.locale))}</span>
          </button>
        {/each}
      </div>

      {#if selectedAnswers[q.id] !== undefined}
        <div
          class={[
            'mt-3 rounded border-l-2 px-3.5 py-2.5 text-[0.875rem] leading-[1.68]',
            selectedAnswers[q.id] === q.correctIndex
              ? 'border-l-emerald-400 bg-emerald-500/[0.08] text-emerald-100'
              : 'border-l-amber-400 bg-amber-500/[0.08] text-amber-100'
          ]}
        >
          <strong class="font-semibold">
            {selectedAnswers[q.id] === q.correctIndex
              ? wikiStore.locale === 'ko'
                ? '정답입니다! '
                : 'Correct! '
              : wikiStore.locale === 'ko'
                ? '다시 확인해 보세요: '
                : 'Explanation: '}
          </strong>
          {@html renderInlineProse(t(q.explanation, wikiStore.locale))}
        </div>
      {/if}
    </div>
  {/each}
</div>
