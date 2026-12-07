import { cn } from "@/lib/utils";

/** 시그니처 하이라이트 마커 (brand-100 하단 50% 띠) */
export function Mark({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <mark className={cn("bg-transparent mark-highlight text-inherit", className)}>{children}</mark>
  );
}
