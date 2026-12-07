import { cn } from "@/lib/utils";
import { statusLabels } from "@/content/ui";
import type { ServiceStatus } from "@/content/schema";

const variants = {
  default: "bg-brand-50 text-brand-700",
  soon: "bg-soon-50 text-soon-800 ring-1 ring-inset ring-soon-500/40",
  dev: "bg-surface-muted text-ink-700 ring-1 ring-inset ring-ink-300",
  hashtag: "bg-white text-brand-700 ring-1 ring-inset ring-brand-100",
  solid: "bg-brand-500 text-white",
} as const;

export function Badge({
  variant = "default",
  className,
  children,
}: {
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-caption font-semibold whitespace-nowrap",
        variants[variant],
        className,
      )}
    >
      {variant === "hashtag" ? `#${children}` : children}
    </span>
  );
}

/** status가 soon/dev 일 때만 배지 렌더링 */
export function StatusBadge({ status, className }: { status?: ServiceStatus; className?: string }) {
  if (!status || status === "live") return null;
  return (
    <Badge variant={status} className={className}>
      {statusLabels[status]}
    </Badge>
  );
}
