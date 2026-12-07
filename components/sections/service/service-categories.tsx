import { categoryDiagramCenter, serviceCategories } from "@/content/service";
import { StatusBadge } from "@/components/ui/badge";
import { IconCircle } from "@/components/ui/icon-circle";
import { CheckList } from "@/components/ui/check-list";
import { Accordion } from "@/components/ui/accordion";

/** S-03 8대 카테고리 — 원형 다이어그램(데스크톱) / 아코디언(모바일) */
export function ServiceCategories() {
  const n = serviceCategories.length;
  return (
    <>
      {/* 데스크톱 원형 다이어그램 */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[52rem] lg:block">
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full border-2 border-dashed border-brand-100"
        />
        <div className="absolute inset-[37%] flex flex-col items-center justify-center rounded-full bg-brand-600 text-center text-white shadow-float">
          <span className="text-h3 font-bold text-white">{categoryDiagramCenter.title}</span>
          <span className="mt-1 text-white">{categoryDiagramCenter.subtitle}</span>
        </div>
        <ul>
          {serviceCategories.map((c, i) => {
            const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
            const x = 50 + 37 * Math.cos(angle);
            const y = 50 + 37 * Math.sin(angle);
            return (
              <li
                key={c.id}
                className="absolute w-56 -translate-x-1/2 -translate-y-1/2 rounded-card bg-white p-4 text-center shadow-card ring-1 ring-ink-200"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div className="flex items-center justify-center gap-2">
                  <IconCircle name={c.icon} size="sm" />
                  <h3 className="text-body-lg font-bold">{c.title}</h3>
                </div>
                <ul className="mt-2 space-y-1 text-[0.875rem] leading-snug text-ink-700">
                  {c.items.map((it) => (
                    <li key={it.label}>
                      {it.label} <StatusBadge status={it.status} className="align-middle" />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
      {/* 모바일/태블릿 아코디언 */}
      <Accordion
        className="lg:hidden"
        defaultOpen={serviceCategories[0].id}
        items={serviceCategories.map((c) => ({
          id: c.id,
          title: (
            <span className="flex items-center gap-3">
              <IconCircle name={c.icon} size="sm" />
              <span>{c.title}</span>
              <StatusBadge status={c.status} />
            </span>
          ),
          content: <CheckList items={c.items} dense />,
        }))}
      />
    </>
  );
}
