<script lang="ts">
  import { onMount } from 'svelte';
  import {
    COMPILE_PIPELINE_STAGES,
    HOME_KPI_METRICS,
    HOME_MOTION_CONFIG
  } from '../config/homeMotion';
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText } from '../types/wiki';
  import { sanitizeHighlightedCode, renderInlineProse } from '../utils/snHighlight';
  import {
    encodeCodeToHash,
    executePlaygroundCode,
    type PlaygroundResult
  } from '../utils/wasmPlayground';
  import Footer from './Footer.svelte';
  import ChronographRace from './home/ChronographRace.svelte';
  import OwnIslandLab from './home/OwnIslandLab.svelte';
  import ScopeMeter from './home/ScopeMeter.svelte';
  import SiliconDieXray from './home/SiliconDieXray.svelte';

  type InstallTab = 'win' | 'linux' | 'bun' | 'scoop';
  type DemoTab = 'dual' | 'island' | 'safety' | 'dsp';

  const INSTALL_SNIPPETS: Record<InstallTab, { label: string; cmd: string }> = {
    win: {
      label: 'Windows',
      cmd: `irm ${SITE_CONFIG.links.installPs1} | iex`
    },
    linux: {
      label: 'Linux x64',
      cmd: `curl -fsSL ${SITE_CONFIG.links.installSh} | sh`
    },
    bun: {
      label: 'Bun / npm',
      cmd: 'bun add -g synapse-lang'
    },
    scoop: {
      label: 'Scoop',
      cmd: `scoop install ${SITE_CONFIG.links.scoopManifest}`
    }
  };

  const HERO_DEMOS: Record<
    DemoTab,
    {
      label: LocalizedText;
      filename: string;
      cmd: string;
      output: string;
      docSlug: string;
      wasmMode: 'run' | 'verify';
      code: string;
    }
  > = {
    dual: {
      label: { ko: '01 AOT+VM', en: '01 AOT+VM' },
      filename: 'dual_engine.sn',
      cmd: 'snc run dual_engine.sn --vm  |  snc build dual_engine.sn --release',
      output: '42  ·  AOT & VM bit-identical · O(1) TCO',
      docSlug: 'vm-interpreter',
      wasmMode: 'run',
      code: `fn tail_sum(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  return tail_sum(n - 1, acc + n); // O(1) TCO (AOT + VM)
}

pub fn main() -> i64 effects { io, mem } {
  let scale = 10;
  let add_scaled = |x| x * scale + 2;
  assert(tail_sum(500, 0) == 125250);
  print_i64(add_scaled(4)); // 42
  return 0;
}`
    },
    island: {
      label: { ko: '02 ISLAND', en: '02 ISLAND' },
      filename: 'island_freeze.sn',
      cmd: 'snc run island_freeze.sn --release',
      output: '600  ·  0B header · O(1) drop · leaks=0',
      docSlug: 'own-island',
      wasmMode: 'run',
      code: `use std.island;

pub fn main() -> i64 effects { io, mem } {
  let isl = island_new(8192);
  let a = island_alloc(isl, 16); // SSA inline bump fast-path
  let b = island_alloc(isl, 16);
  mem_set_i64(a, 0, 250);
  mem_set_i64(b, 0, 350);

  freeze(isl); // Tier 4: immutable zero-copy cross-thread share
  print_i64(mem_get_i64(a, 0) + mem_get_i64(b, 0));
  island_drop(isl); // O(1) bulk reclaim
  return 0;
}`
    },
    safety: {
      label: { ko: '03 SMT', en: '03 SMT' },
      filename: 'verified_api.sn',
      cmd: 'snc verify verified_api.sn --strict --forbid-unsafe',
      output: '42  ·  [snc verify] PASSED · smt=0 · unsafe=0',
      docSlug: 'effects-contracts',
      wasmMode: 'run',
      code: `use std.sanitize;

fn bounded_div(n: i64, d: i64) -> i64
  requires { n >= 0 && d > 0 }
  ensures { result >= 0 && result <= n }
  effects { pure }
{
  return n / d; // 3-Hop SMT proved: zero runtime div-guard
}

fn handler(raw: Tainted<i64>, key: Secret<i64>) -> i64 effects { io } {
  let safe: Trusted<i64> = sanitize_i32(raw, 1, 100);
  print_i64(bounded_div(safe * 42, 1)); // E82 prevents logging key
  return 0;
}

pub fn main() -> i64 effects { io } {
  return handler(1, 987654321);
}`
    },
    dsp: {
      label: { ko: '04 DSP', en: '04 DSP' },
      filename: 'audio_console.sn',
      cmd: 'snc verify audio_console.sn --strict --forbid-unsafe',
      output: '48kHz < 50 µs/block · 0 MB WebView · 0-alloc Q16.16',
      docSlug: 'zero-webview-ui',
      wasmMode: 'verify',
      code: `use std.snn_dsp;
use std.ui_dom;
use dsp_ui;

pub fn audio_block(det: i64, pcm: i64, ring: i64) -> i64 effects { mem } {
  // 48kHz 128-sample zero-alloc deterministic Q16.16 SNN gate
  snn_dsp_process_gate_inplace(det, pcm, 128, 0);
  let gain = (snn_dsp_get_gate_gain_q16(det) * 1000) / 65536;
  return ring_try_push(ring, dsp_meter_pack(gain, gain));
}`
    }
  };

  const USE_CASES: readonly {
    title: LocalizedText;
    stack: string;
    desc: LocalizedText;
    path: string;
  }[] = [
    {
      title: { ko: '초경량 CLI · 서버 · Docker scratch', en: 'Ultra-Light CLI, Servers & Scratch Containers' },
      stack: 'ELF64 Static PIE · std.net · std.json',
      desc: {
        ko: '외부 libc 0%의 수 KB~2 MB 단일 정적 바이너리로 `FROM scratch` 컨테이너와 크로스 플랫폼 CLI를 즉시 배포합니다.',
        en: 'Ship zero-libc static binaries directly into `FROM scratch` containers and instant cross-platform CLIs.'
      },
      path: '/docs/cross-compile-deploy'
    },
    {
      title: { ko: '실시간 오디오 DSP & 엣지 ARM64', en: 'Real-Time Audio DSP & Edge ARM64' },
      stack: 'std.snn_dsp · f64_fma · ARM64 NEON',
      desc: {
        ko: '48kHz / 128-샘플 블록당 < 50 µs, 무할당 Q16.16 결정론 추론으로 오디오 플러그인과 Raspberry Pi 엣지를 구동합니다.',
        en: 'Hit < 50 µs per 48kHz 128-sample block with zero-alloc deterministic Q16.16 inference on x64 and Raspberry Pi.'
      },
      path: '/docs/snn-dsp'
    },
    {
      title: { ko: '네이티브 데스크톱 & WASM UI', en: 'Native Desktop & WASM UI' },
      stack: 'std.ui_* · dsp_ui · --target wasm',
      desc: {
        ko: 'HTML/CSS 선언형 UI를 OpenGL 3.3 / AVX2 SW로 직접 그리거나 Tauri v2 / WebAssembly 호스트에 연결합니다.',
        en: 'Render declarative HTML/CSS via OpenGL 3.3 / AVX2 software rasterizer or bridge into Tauri v2 and WASM.'
      },
      path: '/examples'
    },
    {
      title: { ko: 'AI 에이전트 샌드박스 & 스크립팅', en: 'AI Agent Sandbox & Instant Scripting' },
      stack: '--vm · --sandbox · snc vm-rpc',
      desc: {
        ko: 'UAF/Double-Free/OOB/Leak 감시, 이펙트 비트마스크, 스텝 상한, NDJSON 워커로 비신뢰 코드를 안전하게 실행합니다.',
        en: 'Execute untrusted or AI-generated code safely under generational heap guards, effect masks, step caps, and NDJSON RPC.'
      },
      path: '/docs/vm-interpreter'
    }
  ];

  const VERIFY_BADGES: readonly { label: LocalizedText; status: string }[] = [
    { label: { ko: '4-Way 고정점 (Win & Linux)', en: '4-Way Fixed Point (Win & Linux)' }, status: 'PASS' },
    { label: { ko: '5-모드 차등 퍼저', en: '5-Mode Diff Fuzzer' }, status: '500/500' },
    { label: { ko: '프로덕션 VM · 샌드박스 게이트', en: 'Prod VM & Sandbox Gate' }, status: 'PASS' },
    { label: { ko: '--cpu sse2 무-VEX 감사', en: '--cpu sse2 Zero-VEX Audit' }, status: '0 VEX' }
  ];

  let installTab = $state<InstallTab>('win');
  let demoTab = $state<DemoTab>('dual');
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | null = null;

  // Integrated Hero WASM + Scope Meter state
  let wasmRunning = $state(false);
  let wasmResult = $state<PlaygroundResult | null>(null);
  let wasmError = $state<string | null>(null);
  let wasmTabKey = $state<DemoTab>('dual');
  let scopeBurstNonce = $state(0);
  let scopeStatusText = $state<string>(
    wikiStore.locale === 'ko' ? 'IDLE · 실행 시 스파이크 반응' : 'IDLE · Press Run WASM to trigger'
  );
  let scopeStatusOk = $state(false);

  // KPI 1-shot count-up
  let kpiSectionEl = $state<HTMLElement | null>(null);
  let kpiActive = $state(false);
  let kpiProgress = $state(0);

  // Compile Pipeline Stage selector
  let activePipelineIdx = $state(0);

  let activeDemo = $derived(HERO_DEMOS[demoTab]);
  let sanitizedDemoHtml = $derived(sanitizeHighlightedCode(activeDemo.code, 'sn'));
  let activePipelineStage = $derived(COMPILE_PIPELINE_STAGES[activePipelineIdx]);

  function formatKpiValue(metricIndex: number): string {
    const m = HOME_KPI_METRICS[metricIndex];
    const current = m.targetValue * kpiProgress;
    const formatted =
      m.decimals > 0 ? current.toFixed(m.decimals) : String(Math.round(current));
    return `${formatted}${m.suffix}`;
  }

  function startKpiCountUp(instant = false): void {
    kpiActive = true;
    if (instant) {
      kpiProgress = 1;
      return;
    }
    const start = performance.now();
    const duration = HOME_MOTION_CONFIG.kpiCountDurationMs;
    const tick = (now: number) => {
      const elapsed = now - start;
      const tNorm = Math.min(1, elapsed / duration);
      kpiProgress = 1 - Math.pow(1 - tNorm, 3);
      if (tNorm < 1) {
        requestAnimationFrame(tick);
      } else {
        kpiProgress = 1;
      }
    };
    requestAnimationFrame(tick);
  }

  function triggerScope(label: string, ok = true): void {
    scopeBurstNonce += 1;
    scopeStatusText = label;
    scopeStatusOk = ok;
  }

  function selectDemoTab(tab: DemoTab): void {
    demoTab = tab;
    if (wasmTabKey !== tab) {
      wasmResult = null;
      wasmError = null;
      wasmTabKey = tab;
      scopeStatusText =
        wikiStore.locale === 'ko' ? 'READY · WASM 실행 대기' : 'READY · Press Run WASM';
      scopeStatusOk = false;
    }
  }

  async function runHeroWasm(): Promise<void> {
    if (wasmRunning) return;
    const tab = demoTab;
    const demo = HERO_DEMOS[tab];
    wasmRunning = true;
    wasmError = null;
    wasmTabKey = tab;

    try {
      const res = await executePlaygroundCode(demo.code, {
        mode: demo.wasmMode,
        forbidUnsafe: true,
        leakFail: true,
        maxSteps: HOME_MOTION_CONFIG.heroWasmMaxSteps
      });
      if (demoTab === tab) {
        wasmResult = res;
        if (res.ok) {
          const summary =
            res.mode === 'verify'
              ? `TRIG · ${res.elapsedMs}ms · VERIFY PASSED`
              : `TRIG · ${res.elapsedMs}ms · out=${res.stdout.trim() || '0'} · leaks=${res.stats.liveBlocks}`;
          triggerScope(summary, true);
        } else {
          triggerScope('TRAP · DIAGNOSTIC BLOCKED', false);
        }
      }
    } catch (err) {
      if (demoTab === tab) {
        wasmResult = null;
        wasmError =
          err instanceof Error && err.message
            ? err.message
            : wikiStore.locale === 'ko'
              ? '브라우저 WASM 엔진 실행 중 오류가 발생했습니다.'
              : 'Failed to execute inside the browser WASM engine.';
        triggerScope('ERR · WASM ENGINE', false);
      }
    } finally {
      wasmRunning = false;
    }
  }

  function openDemoInPlayground(): void {
    const encoded = encodeCodeToHash(activeDemo.code);
    if (encoded) {
      wikiStore.navigatePath(`/playground#${encoded}`);
    } else {
      wikiStore.navigatePath('/playground');
    }
  }

  onMount(() => {
    try {
      const ua = navigator.userAgent.toLowerCase();
      if (ua.includes('linux') && !ua.includes('android')) {
        installTab = 'linux';
      } else if (ua.includes('mac')) {
        installTab = 'bun';
      }
    } catch {
      // OS 감지 불가 환경은 기본 Windows 탭 유지
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      startKpiCountUp(true);
      return () => {
        if (copyTimer) clearTimeout(copyTimer);
      };
    }

    let obs: IntersectionObserver | null = null;
    if (kpiSectionEl) {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            startKpiCountUp(false);
            obs?.disconnect();
          }
        },
        { threshold: HOME_MOTION_CONFIG.kpiObserverThreshold }
      );
      obs.observe(kpiSectionEl);
    }

    return () => {
      obs?.disconnect();
      if (copyTimer) clearTimeout(copyTimer);
    };
  });

  async function copyInstallCmd(): Promise<void> {
    const text = INSTALL_SNIPPETS[installTab].cmd;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      copied = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, HOME_MOTION_CONFIG.copyFeedbackMs);
    } catch {
      copied = false;
    }
  }
