import type { Feature, IconName, PageHero, SectionIntro, ServiceStatus } from "./schema";

export const systemHero: PageHero = {
  eyebrow: "시스템 소개",
  title: [
    "임직원은 ",
    { text: "쉽게", highlight: true },
    ", 담당자는 ",
    { text: "간편하게", highlight: true },
  ],
  lead: "임직원용 복지몰과 기업 담당자용 관리자 시스템을 함께 제공합니다.",
};

export const systemTabs = {
  label: "시스템 구분",
  user: "임직원용",
  admin: "관리자용",
};

/* ───────── Y-02 사용자 시스템 ───────── */
export const userSystemIntro: SectionIntro = {
  number: "01",
  eyebrow: "사용자(임직원) 시스템",
  title: ["임직원이 매일 쓰고 싶은 ", { text: "복지 앱", highlight: true }],
};

export const userSystemBlocks: (Feature & { image: string })[] = [
  {
    icon: "megaphone",
    title: "사내 공지 및 복지제도",
    description: "인트로 APP·WEB에 사내 공지와 사내 복지제도를 노출합니다.",
    points: ["사내 공지 노출", "사내 복지제도 안내"],
    image: "앱 인트로 · 사내 공지 화면",
  },
  {
    icon: "user",
    title: "마이페이지",
    description: "잔여 복지포인트부터 주문·배송까지 한눈에 확인합니다.",
    points: [
      "잔여 복지포인트 · 지급/회수 내역",
      "주문/배송 · 취소/반품/교환",
      "1:1문의 · 상품평 · 최근 본 상품",
    ],
    image: "마이페이지 화면",
  },
  {
    icon: "bell",
    title: "알림 시스템",
    description: "앱이 없어도 알림톡으로 확인할 수 있습니다.",
    points: ["주문 · 배송 알림톡", "포인트 소멸 안내"],
    image: "알림톡 화면",
  },
  {
    icon: "smartphone",
    title: "인트로 APP",
    description: "사내공지, 복지제도, 잔여포인트, 추천복지를 한 화면에서.",
    points: ["모바일 · 웹 복지쇼핑몰", "추천 복지 노출"],
    image: "인트로 APP 화면",
  },
  {
    icon: "credit-card",
    title: "복합결제",
    description: "복지포인트와 개인결제를 함께 사용할 수 있습니다.",
    points: [
      "신용카드 · 가상계좌 · 휴대폰결제",
      "간편결제 (네이버페이 · 카카오페이)",
      "포인트 미지급 기업도 개인결제 가능",
    ],
    image: "결제 화면",
  },
  {
    icon: "messages",
    title: "고객상담",
    description: "온라인·카카오톡·전화로 상담하고, AI 챗봇이 1:1 실시간 자동응답합니다.",
    points: ["온라인 · 카카오톡 · 전화 상담", "AI 챗봇 1:1 실시간 자동응답"],
    image: "상담 화면",
  },
];

/* ───────── Y-03 관리자 대시보드 핫스팟 ───────── */
export const adminDashboardIntro: SectionIntro = {
  number: "02",
  eyebrow: "관리자 대시보드",
  title: ["복지 현황을 ", { text: "한 화면에서", highlight: true }, " 확인하세요"],
  lead: "번호를 눌러 대시보드의 주요 영역을 확인해 보세요.",
};

