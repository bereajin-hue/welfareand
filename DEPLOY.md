# DEPLOY — 배포 체크리스트

> 배포 대상: **Cloudflare Workers (무료 플랜, GitHub 연결)** — 아래 0장. Vercel로 배포할 경우 2장 참고.

## 0. Cloudflare 배포 (GitHub 연결 방식)

이 저장소는 [OpenNext for Cloudflare](https://opennext.js.org/cloudflare)로 Workers에 배포되도록 설정되어 있습니다 (`wrangler.jsonc`, `open-next.config.ts`).
로컬 검증: Cloudflare 런타임(wrangler)에서 전 페이지 200 · 문의 API 동작 · 스모크 테스트 44/44 · 업로드 크기 약 1.5MB(gzip, 무료 플랜 한도 3MB 이내).

### 처음 연결하기
1. https://dash.cloudflare.com 가입/로그인 (무료 플랜)
2. **Workers & Pages → Create → Import a repository(Git 연결)** → GitHub 계정 연결 → `bereajin-hue/welfareand` 선택
3. 설정값 (화면 문구는 Cloudflare 업데이트에 따라 조금 다를 수 있음)

| 항목 | 값 |
|---|---|
| Project/Worker name | `welfareand` (`wrangler.jsonc`의 name과 동일해야 함) |
| Production branch | `claude/eloquent-hopper-f1qeoq` (또는 이 브랜치를 main에 병합 후 `main`) |
| Build command | `pnpm run cf:build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Root directory | `/` (기본값) |

4. **Build variables**(빌드 시 주입, 프리뷰 단계 권장값)
   - `NODE_VERSION` = `22`
   - `NEXT_PUBLIC_NOINDEX` = `1` ← 프리뷰가 검색엔진에 수집되지 않도록 (정식 오픈 시 삭제)
   - `NEXT_PUBLIC_SITE_URL` = 배포 후 생기는 주소 (예: `https://welfareand.<계정>.workers.dev`) — 첫 배포 후 입력하고 재배포
   - 필요 시 `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_KAKAO_CHANNEL_URL`, `NEXT_PUBLIC_BROCHURE_URL`
5. **Save and Deploy** → 완료되면 `https://welfareand.<계정>.workers.dev` 로 접속
6. 이후 해당 브랜치에 푸시할 때마다 자동 재배포

### 문의 메일 받기 (런타임 변수)
Worker → **Settings → Variables and Secrets** 에 추가 (빌드 변수와 별도):
`RESEND_API_KEY`(Secret), `INQUIRY_FROM`, `INQUIRY_TO`, `PARTNER_INQUIRY_TO`, `INQUIRY_WEBHOOK_URL`
> 설정 전에는 문의가 Worker 로그(Observability)에만 남습니다.

### 로컬에서 Cloudflare 런타임으로 확인
```bash
pnpm cf:preview
```

### Cloudflare 관련 참고
- Next.js `cacheComponents`(PPR)는 OpenNext Cloudflare에서 아직 미지원이라 끈 상태입니다. 전 페이지는 빌드 시 정적 생성됩니다.
- OG 이미지는 Workers에서 파일 읽기가 불가하여 정적 파일 `public/og.png`로 제공합니다. 문구 변경 시 `scripts/og/opengraph-image.tsx` 주석의 재생성 절차를 따릅니다.
- rate limit은 Worker 인스턴스 메모리 기반이라 인스턴스 간 공유되지 않습니다(필요 시 Cloudflare Rate Limiting 규칙 추가).
- 정식 도메인 연결: Worker → Settings → Domains & Routes → Custom domain (도메인 DNS가 Cloudflare에 있어야 함)


## 1. 사전 확인
- [ ] `pnpm lint && pnpm typecheck && pnpm build` 통과
- [ ] `pnpm test:e2e` (빌드 후) 통과
- [ ] `PROGRESS.md` "확인 필요" 중 출시 차단 항목 확정: 대표번호, 개인정보처리방침(보유기간·위탁·책임자·시행일), 비교표 법무 검토

## 2. (대안) Vercel 프로젝트
- Framework: Next.js · Install `pnpm install` · Build `pnpm build` · Node 22
- 프리뷰 배포로 검수 → Production 승격

## 3. 환경변수 (`.env.example` 참고)

| 키 | 필수 | 설명 |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | ✔ | canonical·sitemap·OG 기준 URL (예: `https://welfarekorea.kr`) |
| `NEXT_PUBLIC_NOINDEX` |  | `1`이면 전 페이지 noindex + robots.txt 전체 차단 (프리뷰용) |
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
- [ ] OG: `/og.png` → 카카오톡 공유 디버거·페이스북 공유 디버거로 미리보기 확인
- [ ] 문의 폼 실제 제출 → 수신 메일 · 웹훅 · `/contact/thanks` · GA `generate_lead` 확인
- [ ] 모바일 실기기(iOS Safari, Android Chrome)에서 하단 CTA 바·메뉴·폼 확인
- [ ] PageSpeed Insights (모바일/데스크톱) 측정 기록
