import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { uiLabels } from "@/content/ui";

/**
 * 실제 이미지가 public/images/ 에 들어오기 전까지 사용하는 명확한 placeholder (회색 박스 + 라벨)
 * TODO(확인필요): 고해상도 스크린샷 수령 후 next/image로 교체
 */
export function ImagePlaceholder({
  label,
  className,
  aspect = "aspect-video",
  tone = "muted",
}: {
  label: string;
  className?: string;
  aspect?: string;
  tone?: "muted" | "white" | "tint";
}) {
  return (
    <div
      role="img"
      aria-label={`${label} (${uiLabels.imagePending})`}
      className={cn(
        "flex flex-col items-center justify-center gap-2 overflow-hidden rounded-card border border-dashed p-4 text-center",
        tone === "muted" && "border-ink-300 bg-surface-muted text-ink-600",
        tone === "white" && "border-ink-300 bg-white text-ink-600",
        tone === "tint" && "border-brand-100 bg-brand-50 text-brand-700",
        aspect,
        className,
      )}
    >
      <ImageIcon aria-hidden="true" size={28} strokeWidth={1.5} />
      <span className="text-caption font-semibold">{label}</span>
      <span className="text-caption">{uiLabels.imagePending}</span>
    </div>
  );
}
