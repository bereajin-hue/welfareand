import type { RichText, SectionIntro } from "./schema";
import { caseStudies } from "./cases";

/* ───────── H-01 Hero ───────── */
export const hero = {
  eyebrow: "기업 전용 폐쇄형 복지몰",
  title: ["복지를 더하다,\n", { text: "만족을 더하다", highlight: true }] satisfies RichText,
  lead: [
    { text: "구축비·운영비·최소충전 0원.", strong: true },
    "\n1명부터 시작하는 우리 회사 전용 복지몰",
  ] satisfies RichText,
  chipsLabel: "핵심 조건",
  chips: ["구축비 0원", "운영비 0원", "1명부터 · 무약정"],
  primaryCta: { label: "무료 구축 상담", href: "/contact", track: "히어로_무료 구축 상담" },
  mockupLabel: "복지앤 모바일 앱 화면",
  bubbles: [
    { quote: caseStudies[0].quote, by: `${caseStudies[0].industry} · ${caseStudies[0].person}` },
    { quote: caseStudies[1].quote, by: `${caseStudies[1].industry} · ${caseStudies[1].person}` },
  ],
  bubbleNote: "도입 고객 후기 (실명 마스킹)",
};

/* ───────── H-02 신뢰 지표 바 ───────── */
export const statsBarLabel = "복지앤 주요 지표";

/* ───────── H-03 문제 공감 ───────── */
export const problemIntro: SectionIntro = {
  eyebrow: "복지, 왜 중요할까요?",
  title: ["복지가 중요한 건 알지만…\n", { text: "직원들은 만족하고 있을까요?", highlight: true }],
  lead: "중소기업 직장인 10명 중 7명은 복지에 불만족합니다. 복지는 이직과 근속을 가르는 기준이 되었습니다.",
};

/* ───────── 공통 최종 CTA (H-11 및 서브페이지 CTA) ───────── */
export const ctaBanner = {
  eyebrow: "무료 구축 상담",
  title: ["딱 ", { text: "4가지", highlight: true }, "만 알려주세요"] satisfies RichText,
  lead: "구축 타입, 연간 복지 예산, 가입 인원, 정기 복지 플랜. 이 4가지만 알려주시면 우리 회사에 맞는 복지몰을 제안해 드립니다.",
  questions: [
    { q: "Q1", label: "구축 타입" },
    { q: "Q2", label: "연간 복지 예산" },
    { q: "Q3", label: "가입 인원" },
    { q: "Q4", label: "정기 복지 플랜" },
  ],
  primary: { label: "무료 구축 상담 신청", href: "/contact", track: "하단배너_상담 신청" },
  phoneLabel: "전화 상담",
};

/* ───────── 섹션 공통 링크 라벨 ───────── */
export const moreLinks = {
  types: "구축 타입 자세히 보기",
  service: "복지 콘텐츠 전체 보기",
  system: "시스템 자세히 보기",
  cases: "도입 사례 더 보기",
  process: "도입 절차 자세히 보기",
  why: "복지앤의 강점 자세히 보기",
};
