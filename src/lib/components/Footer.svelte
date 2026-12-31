<script lang="ts">
  import { SITE_CONFIG, UI_LABELS, t } from '../config/site';
  import { wikiStore } from '../stores/wiki.svelte';
</script>

<footer class="border-t border-white/10 bg-[var(--bg-footer)]">
  <div class="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
    <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
      <div class="col-span-2 space-y-3 md:col-span-1">
        <a
          href="/"
          class="inline-flex items-center gap-2 no-underline"
          onclick={(e) => {
            e.preventDefault();
            wikiStore.navigateHome();
          }}
        >
          <img
            src="/icon.png"
            alt="Synapse Lang"
            width="24"
            height="24"
            class="h-6 w-6 rounded-[5px] border border-white/12 bg-black/50 object-contain p-0.5"
          />
          <span class="text-sm font-semibold tracking-tight text-white/92">
            {SITE_CONFIG.name}
          </span>
        </a>
        <p class="m-0 text-xs leading-relaxed text-white/50">
          {wikiStore.locale === 'ko'
            ? '외부 툴체인 0% 자가 호스팅 시스템 프로그래밍 언어. AOT 네이티브 컴파일러 + 프로덕션 바이트코드 VM.'
            : 'Zero-dependency self-hosting systems language uniting an AOT native compiler and production bytecode VM.'}
        </p>
      </div>

      <div>
        <div class="gestalt-sublabel mb-3">
          {wikiStore.locale === 'ko' ? '문서 & 학습' : 'Learn & Docs'}
        </div>
        <ul class="m-0 list-none space-y-2 p-0 text-xs">
          <li>
            <a
              href="/playground"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigatePath('/playground');
              }}
            >
              {wikiStore.locale === 'ko' ? '플레이그라운드 (WASM)' : 'Playground (WASM)'}
            </a>
          </li>
          <li>
            <a
              href="/docs/tour"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('tour');
              }}
            >
              {wikiStore.locale === 'ko' ? '빠른 시작' : 'Quickstart'}
            </a>
          </li>
          <li>
            <a
              href="/docs/overview"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('overview');
              }}
            >
              {wikiStore.locale === 'ko' ? '언어 개요' : 'Language Overview'}
            </a>
          </li>
          <li>
            <a
              href="/docs/own-island"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('own-island');
              }}
            >
              OWN-ISLAND
            </a>
          </li>
          <li>
            <a
              href="/docs/vm-interpreter"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('vm-interpreter');
              }}
            >
              {wikiStore.locale === 'ko' ? '프로덕션 VM & 샌드박스' : 'Production VM & Sandbox'}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <div class="gestalt-sublabel mb-3">
          {wikiStore.locale === 'ko' ? '레퍼런스' : 'Reference'}
        </div>
        <ul class="m-0 list-none space-y-2 p-0 text-xs">
          <li>
            <a
              href="/install"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigatePath('/install');
              }}
            >
              {wikiStore.locale === 'ko' ? '설치 & 체크섬' : 'Install & Checksums'}
            </a>
          </li>
          <li>
            <a
              href="/benchmarks"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigatePath('/benchmarks');
              }}
            >
              {wikiStore.locale === 'ko' ? '8개 언어 벤치마크' : '8-Language Benchmarks'}
            </a>
          </li>
          <li>
            <a
              href="/docs/stdlib-catalog"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('stdlib-catalog');
              }}
            >
              {wikiStore.locale === 'ko' ? '표준 라이브러리 (68모듈)' : 'Standard Library (68)'}
            </a>
          </li>
          <li>
            <a
              href="/docs/error-codes"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('error-codes');
              }}
            >
              {wikiStore.locale === 'ko' ? '진단 코드 (E10–E104)' : 'Diagnostics (E10–E104)'}
            </a>
          </li>
          <li>
            <a
              href="/docs/security-dual-verifier"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('security-dual-verifier');
              }}
            >
              {wikiStore.locale === 'ko' ? '보안 · 이중 검증 (.snmir v2)' : 'Security & Dual-Verifier'}
            </a>
          </li>
          <li>
            <a
              href="/docs/changelog"
              class="text-white/60 no-underline hover:text-white"
              onclick={(e) => {
                e.preventDefault();
                wikiStore.navigate('changelog');
              }}
            >
              {wikiStore.locale === 'ko' ? '릴리즈 노트 (v8.0.0 LTS)' : 'Release Notes (v8.0.0 LTS)'}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <div class="gestalt-sublabel mb-3">
          {wikiStore.locale === 'ko' ? '생태계 & 링크' : 'Ecosystem'}
        </div>
        <ul class="m-0 list-none space-y-2 p-0 text-xs">
          <li>
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              GitHub ↗
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.links.codespaces}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              GitHub Codespaces ↗
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.links.npm}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              npm (synapse-lang) ↗
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.links.vscodeMarketplace}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              VS Code Marketplace ↗
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.links.openVsx}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              Open VSX Registry ↗
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.links.synapseKit}
              target="_blank"
              rel="noopener noreferrer"
              class="text-white/60 no-underline hover:text-white"
            >
              Synapse Kit ↗
            </a>
          </li>
          <li>
            <a href="/llms.txt" class="text-white/60 no-underline hover:text-white">
              llms.txt (AI Docs)
            </a>
          </li>
          <li>
            <a href="/feed.xml" class="text-white/60 no-underline hover:text-white">
              Atom Feed (/feed.xml)
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-10 border-t border-white/[0.08] pt-5 text-[11px] leading-relaxed text-[var(--muted)]">
      <p class="m-0">{t(UI_LABELS.footerNotice, wikiStore.locale)}</p>
    </div>
  </div>
</footer>
