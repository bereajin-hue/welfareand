import type { Cta, NavItem } from "./schema";

/**
 * 회사 정보 · 연락처 · 내비게이션
 * ⚠️ 연락처는 이 파일 한 곳에서만 관리한다. (docs/01 9장)
 */
export const site = {
  name: "복지앤",
  nameEn: "WELFAREAND",
  company: "(주)유니버스코리아",
  slogan: "복지를 더하다, 만족을 더하다",
  subSlogan: "격이 다른 복지 솔루션",
  ogImage: {
    url: "/og.png",
    width: 1200,
    height: 630,
    alt: "복지앤 - 복지를 더하다, 만족을 더하다",
  },
  ogTagline: "구축비·운영비·최소충전 0원 · 1명부터 무약정",
  positioning: "경영진과 임직원이 모두 만족하는 복지 플랫폼",
  description:
    "구축비·운영비·최소 충전 포인트 0원, 1명부터 무약정으로 시작하는 기업 전용 폐쇄형 복지몰. 100여 개 고객사, 150만 회원이 이용하는 복지앤에서 무료 구축 상담을 받아보세요.",
  address: "인천광역시 연수구 인천타워대로301, 센텀하이브 B동 828호",
  legacyWebsite: "https://welfarekorea.kr/",
  /** 프리뷰 배포(workers.dev 등)에서 검색엔진 수집 차단: NEXT_PUBLIC_NOINDEX=1 */
  noindex: process.env.NEXT_PUBLIC_NOINDEX === "1",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://welfarekorea.kr").replace(/\/$/, ""),

  contact: {
    build: {
      label: "복지몰 구축 문의",
      // TODO(확인필요): 소개서 032-719-3366 / 요약본 1661-5411 — 요약본(최신) 기본값 사용
      phone: "1661-5411",
      email: "info@universekorea.kr",
    },
    partner: {
      label: "입점 문의",
      phone: "032-719-7814",
      email: "md@universekorea.kr",
    },
    // 소개서 카카오 채널 화면 기준 고객센터 운영시간
    // TODO(확인필요): 구축 상담 전화의 운영시간이 동일한지 확인
    hours: "평일 09:00~18:00 (주말·공휴일 제외)",
  },

  /** 미확정 시 null → 카카오 플로팅 버튼 숨김 */
  kakaoChannelUrl: process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL || null,
  /** 서비스 소개서 PDF. 미확정 시 null → 요청 후 "이메일로 보내드립니다" 안내 */
  brochureUrl: process.env.NEXT_PUBLIC_BROCHURE_URL || null,

  nav: [
    { label: "서비스 소개", href: "/why" },
    { label: "주요 혜택", href: "/service" },
    { label: "구축 유형", href: "/types" },
    { label: "기능 및 보안", href: "/system" },
    { label: "도입 사례", href: "/cases" },
    { label: "이용 안내", href: "/process" },
  ] satisfies NavItem[],

  primaryCta: { label: "무료 구축 상담", href: "/contact", track: "무료 구축 상담" } satisfies Cta,
  brochureCta: { label: "서비스 소개서 받기", track: "소개서 받기" },

  header: {
    phoneLabel: "구축 문의",
    brochureLabel: "소개서 다운로드",
    menuOpen: "메뉴 열기",
    menuClose: "메뉴 닫기",
    skipToContent: "본문 바로가기",
    homeLabel: "복지앤 홈",
    mainNav: "주요 메뉴",
    mobileNav: "모바일 메뉴",
    sheet: "전체 메뉴",
  },

  mobileCtaBar: {
    phone: "전화 상담",
    contact: "상담 신청",
  },

  kakao: {
    label: "카카오톡 상담",
    ariaLabel: "카카오톡 채널로 상담하기 (새 창)",
  },

  footer: {
    links: [
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "이용약관", href: "/terms" },
      { label: "입점(제휴) 문의", href: "/partner" },
    ] satisfies NavItem[],
    companyLabel: "운영사",
    addressLabel: "주소",
    heading: "복지앤 회사 정보",
    copyright: `© ${new Date().getFullYear()} (주)유니버스코리아. All rights reserved.`,
  },
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^0-9+]/g, "")}`;
export const mailHref = (email: string) => `mailto:${email}`;

/** GNB 라벨 → 브레드크럼 */
export const navLabel = (href: string) => site.nav.find((n) => n.href === href)?.label ?? "";
