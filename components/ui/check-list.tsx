import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceStatus } from "@/content/schema";
import { StatusBadge } from "./badge";

type Item = string | { label: string; status?: ServiceStatus; note?: string };

/** 시그니처: 블루 원형 체크 + 점선 구분선 */
export function CheckList({
  items,
  className,
  dense,
  tone = "default",
}: {
  items: readonly Item[];
  className?: string;
  dense?: boolean;
  tone?: "default" | "onBrand";
}) {
  return (
    <ul
      className={cn(
        "divide-y divide-dashed",
        tone === "onBrand" ? "divide-white/30" : "divide-ink-300",
        className,
      )}
    >
      {items.map((item) => {
        const { label, status, note } =
          typeof item === "string" ? { label: item, status: undefined, note: undefined } : item;
        return (
          <li key={label} className={cn("flex items-start gap-3", dense ? "py-2" : "py-3")}>
            <span
              className={cn(
                "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                tone === "onBrand" ? "bg-white text-brand-600" : "bg-brand-500 text-white",
              )}
              aria-hidden="true"
            >
              <Check size={13} strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{label}</span>
                <StatusBadge status={status} />
              </span>
              {note && (
                <span
                  className={cn(
                    "block text-caption",
                    tone === "onBrand" ? "text-white" : "text-ink-600",
                  )}
                >
                  {note}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
