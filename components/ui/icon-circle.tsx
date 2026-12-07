import type { IconName } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

/** 시그니처: 블루 원 + 흰 라인 아이콘 */
export function IconCircle({
  name,
  size = "md",
  tone = "brand",
  className,
}: {
  name: IconName;
  size?: "sm" | "md" | "lg";
  tone?: "brand" | "soft" | "white";
  className?: string;
}) {
  const dims = { sm: "size-10", md: "size-12", lg: "size-16" }[size];
  const icon = { sm: 20, md: 24, lg: 30 }[size];
  const toneCls = {
    brand: "bg-brand-500 text-white shadow-[0_6px_16px_rgb(63_111_229/0.28)]",
    soft: "bg-brand-50 text-brand-600",
    white: "bg-white text-brand-600",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        dims,
        toneCls,
        className,
      )}
    >
      <Icon name={name} size={icon} />
    </span>
  );
}
