import { performanceStats } from "@/content/stats";
import { StatNumber } from "@/components/ui/stat-number";
import { Footnote } from "@/components/ui/footnote";

/** W-06 큰 숫자: 동시접속 10만, 응답 2초 */
export function PerformanceStats() {
  return (
    <div className="mb-10">
      <dl className="grid gap-4 sm:grid-cols-3">
        {performanceStats.map((s) => (
          <div
            key={s.id}
            className="flex flex-col-reverse items-center rounded-card bg-brand-600 px-4 py-8 text-center text-white"
          >
            <dt className="mt-3 font-semibold text-white/90">{s.label}</dt>
            <dd className="text-[clamp(2.75rem,2rem+3vw,4.25rem)] leading-none font-extrabold">
              <StatNumber value={s.value} prefix={s.prefix} unit={s.unit} />
            </dd>
          </div>
        ))}
      </dl>
      <Footnote ids={["brochure"]} className="mt-3 text-right" />
    </div>
  );
}
