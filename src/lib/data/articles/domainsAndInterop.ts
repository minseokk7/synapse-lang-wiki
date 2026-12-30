import type { WikiArticle } from '../../types/wiki';

export const DOMAINS_AND_INTEROP_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'io-net-json',
    category: 'domains',
    badge: { ko: '파일 · 네트워크 · HTTPS · JSON', en: 'Files, Net, HTTPS & JSON' },
    title: {
      ko: '파일 I/O · TCP/HTTPS 네트워킹 · JSON 파싱/직렬화 완전 가이드',
      en: 'Complete Guide: File I/O, TCP/HTTPS Networking & JSON'
    },
    summary: {
      ko: '외부 OpenSSL/curl/serde 없이 내장 `fs_*` 프리미티브와 `std.path`, `std.env`, `std.net`, `std.https`, `std.json`만으로 파일 입출력, OS 네이티브 HTTPS 요청, TCP 서버, 제로-할당 JSON 파싱·직렬화를 구현하는 실제 컴파일러 검증 가이드입니다.',
      en: 'Real, compiler-verified guide to file I/O (`fs_*` + `std.path` + `std.env`), TCP sockets (`std.net`), OS-native HTTPS (`std.https`), and streaming JSON (`std.json`) with zero OpenSSL or libcurl.'
    },
    keywords: [
      'io',
      'fs_read_bytes',
      'fs_write_bytes',
      'path',
      'env',
      'net',
      'tcp',
      'socket',
      'https',
      'tls',
      'json',
      'server',
      'client',
      '네트워크'
    ],
    sections: [
      {
        id: 'filesystem-ops',
        title: { ko: '파일 I/O (`fs_*`) · 경로(`std.path`) · 환경변수(`std.env`)', en: 'File I/O (`fs_*`), Paths (`std.path`) & Environment (`std.env`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '파일 읽기/쓰기는 별도 외부 라이브러리 없이 컴파일러 내장 프리미티브(`fs_read_bytes` → `effects { fs_read }`, `fs_write_bytes`/`fs_mkdir`/`fs_remove`/`fs_rename` → `effects { fs_write }`)로 제공되며, Windows Win32와 Linux/macOS POSIX에서 동일하게 동작합니다. 경로 결합·검증에는 `std.path`, CLI 인자·환경변수 조회에는 `std.env`를 사용합니다.',
              en: 'File operations use built-in primitives (`fs_read_bytes` requiring `effects { fs_read }`; `fs_write_bytes`/`fs_mkdir`/`fs_remove`/`fs_rename` requiring `effects { fs_write }`) uniformly across Win32 and POSIX. Pair them with `std.path` for path safety and `std.env` for CLI args and environment variables.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'config_loader.sn',
            code: `use std.path;
use std.json;

pub fn load_port_from_file(dir_path: i64) -> i64 effects { fs_read, mem } {
  let own full_path = mem_alloc(512);
  let plen = path_join(dir_path, "config.json", full_path, 512);
  if plen <= 0 || path_is_safe_rel(full_path) == 0 {
    return 8080;
  }

  let own raw = mem_alloc(4096);
  let n = fs_read_bytes(full_path, raw, 4096);
  if n <= 0 {
    return 8080;
  }
  return json_get_i64(raw, n, "port", 8080);
}`
          }
        ]
      },
      {
        id: 'http-tls-client-server',
        title: { ko: 'TCP 소켓 (`std.net`) & OS 네이티브 HTTPS (`std.https`)', en: 'TCP Sockets (`std.net`) & OS-Native HTTPS (`std.https`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '모듈', en: 'Module' } },
              { label: { ko: '핵심 함수 시그니처', en: 'Key Function Signatures' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' }
            ],
            rows: [
              ['`std.net` / `std.net_posix`', '`net_init()`, `net_tcp_connect_ipv4(a,b,c,d,port)`, `net_tcp_listen_ipv4(a,b,c,d,port,backlog)`, `net_tcp_accept(ls)`, `net_send(s,buf,len)`, `net_recv(s,buf,max)`, `net_dns_resolve_ipv4(host,out4)`, `net_close(s)`', '`ffi, mem`'],
              ['`std.https` / `std.https_posix`', '`https_get(host, path, out_buf, max)`, `https_get_status(host, path, out_status, out_buf, max)`, `https_request(method, host, port, path, body, blen, out, max)`, `https_request_ex(...)`', '`ffi, mem`'],
              ['`std.json`', '`json_get_i64/f64/bool/str(buf, len, key, ...)`, `json_arr_len/get`, `json_b_ch/key/str/i64/bool/raw`', '`mem`']
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'https_json_client.sn',
            code: `use std.https;
use std.json;

pub fn fetch_and_build_json() -> i64 effects { io, ffi, mem } {
  // 1) OS 네이티브 WinHTTP / TLS 로 외부 OpenSSL 없이 HTTPS GET 요청
  let own resp = mem_alloc(8192);
  let own st = mem_alloc(8);
  let n = https_get_status("example.com", "/", st, resp, 8192);

  // 2) std.json 버퍼 빌더로 응답 JSON 직렬화
  let own out = mem_alloc(512);
  let mut p = 0;
  p = json_b_ch(out, p, 512, '{');
  p = json_b_key(out, p, 512, "status", 0);
  p = json_b_i64(out, p, 512, mem_get_i64(st, 0));
  p = json_b_key(out, p, 512, "bytes", 1);
  p = json_b_i64(out, p, 512, n);
  p = json_b_ch(out, p, 512, '}');
  sys_write_buf(out, p);
  return 0;
}`
          }
        ]
      },
      {
        id: 'structured-json',
        title: { ko: '스트리밍 JSON 파서 & 요청 스코프 Owned Island 결합', en: 'Streaming JSON Parser & Request-Scoped Owned Islands' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.json`은 DOM 트리를 무겁게 할당하지 않고 바이트 버퍼를 직접 스캔하는 제로-오버헤드 스캐너(`json_find_key_val`, `json_get_slice`, `json_arr_get`)와 경계 안전 빌더(`json_b_*`, `i64::MIN`·제어문자 `\\u00xx` 완전 이스케이프)를 제공합니다. `snc lsp`, `snc dap`, `snc vm-rpc`도 모두 이 기반 위에서 동작합니다.',
              en: '`std.json` scans raw byte buffers without heavyweight DOM allocation (`json_find_key_val`, `json_get_slice`, `json_arr_get`) and provides bounds-safe builders (`json_b_*`) handling `i64::MIN` and control-char `\\u00xx` escaping. `snc lsp`, `snc dap`, and `snc vm-rpc` run on this exact engine.'
            }
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: { ko: '외부 네트워크 입력은 Tainted 경계로 보호하세요', en: 'Guard External Network Payloads with Tainted' },
            body: {
              ko: '소켓(`net_recv`)이나 HTTPS 응답에서 추출한 값을 파일 경로(`fs_write_bytes`)나 프로세스(`proc_run`)로 넘길 때는 `std.path`의 `path_is_safe_rel`과 `std.sanitize` 검증을 거쳐 경로 탐색과 명령어 인젝션(`E81`)을 차단하세요.',
              en: 'Before passing socket (`net_recv`) or HTTPS values into `fs_write_bytes` or `proc_run`, validate relative paths with `path_is_safe_rel` and sanitize untrusted inputs via `std.sanitize` (`E81`).'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'snn-dsp',
    category: 'domains',
    badge: { ko: '뉴로모픽 · MDW · 오디오 DSP', en: 'Neuromorphic, MDW & Audio DSP' },
    title: {
      ko: '뉴로모픽 SNN · Markdown 가중치(MDW/SNJV) · 48kHz 오디오 DSP',
      en: 'Neuromorphic SNN, Markdown Weights (MDW/SNJV) & 48kHz Audio DSP'
    },
    summary: {
      ko: '순수 정수 Q16.16 결정론 기반의 스파이킹 신경망(`std.snn`, `std.snn_deep`), Markdown 가중치 컴파일러(`std.snn_md`)와 `SNJV` 0-Copy 3-채널 하이브리드 추론(`std.snn_jev`), 실시간 48kHz 오디오 DSP(`std.snn_dsp`) 전체 API를 안내합니다.',
      en: 'Complete API reference for deterministic Q16.16 SNNs (`std.snn`, `std.snn_deep`), Markdown Weight compiler (`std.snn_md`), `SNJV` 0-Copy 3-channel hybrid runtime (`std.snn_jev`), and 48kHz audio DSP (`std.snn_dsp`).'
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
                value: 'e-prop / SNJV',
                detail: { ko: 'ALIF · RSNN · 희소 CSR · Int8 MDW · Ed25519', en: 'ALIF · RSNN · Sparse CSR · Int8 MDW · Ed25519' },
                accent: 'violet'
              }
            ]
          }
        ]
      },
      {
        id: 'dsp-feature-pipeline',
        title: { ko: '16채널 무할당 오디오 특징 추출 파이프라인 (`std.snn_dsp`)', en: '16-Channel Zero-Alloc Audio Feature Pipeline (`std.snn_dsp`)' },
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
          ko: 'Markdown 가중치(MDW) & SNJV 0-Copy API 전체 표 (`std.snn_md` · `std.snn_jev`)',
          en: 'Markdown Weights (MDW) & SNJV 0-Copy Complete API (`std.snn_md` · `std.snn_jev`)'
        },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.snn_md`와 `std.snn_jev`는 사람이 읽고 Git으로 감사할 수 있는 `.md` 정책 문서를 외부 런타임 없이 곧바로 0-Copy `SNJV` 바이너리로 컴파일·추론하는 System-1 의사결정 스택입니다. 단일 파일(`snn_md_compile_file`)뿐 아니라 다중 `.md` 볼트(`snn_md_compile_vault_files`), 다중 클래스 분류(`choice` · softmax) 및 순위 점수(`score` · ordinal)를 모두 지원합니다.',
              en: '`std.snn_md` and `std.snn_jev` compile human-auditable `.md` policy documents into zero-copy `SNJV` binaries with zero external runtime — supporting single files (`snn_md_compile_file`), multi-`.md` vaults (`snn_md_compile_vault_files`), multi-class `choice` (softmax), and ordinal `score` units.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '함수 시그니처', en: 'Function Signature' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: '역할', en: 'Purpose' } }
            ],
            rows: [
              ['`snn_md_security_gate(buf, len) -> i64`', '`mem`', { ko: '숨은 유니코드(`1`)·프롬프트 인젝션(`2`)·평문 시크릿(`3`) 사전 차단 (`0`=안전)', en: 'Pre-compile gate blocking hidden Unicode, prompt injection, and secret leaks (`0`=OK)' }],
              ['`snn_md_compile_file(in_md, out_snjv) -> i64`', '`fs_read, fs_write, mem`', { ko: '단일 `.md` 정책 문서를 0-Copy `SNJV` 바이너리로 컴파일', en: 'Compile a single `.md` policy file to 0-Copy `SNJV` binary' }],
              ['`snn_md_compile_vault_files(paths, cnt, out_snjv)`', '`fs_read, fs_write, mem`', { ko: '다중 `.md` 볼트 파일들을 하나의 멀티-유닛 `SNJV` 바이너리로 병합 컴파일', en: 'Compile multiple `.md` vault files into one multi-unit `SNJV` binary' }],
              ['`jev_load_file_pinned(path, req_sig, pk32)`', '`fs_read, mem`', { ko: '공개키 피닝 RFC 8032 Ed25519 상수시간 서명 검증 후 모델 로드', en: 'Load `SNJV` with constant-time pinned RFC 8032 Ed25519 verification' }],
              ['`jev_eval_noul_ex(m, uid, text, state, verd, st)`', '`mem`', { ko: 'Channel A(Int8 희소) + B(수상돌기) + C(16-Opcode 심볼릭 가드) 이진 판정', en: 'Evaluate binary unit across Channels A (Int8), B (dendritic), and C (symbolic guard)' }],
              ['`jev_eval_choice_ex` / `jev_eval_score_ex`', '`mem`', { ko: '멀티-뉴런 `choice`(Q16.16 softmax) 및 `score`(ordinal) 확률 분포 추론', en: 'Multi-neuron `choice` (softmax) and `score` (ordinal) probability inference' }],
              ['`jev_apply_feedback(m, uid, nid, text, dir)`', '`mem`', { ko: '온라인 R-STDP `deltaWeights` 실시간 가중치 보정', en: 'Online R-STDP `deltaWeights` adaptation' }]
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
          },
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: '상세 `.md` 정책 문법 스펙 & 16-Opcode 가드 레퍼런스', en: 'Full `.md` Policy Syntax & 16-Opcode Guard Reference' },
            body: {
              ko: 'YAML Frontmatter 전체 키(`noul`/`choice`/`score`, `options`, `dendritic_branches`, `symbolic_guards`, `implies`/`conflicts_with`), 16-Opcode 가드 연산자, Fail-Closed 보안 게이트 차단 규칙은 **Markdown 가중치(`.md` → `SNJV`) 정책 작성 완전 문법 스펙** 문서에서 확인할 수 있습니다.',
              en: 'See **Complete Syntax Spec: Markdown Weights (`.md` → `SNJV`) Policies** for the full YAML frontmatter schema, 16-opcode symbolic guards, and Fail-Closed security gate rules.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'zero-webview-ui',
    category: 'domains',
    badge: { ko: 'Zero-WebView UI · 전체 API', en: 'Zero-WebView UI & Full API' },
    title: {
      ko: 'Zero-WebView HTML/CSS UI & DSP 커스텀 태그 완전 레퍼런스',
      en: 'Complete Reference: Zero-WebView HTML/CSS UI & DSP Tags'
    },
    summary: {
      ko: 'Chromium/WebView2 없이 12개 `std/ui_*` 모듈로 OS 창 생성 → DOM 마운트 → Flex/Grid 레이아웃 → OpenGL/SW 렌더링 → 입력 이벤트 처리까지 전체 라이프사이클 API와 `packages/synapse-dsp-ui` 5종 커스텀 태그 속성을 총정리합니다.',
      en: 'Complete lifecycle reference for the 12 native `std/ui_*` modules (window creation, DOM mount, Flex/Grid layout, OpenGL/SW rendering, input events) plus all 5 `packages/synapse-dsp-ui` custom tags and attributes.'
    },
    keywords: [
      'ui',
      'zero-webview',
      'html',
      'css',
      'dom',
      'ui_dom_mount_str',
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
        title: { ko: '웹뷰 0% 네이티브 HTML/CSS 12모듈 라이프사이클 & 필수 `effects`', en: '12-Module Lifecycle & Required `effects`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse UI 엔진은 브라우저 런타임 없이 순수 `.sn` 네이티브 코드로 DOM → Style → Layout → Scene Display List → OpenGL 3.3(`std.ui_render_gl`) 또는 AVX2 소프트웨어 래스터라이저(`std.ui_render_sw`)까지 직접 실행합니다. **주의**: `ui_window_new`, `ui_renderer_new`, `ui_dom_mount_str`, `ui_dom_free` 등 OS 창·커스텀 태그 vtable을 다루는 함수는 **`effects { ffi, mem }`**을 요구합니다.',
              en: 'Synapse UI executes HTML/CSS → Flat DOM → Flex/Grid Layout → Scene Display List → OpenGL 3.3 (`std.ui_render_gl`) or AVX2 SW rasterizer (`std.ui_render_sw`) directly in pure `.sn`. **Note**: OS window and custom-tag vtable APIs (`ui_window_new`, `ui_renderer_new`, `ui_dom_mount_str`, `ui_dom_free`) require **`effects { ffi, mem }`**.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '단계', en: 'Lifecycle Step' } },
              { label: { ko: '핵심 함수 시그니처', en: 'Core API Signatures' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' }
            ],
            rows: [
              ['1. 창 & 렌더러', '`ui_window_new(title, w, h)` / `ui_window_new_headless(w, h)` · `ui_renderer_new(win, prefer_gpu)`', '`ffi, mem` (`headless`: `mem`)'],
              ['2. 테마 · 폰트 · 씬', '`ui_theme_dark()` · `ui_font_atlas_new(scale)` · `ui_scene_new(cap)` · `ui_dom_new(th, fa)`', '`mem`'],
              ['3. 태그 등록 & 마운트', '`dsp_ui_register_all(dom)` · `dsp_ui_bind_ring(dom, key, ring)` · `ui_dom_mount_str(dom, html, len, css, clen)`', '`ffi, mem` (`register`/`bind`: `mem`)'],
              ['4. 프레임 루프', '`ui_window_poll(win)` · `ui_dom_layout(dom, w, h)` · `ui_dom_paint(dom, sc)` · `ui_renderer_present(ren, sc, fa)`', '`ffi, mem`'],
              ['5. 상태 바인딩', '`ui_dom_set_state_milli(dom, key, val)` · `ui_dom_get_state_milli(dom, key)` · `ui_dom_get_rect_by_id(dom, id, rect)`', '`mem`'],
              ['6. 정리 (해제)', '`ui_dom_free(dom)` · `ui_renderer_free(ren)` · `ui_window_destroy(win)` · `ui_scene_free(sc)`', '`ffi, mem` (`scene`: `mem`)']
            ]
          }
        ]
      },
      {
        id: 'dsp-custom-tags',
        title: { ko: '독립 패키지: `packages/synapse-dsp-ui` 5종 커스텀 태그 & 속성 표', en: 'External Package: `packages/synapse-dsp-ui` 5 Custom Tags & Attributes' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '오디오 DSP 전용 커스텀 태그는 코어 `std/ui_*`에 하드코딩하지 않고 독립 패키지 `packages/synapse-dsp-ui`에서 `ui_dom_register_tag()` vtable ABI로 등록합니다. 오디오 스레드의 락프리 링버퍼(`std.ring`)를 `dsp_ui_bind_ring()`으로 태그에 직접 연결해 60–120fps 미터·오실로스코프를 락 경합 없이 렌더링합니다.',
              en: 'DSP custom tags live outside core `std/ui_*` in `packages/synapse-dsp-ui` and register via `ui_dom_register_tag()` (OCP). Bind a lock-free `std.ring` ring buffer with `dsp_ui_bind_ring()` to drive 60–120fps meters and scopes with zero audio-thread lock contention.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '커스텀 태그', en: 'Custom Tag' } },
              { label: { ko: '주요 HTML 속성', en: 'Supported Attributes' } },
              { label: { ko: '동작 및 바인딩', en: 'Behavior & Binding' } }
            ],
            rows: [
              ['`<dsp-knob />`', '`label`, `bind:value`, `min`, `max`, `unit`, `step`', { ko: '회전식 로터리 노브(마우스 드래그 · milli 단위 양방향 DOM 상태 바인딩)', en: 'Rotary dial with vertical drag & two-way milli-unit DOM state binding' }],
              ['`<dsp-fader />`', '`label`, `bind:value`, `min`, `max`, `unit`', { ko: '수직/채널 스트립 페이더 슬라이더 (dB 눈금 및 정밀 드래그)', en: 'Channel-strip linear fader with dB scale & fine drag' }],
              ['`<dsp-meter />`', '`label`, `source` (`ring` 키)', { ko: '`dsp_meter_pack(l_milli, r_milli)` 락프리 링버퍼 기반 스테레오 피크/RMS 미터', en: 'Lock-free stereo peak/RMS meter driven by `dsp_meter_pack(l_milli, r_milli)`' }],
              ['`<dsp-scope />`', '`label`, `source` (`ring` 키), `class`', { ko: '실시간 PCM/스파이크 파형 오실로스코프 (폴리라인 벡터 렌더링)', en: 'Real-time PCM/spike waveform oscilloscope via vector polylines' }],
              ['`<dsp-eq />`', '`label`, `bind:freq`, `bind:gain`, `bind:q`, `class`', { ko: '파라메트릭 EQ 주파수 응답 곡선 및 인터랙티브 제어점', en: 'Parametric EQ frequency response curve with interactive handles' }]
            ]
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
std = true
dsp_ui = "packages/synapse-dsp-ui/src"
synapse-dsp-ui = "packages/synapse-dsp-ui/src"`
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'dsp_ui_mount.sn',
            code: `use std.ring;
use std.ui_theme;
use std.ui_text;
use std.ui_scene;
use std.ui_dom;
use dsp_ui;

// ui_dom_mount_str 는 커스텀 태그 vtable 콜백을 실행하므로 effects { ffi, mem } 필요
pub fn setup_console(dom: i64, meter_ring: i64) -> i64 effects { ffi, mem } {
  // 5종 커스텀 태그 일괄 등록: <dsp-knob>, <dsp-fader>, <dsp-meter>, <dsp-scope>, <dsp-eq>
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "master_meter", meter_ring);
  ui_dom_set_state_milli(dom, "drive", 650);

  let markup = "<div class=\\"flex flex-row gap-4 p-4\\"><dsp-knob label=\\"DRIVE\\" bind:value=\\"drive\\" min=\\"0\\" max=\\"100\\" /><dsp-meter label=\\"OUT\\" source=\\"master_meter\\" /></div>";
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
              ko: '`dsp_ui_register_all`은 컴파일러 내장 함수가 아니라 `packages/synapse-dsp-ui/src/lib.sn`에 정의된 외부 패키지 함수입니다. 단일 파일 코어만 실행하는 웹 WASM Playground에서는 외부 패키지·`std/ui_*` 파일을 로드하지 않으므로, 로컬 `snc` CLI 또는 GitHub Codespaces에서 실행하세요. 지원하는 CSS·Tailwind 유틸리티 60+ 목록, `std.ui_input` 이벤트 루프, 커스텀 태그 직접 제작법은 **Zero-WebView UI 실전 가이드** 문서를 참고하세요.',
              en: '`dsp_ui_register_all` is defined in `packages/synapse-dsp-ui/src/lib.sn`, not as a compiler builtin. Because the browser WASM playground does not bundle external packages or `std/ui_*`, run DSP UI projects via local `snc` CLI or GitHub Codespaces. For the full CSS/Tailwind utility list, input event loop, and custom tag authoring, see the **Zero-WebView UI Deep Dive** guide.'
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
      ko: 'FFI 상호운용 · extern "C" · DLL/SO · 자동 바인딩 생성기',
      en: 'FFI Interop, extern "C", DLL/SO & Auto-Bindgen Generators'
    },
    summary: {
      ko: '실제 컴파일러 문법에 맞춘 정적 IAT/PLT `extern "C" from "..."` 선언, 가변인자(`...`), 동적 `dll_open`/`dll_call0..12`, C 구조체 레지스터 패킹(`pack_u8_4`/`pack_u32_2`), 그리고 4종 자동 바인딩 생성기를 상세히 안내합니다.',
      en: 'Compiler-exact reference for static IAT/PLT `extern "C" from "..."` imports, C variadics (`...`), dynamic `dll_open`/`dll_call0..12`, C by-value struct packing (`pack_u8_4`/`pack_u32_2`), and 4 auto-bindgen generators.'
    },
    keywords: [
      'ffi',
      'extern',
      'dll_open',
      'dll_sym',
      'dll_call',
      'pack_u8_4',
      'pack_u32_2',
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
        title: { ko: '정적 `extern "C" from "..."` & 동적 `dll_call*` 실제 문법', en: 'Static `extern "C" from "..."` & Dynamic `dll_call*` Syntax' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse는 정적 IAT/PLT 임포트(`extern "C" from "dll_or_so" { fn alias(...) -> T as "RealSymbol"; }`)와 런타임 동적 로딩(`dll_open`, `dll_sym`, `dll_call0..12`, `dll_call_f64_1..4`)을 모두 지원하며, 호출 시 `effects { ffi }`가 필수입니다. C의 4B/8B 값 전달 구조체(예: RGBA Color, Vec2f)는 `pack_u8_4(r, g, b, a)` 및 `pack_u32_2(lo, hi)` 내장 함수로 레지스터에 직접 패킹해 전달합니다.',
              en: 'Synapse supports both static IAT/PLT imports (`extern "C" from "lib" { fn alias(...) -> T as "RealSymbol"; }`) and dynamic loading (`dll_open`, `dll_sym`, `dll_call0..12`, `dll_call_f64_1..4`), all gated by `effects { ffi }`. Pack small by-value C structs (RGBA, Vec2f) directly into registers via `pack_u8_4` and `pack_u32_2`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'ffi_audio_bridge.sn',
            code: `#[cfg(target_os = "windows")]
extern "C" from "kernel32.dll" {
  fn get_tick_ms() -> i64 as "GetTickCount64";
}

// --target native-dll (.dll) 또는 --target elf64-so (.so) 로 내보낼 C ABI 함수
pub fn sn_gain_q16(sample: i64, gain_q16: i64) -> i64 effects { pure } {
  return sar(sample * gain_q16, 16);
}

pub fn call_host_and_pack() -> i64 effects { io, ffi } {
  let rgba = pack_u8_4(255, 90, 0, 255); // 4B C struct by-value 레지스터 패킹
  let t = get_tick_ms();
  print_i64(t);
  return unpack_lo32(rgba);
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
              ['snc bindgen <mod.sn> --tauri', 'Tauri v2 / JS / WIT', { ko: 'Tauri v2 커맨드 브리지, C `.h` 헤더, `--target wasm --emit-wit` JS/WIT 글루', en: 'Tauri v2 command bridge, C `.h` header, and `--target wasm --emit-wit` JS/WIT glue' }]
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'FFI & Shared Library Build CLI',
            code: `# Windows DLL / Linux .so 공유 라이브러리 직접 생성
snc build src\\dsp_lib.sn --release --dll -o dist\\dsp_lib.dll
snc build src\\dsp_lib.sn --release --target elf64-so -o dist\\libdsp.so

# C/Rust 헤더에서 Synapse 바인딩 자동 생성
snc cimport third_party\\sqlite3.h -o src\\bindings\\sqlite3.sn
snc rsimport crates\\dsp_core\\src\\lib.rs -o src\\bindings\\dsp_core.sn

# WebAssembly 1.0 + WIT/JS 글루 동시 출력
snc build src\\kernel.sn --target wasm --emit-wit -o dist\\kernel.wasm`
          },
          {
            kind: 'table',
            caption: { ko: '플랫폼별 FFI 호출 규약 & 안전 수칙 (`effects { ffi }`)', en: 'Platform FFI Calling Conventions & Safety Rules' },
            columns: [
              { label: { ko: '플랫폼 ABI', en: 'Platform ABI' } },
              { label: { ko: '인자 레지스터 & 스택 규약', en: 'Registers & Stack Rules' } },
              { label: { ko: '주의사항', en: 'Safety Notes' } }
            ],
            rows: [
              ['Windows x64 (PE32+ / DLL)', '`RCX, RDX, R8, R9` + `XMM0..3` + 32B Shadow Space + 16B 정렬', { ko: '`extern "C"` 파라미터 최대 12개(`E67`). `std.ffi`의 `ffi_call*_or`로 NULL 함수 포인터 방어 권장', en: 'Up to 12 extern args (`E67`); use `ffi_call*_or` from `std.ffi` for NULL-safe dynamic calls' }],
              ['Linux x86-64 (System V AMD64)', '`RDI, RSI, RDX, RCX, R8, R9` + `XMM0..7` + 16B 정렬', { ko: '`.so` 공유 라이브러리 동적 링크 시 `--target elf64-dyn` 또는 `--target elf64-so` 사용', en: 'Use `--target elf64-dyn` or `--target elf64-so` when linking dynamic `.so` libraries' }],
              ['Linux / macOS ARM64', '`X0..X7` + `V0..V7` + 추가 스택 슬롯', { ko: '가변인자(`...`) 및 C 구조체는 `pack_u8_4`/`pack_u32_2` 또는 포인터 전달로 일관 유지', en: 'Keep variadics and by-value structs consistent via `pack_u8_4`/`pack_u32_2` or pointers' }]
            ]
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
      ko: '패키지 관리 · sn.lock · 0-Dep Ed25519 공급망 서명',
      en: 'Package Management, sn.lock & 0-Dep Ed25519 Signing'
    },
    summary: {
      ko: '`snc pkg` 전체 서브커맨드, `synapse.toml` 로컬/원격 의존성 해석, 결정론 락파일, 그리고 외부 암호화 라이브러리 0%의 순수 `.sn` RFC 8032 Ed25519 서명·검증 워크플로를 안내합니다.',
      en: 'Complete guide to `snc pkg` commands, `synapse.toml` dependency resolution, deterministic lockfiles, and pure `.sn` RFC 8032 Ed25519 signing/verification with zero crypto library dependencies.'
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
        id: 'pkg-commands-table',
        title: { ko: '`snc pkg` 전체 서브커맨드 표 & 로컬 의존성 구성', en: 'Complete `snc pkg` Subcommands & Local Dependency Setup' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '명령어', en: 'Command' } },
              { label: { ko: '역할', en: 'Description' } }
            ],
            rows: [
              ['`snc pkg search <query>`', { ko: '중앙 레지스트리에서 패키지 검색', en: 'Search packages in the registry' }],
              ['`snc pkg install <name>`', { ko: '패키지 다운로드 + SHA-256 & Ed25519 서명 검증 후 설치', en: 'Download and install with SHA-256 + Ed25519 verification' }],
              ['`snc pkg lock`', { ko: '현재 프로젝트 의존성 해시를 `sn.lock`에 고정', en: 'Pin resolved dependency hashes into `sn.lock`' }],
              ['`snc pkg publish`', { ko: '패키지 아카이브 생성·서명 후 레지스트리 배포', en: 'Archive, sign, and publish package to registry' }],
              ['`snc pkg keygen -o <path>`', { ko: '0-Dep RFC 8032 Ed25519 키쌍(`.ed25519`, `.pub`) 생성', en: 'Generate a 0-Dep RFC 8032 Ed25519 keypair' }],
              ['`snc pkg sign-pk <file> --key <sk>` / `verify-pk <file> --pub <pk>`', { ko: '아카이브/바이너리 오프라인 서명 및 공개키 무결성 검증', en: 'Sign and offline-verify package artifacts with Ed25519' }]
            ]
          },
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
  },
  {
    slug: 'snn-mx-algebra-stream',
    category: 'domains',
    badge: { ko: 'SNN MX · 통일 대수 · 스트림 이상 탐지', en: 'SNN MX, Algebra & Stream Anomaly' },
    title: {
      ko: 'Zero-MAC OCP MX SNN · 통일 대수 스펙트럼 · 실시간 STDP 스트림 이상 탐지',
      en: 'Zero-MAC OCP MX SNN, Unified Algebra Spectrum & Real-Time STDP Stream Anomaly'
    },
    summary: {
      ko: '순수 0-Dep 표준 라이브러리로 제공되는 OCP MX 16-뉴런 1-Word 양자화·Top-1 Spiking MoE(`std.snn_mx`), 0-나눗셈 안전 사영 유리수·트로피컬 반환·p-진 초거리(`std.algebra`), 16 ns/샘플 자율 드리프트 이상 탐지 및 인과 규칙 영속화(`std.snn_stream`)를 안내합니다.',
      en: 'Guide to Synapse Lang’s pure zero-dependency engines: OCP MX 16-neuron 1-word quantization & Top-1 Spiking MoE (`std.snn_mx`), zero-safe projective rationals, tropical semiring & p-adic ultrametrics (`std.algebra`), and 16 ns/sample drift-adaptive anomaly detection with FNV-64 causal persistence (`std.snn_stream`).'
    },
    keywords: [
      'snn_mx',
      'ocp mx',
      'codebook',
      '8-state',
      'zero-mac',
      'alif',
      'kv-cache',
      'moe',
      'algebra',
      'projective',
      'tropical',
      'padic',
      'ultrametric',
      'snn_stream',
      'stdp',
      'anomaly',
      'causal',
      '대수',
      '이상 탐지'
    ],
    sections: [
      {
        id: 'ocp-mx-spiking-moe',
        title: { ko: 'OCP MX 1-Word 블록 양자화 · `O(1)` Zero-KV ALIF · Top-1 Spiking MoE (`std.snn_mx`)', en: 'OCP MX 1-Word Block Quantization, `O(1)` Zero-KV ALIF & Top-1 Spiking MoE (`std.snn_mx`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.snn_mx`는 16개 뉴런의 8-State 광역 위상 가중치(`[-7, -5, -3, -1, +1, +3, +5, +7]`)와 블록 공유 지수(`shift_exp`), 누설 시프트(`decay_shift`) 전체를 **단 1개의 64비트 워드(8B)**에 패킹합니다. 곱셈기 없이 비트 시프트와 조건부 가산(Zero-MAC)만으로 동작하며, `mx_alif_step_block`은 시퀀스 길이가 10,000 스텝 이상 늘어나도 메모리 점유가 고정 `320 B`(`0 B` KV-Cache)를 유지합니다. `mx_moe_step`은 게이트 스코어 상위 1개 전문가만 실행해 나머지 전문가 연산을 완전히 건너뜁니다.',
              en: '`std.snn_mx` packs 16 eight-state weights (`[-7..-1,+1..+7]`), a shared block exponent (`shift_exp`), and `decay_shift` into a **single 64-bit word (8 bytes)**. Running entirely via shifts and conditional adds (Zero-MAC), `mx_alif_step_block` keeps a constant `320 B` footprint (0 B KV-Cache) regardless of sequence length, while `mx_moe_step` executes only the winning Top-1 expert.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'snn_mx_demo.sn',
            code: `use std.snn_mx;

pub fn run_mx_alif() -> i64 effects { mem } {
  let w16 = mem_alloc(128);
  let mut k = 0;
  while k < 16 { mem_set_i64(w16, k, mx_state8_to_weight(k % 8)); k = k + 1; }
  let blk = mx_block_pack(w16, 1, 2); // 16가중치 + shift_exp=1 + decay=2 -> 8바이트 1워드!
  mem_free(w16);

  let layer = mx_alif_new(16, 2, 4, 3);
  let out_mask = mx_alif_step_block(layer, blk, 65535);
  let fixed_mem = mx_alif_mem_bytes(layer); // 320B 불변 (O(1) Zero-KV)
  mx_alif_free(layer);
  return out_mask + fixed_mem;
}`
          }
        ]
      },
      {
        id: 'unified-algebra-spectrum',
        title: { ko: '통일 대수 스펙트럼 8종 (`std.algebra`): 사영 · `CxQ16` · `Z_n` · 트로피컬 · `p`-진 · `DualQ16` · `IvQ16` · `GF(2^8)`', en: 'Complete 8-System Algebra Spectrum (`std.algebra`): Projective, `CxQ16`, `Z_n`, Tropical, `p`-Adic, `DualQ16`, `IvQ16` & `GF(2^8)`' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '대수 구조', en: 'Algebraic Structure' } },
              { label: { ko: '핵심 API (`use std.algebra;`)', en: 'Core API (`use std.algebra;`)' } },
              { label: { ko: '특성', en: 'Guarantees' } }
            ],
            rows: [
              ['사영 동차 유리수 `ProjRat`', '`proj_new(n, d)`, `proj_add/sub/mul/div/inv`, `proj_is_inf`, `proj_is_indet`', { ko: '0-alloc 64비트 `[N:D]` 패킹 · 0-나눗셈 시 트랩 없이 사영 무한대 `[1:0]` 반환(`proj_inv([1:0]) == [0:1]`)', en: '0-alloc 64-bit `[N:D]` value; division by zero yields projective infinity `[1:0]` with zero traps' }],
              ['복소 고정소수점 `CxQ16`', '`cx_new`, `cx_add/sub/mul/conj`, `cx_rot90`, `cx_rot45`, `cx_norm2_q16`', { ko: 'Q16.16 64비트 1워드 패킹 · 반올림 오차 없는 무손실 90° 회전', en: 'Q16.16 single-word complex arithmetic with exact 90° rotation' }],
              ['모듈러 환 `Z_n`', '`mod_norm`, `mod_add/sub/mul`, `mod_pow`, `mod_inv`', { ko: '음수 안전 정규화, 고속 이진 거듭제곱, 확장 유클리드 역원', en: 'Signed-safe modular ops, binary exponentiation & extended Euclidean inverse' }],
              ['트로피컬 Min-Plus 반환', '`trop_inf`, `trop_add`(min), `trop_mul`(+), `trop_mat_mul`, `trop_shortest_paths`', { ko: '오버플로우 안전 무한대 기반 최단 경로 행렬곱 및 모든 쌍 최단 경로', en: 'Overflow-safe `(min, +)` semiring matrix multiplication and all-pairs shortest paths' }],
              ['`p`-진 초거리 공간', '`alg_tzcnt`, `padic_val_2`, `padic_dist_2_exp`, `padic_val_p`, `padic_ultrametric_holds`', { ko: '`v_2(x ^ y)` 계층 초거리 및 강삼각부등식 검증', en: '2-adic `tzcnt(x ^ y)` & general prime `p`-adic valuation with ultrametric check' }],
              ['이원수 자동미분 `DualQ16`', '`dual_new`, `dual_var`, `dual_add/sub/mul/div`, `dual_val`, `dual_der`', { ko: '전진 모드(Forward-Mode) 자동미분 `a + bε` (64비트 1워드 Q16.16 패킹, `ε² = 0`)', en: 'Forward-mode automatic differentiation `a + bε` packed in one 64-bit Q16.16 word' }],
              ['구간 연산 `IvQ16`', '`iv_new`, `iv_add/sub/mul`, `iv_lo`, `iv_hi`, `iv_contains`, `iv_width`', { ko: '보수적 하한·상한 `[lo, hi]` 전파로 부동소수점 오차 경계 정적·동적 보증', en: 'Conservative `[lo, hi]` interval propagation for verified numeric error bounds' }],
              ['유한체 `GF(2^8)`', '`gf256_add`, `gf256_mul`, `gf256_pow`, `gf256_inv`, `gf256_div`', { ko: 'AES / Reed-Solomon 표준 기약다항식(`0x11B`) 기반 상수시간 갈루아 체 연산', en: 'Constant-time Galois field arithmetic over the AES/Reed-Solomon polynomial (`0x11B`)' }]
            ]
          }
        ]
      },
      {
        id: 'realtime-stdp-stream',
        title: { ko: '실시간 STDP 드리프트 이상 탐지 & 인과 규칙 영속화 (`std.snn_stream`)', en: 'Real-Time STDP Drift Anomaly Detection & Causal Persistence (`std.snn_stream`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.snn_stream`은 시간축 스파이크 인코더(`stream_encode_rate`, `stream_encode_latency`)와 스텝당 동적 할당 0회인 Zero-MAC ALIF + 로컬 STDP 이상 탐지기(`snn_stream_step`)를 제공합니다. AOT `--release` 실측 **100만 샘플당 16 ms(`16 ns`/샘플)** 속도로 동작하며, 완만한 기준선 드리프트에는 스스로 추적 적응하면서 급격한 이상 스파이크만 즉각 발화합니다. 학습된 기준선·STDP 가중치·막전위는 `causal_store_save`/`causal_store_load`(120B FNV-64 바이너리) 또는 사람이 읽고 Git으로 버전 관리할 수 있는 `causal_store_export_text`/`causal_store_save_text`로 저장·복원할 수 있습니다.',
              en: '`std.snn_stream` combines temporal spike encoders (`stream_encode_rate`, `stream_encode_latency`) with a zero-allocation-per-step ALIF + local STDP anomaly detector (`snn_stream_step`, benchmarked at **16 ms per 1M samples / 16 ns per sample** under AOT `--release`). It tracks slow baseline drift autonomously while firing immediately on sharp spikes, and persists state via binary FNV-64 (`causal_store_save`/`load`) or human-readable text (`causal_store_export_text`/`causal_store_save_text`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'stream_anomaly_demo.sn',
            code: `use std.snn_stream;

pub fn monitor_sensor() -> i64 effects { fs_read, fs_write, mem } {
  let det = snn_stream_new(100, 2, 16, 4);
  let mut i = 0;
  while i < 32 { snn_stream_step(det, 100 + (i % 3) - 1); i = i + 1; }

  let alert = snn_stream_step(det, 185); // 급격한 이상 스파이크 -> 1 발화!
  causal_store_save(det, "sensor_rule.sncr");
  snn_stream_free(det);

  let restored = causal_store_load("sensor_rule.sncr");
  let base = snn_stream_baseline(restored);
  snn_stream_free(restored);
  fs_remove("sensor_rule.sncr");
  return alert * 1000 + base;
}`
          }
        ]
      }
    ]
  }
];
