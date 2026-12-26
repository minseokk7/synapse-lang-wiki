import type { WikiArticle } from '../../types/wiki';

export const RUNTIME_AND_VM_ARTICLES: readonly WikiArticle[] = [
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
    keywords: ['own-island', 'island', 'fbip', 'gc', 'micro-gc', 'frozen', 'bitmap', 'cslab', 'gdom', 'acyclic', 'E90', 'E91', 'E92', 'E93', 'E94', 'E95', '메모리'],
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
        id: 'tier2-ssa-fastpath',
        title: { ko: 'Tier 2 Owned Island & SSA 인라인 범프 할당', en: 'Tier 2 Owned Island & SSA Inline Bump Fast-Path' },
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

  island_freeze(isl); // Tier 4 동결: 읽기 전용 + 제로-카피 멀티스레드 공유
  island_drop(isl);   // O(1) 청크 벌크 증발
  return sum;         // 6048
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
                  en: 'Encodes `[0:1 | gen:23 | slab_id:8 | idx:32]` to trace cycles across up to 256 heterogeneous struct types in `gdom`, quarantining saturated slots to prevent ABA/UAF.'
                }
              },
              {
                lead: { ko: 'SATB + Dijkstra 점진 쓰기 가드 & Multi-Pin', en: 'SATB + Dijkstra Incremental Barrier & Multi-Pin' },
                text: {
                  ko: '할당량에 비례한 자동 점진 수집으로 긴 STW 멈춤을 제거하며, `effects { gc }` 선언이 없는 함수에서는 Tier 3 호출을 컴파일 오류 `E92`로 막습니다.',
                  en: 'Allocation-paced incremental collection avoids long STW pauses, while rejecting Tier 3 calls in functions lacking `effects { gc }` (`E92`).'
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
    slug: 'vm-interpreter',
    category: 'runtime',
    badge: { ko: '프로덕션 VM · 샌드박스', en: 'Production VM & Sandbox' },
    title: {
      ko: '프로덕션 바이트코드 VM 인터프리터 & AI 샌드박스',
      en: 'Production Bytecode VM Interpreter & AI Sandbox'
    },
    summary: {
      ko: '`snc`에 내장된 프로덕션 바이트코드 VM(`--vm`)의 O(1) 동적 힙 재활용, O(1) 꼬리 호출(TCO), 클로저·`extern "C"` FFI·SIMD, `.snb` 포터블 캐시, 격리 샌드박스(`--sandbox`), 그리고 `snc eval`/`repl`/`vm-rpc` 프로토콜을 상세히 안내합니다.',
      en: 'Deep dive into `snc`’s built-in production bytecode VM (`--vm`): O(1) dynamic heap recycling, O(1) tail-call optimization, closures, `extern "C"` FFI, hardware SIMD, `.snb` bytecode cache, `--sandbox` quarantine, and `eval`/`repl`/`vm-rpc`.'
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
        id: 'vm-instructions-and-cache',
        title: { ko: '슈퍼인스트럭션 · 꼬리 호출(TCO) · .snb 포터블 캐시', en: 'Superinstructions, TCO & Portable .snb Cache' },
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
                lead: { ko: '클로저 · 태그드 `fn_addr` · `extern "C"` FFI · SIMD', en: 'Closures, Tagged `fn_addr`, `extern "C"` FFI & SIMD' },
                text: {
                  ko: '`OP_CALL_CLOSURE(53)`로 캡처 클로저를, `1<<61 | fid` 태그드 핸들로 `dyn Trait` 및 `dll_call0..12` 간접 콜백을, `OP_CALL_EXT(52)`로 Win32/libc 동적 심볼을 지연 해석해 호출하며 `simd_u32_fill`/`blend`/`simd_biquad_stereo_dd128`은 힙 경계 검증 후 네이티브 SIMD에 직결됩니다.',
                  en: 'Dispatches closures via `OP_CALL_CLOSURE(53)`, `dyn Trait` & callbacks via tagged `fn_addr`, `extern "C"` via `OP_CALL_EXT(52)`, and bounds-checked SIMD directly to native instructions.'
                }
              },
              {
                lead: { ko: '`.snb` 바이너리 캐시', en: '`.snb` Binary Cache' },
                text: {
                  ko: '소스 콘텐츠 해시 쌍 기반으로 `.synapse/cache/<h1>_<h2>.snb`를 자동 저장·재사용하며 로드 시 모든 점프·로컬·함수·extern 인덱스를 선검증합니다.',
                  en: 'Automatically caches verified bytecode under `.synapse/cache/<h1>_<h2>.snb` keyed by dual source hashes, validating every jump/local/fn/extern index on load.'
                }
              },
              {
                lead: { ko: '엔진별 조건부 컴파일 (`#[cfg(vm)]` / `#[cfg(aot)]`)', en: 'Engine Conditional Compilation (`#[cfg(vm)]` / `#[cfg(aot)]`)' },
                text: {
                  ko: '`#[cfg(vm)]`, `#[cfg(not(vm))]`, `#[cfg(aot)]`, `#[cfg(engine = "vm"|"aot")]`를 `all(...)`/`any(...)`와 자유롭게 조합해 AOT 실시간 속도 예산이나 OS 스레드 경로와 VM 스크립팅 경로를 단일 소스에서 깔끔하게 분기할 수 있습니다.',
                  en: 'Combine `#[cfg(vm)]`, `#[cfg(not(vm))]`, `#[cfg(aot)]`, and `#[cfg(engine = "vm"|"aot")]` with `all(...)`/`any(...)` to branch AOT real-time/OS-thread paths and VM scripting paths cleanly in one source file.'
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
              ['111', 'E_VM_LEAK', { ko: '`--leak-fail` 활성화 시 미해제 힙 블록 잔존', en: 'Unfreed heap blocks at exit with `--leak-fail`' }]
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
          }
        ]
      }
    ]
  },
  {
    slug: 'async-concurrency',
    category: 'runtime',
    badge: { ko: '비동기 · 동시성', en: 'Async & Concurrency' },
    title: {
      ko: '비동기 (`async`/`await`) · 멀티스레드 · 락프리 링버퍼',
      en: 'Async/Await, Multithreading & Lock-Free Ring Buffers'
    },
    summary: {
      ko: '무할당 상태 머신 `async fn`과 `.await` 수명 교차 검사(`E87`), `std.async_rt`, `std.sync` 뮤텍스·원자 연산(`atomic_*`), `std.thread` OS 스레드, 락프리 `std.ring`, Frozen Island 공유 패턴을 다룹니다.',
      en: 'Covers state-machine `async fn` with across-`.await` borrow checking (`E87`), `std.async_rt`, `std.sync` atomics/mutexes, `std.thread`, lock-free `std.ring`, and Frozen Island concurrency.'
    },
    keywords: ['async', 'await', 'concurrency', 'thread', 'mutex', 'atomic', 'ring', 'lock-free', 'E87', '비동기', '동시성'],
    sections: [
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
        title: { ko: '원자 연산 (`atomic_*`) · 락프리 링버퍼 · OS 스레드', en: 'Atomics, Lock-Free Ring Buffers & OS Threads' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '하드웨어 원자 내장 함수(`atomic_load`, `atomic_store`, `atomic_add`, `atomic_cas`, `atomic_fence`)는 x86-64에서는 `LOCK XADD`/`LOCK CMPXCHG`로, ARM64에서는 `LDAR`/`LDAXR`/`STLXR`/`DMB ISH`로 직접 방출됩니다. 오디오·네트워크 스레드 간 텔레메트리 전달에는 `std.ring` 락프리 SPSC 링버퍼를, 복잡한 불변 그래프 공유에는 `Frozen Island`를 사용하세요.',
              en: 'Hardware atomics (`atomic_load`, `atomic_store`, `atomic_add`, `atomic_cas`, `atomic_fence`) lower directly to `LOCK XADD`/`LOCK CMPXCHG` on x86-64 and `LDAR`/`LDAXR`/`STLXR`/`DMB ISH` on ARM64. Pair `std.ring` for lock-free audio telemetry and `Frozen Island` for immutable graph sharing.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'lockfree_ring.sn',
            code: `use std.ring;

pub fn demo_ring() -> i64 effects { mem } {
  let r = ring_new(64);
  let out = mem_alloc(8);
  ring_try_push(r, 42);
  let ok = ring_try_pop(r, out);
  let val = mem_get_i64(out, 0);
  mem_free(out);
  ring_free(r);
  if ok != 0 { return val; }
  return -1;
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
      ko: 'Pure-VEX & FMA3 코드 생성, `--cpu sse2` 0-VEX Dekker 폴백, 106-bit 정밀도 128-bit Double-Double(`dd128`), AVX2/SSE2/NEON 내장 SIMD 함수, 그리고 SSA-O3/LTO/SNN-PGO 튜닝을 정리합니다.',
      en: 'Covers Pure-VEX & FMA3 codegen, `--cpu sse2` 0-VEX Dekker fallback, 106-bit Double-Double (`dd128`), AVX2/SSE2/NEON SIMD builtins, and SSA-O3/LTO/SNN-PGO tuning.'
    },
    keywords: ['simd', 'avx2', 'sse2', 'fma3', 'vex', 'dekker', 'dd128', 'neon', 'cpu_features', 'lto', 'pgo', '성능'],
    sections: [
      {
        id: 'simd-builtins-table',
        title: { ko: '하드웨어 직결 SIMD 내장 함수 카탈로그', en: 'Hardware-Accelerated SIMD Builtins' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '내장 함수', en: 'Builtin' } },
              { label: { ko: 'x86-64 / ARM64 구현', en: 'Hardware Lowering' } },
              { label: { ko: '용도', en: 'Use Case' } }
            ],
            rows: [
              ['f64_fma(a, b, c) / f64_fnma', 'AVX2 `vfmadd231sd` / SSE2 Dekker / ARM64 `FMADD`', { ko: '단일 반올림 수치 연산·물리 시뮬레이션(`n-body` 2.00× 가속)', en: 'Single-rounding math & physics (`n-body` 2.00× speedup)' }],
              ['simd_biquad_stereo_dd128', 'FMA3 128-bit Double-Double (106-bit 가수)', { ko: '-638 dB 초저잡음 마스터링 오디오 IIR 필터', en: '-638 dB ultra-low-noise mastering IIR biquad' }],
              ['simd_f32x4_* / simd_f32x8_*', 'SSE2 128-bit / AVX2 256-bit (add/mul/fma)', { ko: '고속 벡터 DSP·행렬 연산', en: 'High-throughput vector DSP & linear algebra' }],
              ['simd_i64_q16_dot / axpy / add_vec', 'AVX2 4-lane `vpmuldq`/`vpaddq` / ARM64 NEON', { ko: 'Q16.16 결정론 SNN 시냅스 내적 및 희소 스파이크 누적', en: 'Bit-exact Q16.16 SNN dot products & sparse spike sums' }],
              ['simd_u32_fill / simd_u32_blend', 'AVX2 8픽셀 채우기 / SSE2 2픽셀 Porter-Duff SrcOver', { ko: 'Zero-WebView UI 프레임버퍼 래스터화 (VM 내장 직결)', en: 'Zero-WebView UI framebuffer fills & alpha blending' }],
              ['simd_bm_andnot', 'AVX2 256-객체/명령 `vpandn`/`vpand` / ARM64 NEON `BIC`', { ko: 'OWN-ISLAND Tier 3 Side-Bitmap Micro-GC 초고속 스위핑', en: 'OWN-ISLAND Tier 3 Side-Bitmap Micro-GC sweeping' }],
              ['cpu_features() / cpu_set_features', 'CPUID + XGETBV 프로세스 1회 캐시', { ko: '런타임 SSE2/AVX/FMA3/AVX2 탐지 및 폴백 테스트', en: 'Runtime SSE2/AVX/FMA3/AVX2 detection & fallback testing' }]
            ]
          }
        ]
      },
      {
        id: 'optimization-flags',
        title: { ko: '프로덕션 최적화 플래그 조합', en: 'Production Optimization Flags' },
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
