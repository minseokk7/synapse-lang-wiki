/**
 * 초경량 라우팅 · 내비게이션 · SEO 메타데이터 매니페스트
 * - 초기 메인 번들(index.js)에 문서/매뉴얼 전체 본문(~400KB)이 동기 포함되지 않도록 메타 정보만 분리합니다.
 */
import type { CategoryId, LocalizedText } from '../types/wiki';

export interface ArticleMeta {
  readonly slug: string;
  readonly category: CategoryId;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export interface ManualChapterMeta {
  readonly slug: string;
  readonly number: number;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export const ARTICLE_METAS: readonly ArticleMeta[] = [
  {
    "slug": "overview",
    "category": "start",
    "title": {
      "ko": "Synapse Lang 개요",
      "en": "Synapse Lang Overview"
    },
    "summary": {
      "ko": "Cargo·Rust·LLVM·MSVC 의존성 0%의 순수 자가 호스팅 시스템 프로그래밍 언어. AOT 네이티브 컴파일러와 프로덕션 바이트코드 VM 인터프리터를 단일 `snc` 바이너리에 통합하고 OWN-ISLAND 5계층 메모리, 정적 SMT 계약, 능력 이펙트, SNN 오디오 DSP, Zero-WebView UI를 제공합니다.",
      "en": "A zero-dependency, self-hosting systems programming language uniting an AOT native compiler and a production bytecode VM interpreter inside a single `snc` binary — with OWN-ISLAND 5-tier memory, static SMT contracts, capability effects, SNN DSP, and Zero-WebView UI."
    }
  },
  {
    "slug": "tour",
    "category": "start",
    "title": {
      "ko": "빠른 시작 가이드",
      "en": "Quickstart Guide"
    },
    "summary": {
      "ko": "Hello World부터 불변 바인딩, 함수와 능력 이펙트, 구조체·열거형·패턴 매칭, Zero-Lifetime 소유권(`let own`/`defer`/`region`), 그리고 AOT·VM 이중 실행까지 5단계로 익힙니다.",
      "en": "Learn Synapse Lang in 5 progressive steps: Hello World, bindings & capability effects, structs/enums/match, zero-lifetime ownership (`let own`/`defer`/`region`), and dual AOT + VM execution."
    }
  },
  {
    "slug": "project-structure",
    "category": "start",
    "title": {
      "ko": "프로젝트 구조 · synapse.toml · 모듈 · 테스트",
      "en": "Project Structure, synapse.toml, Modules & Testing"
    },
    "summary": {
      "ko": "`snc init`으로 생성되는 표준 프로젝트 디렉터리 구조, `synapse.toml` 매니페스트, `use` 모듈 해결 규칙, 그리고 `snc test` 유닛/통합 테스트 작성법을 안내합니다.",
      "en": "Covers standard `snc init` project layout, `synapse.toml` manifest fields, `use` module resolution rules, and writing unit/integration tests with `snc test`."
    }
  },
  {
    "slug": "migration-guides",
    "category": "start",
    "title": {
      "ko": "타 언어에서 Synapse Lang으로 넘어오기",
      "en": "Coming from Rust, C/C++, Go/Zig & TypeScript"
    },
    "summary": {
      "ko": "Rust, C/C++, Go/Zig, TypeScript/Python 개발자가 기존 멘탈 모델을 Synapse Lang의 OWN-ISLAND, 능력 이펙트, SMT 계약, AOT+VM 이중 엔진으로 빠르게 매핑할 수 있는 대조표입니다.",
      "en": "Side-by-side mental-model mapping for developers coming from Rust, C/C++, Go/Zig, and TypeScript/Python into Synapse Lang’s OWN-ISLAND, capability effects, SMT contracts, and dual AOT+VM engine."
    }
  },
  {
    "slug": "recipes-cookbook",
    "category": "start",
    "title": {
      "ko": "실전 쿡북: CLI · 파일/JSON · 정렬/맵 · 멀티스레드 · C FFI 레시피",
      "en": "Practical Cookbook: CLI, Files/JSON, Maps, Threads & C FFI Recipes"
    },
    "summary": {
      "ko": "조각 코드가 아니라 `main()`부터 자원 정리(`defer`/`let own`)까지 끝까지 실행되고 `--leak-fail`을 통과하는 5가지 실전 애플리케이션 레시피를 모았습니다.",
      "en": "Five end-to-end runnable application recipes complete with `main()`, deterministic `defer`/`let own` cleanup, and verified outputs."
    }
  },
  {
    "slug": "syntax-types",
    "category": "language",
    "title": {
      "ko": "문법 · 타입 시스템 · 제어문 · 내장 함수 완전 레퍼런스",
      "en": "Complete Reference: Syntax, Types, Control Flow & Builtins"
    },
    "summary": {
      "ko": "원시 타입과 리터럴, 연산자 우선순위, `if`/`while`/`for`/`match` 제어문, `struct`/`enum`/`impl`, 배열·원시 메모리, 컴파일러 내장 함수 전체 표(필수 `effects` 포함), 렉시컬 클로저, 16-파라미터 ABI를 총정리합니다.",
      "en": "Complete reference covering primitive types and literals, operator precedence, `if`/`while`/`for`/`match` control flow, `struct`/`enum`/`impl`, arrays & raw memory, every compiler builtin with required `effects`, lexical closures, and the 16-parameter ABI."
    }
  },
  {
    "slug": "generics-traits-macros",
    "category": "language",
    "title": {
      "ko": "제네릭 · 트레이트 · 위생 매크로 · #[cfg] 완전 가이드",
      "en": "Complete Guide: Generics, Traits, Hygienic Macros & #[cfg]"
    },
    "summary": {
      "ko": "단형화 제네릭(`snc_generics.sn`), 정적/동적 트레이트 디스패치(`impl Trait for Struct`, `E84`, `dyn Trait`), 반복 패턴·폴딩 `macro_rules!`, 그리고 플랫폼·엔진 조건부 컴파일 `#[cfg(...)]` 전체 프레디케이트를 상세히 다룹니다.",
      "en": "Detailed guide to monomorphized generics, static/dynamic trait dispatch (`E84`, `dyn Trait`), `macro_rules!` repetition & folding, and every `#[cfg(...)]` platform/engine predicate."
    }
  },
  {
    "slug": "effects-contracts",
    "category": "language",
    "title": {
      "ko": "능력 이펙트 · RAII 소유권 · SMT 계약 · 정보 흐름 보안",
      "en": "Capability Effects, RAII Ownership, SMT Contracts & Security Types"
    },
    "summary": {
      "ko": "함수 능력 이펙트 8종과 전파 규칙(`E47`), `let own`/`defer`/`region`/`move` Zero-Lifetime 소유권, 3-Hop 차분 그래프 SMT(`requires`/`ensures`/`invariant`), `Tainted`/`Secret`/`Trusted` 보안 타입과 Micro-TCB 감사를 상세히 정리합니다.",
      "en": "Comprehensive guide to all 8 capability effects and propagation (`E47`), `let own`/`defer`/`region`/`move` RAII ownership, 3-hop SMT contracts, `Tainted`/`Secret`/`Trusted` information-flow security, and Micro-TCB audits."
    }
  },
  {
    "slug": "error-handling",
    "category": "language",
    "title": {
      "ko": "오류 처리: Result · Option · ? 전파 · 패닉 백트레이스",
      "en": "Error Handling: Result, Option, ? Propagation & Panic Backtrace"
    },
    "summary": {
      "ko": "복구 가능한 오류(`enum` 결과 타입, `std.result`, `std.option`, `?` 조기 반환)와 복구 불가능한 불변식 위반(`panic`/`assert` 16-프레임 백트레이스 + `exit 101` vs VM `E_VM_PANIC 113`)의 설계 기준과 실전 패턴을 정리합니다.",
      "en": "Practical patterns distinguishing recoverable errors (`enum`, `std.result`, `std.option`, `?` early return) from unrecoverable invariant violations (`panic`/`assert` 16-frame native backtrace with exit `101` vs VM `E_VM_PANIC 113`)."
    }
  },
  {
    "slug": "provide-pbt-concurrency-derive",
    "category": "language",
    "title": {
      "ko": "`provide` 모킹 · CEGAR 자동 축소 PBT · 구조적 동시성 · `#[derive(Json, Cli, SqlRow)]`",
      "en": "`provide` Mocking, CEGAR Shrinking PBT, Structured Concurrency & `#[derive(Json, Cli, SqlRow)]`"
    },
    "summary": {
      "ko": "전역 상태 없이 OS/파일/시계/HTTP 의존성을 교체하는 RAII `provide` 문법, 반례 자동 축소와 CEGAR 경계 힌트를 출력하는 `std.prop`·`b5:` 인과 테스트 캐시·SMT Witness, 결정론적 구조적 동시성(`race`/`timeout`/`fut_scope_*`), 선언적 `#[derive(Json, Cli, SqlRow)]`를 총정리합니다.",
      "en": "Complete guide to RAII `provide` service mocking, auto-shrinking CEGAR Property-Based Testing (`std.prop`, `b5:` incremental cache, SMT counterexample witnesses), structured concurrency (`race`, `timeout`, `fut_scope_*`, deterministic ticks), and declarative `#[derive(Json, Cli, SqlRow)]`."
    }
  },
  {
    "slug": "strings-collections",
    "category": "language",
    "title": {
      "ko": "문자열(`str` · `std.str` · `std.utf8`) · 슬라이스 · 컬렉션 완전 가이드",
      "en": "Complete Guide: Strings, UTF-8, Slices & Collections"
    },
    "summary": {
      "ko": "불변 NUL-종료 `str` 리터럴과 동적 힙 문자열 `std.str`, RFC 3629 엄격 `std.utf8`, 경계 안전 `std.slice`/`tup2`·`tup3`, `std.vec`·`std.map`·`std.collections`(`StrMap`/Introsort/이진탐색)·`std.iter`의 내부 레이아웃, 반환 규약, 실전 패턴과 흔한 함정을 총정리합니다.",
      "en": "Deep dive into NUL-terminated `str` literals, dynamic `std.str`, strict RFC 3629 `std.utf8`, bounds-checked `std.slice`/tuples, and `std.vec`/`std.map`/`std.collections` (`StrMap`, Introsort, binary search)/`std.iter` — with memory layouts, return conventions, verified examples, and gotchas."
    }
  },
  {
    "slug": "own-island",
    "category": "runtime",
    "title": {
      "ko": "OWN-ISLAND 5계층 하이브리드 메모리 완전 레퍼런스",
      "en": "Complete Reference: OWN-ISLAND 5-Tier Hybrid Memory"
    },
    "summary": {
      "ko": "단일 RC나 전역 STW GC 대신 워크로드 수명 특성에 맞춰 5개 계층(FBIP · Owned Island · Side-Bitmap Micro-GC · 이종 GC 도메인 · Frozen Island)을 조합하는 메모리 모델과 `std.island` 전체 API·필수 `effects`를 정리합니다.",
      "en": "Complete guide to Synapse Lang’s 5-tier memory architecture — FBIP, Owned Island, Headerless Side-Bitmap Micro-GC, Heterogeneous GC Domain, and Frozen Island — with full `std.island` API signatures and required `effects`."
    }
  },
  {
    "slug": "vm-interpreter",
    "category": "runtime",
    "title": {
      "ko": "프로덕션 바이트코드 VM 인터프리터 & AI 샌드박스",
      "en": "Production Bytecode VM Interpreter & AI Sandbox"
    },
    "summary": {
      "ko": "`snc`에 내장된 프로덕션 바이트코드 VM(`--vm`)의 O(1) 동적 힙 재활용, O(1) 꼬리 호출(TCO), 클로저·`extern \"C\"` FFI·SIMD, `.snb` 포터블 캐시, 격리 샌드박스(`--sandbox`) 전체 옵션·트랩 코드 및 `snc vm-rpc` JSON 프로토콜을 안내합니다.",
      "en": "Complete guide to `snc`’s built-in production bytecode VM (`--vm`): O(1) dynamic heap recycling, O(1) TCO, closures, `extern \"C\"` FFI, SIMD, `.snb` cache, `--sandbox` flags/trap codes, and `snc vm-rpc` JSON protocol."
    }
  },
  {
    "slug": "async-concurrency",
    "category": "runtime",
    "title": {
      "ko": "비동기 (`async`/`await`) · 멀티스레드 · 동기화 · 락프리 링버퍼",
      "en": "Async/Await, Multithreading, Sync Primitives & Lock-Free Ring Buffers"
    },
    "summary": {
      "ko": "무할당 상태 머신 `async fn`과 `.await` 수명 교차 검사(`E87`), `std.async_rt`/`std.async_io`, `std.thread` OS 스레드, `std.sync` 뮤텍스·RWLock·채널, `std.atomic`·`std.ring` 전체 API 표와 실전 예제를 정리합니다.",
      "en": "Complete guide to state-machine `async fn` (`E87`), `std.async_rt`/`std.async_io`, `std.thread`, `std.sync` mutex/rwlock/channel, and `std.atomic`/`std.ring` with verified signatures and examples."
    }
  },
  {
    "slug": "simd-performance",
    "category": "runtime",
    "title": {
      "ko": "SIMD · Pure-VEX/FMA3 · 128-bit dd128 · 최적화 가이드",
      "en": "SIMD, Pure-VEX/FMA3, 128-bit dd128 & Optimization Guide"
    },
    "summary": {
      "ko": "Pure-VEX & FMA3 코드 생성, `--cpu sse2` 0-VEX Dekker 폴백, 106-bit 정밀도 128-bit Double-Double(`dd128`), AVX2/SSE2/NEON 내장 SIMD 함수 전체 표와 `cpu_features()` 비트마스크, SSA-O3/LTO 튜닝을 정리합니다.",
      "en": "Covers Pure-VEX & FMA3 codegen, `--cpu sse2` 0-VEX Dekker fallback, 106-bit Double-Double (`dd128`), complete AVX2/SSE2/NEON SIMD builtins with `effects` and `cpu_features()` bitmask, plus SSA-O3/LTO tuning."
    }
  },
  {
    "slug": "memory-primitives",
    "category": "runtime",
    "title": {
      "ko": "메모리 프리미티브: `std.own` · `std.cell` · `std.handle` · `std.alloc` · `std.arena`",
      "en": "Memory Primitives: `std.own`, `std.cell`, `std.handle`, `std.alloc` & `std.arena`"
    },
    "summary": {
      "ko": "OWN-ISLAND 5계층과 함께 사용하는 1급 메모리 표준 모듈들의 메모리 레이아웃, `OwnBox`/`Rc`/`Arc`, 런타임 차용 검사 `Cell`/`RefCell`, UAF/ABA를 원천 차단하는 64비트 세대 핸들 `SlotPool`, 7-클래스 슬랩 `std.alloc`, O(1) 선형 `std.arena` 선택 기준을 정리합니다.",
      "en": "Complete reference for first-class memory modules alongside OWN-ISLAND: `OwnBox`/`Rc`/`Arc` (`std.own`), `Cell`/`RefCell` (`std.cell`), UAF/ABA-proof 64-bit `GenHandle`/`SlotPool` (`std.handle`), 7-class slab (`std.alloc`), and linear `std.arena`."
    }
  },
  {
    "slug": "io-net-json",
    "category": "domains",
    "title": {
      "ko": "파일 I/O · TCP/HTTPS 네트워킹 · JSON 파싱/직렬화 완전 가이드",
      "en": "Complete Guide: File I/O, TCP/HTTPS Networking & JSON"
    },
    "summary": {
      "ko": "외부 OpenSSL/curl/serde 없이 내장 `fs_*` 프리미티브와 `std.path`, `std.env`, `std.net`, `std.https`, `std.json`만으로 파일 입출력, OS 네이티브 HTTPS 요청, TCP 서버, 제로-할당 JSON 파싱·직렬화를 구현하는 실제 컴파일러 검증 가이드입니다.",
      "en": "Real, compiler-verified guide to file I/O (`fs_*` + `std.path` + `std.env`), TCP sockets (`std.net`), OS-native HTTPS (`std.https`), and streaming JSON (`std.json`) with zero OpenSSL or libcurl."
    }
  },
  {
    "slug": "snn-dsp",
    "category": "domains",
    "title": {
      "ko": "뉴로모픽 SNN · Markdown 가중치(MDW/SNJV) · 48kHz 오디오 DSP",
      "en": "Neuromorphic SNN, Markdown Weights (MDW/SNJV) & 48kHz Audio DSP"
    },
    "summary": {
      "ko": "순수 정수 Q16.16 결정론 기반의 스파이킹 신경망(`std.snn`, `std.snn_deep`), Markdown 가중치 컴파일러(`std.snn_md`)와 `SNJV` 0-Copy 3-채널 하이브리드 추론(`std.snn_jev`), 실시간 48kHz 오디오 DSP(`std.snn_dsp`) 전체 API를 안내합니다.",
      "en": "Complete API reference for deterministic Q16.16 SNNs (`std.snn`, `std.snn_deep`), Markdown Weight compiler (`std.snn_md`), `SNJV` 0-Copy 3-channel hybrid runtime (`std.snn_jev`), and 48kHz audio DSP (`std.snn_dsp`)."
    }
  },
  {
    "slug": "zero-webview-ui",
    "category": "domains",
    "title": {
      "ko": "Zero-WebView HTML/CSS UI & DSP 커스텀 태그 완전 레퍼런스",
      "en": "Complete Reference: Zero-WebView HTML/CSS UI & DSP Tags"
    },
    "summary": {
      "ko": "Chromium/WebView2 없이 12개 `std/ui_*` 모듈로 OS 창 생성 → DOM 마운트 → Flex/Grid 레이아웃 → OpenGL/SW 렌더링 → 입력 이벤트 처리까지 전체 라이프사이클 API와 `packages/synapse-dsp-ui` 5종 커스텀 태그 속성을 총정리합니다.",
      "en": "Complete lifecycle reference for the 12 native `std/ui_*` modules (window creation, DOM mount, Flex/Grid layout, OpenGL/SW rendering, input events) plus all 5 `packages/synapse-dsp-ui` custom tags and attributes."
    }
  },
  {
    "slug": "ffi-interop",
    "category": "domains",
    "title": {
      "ko": "FFI 상호운용 · extern \"C\" · DLL/SO · 자동 바인딩 생성기",
      "en": "FFI Interop, extern \"C\", DLL/SO & Auto-Bindgen Generators"
    },
    "summary": {
      "ko": "실제 컴파일러 문법에 맞춘 정적 IAT/PLT `extern \"C\" from \"...\"` 선언, 가변인자(`...`), 동적 `dll_open`/`dll_call0..12`, C 구조체 레지스터 패킹(`pack_u8_4`/`pack_u32_2`), 그리고 4종 자동 바인딩 생성기를 상세히 안내합니다.",
      "en": "Compiler-exact reference for static IAT/PLT `extern \"C\" from \"...\"` imports, C variadics (`...`), dynamic `dll_open`/`dll_call0..12`, C by-value struct packing (`pack_u8_4`/`pack_u32_2`), and 4 auto-bindgen generators."
    }
  },
  {
    "slug": "packages-supply-chain",
    "category": "domains",
    "title": {
      "ko": "패키지 관리 · sn.lock · 0-Dep Ed25519 공급망 서명",
      "en": "Package Management, sn.lock & 0-Dep Ed25519 Signing"
    },
    "summary": {
      "ko": "`snc pkg` 전체 서브커맨드, `synapse.toml` 로컬/원격 의존성 해석, 결정론 락파일, 그리고 외부 암호화 라이브러리 0%의 순수 `.sn` RFC 8032 Ed25519 서명·검증 워크플로를 안내합니다.",
      "en": "Complete guide to `snc pkg` commands, `synapse.toml` dependency resolution, deterministic lockfiles, and pure `.sn` RFC 8032 Ed25519 signing/verification with zero crypto library dependencies."
    }
  },
  {
    "slug": "snn-mx-algebra-stream",
    "category": "domains",
    "title": {
      "ko": "Zero-MAC OCP MX SNN · 통일 대수 스펙트럼 · 실시간 STDP 스트림 이상 탐지",
      "en": "Zero-MAC OCP MX SNN, Unified Algebra Spectrum & Real-Time STDP Stream Anomaly"
    },
    "summary": {
      "ko": "순수 0-Dep 표준 라이브러리로 제공되는 OCP MX 16-뉴런 1-Word 양자화·Top-1 Spiking MoE(`std.snn_mx`), 0-나눗셈 안전 사영 유리수·트로피컬 반환·p-진 초거리(`std.algebra`), 16 ns/샘플 자율 드리프트 이상 탐지 및 인과 규칙 영속화(`std.snn_stream`)를 안내합니다.",
      "en": "Guide to Synapse Lang’s pure zero-dependency engines: OCP MX 16-neuron 1-word quantization & Top-1 Spiking MoE (`std.snn_mx`), zero-safe projective rationals, tropical semiring & p-adic ultrametrics (`std.algebra`), and 16 ns/sample drift-adaptive anomaly detection with FNV-64 causal persistence (`std.snn_stream`)."
    }
  },
  {
    "slug": "mdw-policy-spec",
    "category": "domains",
    "title": {
      "ko": "Markdown 가중치(`.md` → `SNJV`) 정책 작성 완전 문법 스펙",
      "en": "Complete Syntax Spec: Markdown Weights (`.md` → `SNJV`) Policies"
    },
    "summary": {
      "ko": "`std.snn_md`와 `std.snn_jev`가 외부 런타임 없이 직접 컴파일·추론하는 `.md` 정책 문서의 YAML Frontmatter 전체 스키마, 본문 섹션 규칙, 0-eval 16-Opcode 심볼릭 가드 표현식, 비선형 수상돌기 분지(`all`/`any`/`not_any`), `[[wikilink]]` 전파, Fail-Closed 보안 게이트와 Ed25519 공개키 피닝을 완전 규격화합니다.",
      "en": "Complete ground-truth specification for `.md` policy documents compiled by `std.snn_md` into 0-Copy `SNJV` binaries: YAML frontmatter schema, body sections, 0-eval 16-opcode symbolic guards, dendritic branches (`all`/`any`/`not_any`), `[[wikilink]]` propagation, Fail-Closed security gate, and Ed25519 verification."
    }
  },
  {
    "slug": "ui-css-events-custom-tags",
    "category": "domains",
    "title": {
      "ko": "Zero-WebView UI 실전: CSS·Tailwind 목록 · 입력 이벤트 루프 · 커스텀 태그 제작",
      "en": "Zero-WebView UI Deep Dive: CSS/Tailwind, Input Events & Custom Tags"
    },
    "summary": {
      "ko": "`std.ui_css`가 지원하는 전체 CSS 속성·셀렉터·Tailwind 유틸리티 60+ 패턴, `std.ui_input`의 10종 이벤트·키코드·모디파이어 링 큐 처리, 그리고 `ui_dom_register_tag()` 4대 콜백 ABI(`measure`/`paint`/`event`/`drop`)로 나만의 네이티브 커스텀 태그를 제작하는 완전 가이드입니다.",
      "en": "Complete ground-truth guide to `std.ui_css` selectors & 60+ Tailwind utilities, `std.ui_input` event ring processing (mouse/keyboard/IME), and authoring custom native tags via the `ui_dom_register_tag()` 4-callback ABI."
    }
  },
  {
    "slug": "math-audio-f128",
    "category": "domains",
    "title": {
      "ko": "수학(`std.math`) · 128-bit `dd128`(`std.f128`) · 난수(`std.rand`) · 오디오(`std.audio`)",
      "en": "Math (`std.math`), 128-bit `dd128` (`std.f128`), RNG (`std.rand`) & Audio (`std.audio`)"
    },
    "summary": {
      "ko": "외부 `libm` 없이 전 플랫폼 비트 동일하게 동작하는 `std.math`/`std.float` 초월함수, 106-bit 가수(-638 dB 노이즈 플로어) `std.f128` Double-Double 산술·스테레오 바이쿼드, 무편향 `std.rand`, 그리고 실시간 오디오 RAM 락·MMCSS Pro Audio `std.audio`를 정리합니다.",
      "en": "Reference for zero-`libm` transcendentals (`std.math`/`std.float`), 106-bit mantissa (-638 dB) `std.f128` Double-Double math & stereo biquads, unbiased `std.rand`, and real-time RAM-locked Pro Audio (`std.audio`)."
    }
  },
  {
    "slug": "compiler-architecture",
    "category": "compiler",
    "title": {
      "ko": "자가 호스팅 아키텍처 · 3-Stage 부트스트랩 · Pure-VEX/FMA3",
      "en": "Self-Hosting Architecture, 3-Stage Bootstrap & Pure-VEX/FMA3"
    },
    "summary": {
      "ko": "`snc` 단일 바이너리가 LLVM·Rust·C 컴파일러 없이 렉싱 → 파싱 → 타입/이펙트/SMT 검증 → SSA-O3 최적화 → Pure-VEX/FMA3/SSE2/ARM64/WASM/VM 코드 생성까지 스스로 수행하는 전체 파이프라인을 해부합니다.",
      "en": "Deep dive into how `snc` runs lexing, parsing, type/effect/SMT verification, SSA-O3 optimization, and Pure-VEX/FMA3/SSE2/ARM64/WASM/VM codegen completely self-hosted with zero LLVM or C toolchain dependencies."
    }
  },
  {
    "slug": "cross-compile-deploy",
    "category": "compiler",
    "title": {
      "ko": "8종 타깃 크로스 컴파일 · Docker FROM scratch · Raspberry Pi 배포",
      "en": "8-Target Cross-Compilation, Docker FROM scratch & Raspberry Pi Deploy"
    },
    "summary": {
      "ko": "추가 크로스 링커나 sysroot 없이 단일 `snc` 바이너리 하나로 Windows PE32+, Linux Static ELF64, ARM64 Linux(Raspberry Pi), macOS Apple Silicon Mach-O 64, WebAssembly 1.0, `.snb` 바이트코드를 생성하고 초경량 컨테이너로 배포합니다.",
      "en": "Cross-compile from any host to Windows PE32+, Linux Static ELF64, ARM64 Linux (Raspberry Pi), macOS Apple Silicon Mach-O 64, WebAssembly 1.0, and `.snb` bytecode without cross-linkers or sysroots."
    }
  },
  {
    "slug": "ide-debugging",
    "category": "compiler",
    "title": {
      "ko": "VS Code / Open VSX · LSP 3.0 · DAP 디버깅 · RVA 크래시 추적",
      "en": "VS Code / Open VSX, LSP 3.0, DAP Debugging & Crash Tracing"
    },
    "summary": {
      "ko": "단일 `snc` 바이너리에 내장된 0-Dep LSP 3.0 언어 서버, 실시간 브레이크포인트 DAP 디버거, VS Code / Open VSX 공식 확장, 그리고 프로덕션 크래시 RVA 심볼화(`snc trace`) 사용법을 정리합니다.",
      "en": "Set up the official VS Code / Open VSX extension, built-in 0-Dep LSP 3.0 server, live breakpoint DAP debugger, and production RVA crash symbolization (`snc trace`)."
    }
  },
  {
    "slug": "security-dual-verifier",
    "category": "compiler",
    "title": {
      "ko": "순수 .sn 보안 감사기(sn-sec) & Dual-Implementation 검증 (.snmir v2)",
      "en": "Pure .sn Security Scanner (sn-sec) & Dual-Implementation Verification (.snmir v2)"
    },
    "summary": {
      "ko": "셀프호스팅 컴파일러(snc)와 352줄 독립 Rust Micro-TCB(sn-core)가 SHA-256 변조 봉인 `.snmir` v2로 상호 교차 검증하는 이중 구현 신뢰 모델과, 10계층 보안 감사 파이프라인을 설명합니다.",
      "en": "Architecture of Synapse Lang’s dual-implementation verification trust model (self-hosted snc cross-checked against 352-line 0-dep Rust sn-core via SHA-256 sealed `.snmir` v2) and the 10-layer security audit pipeline."
    }
  },
  {
    "slug": "cli-tooling",
    "category": "reference",
    "title": {
      "ko": "CLI 명령 · 전체 빌드 플래그 · 종료 코드 완전 레퍼런스",
      "en": "Complete Reference: CLI Commands, Flags & Exit Codes"
    },
    "summary": {
      "ko": "단일 `snc` 바이너리에 통합된 모든 CLI 서브커맨드, 빌드·최적화·CPU·하드닝·VM·검증 전체 플래그 표, 종료 코드(Exit Code) 규약, 그리고 REPL/eval/VM-RPC 사용법을 총정리합니다.",
      "en": "Complete reference for every `snc` subcommand, all build/optimization/CPU/hardening/VM/verify flags, exit code conventions, and REPL/eval/VM-RPC usage."
    }
  },
  {
    "slug": "stdlib-catalog",
    "category": "reference",
    "title": {
      "ko": "표준 라이브러리 전체 API 카탈로그 (std/* 69종 + dsp_ui)",
      "en": "Standard Library Full API Catalog (69 std/* Modules + dsp_ui)"
    },
    "summary": {
      "ko": "실제 std/*.sn 69개 모듈(std.container·제네릭 Vec<T>/Map<K,V>/Option<T>/Result<T,E>·0-Shell std.https_posix·std.regex·std.sqlite·std.verify 포함)과 packages/synapse-dsp-ui의 공개 시그니처와 필수 effects를 실시간 검색·딥링크(#std.container)로 탐색하세요.",
      "en": "Browse and search ground-truth public function signatures, layout notes, and required effects extracted from all 69 std/*.sn modules (including std.container, generic Vec<T>/Map<K,V>/Option<T>/Result<T,E>, 0-shell std.https_posix, std.regex, std.sqlite, and std.verify) plus packages/synapse-dsp-ui."
    }
  },
  {
    "slug": "error-codes",
    "category": "reference",
    "title": {
      "ko": "컴파일러 오류 코드 & 실전 수정 패턴 (E10–E104)",
      "en": "Compiler Error Codes & Real Fix Patterns (E10–E104)"
    },
    "summary": {
      "ko": "렉서·파서(`E10`–`E20`), 타입·소유권·이펙트(`E40`–`E49`), SMT·증명·전체성(`E71`–`E77`), 보안·상수-시간·계층 락·트레이트·비동기(`E81`–`E89`), OWN-ISLAND(`E90`–`E95`), 대수적 이펙트·CTFE(`E97`–`E101`), 제네릭 `where`·명시적 수명 `'a`·트레이트 시그니처(`E102`–`E104`) 전체 진단 코드와 실전 수정 예제를 제공합니다.",
      "en": "Complete searchable index of `snc` diagnostics (`E10`–`E104`) covering lexer/parser, types/effects, SMT/`prove`/`#[never_panics]`/`#[total]` (`E71`–`E77`), security/constant-time/leveled locks (`E81`–`E89`), OWN-ISLAND (`E90`–`E95`), algebraic effects/CTFE (`E97`–`E101`), and Generics v2/'a lifetimes/Trait contracts (`E102`–`E104`)."
    }
  },
  {
    "slug": "faq",
    "category": "reference",
    "title": {
      "ko": "자주 묻는 질문 (FAQ) & 동명 프로젝트 구분",
      "en": "Frequently Asked Questions (FAQ) & Disambiguation"
    },
    "summary": {
      "ko": "외부 툴체인 의존성, AOT vs VM 인터프리터 선택 기준, 웹 Playground vs 로컬 CLI 지원 범위, OWN-ISLAND vs Rust Borrow Checker 차이, 동명 프로젝트 구분 등 핵심 질문에 답합니다.",
      "en": "Direct answers on zero-dependency self-hosting, AOT vs Production VM, browser playground vs local CLI scope, OWN-ISLAND vs Rust borrow checking, and disambiguation."
    }
  },
  {
    "slug": "changelog",
    "category": "reference",
    "title": {
      "ko": "릴리즈 노트 & 버전 타임라인 (v5.3 – v9.0.0)",
      "en": "Release Notes & Version Timeline (v5.3 – v9.0.0)"
    },
    "summary": {
      "ko": "Synapse Lang(snc)의 최신 메이저 릴리즈(v9.0.0 5 MiB Frontier — 2.18 MiB 단일 바이너리, 값 타입/패턴 2.0/튜플, 트레이트 기본 메서드/연산자 오버로딩/Iterator, 64-캡처 FnMut/String, 0-Shell -j 병렬 & b7 캐시, SMT 2.0 옥타곤, 네이티브 DWARF5/PDB, snc lint, 워크스페이스 LSP 3.0)부터 v5.3까지의 검증된 아티팩트 변화를 정리합니다.",
      "en": "Chronological changelog of verified Synapse Lang (snc) milestones through v9.0.0 (5 MiB Frontier — 2.18 MiB binary, value types, Pattern Matching 2.0 & tuples, trait defaults/operators/Iterator, 64-capture FnMut & String, zero-shell -j parallel + b7 cache, SMT 2.0 Octagon + auto-invariants, native DWARF5/PDB, snc lint, and Workspace LSP 3.0)."
    }
  }
] as const;

export const MANUAL_CHAPTER_METAS: readonly ManualChapterMeta[] = [
  {
    "slug": "00-grammar-cheatsheet",
    "number": 0,
    "title": {
      "ko": "0장. 문법 한눈에 보기 — 완전 구문 공식 & ✅/❌ 대조표",
      "en": "Ch 0. Grammar at a Glance — Syntax Formulas & ✅/❌ Cheat Sheet"
    },
    "summary": {
      "ko": "실제 자가 호스팅 파서 기준으로 Synapse Lang의 전체 파일 구조, 주석·리터럴, 문장·표현식 공식, 연산자 우선순위, 그리고 다른 언어(C/Rust/Python/JS) 습관으로 가장 많이 실수하는 15가지 ✅/❌ 대조표를 한 페이지에 총정리합니다.",
      "en": "A single-page parser-accurate reference to file anatomy, comments, literals, statement & expression formulas, operator precedence, and 15 common ❌ vs ✅ syntax pitfalls."
    }
  },
  {
    "slug": "01-hello-and-dual-engine",
    "number": 1,
    "title": {
      "ko": "1장. 첫 프로그램, 파일 구조와 AOT · VM 이중 실행 엔진",
      "en": "Ch 1. Your First Program, File Structure & Dual AOT + VM Engine"
    },
    "summary": {
      "ko": "외부 링커나 런타임 없이 단일 `snc` 바이너리 하나로 첫 `.sn` 프로그램을 작성하고, 파일 해부학(`use`/`pub fn`/`return;`/`//`/`/* */`), 콘솔 출력 규약, 그리고 AOT 네이티브 빌드와 프로덕션 VM(`--vm`)·`eval`·`repl` 실행 흐름을 완전히 익힙니다.",
      "en": "Write your first `.sn` program using the zero-dependency `snc` binary, master file anatomy (`use`, `pub fn`, `return;`, comments), stdout builtins, and the dual AOT + VM (`--vm`/`eval`/`repl`) workflow."
    }
  },
  {
    "slug": "02-bindings-types-control",
    "number": 2,
    "title": {
      "ko": "2장. 변수·상수, 원시 타입, 비트 연산과 제어 흐름 완전 정복",
      "en": "Ch 2. Bindings, Primitive Types, Bitwise Ops & Complete Control Flow"
    },
    "summary": {
      "ko": "`let` / `let mut` / `const` 구문 공식과 불변성(`E45`), 6종 원시 타입과 명시적 형변환(`E49`), 연산자 우선순위와 비트 내장 함수(`sar`/`shr`/`shl`/`bit_*`), 그리고 `if` / `else if` / `while` / `for a..b` / `for a..=b` / `break` / `continue`를 예제로 완전히 익힙니다.",
      "en": "Master `let`/`let mut`/`const` (`E45`), all primitive types and explicit numeric casts (`E49`), operator precedence & bitwise builtins (`sar`/`shr`/`shl`/`bit_*`), and every branching and loop construct."
    }
  },
  {
    "slug": "03-functions-effects-closures",
    "number": 3,
    "title": {
      "ko": "3장. 함수 공식, 8대 능력 이펙트, 람다 3종과 꼬리 재귀(TCO)",
      "en": "Ch 3. Function Grammar, 8 Capability Effects, 3 Lambda Forms & TCO"
    },
    "summary": {
      "ko": "함수 시그니처 전체 공식과 16-파라미터 통일 ABI(`E96`), 8대 능력 이펙트(`pure`~`gc`)의 호출 체인 전파(`E47`), 인라인 람다/클로저 3가지 표기법(최대 4캡처), 그리고 AOT·VM 공통 O(1) 스택 꼬리 재귀 최적화(TCO)를 깊이 있게 익힙니다.",
      "en": "Master the full function signature grammar and 16-param ABI (`E96`), call-chain effect propagation (`E47`), all 3 lambda/closure forms (up to 4 captures), and O(1)-stack tail-call optimization."
    }
  },
  {
    "slug": "04-structs-enums-match",
    "number": 4,
    "title": {
      "ko": "4장. 구조체, `#[derive]`, 열거형, `match` 3패턴과 오류 처리",
      "en": "Ch 4. Structs, `#[derive]`, Enums, All 3 `match` Patterns & Errors"
    },
    "summary": {
      "ko": "명목 타입 `struct`의 생성·필드 수정(`s.field = v;`)·`impl` 메서드, `#[derive(Clone, PartialEq, Default, Copy, Hash, Debug)]` 자동 생성 도우미, 페이로드 `enum`과 `match` 3가지 패턴(정수·Enum 구조분해·`_` 와일드카드, `E83`), 그리고 오류 처리 전략을 완전히 마스터합니다.",
      "en": "Master nominal `struct` creation, field mutation (`s.field = v;`), `impl` methods, `#[derive(...)]` helpers, tagged `enum` + all 3 `match` pattern forms (`E83`), and value-based error handling."
    }
  },
  {
    "slug": "05-generics-traits-macros",
    "number": 5,
    "title": {
      "ko": "5장. 제네릭, 트레이트, `macro_rules!`/`#[derive]`, `unsafe` 감사와 `#[cfg]`",
      "en": "Ch 5. Generics, Traits, `macro_rules!`/`#[derive]`, `unsafe` Audit & `#[cfg]`"
    },
    "summary": {
      "ko": "런타임 박싱 0의 단형화 제네릭(`fn<T>`/`struct<T>`), `trait`/`impl Trait for Struct`(`E84`) 및 `dyn Trait`, 단일·반복·폴딩 `macro_rules!`와 `unsafe { ... }` 감사, 그리고 OS·아키텍처·엔진(`#[cfg(vm|aot)]`) 조건부 컴파일 전체 공식을 완전히 익힙니다.",
      "en": "Master zero-boxing monomorphized generics, `trait`/`impl` (`E84`) and `dyn Trait` vtables, `macro_rules!` repetition & folding, `unsafe` auditing, and every `#[cfg(...)]` predicate."
    }
  },
  {
    "slug": "06-ownership-raii-pointers",
    "number": 6,
    "title": {
      "ko": "6장. Zero-Lifetime 소유권(`let own` · `move` · `defer` · `region`), 배열과 포인터",
      "en": "Ch 6. Zero-Lifetime Ownership (`let own`, `move`, `defer`, `region`), Arrays & Pointers"
    },
    "summary": {
      "ko": "복잡한 라이프타임 기호(`'a`) 없이 메모리 누수와 이중 해제를 막는 4가지 결정론 도구(`let own mut`, `move`, `defer`, `region`), 배열 리터럴과 인덱스 대입(`arr[i] = v;`), 차용(`&x`/`&mut s.f`)·역참조 대입(`*p = v;`), 그리고 `mem_get_i64` 8바이트 슬롯 인덱싱 규약을 완벽히 익힙니다.",
      "en": "Master deterministic cleanup without lifetime annotations (`let own mut`, `move`, `defer`, `region`), arrays (`arr[i] = v;`), borrows & pointer deref writes (`&mut`, `*p = v;`), and the 8-byte slot rule for `mem_get_i64`."
    }
  },
  {
    "slug": "07-smt-contracts-security",
    "number": 7,
    "title": {
      "ko": "7장. 정적 SMT 계약(`requires`/`ensures`/`invariant`)과 `Tainted`/`Secret` 보안",
      "en": "Ch 7. Static SMT Contracts & `Tainted`/`Secret` Information-Flow Security"
    },
    "summary": {
      "ko": "3-Hop 차분 그래프 SMT 솔버로 0-나눗셈과 범위 위반을 컴파일 타임에 증명하는 법(`--strict`와 `clamp` 구간 닫기), 그리고 `Tainted` 살균(`E81`)·`Secret` 출력 차단(`E82`)·Micro-TCB 감사를 익힙니다.",
      "en": "Prove bounds and non-zero division statically with the 3-hop SMT solver (`--strict`, `clamp` intervals), enforce `Tainted` sanitization (`E81`) and `Secret` isolation (`E82`), and run Micro-TCB audits."
    }
  },
  {
    "slug": "08-strings-collections",
    "number": 8,
    "title": {
      "ko": "8장. 문자열(`str` · `std.str` · `std.utf8`), 슬라이스와 컬렉션(`Vec` · `Map` · `StrMap`)",
      "en": "Ch 8. Strings, RFC 3629 UTF-8, Slices & Collections"
    },
    "summary": {
      "ko": "읽기 전용 `str` 리터럴과 가변 `std.str`의 경계, RFC 3629 `std.utf8` 문자 순회, `std.slice`/튜플, 그리고 `std.vec`·`std.map`·`std.collections`(`StrMap`/Introsort/이진탐색)·`std.iter`의 안전한 반환 규약을 익힙니다.",
      "en": "Master read-only `str` vs mutable `std.str`, RFC 3629 `std.utf8`, slices/tuples, and `std.vec`/`std.map`/`std.collections` (`StrMap`, Introsort, binary search)/`std.iter` with safe return contracts."
    }
  },
  {
    "slug": "09-own-island-memory",
    "number": 9,
    "title": {
      "ko": "9장. OWN-ISLAND 5계층 메모리와 1급 프리미티브(`std.own` · `std.cell` · `GenHandle`)",
      "en": "Ch 9. OWN-ISLAND 5-Tier Memory & Primitives (`std.own`, `std.cell`, `GenHandle`)"
    },
    "summary": {
      "ko": "전역 STW GC나 복잡한 라이프타임 없이 워크로드 수명에 맞춰 5개 메모리 계층(FBIP · Owned Island · Side-Bitmap Micro-GC · 이종 도메인 · Frozen Island)과 `OwnBox`/`Rc`/`Arc`/`RefCell`/`GenHandle`을 조합하는 법을 익힙니다.",
      "en": "Master all 5 OWN-ISLAND tiers (FBIP, Owned Island, Side-Bitmap Micro-GC, Hetero GC Domain, Frozen Island) plus `OwnBox`/`Rc`/`Arc`/`RefCell`/`GenHandle`."
    }
  },
  {
    "slug": "10-async-threads-sync",
    "number": 10,
    "title": {
      "ko": "10장. 비동기(`async`/`await`), OS 멀티스레드, 동기화와 락프리 링버퍼",
      "en": "Ch 10. Async/Await, OS Threads, Sync Primitives & Lock-Free Rings"
    },
    "summary": {
      "ko": "스택리스 폴링 상태 머신 `async fn`과 `.await` 수명 교차 차단(`E87`), `std.async_rt`/`std.async_io`, OS 스레드(`std.thread`), `std.sync` 뮤텍스·채널, 하드웨어 원자 연산과 128B 캐시라인 정렬 `std.ring`을 익힙니다.",
      "en": "Learn stackless `async fn` state machines (`E87`), `std.async_rt`/`async_io`, native OS threads (`std.thread`), `std.sync`, hardware atomics, and cache-line-aligned `std.ring`."
    }
  },
  {
    "slug": "11-vm-sandbox-testing",
    "number": 11,
    "title": {
      "ko": "11장. 프로덕션 VM · AI 격리 샌드박스(`--sandbox`) · `snc test`",
      "en": "Ch 11. Production VM, AI Sandbox (`--sandbox`) & `snc test`"
    },
    "summary": {
      "ko": "일반 프로덕션 `--vm`과 격리 `--sandbox`의 차이, UAF(`107`)·Double-Free(`108`)·OOB(`109`)·Leak(`111`) 트랩 탐지, `.snb` 캐시, `snc vm-rpc` NDJSON 워커, 그리고 `snc test` 자동 테스트 스위트 작성법을 익힙니다.",
      "en": "Compare `--vm` vs `--sandbox`, inspect UAF (`107`), Double-Free (`108`), OOB (`109`), and Leak (`111`) traps, use `.snb` cache & `snc vm-rpc`, and write `snc test` suites."
    }
  },
  {
    "slug": "12-projects-io-net-json",
    "number": 12,
    "title": {
      "ko": "12장. `synapse.toml` 프로젝트, 파일 I/O, TCP/HTTPS와 제로-할당 JSON",
      "en": "Ch 12. `synapse.toml` Projects, File I/O, TCP/HTTPS & Zero-Alloc JSON"
    },
    "summary": {
      "ko": "`snc init` 프로젝트 구조와 `synapse.toml` `[dependencies]` 해석 규칙, 내장 `fs_*` 프리미티브, `std.path`/`std.env`, 외부 OpenSSL 없는 `std.net`/`std.https`, 그리고 제로-할당 `std.json`을 익힙니다.",
      "en": "Structure multi-file `synapse.toml` projects, perform cross-platform file I/O (`fs_*`, `std.path`, `std.env`), open TCP/HTTPS connections (`std.net`, `std.https`), and parse/serialize JSON (`std.json`)."
    }
  },
  {
    "slug": "13-simd-math-ffi",
    "number": 13,
    "title": {
      "ko": "13장. SIMD · Pure-VEX/FMA3 · 128-bit `dd128` · 수학/난수와 C/Rust/C++ FFI",
      "en": "Ch 13. SIMD, Pure-VEX/FMA3, 128-Bit `dd128`, Math/RNG & C/Rust/C++ FFI"
    },
    "summary": {
      "ko": "하드웨어 직결 SIMD·Pure-VEX/FMA3·`--cpu sse2` Dekker 폴백, 106-bit `dd128`(`std.f128`), 0-Dep `std.math`/`std.rand`, 그리고 정적 `extern \"C\" from \"...\"`·동적 `dll_call*`·`std.ffi`·4종 자동 바인딩 생성기(`cimport`/`rsimport`/`cppimport`/`bindgen`)를 익힙니다.",
      "en": "Master hardware SIMD, Pure-VEX/FMA3 & `--cpu sse2` Dekker fallback, 106-bit `dd128`, zero-`libm` math & RNG, static `extern \"C\" from \"...\"`, dynamic `dll_call*`, `std.ffi`, and auto-bindgen generators."
    }
  },
  {
    "slug": "14-zero-webview-ui-dsp",
    "number": 14,
    "title": {
      "ko": "14장. Zero-WebView HTML/CSS UI, 입력 이벤트와 `synapse-dsp-ui` 커스텀 태그",
      "en": "Ch 14. Zero-WebView HTML/CSS UI, Input Events & `synapse-dsp-ui` Tags"
    },
    "summary": {
      "ko": "Chromium/WebView2 없이 12개 `std/ui_*` 모듈로 Flex/Grid HTML·Tailwind 60+ 유틸리티를 OpenGL/AVX2 SW로 직접 그리고, `std.ui_input` 이벤트·한글 IME 처리, `dsp_ui` 등록 및 나만의 커스텀 태그 제작을 익힙니다.",
      "en": "Build native OpenGL/AVX2-SW UIs with zero WebView using the 12 `std/ui_*` modules, 60+ built-in Tailwind utilities, `std.ui_input` events/IME, `dsp_ui`, and `ui_dom_register_tag()`."
    }
  },
  {
    "slug": "15-snn-mdw-audio-dsp",
    "number": 15,
    "title": {
      "ko": "15장. Q16.16 뉴로모픽 SNN, 48kHz 오디오 DSP와 Markdown 가중치(`.md` → `SNJV`)",
      "en": "Ch 15. Q16.16 SNNs, 48kHz Audio DSP & Markdown Weights (`.md` → `SNJV`)"
    },
    "summary": {
      "ko": "x86-64·ARM64 비트 동일 Q16.16 결정론 SNN(`std.snn`/`std.snn_deep`), 48kHz 무할당 오디오 파이프라인(`std.audio`/`std.snn_dsp`), 그리고 사람이 감사할 수 있는 `.md` 정책 문서를 0-Copy `SNJV`로 컴파일·Ed25519 피닝 검증하는 3-채널 하이브리드 추론을 익힙니다.",
      "en": "Build bit-exact Q16.16 SNNs (`std.snn`/`snn_deep`), zero-alloc 48kHz audio DSP (`std.audio`/`snn_dsp`), and `.md` → `SNJV` 3-channel inference with Fail-Closed security gates and Ed25519 pinning."
    }
  },
  {
    "slug": "16-compiler-debug-deploy",
    "number": 16,
    "title": {
      "ko": "16장. 컴파일러 내부, LSP/DAP 디버깅, Ed25519 공급망과 8종 타깃 배포",
      "en": "Ch 16. Compiler Internals, LSP/DAP Debugging, Ed25519 Supply Chain & 8-Target Deploy"
    },
    "summary": {
      "ko": "3-Stage 자가 호스팅 고정점과 SSA-O3/`--trace`/`--hardened` 파이프라인, VS Code LSP 3.0 · DAP 실시간 디버깅 · `snc trace` 크래시 심볼화, `snc pkg` Ed25519 서명, 그리고 8종 타깃·Docker `FROM scratch`·ARM64 배포 체크리스트로 전체 매뉴얼을 마무리합니다.",
      "en": "Complete your mastery with SSA-O3/3-stage fixed-point internals, LSP 3.0 & DAP debugging, `snc trace`, `snc pkg` Ed25519 signing, and 8-target / Docker `FROM scratch` / ARM64 shipping."
    }
  }
] as const;

export const ARTICLE_META_BY_SLUG: ReadonlyMap<string, ArticleMeta> = new Map(
  ARTICLE_METAS.map((a) => [a.slug, a])
);

export const MANUAL_META_BY_SLUG: ReadonlyMap<string, ManualChapterMeta> = new Map(
  MANUAL_CHAPTER_METAS.map((c) => [c.slug, c])
);

export function getArticleMetasByCategory(category: CategoryId): readonly ArticleMeta[] {
  return ARTICLE_METAS.filter((a) => a.category === category);
}
