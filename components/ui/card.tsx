import { cn } from "@/lib/utils";

const tones = {
  white: "bg-white shadow-card ring-1 ring-ink-200/70",
  muted: "bg-surface-muted",
  tint: "bg-brand-50",
  outline: "bg-white ring-1 ring-ink-200",
} as const;

export function Card({
  tone = "white",
  className,
  children,
  as: Tag = "div",
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
}) {
  return <Tag className={cn("rounded-card p-6 lg:p-8", tones[tone], className)}>{children}</Tag>;
}
