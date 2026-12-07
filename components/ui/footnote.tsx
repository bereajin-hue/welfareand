import { footnotes } from "@/content/stats";
import { uiLabels } from "@/content/ui";
import type { SourceId } from "@/content/schema";
import { cn } from "@/lib/utils";

/** 통계 출처 각주 */
export function Footnote({ ids, className }: { ids: SourceId[]; className?: string }) {
  return (
    <p className={cn("text-caption text-ink-600", className)}>
      {footnotes(ids).map((s) => (
        <span key={s.id} className="block">
          * {uiLabels.sourcePrefix}: {s.label}
        </span>
      ))}
    </p>
  );
}
