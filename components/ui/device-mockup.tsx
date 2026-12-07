import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "./image-placeholder";

/** 시그니처: 노트북 + 폰 겹침 구도 (스크린샷 수령 전 placeholder) */
export function DeviceMockup({
  laptopLabel,
  phoneLabel,
  className,
  variant = "both",
}: {
  laptopLabel?: string;
  phoneLabel?: string;
  className?: string;
  variant?: "both" | "phone" | "laptop";
}) {
  const phone = (
    <div
      className={cn(
        "rounded-[2rem] bg-ink-900 p-2 shadow-float",
        variant === "both"
          ? "absolute right-0 bottom-0 w-[30%] min-w-24"
          : "mx-auto w-56 max-w-full",
      )}
    >
      <div className="mx-auto mb-1.5 h-1.5 w-10 rounded-full bg-ink-700" aria-hidden="true" />
      <ImagePlaceholder
        label={phoneLabel ?? ""}
        aspect="aspect-[9/19]"
        tone="white"
        className="rounded-[1.4rem] p-2"
      />
    </div>
  );
  const laptop = (
    <div className={cn("px-[3%]", variant === "both" ? "w-[88%]" : "w-full")}>
      <div className="rounded-t-2xl bg-ink-900 p-2 pb-2.5">
        <ImagePlaceholder
          label={laptopLabel ?? ""}
          aspect="aspect-[16/10]"
          tone="white"
          className="rounded-lg"
        />
      </div>
      <div className="-mx-[3%] h-3 rounded-b-xl bg-ink-300" aria-hidden="true" />
    </div>
  );
  if (variant === "phone") return <div className={className}>{phone}</div>;
  if (variant === "laptop") return <div className={className}>{laptop}</div>;
  return (
    <div className={cn("relative pb-6", className)}>
      {laptop}
      {phone}
    </div>
  );
}
