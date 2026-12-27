import type { WikiArticle } from '../../types/wiki';

export const STDLIB_GUIDES_ARTICLES: readonly WikiArticle[] = [
  {
    slug: 'strings-collections',
    category: 'language',
    badge: { ko: '문자열 · UTF-8 · 컬렉션 완전 가이드', en: 'Strings, UTF-8 & Collections' },
    title: {
      ko: '문자열(`str` · `std.str` · `std.utf8`) · 슬라이스 · 컬렉션 완전 가이드',
      en: 'Complete Guide: Strings, UTF-8, Slices & Collections'
    },
    summary: {
      ko: '불변 NUL-종료 `str` 리터럴과 동적 힙 문자열 `std.str`, RFC 3629 엄격 `std.utf8`, 경계 안전 `std.slice`/`tup2`·`tup3`, `std.vec`·`std.map`·`std.collections`(`StrMap`/Introsort/이진탐색)·`std.iter`의 내부 레이아웃, 반환 규약, 실전 패턴과 흔한 함정을 총정리합니다.',
      en: 'Deep dive into NUL-terminated `str` literals, dynamic `std.str`, strict RFC 3629 `std.utf8`, bounds-checked `std.slice`/tuples, and `std.vec`/`std.map`/`std.collections` (`StrMap`, Introsort, binary search)/`std.iter` — with memory layouts, return conventions, verified examples, and gotchas.'
    },
    keywords: [
      'str',
      'string',
      'std.str',
      'utf8',
      'slice',
      'tuple',
      'tup2',
      'tup3',
      'vec',
      'map',
      'strmap',
      'collections',
      'sort',
      'introsort',
      'bsearch',
      'iter',
      '문자열',
      '컬렉션',
      '정렬'
    ],
    sections: [
      {
        id: 'str-literal-vs-std-str',
        title: { ko: '`str` 리터럴 vs `std.str` 동적 문자열 — 차이점과 변환 규칙', en: '`str` Literals vs Dynamic `std.str` — Representation & Conversions' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: 'Synapse 입문자가 가장 먼저 알아야 할 핵심 구분은 **읽기 전용 `str` 리터럴**과 **동적 가변 문자열 `std.str`**의 차이입니다. 코드에 적는 `"hello"`는 바이너리의 읽기 전용 문자열 풀에 저장된 NUL-종료(`\\0`) C 문자열 포인터이며 직접 바이트를 덮어쓰면 안 됩니다(VM 샌드박스에서는 `E_VM_OOB 109`로 즉시 차단). 반면 런타임에 문자열을 조립·수정·슬라이싱할 때는 `std.str`의 `str_new()`를 사용합니다.',
              en: 'The first distinction to master in Synapse is **immutable `str` literals** vs **mutable dynamic `std.str` buffers**. A literal like `"hello"` is a read-only NUL-terminated UTF-8 pointer in the string pool (writing into it is illegal and trapped by `--sandbox` with `E_VM_OOB 109`). For runtime building, slicing, and concatenation, use `std.str` (`str_new()`).'
            }
          },
          {
            kind: 'table',
            caption: { ko: '문자열 표현별 내부 구조 · 소유권 · 권장 용도', en: 'String Representations, Ownership & Conversions' },
            columns: [
              { label: { ko: '표현', en: 'Type / Module' } },
              { label: { ko: '내부 메모리 레이아웃', en: 'Memory Layout' } },
              { label: { ko: '가변성 & 해제', en: 'Mutability & Cleanup' } },
              { label: { ko: '상호 변환 함수', en: 'Conversions' } }
            ],
            rows: [
              ['`str` 리터럴', 'NUL-종료 UTF-8 읽기 전용 포인터 (8B)', { ko: '불변 · 해제 불필요 (`s1 + s2`는 새 버퍼 생성)', en: 'Immutable · no free needed (`s1 + s2` allocates new string)' }, '`str_from_cstr(lit)` → `std.str`'],
              ['`std.str` 핸들', '24B 헤더 `[0]=buf, [1]=len, [2]=cap` + `buf[cap+1]` (항상 NUL 유지)', { ko: '가변 · 자동 2배 확장 · `str_free(s)` 필수', en: 'Mutable · 2× growth · must call `str_free(s)`' }, '`str_as_cstr(s)` → C/FFI 포인터'],
              ['원시 바이트 버퍼', '`mem_alloc(N)` + `mem_get_u8` / `mem_set_u8`', { ko: '고정 크기 · `let own` 또는 `mem_free`', en: 'Fixed size · `let own` or `mem_free`' }, '`sys_write_buf(ptr, len)`, `utf8_is_valid(ptr, len)`']
            ]
          },
          {
            kind: 'callout',
            tone: 'warning',
            title: { ko: '함정 (Gotcha): `str_as_cstr(s)` 포인터는 `str_push_*` 이후 무효화될 수 있습니다', en: 'Gotcha: `str_as_cstr(s)` Can Be Invalidated After `str_push_*`' },
            body: {
              ko: '`str_push_byte`나 `str_push_cstr`로 용량이 2배 재할당되면 기존 내부 버퍼가 `mem_free`되고 새 버퍼로 교체됩니다. 따라서 `str_as_cstr(s)`로 얻은 포인터는 문자열을 모두 조립한 직후 소비(`sys_write_buf`, `fs_read_bytes`, `strmap_set` 등)하거나 별도 복사본을 만드세요.',
              en: 'When `str_push_byte` or `str_push_cstr` grows capacity (2×), the old internal buffer is freed. Always consume `str_as_cstr(s)` after finishing mutations or duplicate it.'
            }
          }
        ]
      },
      {
        id: 'utf8-validation-codec',
        title: { ko: '엄격한 RFC 3629 UTF-8 검증·디코딩·인코딩 (`std.utf8`)', en: 'Strict RFC 3629 UTF-8 Validation & Codec (`std.utf8`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.utf8`은 과장 인코딩(overlong sequence), UTF-16 서로게이트(`0xD800..0xDFFF`), 범위 초과(`> 0x10FFFF`)를 모두 거부하는 RFC 3629 준수 코덱입니다. 바이트 길이(`str_len`)와 실제 유니코드 문자 수(`utf8_char_count`)는 한글·이모지에서 다르므로 텍스트 편집기·파서에서는 반드시 `utf8_decode_at`으로 코드포인트 단위로 순회하세요.',
              en: '`std.utf8` enforces RFC 3629 strictly, rejecting overlong encodings, UTF-16 surrogates (`0xD800..0xDFFF`), and codepoints `> 0x10FFFF`. Because byte length differs from Unicode scalar count for CJK/emoji, iterate using `utf8_decode_at`.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '함수 (`use std.utf8;`)', en: 'Function (`use std.utf8;`)' } },
              { label: { ko: '반환 규약', en: 'Return Convention' } },
              { label: { ko: '동작 설명', en: 'Behavior' } }
            ],
            rows: [
              ['`utf8_is_valid(buf, len)`', '`1` 유효 · `0` 무효', { ko: '버퍼 전체의 RFC 3629 유효성 검사 (빈 버퍼 `len == 0`은 `1`)', en: 'Validate entire buffer against RFC 3629 (empty returns `1`)' }],
              ['`utf8_char_count(buf, len)`', '`>= 0` 문자 수 · `-1` 무효', { ko: 'UTF-8 바이트 시퀀스의 유니코드 스칼라 개수 반환', en: 'Count Unicode scalar values (`-1` on invalid UTF-8)' }],
              ['`utf8_decode_at(buf, len, pos, out_cp)`', '`1..4` 소비 바이트 · `-1` 오류', { ko: '`pos`에서 1문자 디코딩해 `out_cp[0]`에 코드포인트 기록', en: 'Decode one codepoint at `pos` into `out_cp[0]`, returning width `1..4`' }],
              ['`utf8_encode_checked(cp, out, pos, cap)`', '`1..4` 기록 바이트 · `-1` 실패', { ko: '`out_cap` 경계를 검사하며 코드포인트 `cp`를 UTF-8 인코딩', en: 'Bounds-checked UTF-8 encoder into `out[pos..cap]`' }]
            ]
          }
        ]
      },
      {
        id: 'collections-layouts-and-contracts',
        title: { ko: '컬렉션 (`std.vec` · `std.map` · `std.collections` · `std.slice` · `std.iter`) 내부 구조 & 반환 규약', en: 'Collections Internals & Return Conventions' },
        blocks: [
          {
            kind: 'table',
            caption: { ko: '표준 컨테이너 레이아웃 · 시간 복잡도 · 핵심 반환 규약', en: 'Standard Containers: Layout, Complexity & Return Contracts' },
            columns: [
              { label: { ko: '컨테이너 (모듈)', en: 'Container (Module)' } },
              { label: { ko: '헤더 레이아웃 & 알고리즘', en: 'Layout & Algorithm' } },
              { label: { ko: '반환 규약 & 안전 API', en: 'Return Conventions & Safe APIs' } }
            ],
            rows: [
              ['`Vec<i64>` (`std.vec`)', '24B `[data, len, cap]` · 최소 cap 4 · 2배 확장', { ko: '`vec_get`은 범위 외 시 `0` 반환(값 `0`과 모호). 구분이 필요하면 **`vec_try_get(v, i, out)`**(`1`=성공/`0`=범위 외) 사용!', en: '`vec_get` returns `0` out-of-bounds; use **`vec_try_get(v, i, out)`** (`1`=ok/`0`=oob) when `0` is a valid element.' }],
              ['`Map<i64, i64>` (`std.map`)', 'SplitMix64 해시 · 인터리브드 오픈 어드레싱 · 자동 리해싱', { ko: '`map_put(m, k, v)` 삽입/갱신 · **`map_try_get(m, k, out)`**(`1`=존재/`0`=부재) · `map_free(m)`', en: '`map_put`, **`map_try_get(m, k, out)`** (`1`=found/`0`=missing), `map_free`' }],
              ['`StrMap` (`std.collections`)', '48B `[keys, vals, state(0/1/2), len, cap, filled]` · FNV-1a · 70% 부하율 툼스톤 청소/재해싱', { ko: '`strmap_set`은 키 문자열을 내부 복제(`1`=신규/`0`=갱신/`-1`=오류). `strmap_get(m, k, out)`(`1`/`0`), `strmap_free(m)`이 복제된 키까지 일괄 해제', en: '`strmap_set` duplicates key strings (`1`=new/`0`=updated/`-1`=err); `strmap_free` frees all duplicated keys.' }],
              ['Introsort & 이진탐색 (`std.collections`)', 'Median-of-3 퀵정렬 + 깊이 `2*log2(n)` 초과 시 힙정렬 폴백 + `<=16` 삽입정렬 (스택 `O(log n)` 보장)', { ko: '`sort_i64(arr, len)`, `vec_sort_i64(v)`, `bsearch_i64(arr, len, target)` / `vec_bsearch_i64(v, target)` (미발견 시 `-1`)', en: 'Worst-case O(n log n) Introsort (`sort_i64`/`vec_sort_i64`) and O(log n) `bsearch_i64` (`-1` if absent).' }],
              ['`Slice` & `Tuple` (`std.slice`)', '16B `[data_ptr, len]` 팻 포인터 · `tup2`(16B)/`tup3`(24B) `t.0`/`t.1`/`t.2` 구문 직결', { ko: '`slice_sub(s, lo, hi)`는 O(1) 뷰 생성(복사 없음, `slice_free`로 헤더만 해제). `tup_free(t)`로 튜플 해제', en: '`slice_sub` creates an O(1) subview header (`slice_free` releases header only); free tuples with `tup_free`.' }],
              ['`RangeIter` / `SliceIter` (`std.iter`)', '24B `[cur/buf, end/idx, step/len]` · `std.option` 연동', { ko: '`range_iter_next(it)` / `slice_iter_next(it)`는 `Option` 반환 (`opt_is_some`/`opt_unwrap` + `opt_free`)', en: 'Returns tagged `std.option` handles (`opt_is_some`/`opt_unwrap` + `opt_free`).' }]
            ]
          }
        ]
      },
      {
        id: 'strings-collections-full-example',
        title: { ko: '완전 실행 예제: UTF-8 문자열 빌더 · StrMap · Vec Introsort · 이진탐색', en: 'Complete Verified Example: UTF-8, StrMap, Vec Introsort & Binary Search' },
        blocks: [
          {
            kind: 'code',
            lang: 'sn',
            filename: 'strings_collections_demo.sn',
            caption: {
              ko: '실행 명령: `snc run strings_collections_demo.sn --vm --leak-fail` → 출력: `3` / `42` / `2` (메모리 누수 0B)',
              en: 'Run: `snc run strings_collections_demo.sn --vm --leak-fail` → Output: `3` / `42` / `2` (0-byte leak)'
            },
            code: `use std.str;
use std.utf8;
use std.vec;
use std.collections;

pub fn main() -> i32 effects { io, mem } {
  // 1) 동적 UTF-8 문자열 조립 & 문자 수 검증
  let s = str_new(32);
  defer { str_free(s); }
  str_push_cstr(s, "A");
  let own ubuf = mem_alloc(16);
  let w = utf8_encode_checked(0xD55C, ubuf, 0, 16); // '한' (3B UTF-8)
  let mut k = 0;
  while k < w {
    str_push_byte(s, mem_get_u8(ubuf, k));
    k = k + 1;
  }
  str_push_cstr(s, "!");
  let chars = utf8_char_count(str_as_cstr(s), str_len(s)); // 3 ('A', '한', '!')
  print_i64(chars);

  // 2) 문자열 키 해시맵 StrMap (내부 키 복제 및 strmap_free 일괄 해제)
  let sm = strmap_new(16);
  defer { strmap_free(sm); }
  strmap_set(sm, "gain", 42);
  strmap_set(sm, "freq", 440);
  let own out = mem_alloc(8);
  if strmap_get(sm, "gain", out) != 0 {
    print_i64(mem_get_i64(out, 0)); // 42
  }

  // 3) Vec<i64> 제자리 Introsort + O(log n) 이진탐색
  let v = vec_new(8);
  defer { vec_free(v); }
  vec_push(v, 90);
  vec_push(v, 10);
  vec_push(v, 42);
  vec_push(v, 25);
  vec_sort_i64(v);                          // [10, 25, 42, 90]
  let idx = vec_bsearch_i64(v, 42);         // 2
  print_i64(idx);
  return 0;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'memory-primitives',
    category: 'runtime',
    badge: { ko: '소유권 · 내부가변성 · 세대 핸들 · 할당기', en: 'Ownership, Cell, GenHandle & Allocators' },
    title: {
      ko: '메모리 프리미티브: `std.own` · `std.cell` · `std.handle` · `std.alloc` · `std.arena`',
      en: 'Memory Primitives: `std.own`, `std.cell`, `std.handle`, `std.alloc` & `std.arena`'
    },
    summary: {
      ko: 'OWN-ISLAND 5계층과 함께 사용하는 1급 메모리 표준 모듈들의 메모리 레이아웃, `OwnBox`/`Rc`/`Arc`, 런타임 차용 검사 `Cell`/`RefCell`, UAF/ABA를 원천 차단하는 64비트 세대 핸들 `SlotPool`, 7-클래스 슬랩 `std.alloc`, O(1) 선형 `std.arena` 선택 기준을 정리합니다.',
      en: 'Complete reference for first-class memory modules alongside OWN-ISLAND: `OwnBox`/`Rc`/`Arc` (`std.own`), `Cell`/`RefCell` (`std.cell`), UAF/ABA-proof 64-bit `GenHandle`/`SlotPool` (`std.handle`), 7-class slab (`std.alloc`), and linear `std.arena`.'
    },
    keywords: [
      'own',
      'own_box',
      'rc',
      'arc',
      'cell',
      'refcell',
      'handle',
      'gen_handle',
      'slot_pool',
      'slab',
      'alloc',
      'arena',
      'uaf',
      'aba',
      '메모리'
    ],
    sections: [
      {
        id: 'memory-chooser-matrix',
        title: { ko: '워크로드별 메모리 프리미티브 선택 의사결정표', en: 'Memory Primitive Decision Matrix' },
        blocks: [
          {
            kind: 'table',
            columns: [
              { label: { ko: '시나리오', en: 'Workload Scenario' } },
              { label: { ko: '권장 모듈 / 기능', en: 'Recommended Module' } },
              { label: { ko: '특징 & 해제 비용', en: 'Properties & Reclamation' } }
            ],
            rows: [
              [{ ko: '단일 함수 스코프 임시 버퍼', en: 'Single-scope temporary buffer' }, '`let own` / `region r(cap) { ... }`', { ko: '컴파일 타임 자동 해제(LIFO) · 헤더 0B', en: 'Compile-time LIFO cleanup · 0B header' }],
              [{ ko: '요청/프레임 단위 대량 객체 · 동결 공유', en: 'Per-request bulk graph / read-only sharing' }, '`std.island` (Tier 2/4) 또는 `std.arena`', { ko: 'O(1) 범프 할당 · O(1) 일괄 리셋/증발', en: 'O(1) bump alloc · O(1) bulk reset/drop' }],
              [{ ko: '단일 소유 이동 / 스레드 간 공유 카운트', en: 'Single-owner move / shared refcount' }, '`std.own` (`OwnBox` · `Rc` · `Arc`)', { ko: '`own_box_take`로 이중 해제 차단 · `Arc`는 `atomic_*` 스레드 안전', en: '`own_box_take` prevents double-free · `Arc` uses atomic refcount' }],
              [{ ko: '게임 엔티티 · DSP 노드 · No-OOM 핸들 테이블', en: 'Entities, DSP nodes, No-OOM handle tables' }, '`std.handle` (`GenHandle` + `SlotPool`)', { ko: '초기 1회 할당(런타임 OOM 0) · 24b 세대+8b 타입으로 UAF/ABA 100% 차단', en: 'Pre-allocated (0 runtime OOM) · 24b gen + 8b kind prevents UAF/ABA' }],
              [{ ko: '불변 인터페이스 뒤 내부 상태 갱신', en: 'Interior mutability behind shared handle' }, '`std.cell` (`Cell` · `RefCell`)', { ko: '차용 규칙 위반 시 패닉 대신 `-1` 안전 반환', en: 'Returns `-1` safely on borrow conflict instead of aborting' }],
              [{ ko: '고빈도 소형 고정 크기 객체 할당/해제', en: 'High-frequency small object churn' }, '`std.alloc` (`slab_new` 7-클래스 슬랩)', { ko: 'O(1) 사이즈 클래스별 프리리스트 할당/재사용', en: 'O(1) segregated size-class free-list allocation' }]
            ]
          }
        ]
      },
      {
        id: 'own-and-cell-details',
        title: { ko: '`std.own` (`OwnBox` · `Rc` · `Arc`) & `std.cell` (`Cell` · `RefCell`) 규약', en: '`std.own` & `std.cell` Contracts' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '`OwnBox` (24B: `[ptr, size, alive]`)', en: '`OwnBox` (24B: `[ptr, size, alive]`)' },
                text: {
                  ko: '`own_box_take(b)`는 내부 원시 포인터를 소유권 이전해 반환하면서 즉시 `alive=0, ptr=0`으로 무효화합니다. 이후 `own_box_drop(b)`를 호출해도 Double-Free 없이 안전하게 헤더만 정리합니다.',
                  en: '`own_box_take(b)` transfers the inner pointer and zeroes `alive`/`ptr`, so a subsequent `own_box_drop(b)` safely frees only the header without double-free.'
                }
              },
              {
                lead: { ko: '`Rc` (단일 스레드) vs `Arc` (원자적 멀티스레드)', en: '`Rc` (Single-Thread) vs `Arc` (Atomic Multi-Thread)' },
                text: {
                  ko: '`rc_clone`/`arc_clone`으로 참조 카운트를 늘리고 `rc_release`/`arc_release`로 감소시킵니다. 반환값은 남은 참조 수이며 `0`에 도달하는 순간 데이터와 헤더가 자동 해제됩니다.',
                  en: 'Increment with `rc_clone`/`arc_clone` and release with `rc_release`/`arc_release`; when the returned count hits `0`, both payload and header are freed.'
                }
              },
              {
                lead: { ko: '`RefCell` (16B: `[value, borrow_state]`)', en: '`RefCell` (16B: `[value, borrow_state]`)' },
                text: {
                  ko: '`borrow_state == 0`은 미대여, `> 0`은 공유 읽기 대여 수, `-1`은 배타 가변 대여 중입니다. 공유 대여가 남아 있을 때 `refcell_borrow_mut`을 호출하거나, 배타 대여(`-1`)가 아닌 상태에서 `refcell_set`을 호출하면 크래시 없이 `-1`을 반환합니다.',
                  en: '`borrow_state == 0` is free, `> 0` counts shared readers, and `-1` is an exclusive mutable borrow. Violating borrow rules or calling `refcell_set` without `-1` returns `-1` safely.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'gen-handle-slot-pool',
        title: { ko: '64비트 세대 핸들 `GenHandle` & No-OOM `SlotPool` (`std.handle`)', en: '64-Bit `GenHandle` & No-OOM `SlotPool` (`std.handle`)' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.handle`은 포인터 대신 64비트 세대 핸들 `[63..40] gen(24b, 1..16777215) | [39..32] kind(8b, 1..255) | [31..0] slot(32b)`을 사용합니다. `slot_pool_free`가 슬롯을 반납할 때마다 세대 번호(`gen`)를 증가시키므로, 해제된 구 핸들로 접근(UAF)하거나 같은 슬롯이 재할당된 뒤 접근(ABA), 혹은 다른 타입(`kind`) 풀에 잘못 전달해도 `slot_pool_get`/`slot_pool_set`이 즉시 `0`을 반환해 차단합니다.',
              en: '`std.handle` packs `[63..40] gen (24b) | [39..32] kind (8b) | [31..0] slot (32b)` into a 64-bit word. Every `slot_pool_free` bumps `gen`, so stale UAF handles, reused-slot ABA handles, and wrong-`kind` handles all safely return `0`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'memory_primitives_demo.sn',
            caption: {
              ko: '실행 명령: `snc run memory_primitives_demo.sn --vm --leak-fail` → 출력: `1` / `777` / `0` / `99` (UAF 차단 + 누수 0B)',
              en: 'Run: `snc run memory_primitives_demo.sn --vm --leak-fail` → Output: `1` / `777` / `0` / `99` (UAF blocked, 0 leaks)'
            },
            code: `use std.handle;
use std.cell;
use std.alloc;

pub fn main() -> i32 effects { io, mem } {
  // 1) No-OOM SlotPool (kind = 7, 최대 16슬롯)
  let pool = slot_pool_new(16, 7);
  defer { slot_pool_destroy(pool); }
  let h1 = slot_pool_alloc(pool, 777);
  let own out = mem_alloc(8);
  let ok1 = slot_pool_get(pool, h1, out); // 1, out[0]=777
  print_i64(ok1);
  print_i64(mem_get_i64(out, 0));

  // 해제 후 동일 슬롯 재할당 -> 구 핸들 h1은 세대 불일치로 0 반환 (UAF/ABA 차단!)
  slot_pool_free(pool, h1);
  let h2 = slot_pool_alloc(pool, 888);
  let stale_ok = slot_pool_get(pool, h1, out); // 0
  print_i64(stale_ok);
  slot_pool_free(pool, h2);

  // 2) RefCell 런타임 차용 규칙 + 7-클래스 슬랩 할당기
  let rc = refcell_new(10);
  defer { refcell_free(rc); }
  if refcell_borrow_mut(rc) == 1 {
    refcell_set(rc, 99);
    refcell_release_mut(rc);
  }
  print_i64(refcell_get(rc)); // 99

  let sl = slab_new();
  defer { slab_destroy(sl); }
  let blk = slab_alloc(sl, 32);
  mem_set_i64(blk, 0, 123);
  slab_free(sl, blk, 32);
  return 0;
}`
          }
        ]
      }
    ]
  },
  {
    slug: 'math-audio-f128',
    category: 'domains',
    badge: { ko: '수학 · 128-bit dd128 · 난수 · 48kHz 오디오', en: 'Math, 128-bit dd128, RNG & Audio' },
    title: {
      ko: '수학(`std.math`) · 128-bit `dd128`(`std.f128`) · 난수(`std.rand`) · 오디오(`std.audio`)',
      en: 'Math (`std.math`), 128-bit `dd128` (`std.f128`), RNG (`std.rand`) & Audio (`std.audio`)'
    },
    summary: {
      ko: '외부 `libm` 없이 전 플랫폼 비트 동일하게 동작하는 `std.math`/`std.float` 초월함수, 106-bit 가수(-638 dB 노이즈 플로어) `std.f128` Double-Double 산술·스테레오 바이쿼드, 무편향 `std.rand`, 그리고 실시간 오디오 RAM 락·MMCSS Pro Audio `std.audio`를 정리합니다.',
      en: 'Reference for zero-`libm` transcendentals (`std.math`/`std.float`), 106-bit mantissa (-638 dB) `std.f128` Double-Double math & stereo biquads, unbiased `std.rand`, and real-time RAM-locked Pro Audio (`std.audio`).'
    },
    keywords: [
      'math',
      'float',
      'f128',
      'dd128',
      'double-double',
      'rand',
      'rng',
      'csprng',
      'audio',
      'biquad',
      'mmcss',
      'virtuallock',
      'f64_sin',
      'f64_exp',
      '수학',
      '오디오'
    ],
    sections: [
      {
        id: 'math-and-float',
        title: { ko: '0-Dep 계약 수학 & IEEE-754 초월함수 (`std.math` · `std.float`)', en: 'Zero-Dep Contract Math & IEEE-754 Transcendentals' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`std.math`는 C `libm` 링크 없이 순수 `.sn` Horner 다항식으로 `f64_sin`, `f64_cos`, `f64_tan`, `f64_exp`, `f64_log`를 구현하여 Windows·Linux·ARM64·WASM·VM 전 환경에서 오차 `< 1e-13`의 일관된 결과를 냅니다. 정수 헬퍼(`abs_i32`, `min_i32`, `max_i32`, `clamp_i32`, `sum_range`)는 `requires`/`ensures` SMT 계약이 내장되어 있습니다.',
              en: '`std.math` implements `f64_sin`, `f64_cos`, `f64_tan`, `f64_exp`, and `f64_log` in pure `.sn` Horner polynomials (`< 1e-13` error, zero `libm`) identically across Windows, Linux, ARM64, WASM, and VM, alongside SMT-contracted integer helpers.'
            }
          },
          {
            kind: 'table',
            columns: [
              { label: { ko: '모듈', en: 'Module' } },
              { label: { ko: '대표 함수', en: 'Key Functions' } },
              { label: { ko: '필수 effects', en: 'Effects' }, align: 'center' },
              { label: { ko: '특징', en: 'Notes' } }
            ],
            rows: [
              ['`std.math`', '`abs_i32`, `clamp_i32`, `sum_range`, `f64_sin`, `f64_cos`, `f64_tan`, `f64_exp`, `f64_log`', '`pure`', { ko: '외부 `libm` 0% · `f64_exp(>709)` `+Inf`, `f64_log(<0)` `NaN` 표준 처리', en: '0% `libm`; standard `+Inf`/`-Inf`/`NaN` edge handling' }],
              ['`std.float`', '`f64_from_ratio`, `f64_clamp`, `f64_abs`, `f64_max_precise`', '`pure`', { ko: '부동소수점 보조 연산 및 정밀 비교', en: 'IEEE-754 helper utilities and precise bounds' }],
              ['`std.rand`', '`rng_new(seed)`, `rng_next(r)`, `rng_range(r, lo, hi)`, `rng_free(r)`, `rng_os_u64()`', '`mem` (`rng_os_u64`: `io, ffi, mem`)', { ko: 'SplitMix64 결정론 PRNG + 기각 샘플링 무편향 `[lo, hi)` + OS CSPRNG(`BCryptGenRandom`)', en: 'SplitMix64 PRNG, rejection-sampled unbiased `[lo, hi)`, and OS CSPRNG' }]
            ]
          }
        ]
      },
      {
        id: 'dd128-precision',
        title: { ko: '106-bit Double-Double (`std.f128`) & 마스터링 Biquad', en: '106-Bit Double-Double (`std.f128`) & Mastering Biquad' },
        blocks: [
          {
            kind: 'paragraph',
            text: {
              ko: '`dd128`은 16바이트 `[hi: f64, lo: f64]` 쌍으로 **106-bit 유효 가수(십진 약 32자리, `-638 dB` 노이즈 플로어)**를 표현합니다. 하드웨어 `f64_fma`(SSE2에서는 Dekker 무오차 폴백) 기반 TwoProd와 Knuth TwoSum을 사용하며, `dd128_add`/`sub`/`mul`/`div` 모두 **런타임 힙 할당 0회**로 실시간 DSP 콜백에서 안전하게 호출할 수 있습니다.',
              en: '`dd128` stores a 16-byte `[hi: f64, lo: f64]` pair providing **106 bits of mantissa (~32 decimal digits, `-638 dB` floor)** via FMA3 TwoProd + Knuth TwoSum with **zero heap allocations** inside `dd128_add`/`sub`/`mul`/`div`.'
            }
          },
          {
            kind: 'code',
            lang: 'sn',
            filename: 'f128_rand_demo.sn',
            caption: {
              ko: '실행 명령: `snc run f128_rand_demo.sn --vm --leak-fail` → 출력: `3` / `1` (106-bit 산술 + 무편향 난수, 누수 0B)',
              en: 'Run: `snc run f128_rand_demo.sn --vm --leak-fail` → Output: `3` / `1` (106-bit arithmetic + unbiased RNG)'
            },
            code: `use std.f128;
use std.rand;

pub fn main() -> i32 effects { io, mem } {
  // 1) 128-bit Double-Double 나눗셈 (10 / 3)
  let a = dd128_new();
  let b = dd128_new();
  let q = dd128_new();
  defer { mem_free(a); mem_free(b); mem_free(q); }

  dd128_set_i64(a, 10);
  dd128_set_i64(b, 3);
  dd128_div(q, a, b);
  print_i64(f64_to_i64(dd128_hi(q))); // 3 (lo에 잔여 정밀도 보존)

  // 2) 결정론 SplitMix64 무편향 범위 난수 [10, 20)
  let rng = rng_new(12345);
  defer { rng_free(rng); }
  let v = rng_range(rng, 10, 20);
  if v >= 10 && v < 20 {
    print_i64(1);
  }
  return 0;
}`
          }
        ]
      },
      {
        id: 'realtime-audio-dsp',
        title: { ko: '실시간 48kHz 오디오 RAM 락 & Anti-Denormal Biquad (`std.audio`)', en: 'Real-Time 48kHz RAM Locking & Anti-Denormal Biquad (`std.audio`)' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                lead: { ko: '물리 RAM 고정 (`audio_lock_ram` / `audio_unlock_ram`, `effects { ffi, mem }`)', en: 'Physical RAM Pinning (`audio_lock_ram` / `audio_unlock_ram`)' },
                text: {
                  ko: 'Windows `VirtualLock`(Linux는 `std.audio_posix`의 `audio_posix_lock_ram` / `mlock`)으로 오디오 버퍼가 스왑아웃되지 않도록 고정해 오디오 콜백 중 하드 페이지 폴트(xrun/클릭 노이즈)를 0%로 차단합니다.',
                  en: 'Pins audio ring/DSP buffers in RAM via Win32 `VirtualLock` (or POSIX `mlock` in `std.audio_posix`) to eliminate hard page-fault audio dropouts.'
                }
              },
              {
                lead: { ko: 'Windows MMCSS Pro Audio 스케줄러 (`audio_enter_pro_audio` / `audio_leave_pro_audio`)', en: 'Windows MMCSS Pro Audio Thread Registration' },
                text: {
                  ko: '`avrt.dll`의 `AvSetMmThreadCharacteristicsA("Pro Audio", ...)`를 호출해 오디오 스레드를 저지연 실시간 우선순위로 승격합니다.',
                  en: 'Registers the audio thread with Windows MMCSS `"Pro Audio"` priority via `avrt.dll`.'
                }
              },
              {
                lead: { ko: 'Direct Form II Transposed Biquad (`biquad_new` · `biquad_process_f32` · `biquad_free`)', en: 'Direct Form II Transposed Biquad (`biquad_process_f32`)' },
                text: {
                  ko: '내부 연산은 `f64_fma`로 수행하며 `1e-25` 임계값 미만 상태를 `0.0`으로 플러시(Anti-Denormal FTZ)해 무음 구간 CPU 스파이크를 원천 방지합니다.',
                  en: 'Computes state updates in `f64_fma` with a `1e-25` anti-denormal flush-to-zero guard to prevent silent-input CPU spikes.'
                }
              }
            ]
          }
        ]
      }
    ]
  }
];
