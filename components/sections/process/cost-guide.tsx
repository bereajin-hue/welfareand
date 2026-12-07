import { costGuide } from "@/content/process";

/** P-04 비용처리 3열 비교표 — 모바일은 유형별 카드 + 세무 고지 필수 */
export function CostGuide() {
  const { columns, rows } = costGuide;
  return (
    <div>
      <div className="hidden overflow-x-auto rounded-card ring-1 ring-ink-200 lg:block">
        <table className="w-full border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">{costGuide.caption}</caption>
          <thead>
            <tr className="bg-brand-600 text-white">
              <th scope="col" className="w-[16%] px-5 py-4 font-semibold">
                {costGuide.rowHeader}
              </th>
              {columns.map((c) => (
                <th key={c} scope="col" className="px-5 py-4 text-body font-bold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-ink-200 bg-white even:bg-surface-muted">
                <th scope="row" className="px-5 py-4 font-semibold text-ink-900">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className="px-5 py-4 align-top">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid gap-4 md:grid-cols-3 lg:hidden">
        {columns.map((c, ci) => (
          <li key={c} className="overflow-hidden rounded-card ring-1 ring-ink-200">
            <h3 className="bg-brand-600 px-5 py-4 text-body-lg font-bold text-white">{c}</h3>
            <dl className="divide-y divide-ink-200 bg-white">
              {rows.map((r) => (
                <div key={r.label} className="px-5 py-3">
                  <dt className="text-caption font-bold text-brand-700">{r.label}</dt>
                  <dd className="mt-0.5 text-[0.9375rem]">{r.values[ci]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <p
        role="note"
        className="mt-5 rounded-button bg-soon-50 px-4 py-3 text-[0.9375rem] font-semibold text-soon-800"
      >
        {costGuide.disclaimer}
      </p>
    </div>
  );
}
