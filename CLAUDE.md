# CLAUDE.md — 복지앤(WELFAREAND) 기업 소개 홈페이지

> 이 파일은 Claude Code가 매 세션 시작 시 자동으로 읽는 **프로젝트 헌법**입니다.
> 모든 작업은 이 문서와 `docs/` 아래 문서를 기준으로 합니다. 충돌 시 우선순위: **이 파일 > docs/01 > docs/02 > docs/03 > docs/04**.

---

## 1. 프로젝트 한 줄 정의

**복지앤 폐쇄형 복지몰을 도입하려는 B2B 고객(기업 인사·총무 담당자, 협회·단체 운영자)에게 서비스를 소개하고, "구축 상담 신청"으로 전환시키는 마케팅 홈페이지.**

- 운영사: (주)유니버스코리아
- 브랜드: 복지앤 / WELFAREAND / 슬로건 "복지를 더하다, 만족을 더하다"
- 이 사이트는 **쇼핑몰이 아니다.** 상품 판매·로그인·장바구니 기능을 만들지 않는다. (임직원용 복지몰은 별도 시스템)

## 2. 핵심 목표 (KPI)

1. **1차 전환:** 구축 상담 신청 폼 제출 (모든 페이지에서 2클릭 이내 도달)
2. **2차 전환:** 서비스 소개서 PDF 다운로드(이메일 입력 후), 전화 클릭(tel:), 카카오톡 채널 클릭
3. **보조:** 입점(제휴) 문의 — 공급사 대상, 별도 동선

## 3. 타깃 페르소나

| 페르소나 | 고민 | 사이트가 줘야 할 답 |
|---|---|---|
| 중소기업·스타트업 인사/총무 담당자 (주 타깃) | 비용 부담, 최소 인원·약정 조건, 운영 업무 증가 | 3 ZERO(구축비·운영비·최소충전 0원), 1명부터·무약정, 관리자 시스템 |
| 대표/경영진 | 복지가 이직·근속에 효과가 있나, 비용 대비 효과 | 설문 데이터(근속 영향 93%), 도입 사례, 세무·회계 처리 방식 |
| 협회·프랜차이즈·커뮤니티 운영자 | 회원 혜택, 회원 이탈, 수익 모델 | Type B 협력사몰 / Type C 멤버십몰, 신문사 사례 |
| 공급사(MD) | 입점 방법 | 입점 문의 (md@universekorea.kr) |

## 4. 기술 스택 (기본값 — 착수 시 최신 안정 버전 확인 후 확정)

- **Next.js (App Router) + TypeScript (strict)** — 정적 생성(SSG) 위주
- **Tailwind CSS** + 디자인 토큰(`docs/03-design-system.md`)
- UI 프리미티브: shadcn/ui (필요한 것만 추가), 아이콘: lucide-react
- 애니메이션: framer-motion (절제해서 사용, `prefers-reduced-motion` 준수)
- 폼: react-hook-form + zod, 제출은 Route Handler(`/api/inquiry`) → 이메일(Resend 등) + 선택적으로 시트/CRM 웹훅
- 콘텐츠: **`content/` 폴더의 TypeScript 데이터 파일**로 분리 (하드코딩 금지)
- 배포: Vercel / 분석: GA4 + 전환 이벤트
- 패키지 매니저: pnpm

## 5. 절대 규칙 (MUST)

1. **사실(fact)은 `docs/01-brand-content-brief.md`의 팩트시트에 있는 것만 쓴다.** 수치·고객사명·가격·연락처를 새로 지어내지 않는다. 불확실한 값은 `{/* TODO(확인필요): ... */}` 주석과 함께 placeholder로 둔다.
2. **"(예정)" 표시가 붙은 서비스는 반드시 "오픈 예정" 배지를 달아 표기**한다. 현재 제공 중인 것처럼 쓰지 않는다.
3. 고객사 로고·후기 인물·제품 이미지는 `public/images/` 에 실제 파일이 들어오기 전까지 **명확한 placeholder**(회색 박스 + 라벨)로 둔다. 실존 브랜드 로고를 임의로 그리거나 외부에서 가져오지 않는다.
4. 모든 텍스트 콘텐츠는 `content/*.ts`에서 가져온다. 컴포넌트 안에 카피를 직접 쓰지 않는다.
5. 모바일 퍼스트. 360px ~ 1920px에서 깨지지 않을 것.
6. 접근성: 시맨틱 태그, 이미지 alt, 키보드 포커스, 대비 4.5:1 이상 (WCAG 2.1 AA).
7. 개인정보: 문의 폼에는 **개인정보 수집·이용 동의 체크박스(필수)**와 처리방침 링크를 둔다.
8. 한 번에 한 페이지/한 기능씩 작업하고, 끝날 때마다 `pnpm lint && pnpm typecheck && pnpm build`를 통과시킨다.

## 6. 작업 방식 (Workflow)

```
Phase 0 셋업 → 1 디자인시스템 → 2 공통 레이아웃 → 3 메인 → 4 서브페이지 → 5 문의/전환 → 6 SEO·성능·QA → 7 배포
```

- 각 Phase의 실행 프롬프트는 `prompts/phase-prompts.md`에 있다. 사용자가 "Phase N 진행"이라고 하면 해당 블록을 그대로 수행한다.
- 큰 작업 전에는 **계획을 먼저 짧게 제시**하고 진행한다 (plan → implement → verify).
- 작업 후 `PROGRESS.md`에 완료 항목·남은 TODO·확인 필요 사항을 갱신한다.
- 서브에이전트(`.claude/agents/`): `content-strategist`(카피), `ui-builder`(구현), `qa-reviewer`(검수), `seo-optimizer`(SEO). 역할에 맞게 위임한다.
- 커스텀 커맨드(`.claude/commands/`): `/build-page`, `/qa`, `/sync-content`.

## 7. 폴더 구조 (목표)

```
app/
  (marketing)/
    page.tsx                 # 메인
    service/page.tsx         # 서비스 소개 (복지몰 콘텐츠)
    why/page.tsx             # 복지앤만의 강점 (3 ZERO, 비교표)
    types/page.tsx           # 구축 타입 A/B/C
    system/page.tsx          # 사용자·관리자 시스템
    cases/page.tsx           # 도입 사례
    process/page.tsx         # 도입 프로세스 + 비용처리 가이드
    contact/page.tsx         # 구축 상담 신청
    partner/page.tsx         # 입점 문의
  api/inquiry/route.ts
  layout.tsx, sitemap.ts, robots.ts, opengraph-image.tsx
components/{layout,sections,ui}/
content/                     # 모든 카피·데이터
lib/                         # analytics, validators
public/images/
docs/                        # 기획 문서 (읽기 전용 참고)
```

## 8. 완료 정의 (Definition of Done)

- [ ] 카피가 팩트시트와 일치 (수치·연락처 교차 확인)
- [ ] 모바일/태블릿/데스크톱 레이아웃 확인
- [ ] 모든 CTA가 `/contact` 또는 tel:/카카오 링크로 연결되고 GA 이벤트 발생
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] lint/typecheck/build 통과, 콘솔 에러 0
