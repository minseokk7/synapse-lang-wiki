<script lang="ts">
  import { SITE_CONFIG, t } from '../config/site';
  import { manualStore } from '../stores/manual.svelte';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { ManualInlineLab } from '../types/manual';
  import { renderInlineProse } from '../utils/snHighlight';
  import {
    DEFAULT_PLAYGROUND_MAX_STEPS,
    encodeCodeToHash,
    executePlaygroundCode,
    type PlaygroundResult
  } from '../utils/wasmPlayground';
  import CodeBlock from './CodeBlock.svelte';

  let { lab }: { lab: ManualInlineLab } = $props();

  let code = $state<string>('');
  let showHint = $state<boolean>(false);
  let showSolution = $state<boolean>(false);
  let running = $state<boolean>(false);
  let runError = $state<string>('');
  let result = $state<PlaygroundResult | null>(null);
  let checkStatus = $state<'idle' | 'pass' | 'fail'>('idle');
  let checkMessage = $state<string>('');

  $effect(() => {
    const nextLab = lab;
    code = nextLab.starterCode;
    showHint = false;
    showSolution = false;
    running = false;
    runError = '';
    result = null;
    checkStatus = manualStore.isLabPassed(nextLab.id) ? 'pass' : 'idle';
    checkMessage = '';
  });

  let alreadyPassed = $derived(manualStore.isLabPassed(lab.id));

  function evaluateResult(res: PlaygroundResult): { ok: boolean; msg: string } {
    const expectedCode = lab.expectedExitCode ?? 0;
    if (res.diagnostics.length > 0) {
      const d = res.diagnostics[0];
      return {
        ok: false,
        msg:
          wikiStore.locale === 'ko'
            ? `컴파일 진단 ${d.code} (${d.id}): ${d.message}`
            : `Compile error ${d.code} (${d.id}): ${d.message}`
      };
    }
    if (res.trap) {
      return {
        ok: false,
        msg:
          wikiStore.locale === 'ko'
            ? `런타임 트랩 ${res.trap.code} (exitCode=${res.exitCode}): ${res.trap.message}`
            : `Runtime trap ${res.trap.code} (exitCode=${res.exitCode}): ${res.trap.message}`
      };
    }
    if (res.exitCode !== expectedCode) {
      return {
        ok: false,
        msg:
          wikiStore.locale === 'ko'
            ? `종료 코드 불일치: 기대 ${expectedCode}, 실제 ${res.exitCode}`
            : `Exit code mismatch: expected ${expectedCode}, got ${res.exitCode}`
      };
    }
    for (const token of lab.expectedOutputContains) {
      if (!res.stdout.includes(token)) {
        return {
          ok: false,
          msg:
            wikiStore.locale === 'ko'
              ? `출력에 기대 값("${token}")이 포함되지 않았습니다.`
              : `Output did not contain expected text "${token}".`
        };
      }
    }
    return {
      ok: true,
      msg:
        wikiStore.locale === 'ko'
          ? `실습 통과! 기대 출력과 종료 코드(${expectedCode}) 및 메모리 누수 0B를 확인했습니다.`
          : `Lab passed! Verified expected output, exit code (${expectedCode}), and 0-byte leaks.`
    };
  }

  async function runLab(mode: 'run' | 'verify'): Promise<void> {
    if (running) return;
    running = true;
    runError = '';
    try {
      const res = await executePlaygroundCode(code, {
        mode,
        forbidUnsafe: true,
        leakFail: lab.requiresSandboxLeakCheck ?? true,
        maxSteps: DEFAULT_PLAYGROUND_MAX_STEPS
      });
      result = res;
      if (mode === 'run') {
        const judged = evaluateResult(res);
        checkStatus = judged.ok ? 'pass' : 'fail';
        checkMessage = judged.msg;
        if (judged.ok) {
          manualStore.markLabPassed(lab.id);
        }
      } else {
        checkStatus = res.ok ? 'pass' : 'fail';
        checkMessage = res.ok
          ? wikiStore.locale === 'ko'
            ? '정적 검증 통과! 이제 「▶ 실행 및 채점」으로 출력을 확인해 보세요.'
            : 'Static verification passed! Click "▶ Run & Check" to verify output.'
          : wikiStore.locale === 'ko'
            ? '정적 검증 오류가 발견되었습니다. 진단 메시지를 확인해 수정하세요.'
            : 'Static verification found diagnostics. Review and fix them below.';
      }
    } catch (err) {
      runError =
        err instanceof Error
          ? err.message
          : wikiStore.locale === 'ko'
            ? 'WASM 실습 엔진 실행 중 오류가 발생했습니다.'
            : 'Failed to execute inside the browser WASM engine.';
      checkStatus = 'fail';
    } finally {
      running = false;
    }
  }

  function handleEditorKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      (event.currentTarget as HTMLTextAreaElement).blur();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      void runLab('run');
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault();
      const target = event.currentTarget as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      code = `${code.slice(0, start)}  ${code.slice(end)}`;
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  }

  function openInPlayground(): void {
    const hash = encodeCodeToHash(code);
    wikiStore.navigatePath('/playground', hash);
  }
