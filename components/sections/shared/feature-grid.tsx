import type { Feature } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { StatusBadge } from "@/components/ui/badge";
import { CheckList } from "@/components/ui/check-list";
import { Rich } from "@/components/ui/rich";
import { Reveal } from "@/components/ui/reveal";

/** 아이콘 원 + 타이틀 + 설명/체크리스트 카드 그리드 (여러 페이지 공용) */
export function FeatureGrid({
  items,
  columns = 3,
  tone = "white",
  className,
}: {
  items: Feature[];
  columns?: 2 | 3 | 4;
  tone?: "white" | "muted" | "tint" | "outline";
  className?: string;
}) {
  const cols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];
  return (
    <ul className={cn("grid gap-4 lg:gap-6", cols, className)}>
      {items.map((f, i) => (
        <Reveal as="li" key={f.title} index={i} className="flex">
          <Card tone={tone} className="flex w-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <IconCircle name={f.icon} />
              <StatusBadge status={f.status} />
            </div>
            <h3 className="mt-5 text-h3">{f.title}</h3>
            {f.description && (
              <p className="mt-2 text-ink-700">
                <Rich value={f.description} />
              </p>
            )}
            {f.points && <CheckList items={f.points} dense className="mt-4" />}
          </Card>
        </Reveal>
      ))}
    </ul>
  );
}
