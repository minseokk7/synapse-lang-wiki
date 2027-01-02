<script lang="ts">
  import { onMount } from 'svelte';
  import {
    HOME_KPI_METRICS,
    HOME_MOTION_CONFIG
  } from '../config/homeMotion';
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import type { LocalizedText } from '../types/wiki';
  import { sanitizeHighlightedCode } from '../utils/snHighlight';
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
  type DemoTab = 'slp' | 'island' | 'safety' | 'dual';

  const INSTALL_SNIPPETS: Record<InstallTab, { label: string; cmd: string }> = {
    win: {
      label: 'Win',
      cmd: `irm ${SITE_CONFIG.links.installPs1} | iex`
    },
    linux: {
      label: 'Unix',
      cmd: `curl -fsSL ${SITE_CONFIG.links.installSh} | sh`
    },
    bun: {
      label: 'Bun',
      cmd: 'bun add -g synapse-lang'
    },
    scoop: {
      label: 'Scoop',
      cmd: `scoop install ${SITE_CONFIG.links.scoopManifest}`
    }
  };

  interface HeroSplitDemo {
    readonly label: LocalizedText;
    readonly channelHeader: string;
    readonly statusPill: string;
    readonly filename: string;
    readonly rightTitle: string;
    readonly rightMetric: string;
    readonly cmd: string;
    readonly output: string;
    readonly docSlug: string;
    readonly wasmMode: 'run' | 'verify';
    readonly code: string;
    readonly rightLines: readonly { readonly text: string; readonly tone?: 'cm' | 'ok' | 'hot' | 'base' }[];
  }

  const HERO_DEMOS: Record<DemoTab, HeroSplitDemo> = {
    slp: {
      label: { ko: '01. 4-Wide SLP & AOT', en: '01. 4-Wide SLP & AOT' },
      channelHeader: 'CH.01 // DIRECT X86-64 AVX2/FMA3 CODEGEN (0 LLVM)',
      statusPill: '● NOMINAL · 0 FALLBACKS · 8.7 KB PE32+',
      filename: 'src/nbody_step.sn',
      rightTitle: 'EMITTED x86-64 AVX2 / FMA3',
      rightMetric: '170.5 ms vs Rust -O3 182.5 ms',
      cmd: 'snc build src/nbody_step.sn --release -o out/nbody.exe',
      output: '42 · AOT & VM bit-identical · O(1) TCO · 0 fallbacks',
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
}`,
      rightLines: [
        { text: '; snc v9.1.0 (5 MiB Frontier — F128) --release (Direct PE32+ / ELF64 — 0 LLVM)', tone: 'cm' },
        { text: 'vmulsd      xmm3, xmm0, xmm0   ; dx*dx (0-spill)', tone: 'hot' },
        { text: 'vfmadd231sd xmm3, xmm1, xmm1   ; + dy*dy (FMA3)', tone: 'hot' },
        { text: 'vfmadd231sd xmm3, xmm2, xmm2   ; + dz*dz (FMA3)', tone: 'hot' },
        { text: 'vsqrtsd     xmm4, xmm3, xmm3   ; sqrt(d2)', tone: 'base' },
        { text: 'vmulsd      xmm4, xmm3, xmm4   ; d2 * sqrt(d2)', tone: 'base' },
        { text: 'vdivsd      xmm0, xmm5, xmm4   ; dt / denom', tone: 'base' },
        { text: '✓ [snc verify] PASSED · o3_fallbacks=0 · sse2_vex=0', tone: 'ok' }
      ]
    },
    island: {
      label: { ko: '02. OWN-ISLAND · freeze', en: '02. OWN-ISLAND · freeze' },
      channelHeader: 'CH.02 // 5-TIER OWN-ISLAND HYBRID MEMORY (0B HEADER)',
      statusPill: '● E91 GUARD ACTIVE · 0B LEAK (--leak-fail)',
      filename: 'src/island_freeze.sn',
      rightTitle: 'SSA INLINE BUMP + FROZEN PROOF',
      rightMetric: 'binary-trees 280.4 ms (-49 ms vs Rust)',
      cmd: 'snc run src/island_freeze.sn --sandbox --leak-fail',
      output: '600 · 0B header · O(1) bulk drop · leaks=0',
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
}`,
      rightLines: [
        { text: '# OWN-ISLAND Static + Runtime Audit', tone: 'cm' },
        { text: '[Tier 2] island_alloc -> SSA inline bump (0B header)', tone: 'hot' },
        { text: '[Tier 4] freeze(isl)  -> READONLY_FROZEN (E91 + Trap 115)', tone: 'hot' },
        { text: '[E90]    escape analysis ............. PROVED', tone: 'ok' },
        { text: '[E91]    post-freeze mutation guard .. PROVED', tone: 'ok' },
        { text: '[VM]     island_drop -> O(1) reclaim, live_blocks=0', tone: 'base' }
      ]
    },
    safety: {
      label: { ko: '03. SMT · Secret · Taint', en: '03. SMT · Secret · Taint' },
      channelHeader: 'CH.03 // 3-HOP SMT CONTRACTS · SECRET<T> · TAINTED<T>',
      statusPill: '● E81/E82/E88 PROVED · 0 UNSAFE',
      filename: 'src/verified_api.sn',
      rightTitle: 'MICRO-TCB STATIC PROOF LOG',
      rightMetric: '1,442 compiler fns · SMT 2.0',
      cmd: 'snc verify src/verified_api.sn --strict --forbid-unsafe',
      output: '42 · [snc verify] PASSED · smt=0 · unsafe=0',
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
}`,
      rightLines: [
        { text: '# snc verify src/verified_api.sn --strict --forbid-unsafe', tone: 'cm' },
        { text: '[SMT] bounded_div: d > 0 => div-by-zero impossible', tone: 'hot' },
        { text: '[E81] Tainted<i64> promoted via sanitize_i32 .. OK', tone: 'ok' },
        { text: '[E82] Secret<i64> zero flow to io/log sink .... OK', tone: 'ok' },
        { text: '[E88] constant-time secret branch check ....... OK', tone: 'ok' },
        { text: '[snc verify] PASSED | smt=0 | unsafe=0', tone: 'ok' }
      ]
    },
    dual: {
      label: { ko: '04. Dual-Verifier .snmir', en: '04. Dual-Verifier .snmir' },
      channelHeader: 'CH.04 // SELFHOST snc × 352-LINE RUST sn-core (.snmir v2)',
      statusPill: '● 35/35 MATCH · 0 DIVERGENCES',
      filename: 'src/dual_verified.sn',
      rightTitle: 'INDEPENDENT RUST sn-core OUTPUT',
      rightMetric: '0 External Crates · 352 LOC',
      cmd: 'snc verify src/dual_verified.sn --strict --emit-snmir out.snmir',
      output: '[dual_verify] 35/35 PASS · 31 .snmir v2 round-trips · 0 divergences',
      docSlug: 'security-dual-verifier',
      wasmMode: 'verify',
      code: `// Track C-1/C-3: 계약 + 상수-시간 Secret + 독립 sn-core 교차 검증
