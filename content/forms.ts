/** 문의 폼 · 소개서 요청 · 입점 문의 카피와 선택지 (docs/02 9·10장) */

export const inquiryOptions = {
  inquiryType: [
    { value: "build", label: "구축 상담" },
    { value: "demo", label: "관리자 데모 요청" },
    { value: "brochure", label: "소개서 요청" },
    { value: "etc", label: "기타" },
  ],
  buildType: [
    { value: "a", label: "복지몰" },
    { value: "b", label: "협력사몰" },
    { value: "c", label: "멤버십몰" },
    { value: "unknown", label: "잘 모르겠어요" },
  ],
  headcount: [
    { value: "1-10", label: "1~10명" },
    { value: "11-50", label: "11~50명" },
    { value: "51-200", label: "51~200명" },
    { value: "201-1000", label: "201~1,000명" },
    { value: "1000+", label: "1,000명 이상" },
  ],
  budget: [
    { value: "undecided", label: "미정" },
    { value: "~10m", label: "~1천만 원" },
    { value: "10m-50m", label: "1천만~5천만 원" },
    { value: "50m-100m", label: "5천만~1억 원" },
    { value: "100m+", label: "1억 원 이상" },
  ],
  plans: [
    { value: "holiday", label: "명절" },
    { value: "birthday", label: "생일" },
    { value: "wedding", label: "결혼" },
    { value: "promotion", label: "진급" },
    { value: "etc", label: "기타" },
  ],
} as const;

export const partnerOptions = {
  category: [
    { value: "food", label: "식품 · 생필품" },
    { value: "fashion", label: "패션 · 잡화" },
    { value: "living", label: "생활 · 가전" },
    { value: "health", label: "건강 · 의료" },
    { value: "culture", label: "문화 · 여가 · 여행" },
    { value: "education", label: "교육 · 자기계발" },
    { value: "giftcard", label: "모바일 상품권" },
    { value: "etc", label: "기타" },
  ],
} as const;

export const validationMessages = {
  required: "필수 입력 항목입니다.",
  select: "항목을 선택해 주세요.",
  phone: "연락처 형식을 확인해 주세요. (예: 010-1234-5678)",
  email: "이메일 형식을 확인해 주세요.",
  url: "URL 형식을 확인해 주세요. (예: https://example.com)",
  privacy: "개인정보 수집·이용에 동의해 주세요.",
  tooLong: (max: number) => `${max}자 이내로 입력해 주세요.`,
};

export const formLabels = {
  inquiryType: "문의 유형",
  buildType: "구축 타입",
  buildTypeHint: "Q1",
  company: "회사(단체)명",
  name: "담당자명",
  position: "직책/부서",
  phone: "연락처",
  email: "이메일",
  headcount: "가입 예정 인원",
  headcountHint: "Q3",
  budget: "연간 복지 예산",
  budgetHint: "Q2",
  plans: "정기 복지 플랜",
  plansHint: "Q4 · 복수 선택",
  message: "문의 내용",
  privacy: "개인정보 수집·이용에 동의합니다.",
  privacyLink: "개인정보처리방침 보기",
  marketing: "마케팅 정보 수신에 동의합니다.",
  required: "필수",
  optional: "선택",
  selectPlaceholder: "선택해 주세요",
  submit: "무료 구축 상담 신청",
  submitting: "신청 중…",
  errorGeneric: "신청 중 오류가 발생했습니다. 잠시 후 다시 시도하시거나 전화로 문의해 주세요.",
  errorRateLimit: "요청이 너무 많습니다. 1분 후 다시 시도해 주세요.",
  errorSummary: "입력 내용을 확인해 주세요.",
  honeypot: "이 칸은 비워 두세요",
  placeholders: {
    company: "예) 복지앤",
    name: "홍길동",
    position: "예) 인사팀 매니저",
    phone: "010-1234-5678",
    email: "name@company.com",
    message: "궁금한 점이나 원하는 기능을 자유롭게 적어 주세요.",
  },
};

export const privacyNotice = {
  title: "개인정보 수집·이용 안내",
  items: [
    {
      label: "수집 항목",
      value: "회사(단체)명, 담당자명, 직책/부서, 연락처, 이메일, 문의 내용 및 선택 항목",
    },
    { label: "수집 목적", value: "복지몰 구축 상담 및 문의 응대" },
    // TODO(확인필요): 보유 기간 확정
    {
      label: "보유 기간",
      value: "상담 완료 후 1년 (관계 법령에 따라 보존이 필요한 경우 해당 기간)",
    },
  ],
  refuse: "동의를 거부할 수 있으나, 거부 시 상담 신청이 제한됩니다.",
};

