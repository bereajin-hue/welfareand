---
description: 사이트 전체(또는 지정 페이지)를 qa-reviewer 체크리스트로 검수하고 리포트를 만든다.
argument-hint: [slug | all]
---

대상: $ARGUMENTS (비어 있으면 전체 페이지)

1. `pnpm lint && pnpm typecheck && pnpm build` 실행 결과를 먼저 기록한다.
2. **qa-reviewer** 에이전트에게 대상 범위 검수를 위임한다.
3. 리포트를 `reports/qa-YYYYMMDD.md`로 저장한다.
4. High 이슈는 사용자 확인 없이 바로 수정하고, Med/Low는 목록으로 제시한 뒤 수정 여부를 묻는다.
