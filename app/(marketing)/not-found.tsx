import { notFoundPage } from "@/content/legal";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-28 lg:py-40">
      <Container className="max-w-xl text-center">
        <p className="text-stat text-brand-500">404</p>
        <h1 className="mt-4 text-h2">{notFoundPage.title}</h1>
        <p className="mt-3 text-body-lg">{notFoundPage.lead}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="secondary" size="lg">
            {notFoundPage.home}
          </ButtonLink>
          <ButtonLink
            href="/contact"
            size="lg"
            track={{ location: "404", label: notFoundPage.contact }}
          >
            {notFoundPage.contact}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
