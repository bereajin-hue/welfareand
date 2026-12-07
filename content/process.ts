import type { FaqItem, IconName, PageHero, SectionIntro } from "./schema";

export const processHero: PageHero = {
  eyebrow: "도입 절차",
  title: ["복지앤과 함께라면 복지몰 도입,\n", { text: "생각보다 쉽습니다.", highlight: true }],
  lead: "사전 체크 4가지만 알려주시면, 상담부터 오픈까지 복지앤이 함께합니다.",
};

/* ───────── P-02 사전 체크 4가지 (상담 폼 필드와 연결) ───────── */
export const checkpointsIntro: SectionIntro = {
  number: "01",
  eyebrow: "사전 체크 포인트",
  title: ["딱 ", { text: "4가지", highlight: true }, "만 알려주세요"],
  lead: "이 4가지만 알려주시면 우리 회사에 맞는 복지몰을 제안해 드립니다.",
};

export const checkpoints: { q: string; title: string; description: string; icon: IconName }[] = [
  {
    q: "Q1",
    title: "복지앤 구축 타입",
    description: "복지몰 / 협력사몰 / 멤버십몰",
    icon: "building",
  },
  {
    q: "Q2",
    title: "예상 연간 복지 예산",
    description: "대략적인 범위만 알려주셔도 됩니다",
    icon: "wallet",
  },
  { q: "Q3", title: "복지몰 가입 인원", description: "1명부터 가능합니다", icon: "users" },
  { q: "Q4", title: "연간 정기 복지 플랜", description: "명절, 생일, 결혼, 진급 등", icon: "gift" },
];

/* ───────── P-03 / H-10 구축 프로세스 6단계 ───────── */
export const stepsIntro: SectionIntro = {
  number: "02",
  eyebrow: "구축 프로세스",
  title: ["상담부터 오픈까지 ", { text: "6단계", highlight: true }],
};

export const processSteps: { step: string; title: string; description: string; icon: IconName }[] =
  [
    { step: "01", title: "구축 컨설팅", description: "유선 혹은 대면 미팅", icon: "messages" },
    {
      step: "02",
      title: "구축 결정",
      description: "복지몰 기능 · 디자인 커스텀 결정",
      icon: "palette",
    },
    {
      step: "03",
      title: "계약서 작성",
      description: "계약 조건 확인 및 체결",
      icon: "file-signature",
    },
    { step: "04", title: "개발 및 디자인", description: "전용 복지몰 개발", icon: "laptop" },
    {
      step: "05",
      title: "회원등록",
      description: "고객사 관리자 시스템에서 임직원 등록",
      icon: "user-plus",
    },
    { step: "06", title: "복지몰 오픈", description: "오픈 및 유지 · 보수 관리", icon: "rocket" },
  ];

export const processPreviewIntro: SectionIntro = {
  eyebrow: "도입 프로세스",
  title: ["복지몰 도입, ", { text: "6단계면 충분합니다", highlight: true }],
};

/* ───────── P-04 유형별 비용처리 가이드 ───────── */
export const costGuideIntro: SectionIntro = {
  number: "03",
  eyebrow: "비용처리 가이드",
  title: ["유형별 ", { text: "세무 · 회계 처리", highlight: true }, " 방식"],
  lead: "복지 재원 유형에 따라 증빙과 회계처리 방식이 다릅니다.",
};