export const contactPage = {
  hero: {
    eyebrow: "구축 상담 신청",
    title: ["무료 구축 상담, ", { text: "지금 신청하세요", highlight: true }],
    lead: "아래 정보를 남겨 주시면 담당 컨설턴트가 연락드립니다. 필수 항목(*)만 입력하셔도 됩니다.",
  },
  sidebar: {
    title: "바로 상담하기",
    phone: "구축 문의 대표번호",
    email: "이메일",
    hours: "운영시간",
    kakao: "카카오톡 채널 상담",
    benefitsTitle: "복지앤 3 ZERO",
    benefits: ["구축비 0원", "운영비 0원", "최소 충전 포인트 0원", "최소 인원 1명 · 무약정"],
  },
  metaTitle: "무료 구축 상담 신청",
  metaDescription:
    "복지앤 기업 복지몰 무료 구축 상담 신청. 구축비·운영비·최소충전 0원, 1명부터 무약정. 구축 타입·예산·인원·복지 플랜 4가지만 알려주세요.",
};

export const thanksPage = {
  eyebrow: "신청 완료",
  title: "상담 신청이 접수되었습니다",
  // TODO(확인필요): 응대 SLA — "영업일 기준 1일 이내" 문구는 확정 전까지 사용하지 않음
  lead: "담당 컨설턴트가 확인 후 남겨주신 연락처로 연락드리겠습니다.",
  urgent: "급하신 경우 대표번호로 전화 주세요.",
  home: "홈으로",
  cases: "도입 사례 보기",
  metaTitle: "상담 신청 완료",
};

export const brochure = {
  trigger: "서비스 소개서 받기",
  title: "복지앤 서비스 소개서 받기",
  lead: "이메일을 입력하시면 서비스 소개서를 받아보실 수 있습니다.",
  company: "회사(단체)명",
  email: "이메일",
  privacy: "소개서 발송을 위한 개인정보(이메일, 회사명) 수집·이용에 동의합니다.",
  submit: "소개서 받기",
  submitting: "요청 중…",
  close: "닫기",
  successTitle: "요청이 완료되었습니다",
  successWithLink: "아래 버튼을 눌러 소개서를 내려받으세요.",
  successByEmail: "입력하신 이메일로 서비스 소개서를 보내드리겠습니다.",
  download: "소개서 PDF 내려받기",
  error: "요청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
};

export const partnerPage = {
  hero: {
    eyebrow: "입점(제휴) 문의",
    title: [{ text: "150만 회원", highlight: true }, "에게 상품을 소개하세요"],
    lead: "복지앤은 100여 개 고객사의 임직원·회원이 이용하는 복지 플랫폼입니다. 상품·서비스 공급사의 입점을 기다립니다.",
  },
  channels: {
    title: "입점사를 위한 판매 채널",
    items: [
      { icon: "crown", title: "특별관", description: "특가관 · 공동구매관 · 브랜드관 운영" },
      { icon: "users", title: "공동구매", description: "공동구매관을 통한 대량 판매 기회" },
      { icon: "store", title: "브랜드관", description: "브랜드 전용관으로 상품 집중 노출" },
    ],
  },
  formTitle: "입점 문의하기",
  labels: {
    company: "회사명",
    name: "담당자명",
    phone: "연락처",
    email: "이메일",
    category: "상품 카테고리",
    productUrl: "상품 URL",
    message: "문의 내용",
    submit: "입점 문의 보내기",
    submitting: "전송 중…",
    success: "입점 문의가 접수되었습니다. 담당 MD가 확인 후 연락드리겠습니다.",
    placeholders: {
      productUrl: "https://",
      message: "상품·서비스 소개, 공급 조건 등을 적어 주세요.",
    },
  },
  contactTitle: "입점 담당자 직접 연락",
  metaTitle: "입점(제휴) 문의",
  metaDescription:
    "복지앤 입점(제휴) 문의. 100여 개 고객사, 150만 회원에게 상품과 서비스를 소개하세요. 특별관·공동구매관·브랜드관 입점 안내.",
} as const;
