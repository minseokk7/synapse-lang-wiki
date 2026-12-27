export type Locale = 'ko' | 'en';

export type PageKind = 'home' | 'learn' | 'playground' | 'install' | 'benchmarks' | 'examples' | 'docs';

export interface LocalizedText {
  readonly ko: string;
  readonly en: string;
}

export type CodeLang = 'sn' | 'powershell' | 'bash' | 'toml' | 'html' | 'css' | 'text';

export type CalloutTone = 'info' | 'tip' | 'warning' | 'security';

export interface TableColumn {
  readonly label: LocalizedText;
  readonly align?: 'left' | 'center' | 'right';
}

export interface MetricCardItem {
  readonly label: LocalizedText;
  readonly value: string;
  readonly detail: LocalizedText;
  readonly accent: 'blue' | 'cyan' | 'green' | 'violet' | 'amber';
}

export type ContentBlock =
  | {
      readonly kind: 'paragraph';
      readonly text: LocalizedText;
    }
  | {
      readonly kind: 'code';
      readonly lang: CodeLang;
      readonly filename?: string;
      readonly caption?: LocalizedText;
      readonly code: string;
    }
  | {
      readonly kind: 'callout';
      readonly tone: CalloutTone;
      readonly title: LocalizedText;
      readonly body: LocalizedText;
    }
  | {
      readonly kind: 'list';
      readonly ordered?: boolean;
      readonly items: readonly {
        readonly lead?: LocalizedText;
        readonly text: LocalizedText;
      }[];
    }
  | {
      readonly kind: 'table';
      readonly caption?: LocalizedText;
      readonly columns: readonly TableColumn[];
      readonly rows: readonly (readonly (string | LocalizedText)[])[];
    }
  | {
      readonly kind: 'metrics';
      readonly items: readonly MetricCardItem[];
    }
  | {
      readonly kind: 'benchmarks';
    }
  | {
      readonly kind: 'tierDiagram';
    }
  | {
      readonly kind: 'stdCatalog';
    }
  | {
      readonly kind: 'errorTable';
    }
  | {
      readonly kind: 'releaseAssets';
    };

export interface WikiSection {
  readonly id: string;
  readonly title: LocalizedText;
  readonly blocks: readonly ContentBlock[];
}

export type CategoryId =
  | 'start'
  | 'language'
  | 'runtime'
  | 'domains'
  | 'compiler'
  | 'reference';

export interface WikiCategory {
  readonly id: CategoryId;
  readonly title: LocalizedText;
  readonly order: number;
}

export interface WikiArticle {
  readonly slug: string;
  readonly category: CategoryId;
  readonly badge: LocalizedText;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly keywords: readonly string[];
  readonly sections: readonly WikiSection[];
}

export interface BenchmarkEntry {
  readonly language: string;
  readonly runtime: string;
  readonly medianMs: number;
  readonly minMs?: number;
  readonly binaryKb?: number;
  readonly buildMs?: number;
  readonly isSynapse?: boolean;
  readonly note?: LocalizedText;
}

export interface BenchmarkSuite {
  readonly id: string;
  readonly title: LocalizedText;
  readonly workload: LocalizedText;
  readonly checksum: string;
  readonly unit: 'ms';
  readonly insight: LocalizedText;
  readonly entries: readonly BenchmarkEntry[];
}

export type StdCategoryId =
  | 'all'
  | 'core'
  | 'memory'
  | 'os_async'
  | 'snn_dsp'
  | 'ui_engine'
  | 'security_ffi';

export interface StdModuleItem {
  readonly name: string;
  readonly file: string;
  readonly category: Exclude<StdCategoryId, 'all'>;
  readonly targets: string;
  readonly summary: LocalizedText;
  readonly apis: readonly string[];
}

export interface ErrorCodeItem {
  readonly code: string;
  readonly diagnosticId: string;
  readonly stage:
    | 'lexer'
    | 'parser'
    | 'type'
    | 'ownership'
    | 'effect'
    | 'contract'
    | 'security'
    | 'island'
    | 'codegen';
  readonly summary: LocalizedText;
  readonly fix: LocalizedText;
}

export type ExampleCategoryId =
  | 'all'
  | 'systems'
  | 'memory'
  | 'vm_sandbox'
  | 'snn_dsp'
  | 'ui_wasm'
  | 'ffi_net';

export type ExampleRuntimeScope = 'browser' | 'local';

export interface ExampleShowcaseItem {
  readonly id: string;
  readonly category: Exclude<ExampleCategoryId, 'all'>;
  readonly runtimeScope: ExampleRuntimeScope;
  readonly dependencyNote?: LocalizedText;
  readonly badge: LocalizedText;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly filename: string;
  readonly command: string;
  readonly output: string;
  readonly highlights: readonly LocalizedText[];
  readonly code: string;
  readonly relatedDocSlug: string;
}

export interface SearchHit {
  readonly id: string;
  readonly kind: 'page' | 'manual' | 'article' | 'section' | 'stdlib' | 'error' | 'example';
  readonly path: string;
  readonly sectionId?: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly score: number;
}
