import type { LocalizedText } from '../types/wiki';

/**
 * 홈 페이지(`/`) 전용 게슈탈트 홍보 모션 상수 및 컴파일 파이프라인 설정 모듈
 * - 하드코딩 방지: 모든 타이밍, 뷰포트 임계값, WASM 실행 제한 상수를 단일 모듈로 관리합니다.
 * - `/docs/*`, `/learn/*` 등 정적 문서 읽기 영역에는 적용하지 않습니다.
 */
export const HOME_MOTION_CONFIG = {
  kpiCountDurationMs: 720,
  kpiObserverThreshold: 0.25,
  raceMaxDurationMs: 1250,
  raceMinDurationMs: 360,
  raceObserverThreshold: 0.2,
  pillarStaggerStepMs: 60,
  pillarObserverThreshold: 0.15,
  heroWasmMaxSteps: 200_000,
  copyFeedbackMs: 1500
} as const;

export interface CompilePipelineStage {
  readonly id: 'source' | 'verify' | 'optimize' | 'emit';
  readonly stepNo: string;
  readonly label: LocalizedText;
  readonly sub: string;
  readonly detail: LocalizedText;
  readonly linkedPillarIndex: number;
}

export const COMPILE_PIPELINE_STAGES: readonly CompilePipelineStage[] = [
  {
    id: 'source',
    stepNo: '01',
    label: { ko: '.sn 소스 · 매크로', en: '.sn Source & Macros' },
    sub: 'OWN-ISLAND · #[derive] · #[cfg]',
    detail: {
      ko: '5계층 OWN-ISLAND 소유권, RAII provide/scope 블록, 선언적 #[derive(Json, Cli, SqlRow)]를 단일 프론트엔드에서 파싱합니다.',
      en: 'Parses 5-tier OWN-ISLAND ownership, RAII provide/scope blocks, and declarative #[derive(Json, Cli, SqlRow)] in one zero-dep frontend.'
    },
    linkedPillarIndex: 1
  },
  {
    id: 'verify',
    stepNo: '02',
    label: { ko: '이펙트 · 3-Hop SMT', en: 'Effects & 3-Hop SMT' },
    sub: 'Micro-TCB · smtWitness · Taint',
    detail: {
      ko: '능력 이펙트(pure/io/mem/ffi/gc), 3-Hop SMT 계약·구체 반례 Witness, Tainted/Secret 정보흐름을 컴파일 전에 Fail-Closed 증명합니다.',
      en: 'Proves capability effects, 3-hop SMT contracts with concrete smtWitness counterexamples, and Tainted/Secret flow fail-closed before codegen.'
    },
    linkedPillarIndex: 2
  },
  {
    id: 'optimize',
    stepNo: '03',
    label: { ko: 'SSA-O3 · Pure-VEX', en: 'SSA-O3 & Pure-VEX' },
    sub: 'GVN · LICM · FMA3 · 0-VEX SSE2',
    detail: {
      ko: 'SSA-O3(GVN/LICM/SROA)와 AVX2/FMA3(구형 CPU용 0-VEX SSE2 Dekker 폴백) 및 ARM64 NEON 결정론 Q16.16 DSP 커널을 직접 최적화합니다.',
      en: 'Runs SSA-O3 (GVN/LICM/SROA), AVX2/FMA3 (with 0-VEX SSE2 Dekker fallback), and ARM64 NEON deterministic Q16.16 DSP lowering.'
    },
    linkedPillarIndex: 3
  },
  {
    id: 'emit',
    stepNo: '04',
    label: { ko: '8종 타깃 · 프로덕션 VM', en: '8 Targets & Prod VM' },
    sub: 'PE / ELF / ARM64 / WASM / --vm',
    detail: {
      ko: 'LLVM·링커 없이 PE32+/DLL, Static PIE ELF64, ARM64, WASM을 직접 방출하거나 세대 격리 샌드박스 바이트코드 VM(--vm)으로 즉시 실행합니다.',
      en: 'Directly emits PE32+/DLL, Static PIE ELF64, ARM64, and WASM with zero LLVM/linker, or executes instantly in the sandboxed bytecode VM (--vm).'
    },
    linkedPillarIndex: 0
  }
] as const;

export interface HeroKpiMetric {
  readonly id: string;
  readonly label: LocalizedText;
  readonly targetValue: number;
  readonly decimals: number;
  readonly prefix: string;
  readonly suffix: string;
  readonly detail: LocalizedText;
  readonly ok?: boolean;
}

export const HOME_KPI_METRICS: readonly HeroKpiMetric[] = [
  {
    id: 'binary-size',
    label: { ko: '단일 바이너리 (AOT + VM)', en: 'Single Binary (AOT + VM)' },
    targetValue: 2.01,
    decimals: 2,
    prefix: '',
    suffix: ' MB',
    detail: {
      ko: '4-Way 비트 동일 고정점 · 외부 툴체인 0%',
      en: '4-Way bit-identical fixed point · zero deps'
    }
  },
  {
    id: 'tcb-audit',
    label: { ko: 'Micro-TCB 자가 감사', en: 'Micro-TCB Self-Audit' },
    targetValue: 941,
    decimals: 0,
    prefix: '',
    suffix: ' fns',
    detail: {
      ko: '--strict --forbid-unsafe · unsafe 0건 · SMT 0건',
      en: '--strict --forbid-unsafe · 0 unsafe · 0 SMT'
    },
    ok: true
  },
  {
    id: 'binary-trees',
    label: { ko: 'binary-trees (N=18)', en: 'binary-trees (N=18)' },
    targetValue: 280.4,
    decimals: 1,
    prefix: '',
    suffix: ' ms',
    detail: {
      ko: 'OWN-ISLAND · Rust 아레나(329.4 ms) 추월 · 8.0 KB',
      en: 'OWN-ISLAND · beats Rust Arena (329.4 ms) · 8.0 KB'
    }
  },
  {
    id: 'stdlib-targets',
    label: { ko: '표준 모듈 / 빌드 타깃', en: 'Stdlib / Build Targets' },
    targetValue: 62,
    decimals: 0,
    prefix: '',
    suffix: ' / 8',
    detail: {
      ko: 'std/* 61 + dsp_ui (1,088 API) · 8종 타깃',
      en: '61 std/* + dsp_ui (1,088 APIs) · 8 targets'
    }
  }
] as const;
