import type { Feature, IconName, PageHero, RichText, SectionIntro } from "./schema";

export const whyHero: PageHero = {
  eyebrow: "복지앤만의 강점",
  title: [
    "한계에 부딪힌 복지 제도의 해결점은,\n",
    { text: "모두가 만족하고 신뢰하는 복지앤", highlight: true },
    "에 있습니다.",
  ],
  lead: "도입 비용, 복잡한 조건, 제한된 복지 항목, 어려운 운영. 복지몰 도입을 망설이게 하던 네 가지 장벽을 복지앤이 없앴습니다.",
};

/* ───────── 4가지 도입 장벽 → 해결 (H-04, /why) ───────── */
export interface ProblemSolution {
  id: string;
  number: string;
  icon: IconName;
  problem: string;
  pains: readonly string[];
  solutions: readonly string[];
}

export const problemSolutionIntro: SectionIntro = {
  eyebrow: "복지 제도 도입 한계점",
  title: [
    "복지몰 도입을 망설이게 하는\n",
    { text: "4가지 장벽", highlight: true },
    ", 복지앤이 없앴습니다",
  ],
  lead: "카드를 눌러 복지앤의 해결 방법을 확인해 보세요.",
};

export const problemSolutions: ProblemSolution[] = [
  {
    id: "cost",
    number: "01",
    icon: "wallet",
    problem: "부담되는 도입비용",
    pains: ["구축비", "운영비", "유지·보수비"],
    solutions: ["구축비 무료", "운영비 무료", "유지보수비 무료"],
  },
  {
    id: "condition",
    number: "02",
    icon: "file-signature",
    problem: "복잡한 도입 조건",
    pains: ["최소 인원", "약정 기간", "예산 제한"],
    solutions: ["최소 인원 1명", "무약정", "최소 충전 복지포인트 0원"],
  },
  {
    id: "limited",
    number: "03",
    icon: "shopping-bag",
    problem: "제한된 복지 항목",
    pains: ["일괄적 복지", "높은 가격"],
    solutions: ["최저가 상품·서비스 다수", "타사 대비 5~20% 저렴", "선할인 등 다양한 혜택"],
  },
  {
    id: "operation",
    number: "04",
    icon: "settings",
    problem: "어려운 운영·관리",
    pains: ["임직원 등록", "포인트 지급·제한"],
    solutions: ["전담 복지 컨설턴트 매칭", "관리자 시스템 제공", "운영관리 최적화 UI/UX"],
  },
];

export const problemSolutionLabels = {
  problem: "Problem",
  solution: "복지앤 해결",
  flipHint: "해결 방법 보기",
  flipBack: "문제 다시 보기",
};

/* ───────── 3 ZERO (H-05, W-02) ───────── */
export const threeZeroIntro: SectionIntro = {
  eyebrow: "3 ZERO",
  title: [
    "여기도 저기도 무상 구축이라더니,\n알고 보니 ",
    { text: "1,000명 이상", strong: true },
    "만?",
  ],
  lead: [
    { text: "복지앤은 다릅니다.", strong: true },
    " 구축비와 운영비, 최소 충전 포인트까지 모두 없앴습니다.",
  ],
};

export const threeZero = [
  { id: "build", label: "구축비", before: "1,500,000원", beforeUnit: "1회", after: "무료" },
  { id: "operation", label: "연 운영비", before: "500,000원", beforeUnit: "1년", after: "무료" },
  { id: "min-charge", label: "최소 충전 복지포인트", before: null, beforeUnit: null, after: "0원" },
] as const;

export const threeZeroLabels = {
  zero: "ZERO",
  beforeSr: "기존 비용",
  afterSr: "복지앤",
  extra: ["최소 인원 1명", "무약정", "유지보수비 무료"],
};

/* ───────── W-03 타사 비교표 ───────── */
export const comparisonIntro: SectionIntro = {
  number: "02",
  eyebrow: "타사 비교",
  title: ["같은 복지몰, ", { text: "조건은 완전히 다릅니다", highlight: true }],
  lead: "소개서 기준 일반적인 타사 복지몰 조건과 비교했습니다.",
};

export const comparison = {
  caption: "복지앤과 일반 타사 복지몰의 도입 조건 비교",
  columns: { item: "항목", us: "복지앤", others: "타사 복지몰" },
  rows: [
    { item: "전용 복지몰 구축", us: "무상구축", others: "300만원 이상 / 직원수 5,000명 이상" },
    { item: "약정", us: "무약정", others: "최소 6개월" },
    { item: "최소 등록 인원", us: "1명", others: "평균 30인 이상 / 중소기업 규모 이상" },
    { item: "최소 충전 포인트", us: "0원 (충전 없이 이용 가능)", others: "인당 10만원 이상" },
    {
      item: "관리자 사이트",
      us: "무료 제공, 공지·사내복지 조회 등 부가기능",
      others: "직원 등록만 가능, 변동 시 업체 컨택 필수",
    },
    { item: "커스터마이징", us: "원하는 디자인·기능 추가 가능", others: "불가능" },
    { item: "가격 경쟁력", us: "타 복지몰 대비 5~20% 저렴", others: "N사 최저가보다 높거나 비슷" },
  ],
  // TODO(확인필요): 비교광고 법무 검토
  note: "※ 타사 조건은 복지앤 서비스 소개서 기준 일반적인 시장 조건이며, 특정 업체와의 비교가 아닙니다.",
} as const;

