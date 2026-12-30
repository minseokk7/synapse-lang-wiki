# Synapse Lang Official Wiki (`snc` v7.0.0)

Synapse Lang (`synapse-sn/synapse-lang`) 공식 문서·학습 매뉴얼·브라우저 WASM 플레이그라운드 사이트 (`https://sn.minseok.online`)입니다.
저장소 위치: `https://github.com/synapse-sn/synapse-lang-wiki`

## 기술 스택
- **Svelte 5** (Runes) + **TypeScript (strict)**
- **Vite 6** + **Tailwind CSS v4** + **WebAssembly 1.0** (`synapse_playground.wasm`)
- **패키지 매니저**: `bun` 전용

## 주요 기능
- 한/영 (`KO` / `EN`) 실시간 전환 및 `localStorage` 보존
- `Ctrl+K` / `/` 전역 실시간 검색 모달 (34개 문서 · 17챕터 매뉴얼 · **68개 `std/*` + `dsp_ui` (1,187 API)** · **`E10`–`E104` 47개 오류 코드** 통합 검색)
- 브라우저 100% 로컬 WASM 샌드박스 플레이그라운드 (Micro-TCB 검증, 보안 진단 원클릭 수정, 세대 격리 힙 검사)
- 인터랙티브 `snc` CLI 명령 빌더 (8종 타깃 · 보안/검증 옵션 실시간 조합)
- 8개 언어 Benchmarks Game 실측 비교 차트 & OWN-ISLAND 5계층 메모리 인터랙티브 랙
- AI 코딩 에이전트용 `/llms.txt` · `/llms-full.txt` 및 Atom 릴리즈 피드 `/feed.xml` 자동 생성

## 로컬 개발 & 검증
```powershell
bun install
bun scripts/gen-manifest.ts
bun run check
bun run build
bun run verify
bun run dev
```

## 프로덕션 배포 (Cloudflare Pages)
`synapse-sn/synapse-lang-wiki` `main` 브랜치 푸시 시 Cloudflare Pages(`sn.minseok.online`)로 자동 빌드·배포됩니다.
