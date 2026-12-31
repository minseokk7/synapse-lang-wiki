import type { LocalizedText } from '../types/wiki';

/**
 * 홈 페이지(`/`) Braun × Silicon Instrument 랙 설정 및 상수 모듈
 * - 하드코딩 방지: 타이밍, 실리콘 다이 사양, OWN-ISLAND 슬랩 상수, 오실로스코프 파라미터를 단일 모듈로 관리합니다.
 */
export const HOME_MOTION_CONFIG = {
  kpiCountDurationMs: 700,
  kpiObserverThreshold: 0.2,
  raceMaxDurationMs: 1100,
  raceMinDurationMs: 320,
  raceObserverThreshold: 0.2,
  staggerStepMs: 60,
  heroWasmMaxSteps: 200_000,
  copyFeedbackMs: 1500,
  scopePhaseStep: 0.04,
  scopeBurstDecay: 0.94,
  islandTotalSlots: 8,
  islandInitialUsed: 3,
  islandSlotBytes: 16
} as const;

export interface HeroKpiMetric {
  readonly id: string;
  readonly figCode: string;
  readonly label: LocalizedText;
  readonly targetValue: number;
  readonly decimals: number;
  readonly suffix: string;
  readonly detail: LocalizedText;
  readonly ok?: boolean;
}

export const HOME_KPI_METRICS: readonly HeroKpiMetric[] = [
  {
    id: 'binary-size',
    figCode: 'FIG. 01',
    label: { ko: '단일 바이너리', en: 'Single Binary' },
    targetValue: 1.84,
    decimals: 2,
    suffix: ' MiB',
    detail: {
      ko: 'v8.0.0 Final LTS · AOT + VM + fmt + box · 4대 타깃 고정점',
      en: 'v8.0.0 Final LTS · AOT + VM + fmt + box · 4-target fixed point'
    }
  },
  {
    id: 'tcb-audit',
    figCode: 'FIG. 02',
    label: { ko: 'Micro-TCB 감사', en: 'Micro-TCB Audit' },
    targetValue: 1214,
    decimals: 0,
    suffix: ' fns',
    detail: {
      ko: '--strict --forbid-unsafe · Dual-Verifier .snmir v2 · smt 0',
      en: '--strict --forbid-unsafe · Dual-Verifier .snmir v2 · 0 smt'
    },
    ok: true
  },
  {
    id: 'n-body',
    figCode: 'FIG. 03',
    label: { ko: 'n-body (5M steps)', en: 'n-body (5M steps)' },
    targetValue: 170.5,
    decimals: 1,
    suffix: ' ms',
    detail: {
      ko: '4-Wide SLP + FMA3 · Rust -O3 추월 · 8.7 KB',
      en: '4-Wide SLP + FMA3 · beats Rust -O3 · 8.7 KB'
    }
  },
  {
    id: 'stdlib-targets',
    figCode: 'FIG. 04',
    label: { ko: '표준 모듈 / 타깃', en: 'Stdlib / Targets' },
    targetValue: 70,
    decimals: 0,
    suffix: ' / 8',
    detail: {
      ko: 'std/* 69 (+ std.container) + dsp_ui · 8 타깃',
      en: '69 std/* (+ std.container) + dsp_ui · 8 targets'
    }
  }
] as const;

export interface SiliconDieBlock {
  readonly id: 'aot' | 'ssa' | 'tcb' | 'vm' | 'snn' | 'tooling';
  readonly code: string;
  readonly share: string;
  readonly spanClass: string;
  readonly name: LocalizedText;
  readonly sub: string;
  readonly badge: string;
  readonly title: LocalizedText;
  readonly desc: LocalizedText;
  readonly docSlug: string;
  readonly accentOk?: boolean;
}

