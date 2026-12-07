# Phase별 실행 프롬프트

> 사용법: Claude Code에 아래 블록을 **순서대로 하나씩** 붙여넣는다. 각 Phase가 끝나면 결과를 확인하고 다음으로 넘어간다.
> 모든 Phase는 `CLAUDE.md`와 `docs/`를 기준으로 한다.

---

## Phase 0 — 프로젝트 셋업

```
CLAUDE.md와 docs/ 4개 문서를 모두 읽고, 이해한 내용을 10줄로 요약해줘.
그다음 docs/04-tech-spec.md의 "초기 셋업"대로 Next.js 프로젝트를 현재 폴더에 만들어줘.
- 진행 전 Next.js·Tailwind 최신 안정 버전과 설정 방식을 확인하고 그에 맞게 조정
- CLAUDE.md 7장의 폴더 구조로 빈 라우트(page.tsx는 제목만) 생성
- scripts(lint, typecheck, format), Prettier, .env.example 추가
- PROGRESS.md 생성: Phase 체크리스트 + "확인 필요" 섹션(docs/01의 9·10장 불일치 항목, TODO(확인필요) 항목 모두 옮겨 적기)
마지막에 pnpm build 통과 확인.
```

## Phase 1 — 디자인 시스템 & UI 프리미티브

```
docs/03-design-system.md를 기준으로 디자인 시스템을 구축해줘.
1) 컬러·타이포·radius·spacing 토큰을 Tailwind 설정에 등록, Pretendard self-host, 전역 word-break: keep-all
2) components/ui: Button, Badge(default/soon/hashtag), Mark, Card, StatNumber(카운트업, reduced-motion 대응), SectionHeader, Tabs, Accordion, CheckList, DeviceMockup, ImagePlaceholder, Container, Section
3) /dev/ui 라우트에 모든 컴포넌트 상태를 보여주는 스타일 가이드 페이지 (배포 시 noindex)
계획을 먼저 보여주고 진행. 끝나면 lint/typecheck/build.
```

## Phase 2 — 콘텐츠 레이어 & 공통 레이아웃

```
1) content-strategist 에이전트로 content/types.d.ts, content/site.ts, content/stats.ts를 작성해줘.
   - 연락처는 docs/01 9장 기본값(대표번호 1661-5411) 사용, 바꾸기 쉽게 site.ts에만 둘 것
   - stats는 value/unit/label/source 구조
2) ui-builder 에이전트로 Header(GNB + 무료 구축 상담 버튼 + 대표번호), 모바일 시트 메뉴, Footer, MobileCtaBar(전화/상담), KakaoFloatingButton(URL 없으면 숨김), lib/analytics.ts(trackEvent, GA4) 구현
3) 루트 layout에 Organization JSON-LD와 기본 metadata 추가
```

## Phase 3 — 메인 페이지

```
/build-page home
특히 H-01 Hero, H-05 3 ZERO, H-04 문제→해결 전환 카드, H-11 최종 CTA의 완성도에 집중해줘.
첫 화면(above the fold)에서 "무엇을 / 얼마에(0원) / 누구에게(1명부터)"가 3초 안에 읽혀야 함.
```

## Phase 4 — 서브페이지

한 번에 하나씩 실행:
```
/build-page why
```
```
/build-page service
```
```
/build-page types
타입 선택 도우미(T-03) 결과가 /contact?type=a|b|c 로 프리필되게 해줘.
```
```
/build-page system
관리자 대시보드 핫스팟(Y-03)은 이미지 위 번호 버튼 + 설명 팝오버, 모바일에선 번호 리스트로 대체.
```
```
/build-page cases
고객사 로고는 전부 logoApproved:false로 시작해서 업종 텍스트 카드로 표시.
```
```
/build-page process
비용처리 표는 모바일에서 유형별 카드로 전환하고, 하단 세무 고지 문구 필수. FAQ에는 FAQPage JSON-LD.
```

## Phase 5 — 전환: 문의 폼 & API

```
docs/02 9·10장과 docs/04 3장을 기준으로 구현해줘.
1) lib/validators/inquiry.ts (zod, kind: build|partner|brochure 공용)
2) /contact 폼(react-hook-form), ?type= 프리필, 개인정보 동의 필수, honeypot, 제출 상태 UI
3) app/api/inquiry/route.ts: 검증 → rate limit → 이메일 발송(env 없으면 콘솔 로그로 대체) → 선택적 웹훅
4) /contact/thanks 페이지(generate_lead 이벤트), /partner 입점 폼, 소개서 요청 모달(이메일 입력 후 PDF 링크)
5) /privacy 개인정보처리방침 페이지 골격(수집 항목은 폼 필드와 일치, 나머지는 TODO(확인필요))
에러/성공 케이스를 직접 테스트해 보고 결과 알려줘.
```

## Phase 6 — SEO·성능·QA

```
1) seo-optimizer 에이전트: 페이지별 metadata, sitemap.ts, robots.ts, OG 이미지, BreadcrumbList, canonical
2) /qa all 실행 → High 이슈 모두 수정
3) 가능하면 Playwright로 360/768/1280 스크린샷을 reports/screens/에 저장하고, 각 페이지 200 응답 + 폼 검증 스모크 테스트 추가
4) PROGRESS.md의 "확인 필요" 목록을 최신화해서 출력
```

## Phase 7 — 배포 준비

```
Vercel 배포 체크리스트를 만들어 DEPLOY.md에 저장해줘:
환경변수 목록, 도메인 연결, 보안 헤더(CSP), GA·서치콘솔·네이버 서치어드바이저 인증, 404/500 페이지, 파비콘·OG 확인.
next.config의 보안 헤더는 직접 적용하고 build 확인.
```

---

## 운영 중 자주 쓰는 프롬프트

- 브리프 수정 후: `/sync-content`
- 카피 톤 개선: `content-strategist로 content/home.ts 헤드라인을 3가지 버전으로 제안해줘. 팩트는 그대로.`
- 실제 에셋 반영: `public/images/에 넣은 파일로 ImagePlaceholder를 교체해줘. 파일명 매핑은 다음과 같아: …`
- 로고 승인: `content/cases.ts에서 서울랜드, 인천e음 logoApproved를 true로 바꾸고 public/logos/ 파일 연결해줘.`
