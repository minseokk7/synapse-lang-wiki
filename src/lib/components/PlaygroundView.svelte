<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, t } from '../config/site';
  import { PLAYGROUND_PRESETS, type PlaygroundPreset } from '../data/playgroundPresets';
  import { wikiStore } from '../stores/wiki.svelte';
  import {
    DEFAULT_PLAYGROUND_MAX_STEPS,
    decodeCodeFromHash,
    encodeCodeToHash,
    executePlaygroundCode,
    loadPlaygroundEngine,
    type PlaygroundResult
  } from '../utils/wasmPlayground';
  import Footer from './Footer.svelte';

  const PLAYGROUND_UI_CONFIG = {
    tabSpaces: '  ',
    shareResetMs: 2000,
    maxSteps: DEFAULT_PLAYGROUND_MAX_STEPS,
    unknownBuiltinTrapCode: 'E_VM_UNKNOWN_BUILTIN',
    coreUseModules: [
      'std.sanitize',
      'std.island',
      'std.algebra',
      'std.provide',
      'std.prop',
      'std.verify',
      'std.async_rt',
      'std.f128'
    ] as readonly string[],
    dspUiModuleName: 'dsp_ui'
  } as const;

  interface UnknownBuiltinHint {
    readonly missingModules: readonly string[];
    readonly usesDspUi: boolean;
  }

  function extractExternalUseModules(source: string): readonly string[] {
    const found: string[] = [];
    const seen = new Set<string>();
    const usePattern = /^\s*use\s+([A-Za-z_][A-Za-z0-9_.]*)\s*;/gm;
    let match: RegExpExecArray | null = usePattern.exec(source);
    while (match !== null) {
      const mod = match[1];
      if (!PLAYGROUND_UI_CONFIG.coreUseModules.includes(mod) && !seen.has(mod)) {
        seen.add(mod);
        found.push(mod);
      }
      match = usePattern.exec(source);
    }
    return found;
  }

  const PLAYGROUND_SHARED_NOTICE = {
    bannerTitle: {
      ko: '공유 링크 코드 로드됨 · 자동 실행 차단',
      en: 'SHARED LINK LOADED · AUTO-RUN DISABLED'
    },
    bannerBody: {
      ko: 'URL 해시(#code=...)에서 공유 코드를 에디터에 안전하게 불러왔습니다. 의도치 않은 메인 스레드 과부하를 방지하기 위해 자동 실행하지 않았으니, 코드를 먼저 확인한 뒤 「▶ 실행」 버튼을 눌러 직접 실행해 주세요.',
      en: 'Loaded shared code from the URL hash (#code=...) into the editor without auto-running it to protect the browser main thread. Review the code first and click "▶ Run" to execute.'
    },
    consolePending: {
      ko: '공유 링크에서 불러온 코드가 에디터에 로드되었습니다. 내용을 확인한 뒤 상단의 「▶ 실행」 또는 「검증만 (Verify)」 버튼을 눌러 실행해 주세요.',
      en: 'Shared code from the URL has been loaded into the editor. Review the source and click "▶ Run" or "Verify Only" to execute.'
    },
    consoleReady: {
      ko: 'WebAssembly 샌드박스가 준비되었습니다. 「▶ 실행」 또는 「검증만 (Verify)」 버튼을 눌러 코드를 실행하세요.',
      en: 'WebAssembly sandbox is ready. Click "▶ Run" or "Verify Only" to execute.'
    }
  } as const;

  const DEFAULT_PRESET: PlaygroundPreset = PLAYGROUND_PRESETS[0];

  let activePresetId = $state<string>(DEFAULT_PRESET.id);
  let code = $state<string>(DEFAULT_PRESET.code);
  let forbidUnsafe = $state<boolean>(true);
  let leakFail = $state<boolean>(true);

  let engineState = $state<'loading' | 'ready' | 'error'>('loading');
  let engineError = $state<string>('');
  let wasmSizeKb = $state<number>(0);

  let running = $state<boolean>(false);
  let result = $state<PlaygroundResult | null>(null);
  let runError = $state<string>('');

  let shareState = $state<'idle' | 'copied' | 'failed'>('idle');
  let shareTimer: ReturnType<typeof setTimeout> | null = null;
  let sharedFromHash = $state<boolean>(false);
  let pendingSharedRun = $state<boolean>(false);

  let editorEl = $state<HTMLTextAreaElement | null>(null);
  let gutterEl = $state<HTMLDivElement | null>(null);

  let activePreset = $derived<PlaygroundPreset>(
    PLAYGROUND_PRESETS.find((preset) => preset.id === activePresetId) ?? DEFAULT_PRESET
  );

  let lineNumbers = $derived.by<number[]>(() => {
    const count = Math.max(1, code.split('\n').length);
    return Array.from({ length: count }, (_, idx) => idx + 1);
  });

  let byteLength = $derived.by<number>(() => {
    try {
      return new TextEncoder().encode(code).length;
    } catch {
      return code.length;
    }
  });

  let statusKind = $derived.by<'ready' | 'pending' | 'running' | 'ok' | 'diag' | 'trap' | 'error'>(() => {
    if (running) return 'running';
    if (engineState === 'error' || runError) return 'error';
    if (!result) return pendingSharedRun ? 'pending' : 'ready';
    if (result.ok) return 'ok';
    if (result.diagnostics.length > 0) return 'diag';
    if (result.trap) return 'trap';
    return 'error';
  });

  let unknownBuiltinHint = $derived.by<UnknownBuiltinHint | null>(() => {
    if (!result?.trap || result.trap.code !== PLAYGROUND_UI_CONFIG.unknownBuiltinTrapCode) {
      return null;
    }
    const missingModules = extractExternalUseModules(code);
    const usesDspUi =
      missingModules.includes(PLAYGROUND_UI_CONFIG.dspUiModuleName) ||
      result.trap.message.includes('dsp_ui_');
    return { missingModules, usesDspUi };
  });

  async function initEngine(): Promise<boolean> {
    engineState = 'loading';
    engineError = '';
    try {
      const loaded = await loadPlaygroundEngine();
      wasmSizeKb = Math.round(loaded.sizeBytes / 1024);
      engineState = 'ready';
      return true;
    } catch (err) {
      engineState = 'error';
      engineError =
        err instanceof Error
          ? err.message
          : wikiStore.locale === 'ko'
            ? 'WebAssembly 엔진을 초기화하지 못했습니다.'
            : 'Failed to initialize the WebAssembly engine.';
      return false;
    }
  }

  async function runCode(mode: 'run' | 'verify'): Promise<void> {
    if (running) return;
    running = true;
    pendingSharedRun = false;
    runError = '';
    try {
      if (engineState !== 'ready') {
        const ok = await initEngine();
        if (!ok) return;
      }
      result = await executePlaygroundCode(code, {
        mode,
        forbidUnsafe,
        leakFail,
        maxSteps: PLAYGROUND_UI_CONFIG.maxSteps
      });
    } catch (err) {
      runError =
        err instanceof Error
          ? err.message
          : wikiStore.locale === 'ko'
            ? '플레이그라운드 실행 중 알 수 없는 오류가 발생했습니다.'
            : 'Unexpected error while executing code in WebAssembly.';
      result = null;
    } finally {
      running = false;
    }
  }

  function selectPreset(preset: PlaygroundPreset): void {
    activePresetId = preset.id;
    code = preset.code;
    sharedFromHash = false;
    pendingSharedRun = false;
    shareState = 'idle';
    try {
      if (window.location.hash.startsWith('#code=')) {
        window.history.replaceState({ path: '/playground' }, '', '/playground');
      }
    } catch {
      // 히스토리 API 불가 환경 무시
    }
    if (editorEl) {
      editorEl.scrollTop = 0;
      editorEl.scrollLeft = 0;
    }
    if (gutterEl) {
      gutterEl.scrollTop = 0;
    }
    void runCode(preset.defaultMode);
  }

  function resetCode(): void {
    code = activePreset.code;
    sharedFromHash = false;
    pendingSharedRun = false;
    shareState = 'idle';
    try {
      if (window.location.hash.startsWith('#code=')) {
        window.history.replaceState({ path: '/playground' }, '', '/playground');
      }
    } catch {
      // 히스토리 API 불가 환경 무시
    }
    void runCode(activePreset.defaultMode);
  }

  function syncGutterScroll(): void {
    if (editorEl && gutterEl) {
      gutterEl.scrollTop = editorEl.scrollTop;
    }
  }

  function jumpToLine(lineNumber: number): void {
    if (!editorEl) return;
    const lines = code.split('\n');
    const clamped = Math.max(1, Math.min(lineNumber, lines.length));
    let offset = 0;
    for (let i = 0; i < clamped - 1; i += 1) {
      offset += lines[i].length + 1;
    }
    const lineLen = lines[clamped - 1]?.length ?? 0;
    editorEl.focus();
    editorEl.setSelectionRange(offset, offset + lineLen);
    const approxLineHeight = 21.5;
    editorEl.scrollTop = Math.max(0, (clamped - 4) * approxLineHeight);
    syncGutterScroll();
  }

  function handleEditorKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      (event.currentTarget as HTMLTextAreaElement).blur();
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      void runCode(event.shiftKey ? 'verify' : 'run');
      return;
    }

    if (event.key === 'Tab' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.shiftKey) {
        return;
      }
      event.preventDefault();
      const target = event.currentTarget as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const spaces = PLAYGROUND_UI_CONFIG.tabSpaces;
      code = code.slice(0, start) + spaces + code.slice(end);
      queueMicrotask(() => {
        target.setSelectionRange(start + spaces.length, start + spaces.length);
      });
    }
  }

  async function shareUrl(): Promise<void> {
    try {
      const encoded = encodeCodeToHash(code);
      if (!encoded) {
        throw new Error('코드를 URL 해시로 인코딩하지 못했습니다.');
      }
      const nextHash = `#${encoded}`;
      const fullUrl = `${window.location.origin}/playground${nextHash}`;
      try {
        window.history.replaceState({ path: '/playground' }, '', `/playground${nextHash}`);
      } catch {
        // replaceState 불가 환경 무시
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullUrl);
      } else {
        const area = document.createElement('textarea');
        area.value = fullUrl;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      shareState = 'copied';
    } catch {
      shareState = 'failed';
    }

    if (shareTimer) clearTimeout(shareTimer);
    shareTimer = setTimeout(() => {
      shareState = 'idle';
    }, PLAYGROUND_UI_CONFIG.shareResetMs);
  }

  onMount(() => {
    const loadFromHashIfPresent = (): boolean => {
      try {
        const decoded = decodeCodeFromHash(window.location.hash);
        if (decoded !== null && decoded.trim().length > 0) {
          code = decoded;
          sharedFromHash = true;
          pendingSharedRun = true;
          result = null;
          runError = '';
          shareState = 'idle';
          if (editorEl) {
            editorEl.scrollTop = 0;
            editorEl.scrollLeft = 0;
          }
          if (gutterEl) {
            gutterEl.scrollTop = 0;
          }
          return true;
        }
      } catch {
        // 잘못된 해시 무시
      }
      return false;
    };

    const loadedFromHash = loadFromHashIfPresent();

    const onHashChange = () => {
      // 보안: URL 해시(#code=...) 공유 코드는 자동 실행하지 않고 에디터에만 안전하게 복원
      loadFromHashIfPresent();
    };
    window.addEventListener('hashchange', onHashChange);

    void (async () => {
      const ok = await initEngine();
      // 기본 프리셋 최초 진입 시에만 자동 실행하고, 공유 URL 해시 코드는 사용자 확인 후 수동 실행
      if (ok && !loadedFromHash && !pendingSharedRun) {
        await runCode(activePreset.defaultMode);
      }
    })();

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (shareTimer) clearTimeout(shareTimer);
    };
  });
