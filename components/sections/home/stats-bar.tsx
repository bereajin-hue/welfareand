import { trustStats } from "@/content/stats";
import { statsBarLabel } from "@/content/home";
import { Container } from "@/components/ui/container";
import { StatNumber } from "@/components/ui/stat-number";

/** H-02 신뢰 지표 바 */
export function StatsBar() {
  return (
    <section aria-label={statsBarLabel} className="border-y border-ink-200 bg-white">
      <Container>
        <dl className="grid grid-cols-2 gap-px bg-ink-200 lg:grid-cols-4">
          {trustStats.map((s) => (
            <div
              key={s.id}
              className="flex flex-col-reverse items-center gap-1 bg-white py-8 text-center lg:py-10"
            >
              <dt className="font-semibold text-ink-700">{s.label}</dt>
              <dd className="text-[2.5rem] leading-none font-extrabold text-brand-600 lg:text-[3.25rem]">
                <StatNumber value={s.value} unit={s.unit} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
