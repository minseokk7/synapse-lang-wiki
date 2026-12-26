import type { WikiArticle } from '../../types/wiki';

export const MEMORY_AND_DOMAINS_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'own-island',
    category: 'runtime',
    badge: { ko: '메모리 아키텍처', en: 'Memory Architecture' },
    title: {
      ko: 'OWN-ISLAND 5계층 하이브리드 메모리',
      en: 'OWN-ISLAND 5-Tier Hybrid Memory'
    },
    summary: {
      ko: '단일 RC나 전역 STW GC 대신 워크로드 수명 특성에 맞춰 5개 계층(FBIP · Owned Island · Side-Bitmap Micro-GC · 이종 GC 도메인 · Frozen Island)을 조합하는 Synapse 고유의 메모리 모델입니다.',
      en: 'Synapse Lang’s signature memory architecture combining 5 specialized tiers — Static FBIP, Owned Island, Headerless Side-Bitmap Micro-GC, Heterogeneous GC Domain, and Frozen Island — without global STW pauses.'
    },
    keywords: [
      'own-island',
      'island',
      'fbip',
      'gc',
      'micro-gc',
      'frozen',
      'bitmap',
      'cslab',
      'gdom',
      'acyclic',
      'E90',
      'E91',
      'E92',
      'E93',
      'E94',
      'E95',
      '메모리'
    ],
    sections: [
      {
        id: 'five-tier-overview',
        title: { ko: '5계층 아키텍처 맵', en: '5-Tier Architecture Map' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 프로그램의 객체는 단일 전략에 억지로 맞출 필요가 없습니다. Synapse는 컴파일 타임의 소유권·이펙트·탈출 검증(`E90`~`E95`)과 런타임 `std/island.sn` + SSA 인라인 패스트패스를 결합하여, 핫 패스에서는 0바이트 오버헤드로 동작하고 순환 그래프가 꼭 필요한 지점만 `effects { gc }`로 격리합니다.',
              en: 'Not every object fits a single reclamation strategy. Synapse pairs compile-time escape, freeze, and effect checks (`E90`–`E95`) with `std/island.sn` and SSA inline bump fast-paths, keeping hot paths at zero overhead while isolating cyclic graphs behind `effects { gc }`.'
            }
          },
          {
            kind: 'tierDiagram'
          }
        ]
      },
      {
        id: 'tier2-ssa-fastpath',
        title: { ko: 'Tier 2 Owned Island & SSA 인라인 범프 할당', en: 'Tier 2 Owned Island & SSA Inline Bump Fast-Path' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`island_alloc(isl, sz)` 호출은 `--release` SSA-O3 백엔드에서 함수 호출 오버헤드 없이 3~4개 레지스터 명령의 인라인 범프 할당으로 직접 하강(lowering)됩니다. 청크가 가득 차거나 `island_freeze(isl)`로 동결되어 `cur == end`가 클램핑된 경우에만 느린 경로로 폴백해 동결 가드(`0` 반환)와 256 MB 기본 OOM 상한을 안전하게 강제합니다.',
              en: 'Under `--release` SSA-O3, `island_alloc(isl, sz)` lowers directly to a register-resident inline bump fast-path. Only chunk exhaustion or `island_freeze(isl)` (`cur == end` clamping) falls back to the slow path, enforcing the freeze guard and the 256 MB default OOM limit.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'own_island_tier2_freeze.sn',
            code: `use std.island;

pub fn build_tree_snapshot() -> i64 effects { mem } {
  let isl = island_new(4096);
  let mut sum = 0;
  let mut i = 0;

  while i < 64 {
    // --release 에서 SSA 인라인 범프 할당으로 실행
    let node = island_alloc(isl, 16);
    assert(node != 0);
    mem_set_i64(node, 0, i * 3);
    sum = sum + mem_get_i64(node, 0);
    i = i + 1;
  }

  // Tier 4 동결: 이후 모든 할당/수정 시도 차단 + 섬 헤더 1회 RC로 스레드 간 제로-카피 공유
  island_freeze(isl);
  // O(1) 청크 벌크 증발 (지연 소멸자 사이드 리스트 자동 정리)
  island_drop(isl);
  return sum; // 6048
}`
          }
        ]
      },
      {
        id: 'tier3-side-bitmap-gc',
        title: { ko: 'Tier 3A/3B: 0바이트 헤더 Side-Bitmap Micro-GC & 이종 도메인', en: 'Tier 3A/3B: Headerless Side-Bitmap Micro-GC & Hetero Domain' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '0바이트 객체 헤더 + 사이드 비트맵', en: '0-Byte Object Header + Side Bitmaps' },
                text: {
                  ko: '할당된 객체 본문에 GC 마크 워드를 끼워 넣지 않고 별도 64비트 워드 비트맵(`alloc`/`mark`/`pin`)으로 분리해 캐시라인 밀도를 극대화합니다.',
                  en: 'Stores allocation, mark, and pin bits in separate 64-bit word side bitmaps instead of per-object headers, maximizing cache-line density.'
                }
              },
              {
                lead: { ko: '통일 64비트 양수 세대 핸들', en: 'Unified 64-Bit Positive Generational Handles' },
                text: {
                  ko: '`[0:1 | gen:23 | slab_id:8 | idx:32]` 레이아웃으로 최대 256종의 이종 구조체 간 상호 순환(`A <-> B <-> C`)을 `gdom`에서 통합 추적하며, 세대 한도(`8,388,606`) 도달 슬롯은 영구 격리해 ABA/UAF를 원천 차단합니다.',
                  en: 'Encodes `[0:1 | gen:23 | slab_id:8 | idx:32]` to trace cycles across up to 256 heterogeneous struct types in `gdom`, permanently quarantining slots at generation `8,388,606` to prevent ABA/UAF.'
                }
              },
              {
                lead: { ko: 'SATB + Dijkstra 점진 쓰기 가드 & Multi-Pin', en: 'SATB + Dijkstra Incremental Barrier & Multi-Pin' },
                text: {
                  ko: '할당량에 비례한 자동 점진 수집으로 긴 STW 멈춤을 제거하며, `effects { gc }` 선언이 없는 함수에서는 Tier 3 호출을 컴파일 오류 `E92`로 막습니다.',
                  en: 'Performs allocation-paced incremental collection without long STW pauses, while rejecting Tier 3 calls in functions lacking `effects { gc }` (`E92`).'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'static-island-diagnostics',
        title: { ko: '컴파일 타임 OWN-ISLAND 안전 규칙 (E90–E95)', en: 'Compile-Time OWN-ISLAND Safety Rules (E90–E95)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '코드', en: 'Code' } },
              { label: { ko: '식별자', en: 'Diagnostic' } },
              { label: { ko: '차단하는 결함', en: 'Prevented Defect' } }
            ],
            rows: [
              ['E90', 'E_OWN_ISLAND_ESCAPE', { ko: '단명 아일랜드 포인터의 외부 스코프 탈출', en: 'Short-lived island pointer escaping outer scope' }],
              ['E91', 'E_OWN_FROZEN_MUTATE', { ko: '동결(Frozen) 아일랜드 내부 수정·할당 시도', en: 'Mutation or allocation inside a frozen island' }],
              ['E92', 'E_OWN_GC_EFFECT_MISSING', { ko: '`effects { gc }` 누락 함수의 순환 GC 호출', en: 'Cyclic GC use without `effects { gc }`' }],
              ['E93', 'E_OWN_GC_LEAK_TO_OWN', { ko: '원시 GC 포인터의 `own` / 타 스레드 유출', en: 'Raw GC pointer leaking into `own` or another thread' }],
              ['E94', 'E_OWN_FBIP_NOT_UNIQUE', { ko: '`@fbip` 함수에 비-유일 소유 인자 전달', en: 'Non-unique parameter passed to `@fbip` function' }],
              ['E95', 'E_OWN_CYCLIC_IN_ACYCLIC', { ko: '`@acyclic` 구조체에 순환 타입 간선 포함', en: 'Cyclic type edge inside `@acyclic` struct' }]
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'snn-dsp',
    category: 'domains',
    badge: { ko: '뉴로모픽 · 오디오 DSP', en: 'Neuromorphic & DSP' },
    title: {
      ko: '뉴로모픽 SNN & 실시간 48kHz 오디오 DSP',
      en: 'Neuromorphic SNN & Real-Time 48kHz Audio DSP'
    },
    summary: {
      ko: '순수 정수 Q16.16 결정론 기반의 스파이킹 신경망(`std/snn.sn`, `std/snn_deep.sn`)과 오디오 콜백 무할당 16채널 특징 추출기(`std/snn_dsp.sn`), AVX2/ARM64 NEON SIMD 가속을 소개합니다.',
      en: 'Deterministic Q16.16 fixed-point spiking neural networks (`std/snn.sn`, `std/snn_deep.sn`) paired with a zero-alloc 48kHz 16-channel audio DSP pipeline (`std/snn_dsp.sn`) accelerated by AVX2 and ARM64 NEON.'
    },
    keywords: [
      'snn',
      'snn_deep',
      'snn_dsp',
      'q16',
      'lif',
      'alif',
      'e-prop',
      'r-stdp',
      'audio',
      'dsp',
      '48khz',
      'neon',
      'avx2'
    ],
    sections: [
      {
        id: 'snn-architecture',
        title: { ko: '결정론 Q16.16 뉴로모픽 스택', en: 'Deterministic Q16.16 Neuromorphic Stack' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse SNN 엔진은 모든 막전위·시냅스 가중치·적응 임계값을 순수 정수 Q16.16(`1.0 = 65536`)으로 연산하여 x86-64와 Raspberry Pi ARM64(Cortex-A53) 간 1비트 오차도 없는 완전 결정론 실행을 보장하며, NaN 및 Subnormal(Denormal) CPU 스톨을 원천 차단합니다.',
              en: 'The Synapse SNN engine computes membrane potentials, synaptic weights, and adaptive thresholds in pure integer Q16.16 (`1.0 = 65536`), guaranteeing bit-exact determinism across x86-64 and ARM64 Cortex-A53 while eliminating NaN and denormal stalls.'
            }
          },
          {
            kind: 'metrics',
            items: [
              {
                label: { ko: '16→16→4 (T=8) 추론', en: '16→16→4 (T=8) Infer' },
                value: '9.4 µs',
                detail: { ko: '10,000회 94 ms · 초당 106,000 추론', en: '94 ms / 10k runs · 106k inferences/sec' },
                accent: 'cyan'
              },
              {
                label: { ko: '48kHz / 128-샘플 예산', en: '48kHz / 128-Sample Budget' },
                value: '< 50 µs',
                detail: { ko: '2.67 ms 버퍼 대비 CPU 점유율 < 2% · Zero-Alloc', en: '< 2% of 2.67 ms callback budget · zero allocations' },
                accent: 'green'
              },
              {
                label: { ko: '학습 알고리즘', en: 'Online Learning' },
                value: 'e-prop / R-STDP',
                detail: { ko: 'ALIF · RSNN · 희소 CSR 시냅스 · "SNS2" 직렬화', en: 'ALIF · RSNN · Sparse CSR synapses · "SNS2" format' },
                accent: 'violet'
              }
            ]
          }
        ]
      },
      {
        id: 'dsp-feature-pipeline',
        title: { ko: '16채널 무할당 오디오 특징 추출 파이프라인', en: '16-Channel Zero-Alloc Audio Feature Pipeline' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '채널 인덱스', en: 'Channel Range' } },
              { label: { ko: '특징량', en: 'Feature' } },
              { label: { ko: '코딩 방식 및 역할', en: 'Coding & Role' } }
            ],
            rows: [
              ['[0 .. 7]', { ko: '8-밴드 1차 IIR 필터뱅크 로그 에너지', en: '8-Band 1st-Order IIR Log Energy' }, { ko: 'Rate Coding — 옥타브별 스펙트럼 프로파일', en: 'Rate Coding — octave spectral profile' }],
              ['[8 .. 11]', { ko: '4-밴드 Spectral Flux ON 변화량', en: '4-Band Spectral Flux ON Delta' }, { ko: 'Delta Coding — 온셋/트랜지언트 감지', en: 'Delta Coding — onset & transient detection' }],
              ['[12]', { ko: '풀밴드 MAV 엔벨로프', en: 'Full-Band MAV Envelope' }, { ko: '음량 추적 및 스마트 노이즈 게이트 기준', en: 'Loudness tracking & smart gate level' }],
              ['[13]', { ko: 'Zero-Crossing Rate (ZCR)', en: 'Zero-Crossing Rate (ZCR)' }, { ko: '저역 톤 vs 고역 치찰음/노이즈 판별', en: 'Low-tone vs sibilance/noise separation' }],
              ['[14]', { ko: 'Peak-to-MAV Crest Factor', en: 'Peak-to-MAV Crest Factor' }, { ko: '타악기 어택과 지속음 구분', en: 'Percussive attack vs sustained sound' }],
              ['[15]', { ko: 'Temporal Onset Rise', en: 'Temporal Onset Rise' }, { ko: '직전 블록 대비 급상승 에너지', en: 'Inter-block sudden energy surge' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'audio_snn_dsp_example.sn',
            code: `use std.snn_dsp;

pub fn process_audio_block(fe: i64, pcm_f32: i64, q16_scratch: i64, feats_out: i64) -> i64 effects { mem } {
  // 오디오 실시간 콜백 내부: 동적 할당 0회(Zero-Alloc)
  snn_dsp_f32_to_q16(pcm_f32, q16_scratch, 128);
  return snn_dsp_fe_process(fe, q16_scratch, 128, feats_out);
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'zero-webview-ui',
    category: 'domains',
    badge: { ko: 'Zero-WebView UI', en: 'Zero-WebView UI' },
    title: {
      ko: 'Zero-WebView HTML/CSS UI & DSP 커스텀 태그',
      en: 'Zero-WebView HTML/CSS UI & DSP Custom Tags'
    },
    summary: {
      ko: 'Chromium/WebView2 없이 12개 `std/ui_*` 모듈로 HTML/CSS를 직접 파싱·레이아웃·렌더링하고, 코어 수정 없이 `packages/synapse-dsp-ui`로 `<dsp-knob>`, `<dsp-meter>` 등 5종 오디오 위젯을 확장하는 구조를 다룹니다.',
      en: 'Render HTML/CSS declaratively without Chromium or WebView2 using 12 native `std/ui_*` modules, and extend it cleanly with 5 DSP custom tags in `packages/synapse-dsp-ui` via the OCP tag registry ABI.'
    },
    keywords: [
      'ui',
      'zero-webview',
      'html',
      'css',
      'dom',
      'layout',
      'dsp-knob',
      'dsp-fader',
      'dsp-meter',
      'dsp-eq',
      'dsp-scope',
      'opengl',
      'vesper'
    ],
    sections: [
      {
        id: 'native-ui-pipeline',
        title: { ko: '웹뷰 0% 네이티브 HTML/CSS 파이프라인', en: '0% WebView Native HTML/CSS Pipeline' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse UI 엔진은 익숙한 HTML 마크업과 CSS Flex/Grid 스타일 선언을 사용하되, 브라우저 엔진 대신 순수 `.sn` 네이티브 코드로 DOM → Style → Layout → Scene Display List → OpenGL(`std.ui_render_gl`) 또는 소프트웨어 래스터라이저(`std.ui_render_sw`)까지 단일 프로세스에서 직접 실행합니다.',
              en: 'Instead of shipping a 100 MB+ browser runtime, Synapse parses HTML and CSS Flex/Grid in pure `.sn`, flowing directly from flat arena DOM → Style → Layout → Scene Display List → OpenGL (`std.ui_render_gl`) or headless software rasterizer (`std.ui_render_sw`).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '단계', en: 'Stage' } },
              { label: { ko: '모듈', en: 'Modules' } },
              { label: { ko: '책임', en: 'Responsibility' } }
            ],
            rows: [
              ['1. Markup & CSS', 'std.ui_html · std.ui_css · std.ui_theme', { ko: 'HTML/커스텀 태그 파싱, CSS 규칙 매칭, 디자인 토큰', en: 'HTML/custom tag parsing, CSS matching, design tokens' }],
              ['2. DOM & Layout', 'std.ui_dom · std.ui_layout · std.ui_math', { ko: '플랫 DOM 트리, 커스텀 태그 ABI, Flex/Grid 계산', en: 'Flat DOM tree, tag registry ABI, Flex/Grid solver' }],
              ['3. Scene & Text', 'std.ui_scene · std.ui_text', { ko: '2D 벡터 디스플레이 리스트(호/곡선/클립), 글리프 아틀라스', en: '2D vector display list (arcs/curves/clips) & text shaping' }],
              ['4. Backend & Input', 'std.ui_render_gl · std.ui_render_sw · std.ui_window · std.ui_input', { ko: 'OpenGL/SW 출력, HiDPI OS 윈도우, 히트테스트/포커스', en: 'OpenGL/SW backends, HiDPI windows, hit-testing & focus' }]
            ]
          }
        ]
      },
      {
        id: 'dsp-custom-tags',
        title: { ko: '독립 라이브러리: packages/synapse-dsp-ui (OCP 확장)', en: 'Independent Package: packages/synapse-dsp-ui (OCP)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '오디오 DSP 전용 커스텀 태그는 코어 `std/ui_*`에 하드코딩하지 않고 독립 패키지 `packages/synapse-dsp-ui`에서 `ui_dom_register_tag()` vtable ABI로 등록합니다. 오디오 스레드의 락프리 링버퍼(`std/ring.sn`)를 `dsp_ui_bind_ring()`으로 태그에 직접 연결해 60–120fps 미터·오실로스코프를 락 경합 없이 렌더링합니다.',
              en: 'DSP custom tags live outside core `std/ui_*` in `packages/synapse-dsp-ui` and register via `ui_dom_register_tag()` (OCP). Bind a lock-free `std/ring.sn` ring buffer with `dsp_ui_bind_ring()` to drive 60–120fps meters and scopes with zero audio-thread lock contention.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'dsp_ui_mount.sn',
            code: `use std.ui_dom;
use std.ui_html;
use dsp_ui;

pub fn setup_console(dom: i64, meter_ring: i64) -> i64 effects { mem } {
  // 5종 커스텀 태그 일괄 등록: <dsp-knob>, <dsp-fader>, <dsp-meter>, <dsp-scope>, <dsp-eq>
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "master_meter", meter_ring);

  let markup = "<div class='rack'><dsp-knob label='DRIVE' value='0.65' /><dsp-meter source='master_meter' /></div>";
  return ui_html_mount(dom, markup);
}`
          }
        ]
      }
    ]
  }
];
