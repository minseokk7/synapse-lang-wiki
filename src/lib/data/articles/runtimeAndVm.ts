import type { WikiArticle } from '../../types/wiki';

export const RUNTIME_AND_VM_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'own-island',
    category: 'runtime',
    badge: { ko: '메모리 아키텍처 · 5계층 API', en: 'Memory Architecture & 5-Tier API' },
    title: {
      ko: 'OWN-ISLAND 5계층 하이브리드 메모리 완전 레퍼런스',
      en: 'Complete Reference: OWN-ISLAND 5-Tier Hybrid Memory'
    },
    summary: {
      ko: '단일 RC나 전역 STW GC 대신 워크로드 수명 특성에 맞춰 5개 계층(FBIP · Owned Island · Side-Bitmap Micro-GC · 이종 GC 도메인 · Frozen Island)을 조합하는 메모리 모델과 `std.island` 전체 API·필수 `effects`를 정리합니다.',
      en: 'Complete guide to Synapse Lang’s 5-tier memory architecture — FBIP, Owned Island, Headerless Side-Bitmap Micro-GC, Heterogeneous GC Domain, and Frozen Island — with full `std.island` API signatures and required `effects`.'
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
      'gcdom',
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
              ko: '모든 프로그램의 객체는 단일 회수 전략에 억지로 맞출 필요가 없습니다. Synapse는 컴파일 타임의 소유권·이펙트·탈출 검증(`E90`~`E95`)과 런타임 `std/island.sn` + SSA 인라인 패스트패스를 결합하여, 핫 패스에서는 0바이트 오버헤드로 동작하고 순환 그래프가 꼭 필요한 지점만 `effects { gc }`로 격리합니다.',
              en: 'Not every object fits one reclamation strategy. Synapse pairs compile-time escape, freeze, and effect checks (`E90`–`E95`) with `std/island.sn` and SSA inline bump fast-paths, keeping hot paths at zero overhead while isolating cyclic graphs behind `effects { gc }`.'
            }
          },
          {
            kind: 'tierDiagram'
          }
        ]
      },
      {
        id: 'own-island-api-table',
        title: { ko: '`std.island` 계층별 핵심 API & 필수 `effects` 표', en: '`std.island` Tier-by-Tier API & Required `effects` Table' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '계층', en: 'Tier' } },
              { label: { ko: '함수 시그니처 (`use std.island;`)', en: 'Signature (`use std.island;`)' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: '역할', en: 'Role' } }
            ],
            rows: [
              ['Tier 1 (FBIP)', '`fbip_pool_new(elem_bytes, cap)` · `fbip_acquire(p)` · `fbip_reuse_inplace(p, ptr)` · `fbip_release(p, ptr)` · `fbip_pool_free(p)`', '`mem`', { ko: '고정 크기 노드의 제자리 재사용(Functional-But-In-Place) 풀', en: 'Fixed-size Functional-But-In-Place node reuse pool' }],
              ['Tier 2 (Island)', '`island_new(chunk_bytes)` · `island_alloc(isl, sz)` · `island_reset(isl)` · `island_set_limit(isl, max)` · `island_drop(isl)`', '`mem`', { ko: '청크 체인 범프 할당(`--release` 인라인 하강), O(1) 리셋/일괄 증발, OOM 한도 설정', en: 'Chunk-chained bump alloc (SSA-inlined in `--release`), O(1) reset/drop, OOM limit' }],
              ['Tier 2 통계/정리', '`island_register_finalizer(isl, kind, res)` · `island_stats_bytes/chunks/peak_bytes(isl)`', '`mem`', { ko: '아일랜드 해제 시 외부 리소스 파이널라이저 연결 및 메모리 계측', en: 'Attach external finalizers on drop and inspect memory stats' }],
              ['Tier 3A (`cslab`)', '`cslab_new(cap, elem_bytes)` · `cslab_alloc(s)` · `cslab_collect_budget(s, steps)` · `cslab_collect_full(s)` · `cslab_grow/shrink(s)`', '`mem, gc`', { ko: '0바이트 헤더 사이드-비트맵 동종 순환 Micro-GC (`E92` 강제)', en: '0-byte-header side-bitmap homogeneous cyclic Micro-GC (`E92` enforced)' }],
              ['Tier 3A 접근/핀', '`cslab_get_ptr(s, h)` · `cslab_pin(s, h)` · `cslab_unpin(s, h)` · `cslab_add_edge_field(s, fi)` · `cslab_set_edge(s, p, fi, c)` · `cslab_free(s)`', '`mem`', { ko: '64비트 세대 핸들 역참조, Multi-Pin 루트 고정, SATB 쓰기 장벽 엣지 갱신', en: '64-bit generational handle deref, multi-pin roots, SATB write-barrier edge update' }],
              ['Tier 3B (`gcdom`)', '`gcdom_alloc(dom, sid)` · `gcdom_collect_budget/full(dom)` · `gcdom_get_ptr/pin/unpin/set_edge(dom, ...)`', '`mem, gc` / `mem`', { ko: '최대 256종 이종 구조체 간 상호 순환(`A <-> B`) 통합 추적 도메인', en: 'Heterogeneous domain tracing cycles across up to 256 struct kinds' }],
              ['Tier 4 (Frozen)', '`island_freeze(isl)` / `freeze(isl)` · `island_share_clone(isl)` · `island_share_release(isl)`', '`mem`', { ko: '읽기 전용 동결(`E91`), 섬 헤더 1회 원자 RC 멀티스레드 제로-카피 공유', en: 'Freeze read-only (`E91`) with single atomic header RC for lock-free sharing' }]
            ]
          }
        ]
      },
      {
        id: 'tier2-ssa-fastpath',
        title: { ko: 'Tier 2 Owned Island & Tier 4 동결 공유 예제', en: 'Tier 2 Owned Island & Tier 4 Frozen Sharing Example' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`island_alloc(isl, sz)` 호출은 `--release` SSA-O3 백엔드에서 함수 호출 오버헤드 없이 3~4개 레지스터 명령의 인라인 범프 할당으로 직접 하강(lowering)됩니다. 청크가 가득 차거나 `island_freeze(isl)`로 동결되어 `cur == end`가 클램핑된 경우에만 느린 경로로 폴백해 동결 가드(`0` 반환)와 256 MB 기본 OOM 상한을 안전하게 강제합니다.',
              en: 'Under `--release` SSA-O3, `island_alloc(isl, sz)` lowers directly to a register-resident inline bump fast-path. Only chunk exhaustion or `island_freeze(isl)` (`cur == end` clamping) falls back to the slow path, enforcing the freeze guard and the 256 MB default OOM cap.'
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
    let node = island_alloc(isl, 16); // --release 에서 SSA 인라인 범프 할당
    assert(node != 0);
    mem_set_i64(node, 0, i * 3);
    sum = sum + mem_get_i64(node, 0);
    i = i + 1;
  }

  island_freeze(isl);        // Tier 4 동결: 이후 island_alloc(isl, ...) 시 E91 차단
  island_share_clone(isl);   // 타 스레드 공유용 원자 RC +1
  island_share_release(isl); // 공유 참조 반납
  island_share_release(isl); // 마지막 참조 해제 시 O(1) 청크 일괄 증발
  return sum;                // 6048
}`
          }
        ]
      },
      {
        id: 'tier3-side-bitmap-gc',
        title: { ko: 'Tier 3A/3B: Side-Bitmap Micro-GC 실전 사용 패턴', en: 'Tier 3A/3B: Side-Bitmap Micro-GC Usage Pattern' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '순환 그래프의 일부 노드만 동적으로 수거해야 할 때는 `cslab_new`로 0바이트 헤더 슬랩을 생성하고 `cslab_add_edge_field`로 자식 핸들 오프셋을 등록합니다. 살아 있어야 하는 루트 노드는 `cslab_pin`으로 고정하고, 엣지 변경 시 `cslab_set_edge`를 쓰면 점진적 SATB 쓰기 장벽이 자동으로 작동합니다.',
              en: 'When individual cyclic nodes must be reclaimed mid-flight, create a 0-byte-header slab with `cslab_new`, register handle field slots via `cslab_add_edge_field`, pin live roots with `cslab_pin`, and write edges through `cslab_set_edge` to maintain the incremental SATB barrier.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'tier3_cslab_cycle.sn',
            code: `use std.island;

