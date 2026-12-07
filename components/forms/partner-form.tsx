"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formLabels, partnerOptions, partnerPage } from "@/content/forms";
import { partnerInquirySchema, type PartnerInquiry } from "@/lib/validators/inquiry";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLabel, Honeypot, inputClass } from "./fields";
import { submitInquiry } from "./submit";

const L = partnerPage.labels;

/** 입점(제휴) 문의 폼 (docs/02 10장) */
export function PartnerForm() {
  const uid = useId();
  const [state, setState] = useState<"idle" | "done" | "error" | "rate_limit">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerInquiry>({
    resolver: zodResolver(partnerInquirySchema),
    defaultValues: {
      kind: "partner",
      company: "",
      name: "",
      phone: "",
      email: "",
      category: undefined,
      productUrl: "",
      message: "",
      privacy: false,
      website: "",
    },
  });

  const onSubmit = async (data: PartnerInquiry) => {
    const res = await submitInquiry(data);
    if (res.ok) {
      trackEvent("partner_inquiry", { category: data.category });
      setState("done");
      reset();
    } else setState(res.error === "rate_limit" ? "rate_limit" : "error");
  };

  const errId = (n: string) => `${uid}-${n}-err`;
  const aria = (n: keyof PartnerInquiry) => ({
    "aria-invalid": !!errors[n],
    "aria-describedby": errors[n] ? errId(n) : undefined,
  });

  if (state === "done") {
    return (
      <div role="status" className="rounded-card bg-brand-50 p-8 text-center">
        <p className="text-h3 text-ink-900">{L.success}</p>
      </div>
    );
  }

  const text = (
    name: "company" | "name" | "phone" | "email" | "productUrl",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    required = true,
  ) => (
    <div>
      <FieldLabel htmlFor={`${uid}-${name}`} required={required}>
        {label}
      </FieldLabel>
      <input
        id={`${uid}-${name}`}
        type="text"
        aria-required={required || undefined}
        className={inputClass(!!errors[name])}
        {...props}
        {...aria(name)}
        {...register(name)}
      />
      <FieldError id={errId(name)} message={errors[name]?.message} />
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5">
      <input type="hidden" {...register("kind")} />
      <Honeypot register={register("website")} />
      <div className="grid gap-5 sm:grid-cols-2">
        {text("company", L.company, { autoComplete: "organization" })}
        {text("name", L.name, { autoComplete: "name" })}
        {text("phone", L.phone, {
          type: "tel",
          inputMode: "tel",
          autoComplete: "tel",
          placeholder: formLabels.placeholders.phone,
        })}
        {text("email", L.email, {
          type: "email",
          inputMode: "email",
          autoComplete: "email",
          placeholder: formLabels.placeholders.email,
        })}
        <div>
          <FieldLabel htmlFor={`${uid}-category`} required>
            {L.category}
          </FieldLabel>
          <select
            id={`${uid}-category`}
            defaultValue=""
            className={inputClass(!!errors.category)}
            {...aria("category")}
            {...register("category")}
          >
            <option value="" disabled>
              {formLabels.selectPlaceholder}
            </option>
            {partnerOptions.category.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError id={errId("category")} message={errors.category?.message} />
        </div>
        {text(
          "productUrl",
          L.productUrl,
          { type: "url", inputMode: "url", placeholder: L.placeholders.productUrl },
          false,
        )}
      </div>
      <div>
        <FieldLabel htmlFor={`${uid}-message`}>{L.message}</FieldLabel>
        <textarea
          id={`${uid}-message`}
          rows={5}
          placeholder={L.placeholders.message}
          className={cn(inputClass(!!errors.message), "resize-y")}
          {...aria("message")}
          {...register("message")}
        />
        <FieldError id={errId("message")} message={errors.message?.message} />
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
      {(state === "error" || state === "rate_limit") && (
        <p
          role="alert"
          className="rounded-button bg-surface-muted px-4 py-3 font-semibold text-danger"
        >
          {state === "rate_limit" ? formLabels.errorRateLimit : formLabels.errorGeneric}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? L.submitting : L.submit}
      </Button>
    </form>
  );
}