export const costGuide = {
  caption: "복지 재원 유형별 증빙 및 회계처리 방식",
  rowHeader: "구분",
  columns: ["사내근로복지기금", "예치금충전형", "협력사 or 멤버십몰"],
  rows: [
    { label: "재원", values: ["기금 출연금", "기업이 충전한 예치금", "포인트 배분용 기업 예치금"] },
    {
      label: "충전(출연) 시 증빙",
      values: [
        "출연재산 증여세 비과세 (상증법)",
        "세금계산서·현금영수증 불가, [예치금 확인증] 발급",
        "세금계산서 발행 (항목: 복지몰 시스템 이용료)",
      ],
    },
    {
      label: "포인트 사용 시 증빙",
      values: [
        "고객사 측 세금계산서만 가능 (현금영수증 불가)",
        "실 사용분에 한해 사용자에게 현금영수증 가능",
        "할인포인트 개념으로 현금영수증 불가",
      ],
    },
    {
      label: "회계처리",
      values: [
        "사용금액 기준 정산, 매입·매출 방식",
        "임직원 사용분을 상여처리",
        "계정과목 '복리후생비'",
      ],
    },
    {
      label: "반환·환급 시",
      values: ["–", "[예치금 반환 확인증] 발급 (환급 완료 후)", "수정 세금계산서 발급"],
    },
    { label: "정산주기", values: ["월·분기·반기·연 단위 협의", "분기·반기·연 1회 급여 반영", "–"] },
  ],
  disclaimer: "※ 세부 처리는 회사 회계 기준 및 세무 전문가 확인이 필요합니다.",
} as const;

/* ───────── P-05 FAQ (FAQPage JSON-LD) ───────── */
export const faqIntro: SectionIntro = {
  number: "04",
  eyebrow: "자주 묻는 질문",
  title: "FAQ",
};

export const faqs: FaqItem[] = [
  {
    q: "정말 구축비·운영비가 무료인가요?",
    a: "네. 복지앤은 구축비(1회 1,500,000원 상당), 연 운영비(1년 500,000원 상당), 최소 충전 복지포인트를 모두 받지 않는 3 ZERO 정책으로 운영합니다. 유지보수비도 무료입니다.",
  },
  {
    q: "직원이 적은데 도입할 수 있나요?",
    a: "가능합니다. 최소 등록 인원은 1명이며, 약정 기간 없이 무약정으로 이용하실 수 있습니다.",
  },
  {
    q: "복지포인트를 꼭 충전해야 하나요?",
    a: "아니요. 최소 충전 복지포인트는 0원으로, 충전 없이도 이용 가능합니다. 복지포인트를 지급하지 않는 기업의 임직원도 개인결제로 복지몰을 이용할 수 있습니다.",
  },
  {
    q: "우리 회사 로고·도메인으로 만들 수 있나요?",
    a: "네. 회사 로고를 적용하고 고유 도메인을 생성해 드립니다. UI/UX 맞춤형 개발은 이용 규모에 따라 상담을 통해 제공합니다.",
  },
  {
    q: "세금계산서·회계처리는 어떻게 하나요?",
    a: "사내근로복지기금, 예치금충전형, 협력사·멤버십몰 등 재원 유형에 따라 증빙과 회계처리 방식이 다릅니다. 이 페이지의 '유형별 비용처리 가이드' 표를 참고해 주세요. 세부 처리는 회사 회계 기준 및 세무 전문가 확인이 필요합니다.",
  },
  {
    // TODO(확인필요): 도입 소요 기간 데이터 없음 — 담당자 확인 전까지 "상담 시 안내"
    q: "도입까지 얼마나 걸리나요?",
    a: "도입 기간은 구축 타입과 커스터마이징 범위에 따라 달라 상담 시 안내해 드립니다. 구축 컨설팅 → 구축 결정 → 계약서 작성 → 개발 및 디자인 → 회원등록 → 복지몰 오픈의 6단계로 진행됩니다.",
  },
  {
    q: "개인정보는 안전한가요?",
    a: "서버·O/S 보안 프로그램, 방화벽·망분리, 24시간 실시간 모니터링을 적용하고 있으며, 개인정보 검출·암호화·완전삭제를 지원합니다. 상담센터도 개인정보 보호를 위해 직영으로 운영합니다.",
  },
  {
    q: "협회·동문회도 가능한가요?",
    a: "가능합니다. 동문회·협회·지역커뮤니티·소모임 등 단체 회원을 위한 Type C 멤버십몰을 구축비·관리비 무료로 제공하며, 매출 후원제도도 운영합니다.",
  },
];
