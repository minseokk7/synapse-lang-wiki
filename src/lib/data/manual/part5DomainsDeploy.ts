import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART5_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 14,
    slug: '14-zero-webview-ui-dsp',
    partId: 'part5',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    runtimeScope: 'local',
    title: {
      ko: '14장. Zero-WebView HTML/CSS UI, 입력 이벤트와 `synapse-dsp-ui` 커스텀 태그',
      en: 'Ch 14. Zero-WebView HTML/CSS UI, Input Events & `synapse-dsp-ui` Tags'
    },
    summary: {
      ko: 'Chromium/WebView2 없이 12개 `std/ui_*` 모듈로 Flex/Grid HTML·Tailwind 60+ 유틸리티를 OpenGL/AVX2 SW로 직접 그리고, `std.ui_input` 이벤트·한글 IME 처리, `dsp_ui` 등록 및 나만의 커스텀 태그 제작을 익힙니다.',
      en: 'Build native OpenGL/AVX2-SW UIs with zero WebView using the 12 `std/ui_*` modules, 60+ built-in Tailwind utilities, `std.ui_input` events/IME, `dsp_ui`, and `ui_dom_register_tag()`.'
    },
    objectives: [
      { ko: '창 → 테마/폰트/씬 → DOM 마운트(`effects { ffi, mem }`) → 레이아웃 → 페인트 → 해제 라이프사이클 이해하기', en: 'Master the 6-step native UI lifecycle and why `ui_dom_mount_str` needs `effects { ffi, mem }`' },
      { ko: '`synapse.toml`에 `dsp_ui = "packages/synapse-dsp-ui/src"`를 등록하고 `<dsp-knob>`/`<dsp-meter>` 바인딩하기', en: 'Configure `dsp_ui = "packages/synapse-dsp-ui/src"` and bind lock-free `std.ring` meters' },
      { ko: '`ui_dom_register_tag()` 4대 콜백 ABI(`measure`/`paint`/`event`/`drop`)로 커스텀 태그 만들기', en: 'Author domain custom tags with the 4-callback `ui_dom_register_tag()` ABI' }
    ],
    keywords: ['zero-webview', 'ui_dom', 'ui_css', 'tailwind', 'ui_input', 'dsp_ui', 'dsp-knob', 'ui_dom_register_tag', 'ffi'],
    sections: [
      {
        id: 'ui-lifecycle-and-effects',
        title: { ko: '웹뷰 0% 네이티브 UI 파이프라인 & `effects { ffi, mem }` 필수 이유', en: 'Zero-WebView Pipeline & Why `effects { ffi, mem }` Is Required' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse UI는 HTML/CSS와 Tailwind 유틸리티(`flex`, `grid-cols-*`, `gap-*`, `p-*`, `bg-zinc-900`, `hover:*`, `tabular-nums` 등 60+ 패턴)를 `std.ui_css`가 직접 네이티브 스타일로 파싱하고 `std.ui_layout` → `std.ui_scene` → OpenGL 3.3 / AVX2 SW 래스터라이저로 그립니다. **`ui_dom_mount_str`과 `ui_dom_free`는 커스텀 태그 vtable 함수 포인터를 간접 호출하므로 반드시 `effects { ffi, mem }`을 선언**해야 `E47`이 발생하지 않습니다.',
              en: 'Synapse UI parses HTML/CSS and 60+ Tailwind utilities natively via `std.ui_css` → `std.ui_layout` → `std.ui_scene` → OpenGL 3.3 / AVX2 SW. Because `ui_dom_mount_str` and `ui_dom_free` invoke custom tag vtable callbacks, callers and `main()` must declare `effects { ffi, mem }` to satisfy `E47`.'
            }
          },
          {
            kind: 'code',
            lang: 'toml',
            filename: 'synapse.toml (외부 DSP UI 패키지 등록)',
            code: `[dependencies]
std = true
dsp_ui = "packages/synapse-dsp-ui/src"
synapse-dsp-ui = "packages/synapse-dsp-ui/src"`
          }
        ]
      },
      {
        id: 'input-events-and-custom-tags',
        title: { ko: '`std.ui_input` 이벤트 큐 & `ui_dom_register_tag()` 커스텀 태그 확장', en: '`std.ui_input` Event Ring & `ui_dom_register_tag()` Extension' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '모든 마우스·휠·키보드·한글 IME(`ui_ev_text_input`) 이벤트는 할당 0회의 256슬롯 원형 큐(`std.ui_input`, 이벤트당 48B `[kind, a, b, c, d, mods]`)로 전달됩니다. `packages/synapse-dsp-ui`처럼 도메인 전용 위젯을 코어 수정 없이 붙일 때는 `ui_dom_register_tag(dom, "tag", fn_addr(measure), fn_addr(paint), fn_addr(event), fn_addr(drop))` 규약을 구현합니다.',
              en: 'Mouse, wheel, keyboard, and UTF-32 IME events flow through a zero-alloc 256-slot ring (`std.ui_input`). Register custom widgets via `ui_dom_register_tag()` without touching core `std/ui_*`.'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch14-dsp-ui-mount',
      title: { ko: '실습 14 (로컬 `snc` / Codespaces): `dsp_ui` 5종 태그 마운트 & 레이아웃 검증', en: 'Lab 14 (Local `snc` / Codespaces): Mount `dsp_ui` Tags & Verify Layout' },
      runtimeScope: 'local',
      localCommand: 'snc run ch14_lab.sn --release',
      prompt: {
        ko: '저장소 루트(`synapse.toml`에 `dsp_ui = "packages/synapse-dsp-ui/src"` 등록 상태)에서 `effects { io, ffi, mem }`으로 `<dsp-knob>`과 `<dsp-meter>`를 마운트·레이아웃·페인트하고 정상 종료(`1`)를 확인해 보세요.',
        en: 'From the repo root with `dsp_ui = "packages/synapse-dsp-ui/src"`, mount and lay out `<dsp-knob>` and `<dsp-meter>` with `effects { io, ffi, mem }`.'
      },
      filename: 'ch14_lab.sn',
      starterCode: `use std.ring;
use std.ui_theme;
use std.ui_text;
use std.ui_scene;
use std.ui_dom;
use dsp_ui;

pub fn mount_rack(dom: i64, meter_ring: i64) -> i64 effects { ffi, mem } {
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "meter_ring", meter_ring);
  let html = "<div class=\\"flex flex-row gap-4 p-4 w-full h-full\\"><dsp-knob id=\\"gain\\" label=\\"GAIN\\" bind:value=\\"gain_db\\" min=\\"-24\\" max=\\"12\\" unit=\\"dB\\" /><dsp-meter label=\\"OUT\\" source=\\"meter_ring\\" /></div>";
  return ui_dom_mount_str(dom, html, ui_cstr_len(html), 0, 0);
}

pub fn main() -> i32 effects { io, ffi, mem } {
  let th = ui_theme_dark();
  let fa = ui_font_atlas_new(1);
  let sc = ui_scene_new(1024);
  let dom = ui_dom_new(th, fa);
  let mr = ring_new(32);

  mount_rack(dom, mr);
  ui_dom_layout(dom, 640, 240);
  ui_dom_paint(dom, sc);

  let own rect = mem_alloc(32);
  print_i64(ui_dom_get_rect_by_id(dom, "gain", rect)); // 1

  ring_free(mr);
  ui_dom_free(dom);
  ui_scene_free(sc);
  ui_font_atlas_free(fa);
  ui_theme_free(th);
  return 0;
}`,
      solutionCode: `use std.ring;
use std.ui_theme;
use std.ui_text;
use std.ui_scene;
use std.ui_dom;
use dsp_ui;

pub fn mount_rack(dom: i64, meter_ring: i64) -> i64 effects { ffi, mem } {
  dsp_ui_register_all(dom);
  dsp_ui_bind_ring(dom, "meter_ring", meter_ring);
  let html = "<div class=\\"flex flex-row gap-4 p-4 w-full h-full\\"><dsp-knob id=\\"gain\\" label=\\"GAIN\\" bind:value=\\"gain_db\\" min=\\"-24\\" max=\\"12\\" unit=\\"dB\\" /><dsp-meter label=\\"OUT\\" source=\\"meter_ring\\" /></div>";
  return ui_dom_mount_str(dom, html, ui_cstr_len(html), 0, 0);
}

pub fn main() -> i32 effects { io, ffi, mem } {
  let th = ui_theme_dark();
  let fa = ui_font_atlas_new(1);
  let sc = ui_scene_new(1024);
  let dom = ui_dom_new(th, fa);
  let mr = ring_new(32);

  mount_rack(dom, mr);
  ui_dom_layout(dom, 640, 240);
  ui_dom_paint(dom, sc);

  let own rect = mem_alloc(32);
  print_i64(ui_dom_get_rect_by_id(dom, "gain", rect)); // 1

  ring_free(mr);
  ui_dom_free(dom);
  ui_scene_free(sc);
  ui_font_atlas_free(fa);
  ui_theme_free(th);
  return 0;
}`,
      expectedOutputContains: ['1'],
      expectedExitCode: 0,
      hint: {
        ko: '`ui_dom_mount_str` 및 `ui_dom_free` 호출 함수와 `main()`에 반드시 `ffi, mem` 이펙트가 포함되어야 합니다.',
        en: 'Both `mount_rack` and `main` must declare `ffi, mem` effects.'
      }
    },
    quiz: [
      {
        id: 'q-ch14-1',
        question: {
          ko: '`ui_dom_mount_str(dom, html, len, 0, 0)`을 `effects { mem }` 함수에서 호출했을 때 `E47 (SN-EFF-001)`이 발생하는 이유는?',
          en: 'Why does calling `ui_dom_mount_str` inside an `effects { mem }` function fail with `E47`?'
        },
        options: [
          { ko: '커스텀 태그 vtable 콜백을 간접 호출하므로 `effects { ffi, mem }`이 필요하기 때문이다.', en: 'It invokes custom tag vtable callbacks, requiring `effects { ffi, mem }`.' },
          { ko: 'HTML 문자열에 `effects { io }`가 필요하기 때문이다.', en: 'HTML strings require `effects { io }`.' },
          { ko: '항상 `effects { gc }`가 필요하기 때문이다.', en: 'It always requires `effects { gc }`.' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`std/ui_dom.sn`의 `ui_dom_mount_str`과 `ui_dom_free`는 `effects { ffi, mem }` 시그니처를 가지므로 호출자에도 `ffi`가 전파되어야 합니다.',
          en: 'Both `ui_dom_mount_str` and `ui_dom_free` declare `effects { ffi, mem }`, which must propagate to callers.'
        }
      }
    ],
    relatedDocSlugs: ['zero-webview-ui', 'ui-css-events-custom-tags']
  },
  {
    number: 15,
    slug: '15-snn-mdw-audio-dsp',
    partId: 'part5',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    runtimeScope: 'browser',
    title: {
      ko: '15장. Q16.16 뉴로모픽 SNN, 48kHz 오디오 DSP와 Markdown 가중치(`.md` → `SNJV`)',
      en: 'Ch 15. Q16.16 SNNs, 48kHz Audio DSP & Markdown Weights (`.md` → `SNJV`)'
    },
    summary: {
      ko: 'x86-64·ARM64 비트 동일 Q16.16 결정론 SNN(`std.snn`/`std.snn_deep`), 48kHz 무할당 오디오 파이프라인(`std.audio`/`std.snn_dsp`), 그리고 사람이 감사할 수 있는 `.md` 정책 문서를 0-Copy `SNJV`로 컴파일·Ed25519 피닝 검증하는 3-채널 하이브리드 추론을 익힙니다.',
      en: 'Build bit-exact Q16.16 SNNs (`std.snn`/`snn_deep`), zero-alloc 48kHz audio DSP (`std.audio`/`snn_dsp`), and `.md` → `SNJV` 3-channel inference with Fail-Closed security gates and Ed25519 pinning.'
    },
    objectives: [
      { ko: '순수 정수 Q16.16(`1.0 = 65536`) LIF 뉴런 막전위 감쇠·임계 발화 원리 이해하기', en: 'Understand pure-integer Q16.16 (`1.0 = 65536`) LIF membrane dynamics' },
      { ko: '48kHz 실시간 오디오 콜백(RAM 락 · MMCSS · 0-Alloc · Anti-Denormal FTZ) 불변량 익히기', en: 'Apply 48kHz real-time audio invariants (RAM lock, MMCSS, zero-alloc, FTZ)' },
      { ko: '`.md` Frontmatter (`noul`/`choice`/`score`), 16-Opcode 가드, 보안 게이트(`-10/-11/-12`) 및 `snc snn` 서명 흐름 익히기', en: 'Author `.md` policies, 16-opcode symbolic guards, and Ed25519 signing via `snc snn`' }
    ],
    keywords: ['snn', 'q16', 'lif', 'alif', 'e-prop', 'r-stdp', 'mdw', 'snjv', 'snn_md', 'snn_jev', 'snn_dsp', 'audio', 'ed25519'],
    sections: [
      {
        id: 'q16-snn-and-audio',
        title: { ko: 'Q16.16 비트 결정론 SNN & 48kHz 무할당 오디오 DSP', en: 'Bit-Exact Q16.16 SNNs & 48kHz Zero-Alloc Audio DSP' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '실시간 오디오와 엣지 임베디드에서 부동소수점은 CPU별 반올림 차이·NaN·Subnormal(Denormal) 스톨을 유발합니다. Synapse의 SNN 스택(`std.snn`, `std.snn_deep`, `std.snn_dsp`)은 `1.0 = 65536`의 **순수 정수 Q16.16**으로 막전위 감쇠(`sar(v * decay, 16)`)와 스파이크 적분을 수행해 x86-64 AVX2와 Raspberry Pi ARM64 NEON에서 1비트 오차 없이 일치합니다. 48kHz / 128-샘플 버퍼는 `std.audio`의 `audio_lock_ram`·`audio_enter_pro_audio`와 결합해 블록당 `< 50 µs`로 처리됩니다.',
              en: 'Floating-point denormals and cross-ISA rounding drift break deterministic audio/edge AI. Synapse computes SNN dynamics in pure integer Q16.16 (`1.0 = 65536`) using `sar(v * decay, 16)`, running bit-identically on x86-64 AVX2 and ARM64 NEON in `< 50 µs` per 128-sample block.'
            }
          }
        ]
      },
      {
        id: 'mdw-snjv-pipeline-lesson',
        title: { ko: 'Markdown 가중치(`.md` → `SNJV`) 3-채널 하이브리드 추론 & 공급망 서명', en: 'Markdown Weights (`.md` → `SNJV`) 3-Channel Hybrid Stack' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'Channel A/A+ (Int8 희소 + 비선형 수상돌기 `all`/`any`/`not_any`)', en: 'Channel A/A+ (Sparse Int8 + Dendritic Gates)' },
                text: {
                  ko: '`.md`의 `should_trigger`/`should_not_trigger`/`aliases`와 `dendritic_branches`가 컴파일 타임 R-STDP로 0-Copy `SNJV`에 패킹됩니다.',
                  en: 'Compiles `.md` trigger examples, aliases, and dendritic coincidence gates via R-STDP into 0-Copy `SNJV`.'
                }
              },
              {
                lead: { ko: 'Channel B (Int8 의미 프로토타입) & Channel C (0-eval 16-Opcode 가드)', en: 'Channel B (Int8 Prototypes) & Channel C (16-Opcode Guards)' },
                text: {
                  ko: '`simd_i8_dot` 하드웨어 내적과 `jev_state_*` 컨텍스트 가드(`hard_true`/`hard_false`/`bias:+N`)가 호출당 동적 힙 할당 0B로 결합됩니다.',
                  en: 'Combines hardware `simd_i8_dot` with zero-eval symbolic guard bytecode (`hard_true`/`hard_false`/`bias:`) with 0B per-call heap allocations.'
                }
              },
              {
                lead: { ko: 'Fail-Closed 보안 게이트 + RFC 8032 Ed25519 공개키 피닝', en: 'Fail-Closed Gate + RFC 8032 Ed25519 Pinning' },
                text: {
                  ko: '컴파일 전 숨은 유니코드(`-10`), `eval(`/인젝션(`-11`), 평문 시크릿(`-12`)을 차단하고, `snc snn sign` + `jev_load_file_pinned`로 서명 변조를 상수시간 검증합니다.',
                  en: 'Blocks Trojan Source Unicode (`-10`), injections (`-11`), and plaintext secrets (`-12`) pre-compile, then enforces Ed25519 signatures via `jev_load_file_pinned`.'
                }
              }
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch15-q16-lif',
      title: { ko: '실습 15: 순수 정수 Q16.16 LIF 스파이킹 뉴런 발화 카운터 완성하기', en: 'Lab 15: Complete a Deterministic Q16.16 LIF Spiking Neuron' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 Q16.16(`1.0 = 65536`) LIF 뉴런 시뮬레이터의 `lif_step` 함수가 `sar(v_mem * DECAY_Q16, 16) + input_q16`을 반환하도록 완성해, 10스텝 동안 정확히 `4`회 발화하는지 브라우저에서 바로 실행해 보세요.',
        en: 'Complete `lif_step` to return `sar(v_mem * DECAY_Q16, 16) + input_q16` and verify that the neuron fires `4` spikes over 10 steps.'
      },
      filename: 'ch15_lab.sn',
      starterCode: `const DECAY_Q16: i64 = 52429;  // 0.80 in Q16.16
const THRESH_Q16: i64 = 65536; // 1.00 firing threshold

fn lif_step(v_mem: i64, input_q16: i64) -> i64 effects { pure } {
  // TODO: Q16.16 감쇠 막전위 sar(v_mem * DECAY_Q16, 16) 에 input_q16 을 더하세요
  return input_q16;
}

pub fn main() -> i64 effects { io } {
  let mut v = 0;
  let mut spikes = 0;
  let mut t = 0;
  while t < 10 {
    v = lif_step(v, 32768); // 매 스텝 +0.50 전류 주입
    if v >= THRESH_Q16 {
      spikes = spikes + 1;
      v = v - THRESH_Q16;
    }
    t = t + 1;
  }
  print_i64(spikes);
  return 0;
}`,
      solutionCode: `const DECAY_Q16: i64 = 52429;  // 0.80 in Q16.16
const THRESH_Q16: i64 = 65536; // 1.00 firing threshold

fn lif_step(v_mem: i64, input_q16: i64) -> i64 effects { pure } {
  return sar(v_mem * DECAY_Q16, 16) + input_q16;
}

pub fn main() -> i64 effects { io } {
  let mut v = 0;
  let mut spikes = 0;
  let mut t = 0;
  while t < 10 {
    v = lif_step(v, 32768); // 매 스텝 +0.50 전류 주입
    if v >= THRESH_Q16 {
      spikes = spikes + 1;
      v = v - THRESH_Q16;
    }
    t = t + 1;
  }
  print_i64(spikes);
  return 0;
}`,
      expectedOutputContains: ['4'],
      expectedExitCode: 0,
      hint: {
        ko: '`return sar(v_mem * DECAY_Q16, 16) + input_q16;`로 바꾸면 0.8배 감쇠 후 +0.50이 누적되어 10스텝 동안 4번 발화합니다.',
        en: 'Return `sar(v_mem * DECAY_Q16, 16) + input_q16;` to decay membrane potential by 0.80 and add `+0.50` each step.'
      }
    },
    quiz: [
      {
        id: 'q-ch15-1',
        question: {
          ko: '`snn_md_security_gate`가 `.md` 정책 파일에서 평문 GitHub/AWS/API 시크릿(`ghp_`, `AKIA`, `sk-proj`)을 탐지했을 때 반환하는 오류 코드는?',
          en: 'What code does `snn_md_security_gate` return when it detects plaintext secrets (`ghp_`, `AKIA`, `sk-proj`)?'
        },
        options: [
          { ko: '`md_sec_err_unicode() (-10)`', en: '`md_sec_err_unicode() (-10)`' },
          { ko: '`md_sec_err_injection() (-11)`', en: '`md_sec_err_injection() (-11)`' },
          { ko: '`md_sec_err_secret() (-12)`', en: '`md_sec_err_secret() (-12)`' }
        ],
        correctIndex: 2,
        explanation: {
          ko: '`-10`은 숨은 유니코드/BiDi, `-11`은 `eval(`/인젝션, `-12`는 평문 시크릿 유출 차단 코드입니다.',
          en: '`-10` blocks Trojan Source Unicode, `-11` blocks code/prompt injection, and `-12` blocks plaintext secret leaks.'
        }
      }
    ],
    relatedDocSlugs: ['snn-dsp', 'mdw-policy-spec', 'math-audio-f128']
  },
  {
    number: 16,
    slug: '16-compiler-debug-deploy',
    partId: 'part5',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    runtimeScope: 'local',
    title: {
      ko: '16장. 컴파일러 내부, LSP/DAP 디버깅, Ed25519 공급망과 8종 타깃 배포',
      en: 'Ch 16. Compiler Internals, LSP/DAP Debugging, Ed25519 Supply Chain & 8-Target Deploy'
    },
    summary: {
      ko: '3-Stage 자가 호스팅 고정점과 SSA-O3/`--trace`/`--hardened` 파이프라인, VS Code LSP 3.0 · DAP 실시간 디버깅 · `snc trace` 크래시 심볼화, `snc pkg` Ed25519 서명, 그리고 8종 타깃·Docker `FROM scratch`·ARM64 배포 체크리스트로 전체 매뉴얼을 마무리합니다.',
      en: 'Complete your mastery with SSA-O3/3-stage fixed-point internals, LSP 3.0 & DAP debugging, `snc trace`, `snc pkg` Ed25519 signing, and 8-target / Docker `FROM scratch` / ARM64 shipping.'
    },
    objectives: [
      { ko: '`-O0` / `-O1` / `--release` (`-O3` + `--lto` + `--incremental` + `--trace` + `--hardened --fuel`) 조합 익히기', en: 'Choose the right optimization, tracing, and hardening build flags' },
      { ko: '`snc lsp`, `snc dap` 브레이크포인트, `--debug` + `snc trace` RVA 역매핑 워크플로 익히기', en: 'Debug interactively with `snc dap` and symbolize native crashes via `snc trace`' },
      { ko: '`snc pkg lock`/`sign-pk`/`verify-pk`와 8종 크로스 컴파일 · `FROM scratch` 컨테이너 배포하기', en: 'Lock/sign dependencies with Ed25519 and ship across all 8 targets' }
    ],
    keywords: ['compiler', 'bootstrap', 'ssa', 'lto', 'trace', 'hardened', 'fuel', 'lsp', 'dap', 'pkg', 'ed25519', 'docker', 'elf64', 'arm64', 'wasm'],
    sections: [
      {
        id: 'compiler-and-debug-workflow',
        title: { ko: 'SSA-O3 · Perfetto 트레이싱 · LSP/DAP · RVA 크래시 심볼화', en: 'SSA-O3, Perfetto Tracing, LSP/DAP & RVA Crash Symbolization' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc`는 단일 바이너리에 프런트엔드 → 정적 검증(SMT/이펙트/OWN-ISLAND/Micro-TCB) → SSA-O3(GVN/LICM/SROA/RegAlloc/LTO) → 8종 백엔드 + LSP 3.0 + DAP 디버거를 모두 통합합니다. 개발 중에는 `snc dap`으로 VM 라인 브레이크포인트와 변수를 실시간 추적하고, 네이티브 릴리즈 장애 시에는 `--debug`로 생성된 `.snc.dbg`와 `snc trace <dbg> <rva>`로 정확한 `.sn` 파일·줄 번호를 즉시 복원합니다.',
              en: '`snc` bundles verification, SSA-O3, 8 emitters, LSP 3.0, and live DAP debugging in one binary. Use `snc dap` for breakpoints and `snc build --debug` + `snc trace` to resolve native crash RVAs.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: '프로덕션 출하 전 5단계 게이트',
            code: `# 1) 독립 Micro-TCB 정적 감사 + 판정서 JSON
snc verify src\\main.sn --strict --forbid-unsafe --emit-verdict out\\verdict.json

# 2) 유닛 테스트 + VM 누수 0B 감사
snc test tests\\app_test.sn --vm --leak-fail

# 3) 의존성 잠금 & 0-Dep RFC 8032 Ed25519 서명 검증
snc pkg lock
snc pkg verify-pk dist\\release.tar --pub keys\\release.ed25519.pub

# 4) 멀티 타깃 릴리즈 크로스 빌드 (외부 링커/sysroot 0%)
snc build src\\main.sn --release --lto --debug -o dist\\app-win-x64.exe
snc build src\\main.sn --release --lto --target elf64 -o dist\\app-linux-x64
snc build src\\main.sn --release --target arm64-linux -o dist\\app-arm64
snc build src\\main.sn --release --target wasm --emit-wit -o dist\\app.wasm

# 5) Perfetto 컴파일 병목 트레이스 & 루프 연료 하드닝 빌드
snc build src\\main.sn --release --trace out\\trace.json --hardened --fuel 10000000 -o dist\\app-hardened.exe`
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch16-release-gate',
      title: { ko: '실습 16 (로컬 `snc`): 릴리즈 검증 + 크로스 빌드 완주 체크', en: 'Lab 16 (Local `snc`): Full Verify + Release + Cross-Build Check' },
      runtimeScope: 'local',
      localCommand: 'snc verify ch16_lab.sn --strict --forbid-unsafe && snc run ch16_lab.sn --release',
      prompt: {
        ko: '아래 최종 점검 프로그램을 `snc verify --strict --forbid-unsafe`로 통과시킨 뒤 `--release` 네이티브 빌드와 `--target elf64` Linux 정적 바이너리 크로스 빌드까지 실행해 보세요.',
        en: 'Pass `snc verify --strict --forbid-unsafe`, run with `--release`, and cross-build `--target elf64`.'
      },
      filename: 'ch16_lab.sn',
      starterCode: `fn verified_checksum(n: i64) -> i64
  requires { n >= 1 && n <= 1000 }
  ensures { result >= 1 }
  effects { pure }
{
  let mut i = 1;
  let mut acc = 1;
  while i <= n invariant { i >= 1 && acc >= 1 } {
    acc = acc + i;
    i = i + 1;
  }
  return acc;
}

pub fn main() -> i32 effects { io } {
  print_i64(verified_checksum(10)); // 56
  return 0;
}`,
      solutionCode: `fn verified_checksum(n: i64) -> i64
  requires { n >= 1 && n <= 1000 }
  ensures { result >= 1 }
  effects { pure }
{
  let mut i = 1;
  let mut acc = 1;
  while i <= n invariant { i >= 1 && acc >= 1 } {
    acc = acc + i;
    i = i + 1;
  }
  return acc;
}

pub fn main() -> i32 effects { io } {
  print_i64(verified_checksum(10)); // 56
  return 0;
}`,
      expectedOutputContains: ['56'],
      expectedExitCode: 0,
      hint: {
        ko: '`--target elf64` 결과물은 외부 `libc.so.6` 의존성이 0%이므로 그대로 `Dockerfile`의 `FROM scratch`에 복사해 배포할 수 있습니다.',
        en: '`--target elf64` emits a zero-libc static PIE executable ready for `FROM scratch`.'
      }
    },
    quiz: [
      {
        id: 'q-ch16-1',
        question: {
          ko: '`--target elf64`로 빌드한 Linux 실행 파일을 `FROM scratch` Docker 이미지에 바로 넣을 수 있는 이유는?',
          en: 'Why can `--target elf64` outputs run directly inside a `FROM scratch` Docker image?'
        },
        options: [
          { ko: '외부 `libc`나 동적 링커 의존성이 0%인 순수 정적 PIE ELF64 바이너리이기 때문이다.', en: 'It emits a pure static PIE ELF64 binary with zero `libc` or dynamic loader dependencies.' },
          { ko: 'Docker가 자동으로 JVM을 설치하기 때문이다.', en: 'Docker automatically installs a JVM.' },
          { ko: '내부에 Ubuntu 루트 파일시스템을 포함하기 때문이다.', en: 'It embeds an Ubuntu root filesystem.' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`--target elf64`는 리눅스 커널 syscall을 직접 호출하는 순수 정적 PIE ELF64 바이너리를 생성해 셸과 libc가 전혀 없는 `FROM scratch`에서 실행됩니다.',
          en: '`--target elf64` invokes Linux syscalls directly with zero shared libraries, running cleanly in `FROM scratch`.'
        }
      }
    ],
    relatedDocSlugs: ['compiler-architecture', 'cross-compile-deploy', 'ide-debugging', 'packages-supply-chain']
  }
];
