# 복지앤 소개 홈페이지 — Claude Code 개발 하네스

복지앤 서비스 소개서(PDF)와 요약본(PPTX)을 학습해, **Claude Code가 바로 개발에 착수할 수 있도록 구조화한 프롬프트 세트**입니다.

## 구성

```
welfareand-harness/
├── CLAUDE.md                     # 프로젝트 헌법 (자동 로드): 목표·타깃·스택·절대규칙·워크플로·DoD
├── docs/
│   ├── 01-brand-content-brief.md # 두 문서에서 추출한 팩트시트 (유일한 사실 출처)
│   ├── 02-sitemap-ia.md          # 사이트맵, GNB, 페이지별 섹션 ID·카피 초안, 폼 명세
│   ├── 03-design-system.md       # 컬러·타이포·시그니처 그래픽·컴포넌트·모션
│   └── 04-tech-spec.md           # 셋업, 콘텐츠 레이어, 폼 API, GA 이벤트, SEO, 배포
├── .claude/
│   ├── agents/                   # 서브에이전트 4종
│   │   ├── content-strategist.md # 카피·content/*.ts
│   │   ├── ui-builder.md         # 페이지·컴포넌트 구현
│   │   ├── qa-reviewer.md        # 팩트·전환·반응형·접근성 검수 (읽기 전용)
│   │   └── seo-optimizer.md      # 메타·구조화 데이터·성능
│   └── commands/                 # 슬래시 커맨드
│       ├── build-page.md         # /build-page <slug> : 콘텐츠→구현→검수 파이프라인
│       ├── qa.md                 # /qa [slug|all]
│       └── sync-content.md       # /sync-content : 브리프 변경 시 재동기화
└── prompts/
    └── phase-prompts.md          # Phase 0~7 순차 실행 프롬프트
```

## 사용 방법

1. 빈 폴더를 만들고 이 하네스의 내용(숨김 폴더 `.claude` 포함)을 그대로 복사합니다.
2. (권장) 원본 `복지앤 서비스 소개서_20260825.pdf`를 `docs/source/`에 함께 넣어두면 스크린샷 추출 시 참고할 수 있습니다.
3. 그 폴더에서 `claude` 실행 → `prompts/phase-prompts.md`의 Phase 0 블록부터 순서대로 붙여넣습니다.
4. Phase 3부터는 `/build-page home`, `/build-page why` … 처럼 커맨드 한 줄로 진행됩니다.

## 하네스 설계 원칙

- **팩트 단일 출처:** 수치·연락처·고객사는 `docs/01`에만 존재 → 환각 방지, 검수 자동화
- **콘텐츠/코드 분리:** 카피는 `content/*.ts` → 비개발자도 문구 수정 가능, `/sync-content`로 일괄 반영
- **역할 분리 에이전트:** 작성(content) → 구현(ui) → 검수(qa, 수정 권한 없음) 3단 루프
- **Phase 게이트:** 각 단계마다 lint/typecheck/build + PROGRESS.md 갱신

## 착수 전 확정이 필요한 항목 (docs/01 9·10장)

| 항목 | 현황 | 하네스 기본값 |
|---|---|---|
| 구축 문의 대표번호 | 소개서 032-719-3366 / 요약본 1661-5411 | 1661-5411 |
| 상품 수 | 소개서 8만 여 개 / 요약본 5만 여 개 | 5만 여 개 |
| "예정" 서비스 오픈 여부 | 무료복지·어학·생활안정·명품관·새벽배송·AND클럽 등 | "오픈 예정" 배지 |
| 고객사 로고 게재 허락 | 미확인 | 업종 텍스트로만 노출 |
| 카카오톡 채널 URL, 응대 SLA, 도입 소요기간 | 문서에 없음 | 숨김 / TODO |
| 도메인 (기존 welfarekorea.kr 교체 여부) | 미정 | 프리뷰 배포 |
| 로고 원본(SVG), 앱·관리자 화면 고해상도 캡처 | 미보유 | placeholder |
