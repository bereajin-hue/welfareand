---
description: 사이트맵의 한 페이지를 콘텐츠 → 구현 → 검수 순으로 완성한다. 사용법 /build-page <slug> (예 /build-page why)
argument-hint: <slug: home|why|service|types|system|cases|process|contact|partner>
---

페이지 `$ARGUMENTS` 를 완성합니다.

1. `docs/02-sitemap-ia.md`에서 해당 페이지의 섹션 표를 읽고, 구현 계획(섹션 → 컴포넌트 → content 키)을 5줄 이내로 먼저 제시한다.
2. **content-strategist** 에이전트에게 위임: `content/$ARGUMENTS.ts` 작성/보강 (팩트는 브리프에서만).
3. **ui-builder** 에이전트에게 위임: `app/(marketing)/$ARGUMENTS/page.tsx`(home이면 루트 page.tsx)와 필요한 섹션 컴포넌트 구현, 페이지 metadata 포함.
4. `pnpm lint && pnpm typecheck && pnpm build` 실행, 실패 시 수정.
5. **qa-reviewer** 에이전트로 해당 페이지 검수 → High/Med 이슈는 즉시 수정.
6. `PROGRESS.md` 갱신 (완료 섹션, 남은 TODO, 확인 필요 항목).
7. 결과 요약: 만든 파일, 확인할 URL(`/…`), 남은 확인 필요 사항.
