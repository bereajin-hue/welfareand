import { z } from "zod";
import { inquiryOptions, partnerOptions, validationMessages as m } from "@/content/forms";

// CSP(script-src에 unsafe-eval 없음) 환경: zod의 eval 기반 JIT 탐지를 끈다
z.config({ jitless: true });

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as unknown as [T[number]["value"], ...T[number]["value"][]];

/** 한국 휴대폰/유선/대표번호 형식 (하이픈·공백 허용) */
export const KR_PHONE =
  /^(0(1[016789]|2|[3-6][1-5]|70|50\d)[-\s]?\d{3,4}[-\s]?\d{4}|1[5-9]\d{2}[-\s]?\d{4})$/;

const text = (max: number) => z.string().trim().max(max, m.tooLong(max));
const requiredText = (max: number) => text(max).min(1, m.required);

const phone = z.string().trim().min(1, m.required).regex(KR_PHONE, m.phone);
const email = z.string().trim().min(1, m.required).max(120, m.tooLong(120)).pipe(z.email(m.email));

/** 봇 차단용 honeypot — 비어 있어야 함 (값이 있으면 서버에서 조용히 무시) */
const honeypot = z.string().max(200).optional();

const privacyConsent = z.boolean().refine((v) => v === true, { message: m.privacy });

export const buildInquirySchema = z.object({
  kind: z.literal("build"),
  inquiryType: z.enum(values(inquiryOptions.inquiryType), { error: m.select }),
  buildType: z.enum(values(inquiryOptions.buildType), { error: m.select }),
  company: requiredText(80),
  name: requiredText(40),
  position: text(60).optional(),
  phone,
  email,
  headcount: z.enum(values(inquiryOptions.headcount), { error: m.select }),
  budget: z.union([z.enum(values(inquiryOptions.budget)), z.literal("")]).optional(),
  plans: z
    .array(z.enum(values(inquiryOptions.plans)))
    .max(5)
    .optional(),
  message: text(2000).optional(),
  privacy: privacyConsent,
  marketing: z.boolean().optional(),
  website: honeypot,
});

export const brochureSchema = z.object({
  kind: z.literal("brochure"),
  email,
  company: text(80).optional(),
  privacy: privacyConsent,
  website: honeypot,
});

export const partnerInquirySchema = z.object({
  kind: z.literal("partner"),
  company: requiredText(80),
  name: requiredText(40),
  phone,
  email,
  category: z.enum(values(partnerOptions.category), { error: m.select }),
  productUrl: z
    .union([
      z.literal(""),
      z
        .string()
        .trim()
        .max(300)
        .pipe(z.url({ message: m.url })),
    ])
    .optional(),
  message: text(2000).optional(),
  privacy: privacyConsent,
  website: honeypot,
});

export const inquirySchema = z.discriminatedUnion("kind", [
  buildInquirySchema,
  brochureSchema,
  partnerInquirySchema,
]);

export type BuildInquiry = z.infer<typeof buildInquirySchema>;
export type BrochureRequest = z.infer<typeof brochureSchema>;
export type PartnerInquiry = z.infer<typeof partnerInquirySchema>;
export type Inquiry = z.infer<typeof inquirySchema>;