pub fn demo_cyclic_gc() -> i64 effects { mem, gc } {
  // 슬롯당 16B: [0]=value, [1]=next_handle
  let s = cslab_new(64, 16);
  cslab_add_edge_field(s, 1);

  let ha = cslab_alloc(s);
  let hb = cslab_alloc(s);
  let h_garbage = cslab_alloc(s); // 루트 미고정 -> 수집 대상

  let pa = cslab_get_ptr(s, ha);
  let pb = cslab_get_ptr(s, hb);
  mem_set_i64(pa, 0, 10);
  mem_set_i64(pb, 0, 32);

  // 순환 간선 A <-> B 형성 후 A만 핀 고정
  cslab_set_edge(s, ha, 1, hb);
  cslab_set_edge(s, hb, 1, ha);
  cslab_pin(s, ha);

  cslab_collect_full(s); // h_garbage만 회수, A·B는 생존
  let live = cslab_live_count(s); // 2

  cslab_unpin(s, ha);
  cslab_free(s);
  return live;
}`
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
          },
          {
            kind: 'callout',
            tone: 'warning',
            title: { ko: 'OWN-ISLAND 실전 주의사항 (Gotchas)', en: 'OWN-ISLAND Practical Gotchas' },
            body: {
              ko: '① `island_new` 기본 OOM 상한은 256 MB이며 `island_set_limit(isl, max_bytes)`로 조정할 수 있습니다. 할당 한도 도달 시 `island_alloc`은 `0`을 반환하므로 항상 `!= 0`을 확인하세요. ② Tier 3 `cslab`에서 루트 노드를 `cslab_pin(s, h)`으로 고정하지 않은 채 `cslab_collect_full`을 호출하면 해당 노드가 수거됩니다. 사용 종료 시 `cslab_unpin` 후 `cslab_free`하세요. ③ Tier 4 `island_freeze(isl)` 후에는 모든 쓰기/할당이 금지(`E91`)되며, 소유 스레드 자체 참조까지 포함해 `island_share_release` 횟수가 `1 + island_share_clone` 횟수와 일치할 때 O(1) 일괄 해제됩니다.',
              en: '1) Always check `island_alloc(...) != 0` (256 MB default cap, configurable via `island_set_limit`). 2) Pin live roots with `cslab_pin` before `cslab_collect_full`, then `cslab_unpin` and `cslab_free`. 3) After `island_freeze`, total `island_share_release` calls must equal `1 + island_share_clone` calls to trigger O(1) bulk drop.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'vm-interpreter',
    category: 'runtime',
    badge: { ko: '프로덕션 VM · 샌드박스 · RPC', en: 'Production VM, Sandbox & RPC' },
    title: {
      ko: '프로덕션 바이트코드 VM 인터프리터 & AI 샌드박스',
      en: 'Production Bytecode VM Interpreter & AI Sandbox'
    },
    summary: {
      ko: '`snc`에 내장된 프로덕션 바이트코드 VM(`--vm`)의 O(1) 동적 힙 재활용, O(1) 꼬리 호출(TCO), 클로저·`extern "C"` FFI·SIMD, `.snb` 포터블 캐시, 격리 샌드박스(`--sandbox`) 전체 옵션·트랩 코드 및 `snc vm-rpc` JSON 프로토콜을 안내합니다.',
      en: 'Complete guide to `snc`’s built-in production bytecode VM (`--vm`): O(1) dynamic heap recycling, O(1) TCO, closures, `extern "C"` FFI, SIMD, `.snb` cache, `--sandbox` flags/trap codes, and `snc vm-rpc` JSON protocol.'
    },
    keywords: ['vm', 'interpreter', 'bytecode', 'snb', 'sandbox', 'leak-fail', 'eval', 'repl', 'vm-rpc', 'tco', '인터프리터', '샌드박스'],
    sections: [
      {
        id: 'dual-engine-design',
        title: { ko: 'AOT 컴파일러 vs 프로덕션 VM vs 샌드박스', en: 'AOT Compiler vs Production VM vs Sandbox' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse Lang은 동일 프런트엔드(`#[cfg]`, 매크로, OWN-ISLAND, `async`, 제네릭/`dyn Trait`, 소유권 검사)를 공유하는 두 개의 프로덕션 실행 엔진을 단일 `snc` 바이너리에 내장합니다. 일반 `--vm`은 장기 실행 스크립트·서비스·REPL·DAP를 위해 스텝 무제한과 512 MB 기본 힙·동적 확장을 제공하며, `--sandbox`는 비신뢰 코드와 AI 에이전트를 위해 엄격한 격리 정책을 강제합니다.',
              en: 'Synapse Lang embeds two production execution engines sharing one frontend inside `snc`. Normal `--vm` targets scripting, services, REPL, and live DAP with unlimited steps and dynamic heap recycling; `--sandbox` enforces strict quarantine for untrusted code and AI agents.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '항목', en: 'Capability' } },
              { label: { ko: 'AOT 네이티브 (`snc run` / `build`)', en: 'AOT Native (`snc run` / `build`)' } },
              { label: { ko: '프로덕션 VM (`--vm`)', en: 'Production VM (`--vm`)' } },
              { label: { ko: '샌드박스 VM (`--sandbox`)', en: 'Sandbox VM (`--sandbox`)' } }
            ],
            rows: [
              [
                { ko: '스텝 · 메모리 기본 한도', en: 'Default Steps & Memory' },
                { ko: 'OS 네이티브 무제한', en: 'Native OS unlimited' },
                { ko: '스텝 무제한 · 512 MB · 최대 100만 동시 객체 동적 확장', en: 'Unlimited steps · 512 MB · up to 1M live objects' },
                { ko: '2,000만 스텝 · 32 MB · 65K 격리 슬롯', en: '20M steps · 32 MB · 65K quarantined slots' }
              ],
              [
                { ko: '힙 조회 & 해제', en: 'Heap Lookup & Free' },
                { ko: '네이티브 7-클래스 슬랩 / OS 힙', en: 'Native slab / OS heap' },
                { ko: 'O(1) MRU + 오픈 어드레싱 해시 + 즉시 OS 해제·슬롯 재활용', en: 'O(1) MRU + open-addressing hash + real OS free & slot recycling' },
                { ko: '지연 해제 격리 (UAF 107 / Double-Free 108 / Leak 111 100% 탐지)', en: 'Delayed-free quarantine (100% UAF 107 / DF 108 / Leak 111 detection)' }
              ],
              [
                { ko: '허용 이펙트 기본값', en: 'Default Effect Mask' },
                { ko: '함수 선언 기반 정적 강제', en: 'Static per-function enforcement' },
                { ko: '전체 (`255`: `pure|io|fs_*|shell|ffi|mem|gc`)', en: 'All (`255`: `pure|io|fs_*|shell|ffi|mem|gc`)' },
                { ko: '`195` (`pure|io|mem|gc`, FFI·Shell·FS 기본 차단)', en: '`195` (`pure|io|mem|gc`; FFI/Shell/FS blocked)' }
              ],
              [
                { ko: 'OS C-콜백 (`CreateThread`/`WndProc`)', en: 'OS C-Callbacks (`CreateThread`/`WndProc`)' },
                { ko: '완전 지원 (네이티브 기계어 주소)', en: 'Full support (native machine code address)' },
                { ko: '크래시 대신 안전 트랩 + AOT 안내 (`E_VM_BAD_OP`)', en: 'Safe trap with AOT guidance instead of segfault' },
                { ko: 'FFI 자체 차단 (`E_VM_EFFECT_DENIED 106`)', en: 'FFI blocked (`E_VM_EFFECT_DENIED 106`)' }
              ]
            ]
          }
        ]
      },
      {
        id: 'vm-cli-options',
        title: { ko: 'VM & 샌드박스 전체 CLI 플래그 표', en: 'Complete VM & Sandbox CLI Options' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '플래그', en: 'Flag' } },
              { label: { ko: '적용 명령', en: 'Applies To' } },
              { label: { ko: '동작 설명', en: 'Description' } }
            ],
            rows: [
              ['`--vm`', '`run`, `test`', { ko: '네이티브 빌드 없이 프로덕션 바이트코드 VM으로 즉시 실행', en: 'Run directly in the production bytecode VM without native codegen' }],
              ['`--sandbox`', '`run`, `test`', { ko: '격리 모드 활성화(2,000만 스텝, 32 MB, FS/Shell/FFI 차단, UAF/DF 격리)', en: 'Enable quarantine mode (20M steps, 32 MB, FS/Shell/FFI blocked, UAF/DF detection)' }],
              ['`--leak-fail`', '`run`, `test`', { ko: '종료 시 미해제 힙 블록이 1개라도 남으면 종료 코드 `111` (`E_VM_LEAK`) 반환', en: 'Fail with exit code `111` (`E_VM_LEAK`) if any heap blocks remain live at exit' }],
              ['`--max-steps=N`', '`run`, `test`', { ko: '최대 VM 명령어 실행 수 상한 설정 (초과 시 `104`)', en: 'Cap executed VM instructions (`104` on exhaustion)' }],
              ['`--max-mem=N`', '`run`, `test`', { ko: 'VM 힙 최대 허용 바이트 수 설정 (초과 시 `110`)', en: 'Cap VM heap allocation bytes (`110` on OOM)' }],
              ['`--allow-effects=list`', '`run`, `test`', { ko: '콤마 구분 이펙트 화이트리스트 (예: `pure,io,mem`)', en: 'Comma-separated runtime effect allowlist (e.g. `pure,io,mem`)' }],
              ['`--deterministic`', '`run`, `test`', { ko: '시간/난수 소스를 결정론 모드로 고정 (재현 테스트용)', en: 'Pin clock/entropy sources for reproducible execution' }],
              ['`--json`', '`run`, `test`, `eval`', { ko: '실행 결과·스텝·할당/해제·트랩 정보를 구조화 JSON으로 출력', en: 'Emit structured JSON with stdout, steps, alloc/free counts, and trap info' }]
            ]
          }
        ]
      },
      {
        id: 'vm-instructions-and-cache',
        title: { ko: '슈퍼인스트럭션 · TCO · .snb 캐시 · `#[cfg(vm)]`', en: 'Superinstructions, TCO, .snb Cache & `#[cfg(vm)]`' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '피프홀 슈퍼인스트럭션 융합', en: 'Peephole Superinstruction Fusion' },
                text: {
                  ko: '동일 줄 경계를 보존하면서 `ADD_LOC_IMM(48)`, `ADD_LOC_LOC(49)`, `BLT_LOC_LOC_JZ(50)`, `BLE_LOC_LOC_JZ(51)`로 루프 본문을 융합해 인터프리터 디스패치 횟수를 크게 줄이고 DAP 라인 디버깅과 100% 호환됩니다.',
                  en: 'Fuses hot loop sequences into `ADD_LOC_IMM(48)`, `ADD_LOC_LOC(49)`, `BLT_LOC_LOC_JZ(50)`, and `BLE_LOC_LOC_JZ(51)` while preserving line boundaries for live DAP debugging.'
                }
              },
              {
                lead: { ko: 'O(1) 스택 꼬리 호출 (`OP_TAIL_CALL = 54`)', en: 'O(1) Stack Tail Calls (`OP_TAIL_CALL = 54`)' },
                text: {
                  ko: '`defer`/`let own` 정리가 없는 꼬리 위치 `return f(...);` 호출은 현재 프레임을 재사용해 50,000+ 깊이 재귀도 스택 오버플로우 없이 실행합니다.',
                  en: 'Tail-position `return f(...);` calls reuse the active frame in O(1) stack space, running 50,000+ deep recursion cleanly.'
                }
              },
              {
                lead: { ko: '`.snb` 바이너리 캐시 & `#[cfg(vm)]`/`#[cfg(aot)]`', en: '`.snb` Binary Cache & `#[cfg(vm)]`/`#[cfg(aot)]`' },
                text: {
                  ko: '소스 콘텐츠 해시 쌍으로 `.synapse/cache/<h1>_<h2>.snb`를 자동 캐싱하며, 로드 시 모든 점프·로컬·함수·extern 인덱스를 선검증합니다. `#[cfg(vm)]`/`#[cfg(aot)]`로 단일 소스에서 엔진별 동작을 깔끔하게 분기할 수 있습니다.',
                  en: 'Caches validated bytecode under `.synapse/cache/<h1>_<h2>.snb` keyed by dual source hashes, and supports `#[cfg(vm)]`/`#[cfg(aot)]` engine branching in a single file.'
                }
              }
            ]
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'cfg_engine_branch.sn',
            code: `#[cfg(aot)]
fn check_realtime_budget(dt_ms: i64) -> i64 effects { pure } {
  if dt_ms >= 500 { return 140; } // AOT 48kHz 실시간 예산 강제
  return 0;
}

#[cfg(vm)]
fn check_realtime_budget(dt_ms: i64) -> i64 effects { pure } {
  if dt_ms < 0 { return 140; }    // VM은 기능·체크섬 정확도 검증에 집중
  return 0;
}`
          }
        ]
      },
      {
        id: 'sandbox-traps-and-rpc',
        title: { ko: '샌드박스 트랩 코드 & AI JSON-RPC 워커 (`snc vm-rpc`)', en: 'Sandbox Trap Codes & AI JSON-RPC Worker (`snc vm-rpc`)' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '종료 코드', en: 'Exit Code' }, align: 'center' },
              { label: { ko: '트랩 이름', en: 'Trap Name' } },
              { label: { ko: '발생 조건', en: 'Trigger Condition' } }
            ],
            rows: [
              ['101', 'E_VM_STACK_OVERFLOW', { ko: '스택(32K)·프레임(1024)·로컬(1MB) 한도 초과', en: 'Stack (32K), call-frame (1024), or locals (1MB) overflow' }],
              ['102', 'E_VM_DIV_ZERO', { ko: '정수 0 나눗셈 또는 나머지 연산', en: 'Integer division or modulo by zero' }],
              ['103', 'E_VM_CONTRACT_REQ', { ko: '런타임 `requires` 사전조건 실패', en: 'Runtime `requires` precondition failure' }],
              ['104', 'E_VM_MAX_STEPS', { ko: '`--sandbox` 또는 `--max-steps=N` 스텝 예산 소진', en: 'Step budget exhausted under `--sandbox` or `--max-steps=N`' }],
              ['106', 'E_VM_EFFECT_DENIED', { ko: '`--sandbox` / `--allow-effects=...` 정책에 없는 이펙트 호출', en: 'Effect denied by `--sandbox` or `--allow-effects=...`' }],
              ['107', 'E_VM_UAF', { ko: '해제된 포인터 역참조 (할당 줄·해제 줄 리포트)', en: 'Use-After-Free (reports both alloc line and free line)' }],
              ['108', 'E_VM_DOUBLE_FREE', { ko: '동일 포인터 이중 해제 시도', en: 'Double-Free attempt on quarantined allocation' }],
              ['109', 'E_VM_OOB', { ko: '버퍼 경계 초과 또는 문자열 풀 쓰기 / 미등록 호스트 포인터 접근', en: 'Out-of-bounds read/write, string-pool write, or rogue pointer' }],
              ['110', 'E_VM_OOM', { ko: '`--max-mem=N` 또는 힙 슬롯 한도 초과', en: '`--max-mem=N` or heap slot limit exceeded' }],
              ['111', 'E_VM_LEAK', { ko: '`--leak-fail` 활성화 시 미해제 힙 블록 잔존', en: 'Unfreed heap blocks at exit with `--leak-fail`' }],
              ['113', 'E_VM_PANIC', { ko: 'VM 내부 `panic()` / `assert()` 실패 + 심볼릭 콜스택', en: 'In-VM `panic()` / `assert()` failure with symbolic stack trace' }]
            ]
          },
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Sandbox, REPL & NDJSON RPC Worker',
            code: `# 비신뢰 코드 격리 실행 + 구조화 JSON 리포트
snc run untrusted.sn --sandbox --leak-fail --max-steps=500000 --deterministic --json

# 특정 이펙트만 정밀 허용
snc run plugin.sn --allow-effects=pure,io,mem --max-mem=16777216

# 대화형 REPL 및 상주 AI/MCP NDJSON 워커
snc repl
echo '{"method":"eval","code":"21 * 2"}' | snc vm-rpc`
          },
          {
            kind: 'table',
            caption: { ko: '`snc vm-rpc` 상주 NDJSON 프로토콜 메서드 요약', en: '`snc vm-rpc` Persistent NDJSON Protocol Methods' },
            columns: [
              { label: { ko: '메서드 (`method`)', en: 'Method' } },
              { label: { ko: '입력 JSON 필드', en: 'Request Fields' } },
              { label: { ko: '동작 & 응답 JSON 필드', en: 'Behavior & Response Fields' } }
            ],
            rows: [
              ['`"eval"`', '`code` (표현식/소스), 선택: `max_steps`, `max_mem`', { ko: '샌드박스 VM에서 즉시 평가 후 `ok`, `exit_code`, `stdout`, `steps`, `trap` JSON 1줄 반환', en: 'Evaluates in sandboxed VM and replies with 1-line JSON (`ok`, `exit_code`, `stdout`, `steps`, `trap`)' }],
              ['`"run"`', '`path` (`.sn` 파일 경로), 선택: `sandbox`, `leak_fail`', { ko: '지정 소스 파일을 컴파일·실행하고 표준출력·종료코드·누수 계측 JSON 반환', en: 'Compiles and executes the target `.sn` file, returning stdout, exit code, and leak stats' }],
              ['`"ping"` / `"quit"`', '(없음)', { ko: '워커 생존 확인(`pong`) 및 정상 종료', en: 'Liveness check (`pong`) and graceful worker shutdown' }]
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'async-concurrency',
    category: 'runtime',
    badge: { ko: '비동기 · 스레드 · 동기화 API', en: 'Async, Threads & Sync API' },
    title: {
      ko: '비동기 (`async`/`await`) · 멀티스레드 · 동기화 · 락프리 링버퍼',
      en: 'Async/Await, Multithreading, Sync Primitives & Lock-Free Ring Buffers'
    },
    summary: {
      ko: '무할당 상태 머신 `async fn`과 `.await` 수명 교차 검사(`E87`), `std.async_rt`/`std.async_io`, `std.thread` OS 스레드, `std.sync` 뮤텍스·RWLock·채널, `std.atomic`·`std.ring` 전체 API 표와 실전 예제를 정리합니다.',
      en: 'Complete guide to state-machine `async fn` (`E87`), `std.async_rt`/`std.async_io`, `std.thread`, `std.sync` mutex/rwlock/channel, and `std.atomic`/`std.ring` with verified signatures and examples.'
    },
    keywords: ['async', 'await', 'concurrency', 'thread', 'mutex', 'rwlock', 'chan', 'atomic', 'ring', 'lock-free', 'E87', '비동기', '동시성'],
    sections: [
      {
        id: 'concurrency-api-table',
        title: { ko: '비동기 · 동시성 표준 모듈 API & 필수 `effects` 표', en: 'Async & Concurrency Stdlib API & Required `effects`' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '모듈', en: 'Module' } },
              { label: { ko: '핵심 함수 시그니처', en: 'Key Function Signatures' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' }
            ],
            rows: [
              ['`std.async_rt`', '`fut_ready(v)`, `fut_yield_n(n, v)`, `fut_join2(fa, fb)`, `fut_select2(fa, fb)`, `block_on(f)`, `rt_new(cap)`, `rt_spawn(rt, f)`, `rt_run_all_sum(rt)`', '`mem` (`block_on`/`fut_poll`: `mem, ffi`)'],
              ['`std.async_io`', '`fut_sleep_ms(ms)`, `fut_chan_recv(ch)`, `fut_sock_readable(fd)`, `fut_timeout(inner_fut, ms)`', '`io, mem` (`chan`/`sock`: `mem`)'],
              ['`std.thread`', '`thread_spawn(fn_addr(worker), arg_ptr) -> handle`, `thread_join(h)`, `os_mutex_new/lock/unlock/free`', '`ffi, mem` (`join`/`lock`: `ffi`)'],
              ['`std.sync`', '`mutex_new/lock/unlock/get/set/free`, `rwlock_new/read_lock/write_lock/free`, `chan_new/send/try_recv/len/free`, `sync_thread_id()`, `sync_sleep_ms(ms)`', '`mem` (`thread_id`/`sleep`: `ffi, mem`)'],
              ['`std.atomic`', '`atomic_i64_new(v)`, `atomic_i64_free(p)`, `spsc_new(cap)`, `spsc_push(q, v)`, `spsc_pop(q, out)`, `spsc_len(q)`, `spsc_free(q)`', '`mem`'],
              ['`std.ring`', '`ring_new(cap)`, `ring_try_push(r, val)`, `ring_try_pop(r, out_ptr)`, `ring_free(r)`', '`mem`']
            ]
          }
        ]
      },
      {
        id: 'async-await-sm',
        title: { ko: 'async fn 상태 머신 & 수명 교차 차단 (`E87`)', en: 'async fn State Machines & Borrow Safety (`E87`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_async.sn` 전처리기는 `async fn`을 최대 128개 지역 변수와 중첩 `while`/`if`/`else if`/`break`/`continue`를 보존하는 순수 폴링 상태 머신으로 변환합니다. 대여된 참조가 `.await` 정지점을 가로질러 살아 있으면 컴파일 타임에 `E87` (`SN-ASYNC-001`)로 차단됩니다.',
              en: '`snc_async.sn` lowers `async fn` into zero-overhead polling state machines supporting up to 128 locals and nested `while`/`else if`/`break`/`continue`, while rejecting borrows held across `.await` points with `E87` (`SN-ASYNC-001`).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'async_join.sn',
            code: `use std.async_rt;
use std.async_io;

pub async fn fetch_sum(limit: i64) -> i64 effects { io, mem, ffi } {
  let mut acc = 0;
  let mut i = 1;
  while i <= limit {
    let v = fut_yield_n(1, i * 10).await;
    acc = acc + v;
    i = i + 1;
  }
  return acc;
}

pub fn main() -> i32 effects { io, mem, ffi } {
  let total = block_on(fut_timeout(fetch_sum(4), 100)); // 100
  let joined = block_on(fut_join2(fut_yield_n(1, 150), fut_yield_n(2, 250))); // 400
  print_i64(total + joined); // 500
  return 0;
}`
          }
        ]
      },
      {
        id: 'atomics-ring-threads',
        title: { ko: 'OS 멀티스레드(`std.thread`) · 원자 연산 · 락프리 링버퍼', en: 'OS Threads (`std.thread`), Atomics & Lock-Free Ring Buffers' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '하드웨어 원자 내장 함수(`atomic_load`, `atomic_store`, `atomic_add`, `atomic_cas`, `atomic_fence`)는 x86-64에서는 `LOCK XADD`/`LOCK CMPXCHG`로, ARM64에서는 `LDAR`/`LDAXR`/`STLXR`/`DMB ISH`로 직접 방출됩니다. OS 워커 스레드는 `thread_spawn(fn_addr(worker), arg)`로 생성하고 `thread_join(handle)`로 합류합니다(네이티브 AOT 전용).',
              en: 'Hardware atomics (`atomic_load`, `atomic_store`, `atomic_add`, `atomic_cas`, `atomic_fence`) emit `LOCK XADD`/`LOCK CMPXCHG` on x86-64 and `LDAR`/`LDAXR`/`STLXR`/`DMB ISH` on ARM64. Spawn native OS threads via `thread_spawn(fn_addr(worker), arg)` and join with `thread_join(handle)` (native AOT).'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'thread_atomic_ring.sn',
            code: `use std.thread;
use std.ring;

fn worker_entry(shared_counter: i64) -> i64 effects { mem } {
  let mut i = 0;
  while i < 1000 {
    atomic_add(shared_counter, 1);
    i = i + 1;
  }
  return 0;
}

pub fn main() -> i32 effects { io, ffi, mem } {
  let counter = mem_alloc(8);
  atomic_store(counter, 0);

  let t1 = thread_spawn(fn_addr(worker_entry), counter);
  let t2 = thread_spawn(fn_addr(worker_entry), counter);
  thread_join(t1);
  thread_join(t2);

  print_i64(atomic_load(counter)); // 2000
  mem_free(counter);
  return 0;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'simd-performance',
    category: 'runtime',
    badge: { ko: 'SIMD & 성능 튜닝', en: 'SIMD & Performance' },
    title: {
      ko: 'SIMD · Pure-VEX/FMA3 · 128-bit dd128 · 최적화 가이드',
      en: 'SIMD, Pure-VEX/FMA3, 128-bit dd128 & Optimization Guide'
    },
    summary: {
      ko: 'Pure-VEX & FMA3 코드 생성, `--cpu sse2` 0-VEX Dekker 폴백, 106-bit 정밀도 128-bit Double-Double(`dd128`), AVX2/SSE2/NEON 내장 SIMD 함수 전체 표와 `cpu_features()` 비트마스크, SSA-O3/LTO 튜닝을 정리합니다.',
      en: 'Covers Pure-VEX & FMA3 codegen, `--cpu sse2` 0-VEX Dekker fallback, 106-bit Double-Double (`dd128`), complete AVX2/SSE2/NEON SIMD builtins with `effects` and `cpu_features()` bitmask, plus SSA-O3/LTO tuning.'
    },
    keywords: ['simd', 'avx2', 'sse2', 'fma3', 'vex', 'dekker', 'dd128', 'neon', 'cpu_features', 'lto', 'pgo', '성능'],
    sections: [
      {
        id: 'simd-builtins-table',
        title: { ko: '하드웨어 직결 SIMD 내장 함수 전체 카탈로그', en: 'Hardware-Accelerated SIMD Builtins Catalog' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '내장 함수', en: 'Builtin' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: 'x86-64 / ARM64 구현', en: 'Hardware Lowering' } },
              { label: { ko: '용도', en: 'Use Case' } }
            ],
            rows: [
              ['`f64_fma(a, b, c)` / `f64_fnma(a, b, c)`', '`pure`', 'AVX2 `vfmadd231sd` / SSE2 Dekker / ARM64 `FMADD`', { ko: '단일 반올림 수치 연산·물리 시뮬레이션(`n-body` 2.00× 가속)', en: 'Single-rounding math & physics (`n-body` 2.00× speedup)' }],
              ['`simd_biquad_stereo_dd128(slot, pcm, frames)`', '`mem`', 'FMA3 128-bit Double-Double (106-bit 가수)', { ko: '-638 dB 초저잡음 마스터링 오디오 IIR 필터', en: '-638 dB ultra-low-noise mastering IIR biquad' }],
              ['`simd_f32x4_*` / `simd_f32x8_*` / `simd_f32_dot`', '`mem`', 'SSE2 128-bit / AVX2 256-bit (add/mul/fma)', { ko: '고속 벡터 DSP·행렬 연산', en: 'High-throughput vector DSP & linear algebra' }],
              ['`simd_i64_q16_dot` / `axpy` / `add_vec`', '`mem`', 'AVX2 4-lane `vpmuldq`/`vpaddq` / ARM64 NEON', { ko: 'Q16.16 결정론 SNN 시냅스 내적 및 희소 스파이크 누적', en: 'Bit-exact Q16.16 SNN dot products & sparse spike sums' }],
              ['`simd_i8_dot(a_ptr, b_ptr, len)`', '`mem`', 'AVX2 signed `i8*i8` 누적 / ARM64 NEON', { ko: 'Int8 희소 양자화 SNN·MDW 가중치 내적', en: 'Signed Int8 quantized SNN & MDW weight dot product' }],
              ['`simd_u32_fill` / `simd_u32_blend`', '`mem`', 'AVX2 8픽셀 채우기 / SSE2 2픽셀 Porter-Duff SrcOver', { ko: 'Zero-WebView UI 프레임버퍼 래스터화 (VM 내장 직결)', en: 'Zero-WebView UI framebuffer fills & alpha blending' }],
              ['`simd_bm_andnot`', '`mem`', 'AVX2 256-객체/명령 `vpandn`/`vpand` / ARM64 NEON `BIC`', { ko: 'OWN-ISLAND Tier 3 Side-Bitmap Micro-GC 초고속 스위핑', en: 'OWN-ISLAND Tier 3 Side-Bitmap Micro-GC sweeping' }],
              ['`cpu_features()` / `cpu_set_features(mask)`', '`pure`', 'CPUID + XGETBV 프로세스 1회 캐시 (`bit0=SSE2, 1=AVX, 2=FMA3, 3=AVX2`)', { ko: '런타임 SIMD 기능 탐지 및 폴백 경로 검증', en: 'Runtime SIMD feature detection & fallback testing' }]
            ]
          }
        ]
      },
      {
        id: 'optimization-flags',
        title: { ko: '프로덕션 최적화 플래그 조합 & CPU 프로필', en: 'Production Optimization Flags & CPU Profiles' },
        blocks: [
          {
            kind: 'code',
            lang: 'powershell',
            filename: 'Optimization Profiles',
            code: `# 1) 최신 x86-64 최고 성능 (SSA-O3 + Pure-VEX + FMA3 + LTO Dead-Fn Elim)
snc build app.sn --release --lto -o out\\app.exe

# 2) 구형 x86-64 / 클라우드 범용 배포 (VEX 0개 + Dekker 무오차 FMA 폴백)
snc build app.sn --release --cpu sse2 -o out\\app_sse2.exe

# 3) Perfetto 타임라인 프로파일링 (어느 컴파일 단계가 병목인지 시각화)
snc build app.sn --release --trace trace.json -o out\\app.exe`
          }
        ]
      }
    ]
  }
];
