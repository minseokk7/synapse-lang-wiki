<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { BENCHMARK_SUITES } from '../data/benchmarks';
  import { wikiStore } from '../stores/wiki.svelte';
  import { highlightCode, renderInlineProse } from '../utils/snHighlight';
  import type { LocalizedText } from '../types/wiki';
  import Footer from './Footer.svelte';

  type InstallTab = 'win' | 'linux' | 'bun' | 'scoop';
  type DemoTab = 'dual' | 'island' | 'safety' | 'dsp';

  const BENCHMARK_CARDS = BENCHMARK_SUITES.map((suite) => {
    const sn = suite.entries.find((e) => e.isSynapse) ?? null;
    const top4 = [...suite.entries].sort((a, b) => a.medianMs - b.medianMs).slice(0, 4);
    const maxMs = Math.max(...top4.map((e) => e.medianMs), 1);
    return { suite, sn, top4, maxMs };
  });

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
      code: string;
    }
  > = {
    dual: {
      label: { ko: 'AOT + VM', en: 'AOT + VM' },
      filename: 'dual_engine.sn',
      cmd: 'snc run dual_engine.sn --vm  |  snc build dual_engine.sn --release',
      output: '7777  ·  AOT & VM bit-identical',
      docSlug: 'vm-interpreter',
      code: `fn tail_sum(n: i64, acc: i64) -> i64 effects { pure } {
  if n <= 0 { return acc; }
  return tail_sum(n - 1, acc + n); // O(1) TCO (AOT + VM)
}

pub fn main() -> i64 effects { io, mem } {
  let scale = 10;
  let add_scaled = |x| x * scale + 2;
  assert(tail_sum(50000, 0) == 1250025000);
  print_i64(add_scaled(4)); // 42
  return 0;
}`
    },
    island: {
      label: { ko: 'OWN-ISLAND', en: 'OWN-ISLAND' },
      filename: 'island_freeze.sn',
      cmd: 'snc run island_freeze.sn --release',
      output: '600  ·  0B header · O(1) drop',
      docSlug: 'own-island',
      code: `use std.island;

pub fn main() -> i32 effects { io, mem } {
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
      label: { ko: 'SMT · 보안', en: 'SMT & Safety' },
      filename: 'verified_api.sn',
      cmd: 'snc verify verified_api.sn --strict --forbid-unsafe',
      output: '[snc verify] PASSED · smt=0 · unsafe=0',
      docSlug: 'effects-contracts',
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
}`
    },
    dsp: {
      label: { ko: 'SNN · DSP UI', en: 'SNN & DSP UI' },
      filename: 'audio_console.sn',
      cmd: 'snc run audio_console.sn --release',
      output: '48kHz < 50 µs/block · 0 MB WebView',
      docSlug: 'zero-webview-ui',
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

  const KPI_STRIP: readonly {
    label: LocalizedText;
    value: string;
    detail: LocalizedText;
    ok?: boolean;
  }[] = [
    {
      label: { ko: '이중 실행 엔진 (0-Dep)', en: 'Dual Engine (0-Dep)' },
      value: 'AOT + VM',
      detail: { ko: 'Stage2 == Stage3 고정점 · 외부 툴체인 0%', en: 'Stage2 == Stage3 fixed point · zero deps' }
    },
    {
      label: { ko: 'Micro-TCB 자가 감사', en: 'Micro-TCB Self-Audit' },
      value: '885 fns',
      detail: { ko: 'unsafe 0건 · SMT 위반 0건 통과', en: '0 unsafe · 0 SMT violations' },
      ok: true
    },
    {
      label: { ko: 'binary-trees (N=18)', en: 'binary-trees (N=18)' },
      value: '280.4 ms',
      detail: { ko: 'OWN-ISLAND · Rust 아레나(329.4 ms) 추월 · 8.0 KB', en: 'OWN-ISLAND · beats Rust Arena (329.4 ms) · 8.0 KB' }
    },
    {
      label: { ko: '표준 모듈 / 빌드 타깃', en: 'Stdlib / Build Targets' },
      value: '57 / 8',
      detail: { ko: 'std/*.sn · Native / ARM64 / WASM / VM', en: 'std/*.sn · Native / ARM64 / WASM / VM' }
    }
  ];

  const PILLARS: readonly {
    tag: string;
    title: LocalizedText;
    desc: LocalizedText;
    docSlug: string;
    cta: LocalizedText;
  }[] = [
    {
      tag: '01 · DUAL ENGINE',
      title: { ko: 'AOT 네이티브 + 프로덕션 바이트코드 VM', en: 'AOT Native + Production Bytecode VM' },
      desc: {
        ko: 'LLVM·MSVC·링커 없이 PE32+/DLL, Static PIE ELF64, ARM64 Linux/macOS, WASM까지 8종 타깃을 직접 생성합니다. 동시에 O(1) 동적 힙·TCO·클로저·extern FFI·SIMD를 갖춘 프로덕션 VM(`--vm`)과 격리 샌드박스(`--sandbox`)를 내장합니다.',
        en: 'Directly emits 8 targets (PE32+/DLL, Static PIE ELF64, ARM64 Linux/macOS, WASM) with zero LLVM/MSVC/linker, alongside a production VM (`--vm`) with O(1) dynamic heap, TCO, closures, FFI, SIMD, and `--sandbox` quarantine.'
      },
      docSlug: 'vm-interpreter',
      cta: { ko: '이중 엔진 아키텍처 보기', en: 'Explore Dual Engine' }
    },
    {
      tag: '02 · OWN-ISLAND',
      title: { ko: '5계층 하이브리드 메모리 (라이프타임 지옥 0%)', en: '5-Tier Hybrid Memory (Zero Lifetime Friction)' },
      desc: {
        ko: '정적 유일소유(FBIP), SSA 인라인 범프 Owned Island, 0바이트 헤더 Side-Bitmap Micro-GC(`effects { gc }`), 이종 순환 도메인, 제로-카피 Frozen Island를 워크로드 수명별로 조합합니다.',
        en: 'Combines static FBIP, SSA inline-bump Owned Islands, 0-byte-header Side-Bitmap Micro-GC (`effects { gc }`), heterogeneous cyclic domains, and zero-copy Frozen Islands.'
      },
      docSlug: 'own-island',
      cta: { ko: 'OWN-ISLAND 5계층 보기', en: 'Explore OWN-ISLAND' }
    },
    {
      tag: '03 · VERIFIED SAFETY',
      title: { ko: '이펙트 · 3-Hop SMT · 정보흐름 · Ed25519', en: 'Effects, 3-Hop SMT, Taint & Ed25519' },
      desc: {
        ko: '모든 함수가 능력 이펙트(`pure`/`io`/`mem`/`ffi`/`gc`)를 선언하고, 3-Hop SMT 계약(`requires`/`ensures`)과 `Tainted`/`Secret` 추적, Micro-TCB `snc verify`, 0-Dep RFC 8032 Ed25519 패키지 서명으로 공급망까지 검증합니다.',
        en: 'Enforces capability effects (`pure`/`io`/`mem`/`ffi`/`gc`), 3-hop SMT contracts, `Tainted`/`Secret` tracking, independent Micro-TCB `snc verify`, and 0-dep RFC 8032 Ed25519 signing.'
      },
      docSlug: 'effects-contracts',
      cta: { ko: '정적 검증 체계 보기', en: 'Explore Verification' }
    },
    {
      tag: '04 · HARDWARE & UI',
      title: { ko: 'Q16.16 SNN 오디오 DSP & Zero-WebView UI', en: 'Q16.16 SNN Audio DSP & Zero-WebView UI' },
      desc: {
        ko: 'AVX2/FMA3(및 0-VEX SSE2 Dekker 폴백)·ARM64 NEON 결정론 SNN을 48kHz 오디오 콜백에서 무할당 실행하고, 브라우저 엔진 없이 HTML/CSS와 `<dsp-*>` 태그를 OpenGL/SW로 직접 렌더링합니다.',
        en: 'Runs deterministic AVX2/FMA3 (with 0-VEX SSE2 Dekker fallback) and ARM64 NEON SNNs zero-alloc in 48kHz callbacks, plus a native HTML/CSS + `<dsp-*>` UI stack with zero WebView.'
      },
      docSlug: 'zero-webview-ui',
      cta: { ko: 'SNN & 네이티브 UI 보기', en: 'Explore SNN & UI' }
    }
  ];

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
    { label: { ko: '3-Stage 고정점 (Win & Linux)', en: '3-Stage Fixed Point (Win & Linux)' }, status: 'PASS' },
    { label: { ko: '5-모드 차등 퍼저', en: '5-Mode Diff Fuzzer' }, status: '500/500' },
    { label: { ko: '프로덕션 VM · 샌드박스 게이트', en: 'Prod VM & Sandbox Gate' }, status: 'PASS' },
    { label: { ko: '--cpu sse2 무-VEX 감사', en: '--cpu sse2 Zero-VEX Audit' }, status: '0 VEX' }
  ];

  let installTab = $state<InstallTab>('win');
  let demoTab = $state<DemoTab>('dual');
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | null = null;

  let activeDemo = $derived(HERO_DEMOS[demoTab]);
  let highlightedDemo = $derived(highlightCode(activeDemo.code, 'sn'));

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
      }, 1500);
    } catch {
      copied = false;
    }
  }