</script>

<main id="main-content" class="min-w-0 flex-1">
  <div class="mx-auto max-w-[1320px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
    <!-- Top Header Band -->
    <header class="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span class="text-[var(--accent-text)]">PLAYGROUND · BROWSER WEBASSEMBLY</span>
          <span class="text-white/25">/</span>
          {#if engineState === 'ready'}
            <span class="tabular inline-flex items-center gap-1.5 rounded border border-[var(--ok)]/35 bg-[var(--ok-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--ok)]">
              <span class="h-1.5 w-1.5 rounded-sm bg-[var(--ok)]" aria-hidden="true"></span>
              WASM READY · {wasmSizeKb} KB
            </span>
          {:else if engineState === 'loading'}
            <span class="rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/65">
              {wikiStore.locale === 'ko' ? 'WASM 엔진 로드 중…' : 'Loading WASM engine…'}
            </span>
          {:else}
            <span class="rounded border border-[var(--err)]/40 bg-[var(--err-tint)] px-2 py-0.5 text-[11px] text-[var(--err)]">
              WASM ERROR
            </span>
          {/if}
        </div>

        <h1 class="m-0 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {wikiStore.locale === 'ko' ? 'Synapse Lang 플레이그라운드' : 'Synapse Lang Playground'}
        </h1>

        <p class="m-0 max-w-[72ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
          {wikiStore.locale === 'ko'
            ? '설치 없이 브라우저 내부 WebAssembly 1.0 엔진에서 Micro-TCB 정적 검증과 세대 격리 힙 샌드박스 VM을 100% 로컬로 실행합니다. 서버 전송 0%.'
            : 'Run Micro-TCB static verification and the generational quarantined-heap sandbox VM 100% locally inside your browser via WebAssembly 1.0 — zero install, zero server round-trip.'}
        </p>

        <p class="m-0 max-w-[76ch] text-xs leading-[1.68] text-[var(--muted)]">
          {wikiStore.locale === 'ko'
            ? '※ 웹 샌드박스는 코어 언어·SMT·OWN-ISLAND·대수적 이펙트·CTFE·provide/scope·std.algebra(8종)·std.prop을 지원합니다. 전체 std/*(68모듈)·외부 패키지(use dsp_ui;)·OS FFI는 로컬 snc CLI 또는 GitHub Codespaces에서 실행하세요.'
            : 'Note: The browser sandbox supports core syntax, SMT, OWN-ISLAND, algebraic effects, CTFE, provide/scope, std.algebra (8 algebras), and std.prop. Full std/* (68 modules), external packages (use dsp_ui;), and OS FFI require the local snc CLI or GitHub Codespaces.'}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <a
          href={SITE_CONFIG.links.codespaces}
          target="_blank"
          rel="noopener noreferrer"
          class="dsp-btn inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-white/90 no-underline hover:border-white/25 hover:bg-white/[0.08]"
        >
          <span>GitHub Codespaces</span>
          <span class="text-[10px] text-white/50" aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          class="dsp-btn inline-flex h-9 items-center rounded-md border border-white/10 bg-transparent px-3 text-xs font-medium text-white/70 hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
          onclick={() => wikiStore.navigatePath('/install')}
        >
          {wikiStore.locale === 'ko' ? 'CLI 설치 →' : 'Install CLI →'}
        </button>
      </div>
    </header>

    <!-- Preset Selector & Action Toolbar -->
    <section
      class="overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)]"
      aria-label={wikiStore.locale === 'ko' ? '플레이그라운드 제어 바' : 'Playground controls'}
    >
      <!-- Row 1: Presets -->
      <div class="border-b border-white/[0.08] px-3.5 py-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="gestalt-sublabel">
            {wikiStore.locale === 'ko'
              ? `실행 프리셋 (${PLAYGROUND_PRESETS.length}종)`
              : `PRESETS (${PLAYGROUND_PRESETS.length})`}
          </span>
          {#if sharedFromHash}
            <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-text)]">
              {wikiStore.locale === 'ko' ? '공유 URL 스니펫 로드됨' : 'Loaded from shared URL'}
            </span>
          {/if}
        </div>

        <div class="mt-2.5 flex flex-wrap gap-1.5" role="tablist" aria-label="Playground presets">
          {#each PLAYGROUND_PRESETS as preset (preset.id)}
            <button
              type="button"
              role="tab"
              aria-selected={!sharedFromHash && activePresetId === preset.id}
              class={[
                'dsp-btn rounded-md border px-3 py-1.5 text-xs',
                !sharedFromHash && activePresetId === preset.id
                  ? 'border-[var(--accent)] bg-[var(--accent-tint)] font-semibold text-white'
                  : 'border-white/10 bg-white/[0.025] text-[var(--ink-secondary)] hover:border-white/20 hover:bg-white/[0.05] hover:text-white'
              ]}
              onclick={() => selectPreset(preset)}
            >
              {t(preset.label, wikiStore.locale)}
            </button>
          {/each}
        </div>

        <p class="mt-2.5 mb-0 text-xs text-[var(--muted)]">
          {#if sharedFromHash}
            {wikiStore.locale === 'ko'
              ? 'URL 해시(#code=...)에서 불러온 공유 스니펫입니다. 코드를 확인한 뒤 「▶ 실행」 버튼을 눌러 실행하거나, 위 프리셋을 클릭해 공식 예제로 전환할 수 있습니다.'
              : 'Loaded custom snippet from URL hash (#code=...). Review the code and click "▶ Run" to execute, or select any preset above to switch back to official examples.'}
          {:else}
            {t(activePreset.description, wikiStore.locale)}
          {/if}
        </p>
      </div>

      <!-- Row 2: Execution Actions, Policy Toggles & Share Controls -->
      <div class="flex flex-wrap items-center justify-between gap-3 bg-white/[0.02] px-3.5 py-2.5">
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={running}
            class="dsp-btn inline-flex h-9 items-center gap-2 rounded-md bg-[var(--accent-btn)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            onclick={() => void runCode('run')}
          >
            <span>
              {running
                ? wikiStore.locale === 'ko'
                  ? '실행 중…'
                  : 'Running…'
                : wikiStore.locale === 'ko'
                  ? '▶ 실행'
                  : '▶ Run'}
            </span>
            <kbd class="hidden rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] text-white/85 sm:inline">
              Ctrl+Enter
            </kbd>
          </button>

          <button
            type="button"
            disabled={running}
            class="dsp-btn inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white/90 hover:border-white/25 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60"
            onclick={() => void runCode('verify')}
          >
            <span>{wikiStore.locale === 'ko' ? '검증만 (Verify)' : 'Verify Only'}</span>
          </button>

          {#if !sharedFromHash && activePreset.fixCode && code !== activePreset.fixCode}
            <button
              type="button"
              disabled={running}
              class="dsp-btn inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--ok)]/40 bg-[var(--ok)]/15 px-3.5 text-xs font-semibold text-[var(--ok)] hover:bg-[var(--ok)]/25 disabled:cursor-not-allowed disabled:opacity-60"
              onclick={() => {
                if (activePreset.fixCode) {
                  code = activePreset.fixCode;
                  void runCode('run');
                }
              }}
            >
              <span>{wikiStore.locale === 'ko' ? '✨ 보안 수정 코드 적용' : '✨ Apply Safe Fix'}</span>
            </button>
          {/if}

          <div class="ml-1 flex flex-wrap items-center gap-3 border-l border-white/10 pl-3">
            <label class="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-white/75 select-none">
              <input
                type="checkbox"
                bind:checked={forbidUnsafe}
                class="h-3.5 w-3.5 accent-[var(--accent)]"
              />
              <span>--forbid-unsafe</span>
            </label>
            <label class="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-white/75 select-none">
              <input
                type="checkbox"
                bind:checked={leakFail}
                class="h-3.5 w-3.5 accent-[var(--accent)]"
              />
              <span>--leak-fail</span>
            </label>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            class={[
              'dsp-btn inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px]',
              shareState === 'copied'
                ? 'border-[var(--ok)]/50 bg-[var(--ok-tint)] text-[var(--ok)]'
                : shareState === 'failed'
                  ? 'border-[var(--err)]/50 bg-[var(--err-tint)] text-[var(--err)]'
                  : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
            ]}
            onclick={() => void shareUrl()}
          >
            {#if shareState === 'copied'}
              ✓ {wikiStore.locale === 'ko' ? '공유 URL 복사됨' : 'Share URL Copied'}
            {:else if shareState === 'failed'}
              {wikiStore.locale === 'ko' ? '복사 실패' : 'Copy Failed'}
            {:else}
              {wikiStore.locale === 'ko' ? '공유 링크 복사' : 'Share URL'}
            {/if}
          </button>

          <button
            type="button"
            class="dsp-btn inline-flex h-8 items-center rounded-md border border-white/10 bg-transparent px-2.5 font-mono text-[11px] text-white/60 hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
            onclick={resetCode}
          >
            {wikiStore.locale === 'ko' ? '초기화' : 'Reset'}
          </button>
        </div>
      </div>
    </section>

    <!-- Shared URL Manual Execution Notice Banner -->
    {#if pendingSharedRun}
      <section
        role="status"
        aria-live="polite"
        class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-4 py-3 text-xs text-white/92"
      >
        <div class="max-w-[76ch] space-y-1">
          <div class="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
            {t(PLAYGROUND_SHARED_NOTICE.bannerTitle, wikiStore.locale)}
          </div>
          <p class="m-0 leading-relaxed text-white/85">
            {t(PLAYGROUND_SHARED_NOTICE.bannerBody, wikiStore.locale)}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={running}
            class="dsp-btn inline-flex h-8 items-center rounded-md bg-[var(--accent-btn)] px-3 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            onclick={() => void runCode('run')}
          >
            {wikiStore.locale === 'ko' ? '▶ 확인 후 실행' : '▶ Confirm & Run'}
          </button>
          <button
            type="button"
            disabled={running}
            class="dsp-btn inline-flex h-8 items-center rounded-md border border-white/15 bg-black/25 px-3 text-xs font-medium text-white/90 hover:border-white/25 hover:bg-black/40 disabled:cursor-not-allowed disabled:opacity-60"
            onclick={() => void runCode('verify')}
          >
            {wikiStore.locale === 'ko' ? '검증만 실행' : 'Verify Only'}
          </button>
        </div>
      </section>
    {/if}

    <!-- Main Split Workspace: Editor (7 cols) + Output Console (5 cols) -->
    <section class="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <!-- Left Pane: Code Editor -->
      <div class="flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)] lg:col-span-7">
        <div class="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-3.5 py-2">
          <div class="flex items-center gap-2 font-mono text-xs">
            <span class="font-semibold text-white/90">main.sn</span>
            <span class="text-white/25">·</span>
            <span class="text-[11px] text-white/50">Synapse Lang</span>
          </div>
          <div class="tabular flex items-center gap-2 font-mono text-[11px] text-white/50">
            <span class="hidden sm:inline">{wikiStore.locale === 'ko' ? 'Esc: 포커스 해제' : 'Esc: exit editor'}</span>
            <span class="hidden text-white/25 sm:inline">·</span>
            <span>{lineNumbers.length} lines</span>
            <span class="text-white/25">·</span>
            <span>{byteLength} B</span>
          </div>
        </div>

        <div class="espresso-screen relative flex h-[400px] min-w-0 bg-[var(--bg-code)] lg:h-[520px]">
          <div
            bind:this={gutterEl}
            aria-hidden="true"
            class="tabular w-11 shrink-0 overflow-hidden border-r border-white/[0.07] bg-[var(--bg-gutter)] py-3.5 pr-2.5 pl-1 text-right font-mono text-[0.875rem] leading-[1.7] text-white/50 select-none"
          >
            {#each lineNumbers as num (num)}
              <div>{num}</div>
            {/each}
          </div>

          <textarea
            bind:this={editorEl}
            bind:value={code}
            onscroll={syncGutterScroll}
            onkeydown={handleEditorKeydown}
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            wrap="off"
            aria-label={wikiStore.locale === 'ko' ? 'Synapse Lang 코드 편집기' : 'Synapse Lang code editor'}
            class="h-full min-w-0 flex-1 resize-none overflow-auto border-0 bg-transparent px-3.5 py-3.5 font-mono text-[0.875rem] leading-[1.7] text-[var(--ink-code)] caret-[var(--accent)] focus:outline-none"
          ></textarea>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[var(--bg-rail)] px-3.5 py-2 font-mono text-[11px] text-[var(--muted)]">
          <span>
            {wikiStore.locale === 'ko'
              ? 'Tab: 2칸 들여쓰기 · Ctrl+Enter: 실행 · Ctrl+Shift+Enter: 검증만'
              : 'Tab: 2 spaces · Ctrl+Enter: Run · Ctrl+Shift+Enter: Verify only'}
          </span>
          <span class="tabular">max_steps = {PLAYGROUND_UI_CONFIG.maxSteps.toLocaleString()}</span>
        </div>
      </div>

      <!-- Right Pane: Verification & Execution Output Console -->
      <div class="flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)] lg:col-span-5">
        <!-- Console Status Header -->
        <div
          class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-3.5 py-2"
          role="status"
          aria-live="polite"
        >
          <div class="flex items-center gap-2">
            {#if statusKind === 'ok'}
              <span class="rounded border border-[var(--ok)]/40 bg-[var(--ok-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ok)]">
                PASSED
              </span>
            {:else if statusKind === 'diag'}
              <span class="rounded border border-[var(--err)]/40 bg-[var(--err-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--err)]">
                DIAGNOSTIC
              </span>
            {:else if statusKind === 'trap'}
              <span class="rounded border border-[var(--err)]/40 bg-[var(--err-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--err)]">
                VM TRAP
              </span>
            {:else if statusKind === 'error'}
              <span class="rounded border border-[var(--err)]/40 bg-[var(--err-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--err)]">
                ERROR
              </span>
            {:else if statusKind === 'running'}
              <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                RUNNING
              </span>
            {:else if statusKind === 'pending'}
              <span class="rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                {wikiStore.locale === 'ko' ? '실행 대기' : 'PENDING RUN'}
              </span>
            {:else}
              <span class="rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-semibold text-white/60">
                READY
              </span>
            {/if}

            {#if result}
              <span class="font-mono text-[11px] uppercase text-white/55">
                {result.mode === 'verify' ? 'VERIFY' : 'RUN'}
              </span>
            {/if}
          </div>

          {#if result}
            <div class="tabular flex items-center gap-2 font-mono text-[11px] text-white/65">
              <span>exit={result.exitCode}</span>
              {#if result.ok && result.mode === 'run'}
                <span class="text-white/25">·</span>
                <span>ret={result.returnValue}</span>
              {/if}
              <span class="text-white/25">·</span>
              <span class="text-white/85">{result.elapsedMs.toFixed(2)} ms</span>
            </div>
          {/if}
        </div>

        <!-- Tabular Telemetry Strip -->
        <div class="grid grid-cols-2 gap-px border-b border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
          <div class="bg-[var(--bg-panel)] px-3 py-2.5">
            <div class="gestalt-sublabel">STEPS</div>
            <div class="tabular mt-0.5 font-mono text-sm font-semibold text-white/92">
              {result ? result.stats.steps.toLocaleString() : '—'}
            </div>
          </div>
          <div class="bg-[var(--bg-panel)] px-3 py-2.5">
            <div class="gestalt-sublabel">ALLOC / FREE</div>
            <div class="tabular mt-0.5 font-mono text-sm font-semibold text-white/92">
              {result ? `${result.stats.allocs} / ${result.stats.frees}` : '—'}
            </div>
          </div>
          <div class="bg-[var(--bg-panel)] px-3 py-2.5">
            <div class="gestalt-sublabel">LIVE BLOCKS</div>
            <div
              class={[
                'tabular mt-0.5 font-mono text-sm font-semibold',
                result
                  ? result.stats.liveBlocks > 0 && !result.ok
                    ? 'text-[var(--err)]'
                    : 'text-[var(--ok)]'
                  : 'text-white/92'
              ]}
            >
              {#if result}
                {result.stats.liveBlocks}
                {#if result.ok && result.stats.liveBlocks > 0}
                  <span class="ml-1 text-[10px] font-normal text-[var(--muted)]">(rodata)</span>
                {/if}
              {:else}
                —
              {/if}
            </div>
          </div>
          <div class="bg-[var(--bg-panel)] px-3 py-2.5">
            <div class="gestalt-sublabel">ISLAND BYTES</div>
            <div class="tabular mt-0.5 font-mono text-sm font-semibold text-white/92">
              {result ? `${result.stats.islandBytes} B` : '—'}
            </div>
          </div>
        </div>

        <!-- Output Body -->
        <div class="espresso-screen flex-1 space-y-4 overflow-y-auto bg-[var(--bg-code)] p-4 lg:max-h-[456px]">
          {#if engineError || runError}
            <div class="rounded-md border border-[var(--err)]/40 bg-[var(--err-tint)] p-3.5 text-xs text-white/90">
              <div class="font-mono font-semibold text-[var(--err)]">
                {wikiStore.locale === 'ko' ? '엔진 오류' : 'Engine Error'}
              </div>
              <p class="mt-1 mb-2 leading-relaxed text-white/80">{engineError || runError}</p>
              <button
                type="button"
                class="dsp-btn rounded border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-white hover:bg-white/[0.12]"
                onclick={() => void runCode('run')}
              >
                {wikiStore.locale === 'ko' ? '다시 시도' : 'Retry'}
              </button>
            </div>
          {/if}

          {#if result}
            <!-- Micro-TCB Diagnostics -->
            {#if result.diagnostics.length > 0}
              <div class="space-y-2.5">
                <div class="gestalt-sublabel font-mono text-[var(--err)]">
                  {wikiStore.locale === 'ko'
                    ? `MICRO-TCB 정적 진단 (${result.diagnostics.length}건)`
                    : `MICRO-TCB DIAGNOSTICS (${result.diagnostics.length})`}
                </div>
                {#each result.diagnostics as diag, idx (`${diag.code}-${diag.line}-${diag.col}-${idx}`)}
                  <div class="rounded-md border border-[var(--err)]/35 bg-[var(--err-tint)] p-3 text-xs">
                    <div class="flex flex-wrap items-center justify-between gap-2 font-mono">
                      <div class="flex items-center gap-2">
                        <span class="rounded bg-[var(--err)]/25 px-1.5 py-0.5 font-semibold text-[var(--err)]">
                          {diag.code}
                        </span>
                        <span class="text-white/75">{diag.id}</span>
                      </div>
                      <button
                        type="button"
                        class="tabular dsp-btn rounded border border-white/15 bg-black/30 px-2 py-0.5 text-[11px] text-white/80 hover:border-white/30 hover:text-white"
                        onclick={() => jumpToLine(diag.line)}
                      >
                        L{diag.line}:{diag.col} ↗
                      </button>
                    </div>
                    <p class="mt-2 mb-0 leading-relaxed text-white/90">{diag.message}</p>
                    {#if diag.fix}
                      <div class="mt-2 rounded border border-white/10 bg-black/35 px-2.5 py-1.5 font-mono text-[11px] text-[var(--ok)]">
                        Fix-It: {diag.fix}
                      </div>
                    {/if}
                  </div>
                {/each}
              </div>
            {/if}

            <!-- Runtime Sandbox Trap -->
            {#if result.trap}
              <div class="space-y-2">
                <div class="gestalt-sublabel font-mono text-[var(--err)]">
                  {wikiStore.locale === 'ko' ? '샌드박스 런타임 트랩' : 'SANDBOX RUNTIME TRAP'}
                </div>
                <div class="rounded-md border border-[var(--err)]/40 bg-[var(--err-tint)] p-3.5 text-xs">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono">
                    <div class="flex items-center gap-2">
                      <span class="rounded bg-[var(--err)]/25 px-1.5 py-0.5 font-semibold text-[var(--err)]">
                        {result.trap.code}
                      </span>
                      <span class="tabular text-white/80">exitCode={result.trap.exitCode}</span>
                    </div>
                    <button
                      type="button"
                      class="tabular dsp-btn rounded border border-white/15 bg-black/30 px-2 py-0.5 text-[11px] text-white/80 hover:border-white/30 hover:text-white"
                      onclick={() => jumpToLine(result!.trap!.line)}
                    >
                      L{result.trap.line} ↗
                    </button>
                  </div>
                  <p class="mt-2 mb-0 leading-relaxed text-white/92">{result.trap.message}</p>

                  {#if result.smtWitness}
                    <div class="tabular mt-2.5 space-y-1 rounded border border-[var(--screen-scope-orange)]/40 bg-[var(--screen-bar)] px-3 py-2 font-mono text-[11px] text-[var(--screen-scope-orange)]">
                      <div>smtWitness: kind={result.smtWitness.kind} · line={result.smtWitness.line} · counterexample={result.smtWitness.counterexample} · bound={result.smtWitness.bound}</div>
                      {#if result.smtWitness.suggestedContract}
                        <div class="text-[var(--ok)]">hint: {result.smtWitness.suggestedContract}</div>
                      {/if}
                    </div>
                  {/if}

                  {#if unknownBuiltinHint}
                    <div class="mt-3 space-y-2 rounded border border-amber-400/30 bg-amber-500/[0.08] p-3 text-[11px] leading-relaxed text-amber-100/95">
                      <div class="font-mono font-semibold text-amber-300">
                        {wikiStore.locale === 'ko'
                          ? '웹 Playground 모듈 로더 안내'
                          : 'Browser Playground Module Scope'}
                      </div>
                      <p class="m-0 text-white/85">
                        {#if unknownBuiltinHint.missingModules.length > 0}
                          {wikiStore.locale === 'ko'
                            ? `브라우저 WASM 샌드박스는 단일 파일 코어 내장 함수만 지원하며, 외부 모듈(${unknownBuiltinHint.missingModules.join(', ')})의 .sn 파일은 자동 로드하지 않습니다. 해당 함수는 로컬 snc CLI 또는 GitHub Codespaces에서 정상 실행됩니다.`
                            : `The browser WASM sandbox supports single-file core builtins only and does not load external .sn modules (${unknownBuiltinHint.missingModules.join(', ')}). Run this code with local snc CLI or GitHub Codespaces.`}
                        {:else}
                          {wikiStore.locale === 'ko'
                            ? '브라우저 WASM 샌드박스는 단일 파일 코어 내장 함수만 지원하며, 전체 std/* 모듈 파일이나 외부 패키지(packages/*)는 로드하지 않습니다. 로컬 snc CLI 또는 GitHub Codespaces에서 실행해 주세요.'
                            : 'The browser WASM sandbox supports single-file core builtins only and does not load full std/* files or external packages (packages/*). Run with local snc CLI or GitHub Codespaces.'}
                        {/if}
                      </p>
                      {#if unknownBuiltinHint.usesDspUi}
                        <pre class="m-0 overflow-x-auto rounded border border-white/10 bg-black/45 p-2 font-mono text-[11px] text-amber-200/95">[dependencies]
std = true
dsp_ui = "packages/synapse-dsp-ui/src"
synapse-dsp-ui = "packages/synapse-dsp-ui/src"</pre>
                      {/if}
                      <div class="flex flex-wrap items-center gap-2 pt-0.5">
                        <a
                          href={SITE_CONFIG.links.codespaces}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="dsp-btn inline-flex items-center gap-1 rounded border border-amber-300/35 bg-black/35 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-200 no-underline hover:bg-black/55"
                        >
                          <span>GitHub Codespaces ↗</span>
                        </a>
                        <button
                          type="button"
                          class="dsp-btn rounded border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[11px] text-white/85 hover:border-white/30 hover:text-white"
                          onclick={() => wikiStore.navigatePath('/install')}
                        >
                          {wikiStore.locale === 'ko' ? '로컬 CLI 설치 →' : 'Install Local CLI →'}
                        </button>
                      </div>
                    </div>
                  {/if}
                </div>
              </div>
            {/if}

            <!-- Standard Output -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="gestalt-sublabel font-mono">
                  {result.mode === 'verify'
                    ? wikiStore.locale === 'ko'
                      ? '검증 결과 (MICRO-TCB)'
                      : 'VERIFICATION SUMMARY'
                    : 'STDOUT'}
                </span>
                <span class="tabular font-mono text-[10px] text-[var(--muted)]">
                  {result.fnCount} fns · {result.stats.engine}
                </span>
              </div>

              {#if result.mode === 'verify' && result.ok}
                <pre class="m-0 overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-[var(--ok)]/30 bg-[var(--ok-tint)] p-3 font-mono text-xs leading-relaxed text-[var(--ok)]">[snc verify] PASSED · {result.fnCount} functions audited · diagnostics=0{forbidUnsafe ? ' · unsafe=0' : ''}</pre>
              {:else if result.stdout.length > 0}
                <pre class="espresso-screen m-0 overflow-x-auto rounded-md border border-white/10 bg-[var(--bg-console)] p-3 font-mono text-[0.8rem] leading-[1.65] text-white/92">{result.stdout}</pre>
              {:else if result.ok}
                <div class="espresso-screen rounded-md border border-white/10 bg-[var(--bg-console)] p-3 font-mono text-xs text-[var(--muted)]">
                  {wikiStore.locale === 'ko'
                    ? '(표준 출력 없음 — 정상 종료 exit=0)'
                    : '(no stdout — exited cleanly with code 0)'}
                </div>
              {/if}
            </div>
          {:else if !engineError && !runError}
            {#if pendingSharedRun}
              <div class="rounded-md border border-[var(--accent-border)] bg-[var(--accent-tint)] p-4 text-xs leading-relaxed text-white/88">
                <div class="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                  {t(PLAYGROUND_SHARED_NOTICE.bannerTitle, wikiStore.locale)}
                </div>
                <p class="mt-1.5 mb-0 text-white/80">
                  {t(PLAYGROUND_SHARED_NOTICE.consolePending, wikiStore.locale)}
                </p>
              </div>
            {:else if engineState === 'ready'}
              <div class="espresso-screen rounded-md border border-white/10 bg-[var(--bg-console)] p-4 font-mono text-xs text-white/60">
                {t(PLAYGROUND_SHARED_NOTICE.consoleReady, wikiStore.locale)}
              </div>
            {:else}
              <div class="espresso-screen rounded-md border border-white/10 bg-[var(--bg-console)] p-4 font-mono text-xs text-[var(--muted)]">
                {wikiStore.locale === 'ko'
                  ? 'WebAssembly 샌드박스 초기화 중…'
                  : 'Initializing WebAssembly sandbox…'}
              </div>
            {/if}
          {/if}
        </div>
      </div>
    </section>

    <!-- Zero-Install Execution Paths Comparison -->
    <section class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class="rounded-lg border border-[var(--accent-border)] bg-[var(--bg-panel)] p-5">
        <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">01 · BROWSER WASM (ACTIVE)</div>
        <h2 class="mt-1.5 mb-2 text-sm font-semibold text-white/95">
          {wikiStore.locale === 'ko' ? '설치 0% 클라이언트 플레이그라운드' : 'Zero-Install Browser WASM'}
        </h2>
        <p class="m-0 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {wikiStore.locale === 'ko'
            ? '정적 `.wasm` 바이너리를 브라우저에 직접 로드해 문법·이펙트·SMT 계약·OWN-ISLAND·격리 힙 UAF/누수 탐지를 즉시 체험합니다. 서버 비용·지연 0%.'
            : 'Loads a standalone `.wasm` module directly in-browser to test syntax, effects, SMT contracts, OWN-ISLAND, and quarantined heap UAF/leak detection with zero server calls.'}
        </p>
      </div>

      <div class="flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--ok)]">02 · CLOUD DEVCONTAINER</div>
          <h2 class="mt-1.5 mb-2 text-sm font-semibold text-white/95">
            {wikiStore.locale === 'ko' ? 'GitHub Codespaces (풀 CLI · LSP)' : 'GitHub Codespaces (Full CLI & LSP)'}
          </h2>
          <p class="m-0 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {wikiStore.locale === 'ko'
              ? '브라우저 VS Code 환경에서 `snc`가 자동 설치된 컨테이너를 1클릭으로 열어 AOT 네이티브 빌드, 다중 파일 프로젝트, `snc lsp`/`snc dap`까지 모두 실행합니다.'
              : 'Launch a pre-configured browser VS Code container with `snc` installed automatically for full native AOT builds, multi-file repos, and `snc lsp`/`snc dap`.'}
          </p>
        </div>
        <div class="mt-4">
          <a
            href={SITE_CONFIG.links.codespaces}
            target="_blank"
            rel="noopener noreferrer"
            class="dsp-btn inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] no-underline hover:underline"
          >
            <span>{wikiStore.locale === 'ko' ? 'Codespaces에서 열기' : 'Open in Codespaces'}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div class="flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
        <div>
          <div class="gestalt-sublabel font-mono text-white/60">03 · LOCAL SINGLE BINARY</div>
          <h2 class="mt-1.5 mb-2 text-sm font-semibold text-white/95">
            {wikiStore.locale === 'ko' ? '로컬 0-의존성 CLI (bunx / 1-Line)' : 'Local Zero-Dep CLI (bunx / 1-Line)'}
          </h2>
          <p class="m-0 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {wikiStore.locale === 'ko'
              ? '`bunx synapse-lang eval "21 * 2"`로 즉시 실행하거나 2 MB 단일 바이너리를 설치해 AVX2/FMA3·SSE2·ARM64 네이티브 성능과 6.5 KB 출력물을 빌드합니다.'
              : 'Run immediately via `bunx synapse-lang eval "21 * 2"` or install the 2 MB single binary for full AVX2/FMA3, SSE2, and ARM64 native AOT performance.'}
          </p>
        </div>
        <div class="mt-4">
          <button
            type="button"
            class="dsp-btn inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
            onclick={() => wikiStore.navigatePath('/install')}
          >
            <span>{wikiStore.locale === 'ko' ? '설치 방법 보기 →' : 'View Install Guide →'}</span>
          </button>
        </div>
      </div>
    </section>
  </div>

  <Footer />
</main>
