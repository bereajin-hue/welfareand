import type { CaseStudy, ClientEntry, PageHero, SectionIntro } from "./schema";

export const casesHero: PageHero = {
  eyebrow: "도입 사례",
  title: [
    { text: "100여 개 고객사, 150만 회원", highlight: true },
    "의\n복지를 책임지고 있습니다.",
  ],
  lead: "테마파크, 모빌리티, 신문사까지. 업종과 규모에 맞는 복지몰로 성과를 만들었습니다.",
};

/* ───────── C-03 사례 3종 (실명 마스킹 유지) ───────── */
export const caseStudies: CaseStudy[] = [
  {
    id: "themepark",
    type: "a",
    typeLabel: "A 복지몰",
    company: "테마파크 운영사 **랜드",
    person: "전*윤 님 (경영지원팀)",
    industry: "테마파크",
    size: "200인 이상",
    background: "도입 간편성 · 관리자 편의성",
    effects: ["기한 내 도입 완료", "복지업무 효율 증대", "소속감 증대"],
    quote: "편리한 관리자 기능으로 복지 업무 효율이 좋아졌어요",
  },
  {
    id: "mobility",
    type: "b",
    typeLabel: "B 협력사몰",
    company: "모빌리티 회사 **운수",
    person: "강*훈 님 (임원)",
    industry: "택시운송업",
    size: "100인 이하",
    background: "기사 사기 증진 · 직업 만족도",
    effects: ["기사 퇴사율 점진적 하락", "기사 사기 증대", "기사 모집 수월"],
    quote: "복지몰 도입으로 택시기사님들의 사기가 올라갔어요",
  },
  {
    id: "newspaper",
    type: "c",
    typeLabel: "C 멤버십몰",
    company: "신문사 **경제",
    person: "최*순 님 (경제정보화팀)",
    industry: "신문사",
    size: "약 200여 개 구독 기업회원",
    background: "구독기업 대상 멤버십 혜택",
    effects: ["멤버십 증대 · 이탈 감소", "구독기업 대상 수익모델 개발"],
    quote: "멤버십몰을 통해 구독 기업이 늘었어요",
  },
];

export const caseLabels = {
  industry: "업종",
  size: "규모",
  background: "도입 배경",
  effects: "도입 효과",
  avatarAlt: (person: string) => `${person} 아바타 일러스트`,
  sampleNote: "고객 실명은 마스킹 처리했습니다.",
  carouselLabel: "도입 사례 목록",
  prev: "이전 사례",
  next: "다음 사례",
};

export const caseCarouselIntro: SectionIntro = {
  eyebrow: "도입 사례",
  title: ["도입한 고객사가 ", { text: "직접 말합니다", highlight: true }],
};

export const caseDetailIntro: SectionIntro = {
  number: "02",
  eyebrow: "사례 상세",
  title: ["타입별 ", { text: "도입 사례", highlight: true }],
  lead: "고객 실명은 마스킹 처리했습니다.",
};

/* ───────── C-02 고객사 (로고 허락 전까지 업종 텍스트로만 노출) ───────── */
export const clientsIntro: SectionIntro = {
  number: "01",
  eyebrow: "고객사 · 파트너",
  title: ["다양한 업종의 고객사가 ", { text: "복지앤과 함께", highlight: true }, "합니다"],
  lead: "로고 게재는 고객사 승인 후 순차 반영됩니다.",
};

// TODO(확인필요): 고객사별 로고 사용 허락 → 승인 시 logoApproved: true + public/logos/ 파일 연결
export const clients: ClientEntry[] = [
  { name: "인천시 (인천e음)", industry: "지자체 · 지역화폐", logoApproved: false },
  { name: "건설경제", industry: "신문사", logoApproved: false },
  { name: "서울랜드", industry: "테마파크", logoApproved: false },
  { name: "iFA", industry: "재무설계", logoApproved: false },
  { name: "양지회", industry: "협회", logoApproved: false },
  { name: "수현", industry: "결혼정보", logoApproved: false },
  { name: "온누리투어", industry: "여행사", logoApproved: false },
  { name: "인천대학교 창업지원단", industry: "대학교", logoApproved: false },
  { name: "유학네트", industry: "교육컨설팅", logoApproved: false },
  { name: "스카이앤그라운드", industry: "모빌리티", logoApproved: false },
  { name: "BizMemberTalk", industry: "비즈니스 단체", logoApproved: false },
  { name: "goolbi", industry: "금융테크", logoApproved: false },
];

/** 승인 전에는 고객사명을 노출하지 않고 업종 라벨만 보여준다 */
export const clientDisplay = {
  placeholder: "로고 게재 승인 대기",
};

export const marqueeLabels = {
  title: "다양한 업종의 고객사가 함께합니다",
  pause: "고객사 목록 자동 이동 멈춤",
  play: "고객사 목록 자동 이동 재생",
};

/* ───────── C-04 인천e몰 ───────── */
export const incheonStory = {
  number: "03",
  eyebrow: "인천e몰",
  title: ["인천 지역화폐 ", { text: "최초 모바일 복지몰", highlight: true }],
  lead: "2019년 3월 인천e몰을 구축했으며, 현재 인천시에서 운영 중입니다.",
  timeline: [
    { date: "2019.03", text: "인천e몰 구축 — 인천 지역화폐 최초 모바일 복지몰" },
    { date: "현재", text: "인천시에서 운영 중" },
  ],
  points: ["군·구별 아이템 소싱", "인천굿즈 · 타임딜 · 공동구매 인큐베이팅"],
  image: "인천e몰 화면",
} satisfies SectionIntro & Record<string, unknown>;
