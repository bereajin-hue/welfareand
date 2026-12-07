"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

/**
 * 접근성 탭 (WAI-ARIA Tabs): 좌우 화살표/Home/End 키 이동
 * syncHash: URL 해시(#a)와 선택 탭 동기화
 */
export function Tabs({
  items,
  label,
  defaultId,
  syncHash,
  className,
  listClassName,
  variant = "pill",
  onChange,
}: {
  items: TabItem[];
  label: string;
  defaultId?: string;
  syncHash?: boolean;
  className?: string;
  listClassName?: string;
  variant?: "pill" | "segment";
  onChange?: (id: string) => void;
}) {
  const uid = useId();
  const [active, setActive] = useState(defaultId ?? items[0]?.id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const select = useCallback(
    (id: string, focus = false) => {
      setActive(id);
      onChange?.(id);
      if (focus) refs.current[id]?.focus();
      if (syncHash) history.replaceState(null, "", `#${id}`);
    },
    [onChange, syncHash],
  );

  useEffect(() => {
    if (!syncHash) return;
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (items.some((i) => i.id === h)) {
        setActive(h);
        onChange?.(h);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [syncHash, items, onChange]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = items.findIndex((i) => i.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % items.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(items[next].id, true);
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className={cn(
          "scrollbar-none flex gap-2 overflow-x-auto",
          variant === "segment" && "mx-auto w-fit rounded-full bg-surface-muted p-1.5",
          listClassName,
        )}
      >
        {items.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(item.id)}
              className={cn(
                "shrink-0 rounded-full px-5 py-2.5 font-semibold transition-colors",
                variant === "pill" &&
                  (selected
                    ? "bg-brand-500 text-white"
                    : "bg-surface-muted text-ink-700 hover:bg-brand-50"),
                variant === "segment" &&
                  (selected
                    ? "bg-white text-brand-600 shadow-card"
                    : "text-ink-700 hover:text-ink-900"),
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${uid}-panel-${item.id}`}
          aria-labelledby={`${uid}-tab-${item.id}`}
          hidden={item.id !== active}
          tabIndex={0}
          className="mt-8 focus-visible:outline-offset-4"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
