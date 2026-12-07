import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * 텍스트 로고 placeholder: 블루 원 심볼 + "WELFARE"(검정) "AND"(브랜드 블루)
 * TODO(확인필요): 로고 원본 SVG 수령 시 public/brand/logo.svg 로 교체
 */
export function Logo({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "white";
}) {
  const white = tone === "white";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex size-8 items-center justify-center rounded-full",
          white ? "bg-white" : "bg-brand-500",
        )}
      >
        <span
          className={cn(
            "text-[0.95rem] leading-none font-extrabold",
            white ? "text-brand-600" : "text-white",
          )}
        >
          +
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.25rem] font-extrabold tracking-tight",
            white ? "text-white" : "text-ink-900",
          )}
        >
          {site.name}
        </span>
        <span className="mt-0.5 text-[0.625rem] font-bold tracking-[0.14em]" aria-hidden="true">
          <span className={white ? "text-white/80" : "text-ink-900"}>WELFARE</span>
          <span className={white ? "text-white" : "text-brand-500"}>AND</span>
        </span>
      </span>
    </span>
  );
}
