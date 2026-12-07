# 04. 기술 명세

## 1. 초기 셋업

```bash
pnpm create next-app@latest welfareand-web --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*"
pnpm add framer-motion lucide-react react-hook-form zod @hookform/resolvers clsx tailwind-merge
pnpm add -D prettier prettier-plugin-tailwindcss
pnpm dlx shadcn@latest init
```
- 착수 시 Next.js / Tailwind 최신 안정 버전과 설정 방식(Tailwind v4는 CSS 기반 `@theme`)을 확인하고 그에 맞춘다.
- `package.json` scripts: `dev`, `build`, `start`, `lint`, `typecheck`(`tsc --noEmit`), `format`

## 2. 콘텐츠 레이어 (`content/`)

```
content/
  site.ts        # 회사정보, 연락처, 카카오 URL, GNB, Footer  ← 연락처는 여기 한 곳만
  home.ts        # H-01 ~ H-11
  why.ts
  service.ts
  types.ts       # Type A/B/C
  system.ts
  cases.ts       # 사례 + 고객사 목록 (logoApproved: boolean)
  process.ts     # 체크포인트, 6단계, 비용처리 표, FAQ
  stats.ts       # 모든 수치 + 출처 (재사용)
```
- 각 파일은 타입이 정의된 객체를 export (`content/types.d.ts`에 타입 정의)
- 서비스 항목은 `status: 'live' | 'soon' | 'dev'` 필드 → UI에서 배지 자동 표시
- 수치는 `stats.ts`의 `{ value, unit, label, source? }` 형식으로만 사용

## 3. 문의 폼 API

`POST /api/inquiry`
- 입력: zod 스키마 (`lib/validators/inquiry.ts`) — 클라이언트/서버 공용
- 처리: honeypot 검사 → IP 기준 rate limit(분당 5회) → 이메일 발송(Resend 등, 수신: 환경변수 `INQUIRY_TO`) → 선택: `INQUIRY_WEBHOOK_URL`(구글시트/슬랙/CRM)로 POST
- 응답: `{ ok: true }` / `{ ok: false, error }`
- 환경변수: `.env.example`에 키 이름만 기재 (`RESEND_API_KEY`, `INQUIRY_TO`, `INQUIRY_WEBHOOK_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_KAKAO_CHANNEL_URL`)
- 같은 엔드포인트에서 `kind: 'build' | 'partner' | 'brochure'`로 구분

## 4. 분석 & 전환 이벤트 (`lib/analytics.ts`)

| 이벤트 | 트리거 |
|---|---|
| `cta_click` | 모든 CTA 버튼 (params: location, label) |
| `generate_lead` | 상담 폼 제출 성공 (params: build_type, headcount) |
| `brochure_request` | 소개서 요청 제출 |
| `phone_click` | tel: 링크 |
| `kakao_click` | 카카오 채널 버튼 |
| `type_quiz_complete` | 타입 선택 도우미 결과 |

## 5. SEO

- `app/layout.tsx` 기본 metadata: title 템플릿 `%s | 복지앤 - 무료 기업 복지몰 구축`, description, OG
- 페이지별 `generateMetadata` / `metadata`
- 타깃 키워드: 복지몰 구축, 기업 복지몰, 무료 복지몰, 임직원 복지몰, 폐쇄몰 구축, 복지포인트 관리, 협력사몰, 멤버십몰, 중소기업 복지
- 구조화 데이터(JSON-LD): `Organization`(전 페이지), `FAQPage`(/process), `BreadcrumbList`(서브)
- `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`(브랜드 블루 배경 + 슬로건)
- 언어 `lang="ko"`, canonical 설정
- 네이버 서치어드바이저 / 구글 서치콘솔 메타 인증 태그 자리 마련 (환경변수)

## 6. 성능

- 기본 Server Component, 인터랙션 필요한 섹션만 `"use client"`
- 폰트 subset + `display: swap`, 이미지 `next/image` + sizes 지정
- 서드파티 스크립트(GA)는 `next/script` `afterInteractive`
- 목표: LCP < 2.5s, CLS < 0.1, JS 번들 첫 로드 < 150KB

## 7. 품질 게이트

- ESLint + Prettier(tailwind plugin), TypeScript strict
- (선택) Playwright 스모크 테스트: 각 페이지 200 응답, 폼 검증 에러 표시, 제출 성공 플로우(모킹)
- PR/커밋 전 `pnpm lint && pnpm typecheck && pnpm build`

## 8. 배포

- Vercel, 프리뷰 배포로 검수 → 도메인 연결(기존 welfarekorea.kr 사용 여부는 담당자 확인)
- 보안 헤더: `next.config`에 CSP(GA·카카오 허용), X-Frame-Options, Referrer-Policy
