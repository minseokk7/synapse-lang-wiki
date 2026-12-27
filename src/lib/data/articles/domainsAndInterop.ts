import type { WikiArticle } from '../../types/wiki';

export const DOMAINS_AND_INTEROP_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'io-net-json',
    category: 'domains',
    badge: { ko: '파일 · 네트워크 · JSON', en: 'I/O, Net & JSON' },
    title: {
      ko: '파일 시스템 · HTTP/TLS 네트워킹 · JSON 파싱',
      en: 'Filesystem, HTTP/TLS Networking & JSON Parsing'
    },
    summary: {
      ko: '외부 OpenSSL/curl/serde 없이 `std.fs`, `std.net`, `std.tls`, `std.http`, `std.json`만으로 파일 입출력, HTTPS API 클라이언트, REST 서버, 구조화 JSON 직렬화를 구축하는 실전 가이드입니다.',
      en: 'Build file pipelines, HTTPS clients, REST endpoints, and structured JSON processors using pure `std.fs`, `std.net`, `std.tls`, `std.http`, and `std.json` — with zero OpenSSL or libcurl dependencies.'
    },
    keywords: [
      'io',
      'fs',
      'file',
      'net',
      'tcp',
      'socket',
      'http',
      'https',
      'tls',
      'json',
      'server',
      'client',
      'rest',
      '네트워크'
    ],
    sections: [
      {
        id: 'filesystem-ops',
        title: { ko: '크로스 플랫폼 파일 & 경로 I/O (std.fs / std.path)', en: 'Cross-Platform File & Path I/O (std.fs / std.path)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.fs`는 Windows(Win32 `CreateFileA`)와 Linux/macOS(POSIX `open`/`read`/`write`)의 차이를 숨기는 단일 파일 API를 제공합니다. 모든 파일·디렉터리 작업은 `effects { fs }` 또는 `effects { io, fs }`를 명시해야 하므로, 순수 로직 모듈이 몰래 디스크에 접근하는 것을 컴파일 시점에 차단할 수 있습니다.',
              en: '`std.fs` unifies Win32 (`CreateFileA`) and POSIX (`open`/`read`/`write`) behind one API. Because file operations require `effects { fs }`, pure domain modules are statically prevented from touching the disk.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'config_loader.sn',
            code: `use std.fs;
use std.json;
use std.str;

pub fn load_port_from_config(path: str) -> i64 effects { fs, mem } {
  if !fs_exists(path) {
    return 8080;
  }
  let raw = fs_read_text(path);
  let doc = json_parse(raw);
  if doc == 0 {
    return 8080;
  }
  let port = json_get_i64(doc, "port", 8080);
  json_free(doc);
  return port;
}`
          }
        ]
      },
      {
        id: 'http-tls-client-server',
        title: { ko: 'TCP · HTTP/1.1 · OS 네이티브 TLS (std.net / std.http / std.tls)', en: 'TCP, HTTP/1.1 & OS-Native TLS (std.net / std.http / std.tls)' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '0-Dep OS 네이티브 TLS (`std.tls`)', en: 'Zero-Dep OS-Native TLS (`std.tls`)' },
                text: {
                  ko: 'Windows에서는 SChannel/WinHTTP, Linux/macOS에서는 시스템 TLS 경로를 직접 바인딩해 OpenSSL 정적 링크 없이도 인증서 검증이 포함된 HTTPS 통신을 수행합니다.',
                  en: 'Bridges native OS TLS stacks (SChannel/WinHTTP on Windows, system TLS on Unix) for verified HTTPS without bundling OpenSSL.'
                }
              },
              {
                lead: { ko: '경량 TCP & HTTP 서버 (`std.net`, `std.http`)', en: 'Lightweight TCP & HTTP Server (`std.net`, `std.http`)' },
                text: {
                  ko: '리슨 소켓 생성, Keep-Alive 요청 파싱, 헤더·상태 코드 구성, JSON 응답 전송을 단일 정적 바이너리(수십 KB)로 배포할 수 있습니다.',
                  en: 'Accept sockets, parse HTTP/1.1 requests, build headers and status codes, and serve JSON responses inside a tiny standalone static binary.'
                }
              },
              {
                lead: { ko: 'Tainted 입력 강제 경계', en: 'Mandatory Tainted Boundary' },
                text: {
                  ko: '네트워크에서 수신한 요청 파라미터나 경로는 `Tainted<T>`로 취급해 `std.sanitize` 검증을 거친 뒤 파일 경로·SQL·셸 명령으로 전달하도록 강제합니다(`E81`).',
                  en: 'Treat incoming network fields as `Tainted<T>` and pass them through `std.sanitize` before touching filesystem paths or commands (`E81`).'
                }
              }
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'health_server.sn',
            code: `use std.http;
use std.json;

pub fn handle_health(req: i64, res: i64) -> i64 effects { io, net, mem } {
  let own body = json_obj_new();
  json_obj_set_str(body, "status", "ok");
  json_obj_set_str(body, "engine", "synapse-aot");
  let payload = json_stringify(body);
  http_res_status(res, 200);
  http_res_header(res, "Content-Type", "application/json");
  http_res_send(res, payload);
  return 0;
}`
          }
        ]
      },
      {
        id: 'structured-json',
        title: { ko: '스트리밍 JSON 파서 & 직렬화 (std.json)', en: 'Streaming JSON Parser & Serializer (std.json)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.json`은 객체·배열·문자열 이스케이프(`\\uXXXX` 포함)·정수/실수·불리언·`null`을 모두 지원하는 자가 호스팅 JSON 엔진입니다. `snc lsp`, `snc dap`, `snc vm-rpc`, `snc check --json` 등 컴파일러 자체의 JSON-RPC 및 진단 파이프라인이 모두 `std.json` 위에서 동작합니다.',
              en: '`std.json` supports objects, arrays, string escapes (including `\\uXXXX`), numbers, booleans, and `null`. The compiler’s own `snc lsp`, `snc dap`, `snc vm-rpc`, and `snc check --json` pipelines run directly on `std.json`.'
            }
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: { ko: '요청 스코프 파싱은 Owned Island와 결합하세요', en: 'Pair Request-Scoped Parsing with Owned Islands' },
            body: {
              ko: '초당 수만 건의 JSON 페이로드를 처리하는 API 서버에서는 요청마다 Tier 2 Owned Island(`std.island`)를 생성해 임시 노드를 할당하고 응답 완료 시 `island_drop()` 한 번으로 O(1) 일괄 정리하면 힙 단편화를 0으로 유지할 수 있습니다.',
              en: 'In high-throughput API servers, allocate per-request temporary JSON trees inside a Tier 2 Owned Island (`std.island`) and reclaim everything in O(1) via `island_drop()` upon response completion.'
            }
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
      ko: '순수 정수 Q16.16 결정론 기반의 스파이킹 신경망(`std.snn`, `std.snn_deep`), Markdown 가중치 컴파일러(`std.snn_md`)와 `SNJV` 0-Copy 3-채널 하이브리드 추론(`std.snn_jev`), 실시간 48kHz 오디오 DSP(`std.snn_dsp`)를 소개합니다.',
      en: 'Deterministic Q16.16 spiking neural networks (`std.snn`, `std.snn_deep`), the Markdown Weight compiler (`std.snn_md`) and `SNJV` 0-Copy 3-channel hybrid runtime (`std.snn_jev`), plus real-time 48kHz audio DSP (`std.snn_dsp`).'
    },
    keywords: [
      'snn',
      'snn_deep',
      'snn_dsp',
      'snn_jev',
      'snn_md',
      'mdw',
      'snjv',
      'ed25519',
      'int8',
      'dendritic',
      'guard',
      'q16',
      'lif',
      'alif',
      'e-prop',
      'r-stdp',
      'audio',
      'dsp',
      '48khz',
      'neon',
      'avx2',
      'sns2'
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
                label: { ko: '학습 & 직렬화', en: 'Learning & Format' },
                value: 'e-prop / SNS2',
                detail: { ko: 'ALIF · RSNN · 희소 CSR 시냅스 · R-STDP', en: 'ALIF · RSNN · Sparse CSR synapses · R-STDP' },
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
use std.snn_deep;

pub fn process_audio_block(
  fe: i64,
  net: i64,
  pcm_f32: i64,
  q16_scratch: i64,
  feats_out: i64
) -> i64 effects { mem } {
  // 오디오 실시간 콜백 내부: 동적 할당 0회(Zero-Alloc)
  snn_dsp_f32_to_q16(pcm_f32, q16_scratch, 128);
  snn_dsp_fe_process(fe, q16_scratch, 128, feats_out);
  return snn_deep_forward_q16(net, feats_out, 8);
}`
          }
        ]
      },
      {
        id: 'mdw-snjv-hybrid',
        title: {
          ko: 'Markdown 가중치 컴파일(MDW) & SNJV 0-Copy 3-채널 하이브리드 SNN',
          en: 'Markdown Weight Compiler (MDW) & SNJV 0-Copy 3-Channel Hybrid SNN'
        },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.snn_md`와 `std.snn_jev`는 사람이 읽고 Git으로 감사할 수 있는 `.md` 정책 문서를 외부 런타임 없이 곧바로 0-Copy `SNJV` 바이너리로 컴파일·추론하는 System-1 의사결정 스택입니다. 3-채널 하이브리드 아키텍처와 Int8 희소 양자화(`simd_i8_dot_vec`)를 결합해 수십 KB RAM 안에서 0.1 ms 미만의 결정론 추론을 수행합니다.',
              en: '`std.snn_md` and `std.snn_jev` compile human-auditable `.md` policy documents directly into zero-copy `SNJV` binaries with zero external runtime. Combining a 3-channel hybrid architecture with Int8 sparse quantization (`simd_i8_dot_vec`), decisions execute deterministically in sub-millisecond latency within tens of KB of RAM.'
            }
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'Channel A — 희소 Int8 시냅스 + 한국어 부정 스코프', en: 'Channel A — Sparse Int8 Synapses & Negation Scope' },
                text: {
                  ko: '오름차순 정렬된 20-bit FNV-1a 버킷과 Int8 시냅스 가중치를 이진 탐색·내적하며, 부정 문맥과 온라인 R-STDP `deltaWeights` 피드백(`jev_apply_feedback`)을 실시간 반영합니다.',
                  en: 'Evaluates sorted 20-bit FNV-1a buckets with Int8 synaptic weights, negation scoping, and online R-STDP `deltaWeights` feedback (`jev_apply_feedback`).'
                }
              },
              {
                lead: { ko: 'Channel B — 비선형 수상돌기 분지(Dendritic Coincidence)', en: 'Channel B — Nonlinear Dendritic Coincidence Branches' },
                text: {
                  ko: '`all` / `any` / `not_any` 동시 발화 게이트로 단순 선형 가중합이 분리하지 못하는 복합 XOR 규칙을 결정론 Q16.16 연산으로 분리합니다.',
                  en: 'Separates non-linear XOR patterns that linear weight sums cannot express using `all` / `any` / `not_any` dendritic coincidence gates in integer Q16.16.'
                }
              },
              {
                lead: { ko: 'Channel C — 0-Eval 16-Opcode 심볼릭 가드 스택 VM', en: 'Channel C — Zero-Eval 16-Opcode Symbolic Guard Stack VM' },
                text: {
                  ko: '`hard_true` · `hard_false` · `bias` 정책 규칙을 점프 없는 선형 바이트코드 VM으로 평가하며, `hard_false` 차단 우선권과 Fail-Closed 예외 처리를 강제합니다.',
                  en: 'Evaluates `hard_true`, `hard_false`, and `bias` rules inside a jump-free stack VM with fail-closed error handling and strict `hard_false` precedence.'
                }
              },
              {
                lead: { ko: 'Fail-Closed 보안 게이트 & RFC 8032 Ed25519 서명 피닝', en: 'Fail-Closed Security Gate & RFC 8032 Ed25519 Pinning' },
                text: {
                  ko: '컴파일 전 숨은 유니코드(Zero-Width/Bidi/Tags), 프롬프트 인젝션, 평문 시크릿을 즉시 차단하고, `.snjv` 96B 서명 트레일러는 상수시간 공개키 피닝으로 무결성을 검증합니다.',
                  en: 'Blocks hidden Unicode (Zero-Width/Bidi/Tags), prompt injections, and secret leaks before compilation, and enforces constant-time pinned RFC 8032 Ed25519 verification on signed `.snjv` trailers.'
                }
              }
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'md_to_snjv_eval.sn',
            code: `use std.snn_md;
use std.snn_jev;

pub fn eval_policy_md(md_path: str, query: str) -> i64 effects { io, fs_read, fs_write, mem } {
  // 1) .md 정책 문서를 보안 게이트 검증 후 0-Copy SNJV 바이너리로 컴파일
  let sz = snn_md_compile_file(md_path, "build/policy.snjv");
  if sz < 72 { return -1; }

  // 2) SNJV 로드 + 상태 기반 Channel C 심볼릭 가드 평가
  let model = jev_load_file("build/policy.snjv");
  if model == 0 { return -2; }

  let state = jev_state_new();
  jev_state_set_str(state, "user.tier", "vip");

  let own verd = mem_alloc(16);
  let own st_out = mem_alloc(16);
  let prob_q16 = jev_eval_noul_ex(model, 0, query, state, verd, st_out);

  jev_state_free(state);
  jev_free(model);
  return prob_q16;
}`
          }
        ]
      },
      {
        id: 'snn-cli-pipeline',
        title: { ko: 'snc snn 통합 CLI & 서명 · 가중치 카드 파이프라인', en: 'snc snn CLI, Signing & Weight Card Pipeline' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'snc snn Workflow',
            code: `# 1. 엔진 상태 및 Int8 SIMD / SNJV 0-Copy 벤치마크
snc snn status
snc snn bench

# 2. .md 정책 문서 -> SNJV 컴파일 및 슬림 감사 카드 검사
snc snn compile-md policy.md -o policy.snjv
snc snn inspect policy.md

# 3. 0-Dep RFC 8032 Ed25519 키쌍 생성, 바이너리 서명 및 공개키 피닝 검증
snc snn keygen keys\\snn_release
snc snn sign policy.snjv --key keys\\snn_release.ed25519 -o policy.signed.snjv
snc snn verify policy.signed.snjv --pub keys\\snn_release.ed25519.pub

# 4. 양자화 Deep SNN(.snqs)용 1 KB 미만 슬림 .md 가중치 카드 내보내기
snc snn export-md model_card.md`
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
              ko: '오디오 DSP 전용 커스텀 태그는 코어 `std/ui_*`에 하드코딩하지 않고 독립 패키지 `packages/synapse-dsp-ui`에서 `ui_dom_register_tag()` vtable ABI로 등록합니다. 오디오 스레드의 락프리 링버퍼(`std.ring`)를 `dsp_ui_bind_ring()`으로 태그에 직접 연결해 60–120fps 미터·오실로스코프를 락 경합 없이 렌더링합니다.',
              en: 'DSP custom tags live outside core `std/ui_*` in `packages/synapse-dsp-ui` and register via `ui_dom_register_tag()` (OCP). Bind a lock-free `std.ring` ring buffer with `dsp_ui_bind_ring()` to drive 60–120fps meters and scopes with zero audio-thread lock contention.'
            }
          },
          {
            kind: 'code',
            lang: 'toml',
            filename: 'synapse.toml',
            caption: {
              ko: '`use dsp_ui;`를 해석하려면 프로젝트 루트의 `synapse.toml`에 로컬 패키지 경로를 등록합니다.',
              en: 'Register the local package path in `synapse.toml` so `snc` resolves `use dsp_ui;`.'
            },
            code: `[package]
name = "my_dsp_app"
entry = "src/main.sn"

[dependencies]
dsp_ui = "packages/synapse-dsp-ui"`
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'dsp_ui_mount.sn',
            code: `use std.ui_dom;
use dsp_ui;

// ui_dom_mount_str 는 커스텀 태그 vtable 콜백을 실행하므로 effects { ffi, mem } 필요
pub fn setup_console(dom: i64, meter_ring: i64) -> i64 effects { ffi, mem } {
  // 5종 커스텀 태그 일괄 등록: <dsp-knob>, <dsp-fader>, <dsp-meter>, <dsp-scope>, <dsp-eq>
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "master_meter", meter_ring);

  let markup = "<div class='rack'><dsp-knob label='DRIVE' value='0.65' /><dsp-meter source='master_meter' /></div>";
  return ui_dom_mount_str(dom, markup, ui_cstr_len(markup), 0, 0);
}`
          },
          {
            kind: 'callout',
            tone: 'info',
            title: {
              ko: '실행 환경 안내 (로컬 CLI · GitHub Codespaces 전용)',
              en: 'Runtime Scope (Local CLI & GitHub Codespaces Only)'
            },
            body: {
              ko: '`dsp_ui_register_all`은 컴파일러 내장 함수가 아니라 `packages/synapse-dsp-ui/src/lib.sn`에 정의된 외부 패키지 함수입니다. 단일 파일 코어만 실행하는 웹 WASM Playground에서는 외부 패키지·`std/ui_*` 파일을 로드하지 않으므로, 로컬 `snc` CLI 또는 GitHub Codespaces에서 실행하세요.',
              en: '`dsp_ui_register_all` is defined in the external package `packages/synapse-dsp-ui/src/lib.sn`, not as a compiler builtin. Because the browser WASM playground runs single-file core code without loading external packages or `std/ui_*`, run DSP UI projects via local `snc` CLI or GitHub Codespaces.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'ffi-interop',
    category: 'domains',
    badge: { ko: 'C · Rust · C++ · Tauri · WASM', en: 'C, Rust, C++, Tauri & WASM' },
    title: {
      ko: 'FFI 상호운용 & 자동 바인딩 (cimport / rsimport / cppimport / bindgen)',
      en: 'FFI Interop & Auto-Bindgen (cimport / rsimport / cppimport / bindgen)'
    },
    summary: {
      ko: '기존 C/C++/Rust 라이브러리, Windows DLL / Linux `.so`, Tauri v2 데스크톱 커맨드, WebAssembly JS/WIT 모듈과 Synapse 코드를 매끄럽게 연결하는 양방향 FFI 가이드입니다.',
      en: 'Connect Synapse cleanly with existing C/C++/Rust libraries, Windows DLLs / Linux `.so`, Tauri v2 commands, and WebAssembly JS/WIT hosts using built-in FFI generators.'
    },
    keywords: [
      'ffi',
      'extern',
      'cimport',
      'rsimport',
      'cppimport',
      'bindgen',
      'dll',
      'so',
      'tauri',
      'wasm',
      'wit',
      'abi',
      'catch_unwind'
    ],
    sections: [
      {
        id: 'extern-c-and-dll',
        title: { ko: 'extern "C" 선언과 동적 라이브러리 내보내기', en: 'extern "C" Declarations & Shared Library Exports' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse는 Windows x64 ABI와 System V AMD64/AArch64 C ABI를 네이티브로 방출합니다. 외부 C 심볼은 `extern "C"`로 선언해 AOT 바이너리와 프로덕션 `--vm` 인터프리터 모두에서 호출할 수 있으며, 반대로 Synapse 함수를 `--target native-dll`(`.dll`) 또는 `--target elf64-so`(`.so`)로 컴파일해 Python/Rust/C++에서 즉시 불러올 수 있습니다.',
              en: 'Synapse emits native Windows x64, System V AMD64, and AArch64 C ABIs. Declare external C functions via `extern "C"` (callable from both AOT and production `--vm`), or compile Synapse modules to `.dll` (`--target native-dll`) / `.so` (`--target elf64-so`) for Python, Rust, or C++ callers.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'ffi_audio_bridge.sn',
            code: `extern "C" {
  fn kernel32_GetTickCount64() -> i64;
}

// DLL / .so 로 내보낼 안정적 C ABI 엔트리포인트
pub extern "C" fn sn_gain_q16(sample: i64, gain_q16: i64) -> i64 effects { pure } {
  return (sample * gain_q16) >> 16;
}`
          }
        ]
      },
      {
        id: 'auto-bindgen-generators',
        title: { ko: '4종 내장 자동 바인딩 생성기', en: '4 Built-In Binding Generators' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '명령어', en: 'Command' } },
              { label: { ko: '대상 생태계', en: 'Target Ecosystem' } },
              { label: { ko: '안전 장치 및 출력', en: 'Safety & Generated Output' } }
            ],
            rows: [
              ['snc cimport <header.h>', 'C99 / C11 Headers', { ko: '구조체 레이아웃·상수·`extern "C"` 선언 `.sn` 래퍼 자동 생성', en: 'Auto-generates struct layouts, constants & `extern "C"` `.sn` wrappers' }],
              ['snc rsimport <lib.rs>', 'Rust Crates', { ko: 'FFI 경계 `std::panic::catch_unwind` 패닉 방어 래퍼 + `.sn` 바인딩', en: 'Emits `std::panic::catch_unwind` panic-safe FFI shims + `.sn` bindings' }],
              ['snc cppimport <api.hpp>', 'C++17 / C++20', { ko: 'C++ 예외가 ABI를 넘지 않도록 `try/catch` C-래퍼 + `.sn` 바인딩 생성', en: 'Generates `try/catch` exception-safe C shims + `.sn` bindings' }],
              ['snc bindgen <mod.sn> --tauri', 'Tauri v2 / JS / WIT', { ko: 'Tauri v2 커맨드 브리지, C `.h` 헤더, `--target wasm --wit` JS/WIT 글루', en: 'Tauri v2 command bridge, C `.h` header, and `--target wasm --wit` JS/WIT glue' }]
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'FFI & WASM Bindgen CLI',
            code: `# C 헤더에서 Synapse 바인딩 자동 생성
snc cimport third_party\\sqlite3.h -o src\\bindings\\sqlite3.sn

# Rust 크레이트를 패닉 안전 FFI 래퍼로 가져오기
snc rsimport crates\\dsp_core\\src\\lib.rs -o src\\bindings\\dsp_core.sn

# WebAssembly 1.0 + WIT/JS 글루 동시 출력
snc build src\\kernel.sn --target wasm --wit -o dist\\kernel.wasm`
          }
        ]
      }
    ]
  },
  {
    slug: 'packages-supply-chain',
    category: 'domains',
    badge: { ko: '패키지 · Ed25519 공급망', en: 'Packages & Ed25519' },
    title: {
      ko: '패키지 관리 · syn.lock · 0-Dep Ed25519 공급망 서명',
      en: 'Package Management, syn.lock & 0-Dep Ed25519 Signing'
    },
    summary: {
      ko: '중앙 레지스트리 배포(`snc pkg publish`), SemVer 의존성 해결, 결정론 락파일, 그리고 외부 암호화 라이브러리 0%의 순수 `.sn` RFC 8032 Ed25519 서명·검증 워크플로를 안내합니다.',
      en: 'Publish packages with `snc pkg`, resolve SemVer graphs deterministically, and enforce supply-chain integrity with pure `.sn` RFC 8032 Ed25519 signing and SHA-256 verification.'
    },
    keywords: [
      'pkg',
      'package',
      'registry',
      'semver',
      'lockfile',
      'synapse.toml',
      'ed25519',
      'sha256',
      'sha512',
      'rfc8032',
      'supply chain',
      '서명'
    ],
    sections: [
      {
        id: 'pkg-workflow',
        title: { ko: '패키지 설치 · 잠금 · 배포 워크플로', en: 'Install, Lock & Publish Workflow' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Package Manager Commands',
            code: `# 1. 레지스트리 검색 & 설치 (SHA-256 + Ed25519 서명 자동 검증)
snc pkg search dsp
snc pkg install synapse-dsp-ui

# 2. 결정론 락파일 고정 (CI 재현 빌드용)
snc pkg lock

# 3. Ed25519 키쌍 생성 및 배포 패키지 서명
snc pkg keygen -o keys\\release.ed25519
snc pkg sign-pk dist\\my_pkg.tar --key keys\\release.ed25519
snc pkg verify-pk dist\\my_pkg.tar --pub keys\\release.ed25519.pub`
          }
        ]
      },
      {
        id: 'zero-dep-ed25519',
        title: { ko: '순수 .sn RFC 8032 Ed25519 & Micro-TCB 무결성', en: 'Pure .sn RFC 8032 Ed25519 & Integrity Guarantees' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_ed25519.sn`은 libsodium이나 OpenSSL 링크 없이 순수 Synapse 코드로 FIPS 180-4 SHA-512와 타원곡선 `GF(2^255-19)` 스칼라 곱을 구현합니다. 공식 RFC 8032 테스트 벡터 #2/#3과 비트 단위로 일치하며, `snc pkg install` 과정에서 체크섬 또는 공개키 서명이 1바이트라도 변조되면 압축 해제 전에 설치를 즉시 중단합니다.',
              en: '`snc_ed25519.sn` implements FIPS 180-4 SHA-512 and `GF(2^255-19)` elliptic curve math in pure Synapse without libsodium or OpenSSL. Verified bit-exact against RFC 8032 Test Vectors #2 and #3, `snc pkg install` aborts immediately before extraction if a single byte of the archive or signature is tampered with.'
            }
          },
          {
            kind: 'callout',
            tone: 'security',
            title: { ko: '비밀키 보관 규칙', en: 'Signing Key Hygiene' },
            body: {
              ko: '`keys/*.ed25519` 개인키는 절대 Git 저장소에 커밋하지 말고 `.gitignore`에 추가한 뒤 CI 시크릿 저장소(GitHub Actions Secrets 등)에서만 주입하세요. 공개키(`.pub`)만 프로젝트 또는 레지스트리에 등록하면 누구나 오프라인으로 무결성을 검증할 수 있습니다.',
              en: 'Never commit `.ed25519` private keys to Git — keep them ignored and inject via CI secrets. Only publish the `.pub` key so any downstream user can verify artifacts offline.'
            }
          }
        ]
      }
    ]
  }
];
