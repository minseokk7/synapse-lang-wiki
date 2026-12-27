import type { ContentBlock, LocalizedText } from './wiki';

export type ManualPartId = 'part1' | 'part2' | 'part3' | 'part4' | 'part5';

export type ManualDifficulty = 'beginner' | 'core' | 'intermediate' | 'advanced';

export type ManualRuntimeScope = 'browser' | 'local';

export interface ManualPart {
  readonly id: ManualPartId;
  readonly number: number;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly difficulty: ManualDifficulty;
}

export interface ManualSection {
  readonly id: string;
  readonly title: LocalizedText;
  readonly blocks: readonly ContentBlock[];
}

export interface ManualInlineLab {
  readonly id: string;
  readonly title: LocalizedText;
  readonly runtimeScope: ManualRuntimeScope;
  readonly prompt: LocalizedText;
  readonly filename: string;
  readonly starterCode: string;
  readonly solutionCode: string;
  readonly expectedOutputContains: readonly string[];
  readonly expectedExitCode?: number;
  readonly hint: LocalizedText;
  readonly localCommand?: string;
  readonly requiresSandboxLeakCheck?: boolean;
}

export interface ManualQuizQuestion {
  readonly id: string;
  readonly question: LocalizedText;
  readonly options: readonly LocalizedText[];
  readonly correctIndex: number;
  readonly explanation: LocalizedText;
}

export interface ManualChapter {
  readonly number: number;
  readonly slug: string;
  readonly partId: ManualPartId;
  readonly difficulty: ManualDifficulty;
  readonly estimatedMinutes: number;
  readonly runtimeScope: ManualRuntimeScope;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly objectives: readonly LocalizedText[];
  readonly keywords: readonly string[];
  readonly sections: readonly ManualSection[];
  readonly lab: ManualInlineLab;
  readonly quiz: readonly ManualQuizQuestion[];
  readonly relatedDocSlugs: readonly string[];
}

export interface ManualProgressSnapshot {
  readonly completedSlugs: readonly string[];
  readonly passedLabIds: readonly string[];
  readonly lastVisitedSlug: string | null;
}
