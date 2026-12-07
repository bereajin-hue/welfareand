"use client";

import { useEffect, useRef } from "react";

/**
 * 스크롤 진입 시 fade-up 16px / 0.5s, stagger 0.08s (index 기반). 섹션당 1회.
 * - SSR/JS 미동작/크롤러: 항상 보이는 상태로 렌더링 (콘텐츠 숨김 없음)
 * - 마운트 시 뷰포트 아래에 있는 요소만 숨겼다가 진입 시 표시
 * - prefers-reduced-motion: reduce 이면 아무 것도 하지 않음
 */
export function Reveal({
  children,
  index = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return; // 이미 보이는 요소는 그대로
    el.style.transitionDelay = `${Math.min(index, 8) * 80}ms`;
    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = "shown";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}
