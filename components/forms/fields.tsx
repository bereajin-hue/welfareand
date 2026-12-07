import { cn } from "@/lib/utils";
import { formLabels } from "@/content/forms";

export const inputClass = (invalid?: boolean) =>
  cn(
    "block w-full rounded-button border bg-white px-4 py-3 text-body text-ink-900 placeholder:text-ink-500",
    "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-500",
    invalid ? "border-danger" : "border-ink-300 hover:border-ink-500",
  );

export function FieldLabel({
  htmlFor,
  children,
  required,
  hint,
  as: Tag = "label",
  id,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
  as?: "label" | "legend";
  id?: string;
}) {
  return (
    <Tag
      id={id}
      {...(Tag === "label" ? { htmlFor } : {})}
      className="mb-2 flex items-center gap-1.5 font-semibold text-ink-900"
    >
      {hint && (
        <span className="rounded bg-brand-50 px-1.5 py-0.5 text-caption font-bold text-brand-700">
          {hint}
        </span>
      )}
      {children}
      {required ? (
        <span className="text-danger" aria-hidden="true">
          *
        </span>
      ) : null}
      {required && <span className="sr-only">({formLabels.required})</span>}
    </Tag>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-caption font-semibold text-danger">
      {message}
    </p>
  );
}

/** honeypot — 화면/보조기기에서 숨김 */
export function Honeypot({ register }: { register: object }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        {formLabels.honeypot}
        <input type="text" tabIndex={-1} autoComplete="off" {...register} />
      </label>
    </div>
  );
}
