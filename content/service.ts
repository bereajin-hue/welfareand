import type { IconName, PageHero, SectionIntro, ServiceStatus } from "./schema";

export const serviceHero: PageHero = {
  eyebrow: "복지 콘텐츠",
  title: [{ text: "임직원 취향대로", highlight: true }, " 고르는 복지"],
  lead: "혜택은 한 곳에서, 선택은 자유롭게. 임직원이 필요한 복지를 직접 고르고, 기업은 포인트만 연동하면 됩니다.",
};

/* ───────── 6대 복지 영역 (요약본) ───────── */
export const welfareAreas: { label: string; icon: IconName }[] = [
  { label: "생활지원", icon: "home" },
  { label: "건강·의료", icon: "heart-pulse" },
  { label: "문화·여가", icon: "film" },
  { label: "자기계발", icon: "graduation" },
  { label: "가족지원", icon: "baby" },
  { label: "쇼핑지원", icon: "cart" },
];

export const welfareAreasLabel = "복지앤이 지원하는 6대 복지 영역";

/* ───────── 복지 생태계 (요약본) ───────── */
export const ecosystem = {
  intro: {
    eyebrow: "복지 생태계",
    title: [
      "복지 혜택을 '제공'하는 것을 넘어,\n임직원의 ",
      { text: "'이용'으로 연결", highlight: true },
      "합니다",
    ],
  } satisfies SectionIntro,
  nodes: [
    {
      icon: "building" as IconName,
      title: "기업",
      subtitle: "복지제도",
      points: ["복지포인트 지급", "규정 수립", "예산 배정"],
      tagline: "운영은 간편하게, 집행은 투명하게",
    },
    {
      icon: "sparkles" as IconName,
      title: "플랫폼 복지앤",
      subtitle: "연결",
      points: ["포인트 연동", "다양한 상품 및 서비스 제공"],
      tagline: null,
    },
    {
      icon: "users" as IconName,
      title: "임직원",
      subtitle: "복지 체감",
      points: ["필요한 혜택 직접 선택", "만족도 향상"],
      tagline: "혜택은 한 곳에서, 선택은 자유롭게",
    },
  ],
};

/* ───────── S-02 복지 쇼핑 6종 ───────── */
export interface ShoppingArea {
  id: string;
  icon: IconName;
  title: string;
  hashtags: readonly string[];
  description: string;
  status: ServiceStatus;
  items?: readonly { label: string; status: ServiceStatus; note?: string }[];
}

export const shoppingIntro: SectionIntro = {
  number: "01",
  eyebrow: "복지 쇼핑",
  title: ["최저가 쇼핑부터 선물하기까지, ", { text: "한 곳에서", highlight: true }],
  lead: "소셜커머스보다 합리적인 가격의 상품과 서비스를 임직원 전용가로 제공합니다.",
};

export const shoppingAreas: ShoppingArea[] = [
  {
    id: "shopping",
    icon: "shopping-bag",
    title: "복지 쇼핑",
    hashtags: ["최저가쇼핑"],
    description: "소셜커머스보다 합리적인 가격으로, 다양한 카테고리의 최저가 상품을 만나보세요.",
    status: "live",
  },
  {
    id: "gift",
    icon: "gift",
    title: "선물하기",
    hashtags: ["모바일쿠폰"],
    description:
      "복지앤을 사용하지 않는 분에게도 건강검진권, 과일바구니 등 상품·서비스를 선물할 수 있습니다. 선물 큐레이션도 제공합니다.",
    status: "live",
  },
  {
    id: "special",
    icon: "crown",
    title: "특별관",
    hashtags: ["브랜드전용관", "AND클럽"],
    description: "특가관 · 공동구매관 · 브랜드관에서 특별한 혜택을 만나보세요.",
    status: "live",
    items: [
      { label: "특가관 · 공동구매관 · 브랜드관", status: "live" },
      { label: "AND클럽 특별관", status: "soon", note: "고객사 입점 시 노출되는 특별 구좌" },
    ],
  },
  {
    id: "services",
    icon: "ticket",
    title: "복지 서비스",
    hashtags: ["건강관리", "자기계발", "문화여가"],
    description:
      "건강관리, 자기계발, 모바일상품권, 문화여가, 무료복지, 여행·숙박, 생활편의, 레저·테마파크까지. 아래 8대 카테고리에서 확인하세요.",
    status: "live",
  },
  {
    id: "grocery",
    icon: "truck",
    title: "장보기 · 새벽배송",
    hashtags: ["식품", "생필품"],
    description:
      "1인 간편식품, 주방용품, 반려동물 용품까지. 새벽배송은 일부 지역부터 오픈 예정입니다.",
    status: "soon",
  },
  {
    id: "luxury",
    icon: "store",
    title: "명품관",
    hashtags: ["해외명품", "편집샵"],
    description: "해외 명품 브랜드와 편집샵 상품을 준비하고 있습니다.",
    status: "soon",
  },
];

