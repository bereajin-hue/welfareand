# 03. 디자인 시스템

> 기준: 소개서의 시각 언어(화이트 베이스 + 단일 브랜드 블루 + 둥근 블루 블록 + 하이라이트 마커 텍스트).
> 목표 인상: **신뢰감 있는 B2B SaaS**, 깔끔·밝음·숫자 강조.

## 1. 컬러 토큰

| 토큰 | 값 | 용도 |
|---|---|---|
| `brand-500` | `#3F6FE5` | 메인 블루 (로고 'AND', CTA, 아이콘 원) |
| `brand-600` | `#2F5BCC` | hover/pressed |
| `brand-50` | `#EEF3FE` | 섹션 배경, 비교표 강조 열 |
| `brand-100` | `#D6E1FC` | 텍스트 하이라이트 마커 (형광펜 효과) |
| `ink-900` | `#111111` | 헤드라인 |
| `ink-700` | `#333333` | 본문 |
| `ink-500` | `#767676` | 캡션, 출처 |
| `surface` | `#FFFFFF` | 기본 배경 |
| `surface-muted` | `#F3F4F6` | 카드 배경 (소개서 Problem 카드 회색) |
| `accent-red` | `#E8452C` | 통계 강조 수치(불만족 69% 등), 소량만 |
| `badge-soon` | `#F59E0B` 계열 | "오픈 예정" 배지 |

- Tailwind `theme.extend.colors`에 `brand`, `ink`로 등록. 임의 hex 사용 금지.
- 다크모드: 미지원 (B2B 마케팅 사이트, 범위 외)

## 2. 타이포그래피

- 폰트: **Pretendard Variable** (self-host, `next/font/local`, subset) — 소개서 서체 인상과 가장 근접
- 스케일 (모바일 → 데스크톱)

| 토큰 | 크기 | 굵기 | 용도 |
|---|---|---|---|
| display | 40 → 72px | 800 | 히어로 H1, "3 ZERO" |
| h1 | 32 → 56px | 700 | 페이지 타이틀 |
| h2 | 26 → 40px | 700 | 섹션 타이틀 |
| h3 | 20 → 24px | 700 | 카드 타이틀 |
| body-lg | 18px | 400 | 리드 문단 |
| body | 16px | 400 | 본문 |
| caption | 13px | 400 | 출처, 각주 |
| stat | 48 → 88px | 800 | 큰 숫자 (tabular-nums) |

- 줄간격 본문 1.6, 헤드라인 1.25. `word-break: keep-all` 전역 적용 (한글 줄바꿈).
- 헤드라인 패턴: **굵은 키워드 + 얇은 서술** 혼합 (예: "**구축비와 운영비, 최소 충전 포인트**까지 모두 없앴습니다.")

## 3. 시그니처 그래픽 요소

1. **하이라이트 마커**: 키워드 뒤 `brand-100` 배경 띠 (하단 50% 높이) → `<Mark>` 컴포넌트
2. **라운드 블루 블록**: 좌상단만 큰 radius(48px)인 블루 사각형 — 섹션 구분자, 히어로 하단 배경
3. **원형 아이콘 배지**: 블루 원 + 흰 라인 아이콘 (lucide-react), 그림자 약하게
4. **디바이스 목업**: 노트북 + 폰 겹침 구도 (스크린샷은 `public/images/screens/`)
5. **섹션 번호**: "01 | 복지 제도 도입 한계점" 스타일의 큰 숫자 + 세로 블루 라인 (서브페이지 섹션 헤더에 사용)
6. **체크 리스트**: 블루 원형 체크 아이콘 + 점선 구분선

## 4. 레이아웃

- 컨테이너: max-width 1200px, 좌우 패딩 20px(모바일) / 40px(데스크톱)
- 섹션 상하 패딩: 80px(모바일) / 120px(데스크톱)
- 그리드: 12컬럼, 카드 gap 16/24px
- 브레이크포인트: Tailwind 기본(sm 640, md 768, lg 1024, xl 1280)
- 카드 radius 16px, 버튼 radius 12px, 큰 블록 radius 24~48px

## 5. 컴포넌트 목록 (`components/ui`, `components/sections`)

**UI 프리미티브**: `Button`(primary/secondary/ghost, size sm/md/lg), `Badge`(default/soon/hashtag), `Mark`, `Card`, `StatNumber`(카운트업), `SectionHeader`(eyebrow + 번호 + 타이틀 + 리드), `Tabs`, `Accordion`, `CheckList`, `DeviceMockup`, `ImagePlaceholder`, `Container`, `Section`

**레이아웃**: `Header`(스크롤 시 그림자, 모바일 시트 메뉴), `Footer`, `MobileCtaBar`, `KakaoFloatingButton`

**섹션**: `02-sitemap-ia.md`의 컴포넌트 열 참고

## 6. 모션

- 스크롤 진입 시 fade-up 16px, 0.5s, stagger 0.08s — 섹션당 1회
- 숫자 카운트업: 뷰포트 진입 시 1.2s
- `prefers-reduced-motion: reduce`이면 모두 비활성
- 자동 캐러셀은 일시정지 버튼 제공

## 7. 이미지 & 에셋 규칙

- 원본 소개서 PDF에서 스크린샷(관리자 대시보드, 앱 화면)을 추출해 사용할 수 있으나, **고해상도 원본은 담당자에게 요청** → 그전엔 `ImagePlaceholder`
- 로고: `public/brand/logo.svg`(심볼+워드마크), `logo-symbol.svg` — 담당자 제공 전까지 텍스트 로고 "복지앤" + 블루 원 심볼 placeholder
- 인물 사진은 "샘플 이미지" 캡션 유지 (소개서와 동일)
- 포맷: AVIF/WebP, `next/image`, LCP 이미지는 `priority`
