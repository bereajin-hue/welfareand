# PROGRESS — 복지앤 소개 홈페이지

> 기준 문서: `CLAUDE.md`, `docs/01~04`, `prompts/phase-prompts.md` · 최종 갱신 2026-12-07

## Phase 체크리스트

- [x] **Phase 0 셋업** — Next.js 16.5 (App Router, Turbopack, Cache Components) · React 19.3 · Tailwind v4(CSS `@theme`) · TS strict · pnpm. scripts: `lint` / `typecheck` / `format` / `test:e2e` / `screens`, Prettier(+tailwind plugin), `.env.example`
- [x] **Phase 1 디자인 시스템** — `app/globals.css` 토큰(컬러·타이포·radius·그림자), Pretendard Variable self-host(dynamic subset), 전역 `word-break: keep-all`, `components/ui/*` 13종 + `/dev/ui` 스타일 가이드(noindex)
- [x] **Phase 2 콘텐츠 & 공통 레이아웃** — `content/*.ts` 전 카피 분리, Header(GNB·대표번호·소개서·CTA)·모바일 시트·Footer·MobileCtaBar·KakaoFloatingButton(URL 없으면 숨김), `lib/analytics.ts`, Organization JSON-LD
- [x] **Phase 3 메인** — H-01 ~ H-11 전 섹션
- [x] **Phase 4 서브페이지** — /why, /service, /types(탭+퀴즈→`/contact?type=`), /system(토글+대시보드 핫스팟), /cases(로고 미승인→업종 카드), /process(비용처리 표·모바일 카드·세무 고지·FAQPage JSON-LD)
- [x] **Phase 5 전환** — zod 공용 스키마(`build|partner|brochure`), /contact 폼(RHF, `?type=`·`?inquiry=` 프리필, 동의 필수, honeypot, 제출 상태), `POST /api/inquiry`(검증→rate limit→Resend 또는 콘솔→웹훅), /contact/thanks(generate_lead), /partner 폼, 소개서 요청 모달, /privacy·/terms 골격
- [x] **Phase 6 SEO·성능·QA** — 페이지별 metadata·canonical·OG, sitemap/robots, OG 이미지(브랜드 블루+슬로건), BreadcrumbList, QA 리포트(`reports/qa-20261207.md`), 스크린샷(`reports/screens/` 360·768·1280), Playwright 스모크 44건
- [x] **Phase 7 배포 준비** — `DEPLOY.md`(Cloudflare 기본, Vercel 대안), `next.config.ts` 보안 헤더(CSP·XFO·Referrer·HSTS·Permissions) 적용

## 품질 게이트 현황

| 항목 | 결과 |
|---|---|
| `pnpm lint` / `typecheck` / `build` | ✅ 통과 (20 라우트, 정적 생성) |
| Playwright 스모크 (desktop + Pixel 7) | ✅ 44/44 |
| 가로 스크롤 (360/768/1280, 10페이지) | ✅ 없음 · 콘솔 에러 0 · CSP 위반 0 |
| Lighthouse 모바일 (9페이지) | Accessibility 100 · Best Practices 96~100 · SEO 100 · **Performance 75~88** |
| Lighthouse 데스크톱 (/, /contact) | Performance 99~100 · Accessibility 100 · SEO 100 |

> ⚠️ DoD의 Performance ≥ 90은 **데스크톱 충족 / 모바일 미달**. 모바일 측정은 로컬 컨테이너 + Lighthouse 모의 저속 4G 기준이며, 초기 JS 약 208KB(gzip) 중 약 165KB가 React 19 + Next 16 런타임 기본분입니다(목표 150KB 미달 원인). 앱 코드는 ~40KB. Vercel 배포 후 PageSpeed Insights로 재측정 필요.

## 하네스 대비 변경·판단 사항

- `content/types.d.ts` → **`content/schema.d.ts`**: /types 페이지 콘텐츠(`content/types.ts`)와 import 경로 충돌.
- **framer-motion 제거**: SSR 시 `opacity:0`으로 렌더링되어 크롤러·reduced-motion 사용자에게 콘텐츠가 숨는 문제 → IntersectionObserver + CSS(`Reveal`)로 대체(동일 스펙: fade-up 16px·0.5s·stagger 0.08s, reduced-motion 비활성).
- **shadcn/ui 미도입**: 필요한 프리미티브를 토큰 기반으로 직접 구현(의존성 최소화).
- 소개서 요청 모달은 클릭 시 동적 로드(zod·RHF를 첫 로드에서 제외). CSS는 `experimental.inlineCss`로 인라인.
- 디자인 토큰 추가: `ink-600`(muted 배경 위 캡션 대비), `danger`(폼 에러 텍스트 — `accent-red`는 작은 글자 대비 3.9:1로 미달), `ink-300/200`, `soon-*`, `kakao`.
- H-01 "임직원 후기 말풍선 2개(샘플)": 브리프에 임직원 후기가 없어 **도입 사례의 실제 인용문 2개(실명 마스킹)**로 대체 — 후기 날조 방지.
- H-11 미니 폼 대신 Q1~Q4 안내 + 상담 신청/전화 버튼(폼은 /contact 하나로 일원화).
- 장보기·새벽배송 카드: 브리프상 "새벽배송(예정, 일부지역)"이나 사이트맵이 카드 전체를 "(예정)"으로 표기 → 보수적으로 **카드 전체 오픈 예정** 처리.
- 명품관: 브랜드 실명(프라다 등) 미표기 — 상표 노출 리스크 회피.
- 고객사 그리드·마퀴: 로고 미승인 상태라 **고객사명도 노출하지 않고 업종만** 표시(`clients[].logoApproved=true` 시 이름·로고 표시).