fn ct_select_mask(mask: Secret<i64>, a: i64, b: i64) -> i64
  effects { pure }
{
  return bit_or(bit_and(a, mask), bit_and(b, bit_xor(mask, -1)));
}

#[total]
fn triangular(n: i64) -> i64
  requires { n >= 0 }
  ensures { result >= 0 }
  effects { pure }
{
  let mut i = n;
  let mut acc = 0;
  while i > 0 invariant { acc >= 0 && i >= 0 } decreases { i } {
    acc = acc + i;
    i = i - 1;
  }
  return acc;
}`,
      rightLines: [
        { text: 'SNMIR\t2\tdual_verified.sn', tone: 'base' },
        { text: 'SEAL\tsha256:9c4e71a0b28f...f301', tone: 'cm' },
        { text: '[sn-core 352 LOC] SHA-256 tamper seal .... INTACT', tone: 'hot' },
        { text: '[sn-core 352 LOC] Effects/SMT/Total ...... MATCH', tone: 'hot' },
        { text: '[dual_verify] cases=35 roundtrips=31 stdlib=4', tone: 'base' },
        { text: '[dual_verify] PASSED | divergences=0 (100% match)', tone: 'ok' }
      ]
    }
  };

  interface BentoStackCard {
    readonly id: string;
    readonly spanClass: string;
    readonly kicker: string;
    readonly badge: string;
    readonly title: LocalizedText;
    readonly desc: LocalizedText;
    readonly docPath: string;
    readonly disclosureLabel?: LocalizedText;
    readonly disclosureCode?: string;
    readonly tags?: readonly { readonly label: string; readonly accent?: boolean }[];
  }

  const BENTO_CARDS: readonly BentoStackCard[] = [
    {
      id: 'dual-tcb',
      spanClass: 'lg:col-span-7',
      kicker: '01 // DUAL-IMPLEMENTATION MICRO-TCB',
      badge: '0 DIVERGENCES',
      title: {
        ko: '셀프호스팅 snc × 352줄 독립 Rust 커널(sn-core)',
        en: 'Self-Hosted snc × 352-Line Independent Rust Kernel (sn-core)'
      },
      desc: {
        ko: '컴파일러 스스로를 1,442개 함수 smt=0으로 증명하고, SHA-256 변조 봉인된 .snmir v2 스냅샷을 외부 크레이트 0개 독립 Rust 커널로 교차 재검증합니다.',
        en: 'Self-verifies all 1,442 compiler functions with smt=0 and cross-checks SHA-256 tamper-sealed .snmir v2 IR against an independent 0-dep Rust kernel.'
      },
      docPath: '/docs/security-dual-verifier',
      disclosureLabel: { ko: '교차 검증 CLI & 실측 로그 보기', en: 'Inspect Dual-Verify CLI & Output' },
      disclosureCode: `$ snc verify app.sn --strict --forbid-unsafe --emit-snmir build/app.snmir\n$ python scripts/dual_verify.py\n[dual_verify] PASSED | cases=35 | snmir_v2=31 | tamper_seal=OK | divergences=0`
    },
    {
      id: 'track-c1',
      spanClass: 'lg:col-span-5',
      kicker: '02 // TRACK C-1 TYPE SYSTEM',
      badge: 'E102–E104',
      title: {
        ko: "제네릭 v2 · 수명 'a · 0-Leak dyn Trait",
        en: "Generics v2 · 'a Lifetimes · 0-Leak dyn Trait"
      },
      desc: {
        ko: '다중 패스 제네릭과 where 트레이트 바운드(E102), 명시적 수명 outlives(E103), 정적 타입 태그 기반 0-Leak 동적 디스패치(E104)를 컴파일 타임에 보장합니다.',
        en: 'Enforces multi-pass Generics v2 where bounds (E102), explicit lifetime outlives (E103), and 0-leak static type-tag dyn Trait dispatch (E104).'
      },
      docPath: '/docs/generics-traits-macros',
      disclosureLabel: { ko: 'v7.0 타입 시그니처 보기', en: 'View v7.0 Type Signatures' },
      disclosureCode: `fn pick<'a>(a: &'a i64, _b: &'a i64) -> &'a i64 effects { pure }\nfn eval<T>(x: T) -> i64 where T: Score effects { pure }\nfn score_dyn(item: dyn Score) -> i64 effects { pure }`
    },
    {
      id: 'stdlib-68',
      spanClass: 'lg:col-span-4',
      kicker: '03 // STDLIB CATALOG',
      badge: '69 MODULES · 1,200+ APIS',
      title: {
        ko: '제네릭 컬렉션 · 네이티브 컨테이너 · 오디오 · UI',
        en: 'Generic Collections, Native Containers, Audio & UI'
      },
      desc: {
        ko: 'Vec<T>/Map<K, V>/Option<T>/Result<T, E>, 초경량 네이티브 컨테이너(std.container), 0-Shell HTTPS, ReDoS 차단 정규식, SQLite3, 오디오·Zero-WebView UI까지 0B 블로트로 제공합니다.',
        en: 'Ships Vec<T>/Map<K, V>/Option<T>/Result<T, E>, std.container native isolation, 0-shell POSIX TLS, ReDoS-proof regex, SQLite3, audio, and Zero-WebView UI with 0B unused bloat.'
      },
      docPath: '/docs/stdlib-catalog',
      tags: [
        { label: 'std.container', accent: true },
        { label: 'Vec<T> / Map<K,V>', accent: true },
        { label: 'std.regex', accent: true },
        { label: 'std.sqlite', accent: true },
        { label: 'std.audio' },
        { label: 'std.ui_dom' }
      ]
    },
    {
      id: 'own-island',
      spanClass: 'lg:col-span-4',
      kicker: '04 // OWN-ISLAND MEMORY',
      badge: '5 TIERS',
      title: {
        ko: 'GC 정지 없는 순환 그래프 메모리',
        en: 'Cyclic Graphs Without Global GC Pauses'
      },
      desc: {
        ko: 'Tier 1 유일 소유, Tier 2 범프 아일랜드, Tier 3 격리 Micro-GC(effects { gc }), Tier 4 불변 동결 공유(freeze)를 한 언어에서 안전하게 조합합니다.',
        en: 'Combine Tier 1 unique ownership, Tier 2 bump islands, Tier 3 scoped Micro-GC, and Tier 4 read-only frozen snapshots safely.'
      },
      docPath: '/docs/own-island',
      disclosureLabel: { ko: '동결 가드 코드 보기', en: 'Inspect Freeze Guard' },
      disclosureCode: `let isl = island_new(8192);\nfreeze(isl); // 이후 변이/할당 시 E91 정적 + Trap 115 차단`
    },
    {
      id: 'targets-8',
      spanClass: 'lg:col-span-4',
      kicker: '05 // 8 NATIVE TARGETS',
      badge: '0 LLVM · 0 LINKER',
      title: {
        ko: 'Win · Linux · ARM64 · macOS · WASM',
        en: 'Win · Linux · ARM64 · macOS · WASM'
      },
      desc: {
        ko: '실기 Apple Silicon 2-Stage 고정점, 106-bit F128, DWARF v5/PDB 디버그, 0-Shell -j 병렬 실행, snc fmt/lint/box까지 2.30 MiB 단일 바이너리로 제공합니다.',
        en: 'Cross-compile to Windows PE32+, Linux PIE ELF64, ARM64, Apple Silicon Mach-O, WASM + WIT, plus 106-bit F128, DWARF5/PDB, -j parallel CLI, and snc fmt/lint/box in one 2.30 MiB binary.'
      },
      docPath: '/docs/cross-compile-deploy',
      disclosureLabel: { ko: '크로스 빌드 명령 보기', en: 'View Cross-Build CLI' },
      disclosureCode: `$ snc build app.sn --release --target arm64-macos -o app-mac\nOK · 14-Cmd Mach-O + SHA-256 CodeDirectory`
    }
  ];

  const VERIFY_BADGES: readonly { label: LocalizedText; status: string }[] = [
    { label: { ko: '3-Stage 고정점 (Win·Linux·Apple Silicon)', en: '3-Stage Fixed Point (Win/Linux/macOS)' }, status: 'PASS' },
    { label: { ko: 'Dual-Verifier .snmir v2 (sn-core)', en: 'Dual-Verifier .snmir v2 (sn-core)' }, status: '35/35' },
    { label: { ko: '10계층 보안 감사 (sn-sec · Fuzz · Supply)', en: '10-Layer Security Audit' }, status: '10/10' },
    { label: { ko: '--cpu sse2 무-VEX & 0B 블로트', en: '--cpu sse2 Zero-VEX & 0B Bloat' }, status: '0 VEX' }
  ];

  let installTab = $state<InstallTab>('win');
  let demoTab = $state<DemoTab>('slp');
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | null = null;

  let wasmRunning = $state(false);
  let wasmResult = $state<PlaygroundResult | null>(null);
  let wasmError = $state<string | null>(null);
  let scopeBurstNonce = $state(0);
  let scopeStatusText = $state<string>(
    wikiStore.locale === 'ko'
      ? 'READY · 탭 전환 또는 WASM 실행 시 시그널 응답'
      : 'READY · Switch tabs or click Run WASM'
  );
  let scopeStatusOk = $state(true);

  let kpiSectionEl = $state<HTMLElement | null>(null);
  let kpiActive = $state(false);
  let kpiProgress = $state(0);

  let activeDemo = $derived(HERO_DEMOS[demoTab]);
  let sanitizedDemoHtml = $derived(sanitizeHighlightedCode(activeDemo.code, 'sn'));

  function formatKpiValue(metricIndex: number): string {
    const m = HOME_KPI_METRICS[metricIndex];
    const current = m.targetValue * kpiProgress;
    const formatted = m.decimals > 0 ? current.toFixed(m.decimals) : String(Math.round(current));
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
    wasmResult = null;
    wasmError = null;
    triggerScope(`${HERO_DEMOS[tab].statusPill}`, true);
  }

  async function runHeroWasm(): Promise<void> {
    if (wasmRunning) return;
    const tab = demoTab;
    const demo = HERO_DEMOS[tab];
    wasmRunning = true;
    wasmError = null;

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
              ? `LIVE WASM · ${res.elapsedMs}ms · VERIFY PASSED (${res.fnCount} fns)`
              : `LIVE WASM · ${res.elapsedMs}ms · out=${res.stdout.trim() || '0'} · leaks=${res.stats.liveBlocks}`;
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
  <!-- CHUNK 1: AL-6061 SWISS HERO + INLINE INSTALL + 4 KPI -->
  <section class="border-b border-[var(--border-fg)] bg-[var(--bg)]">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <button
          type="button"
          class="dsp-btn inline-flex items-center gap-2 rounded-[4px] border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 font-bold text-[var(--accent-text)] hover:border-[var(--accent)]"
          onclick={() => wikiStore.navigate('changelog')}
        >
          <span aria-hidden="true">●</span>
          <span>RELEASE v9.1.0 — 106-BIT F128 &amp; HARDENING (2.30 MiB · 1,442 FNS) →</span>
        </button>
        <span class="font-semibold text-[var(--muted)]">
          ZERO LLVM · 3-STAGE FIXED POINT · 10/10 SECURITY AUDIT
        </span>
      </div>

      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <!-- Left 6 cols: Swiss Typography + Value Prop + Primary CTAs -->
        <div class="space-y-6 lg:col-span-6">
          <h1 class="m-0 text-4xl font-extrabold tracking-[-0.032em] text-[var(--ink)] sm:text-[3.5rem] sm:leading-[1.16]">
            {#if wikiStore.locale === 'ko'}
              외부 툴체인 0%,<br />
              <span class="text-[var(--accent-text)]">Rust를 추월하는</span><br />
              2.30 MiB 언어.
            {:else}
              Zero-dependency<br />
              <span class="text-[var(--accent-text)]">2.30 MiB language</span><br />
              faster than Rust.
            {/if}
          </h1>

          <p class="m-0 max-w-[52ch] text-[1.02rem] leading-[1.72] text-[var(--ink-body)]">
            {t(UI_LABELS.homeTagline, wikiStore.locale)}
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              class="dsp-btn on-accent inline-flex h-11 items-center gap-2 rounded-[4px] bg-[var(--accent-btn)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-btn-hover)]"
              onclick={() => wikiStore.navigatePath('/playground')}
            >
              <span>▶ {wikiStore.locale === 'ko' ? 'WASM 플레이그라운드 실행' : 'Launch WASM Playground'}</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-11 items-center gap-2 rounded-[4px] border border-[var(--rule)] bg-[var(--bg-panel)] px-5 text-sm font-bold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]"
              onclick={() => wikiStore.navigateLearn()}
            >
              <span>{wikiStore.locale === 'ko' ? '17챕터 학습 매뉴얼' : '17-Chapter Manual'}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              class="dsp-btn inline-flex h-11 items-center rounded-[4px] border border-[var(--border-fg)] bg-transparent px-4 text-sm font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-panel)] hover:text-[var(--ink)]"
              onclick={() => wikiStore.navigate('overview')}
            >
              {t(UI_LABELS.homeDocsBtn, wikiStore.locale)}
            </button>
          </div>
        </div>

        <!-- Right 6 cols: 1-Line Install Card + 4 Compact Telemetry KPI Cards -->
        <div class="space-y-5 lg:col-span-6">
          <div class="rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] p-4">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span class="gestalt-sublabel font-mono">{t(UI_LABELS.homeInstallLabel, wikiStore.locale)}</span>
              <div class="seg-group" role="tablist" aria-label="Install OS">
                {#each (['win', 'linux', 'bun', 'scoop'] as const) as tab (tab)}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={installTab === tab}
                    class="seg-btn !px-2.5 !py-1 !text-[11px]"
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

            <div class="espresso-screen flex items-center justify-between gap-3 rounded-[4px] px-3.5 py-2.5">
              <code class="overflow-x-auto whitespace-nowrap text-[0.76rem] text-[var(--screen-ink)]">
                {INSTALL_SNIPPETS[installTab].cmd}
              </code>
              <button
                type="button"
                class={[
                  'dsp-btn shrink-0 rounded-[4px] border border-[var(--screen-line)] bg-[var(--screen-bar)] px-2.5 py-1 font-mono text-[11px] font-bold hover:border-[var(--screen-scope-orange)]',
                  copied ? 'border-[var(--screen-scope-green)] text-[var(--screen-scope-green)]' : 'text-[var(--screen-ink)]'
                ]}
                onclick={copyInstallCmd}
              >
                {copied ? `✓ ${t(UI_LABELS.copied, wikiStore.locale)}` : t(UI_LABELS.copy, wikiStore.locale)}
              </button>
            </div>
          </div>

          <!-- 4 KPI Cards (1-Shot Count-Up, tabular-nums) -->
          <div bind:this={kpiSectionEl} class="grid grid-cols-2 gap-2.5">
            {#each HOME_KPI_METRICS as item, idx (item.id)}
              <div class="relative overflow-hidden rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-4 py-3.5">
                <div
                  class={[
                    'kpi-signal-bar absolute inset-x-0 top-0 h-[2px]',
                    item.ok ? 'bg-[var(--ok)]' : 'bg-[var(--accent)]'
                  ]}
                  data-active={kpiActive ? 'true' : 'false'}
                  style={`transition-delay: ${idx * HOME_MOTION_CONFIG.staggerStepMs}ms;`}
                  aria-hidden="true"
                ></div>
                <div class="font-mono text-[11px] font-bold tracking-wide text-[var(--muted)]">
                  {t(item.label, wikiStore.locale)}
                </div>
                <div
                  class={[
                    'tabular mt-1 font-mono text-xl font-extrabold tracking-tight',
                    item.ok ? 'text-[var(--ok)]' : idx === 2 ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'
                  ]}
                >
                  {formatKpiValue(idx)}
                </div>
                <div class="tabular mt-0.5 text-[11.5px] leading-snug text-[var(--ink-secondary)]">
                  {t(item.detail, wikiStore.locale)}
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CHUNK 2: SOLE FOCAL DARK OLED SPLIT-CONSOLE (Source <-> Machine Code / Dual-Verifier + Live WASM) -->
  <section class="border-b border-[var(--border-fg)] bg-[var(--bg-rail)]">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
            01 // LIVE COMPILER SPLIT-CONSOLE
          </div>
          <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.7rem]">
            {wikiStore.locale === 'ko'
              ? '소스 코드에서 기계어·이중 증명·브라우저 WASM 실행까지'
              : 'From Source to Machine Code, Dual Proof & Live WASM'}
          </h2>
        </div>

        <div class="seg-group" role="tablist" aria-label="Synapse compiler demos">
          {#each (['slp', 'island', 'safety', 'dual'] as const) as tab (tab)}
            <button
              type="button"
              role="tab"
              aria-selected={demoTab === tab}
              class="seg-btn"
              onclick={() => selectDemoTab(tab)}
            >
              {t(HERO_DEMOS[tab].label, wikiStore.locale)}
            </button>
          {/each}
        </div>
      </div>

      <div class="espresso-screen overflow-hidden rounded-[6px] border border-[var(--rule)]">
        <!-- OLED Channel Bar + 1-Click Live WASM Runner -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--screen-line)] bg-[var(--screen-bar)] px-5 py-3 font-mono text-xs">
          <span class="font-semibold text-[var(--screen-muted)]">{activeDemo.channelHeader}</span>
          <div class="flex flex-wrap items-center gap-3">
            <span class="hidden text-[var(--screen-scope-green)] sm:inline">{activeDemo.statusPill}</span>
            <button
              type="button"
              disabled={wasmRunning}
              class="dsp-btn on-accent inline-flex h-7 items-center gap-1.5 rounded-[4px] bg-[var(--accent-btn)] px-3 font-mono text-[11px] font-bold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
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

        <!-- Split Panes: Left .sn Source | Right Emitted ASM / Proof Log -->
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <div class="overflow-x-auto bg-[var(--screen-bg)] px-5 py-5 lg:col-span-6">
            <div class="mb-3 flex items-center justify-between border-b border-[var(--screen-line)] pb-2.5 font-mono text-xs text-[var(--screen-muted)]">
              <span class="font-semibold">{activeDemo.filename}</span>
              <span>SYNAPSE LANG v9.1.0</span>
            </div>
            <pre class="m-0 font-mono text-[0.85rem] leading-[1.74] text-[var(--screen-ink)]"><code>{@html sanitizedDemoHtml}</code></pre>
          </div>

          <div class="overflow-x-auto border-t border-[var(--screen-line)] bg-[var(--screen-bg)] px-5 py-5 lg:col-span-6 lg:border-t-0 lg:border-l">
            <div class="mb-3 flex items-center justify-between gap-2 border-b border-[var(--screen-line)] pb-2.5 font-mono text-xs">
              <span class="font-semibold text-[var(--screen-muted)]">{activeDemo.rightTitle}</span>
              <span class="font-semibold text-[var(--screen-scope-orange)]">{activeDemo.rightMetric}</span>
            </div>
            <pre class="m-0 font-mono text-[0.84rem] leading-[1.78]"><code>{#each activeDemo.rightLines as line, lIdx (lIdx)}{#if line.tone === 'hot'}<span class="block -ml-2.5 border-l-2 border-[var(--screen-scope-orange)] bg-white/[0.06] pl-2 text-[var(--screen-ink)]">{line.text}</span>{:else if line.tone === 'ok'}<span class="block font-semibold text-[var(--screen-scope-green)]">{line.text}</span>{:else if line.tone === 'cm'}<span class="block text-[#90a2b8]">{line.text}</span>{:else}<span class="block text-[var(--screen-ink)]">{line.text}</span>{/if}{/each}</code></pre>
          </div>
        </div>

        <!-- Built-in 1-Shot Burst Oscilloscope Meter -->
        <ScopeMeter
          statusText={scopeStatusText}
          burstNonce={scopeBurstNonce}
          statusOk={scopeStatusOk}
        />

        <!-- Live WASM Execution & Doc Footer Bar -->
        {#key `${demoTab}-${wasmResult?.elapsedMs ?? 'idle'}-${wasmError ?? ''}`}
          <div class="hero-terminal-reveal flex flex-wrap items-center justify-between gap-3 border-t border-[var(--screen-line)] bg-[var(--screen-bar)] px-5 py-3 font-mono text-xs">
            <div class="min-w-0 flex-1">
              {#if wasmError}
                <span class="text-[#ff7a72]">! {wasmError}</span>
              {:else if wasmResult}
                {#if wasmResult.ok}
                  <span class="tabular text-[var(--screen-scope-green)]">
                    ✓ LIVE WASM ({wasmResult.elapsedMs}ms) ·
                    {wasmResult.mode === 'verify'
                      ? `[snc verify] PASSED · ${wasmResult.fnCount} fns · unsafe=0 · smt=0`
                      : `stdout=${wasmResult.stdout.trim() || '0'} · steps=${wasmResult.stats.steps.toLocaleString()} · leaks=${wasmResult.stats.liveBlocks}`}
                  </span>
                {:else}
                  <span class="text-[#ff7a72]">
                    ! {wasmResult.trap?.message ?? wasmResult.diagnostics[0]?.message ?? 'WASM execution failed'}
                  </span>
                {/if}
              {:else}
                <span class="text-[var(--screen-scope-green)]">✓ {activeDemo.output}</span>
              {/if}
            </div>

            <div class="flex shrink-0 items-center gap-3">
              <button
                type="button"
                class="dsp-btn font-semibold text-[var(--screen-ink)] hover:underline"
                onclick={openDemoInPlayground}
              >
                {wikiStore.locale === 'ko' ? '에디터에서 열기 ↗' : 'Open in Editor ↗'}
              </button>
              <button
                type="button"
                class="dsp-btn font-semibold text-[var(--screen-scope-orange)] hover:underline"
                onclick={() => wikiStore.navigate(activeDemo.docSlug)}
              >
                {wikiStore.locale === 'ko' ? '문서 →' : 'Docs →'}
              </button>
            </div>
          </div>
        {/key}
      </div>
    </div>
  </section>

  <!-- CHUNK 3: BENCHMARK VELOCITY RACE -->
  <ChronographRace />

  <!-- CHUNK 4: SWISS BENTO 5 CORE STACKS (Progressive Disclosure) -->
  <section class="border-b border-[var(--border-fg)] bg-[var(--bg-rail)]">
    <div class="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">
            03 // ARCHITECTURAL STACK (PROGRESSIVE DISCLOSURE)
          </div>
          <h2 class="mt-1.5 mb-0 text-2xl font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.7rem]">
            {wikiStore.locale === 'ko'
              ? '인지 부하 없이 한눈에 파악하는 5대 코어 스택'
              : '5 Core Architecture Pillars at a Glance'}
          </h2>
        </div>
        <button
          type="button"
          class="dsp-btn rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]"
          onclick={() => wikiStore.navigatePath('/examples')}
        >
          {wikiStore.locale === 'ko' ? '실전 코드 쇼케이스 7종 →' : 'Browse 7 Examples →'}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {#each BENTO_CARDS as card (card.id)}
          <article
            class={[
              'flex flex-col gap-3 rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]',
              card.spanClass
            ]}
          >
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span class="font-bold tracking-wide text-[var(--accent-text)]">{card.kicker}</span>
              <span class="rounded-[4px] bg-[var(--ok-tint)] px-2 py-0.5 text-[11px] font-bold text-[var(--ok)]">
                {card.badge}
              </span>
            </div>

            <h3 class="m-0 text-lg font-extrabold tracking-[-0.02em] text-[var(--ink)]">
              {t(card.title, wikiStore.locale)}
            </h3>

            <p class="m-0 text-[0.9rem] leading-[1.7] text-[var(--ink-body)]">
              {t(card.desc, wikiStore.locale)}
            </p>

            {#if card.tags}
              <div class="flex flex-wrap gap-1.5 pt-1 font-mono text-xs">
                {#each card.tags as tag (tag.label)}
                  <span
                    class={[
                      'rounded-[4px] border px-2 py-0.5 font-semibold',
                      tag.accent
                        ? 'border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                        : 'border-[var(--border-fg)] bg-[var(--bg-rail)] text-[var(--ink-body)]'
                    ]}
                  >
                    {tag.label}
                  </span>
                {/each}
              </div>
            {/if}

            <div class="mt-auto space-y-2.5 border-t border-[var(--border-aux)] pt-3">
              {#if card.disclosureCode && card.disclosureLabel}
                <details class="gestalt-disclosure">
                  <summary class="font-mono text-xs font-bold text-[var(--ink-secondary)] hover:text-[var(--ink)]">
                    {t(card.disclosureLabel, wikiStore.locale)}
                  </summary>
                  <pre class="espresso-screen mt-2.5 mb-0 overflow-x-auto rounded-[4px] px-3.5 py-2.5 font-mono text-xs leading-[1.7] text-[var(--screen-ink)]"><code>{card.disclosureCode}</code></pre>
                </details>
              {/if}

              <div>
                <a
                  href={card.docPath}
                  class="font-mono text-xs font-bold text-[var(--accent-text)] no-underline hover:underline"
                  onclick={(e) => {
                    e.preventDefault();
                    wikiStore.navigatePath(card.docPath);
                  }}
                >
                  {wikiStore.locale === 'ko' ? '상세 문서 읽기 →' : 'Read guide →'}
                </a>
              </div>
            </div>
          </article>
        {/each}
      </div>

      <!-- Verification Gate Status Strip -->
      <div class="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {#each VERIFY_BADGES as badge, bIdx (bIdx)}
          <div class="flex items-center justify-between gap-2 rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)] px-4 py-3">
            <span class="text-xs font-semibold text-[var(--ink-secondary)]">{t(badge.label, wikiStore.locale)}</span>
            <span class="tabular shrink-0 whitespace-nowrap font-mono text-xs font-bold text-[var(--ok)]">
              {badge.status}
            </span>
          </div>
        {/each}
      </div>

      <!-- Progressive Disclosure: Interactive Hardware Labs (Silicon Die X-Ray & OWN-ISLAND Bench) -->
      <details class="gestalt-disclosure mt-6 rounded-[6px] border border-[var(--border-fg)] bg-[var(--bg-panel)]">
        <summary class="flex w-full items-center justify-between px-5 py-4 font-mono text-xs font-bold text-[var(--ink)] hover:bg-[var(--bg-panel-hover)]">
          <span>
            {wikiStore.locale === 'ko'
              ? '인터랙티브 하드웨어 랩 펼치기 (2.30 MiB 실리콘 다이 해부도 · OWN-ISLAND 슬랩 체험)'
              : 'Expand Interactive Hardware Labs (2.30 MiB Silicon Die X-Ray · OWN-ISLAND Slab Bench)'}
          </span>
        </summary>
        <div class="border-t border-[var(--border-fg)]">
          <SiliconDieXray />
          <OwnIslandLab onGuardEvent={(msg) => triggerScope(msg, false)} />
        </div>
      </details>
    </div>
  </section>

  <Footer />
</main>
