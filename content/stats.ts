import type { Source, SourceId, Stat } from "./schema";

/** 모든 수치의 출처. 통계 노출 시 반드시 각주로 표시한다. */
export const sources: Record<SourceId, Source> = {
  survey2021: {
    id: "survey2021",
    label:
      "생활밀착 일자리 제공 APP 벼룩시장 설문조사 결과 (응답자수 직장인 1,208명, 2021.10.01~2021.10.11)",
  },
  brochure: { id: "brochure", label: "복지앤 서비스 소개서 (2026.08)" },
  summary: { id: "summary", label: "복지앤 서비스 요약본" },
};

/** H-02 신뢰 지표 바 */
export const trustStats: Stat[] = [
  { id: "clients", value: 100, unit: "여 개", label: "고객사", source: "brochure" },
  { id: "members", value: 150, unit: "만", label: "회원", source: "brochure" },
  { id: "min-members", value: 1, unit: "명부터", label: "최소 등록 인원", source: "brochure" },
  { id: "build-fee", value: 0, unit: "원", label: "구축비", source: "brochure" },
];

/** H-03 문제 공감 — 시장 데이터 */
export const surveyStats: Stat[] = [
  {
    id: "dissatisfied",
    value: 69,
    unit: "%",
    label: "중소기업 직장인 복지 불만족",
    source: "survey2021",
  },
  {
    id: "turnover",
    value: 76,
    unit: "%",
    label: "연봉이 낮아도 복지가 좋다면 이직한다",
    source: "survey2021",
  },
  {
    id: "retention",
    value: 93,
    unit: "%",
    label: "복지제도가 장기근속에 영향을 준다",
    source: "survey2021",
  },
];

/** W-06 성능 큰 숫자 */
export const performanceStats: Stat[] = [
  {
    id: "concurrent",
    value: 10,
    prefix: "약",
    unit: "만 명",
    label: "동시접속 처리",
    source: "brochure",
  },
  {
    id: "max-users",
    value: 50,
    prefix: "최대",
    unit: "만 명",
    label: "이용 가능 인원",
    source: "brochure",
  },
  { id: "response", value: 2, prefix: "최대", unit: "초", label: "응답속도", source: "brochure" },
];

/** 상품 수 — TODO(확인필요): 소개서 8만 여 개 / 요약본 5만 여 개 → 보수적 수치 사용 */
export const productCount: Stat = {
  id: "products",
  value: 5,
  unit: "만 여 개",
  label: "상품",
  source: "summary",
};

/** 가격 경쟁력 */
export const priceAdvantage = {
  text: "5~20%",
  label: "타 복지몰 대비 저렴",
  source: "brochure" as const,
};

/** 출처 id 목록 → 중복 없는 각주 */
export const footnotes = (ids: SourceId[]) => Array.from(new Set(ids)).map((id) => sources[id]);
