import Link from "next/link";
import { mailHref, site, telHref } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

export function Footer() {
  const { build, partner } = site.contact;
  return (
    <footer
      className="bg-ink-900 pt-14 pb-28 text-white/80 lg:pb-14"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        {site.footer.heading}
      </h2>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo tone="white" />
            <p className="mt-4 text-body-lg font-semibold text-white">{site.slogan}</p>
            <p className="mt-1 text-caption text-white/70">{site.subSlogan}</p>
          </div>
          <div>
            <h3 className="mb-3 text-body font-bold text-white">{build.label}</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={telHref(build.phone)}
                  data-location="footer"
                  className="tabular hover:text-white"
                >
                  T. {build.phone}
                </a>
              </li>
              <li>
                <a href={mailHref(build.email)} className="hover:text-white">
                  E. {build.email}
                </a>
              </li>
              <li className="text-caption text-white/70">{site.contact.hours}</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-body font-bold text-white">{partner.label}</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={telHref(partner.phone)}
                  data-location="footer_partner"
                  className="tabular hover:text-white"
                >
                  T. {partner.phone}
                </a>
              </li>
              <li>
                <a href={mailHref(partner.email)} className="hover:text-white">
                  E. {partner.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.footer.links.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={i === 0 ? "font-bold text-white" : "hover:text-white"}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <address className="mt-5 text-caption leading-relaxed text-white/70 not-italic">
            <span className="mr-4 inline-block">
              {site.footer.companyLabel} {site.company}
            </span>
            <span className="inline-block">
              {site.footer.addressLabel} {site.address}
            </span>
            {/* TODO(확인필요): 대표자명 · 사업자등록번호 · 통신판매업 신고번호 */}
          </address>
          <p className="mt-3 text-caption text-white/70">{site.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