/* ───────── S-03 복지 서비스 8대 카테고리 ───────── */
export interface ServiceCategory {
  id: string;
  icon: IconName;
  title: string;
  status: ServiceStatus;
  items: readonly { label: string; status: ServiceStatus }[];
}

export const categoryIntro: SectionIntro = {
  number: "02",
  eyebrow: "복지 서비스 8대 카테고리",
  title: ["건강부터 여가까지, ", { text: "라이프스타일 맞춤", highlight: true }, " 복지 서비스"],
  lead: '"오픈 예정" 표시가 있는 서비스는 순차적으로 제공될 예정입니다.',
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "health",
    icon: "heart-pulse",
    title: "건강검진·의료",
    status: "live",
    items: [
      { label: "전국 온라인 종합검진 예약", status: "live" },
      { label: "무료 노안검진 · 스케일링", status: "soon" },
    ],
  },
  {
    id: "giftcard",
    icon: "gift",
    title: "모바일 상품권",
    status: "live",
    items: [
      { label: "커피·베이커리·패스트푸드·배달음식 프랜차이즈 상품권 실시간 발송", status: "live" },
    ],
  },
  {
    id: "free",
    icon: "sparkles",
    title: "무료 복지 서비스",
    status: "soon",
    items: [{ label: "무료 사진촬영, 법률상담, 맞춤 셔츠 등", status: "soon" }],
  },
  {
    id: "life",
    icon: "umbrella",
    title: "생활안정 서비스",
    status: "soon",
    items: [{ label: "투명한 가격의 후불제 상조, 가정화목·반려견 케어", status: "soon" }],
  },
  {
    id: "edu",
    icon: "graduation",
    title: "어학·교육",
    status: "soon",
    items: [{ label: "외국어 강의, 업무역량·자기계발 스마트러닝", status: "soon" }],
  },
  {
    id: "culture",
    icon: "film",
    title: "영화·공연·문화",
    status: "live",
    items: [
      { label: "영화티켓 · 공연입장권 특가", status: "live" },
      { label: "e-book 할인권 · 무료도서", status: "soon" },
    ],
  },
  {
    id: "travel",
    icon: "plane",
    title: "여행·숙박",
    status: "live",
    items: [{ label: "대형 숙박업체 제휴, 전국 호텔·리조트·펜션 실시간 예약", status: "live" }],
  },
  {
    id: "leisure",
    icon: "ferris-wheel",
    title: "레저·테마파크",
    status: "live",
    items: [{ label: "유명 리조트 및 테마파크 이용권", status: "live" }],
  },
];

export const categoryDiagramCenter = { title: "복지 서비스", subtitle: "8대 카테고리" };

/* ───────── S-04 복합결제 ───────── */
export const paymentIntro: SectionIntro = {
  number: "03",
  eyebrow: "복합결제",
  title: ["복지포인트가 부족해도 ", { text: "개인결제와 함께", highlight: true }],
  lead: "복지포인트와 개인결제를 함께 사용할 수 있고, 포인트를 지급하지 않는 기업의 임직원도 개인결제로 이용할 수 있습니다.",
};

export const paymentMethods: { icon: IconName; title: string; description: string }[] = [
  { icon: "coins", title: "복지포인트 + 개인결제", description: "포인트와 개인결제를 혼합해 결제" },
  {
    icon: "credit-card",
    title: "다양한 결제수단",
    description: "신용카드 · 가상계좌 · 휴대폰결제",
  },
  { icon: "zap", title: "간편결제", description: "네이버페이 · 카카오페이" },
  { icon: "wallet", title: "포인트 미지급 기업도 OK", description: "임직원 개인결제로 이용 가능" },
];

/* ───────── 메인 H-07 ───────── */
export const serviceGridIntro: SectionIntro = {
  eyebrow: "복지 콘텐츠",
  title: ["임직원이 ", { text: "직접 고르는", highlight: true }, " 8대 복지 서비스"],
  lead: '"오픈 예정" 서비스는 순차적으로 제공됩니다.',
};
