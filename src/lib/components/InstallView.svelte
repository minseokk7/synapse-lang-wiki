<script lang="ts">
  import { onMount } from 'svelte';
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
  import CodeBlock from './CodeBlock.svelte';
  import CliCommandBuilder from './CliCommandBuilder.svelte';
  import Footer from './Footer.svelte';
  import ReleaseAssetsBox from './ReleaseAssetsBox.svelte';

  type PlatformTab = 'windows' | 'linux' | 'bun' | 'scoop' | 'winget' | 'vscode';

  let activeTab = $state<PlatformTab>('windows');
  let detectedOs = $state<string>('');

  onMount(() => {
    try {
      const ua = navigator.userAgent.toLowerCase();
      if (ua.includes('windows')) {
        activeTab = 'windows';
        detectedOs = 'Windows x86-64';
      } else if (ua.includes('linux') && !ua.includes('android')) {
        activeTab = 'linux';
        detectedOs = 'Linux x86-64';
      } else if (ua.includes('mac')) {
        activeTab = 'linux';
        detectedOs = 'macOS Apple Silicon';
      }
    } catch {
      detectedOs = '';
    }
  });

  const TABS: readonly { id: PlatformTab; label: string; sub: string }[] = [
    { id: 'windows', label: 'Windows (1-Line)', sub: 'PowerShell · PATH + 아이콘' },
    { id: 'linux', label: 'Linux / macOS', sub: 'x64 · ARM64 · Silicon' },
    { id: 'bun', label: 'Bun / npm', sub: 'bun add -g synapse-lang' },
    { id: 'scoop', label: 'Scoop', sub: 'Windows Bucket' },
    { id: 'winget', label: 'WinGet', sub: 'v8.0.0 LTS 매니페스트' },
    { id: 'vscode', label: 'VS Code / Open VSX', sub: 'LSP 3.0 + Live DAP' }
  ];
</script>

