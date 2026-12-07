"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formLabels, inquiryOptions, privacyNotice } from "@/content/forms";
import { buildInquirySchema, type BuildInquiry } from "@/lib/validators/inquiry";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Honeypot, inputClass } from "./fields";
import { LEAD_STORAGE_KEY, submitInquiry } from "./submit";

const isOption = <T extends readonly { value: string }[]>(
  opts: T,
  v: string | null,
): v is T[number]["value"] => !!v && opts.some((o) => o.value === v);

/** 구축 상담 신청 폼 (docs/02 9장) — ?type=a|b|c, ?inquiry=build|demo|brochure|etc 프리필 */
export function InquiryForm() {
  const uid = useId();
  const router = useRouter();
  const params = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);

  const typeParam = params.get("type");
  const inquiryParam = params.get("inquiry");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BuildInquiry>({
    resolver: zodResolver(buildInquirySchema),
    shouldFocusError: true,
    defaultValues: {
      kind: "build",
      inquiryType: isOption(inquiryOptions.inquiryType, inquiryParam) ? inquiryParam : "build",
      buildType: isOption(inquiryOptions.buildType, typeParam) ? typeParam : undefined,
      company: "",
      name: "",
      position: "",
      phone: "",
      email: "",
      headcount: undefined,
      budget: "",
      plans: [],
      message: "",
      privacy: false,
      marketing: false,
      website: "",
    },
  });

  const onSubmit = async (data: BuildInquiry) => {
    setServerError(null);
    const res = await submitInquiry(data);
    if (res.ok) {
      try {
        sessionStorage.setItem(
          LEAD_STORAGE_KEY,
          JSON.stringify({
            build_type: data.buildType,
            headcount: data.headcount,
            inquiry_type: data.inquiryType,
          }),
        );
      } catch {
        /* sessionStorage 미지원 환경 무시 */
      }
      router.push("/contact/thanks");
      return;
    }
    setServerError(
      res.error === "rate_limit" ? formLabels.errorRateLimit : formLabels.errorGeneric,
    );
  };

  const errId = (name: string) => `${uid}-${name}-err`;
  const aria = (name: keyof BuildInquiry) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? errId(name) : undefined,
  });

  const errorCount = Object.keys(errors).length;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-describedby={`${uid}-required-note`}
      className="relative space-y-7"
    >
      <input type="hidden" {...register("kind")} />
      <Honeypot register={register("website")} />

      <p id={`${uid}-required-note`} className="text-caption text-ink-600">
        <span className="text-danger">*</span> {formLabels.required}
      </p>

      {errorCount > 0 && (
        <p
          role="alert"
          className="rounded-button bg-surface-muted px-4 py-3 font-semibold text-danger"
        >
          {formLabels.errorSummary} ({errorCount})
        </p>
      )}

      {/* 문의 유형 */}
      <fieldset aria-describedby={errors.inquiryType ? errId("inquiryType") : undefined}>
        <FieldLabel as="legend" required>
          {formLabels.inquiryType}
        </FieldLabel>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {inquiryOptions.inquiryType.map((o) => (
            <RadioCard
              key={o.value}
              label={o.label}
              value={o.value}
              register={register("inquiryType")}
            />
          ))}
        </div>
        <FieldError id={errId("inquiryType")} message={errors.inquiryType?.message} />
      </fieldset>

      {/* 구축 타입 Q1 */}
      <fieldset aria-describedby={errors.buildType ? errId("buildType") : undefined}>
        <FieldLabel as="legend" required hint={formLabels.buildTypeHint}>
          {formLabels.buildType}
        </FieldLabel>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {inquiryOptions.buildType.map((o) => (
            <RadioCard
              key={o.value}
              label={o.label}
              value={o.value}
              register={register("buildType")}
            />
          ))}
        </div>
        <FieldError id={errId("buildType")} message={errors.buildType?.message} />
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id={`${uid}-company`}
          label={formLabels.company}
          required
          autoComplete="organization"
          placeholder={formLabels.placeholders.company}
          error={errors.company?.message}
          errId={errId("company")}
          {...aria("company")}
          {...register("company")}
        />
        <TextField
          id={`${uid}-name`}
          label={formLabels.name}
          required
          autoComplete="name"
          placeholder={formLabels.placeholders.name}
          error={errors.name?.message}
          errId={errId("name")}
          {...aria("name")}
          {...register("name")}
        />
        <TextField
          id={`${uid}-position`}
          label={formLabels.position}
          autoComplete="organization-title"
          placeholder={formLabels.placeholders.position}
          error={errors.position?.message}
          errId={errId("position")}
          {...aria("position")}
          {...register("position")}
        />
        <TextField
          id={`${uid}-phone`}
          label={formLabels.phone}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={formLabels.placeholders.phone}
          error={errors.phone?.message}
          errId={errId("phone")}
          {...aria("phone")}
          {...register("phone")}
        />
        <TextField
          id={`${uid}-email`}
          label={formLabels.email}
          required
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={formLabels.placeholders.email}
          error={errors.email?.message}
          errId={errId("email")}
          className="sm:col-span-2"
          {...aria("email")}
          {...register("email")}
        />

        {/* 가입 예정 인원 Q3 */}
        <div>
          <FieldLabel htmlFor={`${uid}-headcount`} required hint={formLabels.headcountHint}>
            {formLabels.headcount}
          </FieldLabel>
          <select
            id={`${uid}-headcount`}
            className={inputClass(!!errors.headcount)}
            defaultValue=""
            {...aria("headcount")}
            {...register("headcount")}
          >
            <option value="" disabled>
              {formLabels.selectPlaceholder}
            </option>
            {inquiryOptions.headcount.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError id={errId("headcount")} message={errors.headcount?.message} />
        </div>

        {/* 연간 복지 예산 Q2 */}
        <div>
          <FieldLabel htmlFor={`${uid}-budget`} hint={formLabels.budgetHint}>
            {formLabels.budget}
          </FieldLabel>
          <select id={`${uid}-budget`} className={inputClass(false)} {...register("budget")}>
            <option value="">{formLabels.selectPlaceholder}</option>
            {inquiryOptions.budget.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 정기 복지 플랜 Q4 */}
      <fieldset>
        <FieldLabel as="legend" hint={formLabels.plansHint}>
          {formLabels.plans}
        </FieldLabel>
        <div className="flex flex-wrap gap-2">
          {inquiryOptions.plans.map((o) => (
            <label
              key={o.value}
              className="relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 ring-1 ring-ink-300 has-checked:bg-brand-50 has-checked:font-semibold has-checked:text-brand-700 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-brand-600"
            >
              <input type="checkbox" value={o.value} className="sr-only" {...register("plans")} />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <FieldLabel htmlFor={`${uid}-message`}>{formLabels.message}</FieldLabel>
        <textarea
          id={`${uid}-message`}
          rows={5}
          placeholder={formLabels.placeholders.message}
          className={cn(inputClass(!!errors.message), "resize-y")}
          {...aria("message")}
          {...register("message")}
        />
        <FieldError id={errId("message")} message={errors.message?.message} />
      </div>

      {/* 동의 */}
      <div className="space-y-4 rounded-card bg-surface-muted p-5">
        <div className="text-caption text-ink-700">
          <p className="mb-2 font-bold text-ink-900">{privacyNotice.title}</p>
          <dl className="space-y-1">
            {privacyNotice.items.map((it) => (
              <div key={it.label} className="flex gap-2">
                <dt className="shrink-0 font-semibold">{it.label}</dt>
                <dd>{it.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2">{privacyNotice.refuse}</p>
        </div>
        <div>
          <label className="flex items-start gap-2.5">
            <input
              type="checkbox"
              className="mt-1 size-4.5 shrink-0 accent-brand-500"
              {...aria("privacy")}
              {...register("privacy")}
            />
            <span>
              <span className="font-semibold text-danger">[{formLabels.required}]</span>{" "}
              {formLabels.privacy}{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="font-semibold text-brand-600 underline underline-offset-2"
              >
                {formLabels.privacyLink}
              </Link>
            </span>
          </label>
          <FieldError id={errId("privacy")} message={errors.privacy?.message} />
        </div>
        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            className="mt-1 size-4.5 shrink-0 accent-brand-500"
            {...register("marketing")}
          />
          <span>
            <span className="font-semibold text-ink-600">[{formLabels.optional}]</span>{" "}
            {formLabels.marketing}
          </span>
        </label>
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-button bg-surface-muted px-4 py-3 font-semibold text-danger"
        >
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
        aria-disabled={isSubmitting}
      >
        {isSubmitting ? formLabels.submitting : formLabels.submit}
      </Button>
    </form>
  );
}

function RadioCard({ label, value, register }: { label: string; value: string; register: object }) {
  return (
    <label className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-button px-3 py-2.5 text-center ring-1 ring-ink-300 transition-colors hover:ring-brand-500 has-checked:bg-brand-50 has-checked:font-semibold has-checked:text-brand-700 has-checked:ring-2 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-600">
      <input type="radio" value={value} className="sr-only" {...register} />
      {label}
    </label>
  );
}

function TextField({
  id,
  label,
  required,
  error,
  errId,
  className,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  errId: string;
}) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <input
        id={id}
        type="text"
        aria-required={required || undefined}
        className={inputClass(!!error)}
        {...input}
      />
      <FieldError id={errId} message={error} />
    </div>
  );
}
