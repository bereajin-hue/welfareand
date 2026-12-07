import { inquiryOptions, partnerOptions } from "@/content/forms";
import type { Inquiry } from "./validators/inquiry";

const label = (opts: readonly { value: string; label: string }[], v?: string) =>
  opts.find((o) => o.value === v)?.label ?? (v || "-");

/** 이메일/로그용 텍스트 포맷 */
export function formatInquiry(data: Inquiry): { subject: string; text: string } {
  if (data.kind === "build") {
    const lines = [
      ["문의 유형", label(inquiryOptions.inquiryType, data.inquiryType)],
      ["구축 타입(Q1)", label(inquiryOptions.buildType, data.buildType)],
      ["회사(단체)명", data.company],
      ["담당자명", data.name],
      ["직책/부서", data.position || "-"],
      ["연락처", data.phone],
      ["이메일", data.email],
      ["가입 예정 인원(Q3)", label(inquiryOptions.headcount, data.headcount)],
      ["연간 복지 예산(Q2)", label(inquiryOptions.budget, data.budget)],
      [
        "정기 복지 플랜(Q4)",
        (data.plans ?? []).map((p) => label(inquiryOptions.plans, p)).join(", ") || "-",
      ],
      ["문의 내용", data.message || "-"],
      ["개인정보 동의", data.privacy ? "동의" : "미동의"],
      ["마케팅 수신 동의", data.marketing ? "동의" : "미동의"],
    ];
    return {
      subject: `[복지앤 ${label(inquiryOptions.inquiryType, data.inquiryType)}] ${data.company} / ${data.name}`,
      text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
    };
  }
  if (data.kind === "partner") {
    const lines = [
      ["회사명", data.company],
      ["담당자명", data.name],
      ["연락처", data.phone],
      ["이메일", data.email],
      ["카테고리", label(partnerOptions.category, data.category)],
      ["상품 URL", data.productUrl || "-"],
      ["문의 내용", data.message || "-"],
    ];
    return {
      subject: `[복지앤 입점 문의] ${data.company} / ${data.name}`,
      text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
    };
  }
  return {
    subject: `[복지앤 소개서 요청] ${data.company || data.email}`,
    text: `이메일: ${data.email}\n회사(단체)명: ${data.company || "-"}`,
  };
}
