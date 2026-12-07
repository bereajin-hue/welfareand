import { Check, Quote } from "lucide-react";
import { hero } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Rich } from "@/components/ui/rich";
import { ButtonLink } from "@/components/ui/button";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { BrochureButton } from "@/components/forms/brochure-button";

/** H-01 Hero — "무엇을 / 얼마에(0원) / 누구에게(1명부터)"가 3초 안에 읽히도록 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[42%] rounded-tl-signature bg-brand-50 lg:left-[38%] lg:h-[78%]"
      />
      <Container className="relative grid items-center gap-12 pt-10 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-20 lg:pb-28">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[0.9375rem] font-semibold text-brand-700 ring-1 ring-brand-100">
            <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="text-display">
            <Rich value={hero.title} />
          </h1>
          <p className="mt-6 text-[1.1875rem] leading-relaxed text-ink-700 lg:text-[1.375rem]">
            <Rich value={hero.lead} />
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={hero.chipsLabel}>
            {hero.chips.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-bold text-ink-900 shadow-card ring-1 ring-ink-200"
              >
                <Check aria-hidden="true" size={16} strokeWidth={3} className="text-brand-500" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={hero.primaryCta.href}
              size="lg"
              className="w-full sm:w-auto"
              track={{ location: "home_hero", label: hero.primaryCta.track }}
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <BrochureButton location="home_hero" size="lg" className="w-full sm:w-auto" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <DeviceMockup
            variant="phone"
            phoneLabel={hero.mockupLabel}
            className="relative z-0 mx-auto w-[58%] min-w-48"
          />
          <ul
            className="absolute inset-0 z-10 flex flex-col justify-center gap-24 sm:gap-32"
            aria-label={hero.bubbleNote}
          >
            {hero.bubbles.map((b, i) => (
              <li
                key={b.quote}
                className={
                  i === 0
                    ? "ml-auto w-[62%] max-w-72 rounded-card rounded-br-none bg-white p-4 shadow-float ring-1 ring-ink-200"
                    : "w-[62%] max-w-72 rounded-card rounded-bl-none bg-brand-500 p-4 text-white shadow-float sm:ml-[6%]"
                }
              >
                <Quote
                  aria-hidden="true"
                  size={16}
                  className={i === 0 ? "text-brand-500" : "text-white/80"}
                />
                <p className="mt-1 text-[0.9375rem] leading-snug font-semibold">{b.quote}</p>
                <p
                  className={
                    i === 0 ? "mt-2 text-caption text-ink-600" : "mt-2 text-caption text-white"
                  }
                >
                  {b.by}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-caption text-ink-600 lg:text-right">
            * {hero.bubbleNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
