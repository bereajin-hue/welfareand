import { shoppingAreas } from "@/content/service";
import { uiLabels } from "@/content/ui";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { IconCircle } from "@/components/ui/icon-circle";
import { CheckList } from "@/components/ui/check-list";
import { Reveal } from "@/components/ui/reveal";

/** S-02 복지 쇼핑 6종 — 해시태그 칩 + 예정 배지 */
export function ShoppingAreas() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {shoppingAreas.map((a, i) => (
        <Reveal as="li" key={a.id} index={i} className="flex">
          <article className="flex w-full flex-col rounded-card bg-white p-7 shadow-card ring-1 ring-ink-200">
            <div className="flex items-start justify-between gap-3">
              <IconCircle name={a.icon} />
              <StatusBadge status={a.status} />
            </div>
            <h3 className="mt-5 text-h3">{a.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={uiLabels.hashtags}>
              {a.hashtags.map((h) => (
                <li key={h}>
                  <Badge variant="hashtag">{h}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-700">{a.description}</p>
            {a.items && <CheckList items={a.items} dense className="mt-4" />}
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