export const SILICON_DIE_BLOCKS: readonly SiliconDieBlock[] = [
  {
    id: 'aot',
    code: 'DIE 01',
    share: '31%',
    spanClass: 'col-span-6 sm:col-span-3',
    name: { ko: 'AOT 네이티브 코드젠', en: 'AOT Native Codegen' },
    sub: 'PE32+ · ELF64 · ARM64 · WASM',
    badge: '8 TARGETS',
    title: {
      ko: '링커·LLVM 없는 8종 타깃 직접 기계어 방출',
      en: 'Direct 8-Target Machine Code Emission (Zero LLVM/Linker)'
    },
    desc: {
      ko: 'Windows PE32+/DLL, Linux Static PIE ELF64, ARM64 Linux/macOS, WebAssembly 1.0, 바이트코드(.snb)까지 외부 툴체인 없이 1.84 MiB 단일 바이너리에서 직접 생성합니다.',
      en: 'Emits Windows PE32+/DLL, Linux Static PIE ELF64, ARM64 Linux/macOS, WebAssembly 1.0, and .snb bytecode directly from one 1.84 MiB binary.'
    },
    docSlug: 'cross-compile-deploy'
  },
  {
    id: 'ssa',
    code: 'DIE 02',
    share: '22%',
    spanClass: 'col-span-6 sm:col-span-3',
    name: { ko: 'SSA-O3 · 4-Wide SLP', en: 'SSA-O3 & 4-Wide SLP' },
    sub: 'SLP4 · Unroll · Peel · 0-VEX SSE2',
    badge: 'BEATS RUST -O3',
    title: {
      ko: '4-Wide f64 SLP · 소형 언롤 · 루프 필링 + 0-VEX SSE2 폴백',
      en: '4-Wide f64 SLP, Small Unroll & Loop Peeling + 0-VEX SSE2 Fallback'
    },
    desc: {
      ko: '최상단 파이프라이닝 4-wide f64 SLP, SESE 소형 언롤, 루프 필링·역방향 IV, XMM Remat 폴딩으로 fannkuch·n-body 모두에서 Rust -O3를 추월하며 --cpu sse2 0-VEX를 보장합니다.',
      en: 'Top-pipelined 4-wide f64 SLP, SESE small unroll, loop peeling, reverse IV, and XMM remat folding beat Rust -O3 on both fannkuch & n-body with audited 0-VEX SSE2 fallback.'
    },
    docSlug: 'benchmarks'
  },
  {
    id: 'tcb',
    code: 'DIE 03',
    share: '14%',
    spanClass: 'col-span-6 sm:col-span-2',
    name: { ko: 'Micro-TCB', en: 'Micro-TCB' },
    sub: '1,214 fns · smt=0',
    badge: '1214 FNS · DUAL-VERIFY',
    title: {
      ko: '독립 검증 커널 & 구체 반례 smtWitness',
      en: 'Independent Verification Kernel & Concrete smtWitness'
    },
    desc: {
      ko: '컴파일러 자기 자신을 포함한 모든 함수의 능력 이펙트, 3-Hop SMT 계약, Tainted/Secret 정보흐름을 Fail-Closed 증명하고 위반 시 구체 반례를 JSON으로 출력합니다.',
      en: 'Audits capability effects, 3-hop SMT contracts, and Tainted/Secret information flow fail-closed with concrete JSON smtWitness counterexamples.'
    },
    docSlug: 'effects-contracts',
    accentOk: true
  },
  {
    id: 'vm',
    code: 'DIE 04',
    share: '15%',
    spanClass: 'col-span-6 sm:col-span-2',
    name: { ko: 'Production VM', en: 'Production VM' },
    sub: '--sandbox · PBT',
    badge: 'SANDBOX',
    title: {
      ko: '세대 격리 힙 + TCO + prop_* PBT 내장 VM',
      en: 'Generational-Heap Sandbox VM with TCO & prop_* PBT'
    },
    desc: {
      ko: 'UAF(107)·Double-Free(108)·OOB(109)·Leak(111)를 즉시 차단하는 샌드박스 VM, --mock-time 결정론 시계, 다중 파일 b6 증분 테스트 캐시를 제공합니다.',
      en: 'Isolates untrusted code with generational UAF/DF/OOB/Leak traps, deterministic --mock-time, prop_* shrinking PBT, and b6 incremental caching.'
    },
    docSlug: 'vm-interpreter'
  },
  {
    id: 'snn',
    code: 'DIE 05',
    share: '10%',
    spanClass: 'col-span-6 sm:col-span-2',
    name: { ko: 'SNN · Zero-UI', en: 'SNN & Zero-UI' },
    sub: '48kHz · 69 std',
    badge: '< 50 µs',
    title: {
      ko: '48kHz Q16.16 오디오 DSP & 네이티브 UI',
      en: '48kHz Q16.16 Audio DSP & Zero-WebView Native UI'
    },
    desc: {
      ko: '무할당 결정론 SNN, 8종 통일 대수(std.algebra), OpenGL/SW 기반 브라우저 없는 선언형 <dsp-*> UI 엔진을 단일 언어 스택으로 구동합니다.',
      en: 'Runs zero-alloc deterministic Q16.16 SNNs, 8-system std.algebra, and a native HTML/CSS + <dsp-*> UI stack without WebView.'
    },
    docSlug: 'zero-webview-ui'
  },
  {
    id: 'tooling',
    code: 'DIE 06',
    share: '8%',
    spanClass: 'col-span-6',
    name: {
      ko: '내장 LSP 3.0 · snc fmt · snc box 컨테이너 · DAP · Ed25519 · b6 캐시',
      en: 'Built-in LSP 3.0 · snc fmt · snc box Container · DAP · Ed25519 · b6 Cache'
    },
    sub: 'ALL IN 1 EXE',
    badge: 'LSP + DAP + ED25519',
    title: {
      ko: '단일 바이너리에 통합된 전체 개발 도구 체인',
      en: 'Complete Developer Toolchain Inside One Executable'
    },
    desc: {
      ko: 'snc lsp, snc dap 라이브 디버거, RFC 8032 Ed25519 패키지 서명·검증, FIPS 180-4 SHA-256 해시 검증기를 별도 설치 없이 즉시 실행합니다.',
      en: 'Ships snc lsp, snc dap live debugger, zero-dep RFC 8032 Ed25519 signing, and FIPS 180-4 SHA-256 verification out of the box.'
    },
    docSlug: 'cli-tooling',
    accentOk: true
  }
] as const;

