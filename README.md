# Synapse Lang Official Wiki (`snc`)

Synapse Lang (`synapse-sn/synapse-lang`) 전용 공식 문서 위키 프로젝트입니다.
기존 Synapse Kit 사이트(`synapse.minseok.online`)와 분리되어 독립 빌드·배포되도록 설계되었습니다.

## 기술 스택
- **Svelte 5** (Runes) + **TypeScript (strict)**
- **Vite 6** + **Tailwind CSS v4**
- **패키지 매니저**: `bun` 전용

## 주요 기능
- 한/영 (`KO` / `EN`) 실시간 전환 및 `localStorage` 보존
- `Ctrl+K` / `/` 전역 실시간 검색 모달 (문서·섹션·55개 `std/*` 모듈·`E10`–`E96` 오류 코드 통합 검색)
- 자체 `.sn` / PowerShell / Bash 구문 하이라이터 + 1클릭 복사
- 8개 언어 Benchmarks Game 실측 비교 인터랙티브 차트 (Log / Linear / Table 전환)
- OWN-ISLAND 5계층 하이브리드 메모리 다이어그램
- 55개 표준 라이브러리 필터 탐색기 & `E10`–`E96` 오류 코드 Fix-It 테이블
- 네이티브 `scroll-target-group` + `IntersectionObserver` 폴백 ScrollSpy & 모바일 스와이프 `<dialog>` 드로어

## 로컬 개발 & 검증
```powershell
bun install
bun run check
bun run dev
```

## 프로덕션 빌드 & Cloudflare Pages 배포
```powershell
bun run build
bunx wrangler pages deploy dist --project-name synapse-lang-wiki
```
