---
description: 브리프(docs/01)가 수정되었을 때 content/*.ts 전체를 브리프와 다시 맞춘다.
---

1. `docs/01-brand-content-brief.md`를 다시 읽는다.
2. `content/` 전체에서 수치·연락처·서비스 상태·고객사 목록을 grep으로 추출해 브리프와 대조표를 만든다.
3. 불일치 항목을 수정한다 (연락처는 `content/site.ts` 한 곳만).
4. 변경 diff 요약과, 브리프에서도 확정되지 않은 `TODO(확인필요)` 목록을 출력한다.
