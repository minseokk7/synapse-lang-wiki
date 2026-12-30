import type { WikiArticle } from '../../types/wiki';

export const SPECS_AND_COOKBOOK_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'mdw-policy-spec',
    category: 'domains',
    badge: { ko: 'MDW 정책 문법 · 16-Opcode 가드', en: 'MDW Policy Spec & 16-Opcode Guards' },
    title: {
      ko: 'Markdown 가중치(`.md` → `SNJV`) 정책 작성 완전 문법 스펙',
      en: 'Complete Syntax Spec: Markdown Weights (`.md` → `SNJV`) Policies'
    },
    summary: {
      ko: '`std.snn_md`와 `std.snn_jev`가 외부 런타임 없이 직접 컴파일·추론하는 `.md` 정책 문서의 YAML Frontmatter 전체 스키마, 본문 섹션 규칙, 0-eval 16-Opcode 심볼릭 가드 표현식, 비선형 수상돌기 분지(`all`/`any`/`not_any`), `[[wikilink]]` 전파, Fail-Closed 보안 게이트와 Ed25519 공개키 피닝을 완전 규격화합니다.',
      en: 'Complete ground-truth specification for `.md` policy documents compiled by `std.snn_md` into 0-Copy `SNJV` binaries: YAML frontmatter schema, body sections, 0-eval 16-opcode symbolic guards, dendritic branches (`all`/`any`/`not_any`), `[[wikilink]]` propagation, Fail-Closed security gate, and Ed25519 verification.'
    },
    keywords: [
      'mdw',
      'snjv',
      'snn_md',
      'snn_jev',
      'frontmatter',
      'symbolic_guards',
      'dendritic_branches',
      'noul',
      'choice',
      'score',
      'rubric_levels',
      'wikilink',
      'implies',
      'conflicts_with',
      'security_gate',
      'ed25519',
      '가중치'
    ],
    sections: [
      {
        id: 'mdw-frontmatter-schema',
        title: { ko: 'YAML Frontmatter 전체 스키마 (`noul` · `choice` · `score`)', en: 'Complete YAML Frontmatter Schema (`noul`, `choice`, `score`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`.md` 정책 파일은 최상단 `---` ~ `---` YAML Frontmatter 블록과 선택적 Markdown 본문으로 구성됩니다. `std.snn_md`의 0-Dep 파서는 별도 YAML 라이브러리 없이 아래 키들을 직접 FNV-32 해시로 해석해 희소 Int8 R-STDP 가중치, 수상돌기 분지, 심볼릭 가드 바이트코드를 단일 `SNJV` 바이너리로 컴파일합니다(파일 상한 1 MB).',
              en: 'A `.md` policy file consists of a top `--- ... ---` YAML frontmatter block plus optional Markdown body sections. `std.snn_md` parses these keys directly with zero external libraries into a 0-Copy `SNJV` binary (1 MB max source).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: 'Frontmatter 키', en: 'Frontmatter Key' } },
              { label: { ko: '형식 / 기본값', en: 'Type / Default' } },
              { label: { ko: '역할 및 한도', en: 'Meaning & Limits' } }
            ],
            rows: [
              ['`id`', '문자열 (필수)', { ko: '정책 유닛 고유 식별자 (다중 `.md` 볼트 `[[wikilink]]` 대상)', en: 'Unique unit identifier (target for `[[wikilink]]` edges in multi-`.md` vaults)' }],
              ['`kind`', '`noul` (기본) | `choice` | `score`', { ko: '`noul`=이진 판정(시그모이드), `choice`=다중 클래스 분류(softmax), `score`=서열 점수(ordinal)', en: '`noul`=binary sigmoid, `choice`=multi-class softmax, `score`=ordinal probability' }],
              ['`threshold`', '실수/정수 (기본 `72`)', { ko: 'Q16.16 발화 임계값 (막전위 기준선)', en: 'Q16.16 firing threshold baseline' }],
              ['`escalate_band`', '`[lo, hi]` (기본 `[0.22, 0.78]`)', { ko: '확률이 이 구간 안이면 `jev_status_escalate (1)`로 LLM/상위 계층 에스컬레이션, 구간 밖이면 `jev_status_local (0)` 즉시 확정', en: 'Probabilities inside `[lo, hi]` return `jev_status_escalate (1)`; outside resolve locally (`0`).' }],
              ['`aliases`', '문자열 리스트 (최대 32개)', { ko: '강한 동의어·트리거 별칭 (매칭 시 `+38.0` 보너스, 부정 문맥 시 `-26.6`)', en: 'High-signal trigger aliases (`+38.0` bonus, `-26.6` under negation)' }],
              ['`should_trigger` / `should_not_trigger`', '예문 리스트 (각 최대 64개)', { ko: '양성/음성 학습 예문 — 컴파일 시 R-STDP로 희소 Int8 가중치 및 의미 프로토타입 생성', en: 'Positive/negative training utterances compiled via R-STDP into sparse Int8 weights' }],
              ['`dendritic_branches`', '객체 리스트 (최대 16개)', { ko: 'Channel A+ 비선형 수상돌기 동시 발화 게이트: `op: all|any|not_any`, `gain` (또는 `gain_q16`), `tokens: ["a", "b"]` (최대 8토큰)', en: 'Channel A+ dendritic coincidence gates (`op: all|any|not_any`, `gain`, up to 8 `tokens`)' }],
              ['`symbolic_guards`', '객체 리스트 (최대 16개)', { ko: 'Channel C 0-eval 가드 규칙: `expr: "..."`, `effect: hard_true | hard_false | bias:+N`', en: 'Channel C 0-eval symbolic guard rules (`expr`, `effect: hard_true|hard_false|bias:+N`)' }],
              ['`implies` / `conflicts_with`', '`["[[unit_id]]"]` (합계 최대 16개)', { ko: 'Pass 2 유닛 간 시냅스 전파 (`implies`: `+0.45`, `conflicts_with`: `-0.60` 상호 억제)', en: 'Pass 2 cross-unit links (`implies`: `+0.45`, `conflicts_with`: `-0.60` inhibition)' }],
              ['`options` / `rubric_levels`', '중첩 객체 리스트 (최대 16개)', { ko: '`choice`/`score` 전용 멀티-뉴런 정의 (`key`/`label`/`level`, `description`, `should_trigger`/`anchors`, `should_not_trigger`, `aliases`, `symbolic_guards`)', en: 'Per-neuron definitions for `choice`/`score` units (`key`/`label`/`level`, `anchors`, `guards`)' }]
            ]
          },
          {
            kind: 'paragraph',
            text: {
              ko: '**Markdown 본문 자동 추출 규칙**: Frontmatter 아래 본문에서 `## 긍정` (`Positive`) 섹션의 `- ` 불릿은 `should_trigger`에, `## 예외` / `## 금지` (`Negative` / `Exception`) 섹션의 불릿은 `should_not_trigger`에 자동 병합됩니다.',
              en: '**Markdown Body Extraction**: Under the frontmatter, `- ` bullets inside `## 긍정` / `## Positive` headings merge into `should_trigger`, and bullets inside `## 예외` / `## 금지` / `## Negative` / `## Exception` merge into `should_not_trigger`.'
            }
          }
        ]
      },
      {
        id: 'symbolic-guard-opcodes',
        title: { ko: 'Channel C: 0-eval 16-Opcode 심볼릭 가드 표현식 문법', en: 'Channel C: 0-eval 16-Opcode Symbolic Guard Expression Syntax' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '심볼릭 가드는 `eval()`이나 외부 스크립트 엔진을 전혀 쓰지 않고, 컴파일 타임에 스택 머신 바이트코드로 변환되어 런타임에 `jev_state_*` 컨텍스트 맵을 O(1)로 평가합니다(스택 상한 120, 중첩 깊이 상한 16).',
              en: 'Symbolic guards never invoke `eval()` — they compile into deterministic stack-VM bytecode evaluated against `jev_state_*` maps at runtime (max stack 120, max nesting depth 16).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '문법 요소', en: 'Syntax' } },
              { label: { ko: '지원 형태 / 연산자', en: 'Supported Forms & Operators' } },
              { label: { ko: '바이트코드 Opcode & 예시', en: 'Bytecode Opcodes & Example' } }
            ],
            rows: [
              ['리터럴 & 식별자', '`null`, `true`/`false`, 숫자(Q16.16), `\'str\'`/`"str"`, `[a, b]`, 상태 키(`user.tier`)', '`PUSH_NULL(1)`, `PUSH_BOOL(2)`, `PUSH_NUM_Q16(3)`, `PUSH_STR(4)`, `LOAD_IDENT(5)`, `MAKE_ARRAY(6)`'],
              ['비교 연산자', '`==`, `!=`, `<`, `<=`, `>`, `>=`, `in`', '`EQ(19)`, `NE(20)`, `LT(21)`, `LE(22)`, `GT(23)`, `GE(24)`, `IN(25)` — 예: `user.tier in ["vip", "admin"]`'],
              ['논리 결합', '`!`, `&&`, `||`, 괄호 `(...)`', '`NOT(16)`, `AND(17)`, `OR(18)`, `HALT(255)` — 예: `amount >= 100000 && !user.verified`'],
              ['가드 효과 (`effect`)', '`hard_true`, `hard_false`, `bias:+25.0`, `bias:-40`', { ko: '`hard_true`/`hard_false`는 `±260.0` 강제 막전위 주입, `bias:`는 지정 Q16.16 가산', en: '`hard_true`/`hard_false` inject `±260.0` hard overrides; `bias:` adds Q16.16 logit offset' }]
            ]
          }
        ]
      },
      {
        id: 'security-gate-rules',
        title: { ko: 'Fail-Closed `.md` 보안 게이트 (`snn_md_security_gate`) 차단 규칙', en: 'Fail-Closed `.md` Security Gate (`snn_md_security_gate`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '반환 상수 (코드)', en: 'Return Code' }, align: 'center' },
              { label: { ko: '탐지 대상', en: 'Blocked Pattern' } },
              { label: { ko: '차단 이유', en: 'Security Rationale' } }
            ],
            rows: [
              ['`md_sec_ok() (0)`', { ko: '이상 없음', en: 'Clean' }, { ko: '정상 컴파일 진행', en: 'Proceeds to compilation' }],
              ['`md_sec_err_unicode() (-10)`', 'Zero-Width(`U+200B..200D`), BiDi Override(`U+202A..202E`), BiDi Isolate(`U+2066..2069`), Unicode Tags(`U+E0000..E007F`), 본문 중간 BOM(`U+FEFF`)', { ko: '사람 눈에는 보이지 않는 숨은 문자 주입(Trojan Source) 원천 차단', en: 'Blocks invisible Trojan Source & steganographic tag attacks' }],
              ['`md_sec_err_injection() (-11)`', '`eval(`, `__proto`, `ignore ... previous` 동시 출현', { ko: '코드 실행·프로토타입 오염·프롬프트 탈옥 문구 차단', en: 'Blocks code execution, prototype pollution & prompt-injection payloads' }],
              ['`md_sec_err_secret() (-12)`', '`ghp_`, `AKIA`, `sk-proj`, `BEGIN ... PRIVATE` 키 헤더', { ko: 'Git 커밋되는 정책 문서에 API 토큰·개인키 평문 유출 방지', en: 'Prevents accidental plaintext tokens or private keys in `.md` policies' }]
            ]
          }
        ]
      },
      {
        id: 'mdw-full-samples',
        title: { ko: '실전 `.md` 정책 예시 (`noul` 이진 정책 & `choice` 멀티-클래스) + Ed25519 검증 코드', en: 'Real `.md` Policy Examples (`noul` & `choice`) + Ed25519 Verification' },
        blocks: [
          {
            kind: 'code',
            lang: 'text',
            filename: 'policies/refund_auto_approve.md (kind: noul)',
            code: `---
id: refund_auto_approve
kind: noul
threshold: 72
escalate_band: [0.22, 0.78]
aliases: ["환불", "취소", "refund"]
should_trigger:
  - "미개봉 상품 환불 요청합니다"
  - "결제 취소하고 전액 환불해 주세요"
should_not_trigger:
  - "배송 언제 오나요"
  - "환불 정책이 궁금합니다"
dendritic_branches:
  - op: all
    gain: 45
    tokens: ["환불", "미개봉"]
  - op: not_any
    gain: -60
    tokens: ["정책", "문의"]
symbolic_guards:
  - expr: 'user.tier == "vip" && days_since_order <= 14'
    effect: hard_true
  - expr: 'amount > 500000 || user.fraud_flag == true'
    effect: hard_false
conflicts_with: ["[[fraud_block]]"]
---

## 긍정
- 단순 변심이지만 포장 미개봉 상태라 반품 환불 원해요

## 예외
- 이미 사용한 제품인데 교환 가능한가요`
          },
          {
            kind: 'code',
            lang: 'text',
            filename: 'policies/ticket_router.md (kind: choice)',
            code: `---
id: ticket_router
kind: choice
options:
  - key: billing
    description: "결제 영수증 카드 청구 환불"
    aliases: ["영수증", "결제오류"]
    symbolic_guards:
      - expr: 'page in ["checkout", "invoice"]'
        effect: "bias:+40"
  - key: tech_support
    description: "크래시 오류 빌드 실패 버그"
    aliases: ["segfault", "E47"]
  - key: general
    description: "일반 문의 영업시간 안내"
---`
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'mdw_compile_and_eval.sn',
            code: `use std.snn_md;
use std.snn_jev;

pub fn eval_refund_policy(query: str, amount: i64) -> i64 effects { io, fs_read, fs_write, mem } {
  // 1) .md -> 0-Copy SNJV v2 컴파일 (보안 게이트 자동 실행)
  let bytes = snn_md_compile_file("policies/refund_auto_approve.md", "out/refund.snjv");
  if bytes < 72 { return -1; }

  // 2) 로드 (프로덕션에서는 jev_load_file_pinned(path, 1, pubkey32)로 Ed25519 서명 강제!)
  let model = jev_load_file("out/refund.snjv");
  if model == 0 { return -2; }
  defer { jev_free(model); }

  // 3) Channel C 구조화 상태 맵 바인딩 (추론 호출당 동적 힙 할당 0B!)
  let st = jev_state_new();
  defer { jev_state_free(st); }
  jev_state_set_str(st, "user.tier", "vip");
  jev_state_set_i64(st, "days_since_order", 3);
  jev_state_set_i64(st, "amount", amount);
  jev_state_set_bool(st, "user.fraud_flag", 0);

  let own verd = mem_alloc(8);
  let own status = mem_alloc(8);
  let prob_q16 = jev_eval_noul_ex(model, 0, query, st, verd, status);
  // verd[0]: 1=발화(승인), 0=비발화 | status[0]: 0=로컬 확정, 1=상위 모델 에스컬레이션
  print_i64(mem_get_i64(verd, 0));
  print_i64(mem_get_i64(status, 0));
  return prob_q16;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'ui-css-events-custom-tags',
    category: 'domains',
    badge: { ko: 'UI CSS · Tailwind · 입력 이벤트 · 커스텀 태그', en: 'UI CSS, Tailwind, Events & Custom Tags' },
    title: {
      ko: 'Zero-WebView UI 실전: CSS·Tailwind 목록 · 입력 이벤트 루프 · 커스텀 태그 제작',
      en: 'Zero-WebView UI Deep Dive: CSS/Tailwind, Input Events & Custom Tags'
    },
    summary: {
      ko: '`std.ui_css`가 지원하는 전체 CSS 속성·셀렉터·Tailwind 유틸리티 60+ 패턴, `std.ui_input`의 10종 이벤트·키코드·모디파이어 링 큐 처리, 그리고 `ui_dom_register_tag()` 4대 콜백 ABI(`measure`/`paint`/`event`/`drop`)로 나만의 네이티브 커스텀 태그를 제작하는 완전 가이드입니다.',
      en: 'Complete ground-truth guide to `std.ui_css` selectors & 60+ Tailwind utilities, `std.ui_input` event ring processing (mouse/keyboard/IME), and authoring custom native tags via the `ui_dom_register_tag()` 4-callback ABI.'
    },
    keywords: [
      'ui_css',
      'tailwind',
      'css',
      'ui_input',
      'ui_window',
      'ui_dom_register_tag',
      'custom tag',
      'event loop',
      'ime',
      'hover',
      'focus',
      'flexbox',
      'grid',
      '커스텀 태그'
    ],
    sections: [
      {
        id: 'supported-css-and-tailwind',
        title: { ko: '지원 CSS 셀렉터 · 속성 & 내장 Tailwind 유틸리티 전체 목록 (`std.ui_css`)', en: 'Supported CSS Selectors, Properties & Built-In Tailwind Utilities' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.ui_css`는 Node.js/PostCSS 없이 HTML `class="..."`, 인라인 `style="..."`, 외부 CSS 스타일시트(`:root { --var }`, `tag`, `.class`, `#id`, `:hover`/`:active`/`:focus`)를 384B 고정 `UiStyle` 구조체로 직접 컴파일합니다. 색상 값은 `#RGB`/`#RRGGBB`/`#RRGGBBAA`, `var(--token)`, `[arbitrary]`, 알파 슬래시(`white/10`, `black/80`), 시맨틱 테마 토큰(`bg`, `surface`, `border`, `primary`, `secondary`, `muted`, `accent`, `ok`, `warn`, `danger`)을 모두 해석합니다.',
              en: '`std.ui_css` compiles HTML `class="..."`, inline `style="..."`, and CSS rules (`:root`, `tag`, `.class`, `#id`, `:hover`/`:active`/`:focus`) directly into 384B `UiStyle` structs without PostCSS — supporting hex colors, `var(--token)`, `[arbitrary]`, slash alpha (`white/10`), and semantic theme tokens.'
            }
          },
          {
            kind: 'table',
            caption: { ko: '내장 Tailwind 유틸리티 클래스 전체 카테고리 표 (`hover:` · `active:` · `focus:` 프리픽스 조합 가능)', en: 'Built-In Tailwind Utility Reference (Combinable with `hover:`, `active:`, `focus:`)' },
            columns: [
              { label: { ko: '카테고리', en: 'Category' } },
              { label: { ko: '지원 Tailwind 클래스', en: 'Supported Tailwind Classes' } },
              { label: { ko: '대응 CSS 속성', en: 'Equivalent CSS Properties' } }
            ],
            rows: [
              ['레이아웃 / 배치', '`flex`, `grid`, `block`, `hidden`, `flex-row`, `flex-col`, `flex-wrap`, `flex-1`, `grow`, `relative`, `absolute`, `grid-cols-<N>`, `col-span-<N>`', '`display`, `flex-direction`, `flex-wrap`, `flex`, `flex-grow`, `position`'],
              ['정렬', '`justify-start|center|end|between|around|evenly`, `items-stretch|start|center|end`', '`justify-content`, `align-items`'],
              ['간격 (4px 스케일)', '`gap-<N>`, `gap-x-<N>`, `gap-y-<N>`, `p-<N>`, `px-<N>`, `py-<N>`, `pt/pr/pb/pl-<N>`, `m-<N>`, `mt-<N>`, `mb-<N>` (또는 `[12px]`)', '`gap`, `padding`, `margin`, `left`/`top`/`right`/`bottom`'],
              ['크기', '`w-<N|full|auto|[120px]|[50%]>`, `h-<N|full|auto|[40px]>`, `min-h-<N>`', '`width`, `height`, `min-width`, `min-height`'],
              ['테두리 · 모서리 · 그림자', '`border`, `border-2`, `border-<color>`, `rounded-sm|md|lg|xl|full`, `shadow-sm|md|lg`', '`border`, `border-width`, `border-color`, `border-radius`'],
              ['색상 & 타이포그래피', '`bg-<color>`, `text-<color>`, `text-xs|sm|base|lg|xl`, `text-[#hex]`, `text-[18]`, `text-center|right`, `font-bold|semibold`, `tabular-nums`, `overflow-hidden|scroll|auto`', '`background(-color)`, `color`, `font-size`, `font-weight`, `text-align`, `font-variant-numeric`, `overflow`']
            ]
          }
        ]
      },
      {
        id: 'input-event-queue',
        title: { ko: '통합 입력 이벤트 큐 & 48B 이벤트 레코드 (`std.ui_input` · `std.ui_window`)', en: 'Unified Input Event Ring & 48B Event Record (`std.ui_input`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.ui_input`은 OS 창(`ui_window_poll(win)`)에서 수집한 모든 마우스·휠·키보드·UTF-32 한글 IME 텍스트·리사이즈·종료 이벤트를 256슬롯 고정 원형 큐(런타임 힙 할당 0회)에 저장합니다. `ui_evq_pop(evq, ev)`로 꺼낸 48B(`6 * i64`) 버퍼는 `[0]=kind, [1]=a, [2]=b, [3]=c, [4]=d, [5]=mods`로 해석합니다.',
              en: '`std.ui_input` queues mouse, wheel, keyboard, UTF-32 IME text, resize, and close events in a zero-alloc 256-slot ring buffer. Each popped 48B (`6 * i64`) record holds `[kind, a, b, c, d, mods]`.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '이벤트 상수 (값)', en: 'Event Constant' } },
              { label: { ko: '페이로드 `[a, b, c, d, mods]` 의미', en: 'Payload `[a, b, c, d, mods]`' } }
            ],
            rows: [
              ['`ui_ev_mouse_move() (1)` · `mouse_down (2)` · `mouse_up (3)`', { ko: '`a=x(px)`, `b=y(px)`, `c=버튼(1=좌, 2=우, 3=중)`, `mods=Shift(1)|Ctrl(2)|Alt(4)`', en: '`a=x`, `b=y`, `c=button (1=L, 2=R, 3=M)`, `mods=Shift(1)|Ctrl(2)|Alt(4)`' }],
              ['`ui_ev_mouse_wheel() (4)`', { ko: '`a=x`, `b=y`, `c=delta_y` (스크롤 방향/량)', en: '`a=x`, `b=y`, `c=delta_y`' }],
              ['`ui_ev_key_down() (5)` · `key_up (6)`', { ko: '`a=VK 키코드` (`ui_key_backspace=8`, `tab=9`, `enter=13`, `esc=27`, `space=32`, `left..down=37..40`, `del=46`), `mods`', en: '`a=VK keycode` (`backspace=8`, `tab=9`, `enter=13`, `esc=27`, `arrows=37..40`, `del=46`), `mods`' }],
              ['`ui_ev_text_input() (7)`', { ko: '`a=UTF-32 유니코드 코드포인트` (완성된 한글 IME 음절 포함)', en: '`a=UTF-32 Unicode codepoint` (including Korean IME syllables)' }],
              ['`ui_ev_resize() (8)` · `close (9)`', { ko: '`resize`: `a=new_w`, `b=new_h` · `close`: 창 닫기 요청(루프 종료 신호)', en: '`resize`: `a=new_w, b=new_h` · `close`: window close requested' }]
            ]
          }
        ]
      },
      {
        id: 'custom-tag-abi',
        title: { ko: '`ui_dom_register_tag()` 커스텀 태그 4대 콜백 ABI & 직접 제작 예제', en: 'Authoring Custom Tags with `ui_dom_register_tag()` 4-Callback ABI' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '도메인 전용 위젯(차트, 웨이브폼, LED 인디케이터, 3D 뷰포트 등)을 추가할 때 코어 `std/ui_*`를 수정하지 않고 `ui_dom_register_tag(dom, "tag-name", fn_addr(measure), fn_addr(paint), fn_addr(event), fn_addr(drop))`으로 등록합니다(콜백이 불필요한 슬롯은 `0` 전달 가능, 최대 64종 태그).',
              en: 'Extend the native UI without modifying core `std/ui_*` by registering up to 64 custom tags via `ui_dom_register_tag(dom, "tag-name", measure, paint, event, drop)` (pass `0` for unused callbacks).'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '콜백', en: 'Callback' } },
              { label: { ko: '정확한 시그니처 규약', en: 'Exact Signature Contract' } },
              { label: { ko: '역할', en: 'Responsibility' } }
            ],
            rows: [
              ['`measure_fn`', '`fn(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64`', { ko: '`out_wh[0]=폭`, `out_wh[1]=높이` 기록 (미지정 시 기본 레이아웃 크기 사용)', en: 'Writes intrinsic `out_wh[0]=width`, `out_wh[1]=height`' }],
              ['`paint_fn`', '`fn(dom: i64, idx: i64, scene: i64, rect: i64) -> i64`', { ko: '`rect[0..3]=[x, y, w, h]` 영역 안에 `ui_draw_rect`/`circle`/`arc`/`line`/`text` 호출', en: 'Emits vector/text draw commands into `scene` within `rect[0..3]`' }],
              ['`event_fn`', '`fn(dom: i64, idx: i64, ev: i64, rect: i64) -> i64`', { ko: '포인터/키보드 입력 처리, DOM 상태 갱신 후 리페인트 필요 시 `1` 반환', en: 'Handles input events, updates DOM state, returns `1` to request repaint' }],
              ['`drop_fn`', '`fn(dom: i64, idx: i64, state_ptr: i64) -> i64`', { ko: '`ui_dom_set_node_state`로 붙인 노드별 힙 상태를 언마운트/`ui_dom_free` 시 정리', en: 'Frees per-node heap state stored via `ui_dom_set_node_state` on unmount/free' }]
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'custom_led_tag.sn',
            caption: {
              ko: '실행 명령: `snc run custom_led_tag.sn --release` (헤드리스 창에서 커스텀 태그 마운트·레이아웃·렌더링까지 완전 실행)',
              en: 'Run: `snc run custom_led_tag.sn --release` (full headless custom-tag mount, layout & paint)'
            },
            code: `use std.ui_math;
use std.ui_theme;
use std.ui_text;
use std.ui_scene;
use std.ui_dom;

fn led_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem } {
  mem_set_i64(out_wh, 0, 28);
  mem_set_i64(out_wh, 1, 28);
  return 0;
}

fn led_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem } {
  let cx = mem_get_i64(rect, 0) + mem_get_i64(rect, 2) / 2;
  let cy = mem_get_i64(rect, 1) + mem_get_i64(rect, 3) / 2;
  let on = ui_dom_get_state_milli(dom, "signal_ok", 0);
  let mut col = ui_rgb(63, 63, 70);
  if on > 0 { col = ui_rgb(16, 185, 129); } // #10B981
  ui_draw_circle(scene, cx, cy, 1000, col, 150, ui_rgb(255, 255, 255));
  return 0;
}

pub fn main() -> i32 effects { io, ffi, mem } {
  let th = ui_theme_dark();
  let fa = ui_font_atlas_new(1);
  let sc = ui_scene_new(512);
  let dom = ui_dom_new(th, fa);

  ui_dom_register_tag(dom, "status-led", fn_addr(led_measure), fn_addr(led_paint), 0, 0);
  ui_dom_set_state_milli(dom, "signal_ok", 1000);

  let html = "<div class=\\"flex flex-row items-center gap-3 p-4 bg-zinc-900\\"><status-led id=\\"led1\\" /></div>";
  ui_dom_mount_str(dom, html, ui_cstr_len(html), 0, 0);
  ui_dom_layout(dom, 320, 120);
  ui_dom_paint(dom, sc);

  let own rect = mem_alloc(32);
  let found = ui_dom_get_rect_by_id(dom, "led1", rect);
  print_i64(found);                  // 1
  print_i64(mem_get_i64(rect, 2));   // 28 (measure 폭 반영 확인)

  ui_dom_free(dom);
  ui_scene_free(sc);
  ui_font_atlas_free(fa);
  ui_theme_free(th);
  return 0;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'recipes-cookbook',
    category: 'start',
    badge: { ko: '실전 쿡북 · 완전 실행 코드', en: 'Practical Cookbook' },
    title: {
      ko: '실전 쿡북: CLI · 파일/JSON · 정렬/맵 · 멀티스레드 · C FFI 레시피',
      en: 'Practical Cookbook: CLI, Files/JSON, Maps, Threads & C FFI Recipes'
    },
    summary: {
      ko: '조각 코드가 아니라 `main()`부터 자원 정리(`defer`/`let own`)까지 끝까지 실행되고 `--leak-fail`을 통과하는 5가지 실전 애플리케이션 레시피를 모았습니다.',
      en: 'Five end-to-end runnable application recipes complete with `main()`, deterministic `defer`/`let own` cleanup, and verified outputs.'
    },
    keywords: [
      'cookbook',
      'recipes',
      'cli',
      'env',
      'path',
      'json',
      'file',
      'thread',
      'ring',
      'ffi',
      '레시피',
      '쿡북',
      '실전'
    ],
    sections: [
      {
        id: 'recipe-1-cli-path',
        title: { ko: '레시피 1: 안전 경로 결합 & Path Traversal 방어 CLI (`std.path`)', en: 'Recipe 1: Safe Path Join & Path Traversal Guard (`std.path`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '사용자 입력이나 CLI 인자(`cli_arg_copy`)를 파일 경로에 결합할 때는 `path_is_safe_rel()`로 `..` 상위 탈출을 먼저 차단하고 `path_join()`으로 정규화합니다.',
              en: 'Before combining user or CLI paths with a base directory, reject `..` escapes using `path_is_safe_rel()` and combine safely with `path_join()`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_safe_path.sn',
            caption: {
              ko: '실행 명령: `snc run recipe_safe_path.sn --vm --leak-fail` → 출력: `0` (위험 경로 차단) / `1` (안전 경로 허용) / `16` (결합 길이)',
              en: 'Run: `snc run recipe_safe_path.sn --vm --leak-fail` → Output: `0` / `1` / `16`'
            },
            code: `use std.path;

pub fn main() -> i32 effects { io, mem } {
  let bad = "../etc/passwd";
  let good = "config.json";
  print_i64(path_is_safe_rel(bad));  // 0 (상위 경로 탈출 차단!)
  print_i64(path_is_safe_rel(good)); // 1 (안전한 상대 경로)

  let own joined = mem_alloc(256);
  let n = path_join("data", good, joined, 256); // "data/config.json" (16B)
  print_i64(n);
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-2-json-pipeline',
        title: { ko: '레시피 2: 제로-할당 JSON 파싱 & 경계 안전 JSON 응답 직렬화 (`std.json`)', en: 'Recipe 2: Zero-Alloc JSON Parsing & Safe JSON Builder (`std.json`)' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_json_roundtrip.sn',
            caption: {
              ko: '실행 명령: `snc run recipe_json_roundtrip.sn --vm --leak-fail` → 출력: `{"ok":true,"total":8100}`',
              en: 'Run: `snc run recipe_json_roundtrip.sn --vm --leak-fail` → Output: `{"ok":true,"total":8100}`'
            },
            code: `use std.json;
use std.collections;

pub fn main() -> i32 effects { io, mem } {
  let payload = "{\\"port\\":8080,\\"workers\\":20,\\"enabled\\":true}";
  let plen = strmap_cstr_len(payload);

  let port = json_get_i64(payload, plen, "port", 3000);
  let workers = json_get_i64(payload, plen, "workers", 1);
  let enabled = json_get_bool(payload, plen, "enabled", 0);

  let own out = mem_alloc(256);
  let mut p = 0;
  p = json_b_ch(out, p, 256, '{');
  p = json_b_key(out, p, 256, "ok", 0);
  p = json_b_bool(out, p, 256, enabled);
  p = json_b_key(out, p, 256, "total", 1);
  p = json_b_i64(out, p, 256, port + workers);
  p = json_b_ch(out, p, 256, '}');
  p = json_b_ch(out, p, 256, '\\n');
  sys_write_buf(out, p); // {"ok":true,"total":8100}
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-3-ring-producer-consumer',
        title: { ko: '레시피 3: 128B 캐시라인 정렬 락프리 MPMC 링버퍼 파이프라인 (`std.ring`)', en: 'Recipe 3: Cache-Line-Aligned Lock-Free MPMC Ring (`std.ring`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.ring`은 생산자·소비자 커서를 128바이트 캐시라인으로 분리(False Sharing 제거)한 유계(bounded) 락프리 MPMC 링버퍼입니다. 오디오 스레드 ↔ UI 스레드 간 텔레메트리나 워커 작업 큐에 적합합니다.',
              en: '`std.ring` provides a 128B cache-line-padded lock-free bounded MPMC ring buffer preventing false sharing between producer and consumer threads.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_mpmc_ring.sn',
            caption: {
              ko: '실행 명령: `snc run recipe_mpmc_ring.sn --vm --leak-fail` → 출력: `150` (10+20+30+40+50)',
              en: 'Run: `snc run recipe_mpmc_ring.sn --vm --leak-fail` → Output: `150`'
            },
            code: `use std.ring;

pub fn main() -> i32 effects { io, mem } {
  let r = ring_new(16); // 용량은 2의 거듭제곱으로 자동 정렬
  defer { ring_free(r); }

  let mut i = 1;
  while i <= 5 {
    ring_try_push(r, i * 10);
    i = i + 1;
  }

  let own box = mem_alloc(8);
  let mut sum = 0;
  while ring_try_pop(r, box) != 0 {
    sum = sum + mem_get_i64(box, 0);
  }
  print_i64(sum); // 150
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-4-smt-taint-gateway',
        title: { ko: '레시피 4: SMT 계약 + Tainted 살균 + Owned Island 요청 핸들러', en: 'Recipe 4: SMT Contract + Tainted Sanitizer + Owned Island Request Handler' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_request_handler.sn',
            caption: {
              ko: '실행 명령: `snc verify recipe_request_handler.sn --strict --forbid-unsafe` + `snc run recipe_request_handler.sn --sandbox --leak-fail` → 출력: `25`',
              en: 'Run: `snc verify --strict --forbid-unsafe` + `snc run --sandbox --leak-fail` → Output: `25`'
            },
            code: `use std.island;

fn compute_bucket(total: i64, shards: i64) -> i64
  requires { total >= 0 && total <= 1000000 && shards >= 1 && shards <= 100 }
  ensures { result >= 0 && result <= total }
  effects { pure }
{
  return clamp(total / shards, 0, total);
}

fn handle_request(raw_shards: Tainted<i64>, api_secret: Secret<i64>) -> i64 effects { io, mem } {
  // 1) 외부 오염 입력을 [1, 16] 범위로 살균해 Trusted<i64>로 승격 후 SMT 구간 고정
  let clean_shards: Trusted<i64> = sanitize_i32(raw_shards, 1, 16);
  let bounded_shards = clamp(clean_shards, 1, 16);

  // 2) 요청 전용 Owned Island에서 작업 후 O(1) 일괄 증발
  let isl = island_new(4096);
  defer { island_drop(isl); }
  let rec = island_alloc(isl, 16);
  mem_set_i64(rec, 0, compute_bucket(100, bounded_shards));

  // api_secret은 내부 비교에만 사용 (print_i64(api_secret) 시 E82 정적 차단!)
  if api_secret == 0 { return -1; }
  return mem_get_i64(rec, 0);
}

pub fn main() -> i32 effects { io, mem } {
  print_i64(handle_request(4, 987654)); // 25
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-5-c-dll-ffi-pack',
        title: { ko: '레시피 5: 크로스 플랫폼 FFI 래퍼 & C 값-전달 구조체 패킹 (`std.ffi`)', en: 'Recipe 5: Cross-Platform FFI Wrapper & C Struct Packing (`std.ffi`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.ffi`는 NULL 함수 포인터 크래시를 막아주는 `ffi_call0_or..12_or`, 리틀엔디안 구조체 직렬화(`ffi_put_u16`/`u32`/`i64`), 메모리 초기화(`ffi_zero`)를 제공합니다. `#[cfg(target_os = "...")]`와 결합하면 Windows/Linux/VM 단일 소스를 깔끔하게 유지할 수 있습니다.',
              en: '`std.ffi` provides NULL-safe dynamic calls (`ffi_call0_or..12_or`), little-endian struct writers (`ffi_put_u16`/`u32`/`i64`), and `ffi_zero`. Pair with `#[cfg(target_os = "...")]` for clean cross-platform code.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_ffi_struct.sn',
            caption: {
              ko: '실행 명령: `snc run recipe_ffi_struct.sn --vm --leak-fail` → 출력: `255` / `640`',
              en: 'Run: `snc run recipe_ffi_struct.sn --vm --leak-fail` → Output: `255` / `640`'
            },
            code: `use std.ffi;

pub fn main() -> i32 effects { io, mem } {
  // 1) C의 4바이트 Color { u8 r, g, b, a } 구조체를 단일 레지스터로 패킹
  let rgba = pack_u8_4(255, 90, 0, 255);
  let r_byte = bit_and(unpack_lo32(rgba), 255);
  print_i64(r_byte); // 255

  // 2) C의 16바이트 Rect { u32 x, y, w, h } 구조체를 버퍼에 리틀엔디안 기록
  let own c_rect = mem_alloc(16);
  ffi_zero(c_rect, 16);
  ffi_put_u32(c_rect, 0, 10);
  ffi_put_u32(c_rect, 4, 20);
  ffi_put_u32(c_rect, 8, 640);
  ffi_put_u32(c_rect, 12, 480);

  // offset 8의 u32 width 읽기
  let w = mem_get_u8(c_rect, 8) + shl(mem_get_u8(c_rect, 9), 8);
  print_i64(w); // 640
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-6-v7-regex-time-fs-sqlite',
        title: { ko: '레시피 6: v7.0 실전 백엔드 스택 (`std.regex` · `std.time` · `std.fs_ext` · `std.sqlite`)', en: 'Recipe 6: v7.0 Practical Backend Stack (`std.regex`, `std.time`, `std.fs_ext`, `std.sqlite`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`v7.0.0`에 신설된 4개 실전 모듈은 외부 빌드 의존성 없이 ReDoS-안전 선형 시간 정규식(`std.regex`), ISO-8601 UTC 날짜/시계(`std.time`), 경로 탈출(`..`) 차단 파일 조작(`std.fs_ext`), 파라미터 바인딩 기반 SQLite3(`std.sqlite`)를 제공합니다.',
              en: 'The 4 practical modules introduced in v7.0.0 deliver ReDoS-proof linear-time regex (`std.regex`), ISO-8601 UTC timestamps (`std.time`), traversal-safe filesystem helpers (`std.fs_ext`), and parameterized SQLite3 queries (`std.sqlite`) with zero build-time dependencies.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_v7_practical_stack.sn',
            code: `use std.regex;
use std.time;
use std.fs_ext;
use std.sqlite;

pub fn main() -> i32 effects { io, ffi, mem } {
  // 1) O(n*m) Thompson NFA 정규식 (ReDoS 원천 차단)
  let ok = regex_match_quick("^synapse-[0-9]+$", "synapse-700");
  print_i64(ok); // 1

  // 2) ISO-8601 UTC 포맷 & 파싱 왕복
  let own ts_buf = mem_alloc(32);
  let epoch = time_to_unix_secs(2026, 12, 30, 12, 0, 0);
  time_format_iso8601(epoch, ts_buf, 32); // "2026-12-30T12:00:00Z"

  // 3) 경로 탈출 차단 안전 결합 (.. 주입 시 -1 반환)
  let own safe_path = mem_alloc(128);
  let blocked = fs_safe_join("/var/data", "../etc/passwd", safe_path, 128);
  print_i64(blocked); // -1 (차단됨)

  // 4) 동적 SQLite3 Prepared Statement (SQL 인젝션 차단)
  if sqlite_available() == 1 {
    let db = sqlite_open(":memory:");
    defer { sqlite_close(db); }
    sqlite_exec(db, "CREATE TABLE logs(id INTEGER, note TEXT);");
    let st = sqlite_prepare(db, "INSERT INTO logs VALUES (?1, ?2);");
    defer { sqlite_finalize(st); }
    sqlite_bind_i64(st, 1, 700);
    sqlite_bind_text(st, 2, ts_buf, 20);
    sqlite_step(st);
  }
  return 0;
}`
          }
        ]
      },
      {
        id: 'recipe-7-v7-audio-stream-svg',
        title: { ko: '레시피 7: 크로스플랫폼 오디오 스트림(`std.audio`) & `<svg>` Zero-WebView UI', en: 'Recipe 7: Cross-Platform Audio Stream (`std.audio`) & `<svg>` Zero-WebView UI' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.audio`는 Windows WASAPI, macOS CoreAudio, Linux ALSA, 그리고 CI/VM용 결정론 헤드리스 링버퍼를 단일 `audio_stream_*` API로 통합합니다. UI 엔진(`std.ui_css`·`std.ui_dom`·`std.ui_window`)은 `rgb()`/`rgba()`/`hsl()`/`hsla()`, 인라인 `<svg>` 벡터 요소, 마우스 휠 스크롤을 macOS Cocoa+CoreText와 Linux Wayland/X11+FreeType까지 지원합니다.',
              en: '`std.audio` unifies Windows WASAPI, macOS CoreAudio, Linux ALSA, and deterministic headless/VM ring buffers under one `audio_stream_*` API. The Zero-WebView UI stack adds `rgb()`/`rgba()`/`hsl()`/`hsla()`, inline `<svg>`, and mouse-wheel scrolling across Win32, macOS Cocoa+CoreText, and Linux Wayland/X11+FreeType.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'recipe_v7_audio_and_svg.sn',
            code: `use std.audio;

pub fn main() -> i32 effects { io, ffi, mem } {
  // 헤드리스/OS 자동 선택 실시간 48kHz 스테레오 스트림
  let st = audio_stream_new_headless(48000, 2, 128);
  defer { audio_stream_close(st); }
  audio_stream_start(st);

  let own pcm = mem_alloc(128 * 2 * 4);
  let written = audio_stream_write_f32(st, pcm, 128);
  print_i64(written); // 128 frames queued with 0 drop
  audio_stream_stop(st);
  return 0;
}`
          }
        ]
      }
    ]
  }
];
