<script lang="ts">
  import { wikiStore } from '../stores/wiki.svelte';
  import CodeBlock from './CodeBlock.svelte';

  type TargetId =
    | 'win-avx2'
    | 'win-sse2'
    | 'linux-x64'
    | 'linux-arm64'
    | 'macos-arm64'
    | 'wasm'
    | 'box-container'
    | 'sandbox-vm';

  interface TargetOption {
    readonly id: TargetId;
    readonly label: string;
    readonly sub: string;
    readonly buildFlag: string;
    readonly outFile: string;
    readonly isVm?: boolean;
  }

  const TARGET_OPTIONS: readonly TargetOption[] = [
    { id: 'win-avx2', label: 'Windows x64', sub: 'PE32+ AVX2/FMA3', buildFlag: '--release', outFile: 'out/app.exe' },
    { id: 'win-sse2', label: 'Windows SSE2', sub: '0-VEX Legacy x64', buildFlag: '--release --cpu sse2', outFile: 'out/app-sse2.exe' },
    { id: 'linux-x64', label: 'Linux x64', sub: 'Static PIE ELF64', buildFlag: '--release --target elf64', outFile: 'out/app-linux' },
    { id: 'linux-arm64', label: 'Linux ARM64', sub: 'PIE ELF64 + NEON', buildFlag: '--release --target arm64-linux', outFile: 'out/app-arm64' },
    { id: 'macos-arm64', label: 'macOS Silicon', sub: '14-Cmd Mach-O', buildFlag: '--release --target arm64-macos', outFile: 'out/app-macos' },
    { id: 'wasm', label: 'WebAssembly', sub: 'WASM 1.0 + WIT', buildFlag: '--release --target wasm --emit-wit', outFile: 'out/app.wasm' },
    { id: 'box-container', label: 'snc box', sub: '0-Docker Container', buildFlag: 'box run', outFile: '', isVm: true },
    { id: 'sandbox-vm', label: 'Sandbox VM', sub: 'Quarantined --vm', buildFlag: '--sandbox', outFile: '', isVm: true }
  ] as const;

  let selectedTarget = $state<TargetId>('win-avx2');
  let fmtCheck = $state<boolean>(false);
  let strictVerify = $state<boolean>(true);
  let emitSnmir = $state<boolean>(false);
  let hardened = $state<boolean>(false);
  let leakFail = $state<boolean>(true);
  let checkCt = $state<boolean>(false);

  let activeTarget = $derived<TargetOption>(
    TARGET_OPTIONS.find((item) => item.id === selectedTarget) ?? TARGET_OPTIONS[0]
  );

  let generatedCommand = $derived.by<string>(() => {
    const lines: string[] = [];
    let step = 1;
    if (fmtCheck) {
      lines.push(`# ${step}) 공식 코드 포매터 멱등 검사 (Fail-Closed)`);
      lines.push(`snc fmt --check src/main.sn`);
      lines.push('');
      step += 1;
    }
    if (strictVerify) {
      const snmirPart = emitSnmir ? ' --emit-snmir build/main.snmir' : '';
      lines.push(`# ${step}) Micro-TCB 엄격 검증 (0-unsafe, SMT 계약 증명)`);
      lines.push(`snc verify src/main.sn --strict --forbid-unsafe${snmirPart}`);
      lines.push('');
      step += 1;
    }
    if (activeTarget.id === 'box-container') {
      lines.push(`# ${step}) 초경량 네이티브 컨테이너 / VM 샌드박스 격리 실행 (Docker 0%)`);
      lines.push(`snc box check --json`);
      lines.push(`snc box run --vm --mem 64 --max-steps 20000000${leakFail ? ' --leak-fail' : ''} src/main.sn`);
    } else if (activeTarget.isVm) {
      const vmFlags = ['--sandbox'];
      if (leakFail) vmFlags.push('--leak-fail');
      if (checkCt) vmFlags.push('--check-ct');
      lines.push(`# ${step}) 세대 격리 바이트코드 샌드박스 VM 실행`);
      lines.push(`snc run src/main.sn ${vmFlags.join(' ')}`);
    } else {
      const flags = [activeTarget.buildFlag];
      if (hardened) flags.push('--hardened');
      lines.push(`# ${step}) ${activeTarget.label} (${activeTarget.sub}) 직접 기계어 빌드`);
      lines.push(`snc build src/main.sn ${flags.join(' ')} -o ${activeTarget.outFile}`);
    }
    return lines.join('\n');
  });
</script>

<div class="space-y-4 rounded-lg border border-white/10 bg-[var(--bg-panel)] p-5">
  <div class="flex flex-wrap items-end justify-between gap-2">
    <div>
      <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">INTERACTIVE CLI BUILDER · snc v9.1.0 (5 MiB Frontier · F128)</div>
      <h3 class="mt-1 mb-0 text-base font-bold text-white/95">
        {wikiStore.locale === 'ko' ? '타깃 · 보안 옵션별 snc 명령 생성기' : 'Target & Security Option CLI Builder'}
      </h3>
    </div>
    <span class="font-mono text-[11px] text-[var(--muted)]">
      {activeTarget.label} · {activeTarget.sub}
    </span>
  </div>

  <!-- Target Selector -->
  <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-8" role="radiogroup" aria-label="Target platform">
    {#each TARGET_OPTIONS as opt (opt.id)}
      <button
        type="button"
        role="radio"
        aria-checked={selectedTarget === opt.id}
        class={[
          'dsp-btn flex flex-col items-start rounded-md border px-2.5 py-2 text-left',
          selectedTarget === opt.id
            ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--ink)]'
            : 'border-[var(--border-fg)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
        ]}
        onclick={() => {
          selectedTarget = opt.id;
        }}
      >
        <span class="font-mono text-[11px] font-semibold">{opt.label}</span>
        <span class="mt-0.5 text-[10px] text-[var(--muted)]">{opt.sub}</span>
      </button>
    {/each}
  </div>

  <!-- Option Toggles -->
  <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-secondary)]">
    <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
      <input type="checkbox" bind:checked={fmtCheck} class="accent-[var(--accent)]" />
      <span class="font-mono">snc fmt --check</span>
    </label>
    <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
      <input type="checkbox" bind:checked={strictVerify} class="accent-[var(--accent)]" />
      <span class="font-mono">--strict --forbid-unsafe</span>
    </label>
    {#if strictVerify}
      <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
        <input type="checkbox" bind:checked={emitSnmir} class="accent-[var(--accent)]" />
        <span class="font-mono">--emit-snmir</span>
      </label>
    {/if}
    {#if activeTarget.isVm}
      <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
        <input type="checkbox" bind:checked={leakFail} class="accent-[var(--accent)]" />
        <span class="font-mono">--leak-fail</span>
      </label>
      <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
        <input type="checkbox" bind:checked={checkCt} class="accent-[var(--accent)]" />
        <span class="font-mono">--check-ct</span>
      </label>
    {:else}
      <label class="inline-flex cursor-pointer items-center gap-1.5 select-none">
        <input type="checkbox" bind:checked={hardened} class="accent-[var(--accent)]" />
        <span class="font-mono">--hardened</span>
      </label>
    {/if}
  </div>

  <CodeBlock lang="bash" filename={`snc — ${activeTarget.label}`} code={generatedCommand} />
</div>