/* ───────── W-04 전용 Web·Mobile·App ───────── */
export const channelIntro: SectionIntro = {
  number: "03",
  eyebrow: "전용 Web · Mobile · App",
  title: ["우리 회사 이름으로 만드는 ", { text: "전용 복지몰", highlight: true }],
  lead: "회사 로고와 고유 도메인으로, 임직원이 PC와 모바일 어디서나 이용합니다.",
};

export const channelFeatures: Feature[] = [
  {
    icon: "devices",
    title: "전용 Web · Mobile · App",
    description: "PC 웹, 모바일 웹, 전용 앱을 모두 제공합니다.",
  },
  {
    icon: "globe",
    title: "회사 로고 · 고유 도메인",
    description: "회사 로고를 적용하고 고유 도메인을 생성합니다. (예: www.welfarekorea.kr)",
  },
  {
    icon: "palette",
    title: "UI/UX 맞춤형 개발",
    description: "원하는 디자인과 기능을 반영합니다. *이용 규모에 따라 상담을 통해 제공",
  },
];

/* ───────── W-05 직영 CS ───────── */
export const csIntro: SectionIntro = {
  number: "04",
  eyebrow: "직영 상담센터 & 전문 CS",
  title: ["임직원 문의까지 ", { text: "복지앤이 직접", highlight: true }, " 응대합니다"],
  lead: "개인정보 보호를 위해 상담센터를 직영으로 운영하고, 관리자 전용 상담센터를 별도로 둡니다.",
};

export const csFeatures: Feature[] = [
  { icon: "headset", title: "직영 상담센터", description: "개인정보 보호를 위한 직영 운영" },
  { icon: "bot", title: "챗봇 · 1:1 채팅", description: "카카오톡 채널 기반 멀티채널 상담" },
  { icon: "activity", title: "실시간 모니터링", description: "서비스 상태를 실시간으로 모니터링" },
  { icon: "user", title: "관리자 상담센터", description: "기업 담당자 전용 상담센터 별도 운영" },
];

export const csMockup = {
  label: "카카오톡 채널 상담 화면",
  caption: "고객센터 운영시간 평일 09:00~18:00 (주말·공휴일 제외)",
};

/* ───────── W-06 성능·보안 6 Check ───────── */
export const securityIntro: SectionIntro = {
  number: "05",
  eyebrow: "시스템 성능 & 보안 6 Check",
  title: ["대규모 접속에도 ", { text: "빠르고 안전하게", highlight: true }],
  lead: "전용회선 연동 부하분산과 24시간 모니터링으로 안정적인 복지몰을 운영합니다.",
};

export const securityChecks: Feature[] = [
  {
    icon: "server",
    title: "시스템 성능",
    points: [
      "동시접속 약 10만 명",
      "최대 이용 가능 인원 50만 명",
      "전용회선 연동 부하분산",
      "정기 백업",
    ],
  },
  {
    icon: "key",
    title: "사용자 인증",
    points: ["개별 ID 발급", "ID/PW 분실 시 인증 후 초기화", "관리체계 협의 가능"],
  },
  {
    icon: "shield",
    title: "보안",
    points: [
      "서버·O/S 보안 프로그램",
      "방화벽·망분리",
      "24시간 실시간 모니터링 (디딤나우, KT클라우드)",
    ],
  },
  {
    icon: "lock",
    title: "데이터 암호화",
    points: ["개인정보 검출·암호화·완전삭제", "자체 인증번호"],
  },
  { icon: "gauge", title: "속도", points: ["응답속도 최대 2초", "결제 오류 최소화"] },
  {
    icon: "smartphone",
    title: "UI/UX",
    points: ["몰인몰 방식이 아닌 쉽고 간단한 UI/UX", "지속 업데이트"],
  },
];

/* ───────── W-07 운영사 신뢰 ───────── */
export const operatorIntro: SectionIntro = {
  number: "06",
  eyebrow: "운영사",
  title: ["(주)유니버스코리아가 ", { text: "직접 구축하고 운영", highlight: true }, "합니다"],
};

export const operatorPoints: { title: string; description: RichText; icon: IconName }[] = [
  {
    icon: "users",
    title: "100여 개 고객사 · 150만 회원",
    description: "100여 개 고객사, 150만 회원의 복지를 책임지고 있습니다.",
  },
  {
    icon: "coins",
    title: "인천 지역화폐 최초 모바일 복지몰",
    description: "2019년 3월 인천e몰을 구축했으며, 현재 인천시에서 운영 중입니다.",
  },
  {
    icon: "building",
    title: "대기업·공기관 구축 역량",
    description: "지자체 사업 및 기업 파트너 운영 경험을 바탕으로 다수의 복지몰을 구축했습니다.",
  },
];

export const whySectionNumbers = { threeZero: "01" };

export const whyImages = {
  channelLaptop: "전용 복지몰 웹 화면",
  channelPhone: "전용 앱 화면",
  incheon: "인천e몰 화면",
};
