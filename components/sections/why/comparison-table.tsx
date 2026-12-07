import { Check } from "lucide-react";
import { comparison } from "@/content/why";

/** W-03 타사 비교표 — 데스크톱 표(복지앤 열 강조) / 모바일 카드형 */
export function ComparisonTable() {
  const { columns, rows } = comparison;
  return (
    <div>
      {/* 데스크톱/태블릿 */}
      <div className="hidden overflow-hidden rounded-card ring-1 ring-ink-200 md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{comparison.caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-1/5 bg-surface-muted px-6 py-5 font-semibold text-ink-700"
              >
                {columns.item}
              </th>
              <th
                scope="col"
                className="w-2/5 bg-brand-500 px-6 py-5 text-body-lg font-bold text-white"
              >
                {columns.us}
              </th>
              <th
                scope="col"
                className="w-2/5 bg-surface-muted px-6 py-5 font-semibold text-ink-700"
              >
                {columns.others}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.item} className="border-t border-ink-200">
                <th scope="row" className="bg-white px-6 py-5 font-semibold text-ink-900">
                  {r.item}
                </th>
                <td className="bg-brand-50 px-6 py-5 font-bold text-brand-700">
                  <span className="inline-flex items-start gap-2">
                    <Check aria-hidden="true" size={18} strokeWidth={3} className="mt-1 shrink-0" />
                    {r.us}
                  </span>
                </td>
                <td className="bg-white px-6 py-5 text-ink-600">{r.others}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* 모바일 카드 */}
      <ul className="space-y-3 md:hidden" aria-label={comparison.caption}>
        {rows.map((r) => (
          <li key={r.item} className="overflow-hidden rounded-card ring-1 ring-ink-200">
            <h3 className="bg-surface-muted px-5 py-3 text-body font-bold text-ink-900">
              {r.item}
            </h3>
            <dl className="divide-y divide-ink-200">
              <div className="flex gap-3 bg-brand-50 px-5 py-3">
                <dt className="w-20 shrink-0 font-bold text-brand-700">{columns.us}</dt>
                <dd className="font-bold text-brand-700">{r.us}</dd>
              </div>
              <div className="flex gap-3 bg-white px-5 py-3">
                <dt className="w-20 shrink-0 text-ink-600">{columns.others}</dt>
                <dd className="text-ink-600">{r.others}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-caption text-ink-600">{comparison.note}</p>
    </div>
  );
}