</script>

<main id="main-content" class="min-w-0 flex-1">
  <!-- Section 1: Hero (Asymmetric 2-Column Value Prop + Live Code Preview) -->
  <section class="border-b border-white/10">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-20">
      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Left Column: Identity, Pitch, Primary CTAs, 1-Line Install -->
        <div class="space-y-6 lg:col-span-6">
          <div class="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-text)]">
            <span class="h-1.5 w-1.5 rounded-sm bg-[var(--ok)]" aria-hidden="true"></span>
            <span>0-Dep Self-Hosting · AOT + Production VM</span>
          </div>

          <h1 class="m-0 text-3xl font-bold tracking-tight text-white sm:text-[2.65rem] sm:leading-[1.12]">
            {#if wikiStore.locale === 'ko'}
              외부 툴체인 없는<br />
              <span class="text-[var(--accent-text)]">AOT + VM</span> 시스템 언어
            {:else}
              Zero-dependency<br />
              <span class="text-[var(--accent-text)]">AOT + VM</span> systems language
            {/if}
          </h1>

          <p class="m-0 max-w-[56ch] text-[0.98rem] leading-[1.7] text-[var(--ink-secondary)]">
            {t(UI_LABELS.homeTagline, wikiStore.locale)}
          </p>

          <!-- Primary CTA Cluster -->
          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[#e55100]"
              onclick={() => wikiStore.navigateLearn()}
            >
              <span>{wikiStore.locale === 'ko' ? '학습 매뉴얼 시작' : 'Start Learning Manual'}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-tint)] px-4 text-sm font-semibold text-white hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
              onclick={() => wikiStore.navigatePath('/playground')}
            >
              <span class="h-1.5 w-1.5 rounded-sm bg-[var(--ok)]" aria-hidden="true"></span>
              <span>{wikiStore.locale === 'ko' ? '브라우저에서 실행' : 'Try in Browser'}</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center rounded-md border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-white/92 hover:border-white/25 hover:bg-white/[0.08]"
              onclick={() => wikiStore.navigatePath('/install')}
            >
              {t(UI_LABELS.homeInstallBtn, wikiStore.locale)}
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-10 items-center rounded-md border border-white/10 bg-transparent px-3.5 text-sm font-medium text-white/70 hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
              onclick={() => wikiStore.navigate('overview')}
            >
              {t(UI_LABELS.homeDocsBtn, wikiStore.locale)}
            </button>
          </div>

          <!-- Compact 1-Line Install Bar -->
          <div class="overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)]">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-3.5 py-2">
              <span class="gestalt-sublabel">{t(UI_LABELS.homeInstallLabel, wikiStore.locale)}</span>
              <div class="inline-flex flex-wrap gap-1">
                {#each (['win', 'linux', 'bun', 'scoop'] as const) as tab (tab)}
                  <button
                    type="button"
                    class={[
                      'dsp-btn rounded px-2 py-0.5 font-mono text-[11px]',
                      installTab === tab
                        ? 'bg-white/14 font-semibold text-white'
                        : 'text-[var(--muted)] hover:bg-white/[0.05] hover:text-white/90'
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

            <div class="flex items-center justify-between gap-3 bg-[var(--bg-code)] px-3.5 py-3">
              <code class="overflow-x-auto whitespace-nowrap text-[0.82rem] text-white/92">
                {INSTALL_SNIPPETS[installTab].cmd}
              </code>
              <button
                type="button"
                class={[
                  'dsp-btn shrink-0 rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] hover:border-white/25 hover:bg-white/[0.08]',
                  copied ? 'border-[var(--ok)]/50 text-[var(--ok)]' : 'text-[var(--ink-secondary)]'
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

        <!-- Right Column: Interactive 4-Tab Feature Code Console -->
        <div class="lg:col-span-6">
          <div class="overflow-hidden rounded-lg border border-white/12 bg-[var(--bg-panel)]">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-3 py-2">
              <div class="inline-flex flex-wrap gap-1" role="tablist" aria-label="Synapse code previews">
                {#each (['dual', 'island', 'safety', 'dsp'] as const) as tab (tab)}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={demoTab === tab}
                    class={[
                      'dsp-btn rounded px-2.5 py-1 font-mono text-[11px]',
                      demoTab === tab
                        ? 'bg-[var(--accent)] font-semibold text-white'
                        : 'text-white/60 hover:bg-white/[0.05] hover:text-white/92'
                    ]}
                    onclick={() => {
                      demoTab = tab;
                    }}
                  >
                    {t(HERO_DEMOS[tab].label, wikiStore.locale)}
                  </button>
                {/each}
              </div>
              <span class="font-mono text-[11px] text-white/45">{activeDemo.filename}</span>
            </div>

            <pre class="m-0 overflow-x-auto bg-[var(--bg-code)] px-4 py-4 font-mono text-[0.86rem] leading-[1.7] text-[#f0f0f6]"><code>{@html highlightedDemo}</code></pre>

            <div class="space-y-1.5 border-t border-white/[0.08] bg-[#111114] px-4 py-3 font-mono text-[11px]">
              <div class="flex items-center justify-between gap-2 text-white/60">
                <span class="truncate">$ {activeDemo.cmd}</span>
                <button
                  type="button"
                  class="dsp-btn shrink-0 text-[var(--accent-text)] hover:underline"
                  onclick={() => wikiStore.navigate(activeDemo.docSlug)}
                >
                  {wikiStore.locale === 'ko' ? '문서 →' : 'Docs →'}
                </button>
              </div>
              <div class="tabular text-[var(--ok)]">→ {activeDemo.output}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Verified KPI Strip -->
      <div class="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/12 bg-white/10 md:grid-cols-4">
        {#each KPI_STRIP as item, idx (idx)}
          <div class="flex flex-col justify-between bg-[var(--bg-panel)] px-4 py-4">
            <div class="text-xs font-medium text-[var(--muted)]">{t(item.label, wikiStore.locale)}</div>
            <div
              class={[
                'tabular mt-2 font-mono text-2xl font-semibold tracking-tight',
                item.ok ? 'text-[var(--ok)]' : 'text-white/95'
              ]}
            >
              {item.value}
            </div>
            <div class="tabular mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
              {t(item.detail, wikiStore.locale)}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Section 2: 4 Core Architectural Pillars -->
  <section class="border-b border-white/10">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">ARCHITECTURE</div>
          <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-tight text-white/95">
            {wikiStore.locale === 'ko' ? '왜 Synapse Lang인가?' : 'Why Synapse Lang?'}
          </h2>
        </div>
        <button
          type="button"
          class="dsp-btn rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 hover:border-white/25 hover:text-white"
          onclick={() => wikiStore.navigate('migration-guides')}
        >
          {wikiStore.locale === 'ko' ? 'Rust · C++ · Go · TS 비교 보기 →' : 'Compare vs Rust, C++, Go & TS →'}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        {#each PILLARS as pillar (pillar.tag)}
          <div class="flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-6">
            <div class="space-y-2.5">
              <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">{pillar.tag}</div>
              <h3 class="m-0 text-lg font-semibold tracking-tight text-white/95">
                {t(pillar.title, wikiStore.locale)}
              </h3>
              <p class="m-0 text-[0.94rem] leading-[1.76] text-[var(--ink-body)]">
                {@html renderInlineProse(t(pillar.desc, wikiStore.locale))}
              </p>
            </div>
            <div class="mt-5 border-t border-white/[0.07] pt-3.5">
              <a
                href={`/docs/${pillar.docSlug}`}
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
                onclick={(e) => {
                  e.preventDefault();
                  wikiStore.navigate(pillar.docSlug);
                }}
              >
                <span>{t(pillar.cta, wikiStore.locale)}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Section 3: Benchmarks Game Verified Preview -->
  <section class="border-b border-white/10 bg-[#111114]/60">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--ok)]">BENCHMARKS GAME · SAME MACHINE</div>
          <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-tight text-white/95">
            {wikiStore.locale === 'ko'
              ? '동일 머신 8개 언어 실측 성능 요약'
              : '8-Language Same-Machine Benchmark Snapshot'}
          </h2>
        </div>
        <button
          type="button"
          class="dsp-btn rounded-md border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white hover:border-white/25 hover:bg-white/[0.1]"
          onclick={() => wikiStore.navigatePath('/benchmarks')}
        >
          {wikiStore.locale === 'ko' ? '전체 8개 언어 차트 · 재현 가이드 →' : 'Full 8-Language Charts & Repro →'}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        {#each BENCHMARK_CARDS as card (card.suite.id)}
          <div class="flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-sm font-semibold text-white/95">
                  {t(card.suite.title, wikiStore.locale)}
                </span>
                {#if card.sn}
                  <span class="tabular rounded bg-[var(--accent)]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {card.sn.medianMs} ms
                  </span>
                {/if}
              </div>
              <p class="mt-1 mb-4 text-xs text-white/50">{t(card.suite.workload, wikiStore.locale)}</p>

              <div class="space-y-2.5">
                {#each card.top4 as entry (entry.language)}
                  <div class="space-y-1">
                    <div class="flex items-center justify-between font-mono text-[11px]">
                      <span class={entry.isSynapse ? 'font-semibold text-[var(--accent-text)]' : 'text-white/70'}>
                        {entry.language}
                      </span>
                      <span class="tabular text-white/80">{entry.medianMs} ms</span>
                    </div>
                    <div class="h-1.5 w-full overflow-hidden rounded-sm bg-white/[0.06]">
                      <div
                        class={['h-full', entry.isSynapse ? 'bg-[var(--accent)]' : 'bg-white/30']}
                        style={`width: ${Math.max(6, Math.round((entry.medianMs / card.maxMs) * 100))}%`}
                      ></div>
                    </div>
                  </div>
                {/each}
              </div>
            </div>

            <div class="mt-4 border-t border-white/[0.07] pt-3 text-[11px] leading-relaxed text-white/55">
              {t(card.suite.insight, wikiStore.locale)}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Section 4: Real-World Use Cases + Verification Status -->
  <section>
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">USE CASES</div>
          <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-tight text-white/95">
            {wikiStore.locale === 'ko' ? '무엇을 만들 수 있나요?' : 'What Can You Build?'}
          </h2>
        </div>
        <button
          type="button"
          class="dsp-btn rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85 hover:border-white/25 hover:text-white"
          onclick={() => wikiStore.navigatePath('/examples')}
        >
          {wikiStore.locale === 'ko' ? '실전 코드 쇼케이스 7종 보기 →' : 'Browse 7 Real-World Examples →'}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {#each USE_CASES as item, idx (idx)}
          <a
            href={item.path}
            class="dsp-btn group flex flex-col justify-between rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5 no-underline hover:border-white/25"
            onclick={(e) => {
              e.preventDefault();
              wikiStore.navigatePath(item.path);
            }}
          >
            <div class="space-y-2">
              <div class="font-mono text-[11px] text-[var(--accent-text)]">{item.stack}</div>
              <h3 class="m-0 text-[0.95rem] font-semibold text-white group-hover:text-white">
                {t(item.title, wikiStore.locale)}
              </h3>
              <p class="m-0 text-[0.84rem] leading-[1.68] text-[var(--ink-secondary)]">
                {@html renderInlineProse(t(item.desc, wikiStore.locale))}
              </p>
            </div>
            <div class="mt-4 text-xs font-medium text-[var(--muted)] group-hover:text-[var(--accent-text)]">
              {wikiStore.locale === 'ko' ? '자세히 보기 →' : 'Learn more →'}
            </div>
          </a>
        {/each}
      </div>

      <!-- Verification Status Bar -->
      <div class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-4">
        {#each VERIFY_BADGES as badge, bIdx (bIdx)}
          <div class="flex items-center justify-between gap-2 bg-[var(--bg-panel)] px-4 py-3">
            <span class="text-xs text-[var(--ink-secondary)]">{t(badge.label, wikiStore.locale)}</span>
            <span class="tabular shrink-0 font-mono text-xs font-semibold text-[var(--ok)]">
              {badge.status}
            </span>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <Footer />
</main>
