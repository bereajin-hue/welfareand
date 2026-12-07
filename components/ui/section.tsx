import { cn } from "@/lib/utils";
import { Container } from "./container";

const tones = {
  default: "bg-surface",
  muted: "bg-surface-muted",
  tint: "bg-brand-50",
  brand: "bg-brand-600 text-white",
} as const;

export function Section({
  id,
  tone = "default",
  className,
  containerClassName,
  children,
  labelledBy,
  spacing = "default",
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  labelledBy?: string;
  spacing?: "default" | "compact" | "none";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        tones[tone],
        spacing === "default" && "py-20 lg:py-30",
        spacing === "compact" && "py-12 lg:py-16",
        "relative",
        className,
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
