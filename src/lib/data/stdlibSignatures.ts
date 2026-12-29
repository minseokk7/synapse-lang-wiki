// Auto-extracted from D:\synapse-lang\std\*.sn & packages\synapse-dsp-ui\src\*.sn
// Ground-truth deduplicated public function signatures, required effects, layout notes, and API docs.

export interface StdFunctionApiDoc {
  readonly name: string;
  readonly signature: string;
  readonly effects: readonly string[];
  readonly doc: string;
}

export interface StdModuleApiDetail {
  readonly headerNotes: readonly string[];
  readonly effects: readonly string[];
  readonly functions: readonly StdFunctionApiDoc[];
  readonly signatures: readonly string[];
}

export const STD_MODULE_API_DETAILS: Readonly<Record<string, StdModuleApiDetail>> = {
  "std.alloc": {
    "headerNotes": [
      "- 0-Dep 순수.sn 구현: 8개 크기 클래스 (16, 32, 64, 128, 256, 512, 1024, 2048 B)",
      "- OS HeapAlloc/HeapFree 잠금·시스템콜 우회 -> O(1) 인트루시브 프리리스트 팝/푸시 (~3ns)",
      "- 64KB 백킹 슬랩 리스트를 안전 추적하여 slab_destroy() 시 0-Leak 완전 해제 보장"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "slab_class_of",
        "signature": "pub fn slab_class_of(sz: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "7-클래스 O(1) 세그리게이트 슬랩 할당기 조회/통계 연산"
      },
      {
        "name": "slab_class_bytes",
        "signature": "pub fn slab_class_bytes(cls: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "7-클래스 O(1) 세그리게이트 슬랩 할당기 조회/통계 연산"
      },
      {
        "name": "slab_new",
        "signature": "pub fn slab_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "slab_alloc",
        "signature": "pub fn slab_alloc(a: i64, sz: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정 크기 슬롯/메모리 할당 후 포인터/핸들 반환 (실패 시 0)"
      },
      {
        "name": "slab_free",
        "signature": "pub fn slab_free(a: i64, ptr: i64, sz: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "slab_stats_live",
        "signature": "pub fn slab_stats_live(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "7-클래스 O(1) 세그리게이트 슬랩 할당기 조회/통계 연산"
      },
      {
        "name": "slab_stats_slabs",
        "signature": "pub fn slab_stats_slabs(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "7-클래스 O(1) 세그리게이트 슬랩 할당기 조회/통계 연산"
      },
      {
        "name": "slab_destroy",
        "signature": "pub fn slab_destroy(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn slab_class_of(sz: i64) -> i64 effects { pure }",
      "pub fn slab_class_bytes(cls: i64) -> i64 effects { pure }",
      "pub fn slab_new() -> i64 effects { mem }",
      "pub fn slab_alloc(a: i64, sz: i64) -> i64 effects { mem }",
      "pub fn slab_free(a: i64, ptr: i64, sz: i64) -> i64 effects { mem }",
      "pub fn slab_stats_live(a: i64) -> i64 effects { mem }",
      "pub fn slab_stats_slabs(a: i64) -> i64 effects { mem }",
      "pub fn slab_destroy(a: i64) -> i64 effects { mem }"
    ]
  },
  "std.arena": {
    "headerNotes": [
      "선형 아레나 할당기",
      "헤더 레이아웃: [0]=buf, [1]=cap, [2]=used (24B)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "arena_new",
        "signature": "pub fn arena_new(cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "arena_alloc",
        "signature": "pub fn arena_alloc(a: i64, size: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정 크기 슬롯/메모리 할당 후 포인터/핸들 반환 (실패 시 0)"
      },
      {
        "name": "arena_used",
        "signature": "pub fn arena_used(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 선형 범프 아레나/리전 상태 조회 또는 관리"
      },
      {
        "name": "arena_reset",
        "signature": "pub fn arena_reset(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "arena_free",
        "signature": "pub fn arena_free(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn arena_new(cap: i64) -> i64 effects { mem }",
      "pub fn arena_alloc(a: i64, size: i64) -> i64 effects { mem }",
      "pub fn arena_used(a: i64) -> i64 effects { mem }",
      "pub fn arena_reset(a: i64) -> i64 effects { mem }",
      "pub fn arena_free(a: i64) -> i64 effects { mem }"
    ]
  },
  "std.async_io": {
    "headerNotes": [],
    "effects": [
      "io",
      "mem"
    ],
    "functions": [
      {
        "name": "fut_sleep_ms",
        "signature": "pub fn fut_sleep_ms(ms: i64) -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "지정된 ms 이후 Ready가 되는 0-Dep 크로스플랫폼 비동기 타이머 Future"
      },
      {
        "name": "fut_chan_recv",
        "signature": "pub fn fut_chan_recv(ch: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "std.sync Channel에서 메시지가 도착할 때까지 논블로킹 양보(Pending)하는 Future"
      },
      {
        "name": "fut_sock_readable",
        "signature": "pub fn fut_sock_readable(sock_fd: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "스택리스 Async/Await Future 폴링·조합·협력적 런타임 제어"
      },
      {
        "name": "fut_timeout",
        "signature": "pub fn fut_timeout(inner_fut: i64, ms: i64) -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "타임아웃 조합기: inner가 ms 내 완료되면 inner 결과, 초과 시 1(타이머) 반환"
      }
    ],
    "signatures": [
      "pub fn fut_sleep_ms(ms: i64) -> i64 effects { io, mem }",
      "pub fn fut_chan_recv(ch: i64) -> i64 effects { mem }",
      "pub fn fut_sock_readable(sock_fd: i64) -> i64 effects { mem }",
      "pub fn fut_timeout(inner_fut: i64, ms: i64) -> i64 effects { io, mem }"
    ]
  },
  "std.async_rt": {
    "headerNotes": [
      "Synapse Lang 스택리스(Stackless) Async/Await 협력적 런타임 (std/async_rt.sn)",
      "Future 프레임 표준 레이아웃 (최소 32B):",
      "[0] = state (0..N, -1=완료)",
      "[1] = result (i64)"
    ],
    "effects": [
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "fut_ready",
        "signature": "pub fn fut_ready(val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "[3] = poll_fn_ptr (`fn(fut: i64) -> i64`, 0이면 즉시 Ready) · [4..] = 캡처된 상태 머신 변수 및 자식 Future 포인터"
      },
      {
        "name": "fut_yield_n",
        "signature": "pub fn fut_yield_n(n: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "n회 Pending 양보(yield) 후 val로 완료되는 협력적 비동기 Future"
      },
      {
        "name": "fut_poll",
        "signature": "pub fn fut_poll(f: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "fut_poll 표준 API 함수"
      },
      {
        "name": "fut_result",
        "signature": "pub fn fut_result(f: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_result 표준 API 함수"
      },
      {
        "name": "fut_free",
        "signature": "pub fn fut_free(f: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "- async fn(state bit 30 = 0x40000000): 활성 자식 Future([4]) 재귀 해제 · - 소유 원시 버퍼(bit 28 = 0x10000000 -> [4], bit 29 = 0x20000000 -> [5]): 안전 mem_free"
      },
      {
        "name": "block_on",
        "signature": "pub fn block_on(f: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "단일 Future를 완료까지 구동 후 결과 반환 및 프레임 해제 (적응형 백오프 적용)"
      },
      {
        "name": "rt_new",
        "signature": "pub fn rt_new(cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "rt 헤더 (48B): [0]=tasks_arr, [1]=cnt, [2]=cap, [3]=total_polls, [4]=det_mode(0|1), [5]=virtual_ticks"
      },
      {
        "name": "rt_new_deterministic",
        "signature": "pub fn rt_new_deterministic(cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 가상-틱 스케줄러: OS 백오프/슬립 없이 라운드당 정확히 1 가상 틱 전진 (재현 가능한 테스트/시뮬레이션용)"
      },
      {
        "name": "rt_virtual_ticks",
        "signature": "pub fn rt_virtual_ticks(rt: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "rt_virtual_ticks 표준 API 함수"
      },
      {
        "name": "rt_tick",
        "signature": "pub fn rt_tick(rt: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "결정론적 스케줄러 1 가상 틱(1 라운드) 수동 전진: 미완료 잔여 태스크 수 반환"
      },
      {
        "name": "rt_spawn",
        "signature": "pub fn rt_spawn(rt: i64, fut: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "rt_spawn 표준 API 함수"
      },
      {
        "name": "rt_run_all_sum",
        "signature": "pub fn rt_run_all_sum(rt: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "등록된 모든 Future를 인터리빙(라운드-로빈)으로 완료까지 구동 후 결과 합계 반환"
      },
      {
        "name": "rt_total_polls",
        "signature": "pub fn rt_total_polls(rt: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "rt_total_polls 표준 API 함수"
      },
      {
        "name": "rt_free",
        "signature": "pub fn rt_free(rt: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "rt_free 표준 API 함수"
      },
      {
        "name": "fut_join2",
        "signature": "pub fn fut_join2(fa: i64, fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 Future를 동시 폴링하여 모두 완료되면 결과 합을 반환하는 join 조합기"
      },
      {
        "name": "fut_select2",
        "signature": "pub fn fut_select2(fa: i64, fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 Future 중 먼저 완료되는 쪽의 결과를 즉시 반환하고 나머지 취소(해제)하는 select 조합기"
      },
      {
        "name": "fut_select2_winner",
        "signature": "pub fn fut_select2_winner(f: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_select2_winner 표준 API 함수"
      },
      {
        "name": "fut_timeout_ticks",
        "signature": "pub fn fut_timeout_ticks(child: i64, max_ticks: i64, fallback_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "max_ticks 이내에 child가 완료되지 않으면 즉시 자식 Future를 취소(0-leak)하고 fallback_val 반환"
      },
      {
        "name": "fut_timeout_ticks_expired",
        "signature": "pub fn fut_timeout_ticks_expired(f: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_timeout_ticks_expired 표준 API 함수"
      },
      {
        "name": "fut_scope_new",
        "signature": "pub fn fut_scope_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scope 헤더 (40B): [0]=tasks_arr, [1]=cnt, [2]=cap, [3]=polls, [4]=winner_idx"
      },
      {
        "name": "fut_scope_spawn",
        "signature": "pub fn fut_scope_spawn(sc: i64, fut: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_scope_spawn 표준 API 함수"
      },
      {
        "name": "fut_scope_wait_all",
        "signature": "pub fn fut_scope_wait_all(sc: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "스코프 내 모든 태스크를 결정론적 라운드-로빈으로 완료까지 실행 후 합계 반환 (종료 시 전부 해제)"
      },
      {
        "name": "fut_scope_race",
        "signature": "pub fn fut_scope_race(sc: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "스코프 내 최초 완료 태스크의 결과를 반환하고 나머지 미완료 태스크 전부 즉시 취소(0-leak)"
      },
      {
        "name": "fut_scope_winner",
        "signature": "pub fn fut_scope_winner(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_scope_winner 표준 API 함수"
      },
      {
        "name": "fut_scope_polls",
        "signature": "pub fn fut_scope_polls(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_scope_polls 표준 API 함수"
      },
      {
        "name": "fut_scope_free",
        "signature": "pub fn fut_scope_free(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "fut_scope_free 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn fut_ready(val: i64) -> i64 effects { mem }",
      "pub fn fut_yield_n(n: i64, val: i64) -> i64 effects { mem }",
      "pub fn fut_poll(f: i64) -> i64 effects { mem, ffi }",
      "pub fn fut_result(f: i64) -> i64 effects { mem }",
      "pub fn fut_free(f: i64) -> i64 effects { mem }",
      "pub fn block_on(f: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_new(cap: i64) -> i64 effects { mem }",
      "pub fn rt_new_deterministic(cap: i64) -> i64 effects { mem }",
      "pub fn rt_virtual_ticks(rt: i64) -> i64 effects { mem }",
      "pub fn rt_tick(rt: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_spawn(rt: i64, fut: i64) -> i64 effects { mem }",
      "pub fn rt_run_all_sum(rt: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_total_polls(rt: i64) -> i64 effects { mem }",
      "pub fn rt_free(rt: i64) -> i64 effects { mem }",
      "pub fn fut_join2(fa: i64, fb: i64) -> i64 effects { mem }",
      "pub fn fut_select2(fa: i64, fb: i64) -> i64 effects { mem }",
      "pub fn fut_select2_winner(f: i64) -> i64 effects { mem }",
      "pub fn fut_timeout_ticks(child: i64, max_ticks: i64, fallback_val: i64) -> i64 effects { mem }",
      "pub fn fut_timeout_ticks_expired(f: i64) -> i64 effects { mem }",
      "pub fn fut_scope_new() -> i64 effects { mem }",
      "pub fn fut_scope_spawn(sc: i64, fut: i64) -> i64 effects { mem }",
      "pub fn fut_scope_wait_all(sc: i64) -> i64 effects { mem, ffi }",
      "pub fn fut_scope_race(sc: i64) -> i64 effects { mem, ffi }",
      "pub fn fut_scope_winner(sc: i64) -> i64 effects { mem }",
      "pub fn fut_scope_polls(sc: i64) -> i64 effects { mem }",
      "pub fn fut_scope_free(sc: i64) -> i64 effects { mem }"
    ]
  },
  "std.atomic": {
    "headerNotes": [
      "- x86-64 하드웨어 atomic_load / atomic_store(xchg) / atomic_add(lock xadd) / atomic_cas(lock cmpxchg) / atomic_fence(mfence)",
      "- SPSC 링버퍼: head(+0B)와 tail(+64B)을 64B 캐시라인 분리하여 멀티코어 False Sharing 0%",
      "헤더(192B): [0]=head, [8]=tail(+64B), [16]=cap(+128B), [17]=mask(+136B), [18]=buf(+144B)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "atomic_i64_new",
        "signature": "pub fn atomic_i64_new(init_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "atomic_i64_free",
        "signature": "pub fn atomic_i64_free(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "spsc_new",
        "signature": "pub fn spsc_new(cap_in: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "2의 거듭제곱 용량 Lock-free SPSC 링버퍼 생성 (오디오 스레드 <-> UI 스레드 무잠금 통신)"
      },
      {
        "name": "spsc_push",
        "signature": "pub fn spsc_push(q: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Producer 전용 무잠금 삽입: 성공 시 1, 가득 차면 0 반환"
      },
      {
        "name": "spsc_pop",
        "signature": "pub fn spsc_pop(q: i64, out_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Consumer 전용 무잠금 추출: 성공 시 1 (out_ptr[0]에 값 저장), 비어 있으면 0 반환"
      },
      {
        "name": "spsc_len",
        "signature": "pub fn spsc_len(q: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "spsc_free",
        "signature": "pub fn spsc_free(q: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn atomic_i64_new(init_val: i64) -> i64 effects { mem }",
      "pub fn atomic_i64_free(p: i64) -> i64 effects { mem }",
      "pub fn spsc_new(cap_in: i64) -> i64 effects { mem }",
      "pub fn spsc_push(q: i64, val: i64) -> i64 effects { mem }",
      "pub fn spsc_pop(q: i64, out_ptr: i64) -> i64 effects { mem }",
      "pub fn spsc_len(q: i64) -> i64 effects { mem }",
      "pub fn spsc_free(q: i64) -> i64 effects { mem }"
    ]
  },
  "std.audio": {
    "headerNotes": [
      "- Vesper DSP 불변량 1급 지원:",
      "1) Win32 VirtualLock / VirtualUnlock (오디오 버퍼 물리 RAM 고정 -> 하드 페이지 폴트 0%)",
      "2) Windows MMCSS Pro Audio 실시간 스레드 등록 (avrt.dll AvSetMmThreadCharacteristicsA)",
      "3) Biquad IIR 필터(Direct Form II Transposed) + AVX2 FMA FIR 컨볼루션 + 게인/믹싱"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "audio_lock_ram",
        "signature": "pub fn audio_lock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "오디오 버퍼를 물리 RAM에 고정 (성공 시 != 0)"
      },
      {
        "name": "audio_unlock_ram",
        "signature": "pub fn audio_unlock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "48kHz 실시간 오디오 RAM 락·Pro Audio 스레드·IIR 필터 DSP 처리"
      },
      {
        "name": "audio_enter_pro_audio",
        "signature": "pub fn audio_enter_pro_audio(task_idx_box: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "현재 스레드를 Windows MMCSS \"Pro Audio\" 실시간 스케줄러에 등록 (핸들 반환)"
      },
      {
        "name": "audio_leave_pro_audio",
        "signature": "pub fn audio_leave_pro_audio(handle: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "48kHz 실시간 오디오 RAM 락·Pro Audio 스레드·IIR 필터 DSP 처리"
      },
      {
        "name": "biquad_new",
        "signature": "pub fn biquad_new(b0: f64, b1: f64, b2: f64, a1: f64, a2: f64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Biquad IIR 필터 상태 (64B = 8 * f64): · [0]=b0, [1]=b1, [2]=b2, [3]=a1, [4]=a2, [5]=z1, [6]=z2"
      },
      {
        "name": "biquad_process_f32",
        "signature": "pub fn biquad_process_f32(bq: i64, buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "48kHz 실시간 오디오 RAM 락·Pro Audio 스레드·IIR 필터 DSP 처리"
      },
      {
        "name": "biquad_free",
        "signature": "pub fn biquad_free(bq: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn audio_lock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn audio_unlock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn audio_enter_pro_audio(task_idx_box: i64) -> i64 effects { ffi, mem }",
      "pub fn audio_leave_pro_audio(handle: i64) -> i64 effects { ffi, mem }",
      "pub fn biquad_new(b0: f64, b1: f64, b2: f64, a1: f64, a2: f64) -> i64 effects { mem }",
      "pub fn biquad_process_f32(bq: i64, buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn biquad_free(bq: i64) -> i64 effects { mem }"
    ]
  },
  "std.audio_posix": {
    "headerNotes": [
      "Linux POSIX",
      "`--target elf64-dyn` 환경에서 `libc.so.6` mlock/munlock 제공"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "audio_posix_lock_ram",
        "signature": "pub fn audio_posix_lock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "48kHz 실시간 오디오 RAM 락·Pro Audio 스레드·IIR 필터 DSP 처리"
      },
      {
        "name": "audio_posix_unlock_ram",
        "signature": "pub fn audio_posix_unlock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "48kHz 실시간 오디오 RAM 락·Pro Audio 스레드·IIR 필터 DSP 처리"
      }
    ],
    "signatures": [
      "pub fn audio_posix_lock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn audio_posix_unlock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.cell": {
    "headerNotes": [
      "- Cell (8B): 복사 값에 대한 0-오버헤드 내부 가변 컨테이너",
      "- RefCell (16B): [0]=value, [1]=borrow_state (0=free, >0=공유 대여 수, -1=배타 가변 대여 중)",
      "런타임 차용 규칙 위반 시 패닉 대신 안전 오류 코드(-1) 반환"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "cell_new",
        "signature": "pub fn cell_new(val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "cell_get",
        "signature": "pub fn cell_get(c: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "cell_set",
        "signature": "pub fn cell_set(c: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "cell_replace",
        "signature": "pub fn cell_replace(c: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "내부 가변성 컨테이너(Cell/RefCell) 런타임 대여·갱신 연산"
      },
      {
        "name": "cell_free",
        "signature": "pub fn cell_free(c: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "refcell_new",
        "signature": "pub fn refcell_new(val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "refcell_borrow",
        "signature": "pub fn refcell_borrow(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "공유 대여 획득: 배타 대여 중(-1)이면 -1 반환, 성공 시 현재 공유 대여 수 반환"
      },
      {
        "name": "refcell_release",
        "signature": "pub fn refcell_release(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 감소 (0 도달 시 자동 해제)"
      },
      {
        "name": "refcell_borrow_mut",
        "signature": "pub fn refcell_borrow_mut(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "배타 가변 대여 획득: 이미 대여 중(st != 0)이면 -1 반환, 성공 시 1 반환"
      },
      {
        "name": "refcell_release_mut",
        "signature": "pub fn refcell_release_mut(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "내부 가변성 컨테이너(Cell/RefCell) 런타임 대여·갱신 연산"
      },
      {
        "name": "refcell_get",
        "signature": "pub fn refcell_get(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "refcell_set",
        "signature": "pub fn refcell_set(rc: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "배타 대여(-1) 상태일 때만 쓰기 허용"
      },
      {
        "name": "refcell_free",
        "signature": "pub fn refcell_free(rc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn cell_new(val: i64) -> i64 effects { mem }",
      "pub fn cell_get(c: i64) -> i64 effects { mem }",
      "pub fn cell_set(c: i64, val: i64) -> i64 effects { mem }",
      "pub fn cell_replace(c: i64, val: i64) -> i64 effects { mem }",
      "pub fn cell_free(c: i64) -> i64 effects { mem }",
      "pub fn refcell_new(val: i64) -> i64 effects { mem }",
      "pub fn refcell_borrow(rc: i64) -> i64 effects { mem }",
      "pub fn refcell_release(rc: i64) -> i64 effects { mem }",
      "pub fn refcell_borrow_mut(rc: i64) -> i64 effects { mem }",
      "pub fn refcell_release_mut(rc: i64) -> i64 effects { mem }",
      "pub fn refcell_get(rc: i64) -> i64 effects { mem }",
      "pub fn refcell_set(rc: i64, val: i64) -> i64 effects { mem }",
      "pub fn refcell_free(rc: i64) -> i64 effects { mem }"
    ]
  },
  "std.collections": {
    "headerNotes": [
      "문자열 해시맵(StrMap) & 정렬·이진탐색",
      "StrMap 레이아웃 (48B): [0]=keys(cstr*), [1]=vals(i64), [2]=state(0=빈슬롯,1=사용,2=삭제), [3]=len, [4]=cap, [5]=filled(사용+툼스톤)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "strmap_cstr_len",
        "signature": "pub fn strmap_cstr_len(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "strmap_cstr_eq",
        "signature": "pub fn strmap_cstr_eq(a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 대상의 동등성 비교 (같으면 1, 다르면 0)"
      },
      {
        "name": "strmap_cstr_dup",
        "signature": "pub fn strmap_cstr_dup(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "strmap_hash",
        "signature": "pub fn strmap_hash(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "FNV-1a 64-bit 변형 해시 (비음수 62비트 반환)"
      },
      {
        "name": "strmap_new",
        "signature": "pub fn strmap_new(init_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "strmap_len",
        "signature": "pub fn strmap_len(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "strmap_rehash",
        "signature": "pub fn strmap_rehash(m: i64, ncap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "strmap_set",
        "signature": "pub fn strmap_set(m: i64, key: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "strmap_get",
        "signature": "pub fn strmap_get(m: i64, key: i64, out_val_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조회: 존재 시 out_val_ptr[0]에 값 기록 후 1 반환, 미존재 시 0"
      },
      {
        "name": "strmap_del",
        "signature": "pub fn strmap_del(m: i64, key: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정 키/항목을 제거하고 제거 성공 여부(1/0) 반환"
      },
      {
        "name": "strmap_free",
        "signature": "pub fn strmap_free(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "sort_i64_range",
        "signature": "pub fn sort_i64_range(arr: i64, lo: i64, hi: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "제자리 Introsort O(n log n) 오름차순 정렬"
      },
      {
        "name": "sort_i64",
        "signature": "pub fn sort_i64(arr: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "제자리 Introsort O(n log n) 오름차순 정렬"
      },
      {
        "name": "bsearch_i64",
        "signature": "pub fn bsearch_i64(arr: i64, len: i64, target: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "정렬된 배열/벡터에서 O(log n) 이진 탐색 (미발견 시 -1)"
      },
      {
        "name": "vec_sort_i64",
        "signature": "pub fn vec_sort_i64(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "std/vec.sn Vec<i64> 호환 래퍼 ([0]=data, [1]=len)"
      },
      {
        "name": "vec_bsearch_i64",
        "signature": "pub fn vec_bsearch_i64(v: i64, target: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "정렬된 배열/벡터에서 O(log n) 이진 탐색 (미발견 시 -1)"
      }
    ],
    "signatures": [
      "pub fn strmap_cstr_len(s: i64) -> i64 effects { mem }",
      "pub fn strmap_cstr_eq(a: i64, b: i64) -> i64 effects { mem }",
      "pub fn strmap_cstr_dup(s: i64) -> i64 effects { mem }",
      "pub fn strmap_hash(s: i64) -> i64 effects { mem }",
      "pub fn strmap_new(init_cap: i64) -> i64 effects { mem }",
      "pub fn strmap_len(m: i64) -> i64 effects { mem }",
      "pub fn strmap_rehash(m: i64, ncap: i64) -> i64 effects { mem }",
      "pub fn strmap_set(m: i64, key: i64, val: i64) -> i64 effects { mem }",
      "pub fn strmap_get(m: i64, key: i64, out_val_ptr: i64) -> i64 effects { mem }",
      "pub fn strmap_del(m: i64, key: i64) -> i64 effects { mem }",
      "pub fn strmap_free(m: i64) -> i64 effects { mem }",
      "pub fn sort_i64_range(arr: i64, lo: i64, hi: i64) -> i64 effects { mem }",
      "pub fn sort_i64(arr: i64, len: i64) -> i64 effects { mem }",
      "pub fn bsearch_i64(arr: i64, len: i64, target: i64) -> i64 effects { mem }",
      "pub fn vec_sort_i64(v: i64) -> i64 effects { mem }",
      "pub fn vec_bsearch_i64(v: i64, target: i64) -> i64 effects { mem }"
    ]
  },
  "std.env": {
    "headerNotes": [
      "크로스플랫폼 CLI 인자 및 환경변수 접근",
      ": #[cfg] 단일 모듈 통합 (Windows kernel32 / Linux dynamic libc.so.6 / static·WASM 안전 폴백)"
    ],
    "effects": [
      "io",
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "env_arg_count",
        "signature": "pub fn env_arg_count() -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "크로스플랫폼 CLI 인자 개수 조회 (argv[0] 포함)"
      },
      {
        "name": "env_arg_at",
        "signature": "pub fn env_arg_at(idx: i64, out_buf: i64, max_len: i64) -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "크로스플랫폼 idx번째 CLI 인자 복사 (없으면 -1)"
      },
      {
        "name": "env_get_win",
        "signature": "pub fn env_get_win(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "조회 결과를 out 버퍼/포인터에 기록하고 성공 여부 반환"
      },
      {
        "name": "env_get",
        "signature": "pub fn env_get(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "조회 결과를 out 버퍼/포인터에 기록하고 성공 여부 반환"
      }
    ],
    "signatures": [
      "pub fn env_arg_count() -> i64 effects { io, mem }",
      "pub fn env_arg_at(idx: i64, out_buf: i64, max_len: i64) -> i64 effects { io, mem }",
      "pub fn env_get_win(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
      "pub fn env_get(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.env_posix": {
    "headerNotes": [
      "Linux POSIX 환경변수 조회",
      "`--target elf64-dyn` 환경에서 `libc.so.6` getenv에 직결"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "env_get_posix",
        "signature": "pub fn env_get_posix(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "조회 결과를 out 버퍼/포인터에 기록하고 성공 여부 반환"
      }
    ],
    "signatures": [
      "pub fn env_get_posix(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.f128": {
    "headerNotes": [
      "- 표현: 16바이트 [0]=hi(f64), [1]=lo(f64) -> 106-bit 유효 가수 정밀도 (~32자리 십진, -638 dB 노이즈 플로어)",
      "- 하드웨어 FMA3 (f64_fma: vfmadd213sd) 기반 에러-프리 TwoProd + Knuth TwoSum (외부 의존성 0%)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "dd128_new",
        "signature": "pub fn dd128_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "dd128_set_f64",
        "signature": "pub fn dd128_set_f64(out: i64, x: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dd128_set_pair",
        "signature": "pub fn dd128_set_pair(out: i64, hi: i64, lo: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dd128_set_i64",
        "signature": "pub fn dd128_set_i64(out: i64, n: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dd128_hi",
        "signature": "pub fn dd128_hi(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "106-bit Double-Double(16B [hi,lo]) 고정밀 연산/필터 처리"
      },
      {
        "name": "dd128_lo",
        "signature": "pub fn dd128_lo(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "106-bit Double-Double(16B [hi,lo]) 고정밀 연산/필터 처리"
      },
      {
        "name": "dd128_add",
        "signature": "pub fn dd128_add(out: i64, a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Knuth TwoSum + 재정규화: out = a + b (106-bit 정밀도)"
      },
      {
        "name": "dd128_sub",
        "signature": "pub fn dd128_sub(out: i64, a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "106-bit Double-Double(16B [hi,lo]) 고정밀 연산/필터 처리"
      },
      {
        "name": "dd128_mul",
        "signature": "pub fn dd128_mul(out: i64, a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "하드웨어 FMA3 TwoProd: out = a * b (단일 반올림 FMA로 106-bit 정확 곱셈)"
      },
      {
        "name": "dd128_div",
        "signature": "pub fn dd128_div(out: i64, a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "128-bit 고정밀 나눗셈: out = a / b (0-Heap-Alloc 실시간 DSP 호환, 3-term 보정, 106-bit 정밀도)"
      },
      {
        "name": "dd128_biquad_slot_new",
        "signature": "pub fn dd128_biquad_slot_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "128-bit 스테레오 Biquad 슬롯 (256B = 32 * f64) 초기화 · 계수: [0..9] = (b0_hi,b0_lo, b1_hi,b1_lo, b2_hi,b2_lo, a1_hi,a1_lo, a2_hi,a2_lo) · 상태: [10..25] = x1/x2/y1/y2 (좌+우 인접 페어 128-bit)"
      },
      {
        "name": "dd128_biquad_set_f64",
        "signature": "pub fn dd128_biquad_set_f64(slot: i64, b0: i64, b1: i64, b2: i64, a1: i64, a2: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dd128_biquad_set_dd",
        "signature": "pub fn dd128_biquad_set_dd(slot: i64, b0: i64, b1: i64, b2: i64, a1: i64, a2: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dd128_biquad_process_stereo",
        "signature": "pub fn dd128_biquad_process_stereo(slot: i64, pcm_ptr: i64, frames: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "106-bit Double-Double(16B [hi,lo]) 고정밀 연산/필터 처리"
      }
    ],
    "signatures": [
      "pub fn dd128_new() -> i64 effects { mem }",
      "pub fn dd128_set_f64(out: i64, x: i64) -> i64 effects { mem }",
      "pub fn dd128_set_pair(out: i64, hi: i64, lo: i64) -> i64 effects { mem }",
      "pub fn dd128_set_i64(out: i64, n: i64) -> i64 effects { mem }",
      "pub fn dd128_hi(a: i64) -> i64 effects { mem }",
      "pub fn dd128_lo(a: i64) -> i64 effects { mem }",
      "pub fn dd128_add(out: i64, a: i64, b: i64) -> i64 effects { mem }",
      "pub fn dd128_sub(out: i64, a: i64, b: i64) -> i64 effects { mem }",
      "pub fn dd128_mul(out: i64, a: i64, b: i64) -> i64 effects { mem }",
      "pub fn dd128_div(out: i64, a: i64, b: i64) -> i64 effects { mem }",
      "pub fn dd128_biquad_slot_new() -> i64 effects { mem }",
      "pub fn dd128_biquad_set_f64(slot: i64, b0: i64, b1: i64, b2: i64, a1: i64, a2: i64) -> i64 effects { mem }",
      "pub fn dd128_biquad_set_dd(slot: i64, b0: i64, b1: i64, b2: i64, a1: i64, a2: i64) -> i64 effects { mem }",
      "pub fn dd128_biquad_process_stereo(slot: i64, pcm_ptr: i64, frames: i64) -> i64 effects { mem }"
    ]
  },
  "std.ffi": {
    "headerNotes": [
      "- 순수 `.sn` 앱에서 `synapse_ui.dll` / `synapse_webview.dll` / `sqlite3.dll` 등 외부 C-ABI DLL 호출용"
    ],
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "ffi_is_valid",
        "signature": "pub fn ffi_is_valid(ptr: i64) -> i32 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ffi_call0_or",
        "signature": "pub fn ffi_call0_or(fn_ptr: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call1_or",
        "signature": "pub fn ffi_call1_or(fn_ptr: i64, a0: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call2_or",
        "signature": "pub fn ffi_call2_or(fn_ptr: i64, a0: i64, a1: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call3_or",
        "signature": "pub fn ffi_call3_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call4_or",
        "signature": "pub fn ffi_call4_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call5_or",
        "signature": "pub fn ffi_call5_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call6_or",
        "signature": "pub fn ffi_call6_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call7_or",
        "signature": "pub fn ffi_call7_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call8_or",
        "signature": "pub fn ffi_call8_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call9_or",
        "signature": "pub fn ffi_call9_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call10_or",
        "signature": "pub fn ffi_call10_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call11_or",
        "signature": "pub fn ffi_call11_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, a10: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call12_or",
        "signature": "pub fn ffi_call12_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, a10: i64, a11: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_zero",
        "signature": "pub fn ffi_zero(ptr: i64, bytes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "C 구조체 리틀엔디안 필드 패킹/언패킹 및 제로 초기화 헬퍼 (Win32/X11/OpenGL FFI용)"
      },
      {
        "name": "ffi_put_u16",
        "signature": "pub fn ffi_put_u16(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "C 구조체 버퍼 지정 오프셋에 리틀엔디안 정수/필드 기록"
      },
      {
        "name": "ffi_get_u16",
        "signature": "pub fn ffi_get_u16(ptr: i64, off: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ffi_put_u32",
        "signature": "pub fn ffi_put_u32(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "C 구조체 버퍼 지정 오프셋에 리틀엔디안 정수/필드 기록"
      },
      {
        "name": "ffi_get_u32",
        "signature": "pub fn ffi_get_u32(ptr: i64, off: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ffi_get_i32",
        "signature": "pub fn ffi_get_i32(ptr: i64, off: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ffi_put_i64",
        "signature": "pub fn ffi_put_i64(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "C 구조체 버퍼 지정 오프셋에 리틀엔디안 정수/필드 기록"
      },
      {
        "name": "ffi_get_i64",
        "signature": "pub fn ffi_get_i64(ptr: i64, off: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ffi_call_f64_1_or",
        "signature": "pub fn ffi_call_f64_1_or(fn_ptr: i64, x0: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      },
      {
        "name": "ffi_call_f64_2_or",
        "signature": "pub fn ffi_call_f64_2_or(fn_ptr: i64, x0: i64, x1: i64, fallback: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "함수 포인터 NULL 안전 검사 후 동적 FFI 호출 (NULL 시 fallback 반환)"
      }
    ],
    "signatures": [
      "pub fn ffi_is_valid(ptr: i64) -> i32 effects { pure }",
      "pub fn ffi_call0_or(fn_ptr: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call1_or(fn_ptr: i64, a0: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call2_or(fn_ptr: i64, a0: i64, a1: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call3_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call4_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call5_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call6_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call7_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call8_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call9_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call10_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call11_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, a10: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call12_or(fn_ptr: i64, a0: i64, a1: i64, a2: i64, a3: i64, a4: i64, a5: i64, a6: i64, a7: i64, a8: i64, a9: i64, a10: i64, a11: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_zero(ptr: i64, bytes: i64) -> i64 effects { mem }",
      "pub fn ffi_put_u16(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
      "pub fn ffi_get_u16(ptr: i64, off: i64) -> i64 effects { mem }",
      "pub fn ffi_put_u32(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
      "pub fn ffi_get_u32(ptr: i64, off: i64) -> i64 effects { mem }",
      "pub fn ffi_get_i32(ptr: i64, off: i64) -> i64 effects { mem }",
      "pub fn ffi_put_i64(ptr: i64, off: i64, v: i64) -> i64 effects { mem }",
      "pub fn ffi_get_i64(ptr: i64, off: i64) -> i64 effects { mem }",
      "pub fn ffi_call_f64_1_or(fn_ptr: i64, x0: i64, fallback: i64) -> i64 effects { ffi }",
      "pub fn ffi_call_f64_2_or(fn_ptr: i64, x0: i64, x1: i64, fallback: i64) -> i64 effects { ffi }"
    ]
  },
  "std.float": {
    "headerNotes": [
      "IEEE-754 f64 보조 연산",
      "모든 f64 값은 64비트 IEEE-754 비트 패턴(i64)으로 전달됩니다."
    ],
    "effects": [
      "pure"
    ],
    "functions": [
      {
        "name": "f64_is_nan",
        "signature": "pub fn f64_is_nan(x: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "f64_from_ratio",
        "signature": "pub fn f64_from_ratio(num: i64, den: i64) -> i64 requires { den != 0 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_abs",
        "signature": "pub fn f64_abs(x: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "IEEE-754 부호 비트 마스킹 (-0.0 -> +0.0 정확 변환, 분기 0)"
      },
      {
        "name": "f64_min",
        "signature": "pub fn f64_min(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "NaN 안전 최소값 (한쪽이 NaN이면 유효값 반환)"
      },
      {
        "name": "f64_max",
        "signature": "pub fn f64_max(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "NaN 안전 최대값 (한쪽이 NaN이면 유효값 반환)"
      },
      {
        "name": "f64_min_precise",
        "signature": "pub fn f64_min_precise(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "x86-64 / ARM64 NEON(fminnm/fmaxnm) 완전 결정론적 IEEE 754-2008 정밀 min/max · - 한쪽이 NaN이면 비-NaN 반환, 양쪽 모두 ±0.0이면 min은 -0.0 / max는 +0.0 반환"
      },
      {
        "name": "f64_max_precise",
        "signature": "pub fn f64_max_precise(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_clamp",
        "signature": "pub fn f64_clamp(x: i64, lo: i64, hi: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_round_i64",
        "signature": "pub fn f64_round_i64(x: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0.49999999999999994 경계 오차 없는 정확한 반올림(round-half-away-from-zero)"
      }
    ],
    "signatures": [
      "pub fn f64_is_nan(x: i64) -> i64 effects { pure }",
      "pub fn f64_from_ratio(num: i64, den: i64) -> i64 requires { den != 0 } effects { pure }",
      "pub fn f64_abs(x: i64) -> i64 effects { pure }",
      "pub fn f64_min(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn f64_max(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn f64_min_precise(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn f64_max_precise(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn f64_clamp(x: i64, lo: i64, hi: i64) -> i64 effects { pure }",
      "pub fn f64_round_i64(x: i64) -> i64 effects { pure }"
    ]
  },
  "std.handle": {
    "headerNotes": [
      "64-bit 세대 핸들(GenHandle) & No-OOM 고정 SlotPool",
      "VROOOM 아키텍처 이식:",
      "64-bit GenHandle 비트 레이아웃: [63..40] gen(24b, 1..16777215) | [39..32] kind(8b, 1..255) | [31..0] slot(32b)",
      "- handle == 0 은 항상 NULL(무효)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "gen_handle_pack",
        "signature": "pub fn gen_handle_pack(gen: i64, kind: i64, slot: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "다중 필드를 단일 64비트 워드로 비트 패킹/언패킹"
      },
      {
        "name": "gen_handle_gen",
        "signature": "pub fn gen_handle_gen(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "64비트 세대 핸들(24b gen | 8b kind | 32b slot) 비트 추출/풀 연산"
      },
      {
        "name": "gen_handle_kind",
        "signature": "pub fn gen_handle_kind(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "64비트 세대 핸들(24b gen | 8b kind | 32b slot) 비트 추출/풀 연산"
      },
      {
        "name": "gen_handle_slot",
        "signature": "pub fn gen_handle_slot(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "64비트 세대 핸들(24b gen | 8b kind | 32b slot) 비트 추출/풀 연산"
      },
      {
        "name": "slot_pool_new",
        "signature": "pub fn slot_pool_new(cap: i64, kind: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "SlotPool 헤더 (56B): · [0]=cap, [1]=kind(1..255), [2]=live_cnt, [3]=free_top, · [4]=gens(cap*8), [5]=vals(cap*8), [6]=free_stack(cap*8)"
      },
      {
        "name": "slot_pool_len",
        "signature": "pub fn slot_pool_len(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "slot_pool_cap",
        "signature": "pub fn slot_pool_cap(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 할당된 최대 수용 용량 반환"
      },
      {
        "name": "slot_pool_alloc",
        "signature": "pub fn slot_pool_alloc(p: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 핸들 할당 (풀 포화 시 크래시 없이 0 반환 -> No-OOM)"
      },
      {
        "name": "slot_pool_get",
        "signature": "pub fn slot_pool_get(p: i64, h: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 유효성 검증 + 값 조회 (유효하면 out_val[0] 기록 후 1, UAF/ABA/오종 핸들이면 0 반환)"
      },
      {
        "name": "slot_pool_set",
        "signature": "pub fn slot_pool_set(p: i64, h: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "slot_pool_free",
        "signature": "pub fn slot_pool_free(p: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 해제 + 세대 증가 (이중 해제 및 해제 후 재사용 UAF 100% 차단)"
      },
      {
        "name": "slot_pool_destroy",
        "signature": "pub fn slot_pool_destroy(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn gen_handle_pack(gen: i64, kind: i64, slot: i64) -> i64 effects { pure }",
      "pub fn gen_handle_gen(h: i64) -> i64 effects { pure }",
      "pub fn gen_handle_kind(h: i64) -> i64 effects { pure }",
      "pub fn gen_handle_slot(h: i64) -> i64 effects { pure }",
      "pub fn slot_pool_new(cap: i64, kind: i64) -> i64 effects { mem }",
      "pub fn slot_pool_len(p: i64) -> i64 effects { mem }",
      "pub fn slot_pool_cap(p: i64) -> i64 effects { mem }",
      "pub fn slot_pool_alloc(p: i64, val: i64) -> i64 effects { mem }",
      "pub fn slot_pool_get(p: i64, h: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn slot_pool_set(p: i64, h: i64, val: i64) -> i64 effects { mem }",
      "pub fn slot_pool_free(p: i64, h: i64) -> i64 effects { mem }",
      "pub fn slot_pool_destroy(p: i64) -> i64 effects { mem }"
    ]
  },
  "std.https": {
    "headerNotes": [
      "네이티브 TLS 1.2/1.3 HTTPS 클라이언트",
      "Windows 내장 `winhttp.dll` 직결 (외부 OpenSSL DLL 불필요)",
      ": 타임아웃(WinHttpSetTimeouts), 커스텀 헤더, HTTP 상태 코드 조회(https_request_ex / https_get_status) 추가"
    ],
    "effects": [
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "wh_open",
        "signature": "pub fn wh_open(agent_w: i64, access: i32, proxy_w: i64, bypass_w: i64, flags: i32) -> i64 as \"WinHttpOpen\"; pub fn wh_set_timeouts(handle: i64, resolve_ms: i32, connect_ms: i32, send_ms: i32, recv_ms: i32) -> i32 as \"WinHttpSetTimeouts\"; pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_set_timeouts",
        "signature": "pub fn wh_set_timeouts(handle: i64, resolve_ms: i32, connect_ms: i32, send_ms: i32, recv_ms: i32) -> i32 as \"WinHttpSetTimeouts\"; pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "wh_connect",
        "signature": "pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_open_req",
        "signature": "pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_send_req",
        "signature": "pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_recv_resp",
        "signature": "pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_query_hdrs",
        "signature": "pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_read_data",
        "signature": "pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Windows WinHTTP 네이티브 HTTPS 세션/연결/요청 저수준 래퍼"
      },
      {
        "name": "wh_close",
        "signature": "pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "https_to_utf16",
        "signature": "pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환"
      },
      {
        "name": "https_request_ex",
        "signature": "pub fn https_request_ex(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, headers_ascii: i64, body_ptr: i64, body_len: i64, timeout_ms: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "확장 HTTPS 요청 (커스텀 헤더 + 타임아웃 + HTTP 상태 코드 출력)"
      },
      {
        "name": "https_request",
        "signature": "pub fn https_request(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, body_ptr: i64, body_len: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "범용 HTTPS 요청 (기존 호환 래퍼)"
      },
      {
        "name": "https_get",
        "signature": "pub fn https_get(host_ascii: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "HTTPS GET 요청 수행 후 응답 바이트 수 반환 (실패 시 음수)"
      },
      {
        "name": "https_get_status",
        "signature": "pub fn https_get_status(host_ascii: i64, path_ascii: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "HTTPS GET + HTTP 상태 코드 동시 조회"
      }
    ],
    "signatures": [
      "pub fn wh_open(agent_w: i64, access: i32, proxy_w: i64, bypass_w: i64, flags: i32) -> i64 as \"WinHttpOpen\"; pub fn wh_set_timeouts(handle: i64, resolve_ms: i32, connect_ms: i32, send_ms: i32, recv_ms: i32) -> i32 as \"WinHttpSetTimeouts\"; pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_set_timeouts(handle: i64, resolve_ms: i32, connect_ms: i32, send_ms: i32, recv_ms: i32) -> i32 as \"WinHttpSetTimeouts\"; pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64 as \"WinHttpConnect\"; pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64 as \"WinHttpOpenRequest\"; pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 as \"WinHttpSendRequest\"; pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 as \"WinHttpReceiveResponse\"; pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 as \"WinHttpQueryHeaders\"; pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 as \"WinHttpReadData\"; pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn wh_close(handle: i64) -> i32 as \"WinHttpCloseHandle\"; } // ASCII C 문자열을 WinHTTP용 UTF-16LE 버퍼로 변환 pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn https_request_ex(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, headers_ascii: i64, body_ptr: i64, body_len: i64, timeout_ms: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_request(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, body_ptr: i64, body_len: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_get(host_ascii: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_get_status(host_ascii: i64, path_ascii: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.https_posix": {
    "headerNotes": [
      "- Windows `std/https.sn`과 대칭되는 POSIX TLS 클라이언트 (libcurl 동적 로드 기반, 0 컴파일 의존성)",
      "- Linux(`libcurl.so.4`) 및 macOS(`libcurl.4.dylib`) 자동 탐지"
    ],
    "effects": [
      "mem",
      "ffi",
      "fs_read",
      "fs_write",
      "shell"
    ],
    "functions": [
      {
        "name": "https_posix_build_url",
        "signature": "pub fn https_posix_build_url(host: i64, port: i64, path: i64, out_url: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OS 네이티브 TLS 1.2/1.3 HTTPS 요청 수행 및 응답 바이트 수 반환"
      },
      {
        "name": "https_posix_available",
        "signature": "pub fn https_posix_available() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "시스템 `libcurl.so.4` / `libcurl.4.dylib` 프로브 (사용 가능 시 1, 미설치 시 0)"
      },
      {
        "name": "https_posix_get",
        "signature": "pub fn https_posix_get(host_ascii: i64, port: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, fs_read, fs_write, shell, mem }",
        "effects": [
          "ffi",
          "fs_read",
          "fs_write",
          "shell",
          "mem"
        ],
        "doc": "POSIX HTTPS GET 요청 (TLS 검증 기본 활성, 실패 시 음수 코드)"
      }
    ],
    "signatures": [
      "pub fn https_posix_build_url(host: i64, port: i64, path: i64, out_url: i64, cap: i64) -> i64 effects { mem }",
      "pub fn https_posix_available() -> i64 effects { ffi, mem }",
      "pub fn https_posix_get(host_ascii: i64, port: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, fs_read, fs_write, shell, mem }"
    ]
  },
  "std.island": {
    "headerNotes": [
      "- Tier 1: Static Zero-Branch FBIP Pool (유일 소유 제자리 재사용, malloc/free 0회)",
      "- Tier 2: Owned Island (청크 범프 아레나, OOM 상한 가드, 지연 소멸자 사이드 리스트, 순환 무제한, O(1) 벌크 증발)",
      "- Tier 3A: Headerless Side-Bitmap Cyclic Slab (0B 객체 헤더, Multi-Pin 참조카운트, SATB+Dijkstra 점진 쓰기 가드,",
      "가변 자식배열 Vec<Gc<T>> 트레이서, 할당 비례 자동 점진 GC, 자동 확장, 세대 오버플로 영구 격리)"
    ],
    "effects": [
      "pure",
      "mem",
      "gc"
    ],
    "functions": [
      {
        "name": "island_fin_kind_mem_free",
        "signature": "pub fn island_fin_kind_mem_free() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "소멸자 자원 종류 상수 (Tier 2/4 비-메모리 자원 누수 방지)"
      },
      {
        "name": "island_fin_kind_cslab",
        "signature": "pub fn island_fin_kind_cslab() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "island_fin_kind_island",
        "signature": "pub fn island_fin_kind_island() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "island_fin_kind_custom",
        "signature": "pub fn island_fin_kind_custom() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "isl_make_handle",
        "signature": "pub fn isl_make_handle(gen: i64, slab_id: i64, idx: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "통일 64-bit 양수 세대 핸들 인코딩: [0:1 | gen:23 | slab_id:8 | idx:32] · (비트 63은 항상 0이므로 유효 핸들은 항상 >= 0, NONE은 항상 -1)"
      },
      {
        "name": "cslab_handle_idx",
        "signature": "pub fn cslab_handle_idx(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_handle_slab",
        "signature": "pub fn cslab_handle_slab(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_handle_gen",
        "signature": "pub fn cslab_handle_gen(h: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "fbip_pool_free",
        "signature": "pub fn fbip_pool_free(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "fbip_pool_new",
        "signature": "pub fn fbip_pool_new(elem_bytes: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "fbip_acquire",
        "signature": "pub fn fbip_acquire(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "fbip_reuse_inplace",
        "signature": "pub fn fbip_reuse_inplace(p: i64, ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "정적 유일소유(own)가 증명된 슬롯의 0-비용 제자리 재사용 (분기 0, malloc/free 0, RC 0)"
      },
      {
        "name": "fbip_release",
        "signature": "pub fn fbip_release(p: i64, ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 감소 (0 도달 시 자동 해제)"
      },
      {
        "name": "fbip_stats_reuses",
        "signature": "pub fn fbip_stats_reuses(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "island_new",
        "signature": "pub fn island_new(initial_chunk_bytes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "island_set_limit",
        "signature": "pub fn island_set_limit(isl: i64, max_bytes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OOM 안전 상한 설정: 현재 청크의 eff_cap을 즉시 클램핑하여 핫 패스 추가 분기 0회 달성!"
      },
      {
        "name": "island_register_finalizer",
        "signature": "pub fn island_register_finalizer(isl: i64, kind: i64, resource: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "비-메모리 자원 소멸자 등록 (지연 할당: 미사용 시 오버헤드 0B / 0사이클)"
      },
      {
        "name": "island_pop_finalizer",
        "signature": "pub fn island_pop_finalizer(isl: i64, out_pair2: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "사용자 커스텀 자원 소멸자 1개 LIFO 팝 (out_pair2[0]=kind, out_pair2[1]=resource; 비면 0)"
      },
      {
        "name": "island_alloc",
        "signature": "pub fn island_alloc(isl: i64, size: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 초고속 범프 할당 (핫 패스 3명령, OOM 상한은 eff_cap 클램핑으로 추가 분기 0회!)"
      },
      {
        "name": "island_stats_bytes",
        "signature": "pub fn island_stats_bytes(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "island_stats_chunks",
        "signature": "pub fn island_stats_chunks(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "island_stats_peak_bytes",
        "signature": "pub fn island_stats_peak_bytes(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "island_stats_finalizers_ran",
        "signature": "pub fn island_stats_finalizers_ran(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_free",
        "signature": "pub fn cslab_free(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "island_reset",
        "signature": "pub fn island_reset(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "프레임/요청 단위 0-syscall 즉시 리셋 (피크 기록 + 소멸자 자동 실행 + 청크 통째 재사용)"
      },
      {
        "name": "island_drop",
        "signature": "pub fn island_drop(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(chunks) 벌크 증발 (소멸자 LIFO 실행 + 전체 청크 즉시 회수)"
      },
      {
        "name": "island_freeze",
        "signature": "pub fn island_freeze(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Tier 4: Frozen Island (동결 시 현재 청크 eff_cap=used로 클램핑하여 인라인 fast-path도 즉시 slow-path 차단!)"
      },
      {
        "name": "island_share_clone",
        "signature": "pub fn island_share_clone(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 증가 또는 복제 핸들 반환"
      },
      {
        "name": "island_share_release",
        "signature": "pub fn island_share_release(isl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 감소 (0 도달 시 자동 해제)"
      },
      {
        "name": "cslab_new",
        "signature": "pub fn cslab_new(cap_req: i64, elem_bytes: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "cslab_add_edge_field",
        "signature": "pub fn cslab_add_edge_field(s: i64, field_i64_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "고정 엣지 필드 등록 (최대 8개)"
      },
      {
        "name": "cslab_add_dyn_edge_field",
        "signature": "pub fn cslab_add_dyn_edge_field(s: i64, ptr_i64_idx: i64, len_i64_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "가변 자식 배열 트레이서 등록: 객체의 (ptr_i64_idx, len_i64_idx) 슬롯에 저장된 Gc 핸들 배열 전체 자동 추적!"
      },
      {
        "name": "cslab_set_auto_gc",
        "signature": "pub fn cslab_set_auto_gc(s: i64, pct_threshold: i64, budget_steps: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 비례 자동 점진 GC 설정 (예: pct=75, budget=128)"
      },
      {
        "name": "cslab_set_auto_grow",
        "signature": "pub fn cslab_set_auto_grow(s: i64, enabled: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "cslab_get_ptr",
        "signature": "pub fn cslab_get_ptr(s: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 세대·슬랩ID·생존비트 검증 포함 페이로드 포인터 조회 (해제된 Dangling 핸들은 0 차단!)"
      },
      {
        "name": "cslab_pin",
        "signature": "pub fn cslab_pin(s: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Multi-Pin 참조 카운트 기반 루트 고정 (중첩 스코프에서 1회 unpin으로 생존 루트 조기 해제 원천 차단!)"
      },
      {
        "name": "cslab_unpin",
        "signature": "pub fn cslab_unpin(s: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_pin_count",
        "signature": "pub fn cslab_pin_count(s: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "cslab_set_edge",
        "signature": "pub fn cslab_set_edge(s: i64, parent_h: i64, field_i64_idx: i64, child_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "엣지 설정 + 하이브리드 SATB(Yuasa) / Dijkstra 점진 쓰기 가드 (Lost Object 100% 차단!)"
      },
      {
        "name": "cslab_set_dyn_edge",
        "signature": "pub fn cslab_set_dyn_edge(s: i64, arr_ptr: i64, elem_idx: i64, child_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "가변 자식 배열(Vec<Gc<T>>) 원소 설정 + 점진 쓰기 가드"
      },
      {
        "name": "cslab_grow",
        "signature": "pub fn cslab_grow(s: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "슬랩 2배 자동 확장 (기존 모든 64-bit 세대 핸들 100% 보존!)"
      },
      {
        "name": "cslab_shrink",
        "signature": "pub fn cslab_shrink(s: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "유휴 슬랩 메모리 OS 반환 (Handle-Stable Tail Shrink: 생존 핸들 100% 무변경 보존 + 피크 후 RAM 즉시 회수!)"
      },
      {
        "name": "cslab_collect_budget",
        "signature": "pub fn cslab_collect_budget(s: i64, budget_steps: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "점진적 예산제 사이드-비트맵 수거기 (AVX2 vpandn 256객체/명령 + ARM64 NEON BIC 128객체/명령 SIMD 스위핑!)"
      },
      {
        "name": "cslab_collect_full",
        "signature": "pub fn cslab_collect_full(s: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_alloc",
        "signature": "pub fn cslab_alloc(s: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "O(1) 무헤더 할당 + 할당 비례 자동 점진 GC + 공간 부족 시 자동 수거/2배 확장!"
      },
      {
        "name": "cslab_live_count",
        "signature": "pub fn cslab_live_count(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "cslab_cap",
        "signature": "pub fn cslab_cap(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 할당된 최대 수용 용량 반환"
      },
      {
        "name": "cslab_phase",
        "signature": "pub fn cslab_phase(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "cslab_stats",
        "signature": "pub fn cslab_stats(s: i64, out6: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "관측성/진단 스냅샷: out6 = [live_cnt, pinned_slots, total_swept, collect_cycles, quarantined_cnt, satb_marks]"
      },
      {
        "name": "gcdom_free",
        "signature": "pub fn gcdom_free(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "gcdom_new",
        "signature": "pub fn gcdom_new() -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "gcdom_register_type",
        "signature": "pub fn gcdom_register_type(dom: i64, init_cap: i64, elem_bytes: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "도메인에 새 구조체 타입 등록 -> slab_id 반환 (실패 시 -1)"
      },
      {
        "name": "gcdom_add_edge_field",
        "signature": "pub fn gcdom_add_edge_field(dom: i64, sid: i64, field_i64_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_add_dyn_edge_field",
        "signature": "pub fn gcdom_add_dyn_edge_field(dom: i64, sid: i64, ptr_i64_idx: i64, len_i64_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_set_auto_gc",
        "signature": "pub fn gcdom_set_auto_gc(dom: i64, pct_threshold: i64, budget_steps: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "gcdom_shrink",
        "signature": "pub fn gcdom_shrink(dom: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_alloc",
        "signature": "pub fn gcdom_alloc(dom: i64, sid: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "지정 크기 슬롯/메모리 할당 후 포인터/핸들 반환 (실패 시 0)"
      },
      {
        "name": "gcdom_get_ptr",
        "signature": "pub fn gcdom_get_ptr(dom: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "gcdom_pin",
        "signature": "pub fn gcdom_pin(dom: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_unpin",
        "signature": "pub fn gcdom_unpin(dom: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_set_edge",
        "signature": "pub fn gcdom_set_edge(dom: i64, parent_h: i64, field_i64_idx: i64, child_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "이종 간 엣지 설정 (TypeA -> TypeB 순환 자유 연결 + 도메인 SATB/Dijkstra 점진 쓰기 가드!)"
      },
      {
        "name": "gcdom_collect_budget",
        "signature": "pub fn gcdom_collect_budget(dom: i64, budget_steps: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "이종 도메인 통합 점진 수거기 (모든 등록 타입의 상호 순환 그래프를 0B 헤더 + SIMD 스위핑으로 완전 추적!)"
      },
      {
        "name": "gcdom_collect_full",
        "signature": "pub fn gcdom_collect_full(dom: i64) -> i64 effects { mem, gc }",
        "effects": [
          "mem",
          "gc"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      },
      {
        "name": "gcdom_live_count",
        "signature": "pub fn gcdom_live_count(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "gcdom_phase",
        "signature": "pub fn gcdom_phase(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "OWN-ISLAND 5계층 하이브리드 메모리/Micro-GC 관리 연산"
      }
    ],
    "signatures": [
      "pub fn island_fin_kind_mem_free() -> i64 effects { pure }",
      "pub fn island_fin_kind_cslab() -> i64 effects { pure }",
      "pub fn island_fin_kind_island() -> i64 effects { pure }",
      "pub fn island_fin_kind_custom() -> i64 effects { pure }",
      "pub fn isl_make_handle(gen: i64, slab_id: i64, idx: i64) -> i64 effects { pure }",
      "pub fn cslab_handle_idx(h: i64) -> i64 effects { pure }",
      "pub fn cslab_handle_slab(h: i64) -> i64 effects { pure }",
      "pub fn cslab_handle_gen(h: i64) -> i64 effects { pure }",
      "pub fn fbip_pool_free(p: i64) -> i64 effects { mem }",
      "pub fn fbip_pool_new(elem_bytes: i64, cap: i64) -> i64 effects { mem }",
      "pub fn fbip_acquire(p: i64) -> i64 effects { mem }",
      "pub fn fbip_reuse_inplace(p: i64, ptr: i64) -> i64 effects { mem }",
      "pub fn fbip_release(p: i64, ptr: i64) -> i64 effects { mem }",
      "pub fn fbip_stats_reuses(p: i64) -> i64 effects { mem }",
      "pub fn island_new(initial_chunk_bytes: i64) -> i64 effects { mem }",
      "pub fn island_set_limit(isl: i64, max_bytes: i64) -> i64 effects { mem }",
      "pub fn island_register_finalizer(isl: i64, kind: i64, resource: i64) -> i64 effects { mem }",
      "pub fn island_pop_finalizer(isl: i64, out_pair2: i64) -> i64 effects { mem }",
      "pub fn island_alloc(isl: i64, size: i64) -> i64 effects { mem }",
      "pub fn island_stats_bytes(isl: i64) -> i64 effects { mem }",
      "pub fn island_stats_chunks(isl: i64) -> i64 effects { mem }",
      "pub fn island_stats_peak_bytes(isl: i64) -> i64 effects { mem }",
      "pub fn island_stats_finalizers_ran(isl: i64) -> i64 effects { mem }",
      "pub fn cslab_free(s: i64) -> i64 effects { mem }",
      "pub fn island_reset(isl: i64) -> i64 effects { mem }",
      "pub fn island_drop(isl: i64) -> i64 effects { mem }",
      "pub fn island_freeze(isl: i64) -> i64 effects { mem }",
      "pub fn island_share_clone(isl: i64) -> i64 effects { mem }",
      "pub fn island_share_release(isl: i64) -> i64 effects { mem }",
      "pub fn cslab_new(cap_req: i64, elem_bytes: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_add_edge_field(s: i64, field_i64_idx: i64) -> i64 effects { mem }",
      "pub fn cslab_add_dyn_edge_field(s: i64, ptr_i64_idx: i64, len_i64_idx: i64) -> i64 effects { mem }",
      "pub fn cslab_set_auto_gc(s: i64, pct_threshold: i64, budget_steps: i64) -> i64 effects { mem }",
      "pub fn cslab_set_auto_grow(s: i64, enabled: i64) -> i64 effects { mem }",
      "pub fn cslab_get_ptr(s: i64, h: i64) -> i64 effects { mem }",
      "pub fn cslab_pin(s: i64, h: i64) -> i64 effects { mem }",
      "pub fn cslab_unpin(s: i64, h: i64) -> i64 effects { mem }",
      "pub fn cslab_pin_count(s: i64, h: i64) -> i64 effects { mem }",
      "pub fn cslab_set_edge(s: i64, parent_h: i64, field_i64_idx: i64, child_h: i64) -> i64 effects { mem }",
      "pub fn cslab_set_dyn_edge(s: i64, arr_ptr: i64, elem_idx: i64, child_h: i64) -> i64 effects { mem }",
      "pub fn cslab_grow(s: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_shrink(s: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_collect_budget(s: i64, budget_steps: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_collect_full(s: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_alloc(s: i64) -> i64 effects { mem, gc }",
      "pub fn cslab_live_count(s: i64) -> i64 effects { mem }",
      "pub fn cslab_cap(s: i64) -> i64 effects { mem }",
      "pub fn cslab_phase(s: i64) -> i64 effects { mem }",
      "pub fn cslab_stats(s: i64, out6: i64) -> i64 effects { mem }",
      "pub fn gcdom_free(dom: i64) -> i64 effects { mem }",
      "pub fn gcdom_new() -> i64 effects { mem, gc }",
      "pub fn gcdom_register_type(dom: i64, init_cap: i64, elem_bytes: i64) -> i64 effects { mem, gc }",
      "pub fn gcdom_add_edge_field(dom: i64, sid: i64, field_i64_idx: i64) -> i64 effects { mem }",
      "pub fn gcdom_add_dyn_edge_field(dom: i64, sid: i64, ptr_i64_idx: i64, len_i64_idx: i64) -> i64 effects { mem }",
      "pub fn gcdom_set_auto_gc(dom: i64, pct_threshold: i64, budget_steps: i64) -> i64 effects { mem }",
      "pub fn gcdom_shrink(dom: i64) -> i64 effects { mem, gc }",
      "pub fn gcdom_alloc(dom: i64, sid: i64) -> i64 effects { mem, gc }",
      "pub fn gcdom_get_ptr(dom: i64, h: i64) -> i64 effects { mem }",
      "pub fn gcdom_pin(dom: i64, h: i64) -> i64 effects { mem }",
      "pub fn gcdom_unpin(dom: i64, h: i64) -> i64 effects { mem }",
      "pub fn gcdom_set_edge(dom: i64, parent_h: i64, field_i64_idx: i64, child_h: i64) -> i64 effects { mem }",
      "pub fn gcdom_collect_budget(dom: i64, budget_steps: i64) -> i64 effects { mem, gc }",
      "pub fn gcdom_collect_full(dom: i64) -> i64 effects { mem, gc }",
      "pub fn gcdom_live_count(dom: i64) -> i64 effects { mem }",
      "pub fn gcdom_phase(dom: i64) -> i64 effects { mem }"
    ]
  },
  "std.iter": {
    "headerNotes": [
      "`while let Some(x) = range_iter_next(it)` 패턴과 직접 연동"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "range_iter_new",
        "signature": "pub fn range_iter_new(start: i64, end_v: i64, step: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "RangeIter 레이아웃 (24B): [0]=cur, [1]=end, [2]=step"
      },
      {
        "name": "range_iter_next",
        "signature": "pub fn range_iter_next(it: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "range_iter_free",
        "signature": "pub fn range_iter_free(it: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "slice_iter_new",
        "signature": "pub fn slice_iter_new(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "SliceIter 레이아웃 (24B): [0]=buf, [1]=idx, [2]=len"
      },
      {
        "name": "slice_iter_next",
        "signature": "pub fn slice_iter_next(it: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "slice_iter_free",
        "signature": "pub fn slice_iter_free(it: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn range_iter_new(start: i64, end_v: i64, step: i64) -> i64 effects { mem }",
      "pub fn range_iter_next(it: i64) -> i64 effects { mem }",
      "pub fn range_iter_free(it: i64) -> i64 effects { mem }",
      "pub fn slice_iter_new(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn slice_iter_next(it: i64) -> i64 effects { mem }",
      "pub fn slice_iter_free(it: i64) -> i64 effects { mem }"
    ]
  },
  "std.json": {
    "headerNotes": [
      "Synapse Lang 표준 라이브러리 — 0-Dep 순수 .sn JSON 파서(중첩 객체/배열/f64) & 직렬화 빌더 (std/json.sn)",
      "Windows / Linux / macOS / VM 전 플랫폼 100% 호환"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "json_skip_ws",
        "signature": "pub fn json_skip_ws(buf: i64, len: i64, pos: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Synapse Lang 표준 라이브러리 — 0-Dep 순수 .sn JSON 파서(중첩 객체/배열/f64) & 직렬화 빌더 (std/json.sn) · Windows / Linux / macOS / VM 전 플랫폼 100% 호환"
      },
      {
        "name": "json_skip_value",
        "signature": "pub fn json_skip_value(buf: i64, len: i64, pos: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 위치(pos)의 JSON 값(객체/배열/문자열/숫자/리터럴)의 끝 오프셋 반환"
      },
      {
        "name": "json_find_key_val",
        "signature": "pub fn json_find_key_val(buf: i64, len: i64, key_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_find_key_val 표준 API 함수"
      },
      {
        "name": "json_get_i64",
        "signature": "pub fn json_get_i64(buf: i64, len: i64, key_cstr: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_get_i64 표준 API 함수"
      },
      {
        "name": "json_get_f64",
        "signature": "pub fn json_get_f64(buf: i64, len: i64, key_cstr: i64, def: f64) -> f64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "IEEE-754 f64 실수 파싱 (부호 + 정수부 + 소수부 + 선택적 지수부 e/E)"
      },
      {
        "name": "json_get_bool",
        "signature": "pub fn json_get_bool(buf: i64, len: i64, key_cstr: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_get_bool 표준 API 함수"
      },
      {
        "name": "json_get_str",
        "signature": "pub fn json_get_str(buf: i64, len: i64, key_cstr: i64, out: i64, max_out: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_get_str 표준 API 함수"
      },
      {
        "name": "json_get_slice",
        "signature": "pub fn json_get_slice(buf: i64, len: i64, key_cstr: i64, out_off_box: i64, out_len_box: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "중첩 객체/배열 슬라이스 추출: out_off_box[0]=시작 오프셋, out_len_box[0]=길이 (성공=1, 실패=0)"
      },
      {
        "name": "json_arr_len",
        "signature": "pub fn json_arr_len(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "JSON 배열 원소 개수 반환"
      },
      {
        "name": "json_arr_get",
        "signature": "pub fn json_arr_get(buf: i64, len: i64, idx: i64, out_off_box: i64, out_len_box: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "JSON 배열 idx번째 원소 슬라이스 추출 (성공=1, 실패=0)"
      },
      {
        "name": "json_b_ch",
        "signature": "pub fn json_b_ch(out: i64, pos: i64, cap: i64, ch: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_ch 표준 API 함수"
      },
      {
        "name": "json_b_raw",
        "signature": "pub fn json_b_raw(out: i64, pos: i64, cap: i64, cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_raw 표준 API 함수"
      },
      {
        "name": "json_b_str",
        "signature": "pub fn json_b_str(out: i64, pos: i64, cap: i64, cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_str 표준 API 함수"
      },
      {
        "name": "json_b_i64",
        "signature": "pub fn json_b_i64(out: i64, pos: i64, cap: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_i64 표준 API 함수"
      },
      {
        "name": "json_b_bool",
        "signature": "pub fn json_b_bool(out: i64, pos: i64, cap: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_bool 표준 API 함수"
      },
      {
        "name": "json_b_f64",
        "signature": "pub fn json_b_f64(out: i64, pos: i64, cap: i64, val: f64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "IEEE-754 f64 실수 직렬화 (소수점 이하 최대 6자리, 후행 0 자동 절삭)"
      },
      {
        "name": "json_b_key",
        "signature": "pub fn json_b_key(out: i64, pos: i64, cap: i64, key_cstr: i64, need_comma: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "json_b_key 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn json_skip_ws(buf: i64, len: i64, pos: i64) -> i64 effects { mem }",
      "pub fn json_skip_value(buf: i64, len: i64, pos: i64) -> i64 effects { mem }",
      "pub fn json_find_key_val(buf: i64, len: i64, key_cstr: i64) -> i64 effects { mem }",
      "pub fn json_get_i64(buf: i64, len: i64, key_cstr: i64, def: i64) -> i64 effects { mem }",
      "pub fn json_get_f64(buf: i64, len: i64, key_cstr: i64, def: f64) -> f64 effects { mem }",
      "pub fn json_get_bool(buf: i64, len: i64, key_cstr: i64, def: i64) -> i64 effects { mem }",
      "pub fn json_get_str(buf: i64, len: i64, key_cstr: i64, out: i64, max_out: i64) -> i64 effects { mem }",
      "pub fn json_get_slice(buf: i64, len: i64, key_cstr: i64, out_off_box: i64, out_len_box: i64) -> i64 effects { mem }",
      "pub fn json_arr_len(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn json_arr_get(buf: i64, len: i64, idx: i64, out_off_box: i64, out_len_box: i64) -> i64 effects { mem }",
      "pub fn json_b_ch(out: i64, pos: i64, cap: i64, ch: i64) -> i64 effects { mem }",
      "pub fn json_b_raw(out: i64, pos: i64, cap: i64, cstr: i64) -> i64 effects { mem }",
      "pub fn json_b_str(out: i64, pos: i64, cap: i64, cstr: i64) -> i64 effects { mem }",
      "pub fn json_b_i64(out: i64, pos: i64, cap: i64, val: i64) -> i64 effects { mem }",
      "pub fn json_b_bool(out: i64, pos: i64, cap: i64, b: i64) -> i64 effects { mem }",
      "pub fn json_b_f64(out: i64, pos: i64, cap: i64, val: f64) -> i64 effects { mem }",
      "pub fn json_b_key(out: i64, pos: i64, cap: i64, key_cstr: i64, need_comma: i64) -> i64 effects { mem }"
    ]
  },
  "std.map": {
    "headerNotes": [
      "64-bit SplitMix64 인터리브드 오픈 어드레싱 해시맵 Map<i64, i64>",
      "헤더 레이아웃 (32B): [0]=entries(cap * 24B: [i*3+0]=state(0=empty,1=used,2=tombstone), [i*3+1]=key, [i*3+2]=val), [1]=cap, [2]=len, [3]=filled",
      "- 64비트 전 비트 SplitMix64 믹싱으로 상위 비트 포인터/해시 충돌 해소",
      "- 단일 인터리브드 엔트리 버퍼로 할당 4회 -> 2회, 조회 시 L1/L2 캐시 미스 1회로 축소"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "map_slot",
        "signature": "pub fn map_slot(k: i64, cap: i64) -> i64 requires { cap > 0 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "map_new",
        "signature": "pub fn map_new(init_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "map_len",
        "signature": "pub fn map_len(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "map_insert_raw",
        "signature": "pub fn map_insert_raw(ent: i64, cap: i64, k: i64, v: i64) -> i64 requires { cap > 0 } effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "map_rehash",
        "signature": "pub fn map_rehash(m: i64, ncap: i64) -> i64 requires { ncap > 0 } effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "map_put",
        "signature": "pub fn map_put(m: i64, k: i64, v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "map_find_idx",
        "signature": "pub fn map_find_idx(m: i64, k: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "map_has",
        "signature": "pub fn map_has(m: i64, k: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "map_get",
        "signature": "pub fn map_get(m: i64, k: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "map_try_get",
        "signature": "pub fn map_try_get(m: i64, k: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "모호성 없는 조회: 존재하면 out_val[0]에 기록 후 1 반환, 미존재 시 0 반환"
      },
      {
        "name": "map_del",
        "signature": "pub fn map_del(m: i64, k: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정 키/항목을 제거하고 제거 성공 여부(1/0) 반환"
      },
      {
        "name": "map_free",
        "signature": "pub fn map_free(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn map_slot(k: i64, cap: i64) -> i64 requires { cap > 0 } effects { pure }",
      "pub fn map_new(init_cap: i64) -> i64 effects { mem }",
      "pub fn map_len(m: i64) -> i64 effects { mem }",
      "pub fn map_insert_raw(ent: i64, cap: i64, k: i64, v: i64) -> i64 requires { cap > 0 } effects { mem }",
      "pub fn map_rehash(m: i64, ncap: i64) -> i64 requires { ncap > 0 } effects { mem }",
      "pub fn map_put(m: i64, k: i64, v: i64) -> i64 effects { mem }",
      "pub fn map_find_idx(m: i64, k: i64) -> i64 effects { mem }",
      "pub fn map_has(m: i64, k: i64) -> i64 effects { mem }",
      "pub fn map_get(m: i64, k: i64, def: i64) -> i64 effects { mem }",
      "pub fn map_try_get(m: i64, k: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn map_del(m: i64, k: i64) -> i64 effects { mem }",
      "pub fn map_free(m: i64) -> i64 effects { mem }"
    ]
  },
  "std.math": {
    "headerNotes": [
      "Windows / Linux / VM / WASM 전 플랫폼 비트 동일 실행"
    ],
    "effects": [
      "pure"
    ],
    "functions": [
      {
        "name": "abs_i32",
        "signature": "pub fn abs_i32(v: i32) -> i32 requires { v >= -1000000000 && v <= 1000000000 } ensures { result >= 0 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "min_i32",
        "signature": "pub fn min_i32(a: i32, b: i32) -> i32 requires { a >= -1000000000 && a <= 1000000000 && b >= -1000000000 && b <= 1000000000 } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "max_i32",
        "signature": "pub fn max_i32(a: i32, b: i32) -> i32 requires { a >= -1000000000 && a <= 1000000000 && b >= -1000000000 && b <= 1000000000 } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "clamp_i32",
        "signature": "pub fn clamp_i32(v: i32, lo: i32, hi: i32) -> i32 requires { lo >= -1000000000 && hi <= 1000000000 && lo <= hi } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "sum_range",
        "signature": "pub fn sum_range(n: i32) -> i32 requires { n >= 0 && n <= 40000 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "f64_sin",
        "signature": "pub fn f64_sin(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_cos",
        "signature": "pub fn f64_cos(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_tan",
        "signature": "pub fn f64_tan(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_exp",
        "signature": "pub fn f64_exp(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_log",
        "signature": "pub fn f64_log(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_pow",
        "signature": "pub fn f64_pow(base: f64, exp: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_atan",
        "signature": "pub fn f64_atan(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      },
      {
        "name": "f64_atan2",
        "signature": "pub fn f64_atan2(y: f64, x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0-Dep IEEE-754 배정밀도(f64) 순수 수학 연산"
      }
    ],
    "signatures": [
      "pub fn abs_i32(v: i32) -> i32 requires { v >= -1000000000 && v <= 1000000000 } ensures { result >= 0 } effects { pure }",
      "pub fn min_i32(a: i32, b: i32) -> i32 requires { a >= -1000000000 && a <= 1000000000 && b >= -1000000000 && b <= 1000000000 } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
      "pub fn max_i32(a: i32, b: i32) -> i32 requires { a >= -1000000000 && a <= 1000000000 && b >= -1000000000 && b <= 1000000000 } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
      "pub fn clamp_i32(v: i32, lo: i32, hi: i32) -> i32 requires { lo >= -1000000000 && hi <= 1000000000 && lo <= hi } ensures { result >= -1000000000 && result <= 1000000000 } effects { pure }",
      "pub fn sum_range(n: i32) -> i32 requires { n >= 0 && n <= 40000 } effects { pure }",
      "pub fn f64_sin(x: f64) -> f64 effects { pure }",
      "pub fn f64_cos(x: f64) -> f64 effects { pure }",
      "pub fn f64_tan(x: f64) -> f64 effects { pure }",
      "pub fn f64_exp(x: f64) -> f64 effects { pure }",
      "pub fn f64_log(x: f64) -> f64 effects { pure }",
      "pub fn f64_pow(base: f64, exp: f64) -> f64 effects { pure }",
      "pub fn f64_atan(x: f64) -> f64 effects { pure }",
      "pub fn f64_atan2(y: f64, x: f64) -> f64 effects { pure }"
    ]
  },
  "std.net": {
    "headerNotes": [
      "크로스플랫폼 TCP/HTTP 클라이언트·서버",
      ": #[cfg] 단일 모듈 통합 (Win32 ws2_32.dll System32 안전 로드 / Linux dynamic libc.so.6 / static·WASM 안전 폴백)"
    ],
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "net_sext_i32",
        "signature": "pub fn net_sext_i32(v: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_ws2_open",
        "signature": "pub fn net_ws2_open() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_init",
        "signature": "pub fn net_init() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "net_cleanup",
        "signature": "pub fn net_cleanup() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_tcp_connect_ipv4",
        "signature": "pub fn net_tcp_connect_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_send",
        "signature": "pub fn net_send(sock: i64, buf: i64, len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_recv",
        "signature": "pub fn net_recv(sock: i64, buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_close",
        "signature": "pub fn net_close(sock: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "net_http_get_localhost",
        "signature": "pub fn net_http_get_localhost(port: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "조회 결과를 out 버퍼/포인터에 기록하고 성공 여부 반환"
      },
      {
        "name": "net_tcp_listen_ipv4",
        "signature": "pub fn net_tcp_listen_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64, backlog: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_tcp_accept",
        "signature": "pub fn net_tcp_accept(listen_sock: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_dns_resolve_ipv4",
        "signature": "pub fn net_dns_resolve_ipv4(host_cstr: i64, out_4bytes: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      }
    ],
    "signatures": [
      "pub fn net_sext_i32(v: i64) -> i64 effects { pure }",
      "pub fn net_ws2_open() -> i64 effects { ffi, mem }",
      "pub fn net_init() -> i64 effects { ffi, mem }",
      "pub fn net_cleanup() -> i64 effects { ffi, mem }",
      "pub fn net_tcp_connect_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { ffi, mem }",
      "pub fn net_send(sock: i64, buf: i64, len: i64) -> i64 effects { ffi, mem }",
      "pub fn net_recv(sock: i64, buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
      "pub fn net_close(sock: i64) -> i64 effects { ffi, mem }",
      "pub fn net_http_get_localhost(port: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
      "pub fn net_tcp_listen_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64, backlog: i64) -> i64 effects { ffi, mem }",
      "pub fn net_tcp_accept(listen_sock: i64) -> i64 effects { ffi, mem }",
      "pub fn net_dns_resolve_ipv4(host_cstr: i64, out_4bytes: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.net_posix": {
    "headerNotes": [
      "Linux POSIX TCP 클라이언트·서버",
      "`--target elf64-dyn` 환경에서 libc.so.6 소켓 API에 직결"
    ],
    "effects": [
      "mem",
      "pure",
      "ffi"
    ],
    "functions": [
      {
        "name": "net_posix_make_addr",
        "signature": "pub fn net_posix_make_addr(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_sext_i32",
        "signature": "pub fn net_posix_sext_i32(v: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_connect_ipv4",
        "signature": "pub fn net_posix_connect_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_listen_ipv4",
        "signature": "pub fn net_posix_listen_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64, backlog: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_accept",
        "signature": "pub fn net_posix_accept(listen_fd: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_send",
        "signature": "pub fn net_posix_send(fd: i64, buf: i64, len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_recv",
        "signature": "pub fn net_posix_recv(fd: i64, buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "크로스플랫폼 TCP 소켓/DNS/HTTP 통신 연산 (실패 시 < 0)"
      },
      {
        "name": "net_posix_close",
        "signature": "pub fn net_posix_close(fd: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn net_posix_make_addr(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { mem }",
      "pub fn net_posix_sext_i32(v: i64) -> i64 effects { pure }",
      "pub fn net_posix_connect_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64) -> i64 effects { ffi, mem }",
      "pub fn net_posix_listen_ipv4(a: i64, b: i64, c: i64, d: i64, port: i64, backlog: i64) -> i64 effects { ffi, mem }",
      "pub fn net_posix_accept(listen_fd: i64) -> i64 effects { ffi, mem }",
      "pub fn net_posix_send(fd: i64, buf: i64, len: i64) -> i64 effects { ffi, mem }",
      "pub fn net_posix_recv(fd: i64, buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
      "pub fn net_posix_close(fd: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.option": {
    "headerNotes": [
      "레이아웃: 16B [0] = tag (0=None, 1=Some), [1] = value (i64/f64 비트 또는 포인터)",
      "None은 전역 센티넬 0(NULL)으로 표현하여 None 생성 시 힙 할당 0회!"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "opt_none",
        "signature": "pub fn opt_none() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "opt_some",
        "signature": "pub fn opt_some(val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "opt_is_some",
        "signature": "pub fn opt_is_some(o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "opt_is_none",
        "signature": "pub fn opt_is_none(o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "opt_unwrap",
        "signature": "pub fn opt_unwrap(o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "opt_unwrap_or",
        "signature": "pub fn opt_unwrap_or(o: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "opt_free",
        "signature": "pub fn opt_free(o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn opt_none() -> i64 effects { pure }",
      "pub fn opt_some(val: i64) -> i64 effects { mem }",
      "pub fn opt_is_some(o: i64) -> i64 effects { mem }",
      "pub fn opt_is_none(o: i64) -> i64 effects { mem }",
      "pub fn opt_unwrap(o: i64) -> i64 effects { mem }",
      "pub fn opt_unwrap_or(o: i64, def: i64) -> i64 effects { mem }",
      "pub fn opt_free(o: i64) -> i64 effects { mem }"
    ]
  },
  "std.own": {
    "headerNotes": [
      "구성:",
      "1) OwnBox : 단일 소유 힙 박스 (소유권 이전 시 원본 무효화, 이중 해제 방지)",
      "2) Rc : 결정론적 참조 카운팅 공유 소유 (카운트 0 시 자동 해제)",
      "3) Region : 제로 라이프타임 O(1) 선형 범프 아레나 리전 (일괄 O(1) 해제)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "own_box_new",
        "signature": "pub fn own_box_new(size: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "own_box_ptr",
        "signature": "pub fn own_box_ptr(b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1급 소유권(OwnBox/Rc/Arc) 포인터 조회 및 수명 관리"
      },
      {
        "name": "own_box_size",
        "signature": "pub fn own_box_size(b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1급 소유권(OwnBox/Rc/Arc) 포인터 조회 및 수명 관리"
      },
      {
        "name": "own_box_is_alive",
        "signature": "pub fn own_box_is_alive(b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "own_box_take",
        "signature": "pub fn own_box_take(b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "소유권 이전: 내부 포인터를 반환하고 원본 박스를 즉시 무효화(alive=0, ptr=0)"
      },
      {
        "name": "own_box_drop",
        "signature": "pub fn own_box_drop(b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "안전 해제: 이미 take 또는 drop된 경우에도 Double-Free 없이 안전하게 헤더만 정리"
      },
      {
        "name": "rc_new",
        "signature": "pub fn rc_new(size: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "rc_clone",
        "signature": "pub fn rc_clone(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 증가 또는 복제 핸들 반환"
      },
      {
        "name": "rc_count",
        "signature": "pub fn rc_count(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "rc_ptr",
        "signature": "pub fn rc_ptr(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1급 소유권(OwnBox/Rc/Arc) 포인터 조회 및 수명 관리"
      },
      {
        "name": "rc_release",
        "signature": "pub fn rc_release(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 감소: 0에 도달하면 내부 데이터와 헤더를 자동 해제하고 0 반환"
      },
      {
        "name": "region_enter",
        "signature": "pub fn region_enter(cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "region_used",
        "signature": "pub fn region_used(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "O(1) 선형 범프 아레나/리전 상태 조회 또는 관리"
      },
      {
        "name": "region_count",
        "signature": "pub fn region_count(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "region_reset",
        "signature": "pub fn region_reset(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "region_exit",
        "signature": "pub fn region_exit(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "arc_new",
        "signature": "pub fn arc_new(size: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "arc_clone",
        "signature": "pub fn arc_clone(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 증가 또는 복제 핸들 반환"
      },
      {
        "name": "arc_count",
        "signature": "pub fn arc_count(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "arc_ptr",
        "signature": "pub fn arc_ptr(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1급 소유권(OwnBox/Rc/Arc) 포인터 조회 및 수명 관리"
      },
      {
        "name": "arc_release",
        "signature": "pub fn arc_release(a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "참조 카운트 감소 (0 도달 시 자동 해제)"
      }
    ],
    "signatures": [
      "pub fn own_box_new(size: i64) -> i64 effects { mem }",
      "pub fn own_box_ptr(b: i64) -> i64 effects { mem }",
      "pub fn own_box_size(b: i64) -> i64 effects { mem }",
      "pub fn own_box_is_alive(b: i64) -> i64 effects { mem }",
      "pub fn own_box_take(b: i64) -> i64 effects { mem }",
      "pub fn own_box_drop(b: i64) -> i64 effects { mem }",
      "pub fn rc_new(size: i64) -> i64 effects { mem }",
      "pub fn rc_clone(r: i64) -> i64 effects { mem }",
      "pub fn rc_count(r: i64) -> i64 effects { mem }",
      "pub fn rc_ptr(r: i64) -> i64 effects { mem }",
      "pub fn rc_release(r: i64) -> i64 effects { mem }",
      "pub fn region_enter(cap: i64) -> i64 effects { mem }",
      "pub fn region_used(r: i64) -> i64 effects { mem }",
      "pub fn region_count(r: i64) -> i64 effects { mem }",
      "pub fn region_reset(r: i64) -> i64 effects { mem }",
      "pub fn region_exit(r: i64) -> i64 effects { mem }",
      "pub fn arc_new(size: i64) -> i64 effects { mem }",
      "pub fn arc_clone(a: i64) -> i64 effects { mem }",
      "pub fn arc_count(a: i64) -> i64 effects { mem }",
      "pub fn arc_ptr(a: i64) -> i64 effects { mem }",
      "pub fn arc_release(a: i64) -> i64 effects { mem }"
    ]
  },
  "std.path": {
    "headerNotes": [
      "경로 조작 & Path Traversal 방어",
      "호출자 버퍼 방식(0 hidden alloc)으로 메모리 누수 원천 차단"
    ],
    "effects": [
      "mem",
      "pure"
    ],
    "functions": [
      {
        "name": "path_cstr_len",
        "signature": "pub fn path_cstr_len(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "path_is_sep",
        "signature": "pub fn path_is_sep(ch: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "path_is_safe_rel",
        "signature": "pub fn path_is_safe_rel(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "안전한 상대 경로 여부 검증 (Path Traversal `..`, 절대경로, 드라이브/ADS `:`, Windows 예약 장치명, 제어문자/DEL 차단)"
      },
      {
        "name": "path_join",
        "signature": "pub fn path_join(a: i64, b: i64, out: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 경로를 `/`로 정규화하여 out에 결합 (반환: 길이, 버퍼 부족 시 -1)"
      },
      {
        "name": "path_basename",
        "signature": "pub fn path_basename(p: i64, out: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "파일명(basename) 추출"
      },
      {
        "name": "path_dirname",
        "signature": "pub fn path_dirname(p: i64, out: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "상위 디렉토리(dirname) 추출"
      },
      {
        "name": "path_ext",
        "signature": "pub fn path_ext(p: i64, out: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "확장자(ext, `.` 제외) 추출 (없으면 빈 문자열 길이 0)"
      }
    ],
    "signatures": [
      "pub fn path_cstr_len(p: i64) -> i64 effects { mem }",
      "pub fn path_is_sep(ch: i64) -> i64 effects { pure }",
      "pub fn path_is_safe_rel(p: i64) -> i64 effects { mem }",
      "pub fn path_join(a: i64, b: i64, out: i64, max_len: i64) -> i64 effects { mem }",
      "pub fn path_basename(p: i64, out: i64, max_len: i64) -> i64 effects { mem }",
      "pub fn path_dirname(p: i64, out: i64, max_len: i64) -> i64 effects { mem }",
      "pub fn path_ext(p: i64, out: i64, max_len: i64) -> i64 effects { mem }"
    ]
  },
  "std.policy": {
    "headerNotes": [],
    "effects": [],
    "functions": [],
    "signatures": []
  },
  "std.rand": {
    "headerNotes": [
      "결정론적 SplitMix64 PRNG & OS CSPRNG",
      "Windows / Linux / VM / WASM 전 플랫폼 호환 (기각 샘플링 무편향 rng_range)"
    ],
    "effects": [
      "mem",
      "io",
      "ffi"
    ],
    "functions": [
      {
        "name": "rng_new",
        "signature": "pub fn rng_new(seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "rng_next",
        "signature": "pub fn rng_next(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "크로스플랫폼 경로·환경변수·난수·UTF-8 표준 유틸리티"
      },
      {
        "name": "rng_range",
        "signature": "pub fn rng_range(r: i64, lo: i64, hi_excl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "기각 샘플링(Rejection Sampling) 기반 무편향 범위 난수 [lo, hi_excl)"
      },
      {
        "name": "rng_os_u64",
        "signature": "pub fn rng_os_u64() -> i64 effects { io, ffi, mem }",
        "effects": [
          "io",
          "ffi",
          "mem"
        ],
        "doc": "OS CSPRNG 64비트 엔트로피 (Windows bcrypt.dll BCryptGenRandom, 폴백 시 SplitMix64)"
      },
      {
        "name": "rng_free",
        "signature": "pub fn rng_free(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn rng_new(seed: i64) -> i64 effects { mem }",
      "pub fn rng_next(r: i64) -> i64 effects { mem }",
      "pub fn rng_range(r: i64, lo: i64, hi_excl: i64) -> i64 effects { mem }",
      "pub fn rng_os_u64() -> i64 effects { io, ffi, mem }",
      "pub fn rng_free(r: i64) -> i64 effects { mem }"
    ]
  },
  "std.result": {
    "headerNotes": [
      "Option / Result 통합 태그 래퍼",
      "레이아웃: [0]=tag (0=None/Err, 1=Some/Ok), [1]=value_or_error_code (16B)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "res_ok",
        "signature": "pub fn res_ok(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_err",
        "signature": "pub fn res_err(code: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_is_ok",
        "signature": "pub fn res_is_ok(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "res_is_err",
        "signature": "pub fn res_is_err(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "res_unwrap",
        "signature": "pub fn res_unwrap(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_unwrap_or",
        "signature": "pub fn res_unwrap_or(r: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_err_code",
        "signature": "pub fn res_err_code(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_unwrap_err",
        "signature": "pub fn res_unwrap_err(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "태그드 Option/Result 값 생성·검사·언래핑 헬퍼"
      },
      {
        "name": "res_free",
        "signature": "pub fn res_free(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn res_ok(v: i64) -> i64 effects { mem }",
      "pub fn res_err(code: i64) -> i64 effects { mem }",
      "pub fn res_is_ok(r: i64) -> i64 effects { mem }",
      "pub fn res_is_err(r: i64) -> i64 effects { mem }",
      "pub fn res_unwrap(r: i64) -> i64 effects { mem }",
      "pub fn res_unwrap_or(r: i64, def: i64) -> i64 effects { mem }",
      "pub fn res_err_code(r: i64) -> i64 effects { mem }",
      "pub fn res_unwrap_err(r: i64) -> i64 effects { mem }",
      "pub fn res_free(r: i64) -> i64 effects { mem }"
    ]
  },
  "std.ring": {
    "headerNotes": [
      "128B 캐시라인 정렬 Bounded MPMC Ring (`std/ring.sn`)",
      "VROOOM / Vyukov 아키텍처 이식:",
      "- 128B 캐시라인 패딩(CachePadded): x86-64 인접라인 프리페처(2x64B) 및 ARM64(128B) 거짓 공유(False Sharing) 0%",
      "- 생성 시 고정 용량 1회 할당 (2의 거듭제곱) -> 런타임 추가 할당 0회 (No-OOM)"
    ],
    "effects": [
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "ring_new",
        "signature": "pub fn ring_new(min_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ring_cap",
        "signature": "pub fn ring_cap(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 할당된 최대 수용 용량 반환"
      },
      {
        "name": "ring_len",
        "signature": "pub fn ring_len(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "ring_help_count",
        "signature": "pub fn ring_help_count(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "ring_try_push",
        "signature": "pub fn ring_try_push(r: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Lock-Free MPMC Push: 성공 시 1, 링 포화 시 0 반환 (비블로킹, 할당 0회)"
      },
      {
        "name": "ring_try_pop",
        "signature": "pub fn ring_try_pop(r: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Lock-Free MPMC Pop: 성공 시 out_val[0] 기록 후 1, 링이 비어 있으면 0 반환"
      },
      {
        "name": "ring_push_or_help",
        "signature": "pub fn ring_push_or_help(r: i64, val: i64, work_fn: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "비재귀(Iterative) \"Join the Party\" 배압 처리: · 링이 가득 차면 생산자가 직접 1개 항목을 pop하여 `work_fn(item)`을 실행(스택 O(1))한 뒤 재삽입"
      },
      {
        "name": "ring_free",
        "signature": "pub fn ring_free(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn ring_new(min_cap: i64) -> i64 effects { mem }",
      "pub fn ring_cap(r: i64) -> i64 effects { mem }",
      "pub fn ring_len(r: i64) -> i64 effects { mem }",
      "pub fn ring_help_count(r: i64) -> i64 effects { mem }",
      "pub fn ring_try_push(r: i64, val: i64) -> i64 effects { mem }",
      "pub fn ring_try_pop(r: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn ring_push_or_help(r: i64, val: i64, work_fn: i64) -> i64 effects { mem, ffi }",
      "pub fn ring_free(r: i64) -> i64 effects { mem }"
    ]
  },
  "std.sanitize": {
    "headerNotes": [],
    "effects": [
      "pure"
    ],
    "functions": [
      {
        "name": "bounded_score",
        "signature": "pub fn bounded_score(raw: Tainted<i32>) -> Result<i32, Str> ensures { result >= 0 && result <= 100 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "positive_id",
        "signature": "pub fn positive_id(raw: Tainted<i32>) -> Result<i32, Str> ensures { result >= 1 && result <= 1000000 } effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      }
    ],
    "signatures": [
      "pub fn bounded_score(raw: Tainted<i32>) -> Result<i32, Str> ensures { result >= 0 && result <= 100 } effects { pure }",
      "pub fn positive_id(raw: Tainted<i32>) -> Result<i32, Str> ensures { result >= 1 && result <= 1000000 } effects { pure }"
    ]
  },
  "std.simd": {
    "headerNotes": [
      "- 네이티브 빌드 시 256-bit AVX2+FMA3 하드웨어 명령어(vmovups/vaddps/vmulps/vfmadd231ps/vzeroupper) 직접 실행",
      "- VM 실행 시 세대-태그 힙 가드와 함께 비트 호환 실행"
    ],
    "effects": [
      "mem",
      "pure"
    ],
    "functions": [
      {
        "name": "f32_buf_new",
        "signature": "pub fn f32_buf_new(len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "f32_buf_set",
        "signature": "pub fn f32_buf_set(buf: i64, idx: i64, v_f64: f64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "f32_buf_get",
        "signature": "pub fn f32_buf_get(buf: i64, idx: i64) -> f64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "f32_buf_fill",
        "signature": "pub fn f32_buf_fill(buf: i64, len: i64, v_f64: f64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "simd_vec_add",
        "signature": "pub fn simd_vec_add(dst: i64, a: i64, b: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "8-lane AVX2 -> 4-lane SSE -> 스칼라 꼬리 벡터 덧셈 (dst[i] = a[i] + b[i])"
      },
      {
        "name": "simd_vec_mul",
        "signature": "pub fn simd_vec_mul(dst: i64, a: i64, b: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "8-lane AVX2 -> 4-lane SSE -> 스칼라 꼬리 벡터 곱셈 (dst[i] = a[i] * b[i])"
      },
      {
        "name": "simd_fir_dot",
        "signature": "pub fn simd_fir_dot(a: i64, b: i64, len: i64) -> f64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "AVX2 FMA 내적 (FIR 컨볼루션 핵심)"
      },
      {
        "name": "simd_apply_gain",
        "signature": "pub fn simd_apply_gain(dst: i64, src: i64, gain_f64: f64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "AVX2 브로드캐스트 게인 적용 (dst[i] = src[i] * gain)"
      },
      {
        "name": "simd_mix_add",
        "signature": "pub fn simd_mix_add(acc: i64, src: i64, gain_f64: f64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "AVX2 FMA 버퍼 누적 믹싱 (acc[i] += src[i] * gain)"
      },
      {
        "name": "cpu_has_avx",
        "signature": "pub fn cpu_has_avx() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "런타임 CPUID 기능 조회 (bit0=SSE2, bit1=AVX, bit2=FMA3, bit3=AVX2)"
      },
      {
        "name": "cpu_has_fma3",
        "signature": "pub fn cpu_has_fma3() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "cpu_has_avx2",
        "signature": "pub fn cpu_has_avx2() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "simd_q16_dot",
        "signature": "pub fn simd_q16_dot(a: i64, b: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Q16.16 정확 내적: sar(sum(a[i] * b[i]), 16) (AVX2 vpmuldq 4-lane + i32 가드 + 스칼라 폴백)"
      },
      {
        "name": "simd_q16_axpy",
        "signature": "pub fn simd_q16_axpy(dst: i64, src: i64, scale_q16: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Q16.16 벡터 스케일 누적: dst[i] += sar(src[i] * scale_q16, 16)"
      },
      {
        "name": "simd_i64_vec_add",
        "signature": "pub fn simd_i64_vec_add(dst: i64, src: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "64비트 정수 벡터 누적: dst[i] += src[i] (희소 이벤트 드리븐 스파이크 전파 핵심)"
      },
      {
        "name": "simd_i8_dot_vec",
        "signature": "pub fn simd_i8_dot_vec(a: i64, b: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "8비트 부호 정수 벡터 내적: sum(sext64(a[i]) * sext64(b[i])) (AVX2 16-lane vpmovsxbw+vpmaddwd / SSE2·ARM64·WASM·VM 비트 일치)"
      }
    ],
    "signatures": [
      "pub fn f32_buf_new(len: i64) -> i64 effects { mem }",
      "pub fn f32_buf_set(buf: i64, idx: i64, v_f64: f64) -> i64 effects { mem }",
      "pub fn f32_buf_get(buf: i64, idx: i64) -> f64 effects { mem }",
      "pub fn f32_buf_fill(buf: i64, len: i64, v_f64: f64) -> i64 effects { mem }",
      "pub fn simd_vec_add(dst: i64, a: i64, b: i64, len: i64) -> i64 effects { mem }",
      "pub fn simd_vec_mul(dst: i64, a: i64, b: i64, len: i64) -> i64 effects { mem }",
      "pub fn simd_fir_dot(a: i64, b: i64, len: i64) -> f64 effects { mem }",
      "pub fn simd_apply_gain(dst: i64, src: i64, gain_f64: f64, len: i64) -> i64 effects { mem }",
      "pub fn simd_mix_add(acc: i64, src: i64, gain_f64: f64, len: i64) -> i64 effects { mem }",
      "pub fn cpu_has_avx() -> i64 effects { pure }",
      "pub fn cpu_has_fma3() -> i64 effects { pure }",
      "pub fn cpu_has_avx2() -> i64 effects { pure }",
      "pub fn simd_q16_dot(a: i64, b: i64, len: i64) -> i64 effects { mem }",
      "pub fn simd_q16_axpy(dst: i64, src: i64, scale_q16: i64, len: i64) -> i64 effects { mem }",
      "pub fn simd_i64_vec_add(dst: i64, src: i64, len: i64) -> i64 effects { mem }",
      "pub fn simd_i8_dot_vec(a: i64, b: i64, len: i64) -> i64 effects { mem }"
    ]
  },
  "std.slice": {
    "headerNotes": [
      "슬라이스 레이아웃 (16B): [0]=data_ptr, [1]=len"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "slice_new",
        "signature": "pub fn slice_new(ptr: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "slice_len",
        "signature": "pub fn slice_len(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "slice_ptr",
        "signature": "pub fn slice_ptr(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "slice_get",
        "signature": "pub fn slice_get(s: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "slice_set",
        "signature": "pub fn slice_set(s: i64, idx: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "slice_sub",
        "signature": "pub fn slice_sub(s: i64, lo: i64, hi: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "slice_free",
        "signature": "pub fn slice_free(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "tup2",
        "signature": "pub fn tup2(a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1급 튜플 생성자 (`t.0`, `t.1`, `t.2` 구문과 직결!)"
      },
      {
        "name": "tup3",
        "signature": "pub fn tup3(a: i64, b: i64, c: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "tup_free",
        "signature": "pub fn tup_free(t: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn slice_new(ptr: i64, len: i64) -> i64 effects { mem }",
      "pub fn slice_len(s: i64) -> i64 effects { mem }",
      "pub fn slice_ptr(s: i64) -> i64 effects { mem }",
      "pub fn slice_get(s: i64, idx: i64) -> i64 effects { mem }",
      "pub fn slice_set(s: i64, idx: i64, val: i64) -> i64 effects { mem }",
      "pub fn slice_sub(s: i64, lo: i64, hi: i64) -> i64 effects { mem }",
      "pub fn slice_free(s: i64) -> i64 effects { mem }",
      "pub fn tup2(a: i64, b: i64) -> i64 effects { mem }",
      "pub fn tup3(a: i64, b: i64, c: i64) -> i64 effects { mem }",
      "pub fn tup_free(t: i64) -> i64 effects { mem }"
    ]
  },
  "std.snn": {
    "headerNotes": [
      "- 외부 의존성 0% · 부동소수점 반올림 오차 없는 순수 정수 Q16.16 LIF + Surrogate Gradient(e-prop) + 양방향 STDP(LTP/LTD)",
      "- 주요 업그레이드:",
      "1) 버그 수정: snn_reset_state() 시 e1/e2 적격성 흔적 완전 초기화 + 표준 64비트 FNV-1a 체크섬",
      "2) 실전 학습 수렴 엔진: Bias(b1/b2) + Soft-Reset(잔여 전위 보존) + 출력층 측면 억제(WTA) +"
    ],
    "effects": [
      "pure",
      "mem",
      "fs_write",
      "fs_read"
    ],
    "functions": [
      {
        "name": "snn_q16_clamp",
        "signature": "pub fn snn_q16_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_sar",
        "signature": "pub fn snn_sar(v: i64, k: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_q16_mul",
        "signature": "pub fn snn_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "부호 안전 1-사이클 산술 우시프트(sar 16): x86 분기·idiv 완전 제거"
      },
      {
        "name": "snn_put_i64",
        "signature": "pub fn snn_put_i64(buf: i64, pos: i64, v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_get_i64",
        "signature": "pub fn snn_get_i64(buf: i64, pos: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_fnv64",
        "signature": "pub fn snn_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "표준 64비트 FNV-1a 체크섬 (구 SNS2 호환용 32비트 상수 버전 별도 유지)"
      },
      {
        "name": "snn_new",
        "signature": "pub fn snn_new(n_in: i64, n_hid: i64, n_out: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "snn_set_config",
        "signature": "pub fn snn_set_config(net: i64, leak_q16: i64, theta_q16: i64, refract_ticks: i64, adapt_inc_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "런타임 신경 파라미터 설정 (leak, theta, refract_ticks, adapt_inc)"
      },
      {
        "name": "snn_init_balanced",
        "signature": "pub fn snn_init_balanced(net: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "균형 초기화 (Zero-Mean Xavier 근사: W1/W2 대칭 분포 + 다양한 은닉 바이어스 b1 -> XOR·다중분류 고속 수렴)"
      },
      {
        "name": "snn_set_dynamics",
        "signature": "pub fn snn_set_dynamics(net: i64, soft_reset: i64, wta_inhib_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "고급 역학 설정: Soft-Reset(1=잔여전위 보존) + 출력층 측면 억제 WTA 강도(Q16)"
      },
      {
        "name": "snn_reset_state",
        "signature": "pub fn snn_reset_state(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "막전위·불응기·적응 임계치·시간 흔적·적격성 흔적(e1, e2)·대리 도함수 완전 초기화 (가중치/바이어스 유지)"
      },
      {
        "name": "snn_set_input",
        "signature": "pub fn snn_set_input(net: i64, idx: i64, q16_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "snn_get_out",
        "signature": "pub fn snn_get_out(net: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_out_score",
        "signature": "pub fn snn_get_out_score(net: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "스파이크 수 + 잔여 막전위 기반 연속 신뢰도 점수 (동점 해소용)"
      },
      {
        "name": "snn_predict_class",
        "signature": "pub fn snn_predict_class(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Argmax 출력 클래스 예측 (0..n_out-1)"
      },
      {
        "name": "snn_get_v_hid",
        "signature": "pub fn snn_get_v_hid(net: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_th_hid",
        "signature": "pub fn snn_get_th_hid(net: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_w1",
        "signature": "pub fn snn_get_w1(net: i64, i: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_w2",
        "signature": "pub fn snn_get_w2(net: i64, h: i64, o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_b1",
        "signature": "pub fn snn_get_b1(net: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_get_b2",
        "signature": "pub fn snn_get_b2(net: i64, o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_encode_rate",
        "signature": "pub fn snn_encode_rate(val_q16: i64, lo_q16: i64, hi_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "1) Rate Coding: 연속값 val_q16 in [lo_q16, hi_q16] -> [0, 65536] 발화율 전류"
      },
      {
        "name": "snn_encode_delta",
        "signature": "pub fn snn_encode_delta(cur_q16: i64, prev_q16: i64, thresh_q16: i64, out_on_off: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "2) Delta Modulation (ON/OFF 뉴로모픽 변화량 스파이크 인코더): · out_on_off[0]=ON 스파이크(상승 변화), out_on_off[1]=OFF 스파이크(하강 변화)"
      },
      {
        "name": "snn_encode_population",
        "signature": "pub fn snn_encode_population(val_q16: i64, n_neurons: i64, out_buf: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "3) Population Coding: 정규화된 스칼라 val_q16(0..65536) -> n_neurons 개 중첩 삼각 수용장 인코딩"
      },
      {
        "name": "snn_step_stream",
        "signature": "pub fn snn_step_stream(net: i64, ticks: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "snn_step",
        "signature": "pub fn snn_step(net: i64, ticks: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "단발 T 틱 시뮬레이션 (호출 시 막전위 + e1/e2 완전 초기화 후 실행)"
      },
      {
        "name": "snn_train_supervised",
        "signature": "pub fn snn_train_supervised(net: i64, target_class: i64, ticks: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "반환: 1이면 현재 예측 정답, 0이면 오답 (가중치 W1/W2 및 바이어스 b1/b2 즉시 갱신)"
      },
      {
        "name": "snn_reward_stdp",
        "signature": "pub fn snn_reward_stdp(net: i64, reward_q16: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_reward_stdp_target",
        "signature": "pub fn snn_reward_stdp_target(net: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "출력 뉴런별 차등 보상 STDP: 정답 출력 뉴런만 강화(+), 오답 발화 출력 뉴런만 억제(-)"
      },
      {
        "name": "snn_save",
        "signature": "pub fn snn_save(net: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "상태/모델을 바이너리 포맷으로 직렬화 저장"
      },
      {
        "name": "snn_load",
        "signature": "pub fn snn_load(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "파일/버퍼에서 무결성 검증 후 모델/데이터 로드 (실패 시 0)"
      },
      {
        "name": "snn_free",
        "signature": "pub fn snn_free(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn snn_q16_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
      "pub fn snn_sar(v: i64, k: i64) -> i64 effects { pure }",
      "pub fn snn_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn snn_put_i64(buf: i64, pos: i64, v: i64) -> i64 effects { mem }",
      "pub fn snn_get_i64(buf: i64, pos: i64) -> i64 effects { mem }",
      "pub fn snn_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
      "pub fn snn_new(n_in: i64, n_hid: i64, n_out: i64, seed: i64) -> i64 effects { mem }",
      "pub fn snn_set_config(net: i64, leak_q16: i64, theta_q16: i64, refract_ticks: i64, adapt_inc_q16: i64) -> i64 effects { mem }",
      "pub fn snn_init_balanced(net: i64, seed: i64) -> i64 effects { mem }",
      "pub fn snn_set_dynamics(net: i64, soft_reset: i64, wta_inhib_q16: i64) -> i64 effects { mem }",
      "pub fn snn_reset_state(net: i64) -> i64 effects { mem }",
      "pub fn snn_set_input(net: i64, idx: i64, q16_val: i64) -> i64 effects { mem }",
      "pub fn snn_get_out(net: i64, idx: i64) -> i64 effects { mem }",
      "pub fn snn_get_out_score(net: i64, idx: i64) -> i64 effects { mem }",
      "pub fn snn_predict_class(net: i64) -> i64 effects { mem }",
      "pub fn snn_get_v_hid(net: i64, h: i64) -> i64 effects { mem }",
      "pub fn snn_get_th_hid(net: i64, h: i64) -> i64 effects { mem }",
      "pub fn snn_get_w1(net: i64, i: i64, h: i64) -> i64 effects { mem }",
      "pub fn snn_get_w2(net: i64, h: i64, o: i64) -> i64 effects { mem }",
      "pub fn snn_get_b1(net: i64, h: i64) -> i64 effects { mem }",
      "pub fn snn_get_b2(net: i64, o: i64) -> i64 effects { mem }",
      "pub fn snn_encode_rate(val_q16: i64, lo_q16: i64, hi_q16: i64) -> i64 effects { pure }",
      "pub fn snn_encode_delta(cur_q16: i64, prev_q16: i64, thresh_q16: i64, out_on_off: i64) -> i64 effects { mem }",
      "pub fn snn_encode_population(val_q16: i64, n_neurons: i64, out_buf: i64) -> i64 effects { mem }",
      "pub fn snn_step_stream(net: i64, ticks: i64) -> i64 effects { mem }",
      "pub fn snn_step(net: i64, ticks: i64) -> i64 effects { mem }",
      "pub fn snn_train_supervised(net: i64, target_class: i64, ticks: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn snn_reward_stdp(net: i64, reward_q16: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn snn_reward_stdp_target(net: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn snn_save(net: i64, path: i64) -> i64 effects { fs_write, mem }",
      "pub fn snn_load(path: i64) -> i64 effects { fs_read, mem }",
      "pub fn snn_free(net: i64) -> i64 effects { mem }"
    ]
  },
  "std.snn_deep": {
    "headerNotes": [
      "- 외부 의존성 0% · 순수 정수 Q16.16 결정론(x64/ARM64/WASM/VM 비트 100% 일치)",
      "- 핵심 기능:",
      "1) 임의 깊이 심층 SNN (2~8층) + 잔차 Skip Connection + He-Q16 균형 초기화 + 항상성(Homeostasis) 규제",
      "2) 프리시냅스 행우선 레이아웃 + AVX2 4-lane 이벤트 드리븐 희소 스파이크 전파 (dsnn_vec_add / dsnn_q16_axpy)"
    ],
    "effects": [
      "pure",
      "mem",
      "fs_write",
      "fs_read"
    ],
    "functions": [
      {
        "name": "dsnn_clamp",
        "signature": "pub fn dsnn_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_q16_mul",
        "signature": "pub fn dsnn_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_fnv64",
        "signature": "pub fn dsnn_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_free",
        "signature": "pub fn dsnn_free(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "dsnn_estimate_ram_bytes",
        "signature": "pub fn dsnn_estimate_ram_bytes(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "네트워크 현재 상주 힙 메모리(바이트) 실측 산출 (Q16 학습형 vs INT8 추론 전용 비교용)"
      },
      {
        "name": "dsnn_init_he",
        "signature": "pub fn dsnn_init_he(net: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "He-Q16 영평균 균형 초기화 (깊은 층에서도 15~30% 적정 발화율 확보)"
      },
      {
        "name": "dsnn_new",
        "signature": "pub fn dsnn_new(dims_ptr: i64, n_layers: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "dsnn_set_layer_cfg",
        "signature": "pub fn dsnn_set_layer_cfg(net: i64, layer: i64, leak_q16: i64, theta_q16: i64, refract: i64, adapt_beta: i64, adapt_rho: i64, soft_reset: i64, wta_inhib: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dsnn_set_layer_frozen",
        "signature": "pub fn dsnn_set_layer_frozen(net: i64, layer: i64, frozen: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dsnn_set_homeostasis",
        "signature": "pub fn dsnn_set_homeostasis(net: i64, lo_q16: i64, hi_q16: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dsnn_add_skip",
        "signature": "pub fn dsnn_add_skip(net: i64, from_layer: i64, to_layer: i64, scale_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "잔차 Skip Connection 추가: from_layer -> to_layer (동일 차원이면 무행렬 항등 스킵, 다르면 고정 Q16 투영)"
      },
      {
        "name": "dsnn_enable_recurrent",
        "signature": "pub fn dsnn_enable_recurrent(net: i64, layer: i64, seed: i64, rec_scale_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Phase 2: 은닉층에 순환 연결 W_rec 활성화 (대각 성분 0 고정 + 스펙트럼 반경 제어)"
      },
      {
        "name": "dsnn_enable_online_eprop",
        "signature": "pub fn dsnn_enable_online_eprop(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Phase 2: O(1) 메모리 온라인 ALIF e-prop 적격성 흔적 버퍼 지연 할당"
      },
      {
        "name": "dsnn_reset_state",
        "signature": "pub fn dsnn_reset_state(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_set_input",
        "signature": "pub fn dsnn_set_input(net: i64, idx: i64, q16_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dsnn_set_input_buf",
        "signature": "pub fn dsnn_set_input_buf(net: i64, src: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "dsnn_get_out",
        "signature": "pub fn dsnn_get_out(net: i64, o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "dsnn_get_out_score",
        "signature": "pub fn dsnn_get_out_score(net: i64, o: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "dsnn_predict_class",
        "signature": "pub fn dsnn_predict_class(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_get_sparsity_q16",
        "signature": "pub fn dsnn_get_sparsity_q16(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "직전 추론의 스파이크 희소도 (Q16: 65536 = 100% 희소/무발화, 0 = 100% 밀집 발화)"
      },
      {
        "name": "dsnn_step_stream",
        "signature": "pub fn dsnn_step_stream(net: i64, ticks: i64, record_surr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "dsnn_step_infer",
        "signature": "pub fn dsnn_step_infer(net: i64, ticks: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "고속 추론 API (상태 리셋 후 record_surr=0 실행)"
      },
      {
        "name": "dsnn_step_infer_early_exit",
        "signature": "pub fn dsnn_step_infer_early_exit(net: i64, max_ticks: i64, min_ticks: i64, margin_q16: i64, out_ticks_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 조기 종료 추론 (Early-Exit Confidence Gate): min_ticks 이후 1위-2위 점수 격차 >= margin_q16 시 즉시 중단!"
      },
      {
        "name": "dsnn_infer_batch",
        "signature": "pub fn dsnn_infer_batch(net: i64, in_batch: i64, out_preds: i64, batch_n: i64, ticks: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "미니배치 추론: in_batch[b * n_in..] -> out_preds[b]"
      },
      {
        "name": "dsnn_zero_grad",
        "signature": "pub fn dsnn_zero_grad(net: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_train_supervised",
        "signature": "pub fn dsnn_train_supervised(net: i64, target_class: i64, ticks: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_accum_grad",
        "signature": "pub fn dsnn_accum_grad(net: i64, target_class: i64, ticks: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "dsnn_step_opt",
        "signature": "pub fn dsnn_step_opt(net: i64, lr_q16: i64, momentum_q16: i64, wd_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "미니배치 모멘텀 + L2 Weight Decay 옵티마이저 스텝"
      },
      {
        "name": "dsnn_step_online",
        "signature": "pub fn dsnn_step_online(net: i64, in_ptr: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "- 매 프레임(틱)마다 입력을 주입하고 RSNN+ALIF 상태를 1틱 전진시키며 적격성 흔적(e_in, eps_a_in, e_rec, eps_a_rec)을 O(1) 메모리로 갱신! · - target_class < 0 이면 추론/기억 유지 단계(가중치 불변), target_class >= 0 이면 즉시 시간축 지연 신용 할당 수행! · - 반환: 현재 틱의 출력층 argmax 예측 클래스"
      },
      {
        "name": "dsnn_save",
        "signature": "pub fn dsnn_save(net: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "전체 Q16.16 심층·순환 모델 저장 (\"SNS4\")"
      },
      {
        "name": "dsnn_load",
        "signature": "pub fn dsnn_load(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "파일/버퍼에서 무결성 검증 후 모델/데이터 로드 (실패 시 0)"
      },
      {
        "name": "dsnn_load_quant_i8_infer",
        "signature": "pub fn dsnn_load_quant_i8_infer(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "추론 전용 초경량 INT8 로더 (\"SNQ4\" -> 시냅스당 1B, 학습 버퍼 0B -> RAM ~25배 절감 + L1 AVX2 simd_i8_dot!)"
      },
      {
        "name": "dsnn_save_quant_i8_sparse",
        "signature": "pub fn dsnn_save_quant_i8_sparse(net: i64, path: i64, prune_abs: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "희소 프루닝 INT8 저장 포맷 (\"SNQS\"): |q| <= prune_abs 가중치를 제거해 초압축 배포!"
      },
      {
        "name": "dsnn_save_quant_i8",
        "signature": "pub fn dsnn_save_quant_i8(net: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "초경량 INT8 대칭 양자화 배포 포맷 (\"SNS4Q\"): 가중치 8B -> 1B (~8배 파일 축소!)"
      },
      {
        "name": "dsnn_load_quant_i8",
        "signature": "pub fn dsnn_load_quant_i8(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "INT8 양자화 모델(\"SNQ4\") 로드 -> 역양자화 가중치 + INT8 버퍼 동시 적재 (AVX2 초고속 추론 가능!)"
      }
    ],
    "signatures": [
      "pub fn dsnn_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
      "pub fn dsnn_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn dsnn_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
      "pub fn dsnn_free(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_estimate_ram_bytes(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_init_he(net: i64, seed: i64) -> i64 effects { mem }",
      "pub fn dsnn_new(dims_ptr: i64, n_layers: i64, seed: i64) -> i64 effects { mem }",
      "pub fn dsnn_set_layer_cfg(net: i64, layer: i64, leak_q16: i64, theta_q16: i64, refract: i64, adapt_beta: i64, adapt_rho: i64, soft_reset: i64, wta_inhib: i64) -> i64 effects { mem }",
      "pub fn dsnn_set_layer_frozen(net: i64, layer: i64, frozen: i64) -> i64 effects { mem }",
      "pub fn dsnn_set_homeostasis(net: i64, lo_q16: i64, hi_q16: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_add_skip(net: i64, from_layer: i64, to_layer: i64, scale_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_enable_recurrent(net: i64, layer: i64, seed: i64, rec_scale_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_enable_online_eprop(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_reset_state(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_set_input(net: i64, idx: i64, q16_val: i64) -> i64 effects { mem }",
      "pub fn dsnn_set_input_buf(net: i64, src: i64) -> i64 effects { mem }",
      "pub fn dsnn_get_out(net: i64, o: i64) -> i64 effects { mem }",
      "pub fn dsnn_get_out_score(net: i64, o: i64) -> i64 effects { mem }",
      "pub fn dsnn_predict_class(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_get_sparsity_q16(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_step_stream(net: i64, ticks: i64, record_surr: i64) -> i64 effects { mem }",
      "pub fn dsnn_step_infer(net: i64, ticks: i64) -> i64 effects { mem }",
      "pub fn dsnn_step_infer_early_exit(net: i64, max_ticks: i64, min_ticks: i64, margin_q16: i64, out_ticks_ptr: i64) -> i64 effects { mem }",
      "pub fn dsnn_infer_batch(net: i64, in_batch: i64, out_preds: i64, batch_n: i64, ticks: i64) -> i64 effects { mem }",
      "pub fn dsnn_zero_grad(net: i64) -> i64 effects { mem }",
      "pub fn dsnn_train_supervised(net: i64, target_class: i64, ticks: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_accum_grad(net: i64, target_class: i64, ticks: i64) -> i64 effects { mem }",
      "pub fn dsnn_step_opt(net: i64, lr_q16: i64, momentum_q16: i64, wd_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_step_online(net: i64, in_ptr: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn dsnn_save(net: i64, path: i64) -> i64 effects { fs_write, mem }",
      "pub fn dsnn_load(path: i64) -> i64 effects { fs_read, mem }",
      "pub fn dsnn_load_quant_i8_infer(path: i64) -> i64 effects { fs_read, mem }",
      "pub fn dsnn_save_quant_i8_sparse(net: i64, path: i64, prune_abs: i64) -> i64 effects { fs_write, mem }",
      "pub fn dsnn_save_quant_i8(net: i64, path: i64) -> i64 effects { fs_write, mem }",
      "pub fn dsnn_load_quant_i8(path: i64) -> i64 effects { fs_read, mem }"
    ]
  },
  "std.snn_dsp": {
    "headerNotes": [
      "- 오디오 콜백 경로 동적 할당 0회(Zero-Alloc) · 순수 정수 Q16.16 결정론 · NaN/Denormal 원천 차단",
      "- 구성:",
      "1) 16채널 뉴로모픽 오디오 특징 추출기 (snn_dsp_fe_*):",
      "- [0..7] 8-밴드 Q16 1차 IIR 필터뱅크 로그-압축 에너지 (Rate Coding)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "snn_dsp_log_compress",
        "signature": "pub fn snn_dsp_log_compress(x_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Q16 빠른 조각선형 로그 근사 압축: [0, 65536+] -> [0, 65536] (약신호/강신호 동적 범위 확장)"
      },
      {
        "name": "snn_dsp_f32_to_q16",
        "signature": "pub fn snn_dsp_f32_to_q16(pcm_f32: i64, out_q16: i64, n_samples: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "f32 PCM 버퍼 -> Q16.16 정수 버퍼 변환 (외부 오디오 인터페이스 연결용, 무할당)"
      },
      {
        "name": "snn_dsp_fe_free",
        "signature": "pub fn snn_dsp_fe_free(fe: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "snn_dsp_fe_reset",
        "signature": "pub fn snn_dsp_fe_reset(fe: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "snn_dsp_fe_new",
        "signature": "pub fn snn_dsp_fe_new(sample_rate: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "snn_dsp_fe_process",
        "signature": "pub fn snn_dsp_fe_process(fe: i64, pcm_q16: i64, n_samples: i64, out_feat16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "무할당 오디오 블록 특징 추출 -> out_feat16[0..15] (Q16.16 스파이크 전류 [0, 65536])"
      },
      {
        "name": "snn_dsp_detector_free",
        "signature": "pub fn snn_dsp_detector_free(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "snn_dsp_detector_new",
        "signature": "pub fn snn_dsp_detector_new(sample_rate: i64, n_classes: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "snn_dsp_detector_reset",
        "signature": "pub fn snn_dsp_detector_reset(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "snn_dsp_detector_train_block",
        "signature": "pub fn snn_dsp_detector_train_block(det: i64, pcm_q16: i64, n_samples: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "오디오 블록 지도 학습 (128-샘플 블록 -> 16채널 추출 -> RSNN 지도 갱신)"
      },
      {
        "name": "snn_dsp_detector_step",
        "signature": "pub fn snn_dsp_detector_step(det: i64, pcm_q16: i64, n_samples: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "실시간 무할당 추론 스텝 (48kHz / 128-샘플 콜백 직접 호출 가능!)"
      },
      {
        "name": "snn_dsp_process_gate_inplace",
        "signature": "pub fn snn_dsp_process_gate_inplace(det: i64, pcm_q16: i64, n_samples: i64, noise_class: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "실시간 RSNN 스마트 노이즈 게이트 (클릭 없는 부드러운 어택/릴리즈 게인 램핑, 무할당)"
      },
      {
        "name": "snn_dsp_get_band_q16",
        "signature": "pub fn snn_dsp_get_band_q16(det: i64, band: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_dsp_get_onset_q16",
        "signature": "pub fn snn_dsp_get_onset_q16(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_dsp_get_env_q16",
        "signature": "pub fn snn_dsp_get_env_q16(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_dsp_get_gate_gain_q16",
        "signature": "pub fn snn_dsp_get_gate_gain_q16(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "snn_dsp_get_sparsity_q16",
        "signature": "pub fn snn_dsp_get_sparsity_q16(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      }
    ],
    "signatures": [
      "pub fn snn_dsp_log_compress(x_q16: i64) -> i64 effects { pure }",
      "pub fn snn_dsp_f32_to_q16(pcm_f32: i64, out_q16: i64, n_samples: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_fe_free(fe: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_fe_reset(fe: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_fe_new(sample_rate: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_fe_process(fe: i64, pcm_q16: i64, n_samples: i64, out_feat16: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_detector_free(det: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_detector_new(sample_rate: i64, n_classes: i64, seed: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_detector_reset(det: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_detector_train_block(det: i64, pcm_q16: i64, n_samples: i64, target_class: i64, lr_q16: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_detector_step(det: i64, pcm_q16: i64, n_samples: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_process_gate_inplace(det: i64, pcm_q16: i64, n_samples: i64, noise_class: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_get_band_q16(det: i64, band: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_get_onset_q16(det: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_get_env_q16(det: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_get_gate_gain_q16(det: i64) -> i64 effects { mem }",
      "pub fn snn_dsp_get_sparsity_q16(det: i64) -> i64 effects { mem }"
    ]
  },
  "std.snn_jev": {
    "headerNotes": [
      "- 외부 의존성 0% · 순수 정수 Q16.16 비트 결정론 (x86-64 / ARM64 / WASM / VM 100% 동일)",
      "- SNJV v1 & v2 듀얼 로더 + FNV-64 무결성 검증 + 32 KB 점진적 로드 (구 16 MB 피크 500배 축소!)",
      "- 모델 핸들 내부 스크래치 버퍼 재사용 -> 추론 호출당 동적 힙 할당 0 B!",
      "- 완전 패리티 6대 엔진:"
    ],
    "effects": [
      "pure",
      "mem",
      "fs_read",
      "fs_write"
    ],
    "functions": [
      {
        "name": "jev_kind_noul",
        "signature": "pub fn jev_kind_noul() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "jev_kind_choice",
        "signature": "pub fn jev_kind_choice() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "jev_kind_score",
        "signature": "pub fn jev_kind_score() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "jev_status_local",
        "signature": "pub fn jev_status_local() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "jev_status_escalate",
        "signature": "pub fn jev_status_escalate() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "jev_clamp",
        "signature": "pub fn jev_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_q16_mul",
        "signature": "pub fn jev_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_sigmoid_q16",
        "signature": "pub fn jev_sigmoid_q16(x_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_exp_neg_q16",
        "signature": "pub fn jev_exp_neg_q16(x_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_isqrt_u64",
        "signature": "pub fn jev_isqrt_u64(n: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_softmax_q16",
        "signature": "pub fn jev_softmax_q16(pots_q16: i64, n: i64, temp_q16: i64, out_probs: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_ordinal_probs_q16",
        "signature": "pub fn jev_ordinal_probs_q16(scalar_q16: i64, slope_q16: i64, cuts_q16: i64, n_cuts: i64, out_probs: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_fnv64",
        "signature": "pub fn jev_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_fnv1a20",
        "signature": "pub fn jev_fnv1a20(buf: i64, start: i64, len: i64, dim: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_ct_eq_32",
        "signature": "pub fn jev_ct_eq_32(a32: i64, b32: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "상수시간 32바이트 비교 (공개키 피닝 검증용, 타이밍 부채널 방지)"
      },
      {
        "name": "jev_ed25519_verify",
        "signature": "pub fn jev_ed25519_verify(sig64: i64, msg: i64, mlen: i64, pk32: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "순수.sn 0-리터럴 RFC 8032 Ed25519 서명 검증 (유효=1, 위조/비정규/소위수=0)"
      },
      {
        "name": "jev_state_new",
        "signature": "pub fn jev_state_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "jev_state_free",
        "signature": "pub fn jev_state_free(st: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "jev_state_set_i64",
        "signature": "pub fn jev_state_set_i64(st: i64, key_cstr: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "jev_state_set_q16",
        "signature": "pub fn jev_state_set_q16(st: i64, key_cstr: i64, val_q16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "jev_state_set_bool",
        "signature": "pub fn jev_state_set_bool(st: i64, key_cstr: i64, val_bool: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "jev_state_set_str",
        "signature": "pub fn jev_state_set_str(st: i64, key_cstr: i64, val_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "jev_free",
        "signature": "pub fn jev_free(model: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "jev_estimate_ram_bytes",
        "signature": "pub fn jev_estimate_ram_bytes(model: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_load_bytes_pinned",
        "signature": "pub fn jev_load_bytes_pinned(buf: i64, len: i64, require_signed: i64, pk32: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "공개키 피닝 + RFC 8032 Ed25519 Fail-Closed 검증 로더 · - require_signed != 0 또는 pk32 != 0 이면 서명 없는 바이너리 즉시 거부 · - HAS_ED25519_SIG(bit 7=128) 플래그 설정 시 항상 실제 암호학적 Ed25519 검증 실행"
      },
      {
        "name": "jev_load_bytes",
        "signature": "pub fn jev_load_bytes(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "파일/버퍼에서 무결성 검증 후 모델/데이터 로드 (실패 시 0)"
      },
      {
        "name": "jev_load_file_pinned",
        "signature": "pub fn jev_load_file_pinned(path: i64, require_signed: i64, pk32: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "파일/버퍼에서 무결성 검증 후 모델/데이터 로드 (실패 시 0)"
      },
      {
        "name": "jev_load_file",
        "signature": "pub fn jev_load_file(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "파일/버퍼에서 무결성 검증 후 모델/데이터 로드 (실패 시 0)"
      },
      {
        "name": "jev_alloc",
        "signature": "pub fn jev_alloc(sz: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정 크기 슬롯/메모리 할당 후 포인터/핸들 반환 (실패 시 0)"
      },
      {
        "name": "jev_free_buf",
        "signature": "pub fn jev_free_buf(ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_model_version",
        "signature": "pub fn jev_model_version(model: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_model_flags",
        "signature": "pub fn jev_model_flags(model: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_unit_count",
        "signature": "pub fn jev_unit_count(model: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "jev_unit_kind",
        "signature": "pub fn jev_unit_kind(model: i64, unit_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_find_unit",
        "signature": "pub fn jev_find_unit(model: i64, id_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_eval_neuron_spikes",
        "signature": "pub fn jev_eval_neuron_spikes(model: i64, unit_idx: i64, neuron_idx: i64, spike_idxs: i64, spike_w_q16: i64, n_spikes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_branches_q16",
        "signature": "pub fn jev_eval_branches_q16(model: i64, nptr: i64, spike_idxs: i64, spike_w_q16: i64, n_spikes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_dendritic_q16",
        "signature": "pub fn jev_eval_dendritic_q16(model: i64, nptr: i64, input_proto_q: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_guard_bc",
        "signature": "pub fn jev_eval_guard_bc(raw: i64, bc_off: i64, bc_len: i64, state: i64, stk: i64, arr_buf: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_encode_text_spikes",
        "signature": "pub fn jev_encode_text_spikes(text_cstr: i64, dim: i64, out_idxs: i64, out_w_q16: i64, max_spikes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "하위 호환 공개 인코더 (독립 호출용)"
      },
      {
        "name": "jev_eval_noul_ex",
        "signature": "pub fn jev_eval_noul_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_verdict: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_noul_text",
        "signature": "pub fn jev_eval_noul_text(model: i64, unit_idx: i64, text_cstr: i64, out_verdict: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_choice_ex",
        "signature": "pub fn jev_eval_choice_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_choice_text",
        "signature": "pub fn jev_eval_choice_text(model: i64, unit_idx: i64, text_cstr: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_score_ex",
        "signature": "pub fn jev_eval_score_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_eval_score_text",
        "signature": "pub fn jev_eval_score_text(model: i64, unit_idx: i64, text_cstr: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 Q16.16/스파이크 추론 또는 1스텝 상태 갱신 수행"
      },
      {
        "name": "jev_apply_feedback",
        "signature": "pub fn jev_apply_feedback(model: i64, unit_idx: i64, neuron_idx: i64, text_cstr: i64, direction: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "jev_save_raw_snjv",
        "signature": "pub fn jev_save_raw_snjv(model: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "상태/모델을 바이너리 포맷으로 직렬화 저장"
      }
    ],
    "signatures": [
      "pub fn jev_kind_noul() -> i64 effects { pure }",
      "pub fn jev_kind_choice() -> i64 effects { pure }",
      "pub fn jev_kind_score() -> i64 effects { pure }",
      "pub fn jev_status_local() -> i64 effects { pure }",
      "pub fn jev_status_escalate() -> i64 effects { pure }",
      "pub fn jev_clamp(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
      "pub fn jev_q16_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn jev_sigmoid_q16(x_q16: i64) -> i64 effects { pure }",
      "pub fn jev_exp_neg_q16(x_q16: i64) -> i64 effects { pure }",
      "pub fn jev_isqrt_u64(n: i64) -> i64 effects { pure }",
      "pub fn jev_softmax_q16(pots_q16: i64, n: i64, temp_q16: i64, out_probs: i64) -> i64 effects { mem }",
      "pub fn jev_ordinal_probs_q16(scalar_q16: i64, slope_q16: i64, cuts_q16: i64, n_cuts: i64, out_probs: i64) -> i64 effects { mem }",
      "pub fn jev_fnv64(buf: i64, start: i64, len: i64) -> i64 effects { mem }",
      "pub fn jev_fnv1a20(buf: i64, start: i64, len: i64, dim: i64) -> i64 effects { mem }",
      "pub fn jev_ct_eq_32(a32: i64, b32: i64) -> i64 effects { mem }",
      "pub fn jev_ed25519_verify(sig64: i64, msg: i64, mlen: i64, pk32: i64) -> i64 effects { mem }",
      "pub fn jev_state_new() -> i64 effects { mem }",
      "pub fn jev_state_free(st: i64) -> i64 effects { mem }",
      "pub fn jev_state_set_i64(st: i64, key_cstr: i64, val: i64) -> i64 effects { mem }",
      "pub fn jev_state_set_q16(st: i64, key_cstr: i64, val_q16: i64) -> i64 effects { mem }",
      "pub fn jev_state_set_bool(st: i64, key_cstr: i64, val_bool: i64) -> i64 effects { mem }",
      "pub fn jev_state_set_str(st: i64, key_cstr: i64, val_cstr: i64) -> i64 effects { mem }",
      "pub fn jev_free(model: i64) -> i64 effects { mem }",
      "pub fn jev_estimate_ram_bytes(model: i64) -> i64 effects { mem }",
      "pub fn jev_load_bytes_pinned(buf: i64, len: i64, require_signed: i64, pk32: i64) -> i64 effects { mem }",
      "pub fn jev_load_bytes(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn jev_load_file_pinned(path: i64, require_signed: i64, pk32: i64) -> i64 effects { fs_read, mem }",
      "pub fn jev_load_file(path: i64) -> i64 effects { fs_read, mem }",
      "pub fn jev_alloc(sz: i64) -> i64 effects { mem }",
      "pub fn jev_free_buf(ptr: i64) -> i64 effects { mem }",
      "pub fn jev_model_version(model: i64) -> i64 effects { mem }",
      "pub fn jev_model_flags(model: i64) -> i64 effects { mem }",
      "pub fn jev_unit_count(model: i64) -> i64 effects { mem }",
      "pub fn jev_unit_kind(model: i64, unit_idx: i64) -> i64 effects { mem }",
      "pub fn jev_find_unit(model: i64, id_cstr: i64) -> i64 effects { mem }",
      "pub fn jev_eval_neuron_spikes(model: i64, unit_idx: i64, neuron_idx: i64, spike_idxs: i64, spike_w_q16: i64, n_spikes: i64) -> i64 effects { mem }",
      "pub fn jev_eval_branches_q16(model: i64, nptr: i64, spike_idxs: i64, spike_w_q16: i64, n_spikes: i64) -> i64 effects { mem }",
      "pub fn jev_eval_dendritic_q16(model: i64, nptr: i64, input_proto_q: i64) -> i64 effects { mem }",
      "pub fn jev_eval_guard_bc(raw: i64, bc_off: i64, bc_len: i64, state: i64, stk: i64, arr_buf: i64) -> i64 effects { mem }",
      "pub fn jev_encode_text_spikes(text_cstr: i64, dim: i64, out_idxs: i64, out_w_q16: i64, max_spikes: i64) -> i64 effects { mem }",
      "pub fn jev_eval_noul_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_verdict: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_eval_noul_text(model: i64, unit_idx: i64, text_cstr: i64, out_verdict: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_eval_choice_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_eval_choice_text(model: i64, unit_idx: i64, text_cstr: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_eval_score_ex(model: i64, unit_idx: i64, text_cstr: i64, state: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_eval_score_text(model: i64, unit_idx: i64, text_cstr: i64, out_probs_q16: i64, out_status: i64) -> i64 effects { mem }",
      "pub fn jev_apply_feedback(model: i64, unit_idx: i64, neuron_idx: i64, text_cstr: i64, direction: i64) -> i64 effects { mem }",
      "pub fn jev_save_raw_snjv(model: i64, path: i64) -> i64 effects { fs_write, mem }"
    ]
  },
  "std.snn_md": {
    "headerNotes": [
      "- 외부 런타임(Bun/Node/Python) 0% · 순수 정수 Q16.16 결정론",
      "- Fail-Closed 보안 게이트 (Zero-Width / BiDi / Prompt Injection / 시크릿 평문 즉시 차단)",
      "- 0-Dep YAML Frontmatter + Markdown 본문 파서 -> 희소 R-STDP 학습 -> SNJV v2 바이너리 출력",
      "- 0-eval 16-opcode 심볼릭 가드 바이트코드 컴파일러 + 비선형 수상돌기 분지(all/any/not_any) 인코더 내장"
    ],
    "effects": [
      "pure",
      "mem",
      "fs_read",
      "fs_write"
    ],
    "functions": [
      {
        "name": "md_sec_ok",
        "signature": "pub fn md_sec_ok() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "md_sec_err_unicode",
        "signature": "pub fn md_sec_err_unicode() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 -10 반환"
      },
      {
        "name": "md_sec_err_injection",
        "signature": "pub fn md_sec_err_injection() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 -11 반환"
      },
      {
        "name": "md_sec_err_secret",
        "signature": "pub fn md_sec_err_secret() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 -12 반환"
      },
      {
        "name": "snn_md_security_gate",
        "signature": "pub fn snn_md_security_gate(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_md_compile_guard_expr",
        "signature": "pub fn snn_md_compile_guard_expr(buf: i64, start: i64, len: i64, out: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "입력을 바이트코드/바이너리 포맷으로 컴파일하고 출력 바이트 수 반환"
      },
      {
        "name": "snn_md_compile_bytes",
        "signature": "pub fn snn_md_compile_bytes(md_buf: i64, md_len: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "입력을 바이트코드/바이너리 포맷으로 컴파일하고 출력 바이트 수 반환"
      },
      {
        "name": "snn_md_compile_vault_bufs",
        "signature": "pub fn snn_md_compile_vault_bufs(buf_ptrs: i64, buf_lens: i64, file_cnt: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "멀티.md 볼트 메모리 버퍼 일괄 컴파일 -> 단일 다중 유닛 SNJV v2 바이너리 · Fail-Closed: 어느 1개 문서라도 보안 게이트를 위반하면 전체 컴파일 즉시 거부"
      },
      {
        "name": "snn_md_compile_file",
        "signature": "pub fn snn_md_compile_file(in_md_path: i64, out_snjv_path: i64) -> i64 effects { fs_read, fs_write, mem }",
        "effects": [
          "fs_read",
          "fs_write",
          "mem"
        ],
        "doc": "입력을 바이트코드/바이너리 포맷으로 컴파일하고 출력 바이트 수 반환"
      },
      {
        "name": "snn_md_compile_vault_files",
        "signature": "pub fn snn_md_compile_vault_files(path_ptrs: i64, file_cnt: i64, out_snjv_path: i64) -> i64 effects { fs_read, fs_write, mem }",
        "effects": [
          "fs_read",
          "fs_write",
          "mem"
        ],
        "doc": "입력을 바이트코드/바이너리 포맷으로 컴파일하고 출력 바이트 수 반환"
      },
      {
        "name": "snn_md_export_deep_card",
        "signature": "pub fn snn_md_export_deep_card(bin_path: i64, md_path: i64, acc_pct: i64) -> i64 effects { fs_read, fs_write, mem }",
        "effects": [
          "fs_read",
          "fs_write",
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      },
      {
        "name": "snn_md_verify_deep_card",
        "signature": "pub fn snn_md_verify_deep_card(md_path: i64, bin_path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "결정론 Q16.16 SNN / MDW / SNJV 모델 학습·추론·상태 제어"
      }
    ],
    "signatures": [
      "pub fn md_sec_ok() -> i64 effects { pure }",
      "pub fn md_sec_err_unicode() -> i64 effects { pure }",
      "pub fn md_sec_err_injection() -> i64 effects { pure }",
      "pub fn md_sec_err_secret() -> i64 effects { pure }",
      "pub fn snn_md_security_gate(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn snn_md_compile_guard_expr(buf: i64, start: i64, len: i64, out: i64, cap: i64) -> i64 effects { mem }",
      "pub fn snn_md_compile_bytes(md_buf: i64, md_len: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem }",
      "pub fn snn_md_compile_vault_bufs(buf_ptrs: i64, buf_lens: i64, file_cnt: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem }",
      "pub fn snn_md_compile_file(in_md_path: i64, out_snjv_path: i64) -> i64 effects { fs_read, fs_write, mem }",
      "pub fn snn_md_compile_vault_files(path_ptrs: i64, file_cnt: i64, out_snjv_path: i64) -> i64 effects { fs_read, fs_write, mem }",
      "pub fn snn_md_export_deep_card(bin_path: i64, md_path: i64, acc_pct: i64) -> i64 effects { fs_read, fs_write, mem }",
      "pub fn snn_md_verify_deep_card(md_path: i64, bin_path: i64) -> i64 effects { fs_read, mem }"
    ]
  },
  "std.str": {
    "headerNotes": [
      "동적 바이트 문자열 Str",
      "헤더 레이아웃: [0]=buf, [1]=len, [2]=cap (24B), NUL 종단 유지 및 자동 확장/mem_free"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "str_new",
        "signature": "pub fn str_new(init_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "str_len",
        "signature": "pub fn str_len(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "str_push_byte",
        "signature": "pub fn str_push_byte(s: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_get_byte",
        "signature": "pub fn str_get_byte(s: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "str_eq",
        "signature": "pub fn str_eq(a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 대상의 동등성 비교 (같으면 1, 다르면 0)"
      },
      {
        "name": "str_concat",
        "signature": "pub fn str_concat(a: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_slice",
        "signature": "pub fn str_slice(s: i64, start: i64, slen: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_find_byte",
        "signature": "pub fn str_find_byte(s: i64, b: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_free",
        "signature": "pub fn str_free(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "str_as_cstr",
        "signature": "pub fn str_as_cstr(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_push_cstr",
        "signature": "pub fn str_push_cstr(s: i64, cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_from_cstr",
        "signature": "pub fn str_from_cstr(cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_starts_with",
        "signature": "pub fn str_starts_with(s: i64, prefix_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_trim",
        "signature": "pub fn str_trim(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동적 문자열/해시맵/슬라이스/튜플 유틸리티 연산"
      },
      {
        "name": "str_parse_i64",
        "signature": "pub fn str_parse_i64(s: i64, def: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "입력 버퍼를 파싱해 내부 구조에 반영하고 상태/개수 반환"
      }
    ],
    "signatures": [
      "pub fn str_new(init_cap: i64) -> i64 effects { mem }",
      "pub fn str_len(s: i64) -> i64 effects { mem }",
      "pub fn str_push_byte(s: i64, b: i64) -> i64 effects { mem }",
      "pub fn str_get_byte(s: i64, idx: i64) -> i64 effects { mem }",
      "pub fn str_eq(a: i64, b: i64) -> i64 effects { mem }",
      "pub fn str_concat(a: i64, b: i64) -> i64 effects { mem }",
      "pub fn str_slice(s: i64, start: i64, slen: i64) -> i64 effects { mem }",
      "pub fn str_find_byte(s: i64, b: i64) -> i64 effects { mem }",
      "pub fn str_free(s: i64) -> i64 effects { mem }",
      "pub fn str_as_cstr(s: i64) -> i64 effects { mem }",
      "pub fn str_push_cstr(s: i64, cstr: i64) -> i64 effects { mem }",
      "pub fn str_from_cstr(cstr: i64) -> i64 effects { mem }",
      "pub fn str_starts_with(s: i64, prefix_cstr: i64) -> i64 effects { mem }",
      "pub fn str_trim(s: i64) -> i64 effects { mem }",
      "pub fn str_parse_i64(s: i64, def: i64) -> i64 effects { mem }"
    ]
  },
  "std.sync": {
    "headerNotes": [
      "- 0-Dep 하드웨어 atomic_cas/atomic_load/atomic_store/atomic_add/atomic_fence 기반",
      "- Mutex<i64>, RwLock<i64>, Lock-Free Bounded Channel<i64>"
    ],
    "effects": [
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "mutex_new",
        "signature": "pub fn mutex_new(init_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "mutex_lock",
        "signature": "pub fn mutex_lock(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "mutex_unlock",
        "signature": "pub fn mutex_unlock(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "mutex_get",
        "signature": "pub fn mutex_get(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "mutex_set",
        "signature": "pub fn mutex_set(m: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "mutex_free",
        "signature": "pub fn mutex_free(m: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "rwlock_new",
        "signature": "pub fn rwlock_new(init_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "rwlock_read_lock",
        "signature": "pub fn rwlock_read_lock(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "rwlock_read_unlock",
        "signature": "pub fn rwlock_read_unlock(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "rwlock_write_lock",
        "signature": "pub fn rwlock_write_lock(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "rwlock_write_unlock",
        "signature": "pub fn rwlock_write_unlock(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "rwlock_get",
        "signature": "pub fn rwlock_get(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "rwlock_set",
        "signature": "pub fn rwlock_set(rw: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "rwlock_free",
        "signature": "pub fn rwlock_free(rw: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "chan_new",
        "signature": "pub fn chan_new(min_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "chan_send",
        "signature": "pub fn chan_send(ch: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "chan_try_recv",
        "signature": "pub fn chan_try_recv(ch: i64, out_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "경계 안전 조회/추출: 성공 시 out 포인터에 기록 후 1 반환, 실패/비어 있으면 0"
      },
      {
        "name": "chan_len",
        "signature": "pub fn chan_len(ch: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "chan_free",
        "signature": "pub fn chan_free(ch: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "sync_thread_id",
        "signature": "pub fn sync_thread_id() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "sync_sleep_ms",
        "signature": "pub fn sync_sleep_ms(ms: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      }
    ],
    "signatures": [
      "pub fn mutex_new(init_val: i64) -> i64 effects { mem }",
      "pub fn mutex_lock(m: i64) -> i64 effects { mem }",
      "pub fn mutex_unlock(m: i64) -> i64 effects { mem }",
      "pub fn mutex_get(m: i64) -> i64 effects { mem }",
      "pub fn mutex_set(m: i64, val: i64) -> i64 effects { mem }",
      "pub fn mutex_free(m: i64) -> i64 effects { mem }",
      "pub fn rwlock_new(init_val: i64) -> i64 effects { mem }",
      "pub fn rwlock_read_lock(rw: i64) -> i64 effects { mem }",
      "pub fn rwlock_read_unlock(rw: i64) -> i64 effects { mem }",
      "pub fn rwlock_write_lock(rw: i64) -> i64 effects { mem }",
      "pub fn rwlock_write_unlock(rw: i64) -> i64 effects { mem }",
      "pub fn rwlock_get(rw: i64) -> i64 effects { mem }",
      "pub fn rwlock_set(rw: i64, val: i64) -> i64 effects { mem }",
      "pub fn rwlock_free(rw: i64) -> i64 effects { mem }",
      "pub fn chan_new(min_cap: i64) -> i64 effects { mem }",
      "pub fn chan_send(ch: i64, val: i64) -> i64 effects { mem }",
      "pub fn chan_try_recv(ch: i64, out_ptr: i64) -> i64 effects { mem }",
      "pub fn chan_len(ch: i64) -> i64 effects { mem }",
      "pub fn chan_free(ch: i64) -> i64 effects { mem }",
      "pub fn sync_thread_id() -> i64 effects { ffi, mem }",
      "pub fn sync_sleep_ms(ms: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.thread": {
    "headerNotes": [
      "크로스플랫폼 네이티브 OS 멀티스레드 & 뮤텍스",
      ": #[cfg] 단일 모듈 통합 (Win32 KERNEL32.dll / Linux dynamic libc.so.6 pthread / static·WASM 안전 폴백)"
    ],
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "win_create_thread",
        "signature": "pub fn win_create_thread(attr: i64, stack_sz: i64, start_fn: i64, param: i64, flags: i32, tid_out: i64) -> i64 as \"CreateThread\"; pub fn win_wait_single(handle: i64, ms: i32) -> i32 as \"WaitForSingleObject\"; pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "win_wait_single",
        "signature": "pub fn win_wait_single(handle: i64, ms: i32) -> i32 as \"WaitForSingleObject\"; pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "win_close_handle",
        "signature": "pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "win_cs_init",
        "signature": "pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "win_cs_enter",
        "signature": "pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "win_cs_leave",
        "signature": "pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "win_cs_delete",
        "signature": "pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
        "effects": [
          "pure"
        ],
        "doc": ""
      },
      {
        "name": "thread_spawn",
        "signature": "pub fn thread_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "thread_join",
        "signature": "pub fn thread_join(handle: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "os_mutex_new",
        "signature": "pub fn os_mutex_new() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "os_mutex_lock",
        "signature": "pub fn os_mutex_lock(m: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "os_mutex_unlock",
        "signature": "pub fn os_mutex_unlock(m: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "os_mutex_free",
        "signature": "pub fn os_mutex_free(m: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn win_create_thread(attr: i64, stack_sz: i64, start_fn: i64, param: i64, flags: i32, tid_out: i64) -> i64 as \"CreateThread\"; pub fn win_wait_single(handle: i64, ms: i32) -> i32 as \"WaitForSingleObject\"; pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_wait_single(handle: i64, ms: i32) -> i32 as \"WaitForSingleObject\"; pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_close_handle(handle: i64) -> i32 as \"CloseHandle\"; pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_cs_init(cs_ptr: i64) -> i64 as \"InitializeCriticalSection\"; pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_cs_enter(cs_ptr: i64) -> i64 as \"EnterCriticalSection\"; pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_cs_leave(cs_ptr: i64) -> i64 as \"LeaveCriticalSection\"; pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn win_cs_delete(cs_ptr: i64) -> i64 as \"DeleteCriticalSection\"; } #[cfg(all(target_os = \"linux\", target_env = \"gnu\"))] extern \"C\" from \"libc.so.6\"",
      "pub fn thread_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn thread_join(handle: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_new() -> i64 effects { ffi, mem }",
      "pub fn os_mutex_lock(m: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_unlock(m: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_free(m: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.thread_posix": {
    "headerNotes": [
      "Linux POSIX 멀티스레드 & 뮤텍스",
      "`--target elf64-dyn` 환경에서 `libc.so.6` pthread API에 직결"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "posix_pthread_create",
        "signature": "pub fn posix_pthread_create(tid_out: i64, attr: i64, start_fn: i64, arg: i64) -> i32 as \"pthread_create\"; pub fn posix_pthread_join(tid: i64, retval_out: i64) -> i32 as \"pthread_join\"; pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "posix_pthread_join",
        "signature": "pub fn posix_pthread_join(tid: i64, retval_out: i64) -> i32 as \"pthread_join\"; pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": ""
      },
      {
        "name": "posix_mutex_init",
        "signature": "pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "posix_mutex_lock",
        "signature": "pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "posix_mutex_unlock",
        "signature": "pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "posix_mutex_destroy",
        "signature": "pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "thread_posix_spawn",
        "signature": "pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "thread_posix_join",
        "signature": "pub fn thread_posix_join(tid: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "원자적 동기화·락프리 큐·OS 멀티스레드 제어 연산"
      },
      {
        "name": "mutex_posix_new",
        "signature": "pub fn mutex_posix_new() -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "mutex_posix_lock",
        "signature": "pub fn mutex_posix_lock(m: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "동기화 잠금 획득"
      },
      {
        "name": "mutex_posix_unlock",
        "signature": "pub fn mutex_posix_unlock(m: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "획득한 동기화 잠금 해제"
      },
      {
        "name": "mutex_posix_free",
        "signature": "pub fn mutex_posix_free(m: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn posix_pthread_create(tid_out: i64, attr: i64, start_fn: i64, arg: i64) -> i32 as \"pthread_create\"; pub fn posix_pthread_join(tid: i64, retval_out: i64) -> i32 as \"pthread_join\"; pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn posix_pthread_join(tid: i64, retval_out: i64) -> i32 as \"pthread_join\"; pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 as \"pthread_mutex_init\"; pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn posix_mutex_lock(mtx: i64) -> i32 as \"pthread_mutex_lock\"; pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn posix_mutex_unlock(mtx: i64) -> i32 as \"pthread_mutex_unlock\"; pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn posix_mutex_destroy(mtx: i64) -> i32 as \"pthread_mutex_destroy\"; } pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn thread_posix_join(tid: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_new() -> i64 effects { ffi, mem }",
      "pub fn mutex_posix_lock(m: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_unlock(m: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_free(m: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_css": {
    "headerNotes": [
      "- WebView/Node/PostCSS 없이 HTML class=\"...\" 및.css 파일을 직접 네이티브 스타일(UiStyle)로 컴파일",
      "- 지원: :root { --var:... }, tag /.class / #id 셀렉터, :hover / :active / :focus 의사 클래스,",
      "var(--token) 동적 해석, Tailwind 핵심 유틸리티 60+ 패턴 (flex, grid-cols-*, gap-*, p-*,",
      "rounded-*, border-*, bg-*, text-*, tabular-nums, hover:*, active:*, focus:*)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "ui_style_reset",
        "signature": "pub fn ui_style_reset(st: i64, theme: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "ui_css_parse_color",
        "signature": "pub fn ui_css_parse_color(theme: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CSS 색상 값 해석: #hex / var(--tok) / transparent / rgb(...) / 시맨틱 토큰명 / white/10 알파 단축"
      },
      {
        "name": "ui_css_apply_decl",
        "signature": "pub fn ui_css_apply_decl(st: i64, theme: i64, prop_buf: i64, pp: i64, pl: i64, val_buf: i64, vp: i64, vl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_css_apply_tw_token",
        "signature": "pub fn ui_css_apply_tw_token(st: i64, theme: i64, buf: i64, pos: i64, len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_css_apply_class_list",
        "signature": "pub fn ui_css_apply_class_list(st: i64, theme: i64, buf: i64, pos: i64, len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "공백 구분된 class=\"...\" 전체 적용"
      },
      {
        "name": "ui_css_apply_inline_style",
        "signature": "pub fn ui_css_apply_inline_style(st: i64, theme: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "인라인 style=\"prop: val;...\" 적용"
      },
      {
        "name": "ui_stylesheet_new",
        "signature": "pub fn ui_stylesheet_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_stylesheet_free",
        "signature": "pub fn ui_stylesheet_free(ss: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_stylesheet_parse",
        "signature": "pub fn ui_stylesheet_parse(ss: i64, theme: i64, css_buf: i64, css_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "입력 버퍼를 파싱해 내부 구조에 반영하고 상태/개수 반환"
      },
      {
        "name": "ui_stylesheet_apply",
        "signature": "pub fn ui_stylesheet_apply(ss: i64, st: i64, theme: i64, tag_h: i64, id_h: i64, cls_buf: i64, cls_pos: i64, cls_len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Cascade 적용: tag(1) ->.class(10) -> #id(100) 순으로 스타일시트 규칙 적용"
      }
    ],
    "signatures": [
      "pub fn ui_style_reset(st: i64, theme: i64) -> i64 effects { mem }",
      "pub fn ui_css_parse_color(theme: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
      "pub fn ui_css_apply_decl(st: i64, theme: i64, prop_buf: i64, pp: i64, pl: i64, val_buf: i64, vp: i64, vl: i64) -> i64 effects { mem }",
      "pub fn ui_css_apply_tw_token(st: i64, theme: i64, buf: i64, pos: i64, len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }",
      "pub fn ui_css_apply_class_list(st: i64, theme: i64, buf: i64, pos: i64, len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }",
      "pub fn ui_css_apply_inline_style(st: i64, theme: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
      "pub fn ui_stylesheet_new() -> i64 effects { mem }",
      "pub fn ui_stylesheet_free(ss: i64) -> i64 effects { mem }",
      "pub fn ui_stylesheet_parse(ss: i64, theme: i64, css_buf: i64, css_len: i64) -> i64 effects { mem }",
      "pub fn ui_stylesheet_apply(ss: i64, st: i64, theme: i64, tag_h: i64, id_h: i64, cls_buf: i64, cls_pos: i64, cls_len: i64, is_hover: i64, is_active: i64, is_focus: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_dom": {
    "headerNotes": [
      "- 도메인 중립 100%: DSP·차트·3D 등 도메인 코드 0줄! 대신 범용 ui_dom_register_tag() + ui_dom_set_resource() 제공 (OCP/SRP)",
      "- 하이브리드 마운트: 개발 중 로컬 HTML/CSS 파일 변경 시 5ms 실시간 핫리로드(상태 유지), 배포 시 내장 문자열 폴백",
      "- 내장 인터랙션: <button>, <input type=\"text|range|checkbox\">, <svg>, {{state}} 보간, on:click/bind:value,",
      "한글 IME 텍스트 입력, Tab/Shift+Tab 키보드 포커스 링 (접근성 준수)"
    ],
    "effects": [
      "mem",
      "ffi",
      "fs_read"
    ],
    "functions": [
      {
        "name": "ui_fmt_milli",
        "signature": "pub fn ui_fmt_milli(val_milli: i64, dec_digits: i64, buf: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "고정소수점 milli 값(예: -6500 -> \"-6.5\") 포맷"
      },
      {
        "name": "ui_dom_new",
        "signature": "pub fn ui_dom_new(theme: i64, font_atlas: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_dom_free",
        "signature": "pub fn ui_dom_free(dom: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_dom_theme",
        "signature": "pub fn ui_dom_theme(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_font",
        "signature": "pub fn ui_dom_font(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_doc",
        "signature": "pub fn ui_dom_doc(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_mark_dirty",
        "signature": "pub fn ui_dom_mark_dirty(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_get_rect_by_id",
        "signature": "pub fn ui_dom_get_rect_by_id(dom: i64, id_cstr: i64, out_rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "ID 속성으로 노드의 계산된 레이아웃 Rect([x, y, w, h]) 조회 (getBoundingClientRect 동일)"
      },
      {
        "name": "ui_dom_is_hover",
        "signature": "pub fn ui_dom_is_hover(dom: i64, node_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ui_dom_is_active",
        "signature": "pub fn ui_dom_is_active(dom: i64, node_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ui_dom_is_focus",
        "signature": "pub fn ui_dom_is_focus(dom: i64, node_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ui_dom_get_node_state",
        "signature": "pub fn ui_dom_get_node_state(dom: i64, node_idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_set_node_state",
        "signature": "pub fn ui_dom_set_node_state(dom: i64, node_idx: i64, ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_dom_register_tag",
        "signature": "pub fn ui_dom_register_tag(dom: i64, tag_name_cstr: i64, measure_fn: i64, paint_fn: i64, event_fn: i64, drop_fn: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "paint_fn(dom, node_idx, scene, rect_ptr) · event_fn(dom, node_idx, ev_ptr, rect_ptr) -> i64 (1=처리됨/리페인트) · drop_fn(dom, node_idx, state_ptr)"
      },
      {
        "name": "ui_dom_set_resource",
        "signature": "pub fn ui_dom_set_resource(dom: i64, key_cstr: i64, ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "도메인 중립 호스트 리소스 바인딩 (예: 오디오 링버퍼 포인터, DB 핸들 등을 이름 키로 공유)"
      },
      {
        "name": "ui_dom_get_resource_slice",
        "signature": "pub fn ui_dom_get_resource_slice(dom: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_get_resource",
        "signature": "pub fn ui_dom_get_resource(dom: i64, key_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_set_state_milli_slice",
        "signature": "pub fn ui_dom_set_state_milli_slice(dom: i64, buf: i64, pos: i64, len: i64, val_milli: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_dom_set_state_milli",
        "signature": "pub fn ui_dom_set_state_milli(dom: i64, key_cstr: i64, val_milli: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_dom_get_state_milli_slice",
        "signature": "pub fn ui_dom_get_state_milli_slice(dom: i64, buf: i64, pos: i64, len: i64, fallback: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_get_state_milli",
        "signature": "pub fn ui_dom_get_state_milli(dom: i64, key_cstr: i64, fallback: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_set_state_str_slice",
        "signature": "pub fn ui_dom_set_state_str_slice(dom: i64, kbuf: i64, kp: i64, kl: i64, vbuf: i64, vl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_dom_set_state_str",
        "signature": "pub fn ui_dom_set_state_str(dom: i64, key_cstr: i64, val_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_dom_get_state_str_ptr",
        "signature": "pub fn ui_dom_get_state_str_ptr(dom: i64, key_cstr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_dom_on_action",
        "signature": "pub fn ui_dom_on_action(dom: i64, name_cstr: i64, fn_ptr: i64, user_ctx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "액션 핸들러 등록: fn(dom, node_idx, user_ctx) -> i64"
      },
      {
        "name": "ui_dom_trigger_action_slice",
        "signature": "pub fn ui_dom_trigger_action_slice(dom: i64, buf: i64, pos: i64, len: i64, node_idx: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_mount_str",
        "signature": "pub fn ui_dom_mount_str(dom: i64, html_buf: i64, html_len: i64, css_buf: i64, css_len: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_mount_hybrid",
        "signature": "pub fn ui_dom_mount_hybrid(dom: i64, html_path: i64, css_path: i64, embed_html: i64, embed_css: i64) -> i64 effects { fs_read, ffi, mem }",
        "effects": [
          "fs_read",
          "ffi",
          "mem"
        ],
        "doc": "하이브리드 마운트: 파일 경로가 디스크에 존재하면 로드(핫리로드 활성), 없으면 내장 문자열(단일.exe 배포) 사용"
      },
      {
        "name": "ui_dom_poll_hot_reload",
        "signature": "pub fn ui_dom_poll_hot_reload(dom: i64, now_ms: i64) -> i64 effects { fs_read, ffi, mem }",
        "effects": [
          "fs_read",
          "ffi",
          "mem"
        ],
        "doc": "실시간 파일 감시 핫 리로드 (UI 스레드 전용 — 250ms 주기 해시 비교, 변경 시 상태 유지하며 즉시 리마운트)"
      },
      {
        "name": "ui_dom_layout",
        "signature": "pub fn ui_dom_layout(dom: i64, view_w: i64, view_h: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dom_paint",
        "signature": "pub fn ui_dom_paint(dom: i64, scene: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_dom_handle_event",
        "signature": "pub fn ui_dom_handle_event(dom: i64, ev: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "단일 이벤트 처리 -> 상태 변경/리페인트 필요 시 1 반환"
      }
    ],
    "signatures": [
      "pub fn ui_fmt_milli(val_milli: i64, dec_digits: i64, buf: i64, cap: i64) -> i64 effects { mem }",
      "pub fn ui_dom_new(theme: i64, font_atlas: i64) -> i64 effects { mem }",
      "pub fn ui_dom_free(dom: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_dom_theme(dom: i64) -> i64 effects { mem }",
      "pub fn ui_dom_font(dom: i64) -> i64 effects { mem }",
      "pub fn ui_dom_doc(dom: i64) -> i64 effects { mem }",
      "pub fn ui_dom_mark_dirty(dom: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_rect_by_id(dom: i64, id_cstr: i64, out_rect: i64) -> i64 effects { mem }",
      "pub fn ui_dom_is_hover(dom: i64, node_idx: i64) -> i64 effects { mem }",
      "pub fn ui_dom_is_active(dom: i64, node_idx: i64) -> i64 effects { mem }",
      "pub fn ui_dom_is_focus(dom: i64, node_idx: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_node_state(dom: i64, node_idx: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_node_state(dom: i64, node_idx: i64, ptr: i64) -> i64 effects { mem }",
      "pub fn ui_dom_register_tag(dom: i64, tag_name_cstr: i64, measure_fn: i64, paint_fn: i64, event_fn: i64, drop_fn: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_resource(dom: i64, key_cstr: i64, ptr: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_resource_slice(dom: i64, buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_resource(dom: i64, key_cstr: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_state_milli_slice(dom: i64, buf: i64, pos: i64, len: i64, val_milli: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_state_milli(dom: i64, key_cstr: i64, val_milli: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_state_milli_slice(dom: i64, buf: i64, pos: i64, len: i64, fallback: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_state_milli(dom: i64, key_cstr: i64, fallback: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_state_str_slice(dom: i64, kbuf: i64, kp: i64, kl: i64, vbuf: i64, vl: i64) -> i64 effects { mem }",
      "pub fn ui_dom_set_state_str(dom: i64, key_cstr: i64, val_cstr: i64) -> i64 effects { mem }",
      "pub fn ui_dom_get_state_str_ptr(dom: i64, key_cstr: i64) -> i64 effects { mem }",
      "pub fn ui_dom_on_action(dom: i64, name_cstr: i64, fn_ptr: i64, user_ctx: i64) -> i64 effects { mem }",
      "pub fn ui_dom_trigger_action_slice(dom: i64, buf: i64, pos: i64, len: i64, node_idx: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_dom_mount_str(dom: i64, html_buf: i64, html_len: i64, css_buf: i64, css_len: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_dom_mount_hybrid(dom: i64, html_path: i64, css_path: i64, embed_html: i64, embed_css: i64) -> i64 effects { fs_read, ffi, mem }",
      "pub fn ui_dom_poll_hot_reload(dom: i64, now_ms: i64) -> i64 effects { fs_read, ffi, mem }",
      "pub fn ui_dom_layout(dom: i64, view_w: i64, view_h: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_dom_paint(dom: i64, scene: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_dom_handle_event(dom: i64, ev: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_html": {
    "headerNotes": [
      "- WebView 없이 순수.sn 으로 HTML + SVG + 커스텀 태그(<dsp-knob> 등)를 평탄 노드 트리로 파싱",
      "- 속성(id, class, style, on:click, bind:value 등)과 텍스트 보간({{ key }}) 1급 지원",
      "UiHtmlDoc 헤더 (64B = 8 * i64):",
      "[0] = src_buf (복사된 HTML 원본 바이트)"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "ui_html_new",
        "signature": "pub fn ui_html_new(max_nodes: i64, max_attrs: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_html_free",
        "signature": "pub fn ui_html_free(doc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_html_parse",
        "signature": "pub fn ui_html_parse(doc: i64, html_buf: i64, html_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "HTML 문서 파싱 -> 루트 노드 인덱스(0) 반환 (오류 시 -1)"
      },
      {
        "name": "ui_html_src",
        "signature": "pub fn ui_html_src(doc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_html_node_count",
        "signature": "pub fn ui_html_node_count(doc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "ui_html_node_ptr",
        "signature": "pub fn ui_html_node_ptr(doc: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_html_get_attr",
        "signature": "pub fn ui_html_get_attr(doc: i64, node_idx: i64, key_cstr: i64, out_pl: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "속성 조회: 발견 시 out_pl[0]=pos, out_pl[1]=len 기록 후 1 반환, 미발견 시 0"
      },
      {
        "name": "ui_html_get_attr_milli",
        "signature": "pub fn ui_html_get_attr_milli(doc: i64, node_idx: i64, key_cstr: i64, fallback_milli: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "속성 값을 정수(f64*1000 고정소수점)로 파싱 (예: \"-24.5\" -> -24500)"
      }
    ],
    "signatures": [
      "pub fn ui_html_new(max_nodes: i64, max_attrs: i64) -> i64 effects { mem }",
      "pub fn ui_html_free(doc: i64) -> i64 effects { mem }",
      "pub fn ui_html_parse(doc: i64, html_buf: i64, html_len: i64) -> i64 effects { mem }",
      "pub fn ui_html_src(doc: i64) -> i64 effects { mem }",
      "pub fn ui_html_node_count(doc: i64) -> i64 effects { mem }",
      "pub fn ui_html_node_ptr(doc: i64, idx: i64) -> i64 effects { mem }",
      "pub fn ui_html_get_attr(doc: i64, node_idx: i64, key_cstr: i64, out_pl: i64) -> i64 effects { mem }",
      "pub fn ui_html_get_attr_milli(doc: i64, node_idx: i64, key_cstr: i64, fallback_milli: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_input": {
    "headerNotes": [
      "- 플랫폼 중립 이벤트(마우스·휠·키보드·UTF-32 한글 IME 텍스트·리사이즈·종료)",
      "- 이벤트당 6 * i64 (48B), 고정 256슬롯 원형 버퍼 (런타임 할당 0회)",
      "UiEventQueue 헤더 (32B = 4 * i64):",
      "[0] = buf (256 * 48B)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_ev_none",
        "signature": "pub fn ui_ev_none() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "이벤트 종류 상수"
      },
      {
        "name": "ui_ev_mouse_move",
        "signature": "pub fn ui_ev_mouse_move() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_ev_mouse_down",
        "signature": "pub fn ui_ev_mouse_down() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_ev_mouse_up",
        "signature": "pub fn ui_ev_mouse_up() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_ev_mouse_wheel",
        "signature": "pub fn ui_ev_mouse_wheel() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_ev_key_down",
        "signature": "pub fn ui_ev_key_down() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 5 반환"
      },
      {
        "name": "ui_ev_key_up",
        "signature": "pub fn ui_ev_key_up() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 6 반환"
      },
      {
        "name": "ui_ev_text_input",
        "signature": "pub fn ui_ev_text_input() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 7 반환"
      },
      {
        "name": "ui_ev_resize",
        "signature": "pub fn ui_ev_resize() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 8 반환"
      },
      {
        "name": "ui_ev_close",
        "signature": "pub fn ui_ev_close() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 9 반환"
      },
      {
        "name": "ui_btn_left",
        "signature": "pub fn ui_btn_left() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "마우스 버튼"
      },
      {
        "name": "ui_btn_right",
        "signature": "pub fn ui_btn_right() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_btn_middle",
        "signature": "pub fn ui_btn_middle() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_key_backspace",
        "signature": "pub fn ui_key_backspace() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "표준 키코드 (Win32 VK 호환)"
      },
      {
        "name": "ui_key_tab",
        "signature": "pub fn ui_key_tab() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 9 반환"
      },
      {
        "name": "ui_key_enter",
        "signature": "pub fn ui_key_enter() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 13 반환"
      },
      {
        "name": "ui_key_esc",
        "signature": "pub fn ui_key_esc() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 27 반환"
      },
      {
        "name": "ui_key_space",
        "signature": "pub fn ui_key_space() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 32 반환"
      },
      {
        "name": "ui_key_left",
        "signature": "pub fn ui_key_left() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 37 반환"
      },
      {
        "name": "ui_key_up",
        "signature": "pub fn ui_key_up() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 38 반환"
      },
      {
        "name": "ui_key_right",
        "signature": "pub fn ui_key_right() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 39 반환"
      },
      {
        "name": "ui_key_down",
        "signature": "pub fn ui_key_down() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 40 반환"
      },
      {
        "name": "ui_key_delete",
        "signature": "pub fn ui_key_delete() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 46 반환"
      },
      {
        "name": "ui_mod_shift",
        "signature": "pub fn ui_mod_shift() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "모디파이어 비트마스크"
      },
      {
        "name": "ui_mod_ctrl",
        "signature": "pub fn ui_mod_ctrl() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_mod_alt",
        "signature": "pub fn ui_mod_alt() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_evq_new",
        "signature": "pub fn ui_evq_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_evq_free",
        "signature": "pub fn ui_evq_free(q: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_evq_push",
        "signature": "pub fn ui_evq_push(q: i64, kind: i64, a: i64, b: i64, c: i64, d: i64, mods: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소를 추가하고 갱신된 길이 또는 상태 코드 반환 (실패 시 -1)"
      },
      {
        "name": "ui_evq_pop",
        "signature": "pub fn ui_evq_pop(q: i64, out_ev: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "out_ev[0..5] = [kind, a, b, c, d, mods] 채우고 1 반환 (큐가 비어 있으면 0)"
      },
      {
        "name": "ui_evq_len",
        "signature": "pub fn ui_evq_len(q: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      }
    ],
    "signatures": [
      "pub fn ui_ev_none() -> i64 effects { pure }",
      "pub fn ui_ev_mouse_move() -> i64 effects { pure }",
      "pub fn ui_ev_mouse_down() -> i64 effects { pure }",
      "pub fn ui_ev_mouse_up() -> i64 effects { pure }",
      "pub fn ui_ev_mouse_wheel() -> i64 effects { pure }",
      "pub fn ui_ev_key_down() -> i64 effects { pure }",
      "pub fn ui_ev_key_up() -> i64 effects { pure }",
      "pub fn ui_ev_text_input() -> i64 effects { pure }",
      "pub fn ui_ev_resize() -> i64 effects { pure }",
      "pub fn ui_ev_close() -> i64 effects { pure }",
      "pub fn ui_btn_left() -> i64 effects { pure }",
      "pub fn ui_btn_right() -> i64 effects { pure }",
      "pub fn ui_btn_middle() -> i64 effects { pure }",
      "pub fn ui_key_backspace() -> i64 effects { pure }",
      "pub fn ui_key_tab() -> i64 effects { pure }",
      "pub fn ui_key_enter() -> i64 effects { pure }",
      "pub fn ui_key_esc() -> i64 effects { pure }",
      "pub fn ui_key_space() -> i64 effects { pure }",
      "pub fn ui_key_left() -> i64 effects { pure }",
      "pub fn ui_key_up() -> i64 effects { pure }",
      "pub fn ui_key_right() -> i64 effects { pure }",
      "pub fn ui_key_down() -> i64 effects { pure }",
      "pub fn ui_key_delete() -> i64 effects { pure }",
      "pub fn ui_mod_shift() -> i64 effects { pure }",
      "pub fn ui_mod_ctrl() -> i64 effects { pure }",
      "pub fn ui_mod_alt() -> i64 effects { pure }",
      "pub fn ui_evq_new() -> i64 effects { mem }",
      "pub fn ui_evq_free(q: i64) -> i64 effects { mem }",
      "pub fn ui_evq_push(q: i64, kind: i64, a: i64, b: i64, c: i64, d: i64, mods: i64) -> i64 effects { mem }",
      "pub fn ui_evq_pop(q: i64, out_ev: i64) -> i64 effects { mem }",
      "pub fn ui_evq_len(q: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_layout": {
    "headerNotes": [
      "- Zero-GC SoA + std/handle.sn GenHandle (UAF/ABA 100% 차단, No-OOM)",
      "- 지원: Flex (Row/Col/Reverse, Wrap, Grow/Shrink, Justify, AlignItems/Self, Gap, Padding/Margin)",
      "Grid (고정 Px + 비율 Fr 트랙, col_span), Block, Display::None, Position::Absolute",
      "커스텀 측정 콜백 measure_fn (텍스트 줄바꿈 및 커스텀 태그 크기 계산용)"
    ],
    "effects": [
      "pure",
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "ui_display_flex",
        "signature": "pub fn ui_display_flex() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 접근자 (하드코딩 제거)"
      },
      {
        "name": "ui_display_grid",
        "signature": "pub fn ui_display_grid() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_display_block",
        "signature": "pub fn ui_display_block() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_display_none",
        "signature": "pub fn ui_display_none() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_dir_row",
        "signature": "pub fn ui_dir_row() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "ui_dir_col",
        "signature": "pub fn ui_dir_col() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_dir_row_rev",
        "signature": "pub fn ui_dir_row_rev() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_dir_col_rev",
        "signature": "pub fn ui_dir_col_rev() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_justify_start",
        "signature": "pub fn ui_justify_start() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "ui_justify_center",
        "signature": "pub fn ui_justify_center() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_justify_end",
        "signature": "pub fn ui_justify_end() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_justify_between",
        "signature": "pub fn ui_justify_between() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_justify_around",
        "signature": "pub fn ui_justify_around() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_justify_evenly",
        "signature": "pub fn ui_justify_evenly() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 5 반환"
      },
      {
        "name": "ui_align_stretch",
        "signature": "pub fn ui_align_stretch() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "ui_align_start",
        "signature": "pub fn ui_align_start() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_align_center",
        "signature": "pub fn ui_align_center() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_align_end",
        "signature": "pub fn ui_align_end() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_pos_relative",
        "signature": "pub fn ui_pos_relative() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "ui_pos_absolute",
        "signature": "pub fn ui_pos_absolute() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_dim_auto",
        "signature": "pub fn ui_dim_auto() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 0 반환"
      },
      {
        "name": "ui_dim_px",
        "signature": "pub fn ui_dim_px() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_dim_pct",
        "signature": "pub fn ui_dim_pct() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_inset_unset",
        "signature": "pub fn ui_inset_unset() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 -2147483648 반환"
      },
      {
        "name": "ui_layout_new",
        "signature": "pub fn ui_layout_new(max_nodes: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_layout_free",
        "signature": "pub fn ui_layout_free(tr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_layout_node_new",
        "signature": "pub fn ui_layout_node_new(tr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_layout_node_free",
        "signature": "pub fn ui_layout_node_free(tr: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_layout_append_child",
        "signature": "pub fn ui_layout_append_child(tr: i64, parent_h: i64, child_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "자식 추가 (순환 참조 탐지: 실패 시 -1, 성공 시 0)"
      },
      {
        "name": "ui_layout_set_display",
        "signature": "pub fn ui_layout_set_display(tr: i64, h: i64, d: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_dir",
        "signature": "pub fn ui_layout_set_dir(tr: i64, h: i64, dir: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_wrap",
        "signature": "pub fn ui_layout_set_wrap(tr: i64, h: i64, wrap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_justify",
        "signature": "pub fn ui_layout_set_justify(tr: i64, h: i64, j: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_align_items",
        "signature": "pub fn ui_layout_set_align_items(tr: i64, h: i64, a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_align_self",
        "signature": "pub fn ui_layout_set_align_self(tr: i64, h: i64, a: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_position",
        "signature": "pub fn ui_layout_set_position(tr: i64, h: i64, pos: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_overflow",
        "signature": "pub fn ui_layout_set_overflow(tr: i64, h: i64, ov: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_flex_grow",
        "signature": "pub fn ui_layout_set_flex_grow(tr: i64, h: i64, grow_x1000: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_flex_shrink",
        "signature": "pub fn ui_layout_set_flex_shrink(tr: i64, h: i64, shrink_x1000: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_width",
        "signature": "pub fn ui_layout_set_width(tr: i64, h: i64, mode: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_height",
        "signature": "pub fn ui_layout_set_height(tr: i64, h: i64, mode: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_min_max",
        "signature": "pub fn ui_layout_set_min_max(tr: i64, h: i64, min_w: i64, max_w: i64, min_h: i64, max_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_gap",
        "signature": "pub fn ui_layout_set_gap(tr: i64, h: i64, gx: i64, gy: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_padding",
        "signature": "pub fn ui_layout_set_padding(tr: i64, h: i64, top: i64, right: i64, bottom: i64, left: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_margin",
        "signature": "pub fn ui_layout_set_margin(tr: i64, h: i64, top: i64, right: i64, bottom: i64, left: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_inset",
        "signature": "pub fn ui_layout_set_inset(tr: i64, h: i64, left: i64, top: i64, right: i64, bottom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_grid",
        "signature": "pub fn ui_layout_set_grid(tr: i64, h: i64, cols: i64, weights_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_span",
        "signature": "pub fn ui_layout_set_span(tr: i64, h: i64, col_span: i64, row_span: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_intrinsic",
        "signature": "pub fn ui_layout_set_intrinsic(tr: i64, h: i64, iw: i64, ih: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_measure",
        "signature": "pub fn ui_layout_set_measure(tr: i64, h: i64, fn_ptr: i64, ctx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_set_scroll",
        "signature": "pub fn ui_layout_set_scroll(tr: i64, h: i64, sx: i64, sy: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_layout_compute",
        "signature": "pub fn ui_layout_compute(tr: i64, root_h: i64, view_w: i64, view_h: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "루트 노드 기준 전체 2-Pass 레이아웃 계산 진입점"
      },
      {
        "name": "ui_layout_get_rect",
        "signature": "pub fn ui_layout_get_rect(tr: i64, h: i64, out_rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결과 조회 API (out_rect[0..3] = [x, y, w, h], 무효 핸들이면 0 반환)"
      },
      {
        "name": "ui_layout_get_x",
        "signature": "pub fn ui_layout_get_x(tr: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_layout_get_y",
        "signature": "pub fn ui_layout_get_y(tr: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_layout_get_w",
        "signature": "pub fn ui_layout_get_w(tr: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_layout_get_h",
        "signature": "pub fn ui_layout_get_h(tr: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      }
    ],
    "signatures": [
      "pub fn ui_display_flex() -> i64 effects { pure }",
      "pub fn ui_display_grid() -> i64 effects { pure }",
      "pub fn ui_display_block() -> i64 effects { pure }",
      "pub fn ui_display_none() -> i64 effects { pure }",
      "pub fn ui_dir_row() -> i64 effects { pure }",
      "pub fn ui_dir_col() -> i64 effects { pure }",
      "pub fn ui_dir_row_rev() -> i64 effects { pure }",
      "pub fn ui_dir_col_rev() -> i64 effects { pure }",
      "pub fn ui_justify_start() -> i64 effects { pure }",
      "pub fn ui_justify_center() -> i64 effects { pure }",
      "pub fn ui_justify_end() -> i64 effects { pure }",
      "pub fn ui_justify_between() -> i64 effects { pure }",
      "pub fn ui_justify_around() -> i64 effects { pure }",
      "pub fn ui_justify_evenly() -> i64 effects { pure }",
      "pub fn ui_align_stretch() -> i64 effects { pure }",
      "pub fn ui_align_start() -> i64 effects { pure }",
      "pub fn ui_align_center() -> i64 effects { pure }",
      "pub fn ui_align_end() -> i64 effects { pure }",
      "pub fn ui_pos_relative() -> i64 effects { pure }",
      "pub fn ui_pos_absolute() -> i64 effects { pure }",
      "pub fn ui_dim_auto() -> i64 effects { pure }",
      "pub fn ui_dim_px() -> i64 effects { pure }",
      "pub fn ui_dim_pct() -> i64 effects { pure }",
      "pub fn ui_inset_unset() -> i64 effects { pure }",
      "pub fn ui_layout_new(max_nodes: i64) -> i64 effects { mem }",
      "pub fn ui_layout_free(tr: i64) -> i64 effects { mem }",
      "pub fn ui_layout_node_new(tr: i64) -> i64 effects { mem }",
      "pub fn ui_layout_node_free(tr: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_append_child(tr: i64, parent_h: i64, child_h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_display(tr: i64, h: i64, d: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_dir(tr: i64, h: i64, dir: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_wrap(tr: i64, h: i64, wrap: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_justify(tr: i64, h: i64, j: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_align_items(tr: i64, h: i64, a: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_align_self(tr: i64, h: i64, a: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_position(tr: i64, h: i64, pos: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_overflow(tr: i64, h: i64, ov: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_flex_grow(tr: i64, h: i64, grow_x1000: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_flex_shrink(tr: i64, h: i64, shrink_x1000: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_width(tr: i64, h: i64, mode: i64, val: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_height(tr: i64, h: i64, mode: i64, val: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_min_max(tr: i64, h: i64, min_w: i64, max_w: i64, min_h: i64, max_h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_gap(tr: i64, h: i64, gx: i64, gy: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_padding(tr: i64, h: i64, top: i64, right: i64, bottom: i64, left: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_margin(tr: i64, h: i64, top: i64, right: i64, bottom: i64, left: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_inset(tr: i64, h: i64, left: i64, top: i64, right: i64, bottom: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_grid(tr: i64, h: i64, cols: i64, weights_ptr: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_span(tr: i64, h: i64, col_span: i64, row_span: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_intrinsic(tr: i64, h: i64, iw: i64, ih: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_measure(tr: i64, h: i64, fn_ptr: i64, ctx: i64) -> i64 effects { mem }",
      "pub fn ui_layout_set_scroll(tr: i64, h: i64, sx: i64, sy: i64) -> i64 effects { mem }",
      "pub fn ui_layout_compute(tr: i64, root_h: i64, view_w: i64, view_h: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_layout_get_rect(tr: i64, h: i64, out_rect: i64) -> i64 effects { mem }",
      "pub fn ui_layout_get_x(tr: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_get_y(tr: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_get_w(tr: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_layout_get_h(tr: i64, h: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_math": {
    "headerNotes": [
      "- 도메인 중립 100%, 외부 의존성 0%, unsafe 0건",
      "- 내부 색상 포맷: 32비트 BGRA 리틀엔디안 정수 0xAARRGGBB (Win32 DIBSection 제로카피 호환)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_min_i64",
        "signature": "pub fn ui_min_i64(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_max_i64",
        "signature": "pub fn ui_max_i64(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_clamp_i64",
        "signature": "pub fn ui_clamp_i64(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_abs",
        "signature": "pub fn ui_f64_abs(x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_min",
        "signature": "pub fn ui_f64_min(a: f64, b: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_max",
        "signature": "pub fn ui_f64_max(a: f64, b: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_clamp",
        "signature": "pub fn ui_f64_clamp(x: f64, lo: f64, hi: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_floor_i64",
        "signature": "pub fn ui_f64_floor_i64(x: f64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_round_i64",
        "signature": "pub fn ui_f64_round_i64(x: f64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_f64_ceil_i64",
        "signature": "pub fn ui_f64_ceil_i64(x: f64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_lerp_f64",
        "signature": "pub fn ui_lerp_f64(a: f64, b: f64, t: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_smoothstep",
        "signature": "pub fn ui_smoothstep(edge0: f64, edge1: f64, x: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_ease_out_cubic",
        "signature": "pub fn ui_ease_out_cubic(t: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_sdf_round_rect",
        "signature": "pub fn ui_sdf_round_rect(px: f64, py: f64, cx: f64, cy: f64, hw: f64, hh: f64, r: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "중심 (cx, cy), 반크기 (hw, hh), 반지름 r 인 라운드 사각형의 부호 거리 (내부 < 0, 경계 = 0, 외부 > 0)"
      },
      {
        "name": "ui_sdf_circle",
        "signature": "pub fn ui_sdf_circle(px: f64, py: f64, cx: f64, cy: f64, r: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_dist_point_seg",
        "signature": "pub fn ui_dist_point_seg(px: f64, py: f64, x1: f64, y1: f64, x2: f64, y2: f64) -> f64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "점 (px, py) 에서 선분 (x1, y1)-(x2, y2) 까지의 최소 거리 (오실로스코프·EQ 커브 SDF용)"
      },
      {
        "name": "ui_rect_contains",
        "signature": "pub fn ui_rect_contains(rx: i64, ry: i64, rw: i64, rh: i64, px: i64, py: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ui_rect_intersect",
        "signature": "pub fn ui_rect_intersect(ax: i64, ay: i64, aw: i64, ah: i64, bx: i64, by: i64, bw: i64, bh: i64, out_rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "두 사각형의 교집합을 out_rect[0..3] = [x, y, w, h] 에 기록 (비어 있으면 0, 유효하면 1)"
      },
      {
        "name": "ui_rect_union",
        "signature": "pub fn ui_rect_union(ax: i64, ay: i64, aw: i64, ah: i64, bx: i64, by: i64, bw: i64, bh: i64, out_rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_rgba",
        "signature": "pub fn ui_rgba(r: i64, g: i64, b: i64, a: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_rgb",
        "signature": "pub fn ui_rgb(r: i64, g: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_a",
        "signature": "pub fn ui_color_a(c: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_r",
        "signature": "pub fn ui_color_r(c: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_g",
        "signature": "pub fn ui_color_g(c: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_b",
        "signature": "pub fn ui_color_b(c: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_with_alpha",
        "signature": "pub fn ui_color_with_alpha(c: i64, a: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_color_scale_alpha",
        "signature": "pub fn ui_color_scale_alpha(c: i64, cov: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "SDF 커버리지/글리프 알파(cov 0..255)를 기존 색상의 알파 채널에 곱함"
      },
      {
        "name": "ui_color_blend_over",
        "signature": "pub fn ui_color_blend_over(dst: i64, src: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Porter-Duff SrcOver 스칼라 블렌딩 (simd_u32_blend 와 100% 동일 수식)"
      },
      {
        "name": "ui_color_lerp",
        "signature": "pub fn ui_color_lerp(c0: i64, c1: i64, t_255: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "정수 가중치 t(0..255) 기반 선형 색상 보간 (그라디언트·애니메이션용)"
      },
      {
        "name": "ui_bgra_to_rgba_u32",
        "signature": "pub fn ui_bgra_to_rgba_u32(bgra: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "BGRA(0xAARRGGBB) -> WASM Canvas2D ImageData RGBA 바이트 순서(0xAABBGGRR) 변환"
      },
      {
        "name": "ui_parse_hex_color",
        "signature": "pub fn ui_parse_hex_color(buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CSS 16진 색상 파서: #RGB / #RGBA / #RRGGBB / #RRGGBBAA (유효하지 않으면 -1 반환)"
      }
    ],
    "signatures": [
      "pub fn ui_min_i64(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn ui_max_i64(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn ui_clamp_i64(v: i64, lo: i64, hi: i64) -> i64 effects { pure }",
      "pub fn ui_f64_abs(x: f64) -> f64 effects { pure }",
      "pub fn ui_f64_min(a: f64, b: f64) -> f64 effects { pure }",
      "pub fn ui_f64_max(a: f64, b: f64) -> f64 effects { pure }",
      "pub fn ui_f64_clamp(x: f64, lo: f64, hi: f64) -> f64 effects { pure }",
      "pub fn ui_f64_floor_i64(x: f64) -> i64 effects { pure }",
      "pub fn ui_f64_round_i64(x: f64) -> i64 effects { pure }",
      "pub fn ui_f64_ceil_i64(x: f64) -> i64 effects { pure }",
      "pub fn ui_lerp_f64(a: f64, b: f64, t: f64) -> f64 effects { pure }",
      "pub fn ui_smoothstep(edge0: f64, edge1: f64, x: f64) -> f64 effects { pure }",
      "pub fn ui_ease_out_cubic(t: f64) -> f64 effects { pure }",
      "pub fn ui_sdf_round_rect(px: f64, py: f64, cx: f64, cy: f64, hw: f64, hh: f64, r: f64) -> f64 effects { pure }",
      "pub fn ui_sdf_circle(px: f64, py: f64, cx: f64, cy: f64, r: f64) -> f64 effects { pure }",
      "pub fn ui_dist_point_seg(px: f64, py: f64, x1: f64, y1: f64, x2: f64, y2: f64) -> f64 effects { pure }",
      "pub fn ui_rect_contains(rx: i64, ry: i64, rw: i64, rh: i64, px: i64, py: i64) -> i64 effects { pure }",
      "pub fn ui_rect_intersect(ax: i64, ay: i64, aw: i64, ah: i64, bx: i64, by: i64, bw: i64, bh: i64, out_rect: i64) -> i64 effects { mem }",
      "pub fn ui_rect_union(ax: i64, ay: i64, aw: i64, ah: i64, bx: i64, by: i64, bw: i64, bh: i64, out_rect: i64) -> i64 effects { mem }",
      "pub fn ui_rgba(r: i64, g: i64, b: i64, a: i64) -> i64 effects { pure }",
      "pub fn ui_rgb(r: i64, g: i64, b: i64) -> i64 effects { pure }",
      "pub fn ui_color_a(c: i64) -> i64 effects { pure }",
      "pub fn ui_color_r(c: i64) -> i64 effects { pure }",
      "pub fn ui_color_g(c: i64) -> i64 effects { pure }",
      "pub fn ui_color_b(c: i64) -> i64 effects { pure }",
      "pub fn ui_color_with_alpha(c: i64, a: i64) -> i64 effects { pure }",
      "pub fn ui_color_scale_alpha(c: i64, cov: i64) -> i64 effects { pure }",
      "pub fn ui_color_blend_over(dst: i64, src: i64) -> i64 effects { pure }",
      "pub fn ui_color_lerp(c0: i64, c1: i64, t_255: i64) -> i64 effects { pure }",
      "pub fn ui_bgra_to_rgba_u32(bgra: i64) -> i64 effects { pure }",
      "pub fn ui_parse_hex_color(buf: i64, pos: i64, len: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_render_gl": {
    "headerNotes": [
      "- Windows opengl32.dll + wglGetProcAddress 동적 로딩 (추가 DLL 0개, 0-Dep)",
      "- GPU 활성화 시 DisplayList -> GLSL 330 싱글-쿼드 SDF/BGRA 텍스처 컴포지팅 + SwapBuffers 하드웨어 프레젠트",
      "- OpenGL 미지원(Headless CI, 원격 데스크톱, 구형 VM) 시 자동으로 AVX2 ui_render_sw + BitBlt 무중단 폴백 (OCP/LSP)",
      "UiRenderer 헤더 (128B = 16 * i64):"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_renderer_new",
        "signature": "pub fn ui_renderer_new(win: i64, prefer_gpu: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_renderer_is_gpu",
        "signature": "pub fn ui_renderer_is_gpu(r: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "조건/존재 여부 검사 (참 1, 거짓 0)"
      },
      {
        "name": "ui_renderer_present",
        "signature": "pub fn ui_renderer_present(r: i64, scene: i64, font_atlas: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "DisplayList 렌더링 + 화면 프레젠트 (GPU 또는 AVX2 SW 자동 라우팅)"
      },
      {
        "name": "ui_renderer_free",
        "signature": "pub fn ui_renderer_free(r: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn ui_renderer_new(win: i64, prefer_gpu: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_renderer_is_gpu(r: i64) -> i64 effects { mem }",
      "pub fn ui_renderer_present(r: i64, scene: i64, font_atlas: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_renderer_free(r: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_render_sw": {
    "headerNotes": [
      "- 플랫폼 중립 DisplayList(std/ui_scene.sn) 소비 -> BGRA8888 프레임버퍼 렌더링",
      "- 최적화: 불투명 내부 영역은 AVX2 simd_u32_fill, 반투명 영역은 SSE2 simd_u32_blend,",
      "라운드 모서리 구간만 픽셀당 해석적 SDF 1px 안티앨리어싱",
      "- Win32 CreateDIBSection 포인터 제로카피 래핑(ui_fb_wrap) + 헤드리스 CI용 PPM 저장 & FNV-64 해시 내장"
    ],
    "effects": [
      "mem",
      "ffi",
      "fs_write"
    ],
    "functions": [
      {
        "name": "ui_fb_new",
        "signature": "pub fn ui_fb_new(w: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_fb_wrap",
        "signature": "pub fn ui_fb_wrap(ext_pixels: i64, w: i64, h: i64, stride_px: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "외부 메모리(Win32 CreateDIBSection 등) 제로카피 래핑"
      },
      {
        "name": "ui_fb_free",
        "signature": "pub fn ui_fb_free(fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_fb_pixels",
        "signature": "pub fn ui_fb_pixels(fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_fb_w",
        "signature": "pub fn ui_fb_w(fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_fb_h",
        "signature": "pub fn ui_fb_h(fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_render_sw",
        "signature": "pub fn ui_render_sw(fb: i64, scene: i64, font_atlas: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_fb_hash_fnv64",
        "signature": "pub fn ui_fb_hash_fnv64(fb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_fb_save_ppm",
        "signature": "pub fn ui_fb_save_ppm(fb: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "0-Dep 바이너리 P6 PPM 이미지 덤프 (시각 검수 및 회귀 비교용)"
      }
    ],
    "signatures": [
      "pub fn ui_fb_new(w: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_fb_wrap(ext_pixels: i64, w: i64, h: i64, stride_px: i64) -> i64 effects { mem }",
      "pub fn ui_fb_free(fb: i64) -> i64 effects { mem }",
      "pub fn ui_fb_pixels(fb: i64) -> i64 effects { mem }",
      "pub fn ui_fb_w(fb: i64) -> i64 effects { mem }",
      "pub fn ui_fb_h(fb: i64) -> i64 effects { mem }",
      "pub fn ui_render_sw(fb: i64, scene: i64, font_atlas: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_fb_hash_fnv64(fb: i64) -> i64 effects { mem }",
      "pub fn ui_fb_save_ppm(fb: i64, path: i64) -> i64 effects { fs_write, mem }"
    ]
  },
  "std.ui_scene": {
    "headerNotes": [
      "- 모든 렌더링 백엔드(SW AVX2, OpenGL 3.3 SDF GPU, WASM Canvas2D)가 공유하는 단일 드로우 명령 버퍼 (OCP/LSP)",
      "- Zero-GC 프레임 선형 버퍼: 명령당 고정 16 * i64 (128B) 슬롯 + 프레임 텍스트/폴리라인 스크래치 아레나",
      "- 프레임 해시(ui_scene_hash) 기반 Idle 프레임 스킵(CPU 0%) 지원",
      "UiScene 헤더 (64B = 8 * i64):"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_cmd_clear",
        "signature": "pub fn ui_cmd_clear() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "명령 오퍼코드 상수 접근자"
      },
      {
        "name": "ui_cmd_rect",
        "signature": "pub fn ui_cmd_rect() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_cmd_gradient",
        "signature": "pub fn ui_cmd_gradient() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_cmd_shadow",
        "signature": "pub fn ui_cmd_shadow() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_cmd_line",
        "signature": "pub fn ui_cmd_line() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 5 반환"
      },
      {
        "name": "ui_cmd_circle",
        "signature": "pub fn ui_cmd_circle() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 6 반환"
      },
      {
        "name": "ui_cmd_arc",
        "signature": "pub fn ui_cmd_arc() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 7 반환"
      },
      {
        "name": "ui_cmd_text",
        "signature": "pub fn ui_cmd_text() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 8 반환"
      },
      {
        "name": "ui_cmd_push_clip",
        "signature": "pub fn ui_cmd_push_clip() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 9 반환"
      },
      {
        "name": "ui_cmd_pop_clip",
        "signature": "pub fn ui_cmd_pop_clip() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 10 반환"
      },
      {
        "name": "ui_cmd_blit_rgba",
        "signature": "pub fn ui_cmd_blit_rgba() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 11 반환"
      },
      {
        "name": "ui_cmd_polyline",
        "signature": "pub fn ui_cmd_polyline() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 12 반환"
      },
      {
        "name": "ui_text_flag_tabular",
        "signature": "pub fn ui_text_flag_tabular() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "텍스트 플래그 비트마스크"
      },
      {
        "name": "ui_text_flag_bold",
        "signature": "pub fn ui_text_flag_bold() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_text_flag_center_x",
        "signature": "pub fn ui_text_flag_center_x() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_text_flag_right_x",
        "signature": "pub fn ui_text_flag_right_x() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 8 반환"
      },
      {
        "name": "ui_scene_new",
        "signature": "pub fn ui_scene_new(max_cmds: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_scene_free",
        "signature": "pub fn ui_scene_free(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_scene_begin",
        "signature": "pub fn ui_scene_begin(sc: i64, view_w: i64, view_h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_scene_count",
        "signature": "pub fn ui_scene_count(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "ui_scene_cmds_ptr",
        "signature": "pub fn ui_scene_cmds_ptr(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_scene_arena",
        "signature": "pub fn ui_scene_arena(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_scene_hash",
        "signature": "pub fn ui_scene_hash(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 해시값 계산 후 반환"
      },
      {
        "name": "ui_scene_commit_dirty",
        "signature": "pub fn ui_scene_commit_dirty(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 프레임이 이전 프레임과 변경되었는지 확인 후 해시 커밋 (1=변경됨/렌더 필요, 0=동일/스킵 가능)"
      },
      {
        "name": "ui_scene_copy_bytes",
        "signature": "pub fn ui_scene_copy_bytes(sc: i64, src: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "프레임 아레나에 바이트 슬라이스 안전 복사 (임시 스택 문자열 수명 문제 0%)"
      },
      {
        "name": "ui_draw_clear",
        "signature": "pub fn ui_draw_clear(sc: i64, color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당 메모리를 유지한 채 내부 상태·커서를 초기 위치로 재설정"
      },
      {
        "name": "ui_draw_rect",
        "signature": "pub fn ui_draw_rect(sc: i64, x: i64, y: i64, w: i64, h: i64, color: i64, radius: i64, border_w: i64, border_color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_gradient",
        "signature": "pub fn ui_draw_gradient(sc: i64, x: i64, y: i64, w: i64, h: i64, c0: i64, c1: i64, radius: i64, horiz: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_shadow",
        "signature": "pub fn ui_draw_shadow(sc: i64, x: i64, y: i64, w: i64, h: i64, radius: i64, blur: i64, off_x: i64, off_y: i64, color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_line",
        "signature": "pub fn ui_draw_line(sc: i64, x1: i64, y1: i64, x2: i64, y2: i64, thick_x100: i64, color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_circle",
        "signature": "pub fn ui_draw_circle(sc: i64, cx: i64, cy: i64, r_x100: i64, fill_color: i64, stroke_x100: i64, stroke_color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_arc",
        "signature": "pub fn ui_draw_arc(sc: i64, cx: i64, cy: i64, r_x100: i64, start_deg_x100: i64, end_deg_x100: i64, thick_x100: i64, color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "각도 단위: 도(deg) * 100 (0=3시 방향 시계방향, 예: 13500..40500 = 270도 노브 아크)"
      },
      {
        "name": "ui_draw_text",
        "signature": "pub fn ui_draw_text(sc: i64, x: i64, y: i64, text_ptr: i64, text_len: i64, font_size: i64, color: i64, flags: i64, max_w: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_text_cstr",
        "signature": "pub fn ui_draw_text_cstr(sc: i64, x: i64, y: i64, text: i64, font_size: i64, color: i64, flags: i64, max_w: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_push_clip",
        "signature": "pub fn ui_draw_push_clip(sc: i64, x: i64, y: i64, w: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_pop_clip",
        "signature": "pub fn ui_draw_pop_clip(sc: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_blit_rgba",
        "signature": "pub fn ui_draw_blit_rgba(sc: i64, img_ptr: i64, img_w: i64, img_h: i64, dst_x: i64, dst_y: i64, dst_w: i64, dst_h: i64, opacity: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "ui_draw_polyline",
        "signature": "pub fn ui_draw_polyline(sc: i64, pts_xy: i64, pt_cnt: i64, thick_x100: i64, color: i64, fill_bottom_y: i64, fill_color: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "폴리라인 (pts_xy = [x0, y0, x1, y1,...] i64 배열을 프레임 아레나에 복사)"
      }
    ],
    "signatures": [
      "pub fn ui_cmd_clear() -> i64 effects { pure }",
      "pub fn ui_cmd_rect() -> i64 effects { pure }",
      "pub fn ui_cmd_gradient() -> i64 effects { pure }",
      "pub fn ui_cmd_shadow() -> i64 effects { pure }",
      "pub fn ui_cmd_line() -> i64 effects { pure }",
      "pub fn ui_cmd_circle() -> i64 effects { pure }",
      "pub fn ui_cmd_arc() -> i64 effects { pure }",
      "pub fn ui_cmd_text() -> i64 effects { pure }",
      "pub fn ui_cmd_push_clip() -> i64 effects { pure }",
      "pub fn ui_cmd_pop_clip() -> i64 effects { pure }",
      "pub fn ui_cmd_blit_rgba() -> i64 effects { pure }",
      "pub fn ui_cmd_polyline() -> i64 effects { pure }",
      "pub fn ui_text_flag_tabular() -> i64 effects { pure }",
      "pub fn ui_text_flag_bold() -> i64 effects { pure }",
      "pub fn ui_text_flag_center_x() -> i64 effects { pure }",
      "pub fn ui_text_flag_right_x() -> i64 effects { pure }",
      "pub fn ui_scene_new(max_cmds: i64) -> i64 effects { mem }",
      "pub fn ui_scene_free(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_begin(sc: i64, view_w: i64, view_h: i64) -> i64 effects { mem }",
      "pub fn ui_scene_count(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_cmds_ptr(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_arena(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_hash(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_commit_dirty(sc: i64) -> i64 effects { mem }",
      "pub fn ui_scene_copy_bytes(sc: i64, src: i64, len: i64) -> i64 effects { mem }",
      "pub fn ui_draw_clear(sc: i64, color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_rect(sc: i64, x: i64, y: i64, w: i64, h: i64, color: i64, radius: i64, border_w: i64, border_color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_gradient(sc: i64, x: i64, y: i64, w: i64, h: i64, c0: i64, c1: i64, radius: i64, horiz: i64) -> i64 effects { mem }",
      "pub fn ui_draw_shadow(sc: i64, x: i64, y: i64, w: i64, h: i64, radius: i64, blur: i64, off_x: i64, off_y: i64, color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_line(sc: i64, x1: i64, y1: i64, x2: i64, y2: i64, thick_x100: i64, color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_circle(sc: i64, cx: i64, cy: i64, r_x100: i64, fill_color: i64, stroke_x100: i64, stroke_color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_arc(sc: i64, cx: i64, cy: i64, r_x100: i64, start_deg_x100: i64, end_deg_x100: i64, thick_x100: i64, color: i64) -> i64 effects { mem }",
      "pub fn ui_draw_text(sc: i64, x: i64, y: i64, text_ptr: i64, text_len: i64, font_size: i64, color: i64, flags: i64, max_w: i64) -> i64 effects { mem }",
      "pub fn ui_draw_text_cstr(sc: i64, x: i64, y: i64, text: i64, font_size: i64, color: i64, flags: i64, max_w: i64) -> i64 effects { mem }",
      "pub fn ui_draw_push_clip(sc: i64, x: i64, y: i64, w: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_draw_pop_clip(sc: i64) -> i64 effects { mem }",
      "pub fn ui_draw_blit_rgba(sc: i64, img_ptr: i64, img_w: i64, img_h: i64, dst_x: i64, dst_y: i64, dst_w: i64, dst_h: i64, opacity: i64) -> i64 effects { mem }",
      "pub fn ui_draw_polyline(sc: i64, pts_xy: i64, pt_cnt: i64, thick_x100: i64, color: i64, fill_bottom_y: i64, fill_color: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_text": {
    "headerNotes": [
      "- 계층 1 (0-Dep): 내장 5x7 비트맵 폰트 (ASCII + 기호 + tabular-nums, 헤드리스 CI 100% 결정적)",
      "- 계층 2 (Windows 네이티브): gdi32.dll GetGlyphOutlineW(GGO_GRAY8_BITMAP) 기반",
      "한글 완성형 11,172자 + UTF-8 유니코드 전체 온디맨드 래스터화 -> 1024x1024 알파 아틀라스 LRU 캐시",
      "- 계층 2 비Windows/헤드리스: 내장 폰트 + 안전한 멀티바이트 폴백 (크래시 0%)"
    ],
    "effects": [
      "mem",
      "pure",
      "ffi"
    ],
    "functions": [
      {
        "name": "ui_utf8_next",
        "signature": "pub fn ui_utf8_next(buf: i64, pos: i64, end_pos: i64, out_cp: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_builtin_glyph_bits",
        "signature": "pub fn ui_builtin_glyph_bits(cp: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_font_atlas_new",
        "signature": "pub fn ui_font_atlas_new(use_os_font: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_font_atlas_free",
        "signature": "pub fn ui_font_atlas_free(fa: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_font_get_glyph",
        "signature": "pub fn ui_font_get_glyph(fa: i64, cp: i64, font_size: i64, bold: i64, out_g: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "글리프 조회 또는 온디맨드 래스터화 -> out_g[0..6] = [ax, ay, gw, gh, bx, by, adv]"
      },
      {
        "name": "ui_text_measure",
        "signature": "pub fn ui_text_measure(fa: i64, text_ptr: i64, text_len: i64, font_size: i64, flags: i64, out_wh: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "텍스트 폭/높이 측정 (tabular-nums 및 UTF-8 멀티바이트 한글 지원)"
      }
    ],
    "signatures": [
      "pub fn ui_utf8_next(buf: i64, pos: i64, end_pos: i64, out_cp: i64) -> i64 effects { mem }",
      "pub fn ui_builtin_glyph_bits(cp: i64) -> i64 effects { pure }",
      "pub fn ui_font_atlas_new(use_os_font: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_font_atlas_free(fa: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_font_get_glyph(fa: i64, cp: i64, font_size: i64, bold: i64, out_g: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_text_measure(fa: i64, text_ptr: i64, text_len: i64, font_size: i64, flags: i64, out_wh: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_theme": {
    "headerNotes": [
      "- 모든 UI 색상·간격·곡률·타이포그래피·프레임 예산을 중앙화하여 하드코딩 0% 보장",
      "- 도메인 중립 프리셋(Dark / Light / HighContrast) + 최대 128개 동적 CSS Custom Properties (--var)",
      "UiTheme 헤더 레이아웃 (64B = 8 * i64):",
      "[0] = tokens_arr (48 * 8B: 표준 디자인 토큰 배열)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_tok_bg",
        "signature": "pub fn ui_tok_bg() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "표준 디자인 토큰 인덱스 상수 함수 (하드코딩 방지용 중앙 접근자)"
      },
      {
        "name": "ui_tok_surface",
        "signature": "pub fn ui_tok_surface() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 1 반환"
      },
      {
        "name": "ui_tok_surface_hover",
        "signature": "pub fn ui_tok_surface_hover() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 2 반환"
      },
      {
        "name": "ui_tok_surface_active",
        "signature": "pub fn ui_tok_surface_active() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 3 반환"
      },
      {
        "name": "ui_tok_border",
        "signature": "pub fn ui_tok_border() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 4 반환"
      },
      {
        "name": "ui_tok_border_subtle",
        "signature": "pub fn ui_tok_border_subtle() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 5 반환"
      },
      {
        "name": "ui_tok_text_primary",
        "signature": "pub fn ui_tok_text_primary() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 6 반환"
      },
      {
        "name": "ui_tok_text_secondary",
        "signature": "pub fn ui_tok_text_secondary() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 7 반환"
      },
      {
        "name": "ui_tok_text_muted",
        "signature": "pub fn ui_tok_text_muted() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 8 반환"
      },
      {
        "name": "ui_tok_accent",
        "signature": "pub fn ui_tok_accent() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 9 반환"
      },
      {
        "name": "ui_tok_accent_hover",
        "signature": "pub fn ui_tok_accent_hover() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 10 반환"
      },
      {
        "name": "ui_tok_accent_text",
        "signature": "pub fn ui_tok_accent_text() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 11 반환"
      },
      {
        "name": "ui_tok_ok",
        "signature": "pub fn ui_tok_ok() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 12 반환"
      },
      {
        "name": "ui_tok_warn",
        "signature": "pub fn ui_tok_warn() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 13 반환"
      },
      {
        "name": "ui_tok_danger",
        "signature": "pub fn ui_tok_danger() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 14 반환"
      },
      {
        "name": "ui_tok_focus_ring",
        "signature": "pub fn ui_tok_focus_ring() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 15 반환"
      },
      {
        "name": "ui_tok_space_xs",
        "signature": "pub fn ui_tok_space_xs() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 16 반환"
      },
      {
        "name": "ui_tok_space_sm",
        "signature": "pub fn ui_tok_space_sm() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 17 반환"
      },
      {
        "name": "ui_tok_space_md",
        "signature": "pub fn ui_tok_space_md() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 18 반환"
      },
      {
        "name": "ui_tok_space_lg",
        "signature": "pub fn ui_tok_space_lg() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 19 반환"
      },
      {
        "name": "ui_tok_space_xl",
        "signature": "pub fn ui_tok_space_xl() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 20 반환"
      },
      {
        "name": "ui_tok_space_2xl",
        "signature": "pub fn ui_tok_space_2xl() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 21 반환"
      },
      {
        "name": "ui_tok_radius_sm",
        "signature": "pub fn ui_tok_radius_sm() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 22 반환"
      },
      {
        "name": "ui_tok_radius_md",
        "signature": "pub fn ui_tok_radius_md() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 23 반환"
      },
      {
        "name": "ui_tok_radius_lg",
        "signature": "pub fn ui_tok_radius_lg() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 24 반환"
      },
      {
        "name": "ui_tok_radius_xl",
        "signature": "pub fn ui_tok_radius_xl() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 25 반환"
      },
      {
        "name": "ui_tok_radius_full",
        "signature": "pub fn ui_tok_radius_full() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 26 반환"
      },
      {
        "name": "ui_tok_font_xs",
        "signature": "pub fn ui_tok_font_xs() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 27 반환"
      },
      {
        "name": "ui_tok_font_sm",
        "signature": "pub fn ui_tok_font_sm() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 28 반환"
      },
      {
        "name": "ui_tok_font_md",
        "signature": "pub fn ui_tok_font_md() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 29 반환"
      },
      {
        "name": "ui_tok_font_lg",
        "signature": "pub fn ui_tok_font_lg() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 30 반환"
      },
      {
        "name": "ui_tok_font_xl",
        "signature": "pub fn ui_tok_font_xl() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 31 반환"
      },
      {
        "name": "ui_tok_dur_fast_ms",
        "signature": "pub fn ui_tok_dur_fast_ms() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 32 반환"
      },
      {
        "name": "ui_tok_dur_base_ms",
        "signature": "pub fn ui_tok_dur_base_ms() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 33 반환"
      },
      {
        "name": "ui_tok_target_fps",
        "signature": "pub fn ui_tok_target_fps() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "상수 값 34 반환"
      },
      {
        "name": "ui_hash_slice",
        "signature": "pub fn ui_hash_slice(buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "FNV-1a 64비트 해시 (CSS 변수명 및 위젯 ID 공용)"
      },
      {
        "name": "ui_cstr_len",
        "signature": "pub fn ui_cstr_len(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "ui_hash_cstr",
        "signature": "pub fn ui_hash_cstr(s: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_theme_dark",
        "signature": "pub fn ui_theme_dark() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "기본 다크 테마 (WCAG AA 4.5:1+ 대비 준수)"
      },
      {
        "name": "ui_theme_light",
        "signature": "pub fn ui_theme_light() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "기본 라이트 테마"
      },
      {
        "name": "ui_theme_high_contrast",
        "signature": "pub fn ui_theme_high_contrast() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "고대비 접근성 테마 (WCAG AAA 7:1+ 대비)"
      },
      {
        "name": "ui_theme_get",
        "signature": "pub fn ui_theme_get(th: i64, tok_id: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_theme_set",
        "signature": "pub fn ui_theme_set(th: i64, tok_id: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_theme_set_var_slice",
        "signature": "pub fn ui_theme_set_var_slice(th: i64, buf: i64, pos: i64, len: i64, val: i64, kind: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CSS 커스텀 변수 등록/갱신 (예: \"--dsp-accent\", 0xFFFF5A00, 1)"
      },
      {
        "name": "ui_theme_set_var_cstr",
        "signature": "pub fn ui_theme_set_var_cstr(th: i64, name: i64, val: i64, kind: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "ui_theme_get_var_slice",
        "signature": "pub fn ui_theme_get_var_slice(th: i64, buf: i64, pos: i64, len: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CSS 변수 조회: 발견 시 out_val[0]에 기록 후 1, 미발견 시 0 반환"
      },
      {
        "name": "ui_theme_get_var_cstr",
        "signature": "pub fn ui_theme_get_var_cstr(th: i64, name: i64, fallback: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "ui_theme_free",
        "signature": "pub fn ui_theme_free(th: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn ui_tok_bg() -> i64 effects { pure }",
      "pub fn ui_tok_surface() -> i64 effects { pure }",
      "pub fn ui_tok_surface_hover() -> i64 effects { pure }",
      "pub fn ui_tok_surface_active() -> i64 effects { pure }",
      "pub fn ui_tok_border() -> i64 effects { pure }",
      "pub fn ui_tok_border_subtle() -> i64 effects { pure }",
      "pub fn ui_tok_text_primary() -> i64 effects { pure }",
      "pub fn ui_tok_text_secondary() -> i64 effects { pure }",
      "pub fn ui_tok_text_muted() -> i64 effects { pure }",
      "pub fn ui_tok_accent() -> i64 effects { pure }",
      "pub fn ui_tok_accent_hover() -> i64 effects { pure }",
      "pub fn ui_tok_accent_text() -> i64 effects { pure }",
      "pub fn ui_tok_ok() -> i64 effects { pure }",
      "pub fn ui_tok_warn() -> i64 effects { pure }",
      "pub fn ui_tok_danger() -> i64 effects { pure }",
      "pub fn ui_tok_focus_ring() -> i64 effects { pure }",
      "pub fn ui_tok_space_xs() -> i64 effects { pure }",
      "pub fn ui_tok_space_sm() -> i64 effects { pure }",
      "pub fn ui_tok_space_md() -> i64 effects { pure }",
      "pub fn ui_tok_space_lg() -> i64 effects { pure }",
      "pub fn ui_tok_space_xl() -> i64 effects { pure }",
      "pub fn ui_tok_space_2xl() -> i64 effects { pure }",
      "pub fn ui_tok_radius_sm() -> i64 effects { pure }",
      "pub fn ui_tok_radius_md() -> i64 effects { pure }",
      "pub fn ui_tok_radius_lg() -> i64 effects { pure }",
      "pub fn ui_tok_radius_xl() -> i64 effects { pure }",
      "pub fn ui_tok_radius_full() -> i64 effects { pure }",
      "pub fn ui_tok_font_xs() -> i64 effects { pure }",
      "pub fn ui_tok_font_sm() -> i64 effects { pure }",
      "pub fn ui_tok_font_md() -> i64 effects { pure }",
      "pub fn ui_tok_font_lg() -> i64 effects { pure }",
      "pub fn ui_tok_font_xl() -> i64 effects { pure }",
      "pub fn ui_tok_dur_fast_ms() -> i64 effects { pure }",
      "pub fn ui_tok_dur_base_ms() -> i64 effects { pure }",
      "pub fn ui_tok_target_fps() -> i64 effects { pure }",
      "pub fn ui_hash_slice(buf: i64, pos: i64, len: i64) -> i64 effects { mem }",
      "pub fn ui_cstr_len(s: i64) -> i64 effects { mem }",
      "pub fn ui_hash_cstr(s: i64) -> i64 effects { mem }",
      "pub fn ui_theme_dark() -> i64 effects { mem }",
      "pub fn ui_theme_light() -> i64 effects { mem }",
      "pub fn ui_theme_high_contrast() -> i64 effects { mem }",
      "pub fn ui_theme_get(th: i64, tok_id: i64) -> i64 effects { mem }",
      "pub fn ui_theme_set(th: i64, tok_id: i64, val: i64) -> i64 effects { mem }",
      "pub fn ui_theme_set_var_slice(th: i64, buf: i64, pos: i64, len: i64, val: i64, kind: i64) -> i64 effects { mem }",
      "pub fn ui_theme_set_var_cstr(th: i64, name: i64, val: i64, kind: i64) -> i64 effects { mem }",
      "pub fn ui_theme_get_var_slice(th: i64, buf: i64, pos: i64, len: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn ui_theme_get_var_cstr(th: i64, name: i64, fallback: i64) -> i64 effects { mem }",
      "pub fn ui_theme_free(th: i64) -> i64 effects { mem }"
    ]
  },
  "std.ui_window": {
    "headerNotes": [
      "- Windows: 순수 Win32 Unicode(W) user32.dll + gdi32.dll (CreateDIBSection 제로카피 + BitBlt + 한글 WM_CHAR IME + DPI 인식)",
      "- Linux: libX11.so.6 폴링 백엔드 (미연결 시 안전 에러)",
      "- WASM: 선형 메모리 RGBA 프레임버퍼 Export",
      "- Headless: CI 자동화 테스트용 가상 창 + 합성 클릭/드래그/키보드/텍스트 입력 주입"
    ],
    "effects": [
      "ffi",
      "mem"
    ],
    "functions": [
      {
        "name": "ui_sleep_ms",
        "signature": "pub fn ui_sleep_ms(ms: i64) -> i64 effects { ffi }",
        "effects": [
          "ffi"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_new",
        "signature": "pub fn ui_window_new(title_utf8: i64, w: i64, h: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "ui_window_new_headless",
        "signature": "pub fn ui_window_new_headless(w: i64, h: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CI 및 자동화 테스트용 헤드리스 가상 창"
      },
      {
        "name": "ui_window_destroy",
        "signature": "pub fn ui_window_destroy(win: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_window_poll",
        "signature": "pub fn ui_window_poll(win: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_present",
        "signature": "pub fn ui_window_present(win: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_should_close",
        "signature": "pub fn ui_window_should_close(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_window_request_close",
        "signature": "pub fn ui_window_request_close(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "ui_window_w",
        "signature": "pub fn ui_window_w(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_h",
        "signature": "pub fn ui_window_h(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_dpi_x100",
        "signature": "pub fn ui_window_dpi_x100(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_fb",
        "signature": "pub fn ui_window_fb(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_evq",
        "signature": "pub fn ui_window_evq(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_hwnd",
        "signature": "pub fn ui_window_hwnd(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_hdc",
        "signature": "pub fn ui_window_hdc(win: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_inject_move",
        "signature": "pub fn ui_window_inject_move(win: i64, x: i64, y: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Headless 합성 이벤트 주입 API (CI E2E 테스트용)"
      },
      {
        "name": "ui_window_inject_click",
        "signature": "pub fn ui_window_inject_click(win: i64, x: i64, y: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_inject_drag",
        "signature": "pub fn ui_window_inject_drag(win: i64, x0: i64, y0: i64, x1: i64, y1: i64, mods: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_inject_key",
        "signature": "pub fn ui_window_inject_key(win: i64, vk: i64, mods: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "ui_window_inject_text_cp",
        "signature": "pub fn ui_window_inject_text_cp(win: i64, cp: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      }
    ],
    "signatures": [
      "pub fn ui_sleep_ms(ms: i64) -> i64 effects { ffi }",
      "pub fn ui_window_new(title_utf8: i64, w: i64, h: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_window_new_headless(w: i64, h: i64) -> i64 effects { mem }",
      "pub fn ui_window_destroy(win: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_window_poll(win: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_window_present(win: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_window_should_close(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_request_close(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_w(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_h(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_dpi_x100(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_fb(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_evq(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_hwnd(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_hdc(win: i64) -> i64 effects { mem }",
      "pub fn ui_window_inject_move(win: i64, x: i64, y: i64) -> i64 effects { mem }",
      "pub fn ui_window_inject_click(win: i64, x: i64, y: i64) -> i64 effects { mem }",
      "pub fn ui_window_inject_drag(win: i64, x0: i64, y0: i64, x1: i64, y1: i64, mods: i64) -> i64 effects { mem }",
      "pub fn ui_window_inject_key(win: i64, vk: i64, mods: i64) -> i64 effects { mem }",
      "pub fn ui_window_inject_text_cp(win: i64, cp: i64) -> i64 effects { mem }"
    ]
  },
  "std.utf8": {
    "headerNotes": [
      "RFC 3629 엄격 UTF-8 검증·디코딩·인코딩",
      "과장 인코딩(overlong) 및 UTF-16 대리쌍(0xD800..0xDFFF), >0x10FFFF 거부"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "utf8_decode_at",
        "signature": "pub fn utf8_decode_at(buf: i64, len: i64, pos: i64, out_cp_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "pos 위치의 UTF-8 문자 1개를 디코딩해 out_cp_ptr[0]에 저장하고 소비 바이트 수(1..4) 반환 (오류 시 -1)"
      },
      {
        "name": "utf8_is_valid",
        "signature": "pub fn utf8_is_valid(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "바이트 버퍼 전체의 UTF-8 유효성 검사 (유효=1, 무효=0)"
      },
      {
        "name": "utf8_char_count",
        "signature": "pub fn utf8_char_count(buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "유효 UTF-8 버퍼의 유니코드 문자(스칼라 값) 개수 반환 (무효 시 -1)"
      },
      {
        "name": "utf8_encode_checked",
        "signature": "pub fn utf8_encode_checked(cp: i64, out_buf: i64, pos: i64, out_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "경계 검사 UTF-8 인코더 (out_cap 초과 쓰기 원천 차단, 실패 시 -1)"
      },
      {
        "name": "utf8_encode",
        "signature": "pub fn utf8_encode(cp: i64, out_buf: i64, pos: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "유니코드 스칼라 값 cp를 out_buf[pos..]에 UTF-8 인코딩 (반환: 기록 바이트 수 1..4, 무효 시 -1)"
      }
    ],
    "signatures": [
      "pub fn utf8_decode_at(buf: i64, len: i64, pos: i64, out_cp_ptr: i64) -> i64 effects { mem }",
      "pub fn utf8_is_valid(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn utf8_char_count(buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn utf8_encode_checked(cp: i64, out_buf: i64, pos: i64, out_cap: i64) -> i64 effects { mem }",
      "pub fn utf8_encode(cp: i64, out_buf: i64, pos: i64) -> i64 effects { mem }"
    ]
  },
  "std.vec": {
    "headerNotes": [
      "동적 배열 Vec<i64>",
      "헤더 레이아웃: [0]=data, [1]=len, [2]=cap (24B), 자동 2배 확장 및 구 버퍼 mem_free"
    ],
    "effects": [
      "mem"
    ],
    "functions": [
      {
        "name": "vec_new",
        "signature": "pub fn vec_new(init_cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "리소스/컨테이너를 할당·초기화하고 핸들 반환 (실패 시 0)"
      },
      {
        "name": "vec_len",
        "signature": "pub fn vec_len(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 저장된 요소 개수 반환"
      },
      {
        "name": "vec_cap",
        "signature": "pub fn vec_cap(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "현재 할당된 최대 수용 용량 반환"
      },
      {
        "name": "vec_push",
        "signature": "pub fn vec_push(v: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소를 추가하고 갱신된 길이 또는 상태 코드 반환 (실패 시 -1)"
      },
      {
        "name": "vec_pop",
        "signature": "pub fn vec_pop(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "마지막 요소를 제거하고 반환 (비어 있으면 0)"
      },
      {
        "name": "vec_get",
        "signature": "pub fn vec_get(v: i64, idx: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 인덱스/키의 현재 값 조회"
      },
      {
        "name": "vec_try_get",
        "signature": "pub fn vec_try_get(v: i64, idx: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "모호성 없는 안전 조회: 범위 내면 out_val[0]에 저장 후 1 반환, 범위 외면 0 반환"
      },
      {
        "name": "vec_try_pop",
        "signature": "pub fn vec_try_pop(v: i64, out_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "경계 안전 조회/추출: 성공 시 out 포인터에 기록 후 1 반환, 실패/비어 있으면 0"
      },
      {
        "name": "vec_set",
        "signature": "pub fn vec_set(v: i64, idx: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "대상 슬롯/키에 값을 기록하거나 갱신 (성공 0/1, 실패 -1)"
      },
      {
        "name": "vec_free",
        "signature": "pub fn vec_free(v: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      }
    ],
    "signatures": [
      "pub fn vec_new(init_cap: i64) -> i64 effects { mem }",
      "pub fn vec_len(v: i64) -> i64 effects { mem }",
      "pub fn vec_cap(v: i64) -> i64 effects { mem }",
      "pub fn vec_push(v: i64, val: i64) -> i64 effects { mem }",
      "pub fn vec_pop(v: i64) -> i64 effects { mem }",
      "pub fn vec_get(v: i64, idx: i64) -> i64 effects { mem }",
      "pub fn vec_try_get(v: i64, idx: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn vec_try_pop(v: i64, out_val: i64) -> i64 effects { mem }",
      "pub fn vec_set(v: i64, idx: i64, val: i64) -> i64 effects { mem }",
      "pub fn vec_free(v: i64) -> i64 effects { mem }"
    ]
  },
  "dsp_ui": {
    "headerNotes": [
      "독립 오디오 DSP 커스텀 태그 패키지 (packages/synapse-dsp-ui/src) — 5종 태그(<dsp-knob>, <dsp-fader>, <dsp-meter>, <dsp-scope>, <dsp-eq>)를 ui_dom_register_tag() ABI로 등록",
      "synapse.toml [dependencies]에 dsp_ui = \"packages/synapse-dsp-ui/src\" 등록 후 use dsp_ui;로 사용"
    ],
    "effects": [
      "pure",
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "dsp_col_bg",
        "signature": "pub fn dsp_col_bg() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_surface",
        "signature": "pub fn dsp_col_surface() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_track",
        "signature": "pub fn dsp_col_track() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_dial",
        "signature": "pub fn dsp_col_dial() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_accent",
        "signature": "pub fn dsp_col_accent() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_ok",
        "signature": "pub fn dsp_col_ok() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_warn",
        "signature": "pub fn dsp_col_warn() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_clip",
        "signature": "pub fn dsp_col_clip() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_border",
        "signature": "pub fn dsp_col_border() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_border_sub",
        "signature": "pub fn dsp_col_border_sub() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_text",
        "signature": "pub fn dsp_col_text() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_col_muted",
        "signature": "pub fn dsp_col_muted() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-WebView 네이티브 UI 레이아웃·렌더링·DOM·입력·DSP 위젯 API"
      },
      {
        "name": "dsp_theme_apply",
        "signature": "pub fn dsp_theme_apply(th: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "지정된 UiTheme 인스턴스에 Vesper DSP 시맨틱 토큰과 CSS 커스텀 변수 적용"
      },
      {
        "name": "dsp_ui_register_all",
        "signature": "pub fn dsp_ui_register_all(dom: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "5종 DSP 커스텀 태그(<dsp-knob>, <dsp-fader>, <dsp-meter>, <dsp-scope>, <dsp-eq>) 일괄 등록 + Vesper DSP 다크 토큰 적용"
      },
      {
        "name": "dsp_ui_bind_ring",
        "signature": "pub fn dsp_ui_bind_ring(dom: i64, name_cstr: i64, ring_ptr: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "오디오 스레드 락프리 링버퍼(std/ring.sn)를 UI 커스텀 태그 source=\"name\" 에 바인딩"
      },
      {
        "name": "dsp_eq_measure",
        "signature": "pub fn dsp_eq_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소의 고유 폭/높이를 out_wh[0..1]에 계산"
      },
      {
        "name": "dsp_eq_paint",
        "signature": "pub fn dsp_eq_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "dsp_eq_event",
        "signature": "pub fn dsp_eq_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "입력 이벤트(마우스/키보드) 처리 후 리페인트 필요 여부(1/0) 반환"
      },
      {
        "name": "dsp_fader_measure",
        "signature": "pub fn dsp_fader_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소의 고유 폭/높이를 out_wh[0..1]에 계산"
      },
      {
        "name": "dsp_fader_paint",
        "signature": "pub fn dsp_fader_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "dsp_fader_event",
        "signature": "pub fn dsp_fader_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "입력 이벤트(마우스/키보드) 처리 후 리페인트 필요 여부(1/0) 반환"
      },
      {
        "name": "dsp_knob_drop",
        "signature": "pub fn dsp_knob_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "dsp_knob_measure",
        "signature": "pub fn dsp_knob_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소의 고유 폭/높이를 out_wh[0..1]에 계산"
      },
      {
        "name": "dsp_knob_paint",
        "signature": "pub fn dsp_knob_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "dsp_knob_event",
        "signature": "pub fn dsp_knob_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
        "effects": [
          "ffi",
          "mem"
        ],
        "doc": "입력 이벤트(마우스/키보드) 처리 후 리페인트 필요 여부(1/0) 반환"
      },
      {
        "name": "dsp_meter_pack",
        "signature": "pub fn dsp_meter_pack(l_milli: i64, r_milli: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "오디오 스레드 전용 락프리 패킹: L(0..1000) | R(0..1000) -> 64비트 1슬롯"
      },
      {
        "name": "dsp_meter_drop",
        "signature": "pub fn dsp_meter_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "dsp_meter_measure",
        "signature": "pub fn dsp_meter_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소의 고유 폭/높이를 out_wh[0..1]에 계산"
      },
      {
        "name": "dsp_meter_paint",
        "signature": "pub fn dsp_meter_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      },
      {
        "name": "dsp_scope_drop",
        "signature": "pub fn dsp_scope_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "할당된 내부 버퍼와 핸들을 안전하게 해제 (NULL 무시)"
      },
      {
        "name": "dsp_scope_measure",
        "signature": "pub fn dsp_scope_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "요소의 고유 폭/높이를 out_wh[0..1]에 계산"
      },
      {
        "name": "dsp_scope_paint",
        "signature": "pub fn dsp_scope_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Scene DisplayList에 벡터/텍스트/프리미티브 그리기 명령 기록"
      }
    ],
    "signatures": [
      "pub fn dsp_col_bg() -> i64 effects { pure }",
      "pub fn dsp_col_surface() -> i64 effects { pure }",
      "pub fn dsp_col_track() -> i64 effects { pure }",
      "pub fn dsp_col_dial() -> i64 effects { pure }",
      "pub fn dsp_col_accent() -> i64 effects { pure }",
      "pub fn dsp_col_ok() -> i64 effects { pure }",
      "pub fn dsp_col_warn() -> i64 effects { pure }",
      "pub fn dsp_col_clip() -> i64 effects { pure }",
      "pub fn dsp_col_border() -> i64 effects { pure }",
      "pub fn dsp_col_border_sub() -> i64 effects { pure }",
      "pub fn dsp_col_text() -> i64 effects { pure }",
      "pub fn dsp_col_muted() -> i64 effects { pure }",
      "pub fn dsp_theme_apply(th: i64) -> i64 effects { mem }",
      "pub fn dsp_ui_register_all(dom: i64) -> i64 effects { mem }",
      "pub fn dsp_ui_bind_ring(dom: i64, name_cstr: i64, ring_ptr: i64) -> i64 effects { mem }",
      "pub fn dsp_eq_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
      "pub fn dsp_eq_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
      "pub fn dsp_eq_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
      "pub fn dsp_fader_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
      "pub fn dsp_fader_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
      "pub fn dsp_fader_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
      "pub fn dsp_knob_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
      "pub fn dsp_knob_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
      "pub fn dsp_knob_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
      "pub fn dsp_knob_event(dom: i64, idx: i64, ev: i64, rect: i64) -> i64 effects { ffi, mem }",
      "pub fn dsp_meter_pack(l_milli: i64, r_milli: i64) -> i64 effects { pure }",
      "pub fn dsp_meter_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
      "pub fn dsp_meter_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
      "pub fn dsp_meter_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }",
      "pub fn dsp_scope_drop(dom: i64, idx: i64, st: i64) -> i64 effects { mem }",
      "pub fn dsp_scope_measure(dom: i64, idx: i64, avail_w: i64, out_wh: i64) -> i64 effects { mem }",
      "pub fn dsp_scope_paint(dom: i64, idx: i64, scene: i64, rect: i64) -> i64 effects { mem }"
    ]
  },
  "std.provide": {
    "headerNotes": [
      "Synapse Lang 0-Dep 이펙트·서비스 모킹 및 결정론적 테스트 핸들러 (std/provide.sn)",
      "- AOT 네이티브(x64/ARM64/WASM) 및 프로덕션 VM(--vm / --sandbox) 100% 동일 동작",
      "- 전역 가변 상태 0% · 스레드 안전 · 중첩 상속(prov_derive) · RAII 자동 해제(누수 0B)",
      "- 제공 핸들러: MemFs(인메모리 가상 FS), MockClock(가상 클럭), HttpLoopback(0-소켓 HTTP), Custom(0..3)"
    ],
    "effects": [
      "mem",
      "ffi",
      "pure",
      "fs_read",
      "fs_write",
      "io"
    ],
    "functions": [
      {
        "name": "memfs_new",
        "signature": "pub fn memfs_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "레이아웃 (40B = 5*8B): [0]=cap, [1]=cnt, [2]=paths_arr, [3]=datas_arr, [4]=lens_arr"
      },
      {
        "name": "memfs_free",
        "signature": "pub fn memfs_free(fs: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_free 표준 API 함수"
      },
      {
        "name": "memfs_write",
        "signature": "pub fn memfs_write(fs: i64, path: i64, buf: i64, len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_write 표준 API 함수"
      },
      {
        "name": "memfs_write_cstr",
        "signature": "pub fn memfs_write_cstr(fs: i64, path: i64, text: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_write_cstr 표준 API 함수"
      },
      {
        "name": "memfs_read",
        "signature": "pub fn memfs_read(fs: i64, path: i64, out_buf: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_read 표준 API 함수"
      },
      {
        "name": "memfs_exists",
        "signature": "pub fn memfs_exists(fs: i64, path: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_exists 표준 API 함수"
      },
      {
        "name": "memfs_delete",
        "signature": "pub fn memfs_delete(fs: i64, path: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_delete 표준 API 함수"
      },
      {
        "name": "memfs_count",
        "signature": "pub fn memfs_count(fs: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "memfs_count 표준 API 함수"
      },
      {
        "name": "clock_mock_new",
        "signature": "pub fn clock_mock_new(init_ms: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "레이아웃 (16B = 2*8B): [0]=now_ms, [1]=auto_step_ms"
      },
      {
        "name": "clock_mock_free",
        "signature": "pub fn clock_mock_free(clk: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "clock_mock_free 표준 API 함수"
      },
      {
        "name": "clock_mock_set",
        "signature": "pub fn clock_mock_set(clk: i64, ms: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "clock_mock_set 표준 API 함수"
      },
      {
        "name": "clock_mock_advance",
        "signature": "pub fn clock_mock_advance(clk: i64, delta_ms: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "clock_mock_advance 표준 API 함수"
      },
      {
        "name": "clock_mock_set_auto_step",
        "signature": "pub fn clock_mock_set_auto_step(clk: i64, step_ms: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "clock_mock_set_auto_step 표준 API 함수"
      },
      {
        "name": "clock_mock_now",
        "signature": "pub fn clock_mock_now(clk: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "clock_mock_now 표준 API 함수"
      },
      {
        "name": "loopback_new",
        "signature": "pub fn loopback_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "레이아웃 (32B = 4*8B): [0]=cap, [1]=cnt, [2]=paths_arr, [3]=handlers_arr · 핸들러 시그니처: fn(path: i64, out_buf: i64, out_cap: i64) -> i64 (응답 바이트 수, <0이면 오류)"
      },
      {
        "name": "loopback_free",
        "signature": "pub fn loopback_free(lb: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "loopback_free 표준 API 함수"
      },
      {
        "name": "loopback_register",
        "signature": "pub fn loopback_register(lb: i64, path: i64, handler_fn: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "loopback_register 표준 API 함수"
      },
      {
        "name": "loopback_register_method",
        "signature": "pub fn loopback_register_method(lb: i64, method: i64, path: i64, handler_fn: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "loopback_register_method 표준 API 함수"
      },
      {
        "name": "loopback_call",
        "signature": "pub fn loopback_call(lb: i64, path: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "loopback_call 표준 API 함수"
      },
      {
        "name": "prov_live",
        "signature": "pub fn prov_live() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "5: fs_calls 6: clock_calls 7: http_calls · 8..11: custom_slot[0..3]"
      },
      {
        "name": "prov_new",
        "signature": "pub fn prov_new() -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_new 표준 API 함수"
      },
      {
        "name": "prov_derive",
        "signature": "pub fn prov_derive(parent: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "부모 Provider의 핸들러를 상속(비소유)하여 특정 서비스만 오버라이드하는 중첩 컨텍스트 생성"
      },
      {
        "name": "prov_set_memfs",
        "signature": "pub fn prov_set_memfs(p: i64, fs: i64, owned: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_set_memfs 표준 API 함수"
      },
      {
        "name": "prov_set_clock",
        "signature": "pub fn prov_set_clock(p: i64, clk: i64, owned: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_set_clock 표준 API 함수"
      },
      {
        "name": "prov_set_http",
        "signature": "pub fn prov_set_http(p: i64, lb: i64, owned: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_set_http 표준 API 함수"
      },
      {
        "name": "prov_set_custom",
        "signature": "pub fn prov_set_custom(p: i64, slot: i64, handler: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_set_custom 표준 API 함수"
      },
      {
        "name": "prov_get_memfs",
        "signature": "pub fn prov_get_memfs(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_get_memfs 표준 API 함수"
      },
      {
        "name": "prov_get_clock",
        "signature": "pub fn prov_get_clock(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_get_clock 표준 API 함수"
      },
      {
        "name": "prov_get_http",
        "signature": "pub fn prov_get_http(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_get_http 표준 API 함수"
      },
      {
        "name": "prov_get_custom",
        "signature": "pub fn prov_get_custom(p: i64, slot: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_get_custom 표준 API 함수"
      },
      {
        "name": "prov_drop",
        "signature": "pub fn prov_drop(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_drop 표준 API 함수"
      },
      {
        "name": "prov_set_strict_sandbox",
        "signature": "pub fn prov_set_strict_sandbox(p: i64, on: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_set_strict_sandbox 표준 API 함수"
      },
      {
        "name": "svc_fs_read",
        "signature": "pub fn svc_fs_read(p: i64, path: i64, out_buf: i64, max_len: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "svc_fs_read 표준 API 함수"
      },
      {
        "name": "svc_fs_write",
        "signature": "pub fn svc_fs_write(p: i64, path: i64, buf: i64, len: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "svc_fs_write 표준 API 함수"
      },
      {
        "name": "svc_fs_exists",
        "signature": "pub fn svc_fs_exists(p: i64, path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "svc_fs_exists 표준 API 함수"
      },
      {
        "name": "svc_time_ms",
        "signature": "pub fn svc_time_ms(p: i64) -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "svc_time_ms 표준 API 함수"
      },
      {
        "name": "prov_set_http_live_hook",
        "signature": "pub fn prov_set_http_live_hook(p: i64, live_fn: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "Live HTTP 폴백 훅 주입 (Custom 슬롯 3에 fn(path, out_buf, out_cap)->i64 등록, 순환 의존 0)"
      },
      {
        "name": "svc_http_get",
        "signature": "pub fn svc_http_get(p: i64, path: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "svc_http_get 표준 API 함수"
      },
      {
        "name": "svc_http_post",
        "signature": "pub fn svc_http_post(p: i64, path: i64, body: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "POST 요청 루프백 (핸들러 시그니처: fn(body: i64, out_buf: i64, out_cap: i64) -> i64)"
      },
      {
        "name": "prov_stats_fs_calls",
        "signature": "pub fn prov_stats_fs_calls(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_stats_fs_calls 표준 API 함수"
      },
      {
        "name": "prov_stats_clock_calls",
        "signature": "pub fn prov_stats_clock_calls(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_stats_clock_calls 표준 API 함수"
      },
      {
        "name": "prov_stats_http_calls",
        "signature": "pub fn prov_stats_http_calls(p: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prov_stats_http_calls 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn memfs_new() -> i64 effects { mem }",
      "pub fn memfs_free(fs: i64) -> i64 effects { mem }",
      "pub fn memfs_write(fs: i64, path: i64, buf: i64, len: i64) -> i64 effects { mem }",
      "pub fn memfs_write_cstr(fs: i64, path: i64, text: i64) -> i64 effects { mem }",
      "pub fn memfs_read(fs: i64, path: i64, out_buf: i64, max_len: i64) -> i64 effects { mem }",
      "pub fn memfs_exists(fs: i64, path: i64) -> i64 effects { mem }",
      "pub fn memfs_delete(fs: i64, path: i64) -> i64 effects { mem }",
      "pub fn memfs_count(fs: i64) -> i64 effects { mem }",
      "pub fn clock_mock_new(init_ms: i64) -> i64 effects { mem }",
      "pub fn clock_mock_free(clk: i64) -> i64 effects { mem }",
      "pub fn clock_mock_set(clk: i64, ms: i64) -> i64 effects { mem }",
      "pub fn clock_mock_advance(clk: i64, delta_ms: i64) -> i64 effects { mem }",
      "pub fn clock_mock_set_auto_step(clk: i64, step_ms: i64) -> i64 effects { mem }",
      "pub fn clock_mock_now(clk: i64) -> i64 effects { mem }",
      "pub fn loopback_new() -> i64 effects { mem }",
      "pub fn loopback_free(lb: i64) -> i64 effects { mem }",
      "pub fn loopback_register(lb: i64, path: i64, handler_fn: i64) -> i64 effects { mem }",
      "pub fn loopback_register_method(lb: i64, method: i64, path: i64, handler_fn: i64) -> i64 effects { mem }",
      "pub fn loopback_call(lb: i64, path: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
      "pub fn prov_live() -> i64 effects { pure }",
      "pub fn prov_new() -> i64 effects { mem }",
      "pub fn prov_derive(parent: i64) -> i64 effects { mem }",
      "pub fn prov_set_memfs(p: i64, fs: i64, owned: i64) -> i64 effects { mem }",
      "pub fn prov_set_clock(p: i64, clk: i64, owned: i64) -> i64 effects { mem }",
      "pub fn prov_set_http(p: i64, lb: i64, owned: i64) -> i64 effects { mem }",
      "pub fn prov_set_custom(p: i64, slot: i64, handler: i64) -> i64 effects { mem }",
      "pub fn prov_get_memfs(p: i64) -> i64 effects { mem }",
      "pub fn prov_get_clock(p: i64) -> i64 effects { mem }",
      "pub fn prov_get_http(p: i64) -> i64 effects { mem }",
      "pub fn prov_get_custom(p: i64, slot: i64) -> i64 effects { mem }",
      "pub fn prov_drop(p: i64) -> i64 effects { mem }",
      "pub fn prov_set_strict_sandbox(p: i64, on: i64) -> i64 effects { mem }",
      "pub fn svc_fs_read(p: i64, path: i64, out_buf: i64, max_len: i64) -> i64 effects { fs_read, mem }",
      "pub fn svc_fs_write(p: i64, path: i64, buf: i64, len: i64) -> i64 effects { fs_write, mem }",
      "pub fn svc_fs_exists(p: i64, path: i64) -> i64 effects { fs_read, mem }",
      "pub fn svc_time_ms(p: i64) -> i64 effects { io, mem }",
      "pub fn prov_set_http_live_hook(p: i64, live_fn: i64) -> i64 effects { mem }",
      "pub fn svc_http_get(p: i64, path: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
      "pub fn svc_http_post(p: i64, path: i64, body: i64, out_buf: i64, out_cap: i64) -> i64 effects { mem, ffi }",
      "pub fn prov_stats_fs_calls(p: i64) -> i64 effects { mem }",
      "pub fn prov_stats_clock_calls(p: i64) -> i64 effects { mem }",
      "pub fn prov_stats_http_calls(p: i64) -> i64 effects { mem }"
    ]
  },
  "std.prop": {
    "headerNotes": [
      "Synapse Lang 0-Dep 자동 축소(Shrinking) Property-Based Testing & CEGAR 경계 힌트 (std/prop.sn)",
      "- SplitMix64 결정론적 PropTape (AOT 네이티브 및 Production VM --vm 100% 동일 시퀀스)",
      "- 이진 + 경계 자동 축소(Shrinking): 실패 입력을 최소 반례로 자동 축소 (예: 535 -> 1)",
      "- CEGAR(Counterexample-Guided) 경계 쌍(near_pass, min_fail) 자동 추출 및 --replay 재현 명령 출력"
    ],
    "effects": [
      "mem",
      "io",
      "ffi"
    ],
    "functions": [
      {
        "name": "prop_tape_new",
        "signature": "pub fn prop_tape_new(seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "3: override_idx 4: override_val 5: first_val · 6: first_lo 7: first_hi 8: init_seed"
      },
      {
        "name": "prop_tape_free",
        "signature": "pub fn prop_tape_free(t: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_tape_free 표준 API 함수"
      },
      {
        "name": "prop_tape_reset",
        "signature": "pub fn prop_tape_reset(t: i64, seed: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_tape_reset 표준 API 함수"
      },
      {
        "name": "prop_tape_set_override",
        "signature": "pub fn prop_tape_set_override(t: i64, idx: i64, val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_tape_set_override 표준 API 함수"
      },
      {
        "name": "prop_next_u64",
        "signature": "pub fn prop_next_u64(t: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_next_u64 표준 API 함수"
      },
      {
        "name": "prop_i64",
        "signature": "pub fn prop_i64(t: i64, lo: i64, hi: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "[lo, hi] 범위의 결정론적 정수 생성 (첫 번째 추출값 자동 기록 -> 실패 시 이진 축소 지원!)"
      },
      {
        "name": "prop_u64",
        "signature": "pub fn prop_u64(t: i64, max_val: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_u64 표준 API 함수"
      },
      {
        "name": "prop_bool",
        "signature": "pub fn prop_bool(t: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "prop_bool 표준 API 함수"
      },
      {
        "name": "prop_bytes",
        "signature": "pub fn prop_bytes(t: i64, out_buf: i64, min_len: i64, max_len: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "결정론적 바이트 시퀀스 생성기: [min_len, max_len] 길이의 랜덤 바이트를 out_buf에 채우고 실제 길이 반환"
      },
      {
        "name": "prop_cegar_hint",
        "signature": "pub fn prop_cegar_hint(near_pass: i64, min_fail: i64, has_pass: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "CEGAR 경계 쌍(near_pass, min_fail)으로부터 `requires` 후보 제약 문자열을 out_buf에 생성하고 길이 반환"
      },
      {
        "name": "prop_print_cegar_report",
        "signature": "pub fn prop_print_cegar_report(name: i64, seed: i64, raw_fail: i64, min_fail: i64, near_pass: i64, has_pass: i64) -> i64 effects { io, mem }",
        "effects": [
          "io",
          "mem"
        ],
        "doc": "prop_print_cegar_report 표준 API 함수"
      },
      {
        "name": "prop_check_i64",
        "signature": "pub fn prop_check_i64(pred_fn: i64, seed: i64, cases_in: i64, lo: i64, hi: i64, out_res5: i64) -> i64 effects { mem, ffi }",
        "effects": [
          "mem",
          "ffi"
        ],
        "doc": "pred_fn: fn(x: i64) -> i64 (0=통과, 0이 아니면 실패) · out_res5 (40B): [0]=failed(0|1), [1]=raw_fail, [2]=min_fail, [3]=near_pass, [4]=has_pass"
      },
      {
        "name": "prop_run_tape_fn",
        "signature": "pub fn prop_run_tape_fn(prop_fn: i64, name: i64, seed_base: i64, cases_in: i64) -> i64 effects { io, mem, ffi }",
        "effects": [
          "io",
          "mem",
          "ffi"
        ],
        "doc": "prop_run_tape_fn 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn prop_tape_new(seed: i64) -> i64 effects { mem }",
      "pub fn prop_tape_free(t: i64) -> i64 effects { mem }",
      "pub fn prop_tape_reset(t: i64, seed: i64) -> i64 effects { mem }",
      "pub fn prop_tape_set_override(t: i64, idx: i64, val: i64) -> i64 effects { mem }",
      "pub fn prop_next_u64(t: i64) -> i64 effects { mem }",
      "pub fn prop_i64(t: i64, lo: i64, hi: i64) -> i64 effects { mem }",
      "pub fn prop_u64(t: i64, max_val: i64) -> i64 effects { mem }",
      "pub fn prop_bool(t: i64) -> i64 effects { mem }",
      "pub fn prop_bytes(t: i64, out_buf: i64, min_len: i64, max_len: i64) -> i64 effects { mem }",
      "pub fn prop_cegar_hint(near_pass: i64, min_fail: i64, has_pass: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
      "pub fn prop_print_cegar_report(name: i64, seed: i64, raw_fail: i64, min_fail: i64, near_pass: i64, has_pass: i64) -> i64 effects { io, mem }",
      "pub fn prop_check_i64(pred_fn: i64, seed: i64, cases_in: i64, lo: i64, hi: i64, out_res5: i64) -> i64 effects { mem, ffi }",
      "pub fn prop_run_tape_fn(prop_fn: i64, name: i64, seed_base: i64, cases_in: i64) -> i64 effects { io, mem, ffi }"
    ]
  },
  "std.snn_mx": {
    "headerNotes": [
      "Synapse Lang 0-Dep OCP MX 16-뉴런 블록 양자화 + 2-Bit 8-State 광역 위상 코드북 + Top-1 Spiking MoE + O(1) ALIF (std/snn_mx.sn)",
      "- 16개 8-State 가중치([-7,-5,-3,-1,+1,+3,+5,+7]) + 블록 공유 지수(shift_exp: i8) + decay_shift를 단 1개 64비트 워드(8B)에 패킹!",
      "- Zero-MAC: 곱셈기 없이 비트 시프트와 조건부 가산만으로 ALIF 막전위 업데이트",
      "- O(1) Zero-KV Memory: 시퀀스 길이 T가 무한히 증가해도 동적 할당 0회, 메모리 증가 0바이트"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "mx_block_size",
        "signature": "pub fn mx_block_size() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "- O(1) Zero-KV Memory: 시퀀스 길이 T가 무한히 증가해도 동적 할당 0회, 메모리 증가 0바이트 · - Top-1 Spiking MoE: 선택된 단 1명의 전문가만 활성화하고 나머지 전문가는 연산 완전 스킵"
      },
      {
        "name": "mx_state8_to_weight",
        "signature": "pub fn mx_state8_to_weight(idx: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "bank == 0 (inner): code2 0..3 -> [-3, -1, +1, +3] · bank == 1 (outer): code2 0..3 -> [-7, -5, +5, +7]"
      },
      {
        "name": "mx_weight_to_state8",
        "signature": "pub fn mx_weight_to_state8(w: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_weight_to_state8 표준 API 함수"
      },
      {
        "name": "mx_code2_decode",
        "signature": "pub fn mx_code2_decode(code2: i64, bank: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_code2_decode 표준 API 함수"
      },
      {
        "name": "mx_pack4_u8",
        "signature": "pub fn mx_pack4_u8(c0: i64, c1: i64, c2: i64, c3: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "4개 2-bit 코드를 1바이트에 초고밀도 패킹 (4 weights / byte)"
      },
      {
        "name": "mx_unpack4_u8",
        "signature": "pub fn mx_unpack4_u8(packed: i64, lane: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_unpack4_u8 표준 API 함수"
      },
      {
        "name": "mx_block_pack",
        "signature": "pub fn mx_block_pack(weights16: i64, shift_exp: i64, decay_shift: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "[48..55] : biased shift_exp (raw - 128 in [-8..+8]) · [56..63] : decay_shift (0..15)"
      },
      {
        "name": "mx_block_unpack_weight",
        "signature": "pub fn mx_block_unpack_weight(blk: i64, lane: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_block_unpack_weight 표준 API 함수"
      },
      {
        "name": "mx_block_shift_exp",
        "signature": "pub fn mx_block_shift_exp(blk: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_block_shift_exp 표준 API 함수"
      },
      {
        "name": "mx_block_decay_shift",
        "signature": "pub fn mx_block_decay_shift(blk: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_block_decay_shift 표준 API 함수"
      },
      {
        "name": "mx_shift_scale",
        "signature": "pub fn mx_shift_scale(val: i64, shift_exp: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "부호 안전 산술 시프트 스케일링 (Zero-MAC: 곱셈기 0회!)"
      },
      {
        "name": "mx_block_dot_spikes",
        "signature": "pub fn mx_block_dot_spikes(blk: i64, spike_mask16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Zero-MAC 스파이크 내적: 입력 스파이크 비트마스크에서 1인 뉴런만 시프트 가산"
      },
      {
        "name": "mx_alif_new",
        "signature": "pub fn mx_alif_new(base_thresh: i64, decay_shift: i64, adapt_inc: i64, adapt_decay: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "[0]=v_arr(128B) [1]=a_arr(128B) [2]=base_thresh [3]=decay_shift · [4]=adapt_inc [5]=adapt_decay [6]=steps_done [7]=total_spikes"
      },
      {
        "name": "mx_alif_step_block",
        "signature": "pub fn mx_alif_step_block(layer: i64, blk: i64, in_spike_mask16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_alif_step_block 표준 API 함수"
      },
      {
        "name": "mx_alif_steps",
        "signature": "pub fn mx_alif_steps(layer: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_alif_steps 표준 API 함수"
      },
      {
        "name": "mx_alif_total_spikes",
        "signature": "pub fn mx_alif_total_spikes(layer: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_alif_total_spikes 표준 API 함수"
      },
      {
        "name": "mx_alif_mem_bytes",
        "signature": "pub fn mx_alif_mem_bytes(layer: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mx_alif_mem_bytes 표준 API 함수"
      },
      {
        "name": "mx_alif_free",
        "signature": "pub fn mx_alif_free(layer: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_alif_free 표준 API 함수"
      },
      {
        "name": "mx_moe_new",
        "signature": "pub fn mx_moe_new(n_experts: i64, base_thresh: i64, decay_shift: i64, adapt_inc: i64, adapt_decay: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "레이아웃 (56B): [0]=n_exp, [1]=gate_blks(128B), [2]=exp_blks(128B), [3]=alif_layers(128B), · [4]=total_steps, [5]=skipped_experts, [6]=last_expert"
      },
      {
        "name": "mx_moe_set_expert",
        "signature": "pub fn mx_moe_set_expert(moe: i64, eid: i64, gate_blk: i64, expert_blk: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_set_expert 표준 API 함수"
      },
      {
        "name": "mx_moe_route_top1",
        "signature": "pub fn mx_moe_route_top1(moe: i64, in_spike_mask16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_route_top1 표준 API 함수"
      },
      {
        "name": "mx_moe_step",
        "signature": "pub fn mx_moe_step(moe: i64, in_spike_mask16: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_step 표준 API 함수"
      },
      {
        "name": "mx_moe_last_expert",
        "signature": "pub fn mx_moe_last_expert(moe: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_last_expert 표준 API 함수"
      },
      {
        "name": "mx_moe_skipped_experts",
        "signature": "pub fn mx_moe_skipped_experts(moe: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_skipped_experts 표준 API 함수"
      },
      {
        "name": "mx_moe_free",
        "signature": "pub fn mx_moe_free(moe: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "mx_moe_free 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn mx_block_size() -> i64 effects { pure }",
      "pub fn mx_state8_to_weight(idx: i64) -> i64 effects { pure }",
      "pub fn mx_weight_to_state8(w: i64) -> i64 effects { pure }",
      "pub fn mx_code2_decode(code2: i64, bank: i64) -> i64 effects { pure }",
      "pub fn mx_pack4_u8(c0: i64, c1: i64, c2: i64, c3: i64) -> i64 effects { pure }",
      "pub fn mx_unpack4_u8(packed: i64, lane: i64) -> i64 effects { pure }",
      "pub fn mx_block_pack(weights16: i64, shift_exp: i64, decay_shift: i64) -> i64 effects { mem }",
      "pub fn mx_block_unpack_weight(blk: i64, lane: i64) -> i64 effects { pure }",
      "pub fn mx_block_shift_exp(blk: i64) -> i64 effects { pure }",
      "pub fn mx_block_decay_shift(blk: i64) -> i64 effects { pure }",
      "pub fn mx_shift_scale(val: i64, shift_exp: i64) -> i64 effects { pure }",
      "pub fn mx_block_dot_spikes(blk: i64, spike_mask16: i64) -> i64 effects { pure }",
      "pub fn mx_alif_new(base_thresh: i64, decay_shift: i64, adapt_inc: i64, adapt_decay: i64) -> i64 effects { mem }",
      "pub fn mx_alif_step_block(layer: i64, blk: i64, in_spike_mask16: i64) -> i64 effects { mem }",
      "pub fn mx_alif_steps(layer: i64) -> i64 effects { mem }",
      "pub fn mx_alif_total_spikes(layer: i64) -> i64 effects { mem }",
      "pub fn mx_alif_mem_bytes(layer: i64) -> i64 effects { pure }",
      "pub fn mx_alif_free(layer: i64) -> i64 effects { mem }",
      "pub fn mx_moe_new(n_experts: i64, base_thresh: i64, decay_shift: i64, adapt_inc: i64, adapt_decay: i64) -> i64 effects { mem }",
      "pub fn mx_moe_set_expert(moe: i64, eid: i64, gate_blk: i64, expert_blk: i64) -> i64 effects { mem }",
      "pub fn mx_moe_route_top1(moe: i64, in_spike_mask16: i64) -> i64 effects { mem }",
      "pub fn mx_moe_step(moe: i64, in_spike_mask16: i64) -> i64 effects { mem }",
      "pub fn mx_moe_last_expert(moe: i64) -> i64 effects { mem }",
      "pub fn mx_moe_skipped_experts(moe: i64) -> i64 effects { mem }",
      "pub fn mx_moe_free(moe: i64) -> i64 effects { mem }"
    ]
  },
  "std.algebra": {
    "headerNotes": [
      "Synapse Lang 0-Dep 통일 대수 스펙트럼 엔진 (std/algebra.sn)",
      "- 1) 사영 동차 유리수 ProjRat [N : D] (0-alloc 64-bit 패킹, 0-나눗셈 무한대 [1:0] 크래시 0%)",
      "- 2) 복소 고정소수점 회전 CxQ16 (0-alloc 64-bit Q16.16 패킹, 무오차 90° 회전)",
      "- 3) 모듈러 환 Z_n (가감승, 고속 거듭제곱, 확장 유클리드 역원)"
    ],
    "effects": [
      "pure",
      "mem"
    ],
    "functions": [
      {
        "name": "cx_q16_one",
        "signature": "pub fn cx_q16_one() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_q16_one 표준 API 함수"
      },
      {
        "name": "cx_q16_cos45",
        "signature": "pub fn cx_q16_cos45() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_q16_cos45 표준 API 함수"
      },
      {
        "name": "trop_inf",
        "signature": "pub fn trop_inf() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "trop_inf 표준 API 함수"
      },
      {
        "name": "alg_gcd",
        "signature": "pub fn alg_gcd(a_in: i64, b_in: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "alg_gcd 표준 API 함수"
      },
      {
        "name": "proj_inf",
        "signature": "pub fn proj_inf() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "[1 : 0] = 사영 무한대(Infinity, 1/0 == -1/0) · [N : D] = D > 0, gcd(|N|, D) == 1"
      },
      {
        "name": "proj_indet",
        "signature": "pub fn proj_indet() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_indet 표준 API 함수"
      },
      {
        "name": "proj_zero",
        "signature": "pub fn proj_zero() -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_zero 표준 API 함수"
      },
      {
        "name": "proj_new",
        "signature": "pub fn proj_new(n_in: i64, d_in: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_new 표준 API 함수"
      },
      {
        "name": "proj_num",
        "signature": "pub fn proj_num(r: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_num 표준 API 함수"
      },
      {
        "name": "proj_den",
        "signature": "pub fn proj_den(r: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_den 표준 API 함수"
      },
      {
        "name": "proj_is_inf",
        "signature": "pub fn proj_is_inf(r: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_is_inf 표준 API 함수"
      },
      {
        "name": "proj_is_indet",
        "signature": "pub fn proj_is_indet(r: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_is_indet 표준 API 함수"
      },
      {
        "name": "proj_add",
        "signature": "pub fn proj_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_add 표준 API 함수"
      },
      {
        "name": "proj_sub",
        "signature": "pub fn proj_sub(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_sub 표준 API 함수"
      },
      {
        "name": "proj_mul",
        "signature": "pub fn proj_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_mul 표준 API 함수"
      },
      {
        "name": "proj_div",
        "signature": "pub fn proj_div(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "0으로 나누어도 절대 트랩되지 않음: [n:d] / [0:1] == [n:0] -> proj_inf()!"
      },
      {
        "name": "proj_inv",
        "signature": "pub fn proj_inv(a: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_inv 표준 API 함수"
      },
      {
        "name": "proj_eq",
        "signature": "pub fn proj_eq(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "proj_eq 표준 API 함수"
      },
      {
        "name": "cx_new",
        "signature": "pub fn cx_new(re_q16: i64, im_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_new 표준 API 함수"
      },
      {
        "name": "cx_re",
        "signature": "pub fn cx_re(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_re 표준 API 함수"
      },
      {
        "name": "cx_im",
        "signature": "pub fn cx_im(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_im 표준 API 함수"
      },
      {
        "name": "cx_add",
        "signature": "pub fn cx_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_add 표준 API 함수"
      },
      {
        "name": "cx_sub",
        "signature": "pub fn cx_sub(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_sub 표준 API 함수"
      },
      {
        "name": "cx_mul",
        "signature": "pub fn cx_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_mul 표준 API 함수"
      },
      {
        "name": "cx_conj",
        "signature": "pub fn cx_conj(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_conj 표준 API 함수"
      },
      {
        "name": "cx_norm2_q16",
        "signature": "pub fn cx_norm2_q16(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "cx_norm2_q16 표준 API 함수"
      },
      {
        "name": "cx_rot90",
        "signature": "pub fn cx_rot90(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "정확한 90도 반시계 회전 (z * i = (-im, re), 반올림 오차 0!)"
      },
      {
        "name": "cx_rot45",
        "signature": "pub fn cx_rot45(z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "45도 반시계 회전"
      },
      {
        "name": "mod_norm",
        "signature": "pub fn mod_norm(a: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mod_norm 표준 API 함수"
      },
      {
        "name": "mod_add",
        "signature": "pub fn mod_add(a: i64, b: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mod_add 표준 API 함수"
      },
      {
        "name": "mod_sub",
        "signature": "pub fn mod_sub(a: i64, b: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mod_sub 표준 API 함수"
      },
      {
        "name": "mod_mul",
        "signature": "pub fn mod_mul(a: i64, b: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mod_mul 표준 API 함수"
      },
      {
        "name": "mod_pow",
        "signature": "pub fn mod_pow(base: i64, exp: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "mod_pow 표준 API 함수"
      },
      {
        "name": "mod_inv",
        "signature": "pub fn mod_inv(a: i64, m: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "확장 유클리드 역원 (gcd(a, m) != 1이면 -1 반환)"
      },
      {
        "name": "trop_add",
        "signature": "pub fn trop_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "trop_add 표준 API 함수"
      },
      {
        "name": "trop_mul",
        "signature": "pub fn trop_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "trop_mul 표준 API 함수"
      },
      {
        "name": "trop_mat_mul",
        "signature": "pub fn trop_mat_mul(a: i64, b: i64, out: i64, n: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "N x N 트로피컬 행렬곱: out[i*n + j] = min_k (a[i*n + k] + b[k*n + j])"
      },
      {
        "name": "trop_shortest_paths",
        "signature": "pub fn trop_shortest_paths(adj: i64, dist_out: i64, n: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "모든 쌍 최단 경로 (트로피컬 폐포 / Floyd-Warshall)"
      },
      {
        "name": "alg_tzcnt",
        "signature": "pub fn alg_tzcnt(x_in: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "alg_tzcnt 표준 API 함수"
      },
      {
        "name": "padic_val_2",
        "signature": "pub fn padic_val_2(x: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "padic_val_2 표준 API 함수"
      },
      {
        "name": "padic_dist_2_exp",
        "signature": "pub fn padic_dist_2_exp(x: i64, y: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "2-진 초거리 지수: v_2(x ^ y) (클수록 가까움, 동일 시 64; 실제 초거리 = 2^(-exp))"
      },
      {
        "name": "padic_val_p",
        "signature": "pub fn padic_val_p(x_in: i64, p: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "임의 소수 p에 대한 p-진 부치 v_p(x) (0이면 64)"
      },
      {
        "name": "padic_ultrametric_holds",
        "signature": "pub fn padic_ultrametric_holds(x: i64, y: i64, z: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "초거리 강삼각부등식 검증: v_2(x^z) >= min(v_2(x^y), v_2(y^z))"
      },
      {
        "name": "dual_new",
        "signature": "pub fn dual_new(val_q16: i64, deriv_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "dual_new 표준 API 함수"
      },
      {
        "name": "dual_val",
        "signature": "pub fn dual_val(d: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "dual_val 표준 API 함수"
      },
      {
        "name": "dual_deriv",
        "signature": "pub fn dual_deriv(d: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "dual_deriv 표준 API 함수"
      },
      {
        "name": "dual_add",
        "signature": "pub fn dual_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "dual_add 표준 API 함수"
      },
      {
        "name": "dual_sub",
        "signature": "pub fn dual_sub(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "dual_sub 표준 API 함수"
      },
      {
        "name": "dual_mul",
        "signature": "pub fn dual_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "(u + u'e)(v + v'e) = uv + (u'v + uv')e"
      },
      {
        "name": "dual_div",
        "signature": "pub fn dual_div(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "(u + u'e)/(v + v'e) = (u/v) + ((u'v - uv') / v^2)e (v==0 안전 폴백 0)"
      },
      {
        "name": "iv_new",
        "signature": "pub fn iv_new(lo_q16: i64, hi_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_new 표준 API 함수"
      },
      {
        "name": "iv_lo",
        "signature": "pub fn iv_lo(iv: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_lo 표준 API 함수"
      },
      {
        "name": "iv_hi",
        "signature": "pub fn iv_hi(iv: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_hi 표준 API 함수"
      },
      {
        "name": "iv_add",
        "signature": "pub fn iv_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_add 표준 API 함수"
      },
      {
        "name": "iv_sub",
        "signature": "pub fn iv_sub(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_sub 표준 API 함수"
      },
      {
        "name": "iv_mul",
        "signature": "pub fn iv_mul(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_mul 표준 API 함수"
      },
      {
        "name": "iv_contains",
        "signature": "pub fn iv_contains(iv: i64, x_q16: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_contains 표준 API 함수"
      },
      {
        "name": "iv_width",
        "signature": "pub fn iv_width(iv: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "iv_width 표준 API 함수"
      },
      {
        "name": "gf256_add",
        "signature": "pub fn gf256_add(a: i64, b: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "gf256_add 표준 API 함수"
      },
      {
        "name": "gf256_mul",
        "signature": "pub fn gf256_mul(a_in: i64, b_in: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "gf256_mul 표준 API 함수"
      },
      {
        "name": "gf256_pow",
        "signature": "pub fn gf256_pow(base: i64, exp: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "gf256_pow 표준 API 함수"
      },
      {
        "name": "gf256_inv",
        "signature": "pub fn gf256_inv(a: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "페르마 소정리: GF(2^8)에서 a^(-1) = a^254 (a==0이면 0 반환)"
      }
    ],
    "signatures": [
      "pub fn cx_q16_one() -> i64 effects { pure }",
      "pub fn cx_q16_cos45() -> i64 effects { pure }",
      "pub fn trop_inf() -> i64 effects { pure }",
      "pub fn alg_gcd(a_in: i64, b_in: i64) -> i64 effects { pure }",
      "pub fn proj_inf() -> i64 effects { pure }",
      "pub fn proj_indet() -> i64 effects { pure }",
      "pub fn proj_zero() -> i64 effects { pure }",
      "pub fn proj_new(n_in: i64, d_in: i64) -> i64 effects { pure }",
      "pub fn proj_num(r: i64) -> i64 effects { pure }",
      "pub fn proj_den(r: i64) -> i64 effects { pure }",
      "pub fn proj_is_inf(r: i64) -> i64 effects { pure }",
      "pub fn proj_is_indet(r: i64) -> i64 effects { pure }",
      "pub fn proj_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn proj_sub(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn proj_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn proj_div(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn proj_inv(a: i64) -> i64 effects { pure }",
      "pub fn proj_eq(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn cx_new(re_q16: i64, im_q16: i64) -> i64 effects { pure }",
      "pub fn cx_re(z: i64) -> i64 effects { pure }",
      "pub fn cx_im(z: i64) -> i64 effects { pure }",
      "pub fn cx_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn cx_sub(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn cx_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn cx_conj(z: i64) -> i64 effects { pure }",
      "pub fn cx_norm2_q16(z: i64) -> i64 effects { pure }",
      "pub fn cx_rot90(z: i64) -> i64 effects { pure }",
      "pub fn cx_rot45(z: i64) -> i64 effects { pure }",
      "pub fn mod_norm(a: i64, m: i64) -> i64 effects { pure }",
      "pub fn mod_add(a: i64, b: i64, m: i64) -> i64 effects { pure }",
      "pub fn mod_sub(a: i64, b: i64, m: i64) -> i64 effects { pure }",
      "pub fn mod_mul(a: i64, b: i64, m: i64) -> i64 effects { pure }",
      "pub fn mod_pow(base: i64, exp: i64, m: i64) -> i64 effects { pure }",
      "pub fn mod_inv(a: i64, m: i64) -> i64 effects { pure }",
      "pub fn trop_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn trop_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn trop_mat_mul(a: i64, b: i64, out: i64, n: i64) -> i64 effects { mem }",
      "pub fn trop_shortest_paths(adj: i64, dist_out: i64, n: i64) -> i64 effects { mem }",
      "pub fn alg_tzcnt(x_in: i64) -> i64 effects { pure }",
      "pub fn padic_val_2(x: i64) -> i64 effects { pure }",
      "pub fn padic_dist_2_exp(x: i64, y: i64) -> i64 effects { pure }",
      "pub fn padic_val_p(x_in: i64, p: i64) -> i64 effects { pure }",
      "pub fn padic_ultrametric_holds(x: i64, y: i64, z: i64) -> i64 effects { pure }",
      "pub fn dual_new(val_q16: i64, deriv_q16: i64) -> i64 effects { pure }",
      "pub fn dual_val(d: i64) -> i64 effects { pure }",
      "pub fn dual_deriv(d: i64) -> i64 effects { pure }",
      "pub fn dual_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn dual_sub(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn dual_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn dual_div(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn iv_new(lo_q16: i64, hi_q16: i64) -> i64 effects { pure }",
      "pub fn iv_lo(iv: i64) -> i64 effects { pure }",
      "pub fn iv_hi(iv: i64) -> i64 effects { pure }",
      "pub fn iv_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn iv_sub(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn iv_mul(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn iv_contains(iv: i64, x_q16: i64) -> i64 effects { pure }",
      "pub fn iv_width(iv: i64) -> i64 effects { pure }",
      "pub fn gf256_add(a: i64, b: i64) -> i64 effects { pure }",
      "pub fn gf256_mul(a_in: i64, b_in: i64) -> i64 effects { pure }",
      "pub fn gf256_pow(base: i64, exp: i64) -> i64 effects { pure }",
      "pub fn gf256_inv(a: i64) -> i64 effects { pure }"
    ]
  },
  "std.snn_stream": {
    "headerNotes": [
      "Synapse Lang 0-Dep 실시간 시계열 스파이크 이상 탐지 + 로컬 STDP 드리프트 적응 + 인과 규칙 영속화 (std/snn_stream.sn)",
      "- 시간축 Rate / Latency 스파이크 인코더",
      "- Zero-MAC ALIF + 로컬 STDP 자율 드리프트 적응 (< 10 us/샘플, 스텝당 동적 할당 0회!)",
      "- FNV-64 무결성 검증 포함 Causal Rule 바이너리 영속화 & 즉각 복원"
    ],
    "effects": [
      "pure",
      "mem",
      "fs_write",
      "fs_read"
    ],
    "functions": [
      {
        "name": "stream_encode_rate",
        "signature": "pub fn stream_encode_rate(val: i64, min_v: i64, max_v: i64, window_bits: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Rate Encoding: [min_v, max_v] 구간 값을 균일 분산된 window_bits(1..60) 스파이크 비트열로 변환"
      },
      {
        "name": "stream_encode_latency",
        "signature": "pub fn stream_encode_latency(val: i64, min_v: i64, max_v: i64, max_lat: i64) -> i64 effects { pure }",
        "effects": [
          "pure"
        ],
        "doc": "Latency Encoding (Time-To-First-Spike): 큰 자극일수록 빠른 지연(0=즉시, max_lat=무발화/최대지연)"
      },
      {
        "name": "snn_stream_new",
        "signature": "pub fn snn_stream_new(init_baseline: i64, init_dev: i64, warmup_samples: i64, sigma_mult: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "[4]=stdp_w_q8 [5]=drift_shift [6]=decay_shift [7]=warmup_left · [8]=samples_seen [9]=anomalies [10]=last_err_q8 [11]=sigma_mult"
      },
      {
        "name": "snn_stream_step",
        "signature": "pub fn snn_stream_step(det: i64, sample: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "1 샘플 실시간 스텝 (0 dynamic allocs, Zero-MAC 시프트 연산 중심): · 반환값: 0=정상(또는 워밍업/드리프트 적응), 1=이상 스파이크 발화!"
      },
      {
        "name": "snn_stream_baseline",
        "signature": "pub fn snn_stream_baseline(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "snn_stream_baseline 표준 API 함수"
      },
      {
        "name": "snn_stream_anomalies",
        "signature": "pub fn snn_stream_anomalies(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "snn_stream_anomalies 표준 API 함수"
      },
      {
        "name": "snn_stream_samples",
        "signature": "pub fn snn_stream_samples(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "snn_stream_samples 표준 API 함수"
      },
      {
        "name": "snn_stream_stdp_weight",
        "signature": "pub fn snn_stream_stdp_weight(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "snn_stream_stdp_weight 표준 API 함수"
      },
      {
        "name": "snn_stream_free",
        "signature": "pub fn snn_stream_free(det: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "snn_stream_free 표준 API 함수"
      },
      {
        "name": "causal_store_save",
        "signature": "pub fn causal_store_save(det: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "감지기 전체 상태(기준선, 편차, ALIF 막전위, 적응 임계치, STDP 가중치, 통계)를 FNV-64 체크섬과 함께 저장"
      },
      {
        "name": "causal_store_load",
        "signature": "pub fn causal_store_load(path: i64) -> i64 effects { fs_read, mem }",
        "effects": [
          "fs_read",
          "mem"
        ],
        "doc": "저장된 인과 규칙 파일 검증 후 비트-정확 즉각 복원 (손상/변조 시 0 반환)"
      },
      {
        "name": "causal_store_export_text",
        "signature": "pub fn causal_store_export_text(det: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
        "effects": [
          "mem"
        ],
        "doc": "사람이 감사·리뷰 가능한 Markdown/텍스트 인과 규칙 카드 직렬화 (경계 안전)"
      },
      {
        "name": "causal_store_save_text",
        "signature": "pub fn causal_store_save_text(det: i64, path: i64) -> i64 effects { fs_write, mem }",
        "effects": [
          "fs_write",
          "mem"
        ],
        "doc": "causal_store_save_text 표준 API 함수"
      }
    ],
    "signatures": [
      "pub fn stream_encode_rate(val: i64, min_v: i64, max_v: i64, window_bits: i64) -> i64 effects { pure }",
      "pub fn stream_encode_latency(val: i64, min_v: i64, max_v: i64, max_lat: i64) -> i64 effects { pure }",
      "pub fn snn_stream_new(init_baseline: i64, init_dev: i64, warmup_samples: i64, sigma_mult: i64) -> i64 effects { mem }",
      "pub fn snn_stream_step(det: i64, sample: i64) -> i64 effects { mem }",
      "pub fn snn_stream_baseline(det: i64) -> i64 effects { mem }",
      "pub fn snn_stream_anomalies(det: i64) -> i64 effects { mem }",
      "pub fn snn_stream_samples(det: i64) -> i64 effects { mem }",
      "pub fn snn_stream_stdp_weight(det: i64) -> i64 effects { mem }",
      "pub fn snn_stream_free(det: i64) -> i64 effects { mem }",
      "pub fn causal_store_save(det: i64, path: i64) -> i64 effects { fs_write, mem }",
      "pub fn causal_store_load(path: i64) -> i64 effects { fs_read, mem }",
      "pub fn causal_store_export_text(det: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
      "pub fn causal_store_save_text(det: i64, path: i64) -> i64 effects { fs_write, mem }"
    ]
  },
  "std.verify": {
    "headerNotes": [
      "- 순수 .sn 0-Dep 형식 검증 라이브러리 (미사용 시 사용자 바이너리 +0B)",
      "- 계층 락(Leveled Lock E89), 명시적 상태 BFS 모델 체커(PROVED/BOUNDED/VIOLATED), Büchi SCC Liveness Lasso, Wing-Gong 선형화 가능성, ReachTracker, verify_breaks & CRC-16 bt1 재현 토큰"
    ],
    "effects": [
      "pure",
      "mem",
      "ffi"
    ],
    "functions": [
      {
        "name": "lock_new",
        "signature": "pub fn lock_new() -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "계층 락 핸들 생성"
      },
      {
        "name": "lock_free",
        "signature": "pub fn lock_free(mtx: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "계층 락 핸들 해제"
      },
      {
        "name": "lock_acquire_level",
        "signature": "pub fn lock_acquire_level(mtx: i64, level: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "정적 엄격 감소 순서(E89)가 검증되는 계층 락 획득"
      },
      {
        "name": "lock_release_level",
        "signature": "pub fn lock_release_level(mtx: i64, level: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "보유 중인 계층 락 해제"
      },
      {
        "name": "mc_explore",
        "signature": "pub fn mc_explore(init_state: i64, max_states: i64, max_depth: i64, step_fn: i64, inv_fn: i64, canon_fn: i64, check_deadlock: i64, out_report: i64, out_trace: i64, trace_cap: i64) -> i64 effects { mem, ffi }",
        "effects": ["mem", "ffi"],
        "doc": "BFS 명시적 상태 모델 체커 (대칭 정규화, 데드락 탐지, 최단 반례 경로, PROVED/BOUNDED/VIOLATED 엄격 판정)"
      },
      {
        "name": "mc_liveness",
        "signature": "pub fn mc_liveness(init_state: i64, max_states: i64, step_fn: i64, prop_kind: i64, pred_p_fn: i64, pred_q_fn: i64, out_report: i64, out_lasso: i64, lasso_cap: i64) -> i64 effects { mem, ffi }",
        "effects": ["mem", "ffi"],
        "doc": "Büchi !P 부분그래프 Tarjan SCC 기반 활성(Liveness: Eventually/AlwaysEventually/LeadsTo) Lasso 반례 검증기"
      },
      {
        "name": "mc_linearizable",
        "signature": "pub fn mc_linearizable(ops_buf: i64, n_ops: i64, init_state: i64, apply_fn: i64) -> i64 effects { mem, ffi }",
        "effects": ["mem", "ffi"],
        "doc": "Wing-Gong 메모이제이션 DP 기반 동시 연산 이력 선형화 가능성(Linearizability) 판정기"
      },
      {
        "name": "rt_new",
        "signature": "pub fn rt_new(cap_in: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "시뮬레이션 커버리지·도달성 추적기 ReachTracker 생성"
      },
      {
        "name": "rt_free",
        "signature": "pub fn rt_free(rt: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "ReachTracker 메모리 해제"
      },
      {
        "name": "rt_expect",
        "signature": "pub fn rt_expect(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "1회 이상 평가된 불변 조건 기록"
      },
      {
        "name": "rt_always",
        "signature": "pub fn rt_always(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "항상 참이어야 하는 속성 기록"
      },
      {
        "name": "rt_sometimes",
        "signature": "pub fn rt_sometimes(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "최소 1회 이상 참으로 도달해야 하는 속성 기록"
      },
      {
        "name": "rt_register_reachable",
        "signature": "pub fn rt_register_reachable(rt: i64, id: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "필수 도달 체크포인트 사전 등록"
      },
      {
        "name": "rt_reachable",
        "signature": "pub fn rt_reachable(rt: i64, id: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "도달성 체크포인트 히트 기록"
      },
      {
        "name": "rt_unreachable",
        "signature": "pub fn rt_unreachable(rt: i64, id: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "도달 금지 지점 위반 기록"
      },
      {
        "name": "rt_check_all",
        "signature": "pub fn rt_check_all(rt: i64, out_stats4: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "모든 ReachTracker 속성/도달성 집계 검증 (통과 시 1)"
      },
      {
        "name": "verify_breaks",
        "signature": "pub fn verify_breaks(check_fn: i64, buggy_arg: i64) -> i64 effects { mem, ffi }",
        "effects": ["mem", "ffi"],
        "doc": "Fail-First 변이 게이트: 의도적 버그 입력에서 검증기가 실제 실패를 탐지하는지 검증"
      },
      {
        "name": "bt1_encode",
        "signature": "pub fn bt1_encode(seed: i64, depth: i64, state: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "CRC-16 무결성 검증 포함 결정론 재현 토큰(`bt1:...`) 인코딩"
      },
      {
        "name": "bt1_decode",
        "signature": "pub fn bt1_decode(tok_buf: i64, out_3: i64) -> i64 effects { mem }",
        "effects": ["mem"],
        "doc": "CRC-16 검증 후 결정론 재현 토큰(`seed, depth, state`) 디코딩"
      }
    ],
    "signatures": [
      "pub fn lock_new() -> i64 effects { mem }",
      "pub fn lock_free(mtx: i64) -> i64 effects { mem }",
      "pub fn lock_acquire_level(mtx: i64, level: i64) -> i64 effects { mem }",
      "pub fn lock_release_level(mtx: i64, level: i64) -> i64 effects { mem }",
      "pub fn mc_explore(init_state: i64, max_states: i64, max_depth: i64, step_fn: i64, inv_fn: i64, canon_fn: i64, check_deadlock: i64, out_report: i64, out_trace: i64, trace_cap: i64) -> i64 effects { mem, ffi }",
      "pub fn mc_liveness(init_state: i64, max_states: i64, step_fn: i64, prop_kind: i64, pred_p_fn: i64, pred_q_fn: i64, out_report: i64, out_lasso: i64, lasso_cap: i64) -> i64 effects { mem, ffi }",
      "pub fn mc_linearizable(ops_buf: i64, n_ops: i64, init_state: i64, apply_fn: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_new(cap_in: i64) -> i64 effects { mem }",
      "pub fn rt_free(rt: i64) -> i64 effects { mem }",
      "pub fn rt_expect(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
      "pub fn rt_always(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
      "pub fn rt_sometimes(rt: i64, id: i64, cond: i64) -> i64 effects { mem }",
      "pub fn rt_register_reachable(rt: i64, id: i64) -> i64 effects { mem }",
      "pub fn rt_reachable(rt: i64, id: i64) -> i64 effects { mem }",
      "pub fn rt_unreachable(rt: i64, id: i64) -> i64 effects { mem }",
      "pub fn rt_check_all(rt: i64, out_stats4: i64) -> i64 effects { mem }",
      "pub fn verify_breaks(check_fn: i64, buggy_arg: i64) -> i64 effects { mem, ffi }",
      "pub fn bt1_encode(seed: i64, depth: i64, state: i64, out_buf: i64, cap: i64) -> i64 effects { mem }",
      "pub fn bt1_decode(tok_buf: i64, out_3: i64) -> i64 effects { mem }"
    ]
  }
};
