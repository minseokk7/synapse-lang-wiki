import type { ManualChapter, ManualPart, ManualPartId } from '../../types/manual';
import { MANUAL_PART1_CHAPTERS } from './part1Basics';
import { MANUAL_PART2_CHAPTERS } from './part2Safety';
import { MANUAL_PART3_CHAPTERS } from './part3MemoryConcurrency';
import { MANUAL_PART4_CHAPTERS } from './part4VmSimdFfi';
import { MANUAL_PART5_CHAPTERS } from './part5DomainsDeploy';

export const MANUAL_PARTS: readonly ManualPart[] = [
  {
    id: 'part1',
    number: 1,
    title: { ko: 'Part 1 · 첫걸음과 언어 기초', en: 'Part 1 · Foundations & Core Syntax' },
    subtitle: {
      ko: '0장 문법 치트시트(✅/❌ 대조표), 이중 실행 엔진, 불변성·타입·비트 연산, 능력 이펙트 8종, 람다/TCO, 구조체·#[derive]·열거형·match',
      en: 'Ch 0 grammar cheatsheet (✅/❌ guide), dual AOT/VM engine, types & bitwise ops, 8 effects, lambdas/TCO, structs/#[derive]/enums/match'
    },
    difficulty: 'beginner'
  },
  {
    id: 'part2',
    number: 2,
    title: { ko: 'Part 2 · 추상화, 소유권과 정적 검증', en: 'Part 2 · Abstraction, Ownership & Verification' },
    subtitle: {
      ko: '제네릭·트레이트·매크로·#[cfg], Zero-Lifetime 소유권·원시 포인터, 3-Hop SMT 계약과 Tainted/Secret 보안',
      en: 'Generics, traits, macros & #[cfg], Zero-Lifetime ownership, 3-Hop SMT contracts & Tainted/Secret security'
    },
    difficulty: 'core'
  },
  {
    id: 'part3',
    number: 3,
    title: { ko: 'Part 3 · 자료구조, OWN-ISLAND와 동시성', en: 'Part 3 · Collections, OWN-ISLAND & Concurrency' },
    subtitle: {
      ko: '문자열·UTF-8·컬렉션, OWN-ISLAND 5계층 + GenHandle/RefCell, async/await·OS 스레드·락프리 링버퍼',
      en: 'Strings, UTF-8 & collections, OWN-ISLAND 5-tier + GenHandle/RefCell, async/await, OS threads & lock-free rings'
    },
    difficulty: 'intermediate'
  },
  {
    id: 'part4',
    number: 4,
    title: { ko: 'Part 4 · 프로덕션 VM, 네트워크, SIMD와 FFI', en: 'Part 4 · Production VM, Net, SIMD & FFI' },
    subtitle: {
      ko: '격리 샌드박스·테스트, synapse.toml·파일·HTTPS·JSON, Pure-VEX/FMA3·dd128·C/Rust/C++ FFI & 자동 바인딩',
      en: 'Sandbox & testing, synapse.toml/files/HTTPS/JSON, Pure-VEX/FMA3, dd128 & C/Rust/C++ FFI auto-bindgen'
    },
    difficulty: 'intermediate'
  },
  {
    id: 'part5',
    number: 5,
    title: { ko: 'Part 5 · 네이티브 UI, SNN/MDW, 디버깅과 배포', en: 'Part 5 · Native UI, SNN/MDW, Debugging & Shipping' },
    subtitle: {
      ko: 'Zero-WebView UI & synapse-dsp-ui, Q16.16 SNN·48kHz 오디오·MDW 정책, 컴파일러·LSP/DAP·Ed25519·8종 크로스 배포',
      en: 'Zero-WebView UI & synapse-dsp-ui, Q16.16 SNN/audio/MDW policies, compiler internals, LSP/DAP, Ed25519 & 8-target shipping'
    },
    difficulty: 'advanced'
  }
] as const;

export const MANUAL_CHAPTERS: readonly ManualChapter[] = [
  ...MANUAL_PART1_CHAPTERS,
  ...MANUAL_PART2_CHAPTERS,
  ...MANUAL_PART3_CHAPTERS,
  ...MANUAL_PART4_CHAPTERS,
  ...MANUAL_PART5_CHAPTERS
];

export const MANUAL_CHAPTERS_BY_SLUG: ReadonlyMap<string, ManualChapter> = new Map(
  MANUAL_CHAPTERS.map((ch) => [ch.slug, ch])
);

export const MANUAL_PARTS_BY_ID: ReadonlyMap<ManualPartId, ManualPart> = new Map(
  MANUAL_PARTS.map((p) => [p.id, p])
);

export function getChaptersByPart(partId: ManualPartId): readonly ManualChapter[] {
  return MANUAL_CHAPTERS.filter((ch) => ch.partId === partId);
}

export function getAdjacentChapters(slug: string): {
  readonly prev: ManualChapter | null;
  readonly next: ManualChapter | null;
} {
  const index = MANUAL_CHAPTERS.findIndex((ch) => ch.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? MANUAL_CHAPTERS[index - 1] : null,
    next: index < MANUAL_CHAPTERS.length - 1 ? MANUAL_CHAPTERS[index + 1] : null
  };
}
