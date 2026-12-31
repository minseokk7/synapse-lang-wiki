import type { StdModuleItem } from '../types/wiki';

export const STD_MODULES: readonly StdModuleItem[] = [
  // Core & Data Structures
  {
    name: 'std.vec',
    file: 'std/vec.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '타입 안전 제네릭 `Vec<T>` (`new`, `push`, `pop`, `get`, `set`, `drop`) 및 하위 호환 동적 벡터(`vec_*`)', en: 'Type-safe generic `Vec<T>` (`new`, `push`, `pop`, `get`, `set`, `drop`) plus backward-compatible `vec_*` API' },
    apis: ['Vec<T>::new', 'Vec<T>::push', 'Vec<T>::get', 'vec_new', 'vec_push', 'vec_try_pop', 'vec_free']
  },
  {
    name: 'std.map',
    file: 'std/map.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '타입 안전 제네릭 `Map<K, V>` (`new`, `put`, `get`, `has`, `remove`, `drop`) 및 SplitMix64 오픈 어드레싱 해시맵(`map_*`)', en: 'Type-safe generic `Map<K, V>` (`new`, `put`, `get`, `has`, `remove`, `drop`) plus SplitMix64 hash map (`map_*`)' },
    apis: ['Map<K,V>::new', 'Map<K,V>::put', 'Map<K,V>::get', 'map_new', 'map_put', 'map_try_get', 'map_free']
  },
  {
    name: 'std.str',
    file: 'std/str.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '고속 벌크 문자열 빌더, 슬라이싱, 비교 및 포맷팅', en: 'High-speed bulk string builder, slicing, comparison, and formatting' },
    apis: ['str_new', 'str_push_cstr', 'str_eq', 'str_slice', 'str_free']
  },
  {
    name: 'std.utf8',
    file: 'std/utf8.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: 'UTF-8 디코딩/인코딩 및 코드포인트 검증', en: 'UTF-8 decoding, encoding, and codepoint validation' },
    apis: ['utf8_is_valid', 'utf8_decode_at', 'utf8_char_count', 'utf8_encode_checked', 'utf8_encode']
  },
  {
    name: 'std.slice',
    file: 'std/slice.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '경계 검사(bounds-checked) 뷰 슬라이스 추상화', en: 'Bounds-checked slice view abstraction' },
    apis: ['slice_new', 'slice_get', 'slice_sub']
  },
  {
    name: 'std.iter',
    file: 'std/iter.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '제로 오버헤드 반복자 및 범위 순회 헬퍼', en: 'Zero-overhead iterator and range helpers' },
    apis: ['range_iter_new', 'range_iter_next', 'range_iter_free', 'slice_iter_new', 'slice_iter_next']
  },
  {
    name: 'std.collections',
    file: 'std/collections.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '문자열 키 해시맵(`strmap_*`), 인플레이스 퀵소트(`sort_i64`) 및 이진 탐색(`bsearch_i64`)', en: 'String-keyed hash map (`strmap_*`), in-place quicksort (`sort_i64`), and binary search (`bsearch_i64`)' },
    apis: ['strmap_new', 'strmap_set', 'strmap_get', 'strmap_del', 'sort_i64', 'bsearch_i64']
  },
  {
    name: 'std.option',
    file: 'std/option.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '제네릭 열거형 `enum Option<T> { None, Some(T) }` · `impl<T>` 메서드(`is_some`, `unwrap_or`) 및 호환 `opt_*`', en: 'Generic `enum Option<T> { None, Some(T) }` with `impl<T>` methods (`is_some`, `unwrap_or`) and compatible `opt_*` helpers' },
    apis: ['Option<T>::Some', 'Option<T>::None', 'Option<T>::unwrap_or', 'opt_some', 'opt_none', 'opt_unwrap_or']
  },
  {
    name: 'std.result',
    file: 'std/result.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '제네릭 열거형 `enum Result<T, E> { Ok(T), Err(E) }` · `impl<T, E>` 메서드(`is_ok`, `unwrap_or`, `unwrap_err_or`) 및 `?` 연동', en: 'Generic `enum Result<T, E> { Ok(T), Err(E) }` with `impl<T, E>` methods (`is_ok`, `unwrap_or`, `unwrap_err_or`) and `?` support' },
    apis: ['Result<T,E>::Ok', 'Result<T,E>::Err', 'Result<T,E>::unwrap_or', 'res_ok', 'res_err', 'res_is_ok']
  },
  {
    name: 'std.math',
    file: 'std/math.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '정수·부동소수점 수학 함수 (`sin`, `cos`, `exp`, `log`, `pow`)', en: 'Integer and floating-point math (`sin`, `cos`, `exp`, `log`, `pow`)' },
    apis: ['abs_i32', 'clamp_i32', 'f64_sin', 'f64_cos', 'f64_exp', 'f64_log', 'f64_pow']
  },
  {
    name: 'std.float',
    file: 'std/float.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: 'IEEE 754-2008 정밀 `f64`/`f32` 유틸리티 및 `f64_min_precise`', en: 'IEEE 754-2008 `f64`/`f32` utilities and `f64_min_precise`' },
    apis: ['f64_min_precise', 'f64_max_precise', 'f64_is_nan']
  },
  {
    name: 'std.f128',
    file: 'std/f128.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '확장 정밀도 Double-Double / 128비트 부동소수점 연산', en: 'Extended-precision double-double / 128-bit floating-point arithmetic' },
    apis: ['dd128_new', 'dd128_add', 'dd128_mul', 'dd128_div', 'dd128_biquad_process_stereo']
  },
  {
    name: 'std.simd',
    file: 'std/simd.sn',
    category: 'core',
    targets: 'x86-64 / ARM64 / WASM',
    summary: { ko: '크로스 아키텍처 SIMD 벡터 연산 (AVX2 / NEON / WASM SIMD128 · Int8 내적)', en: 'Cross-architecture SIMD kernels (AVX2 / NEON / WASM SIMD128 · signed Int8 dot)' },
    apis: ['f32_buf_new', 'simd_vec_add', 'simd_fir_dot', 'simd_q16_dot', 'simd_i8_dot_vec']
  },
  {
    name: 'std.rand',
    file: 'std/rand.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '결정론적 xoshiro256++/SplitMix64 PRNG 및 Fail-Closed OS CSPRNG (`rng_os_u64_strict`)', en: 'Deterministic xoshiro256++ / SplitMix64 PRNG and fail-closed OS CSPRNG (`rng_os_u64_strict`)' },
    apis: ['rng_new', 'rng_next', 'rng_range', 'rng_csprng_try', 'rng_os_u64_strict', 'rng_os_u64']
  },
  {
    name: 'std.json',
    file: 'std/json.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '중첩 객체/배열/f64/제어문자 이스케이프 완전 지원 JSON 파서·직렬화기 (`json_b_f64` 포함)', en: 'Nested object/array/f64 JSON parser & serializer with control-char escaping (`json_b_f64` included)' },
    apis: ['json_get_i64', 'json_get_f64', 'json_get_str', 'json_b_i64', 'json_b_f64', 'json_b_str']
  },
  {
    name: 'std.prop',
    file: 'std/prop.sn',
    category: 'core',
    targets: 'All (AOT / VM)',
    summary: { ko: 'SplitMix64 결정론 Property-Based Testing (`prop_i64`/`prop_bytes`), 이진/경계 자동 축소(Shrinking) 및 구조화 CEGAR 힌트(`prop_cegar_hint`) 엔진', en: 'Deterministic SplitMix64 Property-Based Testing (`prop_i64`/`prop_bytes`) with automatic shrinking and structured CEGAR hints (`prop_cegar_hint`)' },
    apis: ['prop_tape_new', 'prop_i64', 'prop_bytes', 'prop_check_i64', 'prop_cegar_hint', 'prop_run_tape_fn']
  },
  {
    name: 'std.algebra',
    file: 'std/algebra.sn',
    category: 'core',
    targets: 'All (0-Alloc)',
    summary: { ko: '8종 통일 대수 스펙트럼: 사영 유리수(`[N:D]`), `CxQ16`, 모듈러 환(`Z_n`), 트로피컬 Min-Plus, `p`-진 초거리, `DualQ16` 자동미분, `IvQ16` 구간 연산, `GF(2^8)` 갈루아 체', en: 'Complete 8-system algebra spectrum: projective rationals (`[N:D]`), `CxQ16`, modular ring `Z_n`, tropical Min-Plus, p-adic ultrametric, `DualQ16` autodiff, `IvQ16` intervals, and `GF(2^8)`' },
    apis: ['proj_div', 'cx_rot90', 'mod_inv', 'trop_shortest_paths', 'dual_mul', 'iv_mul', 'gf256_inv']
  },
  {
    name: 'std.path',
    file: 'std/path.sn',
    category: 'core',
    targets: 'Win / POSIX',
    summary: { ko: '크로스 플랫폼 경로 결합, 정규화 및 확장자 추출', en: 'Cross-platform path joining, normalization, and extension parsing' },
    apis: ['path_join', 'path_ext', 'path_dirname']
  },
  {
    name: 'std.regex',
    file: 'std/regex.sn',
    category: 'core',
    targets: 'All (0-Dep Thompson NFA)',
    summary: { ko: 'ReDoS 원천 차단 O(n·m) 선형 시간 Thompson NFA 정규 표현식 엔진 (리터럴·문자 클래스·수량자·캡처 그룹·전체 치환)', en: 'ReDoS-proof O(n·m) linear-time Thompson NFA regex engine (character classes, quantifiers, capture groups, and replace-all)' },
    apis: ['regex_compile', 'regex_is_match', 'regex_find', 'regex_captures', 'regex_replace_all', 'regex_match_quick', 'regex_free']
  },

  // Memory & OWN-ISLAND
  {
    name: 'std.island',
    file: 'std/island.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: 'OWN-ISLAND 5계층 엔진: Tier 1 FBIP 풀, Tier 2 Owned Island, Tier 3A Side-Bitmap Micro-GC, Tier 3B 이종 GC 도메인, Tier 4 Frozen Island', en: 'OWN-ISLAND 5-tier engine: Tier 1 FBIP pool, Tier 2 Owned Island, Tier 3A Side-Bitmap Micro-GC, Tier 3B Hetero GC Domain, Tier 4 Frozen Island' },
    apis: ['fbip_pool_new', 'island_new', 'island_alloc', 'island_freeze', 'cslab_new', 'gcdom_new']
  },
  {
    name: 'std.own',
    file: 'std/own.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: '1급 메모리 소유권: OwnBox, Rc, Arc(원자적 참조 카운팅), Region 범프 아레나', en: 'First-class ownership wrappers: OwnBox, Rc, atomic Arc & linear Region' },
    apis: ['own_box_new', 'own_box_take', 'own_box_drop', 'rc_new', 'arc_new', 'region_enter']
  },
  {
    name: 'std.arena',
    file: 'std/arena.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: '단일 청크 O(1) 고속 범프 아레나 할당기', en: 'O(1) bump arena allocator for frame/request lifetimes' },
    apis: ['arena_new', 'arena_alloc', 'arena_reset', 'arena_free']
  },
  {
    name: 'std.alloc',
    file: 'std/alloc.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: '8개 크기 클래스(16B–2KB) O(1) 세그리게이트 슬랩 할당기 및 0-Leak 백킹 관리', en: '8-size-class (16B–2KB) O(1) segregated slab allocator with zero-leak backing cleanup' },
    apis: ['slab_new', 'slab_alloc', 'slab_free', 'slab_destroy']
  },
  {
    name: 'std.handle',
    file: 'std/handle.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: '64비트 세대 검증 `GenHandle` 및 No-OOM `SlotPool`', en: '64-bit generational `GenHandle` and No-OOM `SlotPool`' },
    apis: ['gen_handle_pack', 'slot_pool_new', 'slot_pool_alloc', 'slot_pool_get', 'slot_pool_free']
  },
  {
    name: 'std.cell',
    file: 'std/cell.sn',
    category: 'memory',
    targets: 'All',
    summary: { ko: '단일 스레드 내부 가변성 셀(`Cell`/`RefCell`)', en: 'Single-threaded interior mutability (`Cell`/`RefCell`)' },
    apis: ['cell_new', 'cell_get', 'cell_set']
  },
  {
    name: 'std.ring',
    file: 'std/ring.sn',
    category: 'memory',
    targets: 'Win / POSIX / ARM64',
    summary: { ko: '128B 캐시라인 패딩 Vyukov Lock-Free MPMC `BoundedRing` (오디오/멀티스레드 통신용)', en: '128B CachePadded Vyukov Lock-Free MPMC `BoundedRing` for audio & multicore messaging' },
    apis: ['ring_new', 'ring_try_push', 'ring_try_pop', 'ring_free']
  },

  // OS, Concurrency, Network & Async
  {
    name: 'std.async_rt',
    file: 'std/async_rt.sn',
    category: 'os_async',
    targets: 'Win / POSIX / VM',
    summary: { ko: '협력적 태스크 런타임, 1-틱 스텝 실행(`rt_tick`)·결정론 가상-틱 스케줄러, 취소-안전 `fut_timeout_ticks` 및 구조적 동시성 `fut_scope_*`', en: 'Cooperative async runtime with single-tick stepping (`rt_tick`), deterministic virtual-tick scheduler, `fut_timeout_ticks`, and structured `fut_scope_*`' },
    apis: ['rt_new_deterministic', 'rt_tick', 'fut_timeout_ticks', 'fut_scope_new', 'fut_scope_wait_all', 'fut_scope_race']
  },
  {
    name: 'std.async_io',
    file: 'std/async_io.sn',
    category: 'os_async',
    targets: 'Win (WSAPoll) / POSIX (poll)',
    summary: { ko: '논블로킹 소켓 Future 및 타임아웃(`fut_timeout`) 크로스 플랫폼 I/O', en: 'Non-blocking socket Futures & `fut_timeout` over WSAPoll / POSIX poll' },
    apis: ['fut_sleep_ms', 'fut_chan_recv', 'fut_sock_readable', 'fut_timeout']
  },
  {
    name: 'std.atomic',
    file: 'std/atomic.sn',
    category: 'os_async',
    targets: 'x86-64 / ARM64',
    summary: { ko: '하드웨어 원자 연산 (`CAS`, `fetch_add`, 메모리 펜스)', en: 'Hardware atomic primitives (`CAS`, `fetch_add`, memory fences)' },
    apis: ['atomic_i64_new', 'atomic_i64_free', 'spsc_new', 'spsc_push', 'spsc_pop']
  },
  {
    name: 'std.sync',
    file: 'std/sync.sn',
    category: 'os_async',
    targets: 'Win / POSIX / ARM64',
    summary: { ko: '지수 백오프 원자적 `Mutex`·`RwLock`·Bounded Channel 및 OS 파킹(`WaitOnAddress`/`WakeByAddressSingle`)', en: 'Exponential-backoff atomic `Mutex`, `RwLock`, bounded channel, and OS futex parking (`WaitOnAddress`/`WakeByAddressSingle`)' },
    apis: ['mutex_new', 'mutex_lock', 'mutex_unlock', 'mutex_lock_wait', 'mutex_unlock_wake', 'rwlock_new']
  },
  {
    name: 'std.thread',
    file: 'std/thread.sn',
    category: 'os_async',
    targets: 'Unified (Win / POSIX)',
    summary: { ko: 'OS 네이티브 스레드 생성·조인·슬립·양보 통합 추상화', en: 'Unified native OS thread spawn, join, sleep, and yield' },
    apis: ['thread_spawn', 'thread_join', 'os_mutex_new', 'os_mutex_lock', 'os_mutex_unlock']
  },
  {
    name: 'std.thread_posix',
    file: 'std/thread_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX `pthread` / `usleep` / `sched_yield` 저수준 바인딩', en: 'Low-level POSIX `pthread`, `usleep`, and `sched_yield` bindings' },
    apis: ['thread_posix_spawn', 'thread_posix_join', 'mutex_posix_new', 'mutex_posix_lock']
  },
  {
    name: 'std.env',
    file: 'std/env.sn',
    category: 'os_async',
    targets: 'Unified (Win / POSIX)',
    summary: { ko: '환경 변수, CLI 인자 및 현재 작업 디렉터리 조회', en: 'Environment variables, CLI arguments, and working directory APIs' },
    apis: ['env_arg_count', 'env_arg_at', 'env_get', 'env_get_win']
  },
  {
    name: 'std.env_posix',
    file: 'std/env_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX `getenv` / `getcwd` 시스템 콜 백엔드', en: 'POSIX `getenv` and `getcwd` backend' },
    apis: ['env_get_posix']
  },
  {
    name: 'std.net',
    file: 'std/net.sn',
    category: 'os_async',
    targets: 'Win32 / Linux gnu / macOS',
    summary: { ko: 'Win32 Winsock2 · Linux glibc · macOS `libSystem.B.dylib` 통합 TCP/HTTP 소켓 및 실 DNS 해석(`net_dns_resolve_ipv4`)', en: 'Unified TCP/HTTP sockets and real DNS resolution (`net_dns_resolve_ipv4`) on Win32, Linux glibc, and macOS BSD' },
    apis: ['net_init', 'net_tcp_connect_ipv4', 'net_tcp_listen_ipv4', 'net_send', 'net_recv', 'net_dns_resolve_ipv4']
  },
  {
    name: 'std.net_posix',
    file: 'std/net_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX BSD 소켓 시스템 콜 직접 바인딩', en: 'Direct POSIX BSD socket bindings' },
    apis: ['net_posix_connect_ipv4', 'net_posix_listen_ipv4', 'net_posix_accept', 'net_posix_send', 'net_posix_recv']
  },
  {
    name: 'std.https',
    file: 'std/https.sn',
    category: 'os_async',
    targets: 'Windows (WinHTTP)',
    summary: { ko: '0-Dep Windows WinHTTP 기반 TLS HTTPS 클라이언트', en: 'Zero-dependency Windows WinHTTP TLS/HTTPS client' },
    apis: ['https_get', 'https_get_status', 'https_request', 'https_request_ex']
  },
  {
    name: 'std.https_posix',
    file: 'std/https_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS (0-Shell libcurl+fmemopen)',
    summary: { ko: '0-Shell 인메모리 POSIX TLS 1.2+ HTTPS 클라이언트 (`libcurl` + `fmemopen` FFI 직결, `/tmp`·셸 0건, HTTPS 리다이렉트 고정)', en: 'Zero-shell in-memory POSIX TLS 1.2+ HTTPS client (`libcurl` + `fmemopen` direct FFI, zero `/tmp`/shell, HTTPS-only redirects)' },
    apis: ['https_posix_available', 'https_posix_get', 'https_posix_request_ex', 'https_posix_build_url']
  },
  {
    name: 'std.audio',
    file: 'std/audio.sn',
    category: 'os_async',
    targets: 'Win (WASAPI) / macOS (CoreAudio) / Linux (ALSA) / VM',
    summary: { ko: '크로스플랫폼 실시간 오디오 스트림 I/O (WASAPI·CoreAudio·ALSA + 헤드리스/VM 링버퍼), 물리 RAM 고정, MMCSS Pro Audio 승격 및 Biquad IIR 필터', en: 'Cross-platform real-time audio stream I/O (WASAPI/CoreAudio/ALSA + headless/VM ring), RAM pinning, MMCSS Pro Audio, and Biquad IIR' },
    apis: ['audio_stream_new', 'audio_stream_start', 'audio_stream_write_f32', 'audio_stream_read_f32', 'audio_stream_close', 'audio_lock_ram', 'biquad_new']
  },
  {
    name: 'std.audio_posix',
    file: 'std/audio_posix.sn',
    category: 'os_async',
    targets: 'Linux (elf64-dyn / libc)',
    summary: { ko: 'Linux POSIX `libc.so.6` `mlock`/`munlock` 기반 오디오 버퍼 물리 RAM 고정', en: 'Linux POSIX `libc.so.6` `mlock`/`munlock` physical RAM pinning for real-time audio buffers' },
    apis: ['audio_posix_lock_ram', 'audio_posix_unlock_ram']
  },
  {
    name: 'std.time',
    file: 'std/time.sn',
    category: 'os_async',
    targets: 'Win / Linux / macOS / VM',
    summary: { ko: '고해상도 단조 나노초 시계(`time_now_ns`), Unix 타임스탬프, Howard Hinnant 달력 산술 및 ISO-8601 UTC 포맷·파싱', en: 'Monotonic nanosecond clock (`time_now_ns`), Unix epoch timestamps, Howard Hinnant civil calendar math, and ISO-8601 UTC formatting/parsing' },
    apis: ['time_now_ns', 'time_unix_ms', 'time_sleep_ms', 'time_from_unix_secs', 'time_to_unix_secs', 'time_format_iso8601', 'time_parse_iso8601']
  },
  {
    name: 'std.fs_ext',
    file: 'std/fs_ext.sn',
    category: 'os_async',
    targets: 'Win / Linux / macOS / VM',
    summary: { ko: '경로 탈출 차단 `fs_safe_join`, 메타데이터(`fs_stat`), 재귀 디렉터리 생성·나열·복사·삭제(`fs_mkdir_all`, `fs_list_dir`, `fs_copy_file`, `fs_remove_all`)', en: 'Path-traversal-safe `fs_safe_join`, metadata (`fs_stat`), recursive mkdir/listing/copy/remove (`fs_mkdir_all`, `fs_list_dir`, `fs_copy_file`, `fs_remove_all`)' },
    apis: ['fs_safe_join', 'fs_stat', 'fs_exists', 'fs_is_dir', 'fs_mkdir_all', 'fs_list_dir', 'fs_copy_file', 'fs_remove_all']
  },
  {
    name: 'std.sqlite',
    file: 'std/sqlite.sn',
    category: 'os_async',
    targets: 'Win / Linux / macOS (0-Build-Dep 동적 로드)',
    summary: { ko: '동적 `sqlite3` 드라이버, SQL 인젝션 차단 파라미터 바인딩(`sqlite_bind_*`), 트랜잭션 및 `#[derive(SqlRow)]` 연동(`sqlite_stmt_bind_row`/`read_row`)', en: 'Zero-build-dep dynamic `sqlite3` driver with parameterized prepared statements (`sqlite_bind_*`), transactions, and `#[derive(SqlRow)]` row binding' },
    apis: ['sqlite_available', 'sqlite_open', 'sqlite_exec', 'sqlite_prepare', 'sqlite_bind_i64', 'sqlite_bind_text', 'sqlite_step', 'sqlite_stmt_bind_row', 'sqlite_close']
  },

  // SNN & Audio DSP
  {
    name: 'std.snn',
    file: 'std/snn.sn',
    category: 'snn_dsp',
    targets: 'All (AVX2/NEON)',
    summary: { ko: '결정론적 Q16.16 LIF + 양방향 STDP SNN 코어 (9.4 µs/추론, `"SNS2"` 직렬화)', en: 'Deterministic Q16.16 LIF + bidirectional STDP SNN core (9.4 µs/infer, `"SNS2"` binary format)' },
    apis: ['snn_new', 'snn_step', 'snn_reward_stdp', 'snn_save', 'snn_load']
  },
  {
    name: 'std.snn_deep',
    file: 'std/snn_deep.sn',
    category: 'snn_dsp',
    targets: 'All (AVX2/NEON)',
    summary: { ko: '다층 RSNN, ALIF(적응 임계값), e-prop, R-STDP, Int8 희소 양자화(`.snqs`) & AVX2/NEON 커널', en: 'Multi-layer RSNN, ALIF, online e-prop, R-STDP, sparse Int8 quantization (`.snqs`) & AVX2/NEON kernels' },
    apis: ['dsnn_new', 'dsnn_enable_online_eprop', 'dsnn_step_online', 'dsnn_save_quant_i8_sparse', 'dsnn_load_quant_i8']
  },
  {
    name: 'std.snn_jev',
    file: 'std/snn_jev.sn',
    category: 'snn_dsp',
    targets: 'All (AOT / VM / WASM)',
    summary: { ko: '0-Copy `SNJV` 3-채널 하이브리드 SNN 추론기 (Q16.16 Platt/Softmax 보정, 16-opcode 가드 VM, 온라인 R-STDP, Ed25519 서명 검증)', en: 'Zero-copy `SNJV` 3-channel hybrid SNN runtime (Q16.16 Platt/Softmax calibration, 16-opcode guard VM, online R-STDP, Ed25519 verification)' },
    apis: ['jev_load_file', 'jev_load_bytes_pinned', 'jev_ed25519_verify', 'jev_eval_noul_ex', 'jev_eval_choice_text', 'jev_apply_feedback']
  },
  {
    name: 'std.snn_md',
    file: 'std/snn_md.sn',
    category: 'snn_dsp',
    targets: 'All (0-Dep)',
    summary: { ko: '순수 `.sn` Markdown 가중치 컴파일러(`.md` → `.snjv`), Fail-Closed 보안 게이트 및 슬림 `.md` 가중치 카드 검증', en: 'Pure `.sn` Markdown Weight compiler (`.md` → `.snjv`), fail-closed security gate, and slim `.md` weight card verifier' },
    apis: ['snn_md_security_gate', 'snn_md_compile_file', 'snn_md_compile_bytes', 'snn_md_export_deep_card', 'snn_md_verify_deep_card']
  },
  {
    name: 'std.snn_dsp',
    file: 'std/snn_dsp.sn',
    category: 'snn_dsp',
    targets: 'All (Zero-Alloc)',
    summary: { ko: '48kHz/128샘플 실시간 무할당 16채널 오디오 특징 추출기(8밴드 필터뱅크/Flux/ZCR/Crest) & 스마트 노이즈 게이트', en: '48kHz/128-sample zero-alloc 16-ch audio feature extractor (8-band filterbank/Flux/ZCR/Crest) & smart gate' },
    apis: ['snn_dsp_fe_new', 'snn_dsp_fe_process', 'snn_dsp_detector_step', 'snn_dsp_f32_to_q16']
  },
  {
    name: 'std.snn_mx',
    file: 'std/snn_mx.sn',
    category: 'snn_dsp',
    targets: 'All (Zero-MAC)',
    summary: { ko: 'OCP MX 16-뉴런 1-Word 블록 양자화, 2-Bit 8-State 광역 위상 코드북, `O(1)` Zero-KV ALIF 및 Top-1 Spiking MoE 라우터', en: 'OCP MX 16-neuron 1-word block quantization, 2-bit 8-state phase codebook, `O(1)` Zero-KV ALIF & Top-1 Spiking MoE' },
    apis: ['mx_block_pack', 'mx_block_dot_spikes', 'mx_alif_step_block', 'mx_moe_new', 'mx_moe_step']
  },
  {
    name: 'std.snn_stream',
    file: 'std/snn_stream.sn',
    category: 'snn_dsp',
    targets: 'All (Zero-Alloc Step)',
    summary: { ko: 'Rate/Latency 스파이크 인코더, 로컬 STDP 자율 드리프트 이상 탐지(16 ns/샘플), 바이너리 FNV-64 및 텍스트(`causal_store_export_text`) 인과 규칙 영속화', en: 'Rate/Latency spike encoders, local STDP drift-adaptive anomaly detection (16 ns/sample), and binary FNV-64 / text (`causal_store_export_text`) causal persistence' },
    apis: ['stream_encode_rate', 'stream_encode_latency', 'snn_stream_step', 'causal_store_save', 'causal_store_export_text', 'causal_store_save_text']
  },

  // Zero-WebView Native UI Engine (12 modules)
  {
    name: 'std.ui_html',
    file: 'std/ui_html.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: 'HTML 마크업 및 `<dsp-*>` 커스텀 태그 스트리밍 파서', en: 'HTML markup & `<dsp-*>` custom tag streaming parser' },
    apis: ['ui_html_new', 'ui_html_parse', 'ui_html_node_count', 'ui_html_get_attr']
  },
  {
    name: 'std.ui_css',
    file: 'std/ui_css.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: 'Flex/Grid/토큰/상태 의사클래스(`:hover`, `:focus`) 및 CSS `rgb()`/`rgba()`/`hsl()`/`hsla()`·명명 색상 지원 경량 CSS 엔진', en: 'Lightweight CSS engine with Flex, Grid, variables, `:hover`/`:focus`, and `rgb()`/`rgba()`/`hsl()`/`hsla()` color parsing' },
    apis: ['ui_stylesheet_new', 'ui_stylesheet_parse', 'ui_stylesheet_apply', 'ui_css_parse_color', 'ui_css_apply_tw_token']
  },
  {
    name: 'std.ui_dom',
    file: 'std/ui_dom.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '플랫 아레나 기반 DOM 트리, 인라인 `<svg>` 벡터 렌더링, 마우스 휠 스크롤, 커스텀 태그 레지스트리 ABI 및 리소스 바인딩', en: 'Flat arena DOM tree with inline `<svg>` vector rendering, mouse-wheel scrolling, custom tag registry ABI, and lock-free resource binding' },
    apis: ['ui_dom_new', 'ui_dom_register_tag', 'ui_dom_mount_str', 'ui_dom_layout', 'ui_dom_paint', 'ui_dom_handle_event']
  },
  {
    name: 'std.ui_layout',
    file: 'std/ui_layout.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: 'Flexbox 및 CSS Grid 네이티브 레이아웃 솔버', en: 'Native Flexbox and CSS Grid layout solver' },
    apis: ['ui_layout_compute', 'ui_layout_get_rect', 'ui_display_flex', 'ui_display_grid']
  },
  {
    name: 'std.ui_scene',
    file: 'std/ui_scene.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '2D 벡터 디스플레이 리스트(사각형·호·베지어·클립·블러) 씬 그래프', en: '2D vector display list scene graph (rects, arcs, curves, clips)' },
    apis: ['ui_scene_new', 'ui_scene_begin', 'ui_draw_rect', 'ui_draw_text', 'ui_draw_polyline']
  },
  {
    name: 'std.ui_render_gl',
    file: 'std/ui_render_gl.sn',
    category: 'ui_engine',
    targets: 'Win / Linux / macOS',
    summary: { ko: 'OpenGL 하드웨어 가속 2D UI 렌더러 (웹뷰 0%)', en: 'OpenGL hardware-accelerated 2D UI renderer (0% WebView)' },
    apis: ['ui_renderer_new', 'ui_renderer_is_gpu', 'ui_renderer_present', 'ui_renderer_free']
  },
  {
    name: 'std.ui_render_sw',
    file: 'std/ui_render_sw.sn',
    category: 'ui_engine',
    targets: 'All (Headless / ARM64)',
    summary: { ko: '순수 소프트웨어 픽셀 래스터라이저 (헤드리스 테스트·PNG 스냅샷·임베디드용)', en: 'Pure software pixel rasterizer for headless tests, snapshots, and embedded devices' },
    apis: ['ui_fb_new', 'ui_render_sw', 'ui_fb_hash_fnv64', 'ui_fb_save_ppm']
  },
  {
    name: 'std.ui_window',
    file: 'std/ui_window.sn',
    category: 'ui_engine',
    targets: 'Win32 / macOS Cocoa / Linux Wayland·X11 / WASM / Headless',
    summary: { ko: 'Win32 Unicode(W)+GDI32, macOS Cocoa(NSWindow/CoreGraphics), Linux Wayland/X11, 마우스 휠 주입 및 CI용 Headless 가상 창 백엔드', en: 'Win32 Unicode(W)+GDI32, macOS Cocoa (NSWindow/CoreGraphics), Linux Wayland/X11, mouse-wheel injection, and headless CI virtual window backend' },
    apis: ['ui_window_new', 'ui_window_new_headless', 'ui_window_poll', 'ui_window_present', 'ui_window_inject_wheel', 'ui_window_destroy']
  },
  {
    name: 'std.ui_input',
    file: 'std/ui_input.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '포인터 히트테스트, 드래그 캡처, 키보드 포커스 이동 및 접근성 라우팅', en: 'Pointer hit-testing, drag capture, keyboard focus traversal, and input routing' },
    apis: ['ui_evq_new', 'ui_evq_push', 'ui_evq_pop', 'ui_ev_mouse_down', 'ui_ev_key_down']
  },
  {
    name: 'std.ui_text',
    file: 'std/ui_text.sn',
    category: 'ui_engine',
    targets: 'Win (DirectWrite/GDI) / macOS (CoreText) / Linux (FreeType) / Fallback',
    summary: { ko: 'macOS CoreText · Linux FreeType · Win32 네이티브 폰트 글리프 아틀라스, 줄바꿈 측정 및 텍스트 셰이핑', en: 'Native glyph atlas (macOS CoreText, Linux FreeType, Win32, built-in fallback), line-wrap measurement, and text shaping' },
    apis: ['ui_font_atlas_new', 'ui_font_get_glyph', 'ui_text_measure', 'ui_utf8_next']
  },
  {
    name: 'std.ui_theme',
    file: 'std/ui_theme.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '디자인 토큰 저장소 및 동적 다크/DSP 테마 바인딩', en: 'Design token store and dynamic dark/DSP theme bindings' },
    apis: ['ui_theme_dark', 'ui_theme_light', 'ui_theme_get', 'ui_theme_set', 'ui_theme_set_var_cstr']
  },
  {
    name: 'std.ui_math',
    file: 'std/ui_math.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '2D 아핀 변환 행렬, 사각형 교차 및 이징 보간', en: '2D affine transforms, rect intersections, and easing curves' },
    apis: ['ui_rect_contains', 'ui_lerp_f64', 'ui_f64_clamp', 'ui_ease_out_cubic', 'ui_parse_hex_color']
  },

  // Security, Policy & FFI
  {
    name: 'std.sanitize',
    file: 'std/sanitize.sn',
    category: 'security_ffi',
    targets: 'All',
    summary: { ko: '`Tainted<i64>` 입력을 범위 검증해 `Trusted<i64>`로 승격하는 계약 기반 살균기(`bounded_score`, `positive_id`)', en: 'Contract-backed sanitizers promoting `Tainted<i64>` inputs to `Trusted<i64>` (`bounded_score`, `positive_id`)' },
    apis: ['bounded_score', 'positive_id']
  },
  {
    name: 'std.policy',
    file: 'std/policy.sn',
    category: 'security_ffi',
    targets: 'All',
    summary: { ko: '오염 데이터 금지·실행 시간·메모리 쿼터를 선언하는 기본 보안 정책(`policy strict_edge`)', en: 'Built-in declarative security policy (`policy strict_edge`) enforcing taint denials and execution quotas' },
    apis: ['strict_edge']
  },
  {
    name: 'std.effects',
    file: 'std/effects.sn',
    category: 'security_ffi',
    targets: 'All (AOT / ARM64 / WASM / VM)',
    summary: { ko: '재개 가능한 1급 대수적 이펙트 표준 패턴(`Yield`, `State`, 다중 재개 `Choice`) 및 컴파일러 이펙트 매칭 협력적 파이버 스케줄러(`fiber_sched_run` 포함)', en: 'Standard resumable first-class algebraic effects (`Yield`, `State`, multi-shot `Choice`) and compiler-matched cooperative fiber scheduler (including `fiber_sched_run`)' },
    apis: ['Yield::emit', 'State::get', 'State::put', 'Choice::flip', 'fiber_sched_new', 'fiber_sched_spawn', 'fiber_sched_result_sum', 'fiber_sched_alive']
  },
  {
    name: 'std.provide',
    file: 'std/provide.sn',
    category: 'security_ffi',
    targets: 'All (AOT / VM)',
    summary: { ko: 'RAII `provide` 이펙트/서비스 모킹 환경(`MemFs`, `MockClock`, `HttpLoopback` GET/POST·라이브 훅, 중첩 오버라이드, 조기 리턴 누수 0)', en: 'RAII `provide` effect/service mocking (`MemFs`, `MockClock`, `HttpLoopback` GET/POST & live hook, nested overrides, 0-leak unwind)' },
    apis: ['prov_new', 'prov_derive', 'memfs_write_cstr', 'loopback_register_method', 'svc_http_post', 'prov_set_http_live_hook']
  },
  {
    name: 'std.verify',
    file: 'std/verify.sn',
    category: 'security_ffi',
    targets: 'All (AOT / VM)',
    summary: { ko: '0-Dep 형식 검증 스위트: 정적 데드락 자유 계층 락(`E89`), 명시적 상태 공간 BFS 모델 체커(`mc_explore`), Büchi Tarjan SCC 활성 검증(`mc_liveness`), Wing-Gong 선형화 가능성(`mc_linearizable`), `ReachTracker`, `verify_breaks` 변이 게이트 및 CRC-16 `bt1` 재현 토큰', en: 'Zero-dep formal verification suite: static deadlock-free Leveled Locks (`E89`), explicit-state BFS model checker (`mc_explore`), Büchi Tarjan SCC liveness (`mc_liveness`), Wing-Gong linearizability (`mc_linearizable`), `ReachTracker`, `verify_breaks` mutation gate & CRC-16 `bt1` replay tokens' },
    apis: ['lock_acquire_level', 'mc_explore', 'mc_liveness', 'mc_linearizable', 'rt_check_all', 'verify_breaks', 'bt1_encode']
  },
  {
    name: 'std.container',
    file: 'std/container.sn',
    category: 'security_ffi',
    targets: 'Linux (ns+seccomp+rlimit) / Windows (Job Object) / All (--vm)',
    summary: { ko: 'Docker 데몬 없는 초경량 네이티브 컨테이너 런타임: Linux `unshare`/`setrlimit`/`seccomp-bpf`/`execve`(0-Shell) 및 Windows Job Object(`JOB_MEMORY`, `ACTIVE_PROCESS`, `KILL_ON_CLOSE`) + Fail-Closed 검증', en: 'Zero-Docker ultra-lightweight native container runtime: Linux `unshare`/`setrlimit`/`seccomp-bpf`/`execve` (0-shell) & Windows Job Object (`JOB_MEMORY`, `ACTIVE_PROCESS`, `KILL_ON_CLOSE`) with fail-closed validation' },
    apis: ['box_cfg_new', 'box_cfg_validate', 'box_seccomp_build_bpf', 'box_seccomp_verify_bpf', 'box_linux_probe', 'box_linux_exec', 'box_win_probe', 'box_win_exec']
  },
  {
    name: 'std.ffi',
    file: 'std/ffi.sn',
    category: 'security_ffi',
    targets: 'Win / Linux / macOS',
    summary: { ko: 'NULL-안전 동적 함수 포인터 호출(`ffi_call0_or..12_or`, `ffi_call_f64_*_or`) 및 C ABI 메모리 마샬링 헬퍼', en: 'NULL-safe dynamic function pointer dispatch (`ffi_call0_or..12_or`, `ffi_call_f64_*_or`) and C ABI marshaling helpers' },
    apis: ['ffi_is_valid', 'ffi_call0_or', 'ffi_call1_or', 'ffi_call2_or', 'ffi_call_f64_1_or']
  }
] as const;
