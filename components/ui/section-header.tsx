import type { SectionIntro } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Rich } from "./rich";

/**
 * eyebrow + 섹션 번호 + 타이틀(h2) + 리드
 * number 가 있으면 시그니처 "01 | 타이틀" 스타일 (큰 숫자 + 세로 블루 라인)
 */
export function SectionHeader({
  intro,
  id,
  align = "center",
  tone = "default",
  as: Heading = "h2",
  className,
}: {
  intro: SectionIntro;
  id?: string;
  align?: "center" | "left";
  tone?: "default" | "onBrand";
  as?: "h1" | "h2";
  className?: string;
}) {
  const onBrand = tone === "onBrand";
  return (
    <header
      className={cn(
        "mb-10 lg:mb-14",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      {(intro.number || intro.eyebrow) && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 font-semibold",
            align === "center" && "justify-center",
            onBrand ? "text-white/90" : "text-brand-600",
          )}
        >
          {intro.number && (
            <>
              <span className="text-h2 leading-none font-extrabold tabular" aria-hidden="true">
                {intro.number}
              </span>
              <span
                className={cn("h-7 w-0.5", onBrand ? "bg-white/60" : "bg-brand-500")}
                aria-hidden="true"
              />
            </>
          )}
          {intro.eyebrow && <span className="text-body">{intro.eyebrow}</span>}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          Heading === "h1" ? "text-h1" : "text-h2",
          onBrand ? "text-white" : "text-ink-900",
        )}
      >
        <Rich value={intro.title} breakClassName="hidden sm:block" />
      </Heading>
      {intro.lead && (
        <p className={cn("mt-4 text-body-lg", onBrand ? "text-white/90" : "text-ink-700")}>
          <Rich value={intro.lead} breakClassName="hidden sm:block" />
        </p>
      )}
    </header>
  );
}
