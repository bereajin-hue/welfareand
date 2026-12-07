import Link from "next/link";
import { cn } from "@/lib/utils";
import { ctaTrack } from "@/lib/analytics";

const base =
  "inline-flex items-center justify-center gap-2 rounded-button font-semibold whitespace-nowrap transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 focus-visible:outline-brand-600",
  secondary:
    "bg-white text-brand-600 ring-1 ring-inset ring-brand-500 hover:bg-brand-50 focus-visible:outline-brand-600",
  ghost: "text-ink-900 hover:bg-surface-muted focus-visible:outline-brand-600",
  white: "bg-white text-brand-600 hover:bg-brand-50 focus-visible:outline-white",
  outlineWhite:
    "text-white ring-1 ring-inset ring-white/70 hover:bg-white/10 focus-visible:outline-white",
} as const;

const sizes = {
  sm: "h-10 px-4 text-[0.9375rem]",
  md: "h-12 px-5 text-body",
  lg: "h-14 px-7 text-body-lg",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type Track = { location: string; label: string };

export function Button({
  variant = "primary",
  size = "md",
  className,
  track,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  track?: Track;
}) {
  return (
    <button
      type="button"
      className={buttonClass(variant, size, className)}
      {...(track ? ctaTrack(track.location, track.label) : {})}
      {...props}
    />
  );
}

/**
 * 링크형 버튼. 내부 경로는 next/link, tel:/mailto:/외부는 <a>.
 * track 지정 시 cta_click 이벤트 (AnalyticsListener 위임). tel: 링크는 phone_click 자동 기록.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  track,
  external,
  children,
  ...rest
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  track?: Track;
  external?: boolean;
}) {
  const cls = buttonClass(variant, size, className);
  const data = track ? ctaTrack(track.location, track.label) : {};
  const isInternal = href.startsWith("/") && !external;
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...data} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...data}
      {...rest}
    >
      {children}
    </a>
  );
}
