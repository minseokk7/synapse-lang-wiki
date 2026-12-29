import type { StdModuleItem } from '../types/wiki';

export const STD_MODULES: readonly StdModuleItem[] = [
  // Core & Data Structures
  {
    name: 'std.vec',
    file: 'std/vec.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '동적 가변 길이 벡터 컨테이너 (`push`, `try_pop`, 자동 확장)', en: 'Growable dynamic array (`push`, `try_pop`, auto-resize)' },
    apis: ['vec_new', 'vec_push', 'vec_get', 'vec_try_pop', 'vec_free']
  },
  {
    name: 'std.map',
    file: 'std/map.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '64비트 SplitMix64 인터리브 오픈 어드레싱 해시맵', en: '64-bit SplitMix64 interleaved open-addressing hash map' },
    apis: ['map_new', 'map_put', 'map_try_get', 'map_del', 'map_free']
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
    apis: ['utf8_valid', 'utf8_next_cp', 'utf8_encode_cp']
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
    apis: ['range_new', 'iter_next', 'iter_fold']
  },
  {
    name: 'std.collections',
    file: 'std/collections.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '덱(Deque), 우선순위 큐, 집합 등 확장 자료구조', en: 'Extended collections including deques, heaps, and sets' },
    apis: ['deque_new', 'heap_push', 'heap_pop']
  },
  {
    name: 'std.option',
    file: 'std/option.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '널 안전 `Option<T>` (`Some`/`None`) 타입 및 조합자', en: 'Null-safe `Option<T>` (`Some`/`None`) type and combinators' },
    apis: ['opt_some', 'opt_none', 'opt_unwrap_or']
  },
  {
    name: 'std.result',
    file: 'std/result.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '명시적 오류 전파 `Result<T, E>` (`Ok`/`Err`, `?` 연산자 연동)', en: 'Explicit error handling `Result<T, E>` (`Ok`/`Err` with `?` operator)' },
    apis: ['res_ok', 'res_err', 'res_is_ok']
  },
  {
    name: 'std.math',
    file: 'std/math.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '정수·부동소수점 수학 함수 (`sin`, `cos`, `exp`, `log`, `pow`)', en: 'Integer and floating-point math (`sin`, `cos`, `exp`, `log`, `pow`)' },
    apis: ['math_abs', 'math_sin', 'math_cos', 'math_sqrt']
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
    apis: ['f128_add', 'f128_mul', 'f128_to_f64']
  },
  {
    name: 'std.simd',
    file: 'std/simd.sn',
    category: 'core',
    targets: 'x86-64 / ARM64 / WASM',
    summary: { ko: '크로스 아키텍처 SIMD 벡터 연산 (AVX2 / NEON / WASM SIMD128 · Int8 내적)', en: 'Cross-architecture SIMD kernels (AVX2 / NEON / WASM SIMD128 · signed Int8 dot)' },
    apis: ['simd_dot_f64', 'simd_axpy_f64', 'simd_zero_i64', 'simd_i8_dot_vec']
  },
  {
    name: 'std.rand',
    file: 'std/rand.sn',
    category: 'core',
    targets: 'All',
    summary: { ko: '결정론적 xoshiro256++/SplitMix64 난수 생성기', en: 'Deterministic xoshiro256++ / SplitMix64 PRNG' },
    apis: ['rng_seed', 'rng_next_u64', 'rng_range']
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
    apis: ['slotpool_new', 'slotpool_insert', 'slotpool_get', 'slotpool_remove']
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
    apis: ['aio_poll_read', 'aio_poll_write', 'fut_timeout']
  },
  {
    name: 'std.atomic',
    file: 'std/atomic.sn',
    category: 'os_async',
    targets: 'x86-64 / ARM64',
    summary: { ko: '하드웨어 원자 연산 (`CAS`, `fetch_add`, 메모리 펜스)', en: 'Hardware atomic primitives (`CAS`, `fetch_add`, memory fences)' },
    apis: ['atomic_load', 'atomic_store', 'atomic_cas', 'atomic_fetch_add']
  },
  {
    name: 'std.sync',
    file: 'std/sync.sn',
    category: 'os_async',
    targets: 'Win / POSIX',
    summary: { ko: '크로스 플랫폼 Mutex, SpinLock, CondVar 및 공유 상태 가드', en: 'Cross-platform Mutex, SpinLock, CondVar, and shared guards' },
    apis: ['mutex_new', 'mutex_lock', 'mutex_unlock', 'spin_lock']
  },
  {
    name: 'std.thread',
    file: 'std/thread.sn',
    category: 'os_async',
    targets: 'Unified (Win / POSIX)',
    summary: { ko: 'OS 네이티브 스레드 생성·조인·슬립·양보 통합 추상화', en: 'Unified native OS thread spawn, join, sleep, and yield' },
    apis: ['thread_spawn', 'thread_join', 'thread_sleep_ms', 'thread_yield']
  },
  {
    name: 'std.thread_posix',
    file: 'std/thread_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX `pthread` / `usleep` / `sched_yield` 저수준 바인딩', en: 'Low-level POSIX `pthread`, `usleep`, and `sched_yield` bindings' },
    apis: ['pthread_create', 'pthread_join', 'pthread_self']
  },
  {
    name: 'std.env',
    file: 'std/env.sn',
    category: 'os_async',
    targets: 'Unified (Win / POSIX)',
    summary: { ko: '환경 변수, CLI 인자 및 현재 작업 디렉터리 조회', en: 'Environment variables, CLI arguments, and working directory APIs' },
    apis: ['env_get', 'env_cwd', 'env_args_count']
  },
  {
    name: 'std.env_posix',
    file: 'std/env_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX `getenv` / `getcwd` 시스템 콜 백엔드', en: 'POSIX `getenv` and `getcwd` backend' },
    apis: ['posix_getenv', 'posix_getcwd']
  },
  {
    name: 'std.net',
    file: 'std/net.sn',
    category: 'os_async',
    targets: 'Unified (Win / POSIX)',
    summary: { ko: 'TCP/UDP 소켓 클라이언트·리스너 통합 네트워크 스택', en: 'Unified TCP/UDP client and listener networking stack' },
    apis: ['tcp_connect', 'tcp_listen', 'tcp_send', 'tcp_recv']
  },
  {
    name: 'std.net_posix',
    file: 'std/net_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX BSD 소켓 시스템 콜 직접 바인딩', en: 'Direct POSIX BSD socket bindings' },
    apis: ['posix_socket', 'posix_connect', 'posix_bind']
  },
  {
    name: 'std.https',
    file: 'std/https.sn',
    category: 'os_async',
    targets: 'Windows (WinHTTP)',
    summary: { ko: '0-Dep Windows WinHTTP 기반 TLS HTTPS 클라이언트', en: 'Zero-dependency Windows WinHTTP TLS/HTTPS client' },
    apis: ['https_get', 'https_post', 'https_resp_status']
  },
  {
    name: 'std.https_posix',
    file: 'std/https_posix.sn',
    category: 'os_async',
    targets: 'Linux / macOS',
    summary: { ko: 'POSIX 환경 TLS HTTPS 클라이언트 백엔드', en: 'POSIX TLS/HTTPS client backend' },
    apis: ['https_posix_get', 'https_posix_post']
  },
  {
    name: 'std.audio',
    file: 'std/audio.sn',
    category: 'os_async',
    targets: 'Windows (WASAPI)',
    summary: { ko: '저지연 48kHz 오디오 콜백 및 PCM 스트림 인터페이스', en: 'Low-latency 48kHz audio callback and PCM stream interface' },
    apis: ['audio_open', 'audio_start', 'audio_write_pcm']
  },
  {
    name: 'std.audio_posix',
    file: 'std/audio_posix.sn',
    category: 'os_async',
    targets: 'Linux (ALSA/Pulse) / macOS',
    summary: { ko: 'POSIX 저지연 오디오 디바이스 바인딩', en: 'POSIX low-latency audio device bindings' },
    apis: ['audio_posix_open', 'audio_posix_write']
  },

  // SNN & Audio DSP
  {
    name: 'std.snn',
    file: 'std/snn.sn',
    category: 'snn_dsp',
    targets: 'All (AVX2/NEON)',
    summary: { ko: '결정론적 Q16.16 LIF + 양방향 STDP SNN 코어 (9.4 µs/추론, `"SNS2"` 직렬화)', en: 'Deterministic Q16.16 LIF + bidirectional STDP SNN core (9.4 µs/infer, `"SNS2"` binary format)' },
    apis: ['snn_new', 'snn_step', 'snn_stdp_update', 'snn_save', 'snn_load']
  },
  {
    name: 'std.snn_deep',
    file: 'std/snn_deep.sn',
    category: 'snn_dsp',
    targets: 'All (AVX2/NEON)',
    summary: { ko: '다층 RSNN, ALIF(적응 임계값), e-prop, R-STDP, Int8 희소 양자화(`.snqs`) & AVX2/NEON 커널', en: 'Multi-layer RSNN, ALIF, online e-prop, R-STDP, sparse Int8 quantization (`.snqs`) & AVX2/NEON kernels' },
    apis: ['dsnn_new', 'dsnn_eprop_step', 'dsnn_rstdp_reward', 'dsnn_save_quant_i8_sparse', 'dsnn_load_quant_i8']
  },
  {
    name: 'std.snn_jev',
    file: 'std/snn_jev.sn',
    category: 'snn_dsp',
    targets: 'All (AOT / VM / WASM)',
    summary: { ko: '0-Copy `SNJV` 3-채널 하이브리드 SNN 추론기 (Q16.16 Platt/Softmax 보정, 16-opcode 가드 VM, 온라인 R-STDP, Ed25519 서명 검증)', en: 'Zero-copy `SNJV` 3-channel hybrid SNN runtime (Q16.16 Platt/Softmax calibration, 16-opcode guard VM, online R-STDP, Ed25519 verification)' },
    apis: ['jev_load_file', 'jev_load_bytes_verified', 'jev_eval_noul_ex', 'jev_eval_choice_text', 'jev_apply_feedback']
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
    apis: ['ui_html_parse', 'ui_html_mount']
  },
  {
    name: 'std.ui_css',
    file: 'std/ui_css.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: 'Flex/Grid/토큰/상태 의사클래스(`:hover`, `:focus`) 지원 경량 CSS 엔진', en: 'Lightweight CSS engine supporting Flex, Grid, variables, and `:hover`/`:focus`' },
    apis: ['ui_css_parse', 'ui_css_compute_style']
  },
  {
    name: 'std.ui_dom',
    file: 'std/ui_dom.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '플랫 아레나 기반 DOM 트리, 커스텀 태그 레지스트리 ABI 및 리소스 바인딩', en: 'Flat arena DOM tree, custom tag registry ABI, and lock-free resource binding' },
    apis: ['ui_dom_new', 'ui_dom_register_tag', 'ui_dom_set_resource', 'ui_dom_query']
  },
  {
    name: 'std.ui_layout',
    file: 'std/ui_layout.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: 'Flexbox 및 CSS Grid 네이티브 레이아웃 솔버', en: 'Native Flexbox and CSS Grid layout solver' },
    apis: ['ui_layout_compute', 'ui_layout_rect']
  },
  {
    name: 'std.ui_scene',
    file: 'std/ui_scene.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '2D 벡터 디스플레이 리스트(사각형·호·베지어·클립·블러) 씬 그래프', en: '2D vector display list scene graph (rects, arcs, curves, clips)' },
    apis: ['ui_scene_begin', 'ui_scene_rect', 'ui_scene_arc', 'ui_scene_text']
  },
  {
    name: 'std.ui_render_gl',
    file: 'std/ui_render_gl.sn',
    category: 'ui_engine',
    targets: 'Win / Linux / macOS',
    summary: { ko: 'OpenGL 하드웨어 가속 2D UI 렌더러 (웹뷰 0%)', en: 'OpenGL hardware-accelerated 2D UI renderer (0% WebView)' },
    apis: ['ui_gl_init', 'ui_gl_submit_scene', 'ui_gl_present']
  },
  {
    name: 'std.ui_render_sw',
    file: 'std/ui_render_sw.sn',
    category: 'ui_engine',
    targets: 'All (Headless / ARM64)',
    summary: { ko: '순수 소프트웨어 픽셀 래스터라이저 (헤드리스 테스트·PNG 스냅샷·임베디드용)', en: 'Pure software pixel rasterizer for headless tests, snapshots, and embedded devices' },
    apis: ['ui_sw_new', 'ui_sw_render', 'ui_sw_write_ppm']
  },
  {
    name: 'std.ui_window',
    file: 'std/ui_window.sn',
    category: 'ui_engine',
    targets: 'Win32 / X11 / Wayland',
    summary: { ko: '네이티브 OS 윈도우 생성, HiDPI 스케일링 및 이벤트 펌프', en: 'Native OS window creation, HiDPI scaling, and event pump' },
    apis: ['ui_win_create', 'ui_win_poll', 'ui_win_close']
  },
  {
    name: 'std.ui_input',
    file: 'std/ui_input.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '포인터 히트테스트, 드래그 캡처, 키보드 포커스 이동 및 접근성 라우팅', en: 'Pointer hit-testing, drag capture, keyboard focus traversal, and input routing' },
    apis: ['ui_input_dispatch', 'ui_input_hit_test', 'ui_input_focus_next']
  },
  {
    name: 'std.ui_text',
    file: 'std/ui_text.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '글리프 아틀라스, 줄바꿈 측정 및 텍스트 셰이핑', en: 'Glyph atlas, line-wrap measurement, and text shaping' },
    apis: ['ui_text_measure', 'ui_text_draw']
  },
  {
    name: 'std.ui_theme',
    file: 'std/ui_theme.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '디자인 토큰 저장소 및 동적 다크/DSP 테마 바인딩', en: 'Design token store and dynamic dark/DSP theme bindings' },
    apis: ['ui_theme_set_color', 'ui_theme_get_color', 'ui_theme_set_radius']
  },
  {
    name: 'std.ui_math',
    file: 'std/ui_math.sn',
    category: 'ui_engine',
    targets: 'All',
    summary: { ko: '2D 아핀 변환 행렬, 사각형 교차 및 이징 보간', en: '2D affine transforms, rect intersections, and easing curves' },
    apis: ['ui_rect_contains', 'ui_lerp', 'ui_clamp_f64']
  },

  // Security, Policy & FFI
  {
    name: 'std.sanitize',
    file: 'std/sanitize.sn',
    category: 'security_ffi',
    targets: 'All',
    summary: { ko: '`Tainted` 입력을 검증·정화해 `Trusted`로 승격하는 보안 살균기 (`E81` 해소)', en: 'Security sanitizers promoting `Tainted` input to `Trusted` (`E81`)' },
    apis: ['sanitize_sql', 'sanitize_html', 'sanitize_path']
  },
  {
    name: 'std.policy',
    file: 'std/policy.sn',
    category: 'security_ffi',
    targets: 'All',
    summary: { ko: '샌드박스/기능 권한 정책 검증 및 감사 헬퍼', en: 'Sandbox and capability policy verification helpers' },
    apis: ['policy_check', 'policy_deny_all']
  },
  {
    name: 'std.effects',
    file: 'std/effects.sn',
    category: 'security_ffi',
    targets: 'All (AOT / ARM64 / WASM / VM)',
    summary: { ko: '재개 가능한 1급 대수적 이펙트 표준 패턴(`Yield` 제너레이터, `State`, 다중 재개 `Choice` 백트래킹, 무-FFI 협력적 `FiberYield` 스케줄러)', en: 'Standard resumable first-class algebraic effects (`Yield` generator, `State`, multi-shot `Choice` backtracking, zero-FFI cooperative `FiberYield` scheduler)' },
    apis: ['Yield::emit', 'State::get', 'State::put', 'Choice::flip', 'fiber_sched_new', 'fiber_sched_spawn', 'fiber_sched_run']
  },
  {
    name: 'std.provide',
    file: 'std/provide.sn',
    category: 'security_ffi',
    targets: 'All (AOT / VM)',
    summary: { ko: 'RAII `provide` 이펙트/서비스 모킹 환경(`MemFs`, `MockClock`, `HttpLoopback` GET/POST·라이브 훅, 중첩 오버라이드, 조기 리턴 누수 0)', en: 'RAII `provide` effect/service mocking (`MemFs`, `MockClock`, `HttpLoopback` GET/POST & live hook, nested overrides, 0-leak unwind)' },
    apis: ['prov_new', 'prov_derive', 'memfs_put', 'loopback_register_method', 'svc_http_post', 'prov_set_http_live_hook']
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
    name: 'std.ffi',
    file: 'std/ffi.sn',
    category: 'security_ffi',
    targets: 'Win / Linux / macOS',
    summary: { ko: 'C 문자열 마샬링, 동적 라이브러리 로딩(`dll_call0..4`) 및 안전한 FFI 브리지', en: 'C-string marshaling, dynamic `dll_call0..4`, and safe FFI bridge helpers' },
    apis: ['ffi_cstr_len', 'dll_open', 'dll_sym', 'dll_call0']
  }
] as const;
