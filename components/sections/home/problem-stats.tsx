import { surveyStats } from "@/content/stats";
import { problemIntro } from "@/content/home";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { StatNumber } from "@/components/ui/stat-number";
import { Footnote } from "@/components/ui/footnote";
import { Reveal } from "@/components/ui/reveal";

/** H-03 문제 공감 — 설문 데이터 3종 */
export function ProblemStats() {
  return (
    <Section tone="muted" labelledBy="problem-title">
      <SectionHeader intro={problemIntro} id="problem-title" />
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {surveyStats.map((s, i) => (
          <Reveal as="li" key={s.id} index={i}>
            <div className="h-full rounded-card bg-white p-8 text-center shadow-card">
              <p className={i === 0 ? "text-stat text-accent-red" : "text-stat text-brand-600"}>
                <StatNumber value={s.value} unit={s.unit} />
              </p>
              <p className="mt-4 text-body-lg font-semibold text-ink-900">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Footnote ids={["survey2021"]} className="mt-6 text-center" />
    </Section>
  );
}