/** x, y: 이미지 기준 % 좌표 (실제 스크린샷 교체 시 좌표 조정) */
export const adminHotspots: {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
  status?: ServiceStatus;
}[] = [
  {
    id: "deposit",
    title: "예치금 · 포인트 현황",
    description: "월별 예산 분배와 예치금·포인트 현황을 확인합니다.",
    x: 18,
    y: 22,
  },
  {
    id: "visits",
    title: "방문수 · 신규가입",
    description: "방문수, 신규가입 수와 담당 매니저 정보를 확인합니다.",
    x: 52,
    y: 22,
  },
  {
    id: "graph",
    title: "사용현황 그래프",
    description: "카테고리별 수요를 그래프로 보여줍니다.",
    x: 30,
    y: 55,
  },
  {
    id: "usage",
    title: "복지몰 이용 수치",
    description: "임직원 수, 예치금 충전, 포인트 지급/회수, 일별 사용 수치를 확인합니다.",
    x: 78,
    y: 45,
  },
  {
    id: "notice",
    title: "공지사항 · 1:1문의",
    description: "임직원 공지와 1:1문의를 관리합니다.",
    x: 22,
    y: 84,
  },
  {
    id: "andclub",
    title: "AND클럽 가입 신청",
    description: "AND클럽 가입을 신청합니다.",
    x: 55,
    y: 84,
    status: "soon",
  },
  {
    id: "policy",
    title: "사내복지제도 관리",
    description: "사내 복지제도를 등록하고 임직원에게 안내합니다.",
    x: 84,
    y: 80,
  },
];

export const adminDashboardImage = "관리자 대시보드 화면";

/* ───────── 관리자 핵심 기능 (H-08 미리보기에도 사용) ───────── */
export const adminCoreFeatures: Feature[] = [
  { icon: "user-plus", title: "임직원 등록/수정" },
  { icon: "piggy-bank", title: "포인트 충전/지급" },
  { icon: "dashboard", title: "복지몰 사용현황" },
  { icon: "chart", title: "복지포인트 사용 통계" },
  { icon: "file", title: "사내 복지제도 관리" },
  { icon: "megaphone", title: "공지사항 · 1:1문의" },
];

export const adminPreviewIntro: SectionIntro = {
  eyebrow: "관리자 시스템",
  title: ["담당자의 복지 업무를 ", { text: "가볍게", highlight: true }],
  lead: "임직원 등록부터 포인트 지급, 사용 통계까지 무료 관리자 시스템으로 직접 관리합니다.",
};

/* ───────── Y-04 복지포인트 관리 ───────── */
export const pointIntro: SectionIntro = {
  number: "03",
  eyebrow: "복지포인트 관리",
  title: ["충전부터 통계까지, ", { text: "투명한 포인트 운영", highlight: true }],
};

export const pointFeatures: Feature[] = [
  {
    icon: "wallet",
    title: "예치금 충전 관리",
    points: ["시스템 내 충전", "은행 가상계좌 입금 시 자동 충전", "현황 대시보드"],
  },
  {
    icon: "coins",
    title: "복지포인트 지급 · 회수",
    points: ["개인 / 대량(엑셀 업로드) 지급", "소멸일 · 메모 설정", "회수 및 내역 관리"],
  },
  {
    icon: "chart",
    title: "사용내역 · 통계",
    points: ["카테고리별 사용 통계", "사내 복지제도 설계 데이터로 활용"],
  },
  {
    icon: "ban",
    title: "사용 제한",
    status: "dev",
    points: ["제한 카테고리 등록", "제한 키워드 등록"],
    description: "개발 중이며 추후 오픈합니다.",
  },
];

/* ───────── Y-05 부가 기능 ───────── */
export const extraIntro: SectionIntro = {
  number: "04",
  eyebrow: "부가 기능",
  title: "고객사를 위한 추가 혜택",
};

export const extraFeatures: Feature[] = [
  { icon: "gift", title: "고객사 혜택 신청", description: "B2B 멤버십 혜택을 신청할 수 있습니다." },
  {
    icon: "crown",
    title: "AND클럽 가입 신청",
    description: "AND클럽 가입을 신청할 수 있습니다.",
    status: "soon",
  },
];

/* ───────── Y-06 CTA ───────── */
export const systemCta = {
  title: ["관리자 화면, ", { text: "직접 확인", highlight: true }, "해 보세요"],
  lead: "데모 화면 보기를 요청하시면 담당자가 관리자 시스템을 안내해 드립니다.",
  cta: {
    label: "관리자 데모 화면 보기 요청",
    href: "/contact?inquiry=demo",
    track: "관리자 데모 요청",
  },
};

export const imageIcon: IconName = "laptop";
