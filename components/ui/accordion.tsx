"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export function Accordion({
  items,
  className,
  defaultOpen,
  headingLevel = 3,
}: {
  items: AccordionItem[];
  className?: string;
  defaultOpen?: string;
  headingLevel?: 2 | 3 | 4;
}) {
  const uid = useId();
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <div
      className={cn("divide-y divide-ink-200 rounded-card bg-white ring-1 ring-ink-200", className)}
    >
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id}>
            <H className="text-body-lg font-semibold">
              <button
                type="button"
                id={`${uid}-h-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-p-${item.id}`}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-ink-900 lg:px-7"
              >
                <span className="min-w-0 flex-1">{item.title}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 text-brand-500 transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </H>
            <div
              id={`${uid}-p-${item.id}`}
              role="region"
              aria-labelledby={`${uid}-h-${item.id}`}
              hidden={!isOpen}
              className="px-5 pb-6 text-ink-700 lg:px-7"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
