// Auto-extracted from D:\synapse-lang\std\*.sn & packages\synapse-dsp-ui\src\*.sn
// Ground-truth deduplicated public function signatures and required capability effects.

export interface StdModuleApiDetail {
  readonly effects: readonly string[];
  readonly signatures: readonly string[];
}

export const STD_MODULE_API_DETAILS: Readonly<Record<string, StdModuleApiDetail>> = {
  "std.alloc": {
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "io",
      "mem"
    ],
    "signatures": [
      "pub fn fut_sleep_ms(ms: i64) -> i64 effects { io, mem }",
      "pub fn fut_chan_recv(ch: i64) -> i64 effects { mem }",
      "pub fn fut_sock_readable(sock_fd: i64) -> i64 effects { mem }",
      "pub fn fut_timeout(inner_fut: i64, ms: i64) -> i64 effects { io, mem }"
    ]
  },
  "std.async_rt": {
    "effects": [
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn fut_ready(val: i64) -> i64 effects { mem }",
      "pub fn fut_yield_n(n: i64, val: i64) -> i64 effects { mem }",
      "pub fn fut_poll(f: i64) -> i64 effects { mem, ffi }",
      "pub fn fut_result(f: i64) -> i64 effects { mem }",
      "pub fn fut_free(f: i64) -> i64 effects { mem }",
      "pub fn block_on(f: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_new(cap: i64) -> i64 effects { mem }",
      "pub fn rt_spawn(rt: i64, fut: i64) -> i64 effects { mem }",
      "pub fn rt_run_all_sum(rt: i64) -> i64 effects { mem, ffi }",
      "pub fn rt_total_polls(rt: i64) -> i64 effects { mem }",
      "pub fn rt_free(rt: i64) -> i64 effects { mem }",
      "pub fn fut_join2(fa: i64, fb: i64) -> i64 effects { mem }",
      "pub fn fut_select2(fa: i64, fb: i64) -> i64 effects { mem }",
      "pub fn fut_select2_winner(f: i64) -> i64 effects { mem }"
    ]
  },
  "std.atomic": {
    "effects": [
      "mem"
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
    "effects": [
      "ffi",
      "mem"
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
    "effects": [
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn audio_posix_lock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn audio_posix_unlock_ram(ptr: i64, bytes: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.cell": {
    "effects": [
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "io",
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn env_arg_count() -> i64 effects { io, mem }",
      "pub fn env_arg_at(idx: i64, out_buf: i64, max_len: i64) -> i64 effects { io, mem }",
      "pub fn env_get_win(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }",
      "pub fn env_get(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.env_posix": {
    "effects": [
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn env_get_posix(name_cstr: i64, out_buf: i64, max_len: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.f128": {
    "effects": [
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
    "effects": [
      "pure"
    ],
    "signatures": [
      "pub fn f64_is_nan(x: i64) -> i64 effects { pure }",
      "pub fn f64_from_ratio(num: i64, den: i64) -> i64 effects { pure }",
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn wh_open(agent_w: i64, access: i32, proxy_w: i64, bypass_w: i64, flags: i32) -> i64",
      "pub fn wh_set_timeouts(handle: i64, resolve_ms: i32, connect_ms: i32, send_ms: i32, recv_ms: i32) -> i32",
      "pub fn wh_connect(h_sess: i64, host_w: i64, port: i32, reserved: i32) -> i64",
      "pub fn wh_open_req(h_conn: i64, verb_w: i64, path_w: i64, ver_w: i64, ref_w: i64, acc_w: i64, flags: i32) -> i64",
      "pub fn wh_send_req(h_req: i64, hdr_w: i64, hdr_len: i32, opt: i64, opt_len: i32, total_len: i32, ctx: i64) -> i32 effects { mem }",
      "pub fn wh_recv_resp(h_req: i64, reserved: i64) -> i32 effects { mem }",
      "pub fn wh_query_hdrs(h_req: i64, info_lvl: i32, name_w: i64, buf: i64, len_ptr: i64, idx_ptr: i64) -> i32 effects { mem }",
      "pub fn wh_read_data(h_req: i64, buf: i64, to_read: i32, read_out: i64) -> i32 effects { mem }",
      "pub fn wh_close(handle: i64) -> i32 effects { mem }",
      "pub fn https_to_utf16(ascii_ptr: i64) -> i64 effects { mem }",
      "pub fn https_request_ex(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, headers_ascii: i64, body_ptr: i64, body_len: i64, timeout_ms: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_request(method_ascii: i64, host_ascii: i64, port: i64, path_ascii: i64, body_ptr: i64, body_len: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_get(host_ascii: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }",
      "pub fn https_get_status(host_ascii: i64, path_ascii: i64, out_status_ptr: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.https_posix": {
    "effects": [
      "fs_read",
      "fs_write",
      "shell",
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn https_posix_build_url(host: i64, port: i64, path: i64, out_url: i64, cap: i64) -> i64 effects { mem }",
      "pub fn https_posix_available() -> i64 effects { ffi, mem }",
      "pub fn https_posix_get(host_ascii: i64, port: i64, path_ascii: i64, out_buf: i64, max_bytes: i64) -> i64 effects { ffi, fs_read, fs_write, shell, mem }"
    ]
  },
  "std.island": {
    "effects": [
      "pure",
      "mem",
      "gc"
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
    "effects": [
      "mem"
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
    "effects": [
      "mem"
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
      "pub fn json_b_key(out: i64, pos: i64, cap: i64, key_cstr: i64, need_comma: i64) -> i64 effects { mem }"
    ]
  },
  "std.map": {
    "effects": [
      "pure",
      "mem"
    ],
    "signatures": [
      "pub fn map_slot(k: i64, cap: i64) -> i64 effects { pure }",
      "pub fn map_new(init_cap: i64) -> i64 effects { mem }",
      "pub fn map_len(m: i64) -> i64 effects { mem }",
      "pub fn map_insert_raw(ent: i64, cap: i64, k: i64, v: i64) -> i64 effects { mem }",
      "pub fn map_rehash(m: i64, ncap: i64) -> i64 effects { mem }",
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
    "effects": [
      "pure"
    ],
    "signatures": [
      "pub fn abs_i32(v: i32) -> i32 effects { pure }",
      "pub fn min_i32(a: i32, b: i32) -> i32 effects { pure }",
      "pub fn max_i32(a: i32, b: i32) -> i32 effects { pure }",
      "pub fn clamp_i32(v: i32, lo: i32, hi: i32) -> i32 effects { pure }",
      "pub fn sum_range(n: i32) -> i32 effects { pure }",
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [],
    "signatures": []
  },
  "std.rand": {
    "effects": [
      "io",
      "ffi",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "ffi",
      "mem"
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
    "effects": [
      "pure"
    ],
    "signatures": [
      "pub fn bounded_score(raw: Tainted<i32>) -> Result<i32 effects { pure }",
      "pub fn positive_id(raw: Tainted<i32>) -> Result<i32 effects { pure }"
    ]
  },
  "std.simd": {
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "pure",
      "fs_read",
      "fs_write",
      "mem"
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
    "effects": [
      "pure",
      "fs_read",
      "fs_write",
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "pure",
      "fs_read",
      "fs_write",
      "mem"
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
    "effects": [
      "pure",
      "fs_read",
      "fs_write",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn win_create_thread(attr: i64, stack_sz: i64, start_fn: i64, param: i64, flags: i32, tid_out: i64) -> i64",
      "pub fn win_wait_single(handle: i64, ms: i32) -> i32",
      "pub fn win_close_handle(handle: i64) -> i32",
      "pub fn win_cs_init(cs_ptr: i64) -> i64",
      "pub fn win_cs_enter(cs_ptr: i64) -> i64",
      "pub fn win_cs_leave(cs_ptr: i64) -> i64",
      "pub fn win_cs_delete(cs_ptr: i64) -> i64",
      "pub fn thread_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn thread_join(handle: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_new() -> i64 effects { ffi, mem }",
      "pub fn os_mutex_lock(m: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_unlock(m: i64) -> i64 effects { ffi }",
      "pub fn os_mutex_free(m: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.thread_posix": {
    "effects": [
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn posix_pthread_create(tid_out: i64, attr: i64, start_fn: i64, arg: i64) -> i32 effects { ffi, mem }",
      "pub fn posix_pthread_join(tid: i64, retval_out: i64) -> i32 effects { ffi, mem }",
      "pub fn posix_mutex_init(mtx: i64, attr: i64) -> i32 effects { ffi, mem }",
      "pub fn posix_mutex_lock(mtx: i64) -> i32 effects { ffi, mem }",
      "pub fn posix_mutex_unlock(mtx: i64) -> i32 effects { ffi, mem }",
      "pub fn posix_mutex_destroy(mtx: i64) -> i32 effects { ffi, mem }",
      "pub fn thread_posix_spawn(entry_fn_ptr: i64, arg_ptr: i64) -> i64 effects { ffi, mem }",
      "pub fn thread_posix_join(tid: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_new() -> i64 effects { ffi, mem }",
      "pub fn mutex_posix_lock(m: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_unlock(m: i64) -> i64 effects { ffi }",
      "pub fn mutex_posix_free(m: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_css": {
    "effects": [
      "mem"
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
    "effects": [
      "fs_read",
      "ffi",
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn ui_renderer_new(win: i64, prefer_gpu: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_renderer_is_gpu(r: i64) -> i64 effects { mem }",
      "pub fn ui_renderer_present(r: i64, scene: i64, font_atlas: i64) -> i64 effects { ffi, mem }",
      "pub fn ui_renderer_free(r: i64) -> i64 effects { ffi, mem }"
    ]
  },
  "std.ui_render_sw": {
    "effects": [
      "fs_write",
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
    "effects": [
      "pure",
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
    ],
    "signatures": [
      "pub fn ui_sleep_ms(ms: i64) -> i64 effects { ffi }",
      "pub fn ui_sleep_ms(ms: i64) -> i64 effects { pure }",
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
    "effects": [
      "mem"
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
    "effects": [
      "mem"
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
    "effects": [
      "pure",
      "ffi",
      "mem"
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
  }
} as const;
