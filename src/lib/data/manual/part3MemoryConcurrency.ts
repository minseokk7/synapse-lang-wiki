import type { ManualChapter } from '../../types/manual';

export const MANUAL_PART3_CHAPTERS: readonly ManualChapter[] = [
  {
    number: 8,
    slug: '08-strings-collections',
    partId: 'part3',
    difficulty: 'intermediate',
    estimatedMinutes: 18,
    runtimeScope: 'local',
    title: {
      ko: '8장. 문자열(`str` · `std.str` · `std.utf8`), 슬라이스와 컬렉션(`Vec` · `Map` · `StrMap`)',
      en: 'Ch 8. Strings, RFC 3629 UTF-8, Slices & Collections'
    },
    summary: {
      ko: '읽기 전용 `str` 리터럴과 가변 `std.str`의 경계, RFC 3629 `std.utf8` 문자 순회, `std.slice`/튜플, 그리고 `std.vec`·`std.map`·`std.collections`(`StrMap`/Introsort/이진탐색)·`std.iter`의 안전한 반환 규약을 익힙니다.',
      en: 'Master read-only `str` vs mutable `std.str`, RFC 3629 `std.utf8`, slices/tuples, and `std.vec`/`std.map`/`std.collections` (`StrMap`, Introsort, binary search)/`std.iter` with safe return contracts.'
    },
    objectives: [
      { ko: '`str` 리터럴과 `std.str` (`str_new`/`str_as_cstr`/`str_free`)의 메모리 수명 구분하기', en: 'Distinguish immutable `str` literals from dynamic `std.str` lifetimes' },
      { ko: '`vec_get`의 0 반환 모호성을 `vec_try_get` / `map_try_get`으로 해결하기', en: 'Use `vec_try_get` and `map_try_get` for unambiguous lookups' },
      { ko: '`StrMap` + 제자리 Introsort(`vec_sort_i64`) + 이진탐색(`vec_bsearch_i64`) 조합하기', en: 'Combine `StrMap`, in-place Introsort, and O(log n) binary search' }
    ],
    keywords: ['str', 'std.str', 'utf8', 'slice', 'tuple', 'vec', 'map', 'strmap', 'sort', 'bsearch', 'iter'],
    sections: [
      {
        id: 'str-and-utf8-lesson',
        title: { ko: '읽기 전용 `str` vs 가변 `std.str` & 한글 UTF-8 다루기', en: 'Read-Only `str` vs Mutable `std.str` & UTF-8 Text' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`"Synapse"` 같은 리터럴은 읽기 전용 영역의 NUL-종료 C 포인터입니다. 런타임에 문자를 덧붙이거나 자를 때는 `std.str`의 `str_new()`를 쓰고, 끝날 때 `defer { str_free(s); }`를 걸어두세요. 한글 한 글자는 UTF-8에서 3바이트이므로 `str_len(s)`는 바이트 수를, `std.utf8`의 `utf8_char_count(ptr, len)`은 실제 유니코드 글자 수를 반환합니다.',
              en: 'Literals like `"Synapse"` point into read-only memory. For mutable strings, allocate with `str_new()` and pair with `defer { str_free(s); }`. Use `utf8_char_count` (from `std.utf8`) rather than byte length when counting Unicode characters.'
            }
          }
        ]
      },
      {
        id: 'safe-collections-lesson',
        title: { ko: '표준 컬렉션 4대장 & `try_*` 안전 조회 습관', en: 'Core Collections & the `try_*` Safety Habit' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '`std.vec` (`Vec<i64>`)', en: '`std.vec` (`Vec<i64>`)' },
                text: {
                  ko: '24B `[data, len, cap]` 헤더, 2배 자동 확장. 원소 값이 실제로 `0`일 수 있으므로 범위 외 `0`과 구분하려면 `vec_try_get(v, idx, out)`(`1`=성공/`0`=범위 외)을 쓰세요.',
                  en: '24B `[data, len, cap]` with 2× growth. Prefer `vec_try_get(v, idx, out)` (`1`=ok/`0`=oob) when `0` is a valid stored value.'
                }
              },
              {
                lead: { ko: '`std.map` (`Map<i64, i64>`) & `std.collections` (`StrMap`)', en: '`std.map` & `StrMap` (`std.collections`)' },
                text: {
                  ko: '정수 키는 SplitMix64 `std.map`, 문자열 키는 FNV-1a `StrMap`을 사용합니다. `strmap_set`은 키 문자열을 내부 복제하며 `strmap_free`가 복제된 키까지 전부 해제합니다.',
                  en: 'Use `std.map` for integer keys and `StrMap` for string keys (`strmap_set` clones keys; `strmap_free` releases everything).'
                }
              },
              {
                lead: { ko: '제자리 Introsort & 이진탐색 (`std.collections`)', en: 'In-Place Introsort & Binary Search' },
                text: {
                  ko: '`vec_sort_i64(v)`는 최악에도 O(n log n)과 스택 O(log n)을 보장하며, 정렬 후 `vec_bsearch_i64(v, target)`으로 O(log n) 탐색합니다(미발견 시 `-1`).',
                  en: '`vec_sort_i64` guarantees worst-case O(n log n) time and O(log n) stack; follow with `vec_bsearch_i64` (`-1` if missing).'
                }
              }
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch08-collections',
      title: { ko: '실습 8 (로컬 `snc`): `StrMap` · `Vec` Introsort · 이진탐색 파이프라인', en: 'Lab 8 (Local `snc`): `StrMap`, `Vec` Introsort & Binary Search' },
      runtimeScope: 'local',
      localCommand: 'snc run ch08_lab.sn --vm --leak-fail',
      prompt: {
        ko: '로컬 `snc` CLI 또는 GitHub Codespaces에서 `std.vec`·`std.collections`·`std.str`을 조합해 정렬·이진탐색·문자열 해시맵 조회를 누수 0B로 실행해 보세요.',
        en: 'Run in local `snc` CLI or GitHub Codespaces to verify `std.vec`, `StrMap`, and `std.str` with `--vm --leak-fail`.'
      },
      filename: 'ch08_lab.sn',
      starterCode: `use std.vec;
use std.collections;
use std.str;

pub fn main() -> i32 effects { io, mem } {
  let v = vec_new(8);
  defer { vec_free(v); }
  vec_push(v, 50);
  vec_push(v, 10);
  vec_push(v, 30);
  // TODO: vec_sort_i64(v)로 정렬한 뒤 vec_bsearch_i64(v, 30) 인덱스를 출력하세요
  print_i64(vec_len(v));
  return 0;
}`,
      solutionCode: `use std.vec;
use std.collections;
use std.str;

pub fn main() -> i32 effects { io, mem } {
  let v = vec_new(8);
  defer { vec_free(v); }
  vec_push(v, 50);
  vec_push(v, 10);
  vec_push(v, 30);
  vec_sort_i64(v);
  print_i64(vec_bsearch_i64(v, 30)); // 1

  let sm = strmap_new(16);
  defer { strmap_free(sm); }
  strmap_set(sm, "score", 95);
  let own out = mem_alloc(8);
  if strmap_get(sm, "score", out) != 0 {
    print_i64(mem_get_i64(out, 0)); // 95
  }
  return 0;
}`,
      expectedOutputContains: ['1', '95'],
      expectedExitCode: 0,
      hint: {
        ko: '`vec_sort_i64(v);` 호출 후 `vec_bsearch_i64(v, 30)`은 정렬된 `[10, 30, 50]`에서 인덱스 `1`을 반환합니다.',
        en: 'Sort first with `vec_sort_i64(v);`, then `vec_bsearch_i64(v, 30)` returns index `1`.'
      }
    },
    quiz: [
      {
        id: 'q-ch08-1',
        question: {
          ko: '`std.str`에서 `str_as_cstr(s)`로 얻은 포인터를 오래 보관하다가 `str_push_cstr(s, ...)` 이후 역참조하면 위험한 이유는?',
          en: 'Why can a pointer from `str_as_cstr(s)` become invalid after `str_push_cstr(s, ...)`?'
        },
        options: [
          { ko: '용량 초과 시 내부 버퍼가 2배 크기로 재할당되고 기존 버퍼가 `mem_free`되기 때문이다.', en: 'Growth reallocates the backing buffer (2×) and frees the old buffer.' },
          { ko: '`str_as_cstr`이 문자열을 암호화하기 때문이다.', en: '`str_as_cstr` encrypts the buffer.' },
          { ko: '`str_push_cstr`이 항상 `0`을 반환하기 때문이다.', en: '`str_push_cstr` always returns `0`.' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '동적 문자열이 확장되면 새 힙 버퍼로 이사하므로, `str_as_cstr(s)`는 조립을 마친 직후 사용해야 합니다.',
          en: 'Reallocation frees the previous buffer; always take `str_as_cstr(s)` right before consumption.'
        }
      }
    ],
    relatedDocSlugs: ['strings-collections', 'stdlib-catalog']
  },
  {
    number: 9,
    slug: '09-own-island-memory',
    partId: 'part3',
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    runtimeScope: 'browser',
    title: {
      ko: '9장. OWN-ISLAND 5계층 메모리와 1급 프리미티브(`std.own` · `std.cell` · `GenHandle`)',
      en: 'Ch 9. OWN-ISLAND 5-Tier Memory & Primitives (`std.own`, `std.cell`, `GenHandle`)'
    },
    summary: {
      ko: '전역 STW GC나 복잡한 라이프타임 없이 워크로드 수명에 맞춰 5개 메모리 계층(FBIP · Owned Island · Side-Bitmap Micro-GC · 이종 도메인 · Frozen Island)과 `OwnBox`/`Rc`/`Arc`/`RefCell`/`GenHandle`을 조합하는 법을 익힙니다.',
      en: 'Master all 5 OWN-ISLAND tiers (FBIP, Owned Island, Side-Bitmap Micro-GC, Hetero GC Domain, Frozen Island) plus `OwnBox`/`Rc`/`Arc`/`RefCell`/`GenHandle`.'
    },
    objectives: [
      { ko: 'Tier 2 `island_alloc` SSA 인라인 범프 할당과 Tier 4 `freeze()` 동결(`E91`) 원리 이해하기', en: 'Use Tier 2 Owned Islands and Tier 4 `freeze()` (`E91`)' },
      { ko: 'Tier 3 `cslab`/`gcdom` 순환 Micro-GC를 `effects { mem, gc }`로 격리(`E92`)하고 루트 `cslab_pin` 관리하기', en: 'Isolate cyclic graphs in Tier 3 `cslab`/`gcdom` under `effects { mem, gc }`' },
      { ko: '`std.handle` 64비트 세대 핸들(`GenHandle`/`SlotPool`)로 UAF·ABA를 0-OOM으로 차단하기', en: 'Block UAF and ABA with 64-bit `GenHandle` and No-OOM `SlotPool`' }
    ],
    keywords: ['own-island', 'island', 'freeze', 'E91', 'E92', 'cslab', 'gcdom', 'fbip', 'gen_handle', 'slot_pool', 'refcell', 'arc'],
    sections: [
      {
        id: 'five-tier-walkthrough',
        title: { ko: '5계층 OWN-ISLAND 선택 지도 (핫 패스 0B 오버헤드)', en: 'The 5-Tier OWN-ISLAND Mental Map' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '계층', en: 'Tier' } },
              { label: { ko: '핵심 API (`std.island`)', en: 'Core APIs' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: '언제 쓰나요?', en: 'When to Use' } }
            ],
            rows: [
              ['Tier 1 · FBIP', '`fbip_pool_new`, `fbip_reuse_inplace`', '`mem`', { ko: '유일 소유 고정 크기 노드를 할당 없이 제자리 재사용 (`@fbip`, `E94`)', en: 'In-place reuse of statically unique fixed-size nodes' }],
              ['Tier 2 · Owned Island', '`island_new`, `island_alloc`, `island_reset`, `island_drop`', '`mem`', { ko: '요청·트리·순환 그래프를 O(1) 범프 할당 후 O(1) 통째 증발 (`--release` 인라인 하강)', en: 'O(1) bump-allocated request/tree/cyclic graphs with O(1) bulk drop' }],
              ['Tier 3A/3B · Micro-GC', '`cslab_new/alloc/pin/set_edge/collect_full`, `gcdom_*`', '`mem, gc`', { ko: '0바이트 헤더 사이드-비트맵으로 장기 생존 순환 그래프의 일부 노드만 수거 (`E92` 강제)', en: '0-byte-header side-bitmap cyclic reclamation isolated behind `effects { gc }`' }],
              ['Tier 4 · Frozen Island', '`freeze(isl)` / `island_freeze`, `island_share_clone/release`', '`mem`', { ko: '구축 완료된 그래프를 불변 동결(`E91`)해 8+ 스레드가 락 없이 제로-카피 공유', en: 'Freeze graphs read-only (`E91`) for lock-free zero-copy cross-thread sharing' }]
            ]
          }
        ]
      },
      {
        id: 'memory-primitives-overview',
        title: { ko: '함께 쓰는 메모리 프리미티브 (`std.own` · `std.cell` · `std.handle` · `std.alloc`)', en: 'Companion Primitives (`std.own`, `std.cell`, `std.handle`, `std.alloc`)' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '`std.own` (`OwnBox` · `Rc` · `Arc`)', en: '`std.own` (`OwnBox`, `Rc`, `Arc`)' },
                text: {
                  ko: '`own_box_take`는 포인터 이전과 동시에 원본을 무효화해 이중 해제를 막고, `Arc`는 `atomic_*` 기반으로 스레드 간 공유 참조를 안전하게 관리합니다.',
                  en: '`own_box_take` prevents double-free by zeroing the source; `Arc` provides atomic multi-threaded refcounting.'
                }
              },
              {
                lead: { ko: '`std.cell` (`Cell` · `RefCell`)', en: '`std.cell` (`Cell`, `RefCell`)' },
                text: {
                  ko: '불변 핸들 뒤 내부 상태를 갱신할 때 사용하며, `RefCell` 차용 충돌 시 프로세스를 죽이지 않고 `-1`을 반환합니다.',
                  en: 'Provides interior mutability; `RefCell` returns `-1` on borrow violations instead of aborting.'
                }
              },
              {
                lead: { ko: '`std.handle` (`GenHandle` + `SlotPool`) & `std.alloc` (Slab)', en: '`std.handle` (`GenHandle` / `SlotPool`) & `std.alloc`' },
                text: {
                  ko: '64비트 세대 핸들 `[24b gen | 8b kind | 32b slot]`으로 해제된 핸들(UAF)·재사용 슬롯(ABA)·이종 핸들 혼용을 런타임에 100% 차단하며 초기 1회 할당으로 No-OOM을 보장합니다.',
                  en: 'Packs 24-bit gen, 8-bit kind, and 32-bit slot into 64 bits to block UAF/ABA/kind-mismatch with zero runtime allocations.'
                }
              }
            ]
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch09-frozen-island',
      title: { ko: '실습 9: 동결 후 할당 오류(`E91`)를 고쳐 Frozen Island 공유 완성하기', en: 'Lab 9: Fix Post-Freeze Mutation (`E91`) on a Frozen Island' },
      runtimeScope: 'browser',
      prompt: {
        ko: '아래 코드는 `freeze(isl)`를 호출한 **뒤에** `island_alloc(isl, 16)`을 시도해 `E91 (E_OWN_FROZEN_MUTATE)` 컴파일 오류가 발생합니다. `freeze(isl)`를 모든 할당과 쓰기가 끝난 뒤로 옮겨 `600`이 출력되고 누수 0B로 통과시키세요.',
        en: 'Calling `island_alloc` after `freeze(isl)` fails with `E91`. Move `freeze(isl)` after all allocations/writes so it prints `600` with 0 leaks.'
      },
      filename: 'ch09_lab.sn',
      starterCode: `use std.island;

pub fn main() -> i64 effects { io, mem } {
  let isl = island_new(4096);
  let a = island_alloc(isl, 16);
  mem_set_i64(a, 0, 250);

  // 버그: 동결 후에는 추가 할당/수정이 금지(E91)됩니다!
  freeze(isl);
  let b = island_alloc(isl, 16);
  mem_set_i64(b, 0, 350);

  print_i64(mem_get_i64(a, 0) + mem_get_i64(b, 0));
  island_share_release(isl);
  return 0;
}`,
      solutionCode: `use std.island;

pub fn main() -> i64 effects { io, mem } {
  let isl = island_new(4096);
  let a = island_alloc(isl, 16);
  mem_set_i64(a, 0, 250);
  let b = island_alloc(isl, 16);
  mem_set_i64(b, 0, 350);

  freeze(isl);
  print_i64(mem_get_i64(a, 0) + mem_get_i64(b, 0));
  island_share_release(isl);
  return 0;
}`,
      expectedOutputContains: ['600'],
      expectedExitCode: 0,
      requiresSandboxLeakCheck: true,
      hint: {
        ko: '`freeze(isl);` 줄을 `mem_set_i64(b, 0, 350);` 바로 아래로 이동하세요.',
        en: 'Move `freeze(isl);` below `mem_set_i64(b, 0, 350);`.'
      }
    },
    quiz: [
      {
        id: 'q-ch09-1',
        question: {
          ko: 'OWN-ISLAND Tier 3 순환 Side-Bitmap Micro-GC(`cslab_new`, `cslab_collect_full`)를 호출할 때 반드시 선언해야 하는 이펙트는?',
          en: 'Which capability effect is strictly required to call Tier 3 cyclic Micro-GC APIs (`cslab_*`/`gcdom_*`)?'
        },
        options: [
          { ko: '`effects { pure }`', en: '`effects { pure }`' },
          { ko: '`effects { mem, gc }` (누락 시 `E92`)', en: '`effects { mem, gc }` (`E92` if missing)' },
          { ko: '`effects { shell }`', en: '`effects { shell }`' }
        ],
        correctIndex: 1,
        explanation: {
          ko: '순환 GC 사용은 반드시 `effects { gc }`로 시그니처에 격리·공개되어야 하며 누락 시 `E92`가 발생합니다.',
          en: 'Cyclic GC usage must be declared with `effects { gc }` or compilation fails with `E92`.'
        }
      }
    ],
    relatedDocSlugs: ['own-island', 'memory-primitives']
  },
  {
    number: 10,
    slug: '10-async-threads-sync',
    partId: 'part3',
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    runtimeScope: 'local',
    title: {
      ko: '10장. 비동기(`async`/`await`), OS 멀티스레드, 동기화와 락프리 링버퍼',
      en: 'Ch 10. Async/Await, OS Threads, Sync Primitives & Lock-Free Rings'
    },
    summary: {
      ko: '스택리스 폴링 상태 머신 `async fn`과 `.await` 수명 교차 차단(`E87`), `std.async_rt`/`std.async_io`, OS 스레드(`std.thread`), `std.sync` 뮤텍스·채널, 하드웨어 원자 연산과 128B 캐시라인 정렬 `std.ring`을 익힙니다.',
      en: 'Learn stackless `async fn` state machines (`E87`), `std.async_rt`/`async_io`, native OS threads (`std.thread`), `std.sync`, hardware atomics, and cache-line-aligned `std.ring`.'
    },
    objectives: [
      { ko: '`async fn` 상태 머신과 `.await` 경계 차용 차단(`E87`) 이해하기', en: 'Understand `async fn` lowering and the `E87` borrow-across-await rule' },
      { ko: '`fut_join2` · `fut_select2` · `fut_timeout` · `block_on`으로 비동기 작업 조합하기', en: 'Compose futures with `fut_join2`, `fut_select2`, `fut_timeout`, and `block_on`' },
      { ko: '`std.thread` + 하드웨어 `atomic_*` + 락프리 `std.ring`으로 무경합 파이프라인 설계하기', en: 'Build lock-free pipelines using `std.thread`, atomics, and `std.ring`' }
    ],
    keywords: ['async', 'await', 'E87', 'async_rt', 'async_io', 'thread', 'sync', 'mutex', 'ring', 'atomic'],
    sections: [
      {
        id: 'async-state-machine-lesson',
        title: { ko: '`async fn` 상태 머신 & `E87` 규칙', en: '`async fn` State Machines & the `E87` Rule' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`snc_async.sn`은 `async fn`을 최대 128개 지역 변수와 중첩 루프를 보존하는 폴링 상태 머신으로 변환합니다. `.await` 지점에서 실행이 멈추고 재개될 때 댕글링 참조가 생기지 않도록, 차용된 참조(`borrow`)가 `.await`을 가로질러 살아 있으면 컴파일러가 `E87 (SN-ASYNC-001)`로 차단합니다. `block_on`과 `fut_poll`은 vtable 간접 호출을 수행하므로 `effects { mem, ffi }`가 필요합니다.',
              en: '`snc_async.sn` compiles `async fn` into stackless state machines (up to 128 locals). Holding a borrow across `.await` is rejected statically with `E87`. Note that `block_on`/`fut_poll` require `effects { mem, ffi }`.'
            }
          }
        ]
      },
      {
        id: 'threads-atomics-ring-lesson',
        title: { ko: '네이티브 OS 스레드(`std.thread`) · 동기화(`std.sync`) · 락프리 `std.ring`', en: 'OS Threads, Sync Primitives & Lock-Free `std.ring`' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '실시간 오디오나 고처리량 서버처럼 락 경합을 피해야 하는 구간에서는 `std.sync` 뮤텍스 대신 **128B 캐시라인 패딩 락프리 MPMC 링버퍼(`std.ring`)**와 하드웨어 원자 연산(`atomic_load`/`store`/`add`/`cas`/`fence` — x86-64 `LOCK XADD/CMPXCHG`, ARM64 `LDAXR/STLXR/DMB ISH`)을 사용합니다. OS 워커 스레드는 네이티브 AOT에서 `thread_spawn(fn_addr(worker), arg)`와 `thread_join(h)`로 구동합니다.',
              en: 'For lock-free telemetry or worker queues, prefer `std.ring` (128B cache-line padded MPMC) and hardware atomics (`atomic_*`). Native AOT spawns OS threads via `thread_spawn(fn_addr(worker), arg)` and joins with `thread_join(h)`.'
            }
          }
        ]
      }
    ],
    lab: {
      id: 'lab-ch10-async-ring',
      title: { ko: '실습 10 (로컬 `snc`): `fut_join2` 비동기 합류 + `std.ring` 락프리 집계', en: 'Lab 10 (Local `snc`): `fut_join2` Async Join + Lock-Free `std.ring`' },
      runtimeScope: 'local',
      localCommand: 'snc run ch10_lab.sn --release',
      prompt: {
        ko: '로컬 `snc`에서 `fut_join2`로 두 Future 결과를 합산하고 `std.ring`에 push/pop해 합계 `550`이 출력되는지 확인해 보세요.',
        en: 'Run in local `snc` to combine `fut_join2` with a lock-free `std.ring` and verify output `550`.'
      },
      filename: 'ch10_lab.sn',
      starterCode: `use std.async_rt;
use std.ring;

pub fn main() -> i32 effects { io, mem, ffi } {
  let joined = block_on(fut_join2(fut_yield_n(1, 150), fut_yield_n(2, 250))); // 400
  let r = ring_new(8);
  defer { ring_free(r); }
  ring_try_push(r, 50);
  ring_try_push(r, 100);
  let own box = mem_alloc(8);
  let mut rsum = 0;
  while ring_try_pop(r, box) != 0 {
    rsum = rsum + mem_get_i64(box, 0);
  }
  print_i64(joined + rsum);
  return 0;
}`,
      solutionCode: `use std.async_rt;
use std.ring;

pub fn main() -> i32 effects { io, mem, ffi } {
  let joined = block_on(fut_join2(fut_yield_n(1, 150), fut_yield_n(2, 250))); // 400
  let r = ring_new(8);
  defer { ring_free(r); }
  ring_try_push(r, 50);
  ring_try_push(r, 100);
  let own box = mem_alloc(8);
  let mut rsum = 0;
  while ring_try_pop(r, box) != 0 {
    rsum = rsum + mem_get_i64(box, 0);
  }
  print_i64(joined + rsum);
  return 0;
}`,
      expectedOutputContains: ['550'],
      expectedExitCode: 0,
      hint: {
        ko: '`block_on`은 내부 폴링 vtable 호출 때문에 `effects { io, mem, ffi }`가 필요합니다.',
        en: '`block_on` requires `ffi` in addition to `io, mem`.'
      }
    },
    quiz: [
      {
        id: 'q-ch10-1',
        question: {
          ko: '`async fn` 안에서 `borrow` 참조를 `.await` 중단점 너머까지 유지할 때 발생하는 컴파일 오류는?',
          en: 'Which compile error prevents holding a borrow across an `.await` point?'
        },
        options: [
          { ko: '`E87 (SN-ASYNC-001)`', en: '`E87 (SN-ASYNC-001)`' },
          { ko: '`E83 (SN-MATCH-001)`', en: '`E83 (SN-MATCH-001)`' },
          { ko: '`E94 (E_OWN_FBIP_NOT_UNIQUE)`', en: '`E94 (E_OWN_FBIP_NOT_UNIQUE)`' }
        ],
        correctIndex: 0,
        explanation: {
          ko: '`.await` 경계를 넘는 대여 참조는 `E87 (SN-ASYNC-001)`로 정적 차단됩니다.',
          en: 'Borrows crossing `.await` are statically rejected with `E87 (SN-ASYNC-001)`.'
        }
      }
    ],
    relatedDocSlugs: ['async-concurrency', 'stdlib-catalog']
  }
];
