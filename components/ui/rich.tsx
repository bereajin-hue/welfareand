import { Fragment } from "react";
import type { RichText } from "@/content/schema";
import { Mark } from "./mark";

function withBreaks(text: string, keyPrefix: string, breakClassName?: string) {
  const parts = text.split("\n");
  return parts.map((part, i) => (
    <Fragment key={`${keyPrefix}-${i}`}>
      {i > 0 && <br className={breakClassName} />}
      {part}
    </Fragment>
  ));
}

/**
 * RichText 렌더러: { highlight } → <Mark>, { strong } → <strong>, "\n" → <br>
 * breakClassName 예) "hidden md:block" → 모바일에선 줄바꿈 무시
 */
export function Rich({ value, breakClassName }: { value: RichText; breakClassName?: string }) {
  if (typeof value === "string") return <>{withBreaks(value, "s", breakClassName)}</>;
  return (
    <>
      {value.map((seg, i) => {
        if (typeof seg === "string")
          return <Fragment key={i}>{withBreaks(seg, `t${i}`, breakClassName)}</Fragment>;
        const inner = withBreaks(seg.text, `r${i}`, breakClassName);
        if (seg.highlight) return <Mark key={i}>{inner}</Mark>;
        if (seg.strong)
          return (
            <strong key={i} className="font-bold text-inherit">
              {inner}
            </strong>
          );
        return <Fragment key={i}>{inner}</Fragment>;
      })}
    </>
  );
}

/** RichText → 평문 (aria-label, metadata용) */
export function richToText(value: RichText): string {
  if (typeof value === "string") return value.replace(/\n/g, " ");
  return value
    .map((s) => (typeof s === "string" ? s : s.text))
    .join("")
    .replace(/\n/g, " ");
}
