# DEPLOY — Vercel 배포 체크리스트

## 1. 사전 확인
- [ ] `pnpm lint && pnpm typecheck && pnpm build` 통과
- [ ] `pnpm test:e2e` (빌드 후) 통과
- [ ] `PROGRESS.md` "확인 필요" 중 출시 차단 항목 확정: 대표번호, 개인정보처리방침(보유기간·위탁·책임자·시행일), 비교표 법무 검토

## 2. Vercel 프로젝트
- Framework: Next.js · Install `pnpm install` · Build `pnpm build` · Node 22
- 프리뷰 배포로 검수 → Production 승격

## 3. 환경변수 (`.env.example` 참고)

| 키 | 필수 | 설명 |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | ✔ | canonical·sitemap·OG 기준 URL (예: `https://welfarekorea.kr`) |
| `RESEND_API_KEY` | ✔(운영) | 없으면 문의가 **서버 로그로만** 남음 |
| `INQUIRY_FROM` | ✔(운영) | Resend에서 인증한 도메인의 발신 주소 |
| `INQUIRY_TO` | ✔(운영) | 구축 상담·소개서 요청 수신 (쉼표로 복수) |
| `PARTNER_INQUIRY_TO` |  | 입점 문의 수신 (없으면 `INQUIRY_TO`) |
| `INQUIRY_WEBHOOK_URL` |  | 구글시트/슬랙/CRM JSON 웹훅 |
| `NEXT_PUBLIC_GA_ID` |  | GA4 측정 ID (`G-XXXX`) |
| `NEXT_PUBLIC_KAKAO_CHANNEL_URL` |  | 비어 있으면 카카오 버튼 숨김 |
| `NEXT_PUBLIC_BROCHURE_URL` |  | 소개서 PDF URL (비어 있으면 이메일 발송 안내) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |  | 구글 서치콘솔 메타 태그 값 |
| `NEXT_PUBLIC_NAVER_SITE_VERIFICATION` |  | 네이버 서치어드바이저 메타 태그 값 |

> `NEXT_PUBLIC_*` 는 빌드 시 주입되므로 변경 후 **재배포** 필요.

## 4. 도메인
- [ ] 기존 welfarekorea.kr 교체 여부 결정 → Vercel Domains에 연결, DNS(A/CNAME) 설정
- [ ] www ↔ apex 리다이렉트 방향 결정, `NEXT_PUBLIC_SITE_URL` 일치
- [ ] 기존 사이트 URL이 바뀌면 주요 경로 301 리다이렉트 (`next.config.ts redirects`)

## 5. 보안 헤더 (적용 완료: `next.config.ts`)
- CSP: `default-src 'self'`, script/connect/img에 GA(googletagmanager, google-analytics) 허용, `frame-ancestors 'none'`, `form-action 'self'`, `upgrade-insecure-requests`
  - 카카오 채널은 새 창 링크라 별도 허용 불필요. 외부 위젯(카카오 SDK, 채널톡 등) 추가 시 해당 도메인 추가
- X-Frame-Options DENY · X-Content-Type-Options nosniff · Referrer-Policy strict-origin-when-cross-origin · Permissions-Policy · HSTS(preload)
- [ ] 배포 후 https://securityheaders.com 확인

## 6. 분석 · 검색엔진
- [ ] GA4 속성 생성 → `NEXT_PUBLIC_GA_ID` → 실시간 보고서에서 이벤트 확인: `cta_click`, `phone_click`, `kakao_click`, `brochure_request`, `type_quiz_complete`, `generate_lead`, `partner_inquiry`
- [ ] GA4에서 `generate_lead` 를 **주요 이벤트(전환)** 로 지정
- [ ] 구글 서치콘솔: 메타 태그 인증 → `sitemap.xml` 제출
- [ ] 네이버 서치어드바이저: 메타 태그 인증 → 사이트맵·RSS 제출, 수집 요청
- [ ] `/robots.txt` 에서 `/api/`, `/dev/`, `/contact/thanks` 차단 확인

## 7. 페이지 · 에셋 확인
- [ ] 404: 없는 경로 접속 시 커스텀 404 (상담 CTA 포함)
- [ ] 500: `app/(marketing)/error.tsx` (재시도 + 대표번호)
- [ ] 파비콘: `app/icon.svg` (로고 원본 수령 시 교체)
- [ ] OG: `/opengraph-image` → 카카오톡 공유 디버거·페이스북 공유 디버거로 미리보기 확인
- [ ] 문의 폼 실제 제출 → 수신 메일 · 웹훅 · `/contact/thanks` · GA `generate_lead` 확인
- [ ] 모바일 실기기(iOS Safari, Android Chrome)에서 하단 CTA 바·메뉴·폼 확인
- [ ] PageSpeed Insights (모바일/데스크톱) 측정 기록