</script>

<main id="main-content" class="min-w-0 flex-1">
  <!-- RACK 00: Swiss-Braun Monolith Hero + Integrated Espresso Hardware Console -->
  <section class="braun-grid-bg border-b border-[var(--border-fg)]">
    <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 lg:py-16">
      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Left 6 cols: Identity, Value Prop, CTAs, 1-Line Install -->
        <div class="space-y-6 lg:col-span-6">
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span class="font-bold tracking-wider text-[var(--accent-text)]">
              RACK 00 // ZERO-DEP SELF-HOSTING
            </span>
            <span class="rounded-[3px] border border-[var(--ok)]/40 bg-[var(--ok-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ok)]">
              4-WAY FIXED POINT
            </span>
          </div>

          <h1 class="m-0 text-3xl font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[2.85rem] sm:leading-[1.12]">
            {#if wikiStore.locale === 'ko'}
              외부 툴체인 없는<br />
              <span class="text-[var(--accent-text)]">2.08 MiB</span> AOT + VM<br />
              시스템 프로그래밍 언어
            {:else}
              Zero-dependency<br />
              <span class="text-[var(--accent-text)]">2.08 MiB</span> AOT + VM<br />
              systems language
            {/if}
          </h1>

          <p class="m-0 max-w-[54ch] text-[0.98rem] leading-[1.76] text-[var(--ink-secondary)]">
            {t(UI_LABELS.homeTagline, wikiStore.locale)}
          </p>

          <!-- Primary CTA Cluster (WCAG AA >= 5.1:1) -->
          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              class="dsp-btn on-accent inline-flex h-10 items-center gap-2 rounded-[3px] bg-[var(--accent-btn)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)]"
              onclick={() => wikiStore.navigateLearn()}
            >
              <span>{wikiStore.locale === 'ko' ? '학습 매뉴얼 시작' : 'Start Learning Manual'}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center gap-2 rounded-[3px] border border-[var(--rule)] bg-[var(--bg-panel)] px-4 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--bg-panel-hover)]"
              onclick={() => wikiStore.navigatePath('/playground')}
            >
              <span class="h-1.5 w-1.5 rounded-sm bg-[var(--ok)]" aria-hidden="true"></span>
              <span>{wikiStore.locale === 'ko' ? '브라우저에서 실행' : 'Try in Browser'}</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center rounded-[3px] border border-[var(--border-fg)] bg-transparent px-4 text-sm font-medium text-[var(--ink-secondary)] hover:border-[var(--rule)] hover:bg-[var(--bg-panel)] hover:text-[var(--ink)]"
              onclick={() => wikiStore.navigatePath('/install')}
            >
              {t(UI_LABELS.homeInstallBtn, wikiStore.locale)}
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center rounded-[3px] px-3 text-sm font-medium text-[var(--muted)] hover:bg-[var(--bg-panel)] hover:text-[var(--ink)]"
              onclick={() => wikiStore.navigate('overview')}
            >
              {t(UI_LABELS.homeDocsBtn, wikiStore.locale)}
            </button>
          </div>

          <!-- Compact 1-Line Install Deck (Espresso Inset) -->
          <div class="overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--bg-panel)]">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-fg)] bg-[var(--bg-rail)] px-3.5 py-2">
              <span class="gestalt-sublabel">{t(UI_LABELS.homeInstallLabel, wikiStore.locale)}</span>
              <div class="inline-flex flex-wrap gap-1">
                {#each (['win', 'linux', 'bun', 'scoop'] as const) as tab (tab)}
                  <button
                    type="button"
                    class={[
                      'dsp-btn rounded-[2px] px-2 py-0.5 font-mono text-[11px]',
                      installTab === tab
                        ? 'bg-[var(--rule)] font-semibold text-[var(--bg)]'
                        : 'text-[var(--muted)] hover:bg-[var(--bg-panel-hover)] hover:text-[var(--ink)]'
                    ]}
                    onclick={() => {
                      installTab = tab;
                      copied = false;
                    }}
                  >
                    {INSTALL_SNIPPETS[tab].label}
                  </button>
                {/each}
              </div>
            </div>

            <div class="espresso-screen flex items-center justify-between gap-3 px-3.5 py-3">
              <code class="overflow-x-auto whitespace-nowrap text-[0.82rem] text-[var(--screen-ink)]">
                {INSTALL_SNIPPETS[installTab].cmd}
              </code>
              <button
                type="button"
                class={[
                  'dsp-btn shrink-0 rounded-[3px] border border-[var(--screen-line)] bg-[var(--screen-bar)] px-2.5 py-1 font-mono text-[11px] hover:border-[var(--screen-scope-orange)]',
                  copied ? 'border-[var(--screen-scope-green)] text-[var(--screen-scope-green)]' : 'text-[var(--screen-ink)]'
                ]}
                onclick={copyInstallCmd}
              >
                {copied
                  ? `✓ ${t(UI_LABELS.copied, wikiStore.locale)}`
                  : t(UI_LABELS.copy, wikiStore.locale)}
              </button>
            </div>
          </div>
        </div>

        <!-- Right 6 cols: Unified Espresso Hardware Console (Tabs + Integrated Scope Meter + Code + Live WASM Output) -->
        <div class="lg:col-span-6">
          <div class="espresso-screen braun-chassis-frame overflow-hidden border border-[var(--rule)]">
            <!-- Console Header Tabs + 1-Click Live WASM Runner -->
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--screen-line)] bg-[var(--screen-bar)] px-3 py-2">
              <div class="inline-flex flex-wrap gap-1" role="tablist" aria-label="Synapse code previews">
                {#each (['dual', 'island', 'safety', 'dsp'] as const) as tab (tab)}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={demoTab === tab}
                    class={[
                      'dsp-btn rounded-[2px] px-2.5 py-1 font-mono text-[11px]',
                      demoTab === tab
                        ? 'on-accent bg-[var(--accent-btn)] font-semibold text-white'
                        : 'text-[var(--screen-muted)] hover:bg-white/[0.06] hover:text-[var(--screen-ink)]'
                    ]}
                    onclick={() => selectDemoTab(tab)}
                  >
                    {t(HERO_DEMOS[tab].label, wikiStore.locale)}
                  </button>
                {/each}
              </div>

              <div class="flex items-center gap-2">
                <span class="hidden font-mono text-[11px] text-[var(--screen-muted)] sm:inline">
                  {activeDemo.filename}
                </span>
                <button
                  type="button"
                  disabled={wasmRunning}
                  class="dsp-btn on-accent inline-flex h-7 items-center gap-1.5 rounded-[3px] bg-[var(--accent-btn)] px-2.5 font-mono text-[11px] font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                  onclick={() => void runHeroWasm()}
                >
                  {#if wasmRunning}
                    <span>{wikiStore.locale === 'ko' ? '실행 중…' : 'Running…'}</span>
                  {:else if activeDemo.wasmMode === 'verify'}
                    <span>✓ {wikiStore.locale === 'ko' ? 'WASM 검증' : 'Verify WASM'}</span>
                  {:else}
                    <span>▶ {wikiStore.locale === 'ko' ? 'WASM 실행' : 'Run WASM'}</span>
                  {/if}
                </button>
              </div>
            </div>

            <!-- Built-in 48kHz Oscilloscope Telemetry Meter (Unified inside Hardware Console) -->
            <ScopeMeter
              statusText={scopeStatusText}
              burstNonce={scopeBurstNonce}
              statusOk={scopeStatusOk}
            />

            <!-- Code Screen -->
            <pre class="m-0 overflow-x-auto bg-[var(--screen-bg)] px-4 py-4 font-mono text-[0.86rem] leading-[1.7] text-[var(--screen-ink)]"><code>{@html sanitizedDemoHtml}</code></pre>

            <!-- Terminal Output Strip -->
            {#key `${demoTab}-${wasmResult?.elapsedMs ?? 'idle'}-${wasmError ?? ''}`}
              <div class="hero-terminal-reveal space-y-1.5 border-t border-[var(--screen-line)] bg-[var(--screen-bar)] px-4 py-3 font-mono text-[11px]">
                <div class="flex items-center justify-between gap-2 text-[var(--screen-muted)]">
                  <span class="truncate">$ {activeDemo.cmd}</span>
                  <div class="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      class="dsp-btn text-[var(--screen-ink)] hover:underline"
                      onclick={openDemoInPlayground}
                    >
                      {wikiStore.locale === 'ko' ? '에디터 ↗' : 'Editor ↗'}
                    </button>
                    <button
                      type="button"
                      class="dsp-btn text-[var(--screen-scope-orange)] hover:underline"
                      onclick={() => wikiStore.navigate(activeDemo.docSlug)}
                    >
                      {wikiStore.locale === 'ko' ? '문서 →' : 'Docs →'}
                    </button>
                  </div>
                </div>

                {#if wasmError}
                  <div class="text-[var(--err)]">! {wasmError}</div>
                {:else if wasmResult}
                  {#if wasmResult.ok}
                    <div class="tabular flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--screen-scope-green)]">
                      <span class="rounded-[2px] border border-[var(--screen-scope-green)]/40 bg-[var(--ok-tint)] px-1.5 py-0.5 text-[10px] font-semibold">
                        LIVE WASM · {wasmResult.elapsedMs}ms
                      </span>
                      {#if wasmResult.mode === 'verify'}
                        <span>
                          [snc verify] PASSED · {wasmResult.fnCount} fns · unsafe=0 · smt=0
                        </span>
                      {:else}
                        <span>
                          stdout: {wasmResult.stdout.trim() || '(exit=0)'} · steps={wasmResult.stats.steps.toLocaleString()} · leaks={wasmResult.stats.liveBlocks}
                        </span>
                      {/if}
                    </div>
                  {:else}
                    <div class="text-[var(--err)]">
                      ! {wasmResult.trap?.message ?? wasmResult.diagnostics[0]?.message ?? 'WASM execution failed'}
                    </div>
                  {/if}
                {:else}
                  <div class="tabular text-[var(--screen-scope-green)]">→ {activeDemo.output}</div>
                {/if}
              </div>
            {/key}
          </div>
        </div>
      </div>

      <!-- Swiss Numbered Spec Datasheet Strip (1-Shot Count-Up) -->
      <div
        bind:this={kpiSectionEl}
        class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--border-fg)] md:grid-cols-4"
      >
        {#each HOME_KPI_METRICS as item, idx (item.id)}
          <div class="relative flex flex-col justify-between bg-[var(--bg-panel)] px-4 py-4">
            <div
              class={[
                'kpi-signal-bar absolute inset-x-0 top-0 h-[2px]',
                item.ok ? 'bg-[var(--ok)]' : 'bg-[var(--accent)]'
              ]}
              data-active={kpiActive ? 'true' : 'false'}
              style={`transition-delay: ${idx * HOME_MOTION_CONFIG.staggerStepMs}ms;`}
              aria-hidden="true"
            ></div>
            <div class="font-mono text-[11px] font-bold text-[var(--accent-text)]">
              {item.figCode} // {t(item.label, wikiStore.locale)}
            </div>
            <div
              class={[
                'tabular mt-2 font-mono text-2xl font-bold tracking-tight',
                item.ok ? 'text-[var(--ok)]' : 'text-[var(--ink)]'
              ]}
            >
              {formatKpiValue(idx)}
            </div>
            <div class="tabular mt-1 text-xs leading-relaxed text-[var(--muted)]">
              {t(item.detail, wikiStore.locale)}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- RACK 01: Silicon Die X-Ray (2.08 MiB Single Binary Schematic) -->
  <SiliconDieXray />

  <!-- RACK 02: OWN-ISLAND 5-Tier Interactive Memory Bench -->
  <OwnIslandLab onGuardEvent={(msg) => triggerScope(msg, false)} />

  <!-- RACK 03: Wide 8-Language Chronograph Track (Time ms <-> Size KB + Replay) -->
  <ChronographRace />

  <!-- RACK 04: Compile Pipeline Strip + Use Cases + Verification Status -->
  <section class="braun-crosshair">
    <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
      <!-- Interactive 4-Stage Compile Pipeline -->
      <div class="mb-10">
        <div class="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
              RACK 04 // SIGNAL PIPELINE &amp; USE CASES
            </div>
            <h2 class="mt-1.5 mb-0 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
              {wikiStore.locale === 'ko'
                ? '단일 소스에서 검증·기계어·VM까지'
                : 'From Source to Proof, Machine Code & VM'}
            </h2>
          </div>
          <button
            type="button"
            class="dsp-btn rounded-[3px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]"
            onclick={() => wikiStore.navigatePath('/examples')}
          >
            {wikiStore.locale === 'ko' ? '실전 코드 쇼케이스 7종 →' : 'Browse 7 Examples →'}
          </button>
        </div>

        <div class="rounded-[4px] border border-[var(--rule)] bg-[var(--bg-panel)] p-4">
          <div
            class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label={wikiStore.locale === 'ko' ? '컴파일 파이프라인 단계' : 'Compile pipeline stages'}
          >
            {#each COMPILE_PIPELINE_STAGES as stage, sIdx (stage.id)}
              <button
                type="button"
                role="tab"
                aria-selected={activePipelineIdx === sIdx}
                class={[
                  'dsp-btn flex flex-col items-start rounded-[3px] border px-3.5 py-2.5 text-left',
                  activePipelineIdx === sIdx
                    ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--ink)]'
                    : 'border-[var(--border-aux)] bg-[var(--bg-rail)] text-[var(--ink-secondary)] hover:border-[var(--border-fg)] hover:bg-[var(--bg-panel-hover)]'
                ]}
                onclick={() => {
                  activePipelineIdx = sIdx;
                }}
              >
                <div class="flex w-full items-center justify-between font-mono text-[11px]">
                  <span class={activePipelineIdx === sIdx ? 'font-bold text-[var(--accent-text)]' : 'text-[var(--muted)]'}>
                    STAGE {stage.stepNo}
                  </span>
                  <span class="font-mono text-[11px] text-[var(--muted)]" aria-hidden="true">
                    {sIdx < COMPILE_PIPELINE_STAGES.length - 1 ? '→' : '●'}
                  </span>
                </div>
                <div class="mt-1 text-xs font-bold text-[var(--ink)]">
                  {t(stage.label, wikiStore.locale)}
                </div>
                <div class="mt-0.5 w-full truncate font-mono text-[11px] text-[var(--muted)]">
                  {stage.sub}
                </div>
              </button>
            {/each}
          </div>

          <div class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-aux)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <div class="flex items-center gap-2">
              <span class="shrink-0 rounded-[2px] border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-text)]">
                {activePipelineStage.stepNo}
              </span>
              <span>{t(activePipelineStage.detail, wikiStore.locale)}</span>
            </div>
            <a
              href={activePipelineStage.docSlug === 'benchmarks' ? '/benchmarks' : `/docs/${activePipelineStage.docSlug}`}
              class="shrink-0 font-mono text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
              onclick={(e) => {
                e.preventDefault();
                if (activePipelineStage.docSlug === 'benchmarks') {
                  wikiStore.navigatePath('/benchmarks');
                } else {
                  wikiStore.navigate(activePipelineStage.docSlug);
                }
              }}
            >
              {wikiStore.locale === 'ko' ? '가이드 →' : 'Guide →'}
            </a>
          </div>
        </div>
      </div>

      <!-- Use-Case Matrix -->
      <div class="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--border-fg)] sm:grid-cols-2 lg:grid-cols-4">
        {#each USE_CASES as item, idx (idx)}
          <a
            href={item.path}
            class="dsp-btn group flex flex-col justify-between bg-[var(--bg-panel)] p-5 no-underline hover:bg-[var(--bg-panel-hover)]"
            onclick={(e) => {
              e.preventDefault();
              wikiStore.navigatePath(item.path);
            }}
          >
            <div class="space-y-2">
              <div class="font-mono text-[11px] font-semibold text-[var(--accent-text)]">{item.stack}</div>
              <h3 class="m-0 text-[0.95rem] font-bold text-[var(--ink)]">
                {t(item.title, wikiStore.locale)}
              </h3>
              <p class="m-0 text-[0.84rem] leading-[1.68] text-[var(--ink-secondary)]">
                {@html renderInlineProse(t(item.desc, wikiStore.locale))}
              </p>
            </div>
            <div class="mt-4 font-mono text-xs font-semibold text-[var(--muted)] group-hover:text-[var(--accent-text)]">
              {wikiStore.locale === 'ko' ? '자세히 보기 →' : 'Learn more →'}
            </div>
          </a>
        {/each}
      </div>

      <!-- Verification Status Strip -->
      <div class="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[var(--border-fg)] bg-[var(--border-fg)] lg:grid-cols-4">
        {#each VERIFY_BADGES as badge, bIdx (bIdx)}
          <div class="flex items-center justify-between gap-2 bg-[var(--bg-panel)] px-4 py-3">
            <span class="text-xs font-medium text-[var(--ink-secondary)]">{t(badge.label, wikiStore.locale)}</span>
            <span class="tabular shrink-0 whitespace-nowrap font-mono text-xs font-bold text-[var(--ok)]">
              {badge.status}
            </span>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <Footer />
</main>