## Cloudflare 배포 준비 (2026-12-07)

- [x] OpenNext for Cloudflare 설정 (`wrangler.jsonc`, `open-next.config.ts`, `pnpm cf:*`)
- [x] Cloudflare 런타임(wrangler) 로컬 검증: 스모크 44/44, Worker 에러 0, 업로드 1.5MB(gzip)
- [x] `cacheComponents` 비활성화 (OpenNext Cloudflare 미지원 → 요청이 멈추는 문제) — 전 페이지 SSG
- [x] OG 이미지 정적 파일화 (`public/og.png`) — Workers에서 폰트 파일 읽기 불가
- [x] 프리뷰 검색 차단 스위치 `NEXT_PUBLIC_NOINDEX=1`
- [ ] **담당자 작업:** Cloudflare 대시보드에서 GitHub 저장소 연결 (DEPLOY.md 0장)

## 확인 필요 (담당자 확정 대기)

### 문서 간 불일치 (docs/01 9·10장)
- [ ] **구축 문의 대표번호**: 소개서 032-719-3366 / 요약본 1661-5411 → 현재 **1661-5411** (`content/site.ts` 한 곳에서 교체)
- [ ] **상품 수**: 소개서 8만 여 개 / 요약본 5만 여 개 → 현재 **5만 여 개** (`content/stats.ts productCount`)
- [ ] 고객센터 1668-1317(소개서 카카오 채널 화면)은 사이트 미노출 — 게재 여부 확인

### "예정"/"개발 중" 서비스 오픈 여부 (현재 배지 표기)
- [ ] AND클럽 특별관 / AND클럽 가입 신청 (오픈 예정)
- [ ] 장보기·새벽배송(일부 지역), 명품관 (오픈 예정)
- [ ] 무료 노안검진·스케일링, 무료 복지 서비스, 생활안정 서비스, 어학·교육, e-book 할인권·무료도서 (오픈 예정)
- [ ] 관리자 사용 제한(제한 카테고리·키워드) (개발 중)

### TODO(확인필요) 항목
- [ ] 고객사 **로고 사용 허락** (12개사) → `content/cases.ts` `logoApproved`
- [ ] **카카오톡 채널 URL** → `NEXT_PUBLIC_KAKAO_CHANNEL_URL` (없으면 버튼 숨김)
- [ ] **서비스 소개서 PDF** 공개 URL → `NEXT_PUBLIC_BROCHURE_URL` (없으면 "이메일로 발송" 안내)
- [ ] **응대 SLA** ("영업일 기준 1일 이내" 문구 보류) → `content/forms.ts thanksPage`
- [ ] **도입 소요 기간** (FAQ 6번 "상담 시 안내") → `content/process.ts`
- [ ] 구축 상담 전화 **운영시간**(현재 고객센터 시간 평일 09~18시 사용)
- [ ] 개인정보처리방침: 보유 기간, 처리 위탁 업체, 보호책임자, 시행일 → `content/legal.ts`
- [ ] 이용약관 세부 조항 (법무 검토)
- [ ] Footer 법정 표기: 대표자명, 사업자등록번호, 통신판매업 신고번호
- [ ] **타사 비교표 법무 검토**(비교광고)
- [ ] **도메인**: 기존 welfarekorea.kr 교체 여부 → `NEXT_PUBLIC_SITE_URL`
- [ ] 에셋: 로고 원본 SVG, 앱·관리자 대시보드·인천e몰 고해상도 캡처 (현재 `ImagePlaceholder`) — 대시보드 수령 시 `content/system.ts adminHotspots` 좌표 조정
- [ ] 문의 수신 메일·발신 도메인(Resend 도메인 인증), 웹훅(구글시트/슬랙/CRM) 대상

## 남은 TODO (개발)

- [ ] 실제 에셋 수령 후 `next/image`로 교체 (LCP 이미지 `priority`)
- [ ] 다중 인스턴스 대비 rate limit 저장소(Upstash/Vercel KV) 교체 — 현재 인스턴스 메모리
- [ ] Vercel 배포 후 PageSpeed Insights 모바일 재측정 및 필요 시 폰트 서브셋 축소
