import type { WikiArticle } from '../../types/wiki';

export const RELEASES_AND_SECURITY_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'changelog',
    category: 'reference',
    badge: { ko: '릴리즈 히스토리 · v9.1.0', en: 'Release History · v9.1.0' },
    title: {
      ko: '릴리즈 노트 & 버전 타임라인 (v5.3 – v9.1.0)',
      en: 'Release Notes & Version Timeline (v5.3 – v9.1.0)'
    },
    summary: {
      ko: 'Synapse Lang(snc)의 최신 릴리즈(v9.1.0 — 1급 106-bit F128 & 전 코드베이스 하드닝, 2.30 MiB 단일 바이너리)부터 v9.0.0 5 MiB Frontier 및 v5.3까지의 검증된 아티팩트 변화를 정리합니다.',
      en: 'Chronological changelog of verified Synapse Lang (snc) milestones through v9.1.0 (First-Class 106-bit F128 & Full-Codebase Hardening on the 2.30 MiB 5 MiB Frontier binary) back to v5.3.'
    },
    keywords: [
      'changelog',
      'release',
      'releases',
      'v9.1.0',
      'f128',
      'v9.0.1',
      'v9.0.0',
      'v8.0.0',
      'lts',
      'v7.0.0',
      'v6.4.0',
      'v6.2.0',
      'v6.1.0',
      'timeline',
      '릴리즈 노트',
      '변경 이력'
    ],
    sections: [
      {
        id: 'v9-1-0',
        title: { ko: 'v9.1.0 — 1급 106-bit F128 4배정밀도 & 전 코드베이스 하드닝 (Track A–D)', en: 'v9.1.0 — First-Class 106-bit F128 Quad-Precision & Full-Codebase Hardening (Tracks A–D)' },
        blocks: [
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: 'v9.1.0 — 2.30 MiB 단일 바이너리 · 2.70 MiB 여유 · 1,442 fns smt=0', en: 'v9.1.0 — 2.30 MiB Single Binary (2.70 MiB Headroom) · 1,442 fns smt=0' },
            body: {
              ko: 'Track A(1급 106-bit `#[value] F128` · IEEE-754 `std.math` 완전 교정 · AVX2 AutoVec/백엔드/프론트엔드 하드닝), Track B(SMT 2.0 건전성 · 보안 태그 · `sn-sec v9.1.0`/`fmt`/`lint`/`lsp`/`dwarf`), Track C(69/69 크로스플랫폼 `std/` 무스텁 & 혼합 실수 FFI · Seccomp-BPF 24/26), Track D(브라우저 WASM `v9.1` 패리티 · Rust Dual-TCB 실수 MIR · `std/` v9.0 현대화)를 단일 `2.30 MiB` (`2,407,936 B`) 3-Stage 고정점 바이너리에 통합했습니다.',
              en: 'Unifies Track A (first-class 106-bit #[value] F128, full IEEE-754 std.math fixes, AVX2 AutoVec/codegen/frontend hardening), Track B (SMT 2.0 soundness, Secret/Tainted bypass closure, sn-sec v9.1.0 & fmt/lint/lsp/dwarf), Track C (69/69 cross-platform std/ parity with zero-stub WASAPI/CoreAudio/ALSA & X11/Cocoa/Win32, mixed float FFI, Seccomp-BPF 24/26), and Track D (v9.1 Browser WASM Playground parity, Rust Dual-TCB float MIR, and std/ v9.0 modernization) in one 2.30 MiB (2,407,936 B) 3-Stage Fixed Point binary.'
            }
          },
          {
            kind: 'metrics',
            items: [
              { label: { ko: '단일 바이너리', en: 'Single Binary' }, value: '2.30 MiB', detail: { ko: '2,407,936 B · 5 MiB 상한 대비 2.70 MiB 여유', en: '2,407,936 B · 2.70 MiB under 5 MiB cap' }, accent: 'amber' },
              { label: { ko: 'Micro-TCB 감사', en: 'Micro-TCB Audit' }, value: '1,442 fns', detail: { ko: 'unsafe 0 · smt 0 · O3 폴백 0', en: '0 unsafe · 0 smt · 0 O3 fallbacks' }, accent: 'green' },
              { label: { ko: '표준 & 이중 검증', en: 'Stdlib & Dual-Verify' }, value: '69/69 · 104 VM', detail: { ko: '69/69 std 린트/검증 0경고 · Dual 35/35 괴리 0', en: '69/69 std strict 0 warnings · 35/35 Dual 0 diff' }, accent: 'blue' },
              { label: { ko: 'WASM v9.1 패리티', en: 'WASM v9.1 Parity' }, value: '571.8 KiB', detail: { ko: '585,560 B · 0 외부크레이트 · 23/23 PASS', en: '585,560 B · 0 external crates · 23/23 PASS' }, accent: 'green' }
            ]
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'Track A — 1급 106-bit `#[value] F128`, IEEE-754 `std.math` & 코드젠 하드닝', en: 'Track A — First-Class 106-bit `#[value] F128`, IEEE-754 `std.math` & Codegen Hardening' },
                text: {
                  ko: '34자리 `_f128`·과학적 표기 리터럴, 0-힙 `#[value] F128` 연산자·`Display` 오버로딩과 5-타겟(x64 FMA3/SSE2 · ARM64 `FMADD` · WASM · VM) Double-Double 런타임을 탑재하고, `std/math.sn`(`f64_exp` Horner 상수항 복구 등) IEEE-754 경계값, AVX2 AutoVec, 백엔드 레지스터·프론트엔드 동적 버퍼를 전면 교정했습니다.',
                  en: 'Added 34-digit _f128 & scientific literals, zero-heap #[value] F128 operator/Display overloading across 5 targets (x64 FMA3/SSE2, ARM64 FMADD, WASM, VM), fixed IEEE-754 std/math.sn edge cases (including f64_exp Horner constant term), and hardened AVX2 AutoVec, backend spilling, and frontend sbuf_* buffers.'
                }
              },
              {
                lead: { ko: 'Track B & C — SMT 2.0/보안 하드닝 · 69/69 크로스플랫폼 `std/` 무스텁 완성', en: 'Track B & C — SMT 2.0 & Security Hardening + 69/69 Cross-Platform `std/` Zero-Stub Parity' },
                text: {
                  ko: 'SMT 2.0 `f64 /`·`#[total]` 종료성 검사와 `Secret`/`Tainted` 이펙트 우회 차단을 강화하고 `sn-sec v9.1.0` 및 `fmt`/`lint`/`lsp`/`dwarf`를 하드닝했습니다. WASAPI/CoreAudio/ALSA 오디오와 X11/Cocoa/Win32 UI 스텁을 제거하고 혼합 정수+실수 FFI(`dll_call_i2f1`/`dll_call_i2f64`), Linux Seccomp-BPF `24`/`26` 확장, 표준 `FNV-64`(`0xCBF29CE484222325`) + RFC 8032 Ed25519 재서명을 완료해 69/69 `std/*.sn` 엄격 검증·린트 0경고를 달성했습니다.',
                  en: 'Hardened SMT 2.0 division/termination checks, Secret/Tainted effect enforcement, sn-sec v9.1.0, and fmt/lint/lsp/dwarf. Eliminated WASAPI/CoreAudio/ALSA audio & X11/Cocoa/Win32 UI stubs, added mixed int+float FFI (dll_call_i2f1/dll_call_i2f64), expanded Linux Seccomp-BPF filters (24/26), standardized FNV-64 with RFC 8032 Ed25519 verification, and achieved 69/69 std/*.sn strict verify + 0-warning lint.'
                }
              },
              {
                lead: { ko: 'Track D — 브라우저 WASM `v9.1` 패리티 · Rust Dual-TCB 실수 MIR · `std/` v9.0 현대화', en: 'Track D — Browser WASM `v9.1` Parity, Rust Dual-TCB Float MIR & `std/` v9.0 Modernization' },
                text: {
                  ko: '브라우저 WASM Playground(`585,560 B`, 0 외부크레이트)에 1급 튜플·패턴 매칭 2.0·연산자/`Display` 오버로딩·1급 `String`·`FnMut`·`Iterator`·106-bit `F128`을 탑재하고(`23/23` PASS), Rust Dual-TCB 전 크레이트에 네이티브 `f64` MIR을 추가(`35/35` 괴리 0)했으며 `std/float`·`std/iter`·`std/slice`·`std/str`·`std/option`·`std/result`를 v9.0 값 타입 기준으로 현대화했습니다.',
                  en: 'Delivered full v9.0/v9.1 feature parity in the 0-crate Browser WASM Playground (585,560 B, 23/23 tests PASS: tuples, Pattern 2.0, operators/Display, String, FnMut, Iterator, 106-bit F128), added native f64 MIR across all Rust Dual-TCB crates (35/35 Dual-Verify, 0 divergences), and modernized std/float, iter, slice, str, option, and result with zero-heap #[value] types.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'v9-0-1',
        title: { ko: 'v9.0.1 — 실전 GUI & 컴파일러 5대 버그 패치 (BUG-01 ~ BUG-05)', en: 'v9.0.1 — Production GUI & Compiler 5-Bug Patch (BUG-01 ~ BUG-05)' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'BUG-01 (`selfhost/snc_clos_str.sn`) — >4KB 문자열 리터럴 힙 오염(`0xC0000374`) 수정', en: 'BUG-01 (`selfhost/snc_clos_str.sn`) — Fixed >4KB String Literal Heap Corruption (`0xC0000374`)' },
                text: {
                  ko: '`cur_buf`, `lb`/`rb`, `seg_buf`, `nb`, `abuf` 고정 4096B 버퍼를 입력 슬라이스 비례 동적 할당 + 자동 확장(grow)으로 교체해 `str` 파라미터/메서드와 대형 문자열 리터럴 공존 시 크래시를 제거했습니다.',
                  en: 'Replaced fixed 4096B/2048B buffers with dynamic slice-proportional allocation + auto-grow so >4KB string literals compile safely alongside `str` parameters and methods.'
                }
              },
              {
                lead: { ko: 'BUG-02 & BUG-03 (`std/ui_dom.sn`, `std/ui_layout.sn`) — 마우스 휠 스크롤 클램프 & `flex-1` 내부 `w-full` Pass 2 재계산', en: 'BUG-02 & BUG-03 (`std/ui_dom.sn`, `std/ui_layout.sn`) — Wheel Scroll Clamping & `flex-1` `w-full` Pass 2 Re-Resolution' },
                text: {
                  ko: '루트(`tgt=0`)·`overflow:hidden` 무단 스크롤을 제거하고 `overflow:auto|scroll`의 실제 콘텐츠 초과량(`max(content_h - inner_h, 0)`)으로 클램프·버블링하며, `flex-1 + padding` 내부의 `w-full`(`100%`) 자식이 우측 경계를 넘지 않도록 Pass 1/Pass 2 퍼센트 치수 처리를 보강했습니다.',
                  en: 'Removed root/overflow-hidden wheel fallback, clamped scrolling to real `overflow:auto|scroll` content height with bubbling, and fixed Pass 1/Pass 2 percentage width calculation inside `flex-1 + padding` containers.'
                }
              },
              {
                lead: { ko: 'BUG-04 & BUG-05 (`std/ui_css.sn`, `std/ui_dom.sn`, `std/ui_input.sn`) — `border` 공백 `rgba(...)` 파싱 & `<input type="text">` UTF-8 커서 편집', en: 'BUG-04 & BUG-05 (`std/ui_css.sn`, `std/ui_dom.sn`, `std/ui_input.sn`) — `border` `rgba(...)` Parsing & `<input type="text">` Caret Editing' },
                text: {
                  ko: '`border: 1px solid rgba(255, 255, 255, 0.10)`처럼 공백 포함 함수형 색상을 괄호 깊이 추적으로 정확 파싱하고, 내장 `<input type="text">`에 `←`/`→`/`Home`/`End`/`Delete`/`Ctrl+A`·마우스 클릭 커서 이동·가로 스크롤·캐럿/선택 렌더링을 추가했습니다.',
                  en: 'Tracked parenthesis depth in `border` shorthand parsing for spaced `rgba(...)` colors, and added full UTF-8 caret navigation (`Left`/`Right`/`Home`/`End`/`Delete`/`Ctrl+A`, click hit-testing, horizontal scroll, caret/selection rendering) to built-in text inputs.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'v9-0-0',
        title: { ko: 'v9.0.0 (5 MiB Frontier) — 값 타입 · 패턴 2.0 · 트레이트/연산자 · SMT 2.0 · -j 병렬 · DWARF5/PDB · snc lint · LSP 3.0', en: 'v9.0.0 (5 MiB Frontier) — Value Types, Pattern 2.0, Traits/Ops, SMT 2.0, -j Parallel, DWARF5/PDB, snc lint & LSP 3.0' },
        blocks: [
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: 'v9.0.0 (5 MiB Frontier) — 2.18 MiB 단일 바이너리 · 2.82 MiB 여유', en: 'v9.0.0 (5 MiB Frontier) — 2.18 MiB Single Binary (2.82 MiB Headroom)' },
            body: {
              ko: '5 MiB 상한 내에서 현대 시스템 언어의 핵심 인체공학(값 타입 `struct`/`enum`/`Vec<T>`, 1급 튜플 & 패턴 매칭 2.0, 트레이트 기본 메서드·연산자 오버로딩·`Iterator`, 64-캡처 `FnMut`·`String`, 통합 HIR·`#[packed]`)과 엔터프라이즈 툴체인(0-Shell `-j N` 병렬 실행, `b7` 함수 단위 증분 SMT 캐시, SMT 2.0 옥타곤·자동 루프 불변식, 네이티브 DWARF v5/MSF 7.0 PDB, `snc lint`, 워크스페이스 LSP 3.0)을 모두 단일 `2.18 MiB` 바이너리에 통합했습니다.',
              en: 'Unites full modern systems-language ergonomics (value structs/enums/Vec<T>, first-class tuples & Pattern Matching 2.0, default trait methods/operator overloading/Iterator, 64-capture FnMut & String, unified HIR & #[packed]) with enterprise tooling (zero-shell -j parallel CLI, b7 per-function SMT cache, SMT 2.0 Octagon + auto loop invariants, native DWARF v5 / MSF 7.0 PDB, snc lint, and Workspace LSP 3.0) inside one 2.18 MiB binary.'
            }
          },
          {
            kind: 'metrics',
            items: [
              { label: { ko: '단일 바이너리', en: 'Single Binary' }, value: '2.18 MiB', detail: { ko: '2,289,152 B · 5 MiB 상한 대비 2.82 MiB 여유', en: '2,289,152 B · 2.82 MiB under 5 MiB cap' }, accent: 'amber' },
              { label: { ko: 'Micro-TCB 감사', en: 'Micro-TCB Audit' }, value: '1,372 fns', detail: { ko: 'unsafe 0 · smt 0 · O3 폴백 0', en: '0 unsafe · 0 smt · 0 O3 fallbacks' }, accent: 'green' },
              { label: { ko: 'CI VM & 스냅샷', en: 'CI VM & Dual-Verify' }, value: '98 VM / 0 괴리', detail: { ko: '102/102 AOT · 68/68 Rust · 35/35 Dual', en: '102/102 AOT · 68/68 Rust · 35/35 Dual' }, accent: 'blue' },
              { label: { ko: '10계층 보안 감사', en: '10-Layer Security' }, value: '10/10 PASS', detail: { ko: 'sn-sec 208소스 0건 · Fuzz 350/350', en: 'sn-sec 208 srcs 0 · 350/350 fuzz' }, accent: 'green' }
            ]
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '언어 핵심 도약 (값 타입 · 패턴 2.0/튜플 · 트레이트 기본 메서드/연산자/Iterator · 64-캡처 FnMut/String · 통합 HIR & #[packed])', en: 'Core Language Leap (Value Types, Pattern 2.0/Tuples, Trait Defaults/Ops/Iterator, 64-Capture FnMut/String, Unified HIR & #[packed])' },
                text: {
                  ko: '컴파일러 테이블 8배 확장, `stack_alloc`/`__ptr_cast` 기반 값 `struct`/`enum`/`Vec<T>`/`ValOption`/`ValResult`, 1급 튜플(`.0`/`.1`·구조 분해)·OR/범위/가드 패턴 매칭 2.0, `Add`/`Sub`/`Mul`/`Div`/`Eq`/`Ord`/`Display`/`Iterator` 오버로딩, 64-캡처 가변 `FnMut` 클로저 & 1급 `String`, 식 위치 `if`/`match` + 중첩 `f"..."`, `#[packed]` + `size_of`/`align_of`/`packed_size_of`를 x64/ARM64/WASM/VM 전역에 구현했습니다.',
                  en: 'Expanded compiler tables 8x and shipped stack-allocated value structs/enums/Vec<T>/ValOption/ValResult, first-class tuples & Pattern Matching 2.0 (OR/range/guard/nested), default trait methods + operator/Display/Iterator overloading, 64-capture FnMut closures & String, expression if/match + nested f"...", and #[packed] layout intrinsics across x64/ARM64/WASM/VM.'
                }
              },
              {
                lead: { ko: '0-Shell 병렬 CLI (`-j N`) & `b7` 함수 단위 증분 SMT 캐시', en: 'Zero-Shell Parallel CLI (`-j N`) & `b7` Per-Function SMT Cache' },
                text: {
                  ko: 'Windows `CreateProcessW`·POSIX `fork+execvp` 네이티브 워커 풀(셸 호출 0회)로 `snc check/test/build -j N`을 결정론 출력 순서와 PID/ASLR 솔트로 병렬 실행하며, `b7` 함수 단위 SHA-256 캐시(`snc verify --incremental`)로 수정된 함수만 재검증합니다.',
                  en: 'Native Windows CreateProcessW & POSIX fork+execvp worker pools (zero shell invocation) execute `snc check/test/build -j N` with deterministic log replay and PID/ASLR-salted temps, while `b7` function-level SHA-256 caching re-verifies only edited functions.'
                }
              },
              {
                lead: { ko: 'SMT 2.0 · 네이티브 DWARF v5 / MSF 7.0 PDB · `snc lint` · 워크스페이스 LSP 3.0', en: 'SMT 2.0, Native DWARF v5 / MSF 7.0 PDB, `snc lint` & Workspace LSP 3.0' },
                text: {
                  ko: '128-간선 5-Hop 차분 그래프 + 옥타곤 합 제약(`x + y <= c`) + 2-Pass 자동 루프 불변식 추론 + 증명 기반 BCE를 탑재했고, DWARF v5(`DW_TAG_structure_type`/`DW_OP_fbreg`) + MSF 7.0 PDB(`TPI`/`S_REGREL32`) + CodeView v2를 직접 방출합니다. `snc fmt` 최상위 `use` 정렬, `snc lint`(`L01`–`L05`, `--fix`, `--json`, `--deny-warnings`), 그리고 `signatureHelp`·`semanticTokens/full`·64문서 형제 `use` 자동 색인·실행 가능 `WorkspaceEdit` Quick Fix를 포함한 LSP 3.0을 완성했습니다.',
                  en: 'Upgraded SMT to 128-edge 5-hop Difference Graph + Octagon sum constraints + 2-pass automatic loop-invariant inference + proof-guided BCE; emitted native DWARF v5 (DW_TAG_structure_type/DW_OP_fbreg), MSF 7.0 PDB (TPI/S_REGREL32), and CodeView v2; added top-level `use` sorting in `snc fmt`, `snc lint` (L01–L05, --fix, --json, --deny-warnings), and Workspace LSP 3.0 (signatureHelp, semanticTokens/full, 64-doc sibling auto-indexer, executable WorkspaceEdit Quick Fixes).'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'v8-0-0',
        title: { ko: 'v8.0.0 Final LTS — 공식 기능 완결 & 장기 유지보수 동결', en: 'v8.0.0 Final LTS — Official Feature Complete & LTS Freeze' },
        blocks: [
          {
            kind: 'callout',
            tone: 'info',
            title: { ko: 'v8.0.0 Final LTS — Feature Complete / Maintenance Mode', en: 'v8.0.0 Final LTS — Feature Complete / Maintenance Mode' },
            body: {
              ko: 'Synapse Lang v8.0.0은 언어 문법·타입 시스템·69개 표준 라이브러리·포매터(`snc fmt`)·초경량 컨테이너(`snc box`)·이중 검증 커널을 완결한 공식 최종 LTS입니다. 이후 `v8.0.x`는 버그 수정·보안 패치·OS 호환성 유지에만 집중합니다.',
              en: 'Synapse Lang v8.0.0 is the official feature-complete Long-Term Support milestone. Language syntax, type system, 69 stdlib modules, `snc fmt`, `snc box`, and the dual-verified Micro-TCB are frozen; future `v8.0.x` updates are strictly maintenance and security patches.'
            }
          },
          {
            kind: 'metrics',
            items: [
              { label: { ko: '단일 바이너리', en: 'Single Binary' }, value: '1.84 MiB', detail: { ko: '1,927,680 B · v7.0 대비 -251 KB!', en: '1,927,680 B · -251 KB vs v7.0!' }, accent: 'amber' },
              { label: { ko: 'Micro-TCB 감사', en: 'Micro-TCB Audit' }, value: '1,214 fns', detail: { ko: 'unsafe 0 · smt 0 · 0 괴리', en: '0 unsafe · 0 smt · 0 divergences' }, accent: 'green' },
              { label: { ko: '표준 라이브러리', en: 'Stdlib Catalog' }, value: '69 std/*', detail: { ko: '+ std.container · 0B 미사용 블로트', en: '+ std.container · 0B unused bloat' }, accent: 'blue' },
              { label: { ko: '10계층 보안 감사', en: '10-Layer Security' }, value: '10/10 PASS', detail: { ko: 'sn-sec 0건 · Fuzz 350/350', en: 'sn-sec 0 · 350/350 fuzz' }, accent: 'green' }
            ]
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'Track A 최종 갭 해소 (-251 KB 경량화 · ARM64 RAII · 0-Shell HTTPS · WASM v8 패리티)', en: 'Track A Final Gap Closure (-251 KB Relief, ARM64 RAII, 0-Shell HTTPS, WASM v8 Parity)' },
                text: {
                  ko: '선형 스캔 스필 슬롯 컬러링과 콜드 인라이닝 예산으로 모든 v8.0 기능을 탑재하고도 `snc.exe`를 `1.84 MiB`(-251 KB), ARM64 바이너리를 -406 KB 경량화했습니다. ARM64/x64 SSA·레거시 `-O1`·VM 전역의 비-진입블록 `let own` RAII(`E129` 완전 해소), `libcurl`+`fmemopen` 0-Shell `std.https_posix`, 그리고 `458,608 B` 0-외부크레이트 브라우저 WASM `v8.0` 패리티(`E102`/`E103`/`E104`/`f"..."`/`if let`)를 달성했습니다.',
                  en: 'Linear-scan spill-slot coloring & cold-path inline budgets shrank `snc.exe` to `1.84 MiB` (-251 KB) and ARM64 binaries by -406 KB even with all v8.0 features. Eliminated `E129` non-entry `let own` RAII across ARM64/x64 SSA, `-O1`, and VM, rewrote `std.https_posix` to 0-shell `libcurl`+`fmemopen`, and synced the 0-dep `458,608 B` browser WASM playground to v8.0 (`E102`–`E104`, `f"..."`, `if let`).'
                }
              },
              {
                lead: { ko: 'Track B-1/B-2 DX & 제네릭 컬렉션 (`f"..."` · 일반화 `if let` · `Vec<T>`/`Map<K, V>`/`Option<T>`/`Result<T, E>`)', en: 'Track B-1/B-2 DX & Generic Collections (`f"..."`, Generalized `if let`, `Vec<T>`/`Map<K, V>`/`Option<T>`/`Result<T, E>`)' },
                text: {
                  ko: '타입 인식 `f"..."` 문자열 보간(`:s/:d/:x/:b/:f/:.N`, `{{`/`}}`, `Secret<T>` `E82` 차단 · 0-누수 RAII)과 임의/제네릭 `Enum::Variant(...)` `if let`/`else if let`/`while let`을 도입하고, 제로-박싱 `Vec<T>`, `Map<K, V>`, `Option<T>`, `Result<T, E>`를 기존 API 100% 하위 호환·미사용 0B 블로트로 통합했습니다.',
                  en: 'Added type-aware `f"..."` interpolation (`Secret<T>` blocked via `E82`, 0-leak RAII), generalized `if let`/`while let` for arbitrary/generic enums, and zero-boxing generic `Vec<T>`, `Map<K, V>`, `Option<T>`, `Result<T, E>` with 100% backward compatibility and 0B unused bloat.'
                }
              },
              {
                lead: { ko: 'Track B-3/B-4 공식 포매터 (`snc fmt` + LSP) & 초경량 네이티브 컨테이너 (`std.container` + `snc box`)', en: 'Track B-3/B-4 Official Formatter (`snc fmt` + LSP) & Native Container (`std.container` + `snc box`)' },
                text: {
                  ko: '주석·제네릭·수명을 100% 보존하는 멱등 Fail-Closed 포매터 `snc fmt`와 LSP `textDocument/formatting`(VS Code/Open VSX `Shift+Alt+F`)을 내장했고, Docker 없이 Linux `unshare`/`setrlimit`/`seccomp-bpf`/`execve`(0-Shell)와 Windows Job Object(`JOB_MEMORY`/`ACTIVE_PROCESS`/`KILL_ON_CLOSE`/타임아웃 회수) 및 전 OS 공통 VM 샌드박스를 제공하는 `std.container` + `snc box`를 완성했습니다.',
                  en: 'Embedded the deterministic, idempotent, fail-closed `snc fmt` formatter + LSP `textDocument/formatting`, plus zero-Docker `std.container` + `snc box` isolation over Linux `unshare`/`setrlimit`/`seccomp-bpf`/`execve`, Windows Job Objects, and cross-OS VM sandboxes.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'v7-0-0',
        title: { ko: 'v7.0.0 — Track C 완성 (제네릭 v2 · 수명 \'a · 0-Leak dyn Trait · 68 std/* · Dual-Verifier)', en: 'v7.0.0 — Track C Complete (Generics v2, \'a Lifetimes, 0-Leak dyn Trait, 68 Stdlib, Dual-Verifier)' },
        blocks: [
          {
            kind: 'metrics',
            items: [
              { label: { ko: '단일 바이너리', en: 'Single Binary' }, value: '2.08 MiB', detail: { ko: '2,179,072 B · 3-Stage 고정점', en: '2,179,072 B · 3-stage fixed point' }, accent: 'amber' },
              { label: { ko: 'Micro-TCB 감사', en: 'Micro-TCB Audit' }, value: '1,158 fns', detail: { ko: 'unsafe 0 · smt 0 · 0 괴리', en: '0 unsafe · 0 smt · 0 divergences' }, accent: 'green' },
              { label: { ko: '표준 라이브러리', en: 'Stdlib Catalog' }, value: '68 std/*', detail: { ko: '+ dsp_ui · 총 1,187 공개 API', en: '+ dsp_ui · 1,187 public APIs' }, accent: 'blue' },
              { label: { ko: '10계층 보안 감사', en: '10-Layer Security' }, value: '10/10 PASS', detail: { ko: 'sn-sec 0건 · Fuzz 0실패', en: 'sn-sec 0 · 0 fuzz failures' }, accent: 'green' }
            ]
          },
          {
            kind: 'list',
            items: [
              {
                lead: { ko: 'Track C-1 타입 시스템 (`E102`–`E104`)', en: 'Track C-1 Type System (`E102`–`E104`)' },
                text: {
                  ko: '다중 패스 제네릭 v2(중첩 제네릭 구조체·메서드 제네릭·모듈 간 단형화·`where T: Trait` 바운드 검증 `E102`), 명시적 수명 `\'a` outlives 검사기(`E103`), 트레이트 계약(인자 수·반환형·이펙트 부분집합) 엄격 검증 및 0-Leak 정적 타입 태그 `dyn Trait`(`E104`)을 도입했습니다.',
                  en: 'Added multi-pass Generics v2 (nested generic structs, method generics, cross-module monomorphization, `where T: Trait` bounds `E102`), explicit `\'a` lifetime outlives checking (`E103`), and strict Trait contracts with 0-leak static type-tag `dyn Trait` (`E104`).'
                }
              },
              {
                lead: { ko: 'Track C-2 실전 생태계 (신규 4모듈 · 오디오 · 비윈도우 GUI)', en: 'Track C-2 Ecosystem (4 New Modules, Audio & Non-Windows GUI)' },
                text: {
                  ko: '`std.regex`(ReDoS 차단 O(n·m) Thompson NFA), `std.time`(고해상도 시계·ISO-8601), `std.fs_ext`(경로 탈출 차단 `fs_safe_join`·재귀 조작), `std.sqlite`(동적 `sqlite3` 드라이버·Prepared Statement·`SqlRow` 바인딩) 4개 모듈을 신설해 총 68모듈을 완성했습니다. 또한 WASAPI/CoreAudio/ALSA 크로스플랫폼 오디오 스트림과 macOS Cocoa+CoreText, Linux Wayland/X11+FreeType, CSS `rgb/rgba/hsl/hsla`, 인라인 `<svg>`, 마우스 휠 라우팅을 추가했습니다.',
                  en: 'Shipped `std.regex` (ReDoS-proof Thompson NFA), `std.time` (monotonic/ISO-8601), `std.fs_ext` (`fs_safe_join` + recursive ops), and `std.sqlite` (parameterized statements + `SqlRow`) bringing stdlib to 68 modules, alongside WASAPI/CoreAudio/ALSA audio streams and macOS Cocoa+CoreText / Linux Wayland·X11+FreeType / `<svg>` GUI.'
                }
              },
              {
                lead: { ko: 'Track C-3 이중 구현 검증 (`.snmir` v2 & `dual_verify.py`)', en: 'Track C-3 Dual-Implementation Verification (`.snmir` v2)' },
                text: {
                  ko: '0-외부 크레이트 Rust 참조 Micro-TCB(`sn-core` 352줄)를 `v7.0`으로 동기화하고 `snc verify --emit-snmir <out.snmir>` 브리지와 `scripts/dual_verify.py`(35케이스 · 31 `.snmir` v2 SHA-256 왕복 · 1바이트 변조 봉인 차단 · 0 괴리)를 CI 필수 게이트로 통합했습니다.',
                  en: 'Synchronized the 0-external-crate Rust reference Micro-TCB (`sn-core` 352 lines) to v7.0 and integrated `snc verify --emit-snmir` + `scripts/dual_verify.py` (35 cases, 31 SHA-256 `.snmir` v2 round-trips, tamper-seal rejection, 0 divergences) into CI.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'v6-timeline',
        title: { ko: 'v6.0 – v6.4 핵심 진화 요약', en: 'v6.0 – v6.4 Milestone Summary' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '버전', en: 'Version' } },
              { label: { ko: '핵심 도약', en: 'Key Breakthroughs' } },
              { label: { ko: '검증 지표', en: 'Verified Metrics' } }
            ],
            rows: [
              ['`v6.4.0`', { ko: 'WASM Import/`call_indirect` + WASI Preview 2 WIT/ESM 바인드젠 · DWARF v5 / PDB MSF 7.0 / 라이브 DAP 브레이크포인트 · 실기 Apple Silicon 2-Stage 고정점', en: 'WASM Import/`call_indirect` + WASI WIT/ESM bindgen, DWARF5/PDB/live DAP, real Apple Silicon 2-stage fixed point' }, '1.98 MiB · 1,095 fns · 64 std'],
              ['`v6.3.0`', { ko: '대수적 이펙트 v2(16파라미터·f64/Secret 보존) · ARM64 `ET_DYN` PIE + `ADRP+ADD` · Frozen Island 정적+런타임 읽기전용 트랩(115) · 컨테이너 정보흐름 감사', en: 'Algebraic Effects v2, ARM64 `ET_DYN` PIE, Frozen Island RO traps (115), container secret/taint audit' }, '2.08 MiB · 1,067 fns'],
              ['`v6.2.0`', { ko: '재개 가능한 1급 대수적 이펙트(`E97`–`E99`) · 내장 VM `const fn` CTFE(`E100`–`E101`) · `quick-specialize`(8.75×) · 순수 `.sn` 보안 감사기 `sn-sec` 신설', en: 'Resumable Algebraic Effects (`E97`–`E99`), VM `const fn` CTFE (`E100`–`E101`), `quick-specialize`, pure `.sn` `sn-sec`' }, '2.04 MiB · 1,045 fns'],
              ['`v6.1.0`', { ko: '4-Wide `f64` SLP · SESE 소형 언롤 · 루프 필링 · XMM Remat 폴딩으로 `fannkuch-redux`(147.7ms)와 `n-body`(170.5ms) 모두에서 `rustc -O3` 추월', en: '4-Wide `f64` SLP, SESE unroll, loop peeling, XMM remat beating `rustc -O3` on both `fannkuch-redux` & `n-body`' }, '1.99 MiB · 0-VEX SSE2'],
              ['`v6.0.0`', { ko: 'O3 Translation Validation(폴백 0) · `Secret<T>` 상수-시간 타이밍 감사(`E88`/`--check-ct`) · 증명 기반 BCE · `std.verify` 모델 체커 · 시드 VM', en: 'O3 Translation Validation (0 fallbacks), `Secret<T>` CT checking (`E88`), proof-guided BCE, `std.verify` model checker' }, '1,000 fns · smt=0'],
              ['`v5.4–5.5`', { ko: 'SNN v5.0(`std.snn_jev`/`md`/`deep` Int8 희소 `.snqs`) · Ed25519 서명 · `prop_*` PBT · RAII `provide`/`scope` · `#[derive(Json, Cli, SqlRow)]`', en: 'SNN v5.0 (`SNJV`/`MDW`), Ed25519 signing, `prop_*` PBT, RAII `provide`/`scope`, `#[derive(Json, Cli, SqlRow)]`' }, '941 fns · 62 std']
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'security-dual-verifier',
    category: 'compiler',
    badge: { ko: '보안 아키텍처 · sn-sec · .snmir v2', en: 'Security · sn-sec & .snmir v2' },
    title: {
      ko: '순수 .sn 보안 감사기(sn-sec) & Dual-Implementation 검증 (.snmir v2)',
      en: 'Pure .sn Security Scanner (sn-sec) & Dual-Implementation Verification (.snmir v2)'
    },
    summary: {
      ko: '셀프호스팅 컴파일러(snc)와 352줄 독립 Rust Micro-TCB(sn-core)가 SHA-256 변조 봉인 `.snmir` v2로 상호 교차 검증하는 이중 구현 신뢰 모델과, 10계층 보안 감사 파이프라인을 설명합니다.',
      en: 'Architecture of Synapse Lang’s dual-implementation verification trust model (self-hosted snc cross-checked against 352-line 0-dep Rust sn-core via SHA-256 sealed `.snmir` v2) and the 10-layer security audit pipeline.'
    },
    keywords: [
      'security',
      'sn-sec',
      'snmir',
      'dual_verify',
      'micro-tcb',
      'sn-core',
      'sarif',
      'slsa',
      'audit',
      '보안',
      '이중 검증'
    ],
    sections: [
      {
        id: 'dual-verifier-architecture',
        title: { ko: '왜 이중 구현 검증(Dual-Implementation Verification)인가?', en: 'Why Dual-Implementation Verification?' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '셀프호스팅 컴파일러가 자기 자신을 검증할 때 가장 어려운 신뢰 문제는 "검증기와 코드젠이 같은 언어·같은 구현체 안에 있어 공통 버그가 숨어들 수 있다"는 점입니다. Synapse Lang `v7.0.0`은 이 문제를 독립 이중 구현 교차 검증으로 해결합니다. 셀프호스팅 `snc`가 `snc verify --emit-snmir <out.snmir>`로 SHA-256 해시가 봉인된 IR 스냅샷(`.snmir` v2)을 방출하면, 외부 크레이트가 0개인 352줄짜리 독립 Rust 검증 커널(`sn-core`)이 동일한 계약·이펙트·소유권·정보흐름 규칙을 별도 구현으로 재검증합니다.',
              en: 'A classic trust challenge for self-hosting compilers is shared-bug correlation between the compiler and its own verifier. Synapse Lang v7.0.0 mitigates this with dual-implementation verification: self-hosted `snc` emits a SHA-256 tamper-sealed `.snmir` v2 snapshot via `snc verify --emit-snmir`, and an independent 352-line, zero-external-crate Rust kernel (`sn-core`) re-checks the exact same contracts, effects, ownership, and taint/secret rules.'
            }
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'dual_verify_cli.ps1',
            code: `# 1) 셀프호스팅 snc로 엄격 검증 + SHA-256 봉인 .snmir v2 방출
snc verify app.sn --strict --forbid-unsafe --emit-snmir build\\app.snmir

# 2) 독립 Rust Micro-TCB 커널(sn-core, 352줄, 0-dep)로 .snmir v2 교차 검증
cargo run --release -p sn-cli -- verify-mir build\\app.snmir --forbid-unsafe

# 3) CI 공식 교차 검증 스위트 실행 (35케이스 + 31 왕복 + 1바이트 변조 차단 + 4 stdlib)
python scripts\\dual_verify.py
# -> [dual_verify] PASSED | cases=35 (16 pos + 19 neg) | snmir_v2_roundtrips=31 | tamper_seal=OK | stdlib=4 | divergences=0`
          }
        ]
      },
      {
        id: 'sn-sec-scanner',
        title: { ko: '0-Dep 순수 .sn 보안 감사기 (`sn-sec`) & SARIF 2.1.0', en: 'Zero-Dep Pure .sn Security Scanner (`sn-sec`) & SARIF 2.1.0' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`sn-sec`은 0-FFI / 0-unsafe 순수 Synapse 코드로 작성된 ~55 KiB 독립 보안 스캐너입니다. 소스 코드 정적 분석뿐 아니라 컴파일된 바이너리(PE64 ASLR/DEP/W^X, ELF64 `ET_DYN` PIE/`PT_GNU_STACK` NX, Mach-O 64 W^X/PIE/CodeSignature, WASM Linear Memory, `.snb` v5 바이트코드)의 하드닝 헤더까지 직접 검증하며 GitHub Code Scanning 호환 SARIF 2.1.0 리포트를 생성합니다.',
              en: '`sn-sec` is a ~55 KiB pure-Synapse (0-FFI, 0-unsafe) security scanner. Beyond static source rules, it directly audits compiled binaries (PE64 ASLR/DEP/W^X, ELF64 PIE/NX, Mach-O W^X/PIE/CodeSig, WASM, `.snb` v5 bytecode) and exports GitHub Code Scanning SARIF 2.1.0 reports.'
            }
          },
          {
            kind: 'code',
            lang: 'bash',
            filename: 'sn_sec_audit.sh',
            code: `# 프로젝트 소스 + 빌드 산출물 통합 보안 스캔 & SARIF 2.1.0 출력
sn-sec src/ --bin build/app.exe --sarif reports/sn-sec.sarif --strict

# 10계층 전체 로컬 보안 감사 (내부 4계층 + 외부 6계층)
powershell -File scripts/sec_audit.ps1 -Strict -FuzzCases 100`
          }
        ]
      },
      {
        id: 'ten-layer-audit',
        title: { ko: '10계층 방어적 보안 감사 매트릭스 (`sec_audit.ps1`)', en: '10-Layer Defensive Security Audit Matrix (`sec_audit.ps1`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '계층', en: 'Layer' } },
              { label: { ko: '도구 / 검증 대상', en: 'Tool & Scope' } },
              { label: { ko: 'v9.1.0 통과 기준', en: 'v9.1.0 Pass Gate' } }
            ],
            rows: [
              ['1–2. 내부 정적 검증', '`snc verify --strict --forbid-unsafe` · `sn-sec`', { ko: '1,442 fns `smt=0` · 69/69 `std/` 0경고 · 전체 소스+바이너리 오류 0건', en: '1,442 fns `smt=0`, 69/69 `std/` 0 warnings, 0 errors across all sources + bins' }],
              ['3–4. 퍼징 · 품질 래칫', '`sec_fuzz.py`(4트랙) · `ratchet_gate.py`', { ko: '프론트엔드/VM 탈출/`.snb`/WASM 퍼징 0실패 · 0-VEX · 0B 블로트', en: '0 fuzz failures across 4 tracks · 0-VEX · 0 B unused bloat' }],
              ['5–6. 이중 검증 · 바이너리', '`dual_verify.py` · `pefile` · `wasm-tools` + `wasmtime`', { ko: '`.snmir` v2 35케이스 괴리 0 · PE `rwx=[] NX=True ASLR=True`', en: '0 dual-verifier divergences · PE `rwx=[] NX=True ASLR=True`' }],
              ['7–10. 공급망 · 시크릿', '`gitleaks` · `osv-scanner` · `cargo-audit/deny` · `bun audit` · SLSA 고정 시드', { ko: '전체 Git 이력 시크릿 0건 · 취약점 0건 · 외부 크레이트 0개', en: '0 git secret leaks · 0 CVEs · 0 external Rust crates · SLSA pinned seed' }]
            ]
          }
        ]
      }
    ]
  }
];
