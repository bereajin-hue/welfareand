import type { BuildType, BuildTypeId, PageHero, SectionIntro } from "./schema";

export const typesHero: PageHero = {
  eyebrow: "구축 타입",
  title: [
    "협력사몰, 멤버십몰 등\n다양한 전용몰을 ",
    { text: "무료로 구축", highlight: true },
    "할 수 있습니다.",
  ],
  lead: "임직원을 위한 복지몰부터 협력사·회원을 위한 전용몰까지, 조직에 맞는 타입을 선택하세요.",
};

export const buildTypes: BuildType[] = [
  {
    id: "a",
    code: "Type A",
    name: "복지몰",
    icon: "building",
    headline: "우리회사 직원들을 위한 복지몰이 필요해요!",
    description: "요즘 시대에 복지는 필수! 규모 상관없이 직원들을 위한 복지혜택은 기본이죠.",
    industries: "소상공인, 중소기업 등",
    audience: "일반기업 및 관공서",
    form: "임직원용 복지몰",
    benefits: ["구축비 무료", "관리비 무료"],
  },
  {
    id: "b",
    code: "Type B",
    name: "협력사몰",
    icon: "handshake",
    headline: "협업사들의 사업 번창을 위한 특별한 복지몰이 필요해요!",
    description: "소상공인들의 판로개척과 부실한 복지 증강을 동시에! win-win 혜택을 누리세요.",
    industries: "제조·생산·유통업, 서비스업, 프랜차이즈 등",
    audience: "각종 협회, 프랜차이즈 등",
    form: "회원(사) 전용 복지몰, 전용상품관",
    benefits: ["구축비 무료", "관리비 무료", "전용관 세팅 무료"],
  },
  {
    id: "c",
    code: "Type C",
    name: "멤버십몰",
    icon: "users",
    headline: "우리 단체, 회원들을 위한 알찬 복지몰이 필요해요!",
    description: "회원 간 멤버십 강화는 기본, 단체 성격에 따라 사회적 환원도 가능합니다.",
    industries: "동문회·협회·지역커뮤니티·소모임 등",
    audience: "각종 협회, 동문회 등",
    form: "회원 전용 복지몰",
    benefits: ["구축비 무료", "관리비 무료", "매출 후원제도"],
  },
];

export const buildTypeById = (id: BuildTypeId) => buildTypes.find((t) => t.id === id)!;

export const typeFieldLabels = {
  industries: "추천 업종",
  audience: "이용 대상",
  form: "구축 형태",
  benefits: "혜택",
  caseTitle: "도입 사례",
  cta: "이 타입으로 상담 신청",
  more: "자세히 보기",
  tabsLabel: "구축 타입 선택",
};

/* ───────── 메인 H-06 ───────── */
export const typeCardsIntro: SectionIntro = {
  eyebrow: "구축 타입",
  title: ["우리 조직에 맞는 ", { text: "복지몰 타입", highlight: true }, "을 고르세요"],
  lead: "세 가지 타입 모두 구축비와 관리비가 무료입니다.",
};

/* ───────── T-02 ───────── */
export const typeTabsIntro: SectionIntro = {
  number: "01",
  eyebrow: "타입별 안내",
  title: ["A · B · C, ", { text: "세 가지 구축 타입", highlight: true }],
};

/* ───────── T-03 타입 선택 도우미 ───────── */
export const quiz = {
  intro: {
    number: "02",
    eyebrow: "타입 선택 도우미",
    title: ["3가지 질문으로 ", { text: "추천 타입", highlight: true }, "을 확인하세요"],
    lead: "답변을 고르면 가장 잘 맞는 구축 타입을 추천해 드리고, 상담 신청서에 자동으로 입력해 드립니다.",
  } satisfies SectionIntro,
  questions: [
    {
      id: "org",
      question: "복지몰을 운영하려는 곳은 어디인가요?",
      options: [
        { label: "일반 기업 · 관공서", scores: { a: 2 } },
        { label: "협회 · 프랜차이즈 본사", scores: { b: 2 } },
        { label: "동문회 · 지역커뮤니티 · 소모임", scores: { c: 2 } },
      ],
    },
    {
      id: "target",
      question: "복지 혜택은 누구에게 제공하나요?",
      options: [
        { label: "우리 회사 임직원", scores: { a: 2 } },
        { label: "협력사 · 가맹점 · 회원사", scores: { b: 2 } },
        { label: "단체의 개인 회원", scores: { c: 2 } },
      ],
    },
    {
      id: "goal",
      question: "가장 기대하는 효과는 무엇인가요?",
      options: [
        { label: "임직원 만족도 · 소속감 향상", scores: { a: 1 } },
        { label: "판로개척과 복지 증강을 동시에", scores: { b: 1 } },
        { label: "회원 결속 · 멤버십 강화", scores: { c: 1 } },
      ],
    },
  ] as readonly {
    id: string;
    question: string;
    options: readonly { label: string; scores: Partial<Record<BuildTypeId, number>> }[];
  }[],
  labels: {
    progress: (n: number, total: number) => `${n} / ${total}`,
    resultEyebrow: "추천 타입",
    resultCta: "이 타입으로 무료 상담 신청",
    restart: "다시 하기",
    prev: "이전",
  },
};

/* ───────── T-04 커스터마이징 ───────── */
export const customization = {
  number: "03",
  eyebrow: "커스터마이징",
  title: [
    "원하는 디자인과 기능을 요청하시면\n",
    { text: "더욱 정교한 복지몰", highlight: true },
    "을 완성합니다",
  ],
  lead: "회사 로고와 고유 도메인 적용은 기본, UI/UX 맞춤형 개발은 이용 규모에 따라 상담을 통해 제공합니다.",
  points: [
    "회사 로고 · 고유 도메인",
    "원하는 디자인 · 기능 추가",
    "전용상품관 · 전용관 세팅 (Type B)",
  ],
} satisfies SectionIntro & { points: string[] };

export const customizationImages = { laptop: "맞춤형 복지몰 화면", phone: "맞춤형 앱 화면" };