export interface CompilePipelineStage {
  readonly id: 'source' | 'verify' | 'optimize' | 'emit';
  readonly stepNo: string;
  readonly label: LocalizedText;
  readonly sub: string;
  readonly detail: LocalizedText;
  readonly docSlug: string;
}

export const COMPILE_PIPELINE_STAGES: readonly CompilePipelineStage[] = [
  {
    id: 'source',
    stepNo: '01',
    label: { ko: '.sn 소스 · 매크로', en: '.sn Source & Macros' },
    sub: 'OWN-ISLAND · #[derive] · provide · scope',
    detail: {
      ko: '5계층 OWN-ISLAND 소유권, RAII provide/scope 블록, #[derive(Json, Cli, SqlRow, HttpApi)]를 단일 프론트엔드에서 파싱합니다.',
      en: 'Parses 5-tier OWN-ISLAND ownership, RAII provide/scope blocks, and #[derive(Json, Cli, SqlRow, HttpApi)] in one frontend.'
    },
    docSlug: 'syntax-types'
  },
  {
    id: 'verify',
    stepNo: '02',
    label: { ko: '이펙트 · 3-Hop SMT', en: 'Effects & 3-Hop SMT' },
    sub: 'Micro-TCB · smtWitness · Taint',
    detail: {
      ko: '능력 이펙트(pure/io/mem/ffi/gc), 3-Hop SMT 계약·구체 반례 Witness, Tainted/Secret 정보흐름을 컴파일 전에 Fail-Closed 증명합니다.',
      en: 'Proves capability effects, 3-hop SMT contracts with concrete smtWitness counterexamples, and Tainted/Secret flow fail-closed.'
    },
    docSlug: 'effects-contracts'
  },
  {
    id: 'optimize',
    stepNo: '03',
    label: { ko: 'SSA-O3 · Pure-VEX', en: 'SSA-O3 & Pure-VEX' },
    sub: 'GVN · LICM · FMA3 · 0-VEX SSE2',
    detail: {
      ko: 'SSA-O3(GVN/LICM/SROA)와 AVX2/FMA3(구형 CPU용 0-VEX SSE2 Dekker 폴백) 및 ARM64 NEON 결정론 Q16.16 DSP 커널을 직접 최적화합니다.',
      en: 'Runs SSA-O3, AVX2/FMA3 (with audited 0-VEX SSE2 Dekker fallback), and ARM64 NEON deterministic Q16.16 DSP lowering.'
    },
    docSlug: 'benchmarks'
  },
  {
    id: 'emit',
    stepNo: '04',
    label: { ko: '8종 타깃 · 프로덕션 VM', en: '8 Targets & Prod VM' },
    sub: 'PE / ELF / ARM64 / WASM / --vm',
    detail: {
      ko: 'LLVM·링커 없이 PE32+/DLL, Static PIE ELF64, ARM64, WASM을 직접 방출하거나 세대 격리 샌드박스 바이트코드 VM(--vm)으로 즉시 실행합니다.',
      en: 'Directly emits PE32+/DLL, Static PIE ELF64, ARM64, and WASM without LLVM/linker, or runs instantly in the sandboxed VM (--vm).'
    },
    docSlug: 'vm-interpreter'
  }
] as const;