</script>

<div class="overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)]">
  <!-- Lab Header -->
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.025] px-4 py-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
        {lab.runtimeScope === 'browser'
          ? wikiStore.locale === 'ko'
            ? 'BROWSER WASM LAB'
            : 'BROWSER WASM LAB'
          : wikiStore.locale === 'ko'
            ? 'LOCAL CLI · CODESPACES LAB'
            : 'LOCAL CLI · CODESPACES LAB'}
      </span>
      <h3 class="m-0 text-sm font-semibold text-white/95">
        {t(lab.title, wikiStore.locale)}
      </h3>
    </div>

    {#if alreadyPassed || checkStatus === 'pass'}
      <span class="rounded border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
        ✓ {wikiStore.locale === 'ko' ? '실습 통과' : 'PASSED'}
      </span>
    {/if}
  </div>

  <!-- Prompt -->
  <div class="border-b border-white/[0.07] px-4 py-3.5 text-[0.9rem] leading-[1.72] text-[var(--ink-body)]">
    {@html renderInlineProse(t(lab.prompt, wikiStore.locale))}
  </div>

  {#if lab.runtimeScope === 'browser'}
    <!-- Interactive Browser WASM Editor -->
    <div class="p-4">
      <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-xs text-[var(--muted)]">{lab.filename}</span>
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={running}
            class="dsp-btn rounded bg-[var(--accent-btn)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:opacity-50"
            onclick={() => void runLab('run')}
          >
            {running
              ? wikiStore.locale === 'ko'
                ? '실행 중…'
                : 'Running…'
              : wikiStore.locale === 'ko'
                ? '▶ 실행 및 채점'
                : '▶ Run & Check'}
          </button>
          <button
            type="button"
            disabled={running}
            class="dsp-btn rounded border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-white/85 hover:border-white/25 hover:text-white"
            onclick={() => void runLab('verify')}
          >
            {wikiStore.locale === 'ko' ? '검증만' : 'Verify'}
          </button>
          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-transparent px-2.5 py-1.5 text-xs text-white/70 hover:border-white/25 hover:text-white"
            onclick={() => {
              code = lab.starterCode;
              result = null;
              checkStatus = alreadyPassed ? 'pass' : 'idle';
              checkMessage = '';
            }}
          >
            {wikiStore.locale === 'ko' ? '초기화' : 'Reset'}
          </button>
          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-transparent px-2.5 py-1.5 text-xs text-white/70 hover:border-white/25 hover:text-white"
            onclick={openInPlayground}
          >
            {wikiStore.locale === 'ko' ? '플레이그라운드 ↗' : 'Playground ↗'}
          </button>
        </div>
      </div>

      <textarea
        bind:value={code}
        spellcheck="false"
        aria-label={t(lab.title, wikiStore.locale)}
        onkeydown={handleEditorKeydown}
        rows={Math.min(20, Math.max(9, code.split('\n').length + 1))}
        class="espresso-screen w-full resize-y rounded-md border border-white/12 bg-[var(--bg-code)] p-3.5 font-mono text-[0.875rem] leading-[1.7] text-[var(--ink-code)] outline-none focus:border-[var(--accent)]"
      ></textarea>

      <!-- Hint & Solution Bar -->
      <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80 hover:text-white"
            onclick={() => {
              showHint = !showHint;
            }}
          >
            {showHint
              ? wikiStore.locale === 'ko'
                ? '힌트 숨기기'
                : 'Hide Hint'
              : wikiStore.locale === 'ko'
                ? '💡 힌트 보기'
                : '💡 Show Hint'}
          </button>
          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80 hover:text-white"
            onclick={() => {
              code = lab.solutionCode;
              showSolution = true;
            }}
          >
            {wikiStore.locale === 'ko' ? '모범 답안 적용' : 'Load Solution'}
          </button>
        </div>
        <span class="font-mono text-[11px] text-[var(--muted)]">
          Ctrl + Enter · --leak-fail · --forbid-unsafe
        </span>
      </div>

      {#if showHint}
        <div class="mt-3 rounded border border-white/10 border-l-2 border-l-[var(--accent)] bg-white/[0.035] px-3.5 py-2.5 text-[0.875rem] leading-[1.7] text-[var(--ink-body)]">
          {@html renderInlineProse(t(lab.hint, wikiStore.locale))}
        </div>
      {/if}

      {#if runError}
        <div class="mt-3 rounded border border-red-400/35 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-200">
          {runError}
        </div>
      {/if}

      {#if checkMessage}
        <div
          class={[
            'mt-3 rounded border px-3.5 py-2.5 text-[0.875rem] leading-[1.68]',
            checkStatus === 'pass'
              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
              : 'border-amber-400/35 bg-amber-500/10 text-amber-100'
          ]}
        >
          {checkMessage}
        </div>
      {/if}

      {#if result}
        <div class="espresso-screen mt-3 rounded-md border border-white/10 bg-black/45 p-3.5 font-mono text-xs leading-[1.65]">
          <div class="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-1.5 text-[10px] text-white/50">
            <span>exitCode={result.exitCode} · steps={result.stats.steps} · liveBlocks={result.stats.liveBlocks}</span>
            <span>{result.ok ? 'OK' : 'TRAP / DIAG'}</span>
          </div>
          {#if result.stdout}
            <pre class="m-0 whitespace-pre-wrap text-emerald-300/95">{result.stdout}</pre>
          {/if}
          {#if result.diagnostics.length > 0}
            <ul class="m-0 list-none space-y-1 p-0 text-amber-200">
              {#each result.diagnostics as d, di (di)}
                <li>[{d.code} · {d.id}] L{d.line}:{d.col} — {d.message}</li>
              {/each}
            </ul>
          {/if}
          {#if result.trap}
            <div class="text-red-300">
              [{result.trap.code}] {result.trap.message}
            </div>
          {/if}
        </div>
      {/if}
    </div>
  {:else}
    <!-- Local CLI / Codespaces Lab -->
    <div class="space-y-3 p-3.5">
      <CodeBlock
        code={showSolution ? lab.solutionCode : lab.starterCode}
        lang="sn"
        filename={lab.filename}
      />

      {#if lab.localCommand}
        <div class="espresso-screen rounded-md border border-white/10 bg-[var(--bg-code)] px-3 py-2 font-mono text-[11px] text-white/80">
          <span class="text-white/55">$ </span>{lab.localCommand}
          {#if lab.expectedOutputContains.length > 0}
            <div class="mt-1 text-[10px] text-emerald-300/80">
              {wikiStore.locale === 'ko' ? '기대 출력:' : 'Expected output:'} {lab.expectedOutputContains.join(' | ')}
            </div>
          {/if}
        </div>
      {/if}

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="dsp-btn rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/75 hover:text-white"
            onclick={() => {
              showHint = !showHint;
            }}
          >
            {showHint
              ? wikiStore.locale === 'ko'
                ? '힌트 숨기기'
                : 'Hide Hint'
              : wikiStore.locale === 'ko'
                ? '💡 힌트 보기'
                : '💡 Show Hint'}
          </button>
          {#if lab.starterCode !== lab.solutionCode}
            <button
              type="button"
              class="dsp-btn rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/75 hover:text-white"
              onclick={() => {
                showSolution = !showSolution;
              }}
            >
              {showSolution
                ? wikiStore.locale === 'ko'
                  ? '실습 코드 보기'
                  : 'View Starter'
                : wikiStore.locale === 'ko'
                  ? '모범 답안 보기'
                  : 'View Solution'}
            </button>
          {/if}
          <a
            href={SITE_CONFIG.links.codespaces}
            target="_blank"
            rel="noopener noreferrer"
            class="dsp-btn inline-flex items-center gap-1 rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/85 no-underline hover:border-white/25 hover:text-white"
          >
            <span>Codespaces ↗</span>
          </a>
        </div>

        <button
          type="button"
          class={[
            'dsp-btn rounded border px-3 py-1.5 text-xs font-semibold',
            alreadyPassed
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              : 'border-[var(--accent-btn)] bg-[var(--accent-btn)] text-white hover:bg-[var(--accent-btn-hover)]'
          ]}
          onclick={() => manualStore.markLabPassed(lab.id)}
        >
          {alreadyPassed
            ? wikiStore.locale === 'ko'
              ? '✓ 로컬 실습 완료됨'
              : '✓ Marked Complete'
            : wikiStore.locale === 'ko'
              ? '로컬 실행 완료 체크'
              : 'Mark Local Lab Done'}
        </button>
      </div>

      {#if showHint}
        <div class="rounded border border-white/10 border-l-2 border-l-[var(--accent)] bg-white/[0.035] px-3.5 py-2.5 text-[0.875rem] leading-[1.7] text-[var(--ink-body)]">
          {@html renderInlineProse(t(lab.hint, wikiStore.locale))}
        </div>
      {/if}
    </div>
  {/if}
</div>
