# 복지앤(WELFAREAND) 소개 홈페이지

복지앤 기업 전용 폐쇄형 복지몰의 B2B 마케팅 사이트. 목표 전환: **무료 구축 상담 신청**.

- 프로젝트 규칙: [`CLAUDE.md`](CLAUDE.md) · 기획 문서: [`docs/`](docs) · 진행 현황·확인 필요: [`PROGRESS.md`](PROGRESS.md) · 배포: [`DEPLOY.md`](DEPLOY.md)
- 배포: Cloudflare Workers (OpenNext) — [`DEPLOY.md`](DEPLOY.md)
- 스택: Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · react-hook-form + zod · lucide-react · pnpm

## 시작하기

```bash
pnpm install
cp .env.example .env.local   # 필요한 값만 채우기 (비워 두면 문의는 서버 콘솔에 출력)
pnpm dev                      # http://localhost:3000
```

| 명령 | 설명 |
|---|---|
| `pnpm lint` / `pnpm typecheck` / `pnpm build` | 품질 게이트 (커밋 전 필수) |
| `pnpm format` | Prettier |
| `pnpm test:e2e` | Playwright 스모크 (빌드 후, 포트 3100에서 자동 기동) |
| `pnpm cf:build` / `pnpm cf:preview` / `pnpm cf:deploy` | Cloudflare Workers 빌드 · 로컬 미리보기 · 배포 (DEPLOY.md 0장) |
| `pnpm screens` | 360/768/1280 스크린샷 → `reports/screens/` (서버 실행 중일 때) |

## 구조

```
app/(marketing)/      페이지: / why service types system cases process contact partner privacy terms
app/api/inquiry/      문의 API (build | partner | brochure)
app/dev/ui/           디자인 시스템 스타일 가이드 (noindex)
components/ui/        프리미티브 (Button, Badge, Mark, StatNumber, Tabs, Accordion …)
components/layout/    Header, Footer, MobileCtaBar, KakaoFloatingButton, Analytics
components/sections/  섹션 (docs/02 섹션 ID와 매칭)
components/forms/     상담 폼, 입점 폼, 소개서 모달
content/              ★ 모든 카피·수치·연락처 (연락처는 content/site.ts 한 곳)
lib/                  analytics, validators, jsonld, seo, rate-limit
```

## 문구·수치 수정

- 모든 텍스트는 `content/*.ts`에 있습니다. 컴포넌트에 카피를 직접 쓰지 않습니다.
- 사실 정보의 유일한 출처는 `docs/01-brand-content-brief.md`입니다. 브리프 수정 후에는 `/sync-content`.
- 서비스 상태는 `status: "live" | "soon" | "dev"` — `soon`/`dev`는 배지가 자동 표시됩니다.
- 고객사 로고 승인 시 `content/cases.ts`의 `logoApproved: true` + `logoSrc`(`public/logos/…`).
