"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const fmt = new Intl.NumberFormat("ko-KR");

/**
 * 카운트업 숫자. 뷰포트 진입 시 1.2s, prefers-reduced-motion이면 즉시 최종값.
 * SSR/JS 미동작 시에도 최종값이 보이도록 초기 렌더는 최종값.
 */
export function StatNumber({
  value,
  prefix,
  unit,
  className,
  unitClassName,
  duration = 1200,
}: {
  value: number;
  prefix?: string;
  unit?: string;
  className?: string;
  unitClassName?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    const run = () => {
      started = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      <span className="sr-only">
        {prefix ? `${prefix} ` : ""}
        {fmt.format(value)}
        {unit}
      </span>
      <span aria-hidden="true">
        {prefix && (
          <span className={cn("mr-1 text-[0.4em] font-bold", unitClassName)}>{prefix}</span>
        )}
        {fmt.format(display)}
        {unit && (
          <span className={cn("ml-0.5 text-[0.45em] font-bold", unitClassName)}>{unit}</span>
        )}
      </span>
    </span>
  );
}
