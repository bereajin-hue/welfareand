/**
 * 콘텐츠 레이어 타입 정의.
 * (docs/04 2장의 content/types.d.ts에 해당. /types 페이지 콘텐츠 파일인 content/types.ts와
 *  import 경로가 충돌하므로 schema.d.ts로 명명)
 */

/** 서비스 상태: live=제공 중, soon=오픈 예정, dev=개발 중 */
export type ServiceStatus = "live" | "soon" | "dev";

/** 하이라이트(<Mark>) / 강조(<strong>) 표시가 가능한 텍스트. 문자열 안의 "\n"은 줄바꿈. */
export type RichSegment = string | { text: string; highlight?: boolean; strong?: boolean };
export type RichText = string | readonly RichSegment[];

/** components/ui/icon.tsx 의 아이콘 레지스트리 키 */
export type IconName =
  | "check"
  | "phone"
  | "mail"
  | "message"
  | "download"
  | "arrow-right"
  | "building"
  | "users"
  | "wallet"
  | "gift"
  | "shopping-bag"
  | "sparkles"
  | "heart-pulse"
  | "ticket"
  | "graduation"
  | "film"
  | "plane"
  | "ferris-wheel"
  | "shield"
  | "lock"
  | "gauge"
  | "server"
  | "key"
  | "devices"
  | "smartphone"
  | "laptop"
  | "headset"
  | "bot"
  | "activity"
  | "dashboard"
  | "bell"
  | "credit-card"
  | "user"
  | "megaphone"
  | "piggy-bank"
  | "chart"
  | "ban"
  | "crown"
  | "truck"
  | "store"
  | "handshake"
  | "coins"
  | "file"
  | "settings"
  | "palette"
  | "globe"
  | "clock"
  | "quote"
  | "help"
  | "home"
  | "umbrella"
  | "baby"
  | "book"
  | "cart"
  | "zap"
  | "user-plus"
  | "rocket"
  | "file-signature"
  | "messages"
  | "scale"
  | "leaf";

export type SourceId = "survey2021" | "brochure" | "summary";

export interface Source {
  id: SourceId;
  label: string;
}

export interface Stat {
  id: string;
  /** 카운트업에 사용하는 숫자 값 */
  value: number;
  /** 숫자 앞에 붙는 표기 (예: "최대") */
  prefix?: string;
  /** 숫자 뒤 단위 (예: "여 개", "만", "%") */
  unit: string;
  label: string;
  /** 출처 — 통계에는 반드시 존재 */
  source: SourceId;
  /** 천 단위 콤마 등 표시용 (value 그대로 쓰기 어려울 때) */
  display?: string;
}

export interface Cta {
  label: string;
  href: string;
  /** GA cta_click label (기본값 label) */
  track?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SectionIntro {
  eyebrow?: string;
  /** "01" 스타일 섹션 번호 (서브페이지) */
  number?: string;
  title: RichText;
  lead?: RichText;
}

export interface Feature {
  icon: IconName;
  title: string;
  description?: RichText;
  status?: ServiceStatus;
  points?: readonly string[];
}

export interface PageHero {
  eyebrow: string;
  title: RichText;
  lead?: RichText;
  ctas?: readonly Cta[];
}

export type BuildTypeId = "a" | "b" | "c";

export interface BuildType {
  id: BuildTypeId;
  code: string; // "Type A"
  name: string; // "복지몰"
  icon: IconName;
  headline: string;
  description: string;
  industries: string;
  audience: string;
  form: string;
  benefits: readonly string[];
}

export interface CaseStudy {
  id: string;
  type: BuildTypeId;
  typeLabel: string;
  company: string;
  person: string;
  industry: string;
  size: string;
  background: string;
  effects: readonly string[];
  quote: string;
}

export interface ClientEntry {
  name: string;
  industry: string;
  /** 로고 사용 허락 여부 — true일 때만 실제 로고 이미지 표시 */
  logoApproved: boolean;
  logoSrc?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