<main id="main-content" class="min-w-0 flex-1">
  <div class="mx-auto max-w-[1040px] space-y-12 px-5 py-12 sm:px-8">
    <!-- Header -->
    <header class="space-y-3 border-b border-white/10 pb-8">
      <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span class="text-[var(--accent-text)]">INSTALL · ZERO TOOLCHAIN</span>
        {#if detectedOs}
          <span class="text-white/25">/</span>
          <span class="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-[var(--ok)]">
            {wikiStore.locale === 'ko' ? `감지된 환경: ${detectedOs}` : `Detected: ${detectedOs}`}
          </span>
        {/if}
      </div>

      <h1 class="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {wikiStore.locale === 'ko' ? 'Synapse Lang 설치' : 'Install Synapse Lang'}
      </h1>

      <p class="m-0 max-w-[66ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
        {wikiStore.locale === 'ko'
          ? '관리자 권한·LLVM·MSVC·Cargo 없이 3초 만에 단일 컴파일러 + 프로덕션 VM(snc)을 설치합니다. 모든 공식 바이너리는 SHA-256 무결성 검증을 지원합니다.'
          : 'Install the single snc binary (AOT compiler + production VM) in 3 seconds with zero admin rights, LLVM, MSVC, or Cargo. Every official binary ships with SHA-256 verification.'}
      </p>

      <div class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[var(--bg-panel)] px-4 py-3">
        <div class="text-xs text-[var(--ink-secondary)]">
          <span class="font-mono font-semibold text-[var(--accent-text)]">ZERO-INSTALL</span>
          <span class="mx-1.5 text-white/25">·</span>
          <span>
            {wikiStore.locale === 'ko'
              ? '설치 전에 브라우저 WASM 플레이그라운드 또는 GitHub Codespaces에서 바로 실행해 보세요.'
              : 'Want to try Synapse Lang first without downloading? Launch the Browser WASM Playground or GitHub Codespaces.'}
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="dsp-btn inline-flex h-8 items-center gap-1.5 rounded-md bg-[var(--accent-btn)] px-3 font-mono text-[11px] font-semibold text-white hover:bg-[var(--accent-btn-hover)]"
            onclick={() => wikiStore.navigatePath('/playground')}
          >
            <span>{wikiStore.locale === 'ko' ? 'WASM 플레이그라운드 →' : 'WASM Playground →'}</span>
          </button>
          <a
            href={SITE_CONFIG.links.codespaces}
            target="_blank"
            rel="noopener noreferrer"
            class="dsp-btn inline-flex h-8 items-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-3 font-mono text-[11px] font-medium text-white/85 no-underline hover:border-white/25 hover:text-white"
          >
            <span>GitHub Codespaces ↗</span>
          </a>
        </div>
      </div>
    </header>

    <!-- Interactive Platform Installer -->
    <section class="space-y-4">
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" role="tablist" aria-label="Install methods">
        {#each TABS as tab (tab.id)}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            class={[
              'dsp-btn flex flex-col items-start rounded-lg border p-3.5 text-left',
              activeTab === tab.id
                ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--ink)]'
                : 'border-[var(--border-fg)] bg-[var(--bg-panel)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
            ]}
            onclick={() => {
              activeTab = tab.id;
            }}
          >
            <span class="font-mono text-xs font-semibold">{tab.label}</span>
            <span class="mt-1 text-[11px] text-[var(--muted)]">{tab.sub}</span>
          </button>
        {/each}
      </div>

      {#if activeTab === 'windows'}
        <CodeBlock
          lang="powershell"
          filename="Windows PowerShell (권장)"
          code={`# 1줄 설치: snc.exe 다운로드 + 사용자 PATH 등록 + .sn/.snb 탐색기 아이콘 연결
irm ${SITE_CONFIG.links.installPs1} | iex

# 설치 확인 및 즉시 평가
snc --version
snc eval "21 * 2"`}
        />
      {:else if activeTab === 'linux'}
        <CodeBlock
          lang="bash"
          filename="Linux (x86-64 / ARM64) & macOS Apple Silicon (sh / bash / zsh)"
          code={`# OS·아키텍처 자동 감지(Linux x64/ARM64 · macOS Apple Silicon) + SHA-256 Fail-Closed 검증
curl -fsSL ${SITE_CONFIG.links.installSh} | sh

# 설치 확인 및 즉시 실행
snc --version
snc eval "21 * 2"`}
        />
      {:else if activeTab === 'bun'}
        <CodeBlock
          lang="bash"
          filename="Bun / npm Registry (Zero-Dep Wrapper)"
          code={`# Bun 전역 설치 (SHA-256 검증 + Windows 구형 CPU 자동 SSE2 폴백)
bun add -g synapse-lang
snc --version

# 전역 설치 없이 즉시 실행
bunx synapse-lang eval "21 * 2"

# 구형 x86-64 CPU에서 SSE2 바이너리 강제 선택
SYNAPSE_CPU=sse2 snc --version`}
        />
      {:else if activeTab === 'scoop'}
        <CodeBlock
          lang="powershell"
          filename="Scoop (Windows)"
          code={`# 매니페스트 1줄 설치
scoop install ${SITE_CONFIG.links.scoopManifest}

# 또는 공식 버킷 등록 후 설치
scoop bucket add synapse https://github.com/synapse-sn/synapse-lang
scoop install synapse
snc --version`}
        />
      {:else if activeTab === 'winget'}
        <CodeBlock
          lang="powershell"
          filename="WinGet v8.0.0 Final LTS Manifest (Windows)"
          code={`# 공식 WinGet 8.0.0 Final LTS 매니페스트 검증 및 로컬 설치
git clone --depth 1 https://github.com/synapse-sn/synapse-lang.git
winget validate --manifest .\\synapse-lang\\packaging\\winget\\manifests\\s\\SynapseSN\\SynapseLang\\8.0.0
winget install --manifest .\\synapse-lang\\packaging\\winget\\manifests\\s\\SynapseSN\\SynapseLang\\8.0.0`}
        />
      {:else}
        <CodeBlock
          lang="bash"
          filename="VS Code Marketplace & Open VSX (v8.0.0 LTS)"
          code={`# VS Code 공식 마켓플레이스 원클릭 설치 (synapse-sn.synapse-snc)
code --install-extension synapse-sn.synapse-snc

# Cursor / Windsurf / VSCodium (Open VSX: synapse-sn.synapse-lang)
codium --install-extension synapse-sn.synapse-lang`}
        />
      {/if}
    </section>

    <!-- Interactive CLI Command Builder -->
    <section>
      <CliCommandBuilder />
    </section>

    <!-- Official Release Binaries + SHA-256 -->
    <section class="space-y-4">
      <div>
        <div class="gestalt-sublabel font-mono text-[var(--ok)]">CHECKSUMS · FIPS 180-4 SHA-256</div>
        <h2 class="mt-1 mb-0 text-xl font-bold tracking-tight text-white/95">
          {wikiStore.locale === 'ko' ? '공식 독립 바이너리 & SHA-256 검증' : 'Official Standalone Binaries & SHA-256'}
        </h2>
        <p class="mt-1.5 mb-0 text-sm text-[var(--ink-secondary)]">
          {wikiStore.locale === 'ko'
            ? '구형 AVX2 미지원 x86-64 서버·VM에서는 0-VEX 감사 완료된 `snc-sse2.exe`를 사용하세요.'
            : 'Use the 0-VEX audited `snc-sse2.exe` build on legacy x86-64 VMs or servers without AVX2/FMA3.'}
        </p>
      </div>

      <ReleaseAssetsBox />

      <CodeBlock
        lang="powershell"
        filename="Verify SHA-256 Integrity"
        code={`# Windows PowerShell 검증
Get-FileHash .\\snc.exe -Algorithm SHA256

# snc 자체 내장 SHA-256 검증기
snc hash .\\snc.exe`}
      />
    </section>

    <!-- Editor Extensions + Next Steps -->
    <section class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-6">
        <div class="gestalt-sublabel font-mono text-[var(--accent-text)]">IDE · LSP 3.0 + DAP</div>
        <h2 class="mt-1.5 mb-2 text-lg font-semibold text-white/95">
          {wikiStore.locale === 'ko' ? 'VS Code / Cursor / VSCodium 확장' : 'VS Code / Cursor / VSCodium Extension'}
        </h2>
        <p class="mt-0 mb-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {wikiStore.locale === 'ko'
            ? '내장 `snc lsp`(진단·호버·정의 이동·이름 변경·인레이 힌트)와 `snc dap`(라이브 브레이크포인트 디버거)가 바로 활성화됩니다.'
            : 'Automatically wires built-in `snc lsp` (diagnostics, hover, go-to-definition, rename) and `snc dap` (live breakpoint debugger).'}
        </p>
        <div class="flex flex-wrap gap-2">
          <a
            href={SITE_CONFIG.links.vscodeMarketplace}
            target="_blank"
            rel="noopener noreferrer"
            class="dsp-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-btn)] px-3.5 py-2 text-xs font-semibold text-white no-underline hover:bg-[var(--accent-btn-hover)]"
          >
            VS Code Marketplace ↗
          </a>
          <a
            href={SITE_CONFIG.links.openVsx}
            target="_blank"
            rel="noopener noreferrer"
            class="dsp-btn inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/90 no-underline hover:border-white/25"
          >
            Open VSX Registry ↗
          </a>
        </div>
      </div>

      <div class="rounded-lg border border-white/10 bg-[var(--bg-panel)] p-6">
        <div class="gestalt-sublabel font-mono text-[var(--ok)]">NEXT STEP</div>
        <h2 class="mt-1.5 mb-2 text-lg font-semibold text-white/95">
          {wikiStore.locale === 'ko' ? '설치 후 검증 워크플로우' : 'Post-Install Verification'}
        </h2>
        <p class="mt-0 mb-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {wikiStore.locale === 'ko'
            ? '프로젝트를 생성하고 Micro-TCB 검증 → 프로덕션 VM 실행 → 네이티브 릴리즈 빌드까지 한 번에 확인하세요.'
            : 'Scaffold a project, run strict Micro-TCB verification, test inside the production VM, and emit a native release binary.'}
        </p>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="dsp-btn rounded-md border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white hover:border-white/25 hover:bg-white/[0.1]"
            onclick={() => wikiStore.navigate('tour')}
          >
            {t(UI_LABELS.homeStartBtn, wikiStore.locale)} →
          </button>
          <button
            type="button"
            class="dsp-btn rounded-md border border-white/10 bg-transparent px-3.5 py-2 text-xs font-medium text-white/75 hover:border-white/20 hover:text-white"
            onclick={() => wikiStore.navigate('ide-debugging')}
          >
            {wikiStore.locale === 'ko' ? 'IDE · 디버깅 가이드 →' : 'IDE & Debugging Guide →'}
          </button>
        </div>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="m-0 text-lg font-semibold text-white/95">
        {wikiStore.locale === 'ko' ? '빠른 검증 커맨드' : 'Verify Your Installation'}
      </h2>
      <CodeBlock
        lang="powershell"
        filename="Quick Verification"
        code={`snc init hello_synapse
cd hello_synapse

# 1) 정적 Micro-TCB 감사 (unsafe 0건, SMT 계약 검증)
snc verify src\\main.sn --strict --forbid-unsafe

# 2) 프로덕션 VM 즉시 실행 & 샌드박스 누수 감사
snc run src\\main.sn --vm
snc run src\\main.sn --sandbox --leak-fail

# 3) 최적화 네이티브 실행 파일 생성
snc build src\\main.sn --release -o out\\hello.exe`}
      />
    </section>
  </div>

  <Footer />
</main>
