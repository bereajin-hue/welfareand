"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, X } from "lucide-react";
import { brochure, formLabels } from "@/content/forms";
import { site } from "@/content/site";
import { brochureSchema, type BrochureRequest } from "@/lib/validators/inquiry";
import { trackEvent } from "@/lib/analytics";
import { Button, ButtonLink } from "@/components/ui/button";
import { FieldError, FieldLabel, Honeypot, inputClass } from "./fields";
import { submitInquiry } from "./submit";

/** 서비스 소개서 요청 모달 본체 — BrochureButton 클릭 시 동적 로드 (zod·RHF를 첫 로드 번들에서 제외) */
export default function BrochureDialog({
  location,
  onClose,
}: {
  location: string;
  onClose: () => void;
}) {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BrochureRequest>({
    resolver: zodResolver(brochureSchema),
    defaultValues: { kind: "brochure", email: "", company: "", privacy: false, website: "" },
  });

  useEffect(() => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }, []);

  const close = () => {
    dialogRef.current?.close();
  };

  const onSubmit = async (data: BrochureRequest) => {
    const res = await submitInquiry(data);
    if (res.ok) {
      setStatus("done");
      trackEvent("brochure_request", { location });
    } else setStatus("error");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${uid}-title`}
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-block bg-white p-0 text-ink-700 shadow-float backdrop:bg-ink-900/50"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label={brochure.close}
          className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full text-ink-700 hover:bg-surface-muted"
        >
          <X aria-hidden="true" size={20} />
        </button>
        <h2 id={`${uid}-title`} className="pr-10 text-h3">
          {status === "done" ? brochure.successTitle : brochure.title}
        </h2>
        {status === "done" ? (
          <div className="mt-4" role="status">
            <p>{site.brochureUrl ? brochure.successWithLink : brochure.successByEmail}</p>
            {site.brochureUrl ? (
              <ButtonLink href={site.brochureUrl} external className="mt-6 w-full" size="lg">
                <Download aria-hidden="true" size={18} />
                {brochure.download}
              </ButtonLink>
            ) : (
              <Button className="mt-6 w-full" size="lg" onClick={close}>
                {brochure.close}
              </Button>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-2">
            <p className="mb-6 text-ink-700">{brochure.lead}</p>
            <input type="hidden" {...register("kind")} />
            <Honeypot register={register("website")} />
            <div className="space-y-4">
              <div>
                <FieldLabel htmlFor={`${uid}-email`} required>
                  {brochure.email}
                </FieldLabel>
                <input
                  id={`${uid}-email`}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={formLabels.placeholders.email}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                  className={inputClass(!!errors.email)}
                  {...register("email")}
                />
                <FieldError id={`${uid}-email-err`} message={errors.email?.message} />
              </div>
              <div>
                <FieldLabel htmlFor={`${uid}-company`}>{brochure.company}</FieldLabel>
                <input
                  id={`${uid}-company`}
                  type="text"
                  autoComplete="organization"
                  className={inputClass(false)}
                  {...register("company")}
                />
              </div>
              <div>
                <label className="flex items-start gap-2.5 text-[0.9375rem]">
                  <input
                    type="checkbox"
                    className="mt-1 size-4.5 shrink-0 accent-brand-500"
                    aria-invalid={!!errors.privacy}
                    aria-describedby={errors.privacy ? `${uid}-privacy-err` : undefined}
                    {...register("privacy")}
                  />
                  <span>
                    <span className="font-semibold text-danger">[{formLabels.required}]</span>{" "}
                    {brochure.privacy}
                  </span>
                </label>
                <FieldError id={`${uid}-privacy-err`} message={errors.privacy?.message} />
              </div>
            </div>
            {status === "error" && (
              <p role="alert" className="mt-4 text-caption font-semibold text-danger">
                {brochure.error}
              </p>
            )}
            <Button type="submit" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
              {isSubmitting ? brochure.submitting : brochure.submit}
            </Button>
          </form>
        )}
      </div>
    </dialog>
  );
}
