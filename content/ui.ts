import type { ServiceStatus } from "./schema";

/** 공통 UI 라벨 */
export const statusLabels: Record<Exclude<ServiceStatus, "live">, string> = {
  soon: "오픈 예정",
  dev: "개발 중",
};

export const uiLabels = {
  sourcePrefix: "출처",
  imagePending: "이미지 준비 중",
  sampleImage: "샘플 이미지",
  newWindow: "(새 창)",
  breadcrumb: "현재 위치",
  checkListLabel: "포함 항목",
  hashtags: "해시태그",
};
