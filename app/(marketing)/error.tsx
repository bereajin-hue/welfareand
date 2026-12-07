"use client";

import { errorPage } from "@/content/legal";
import { site, telHref } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="py-28 lg:py-40">
      <Container className="max-w-xl text-center">
        <h1 className="text-h2">{errorPage.title}</h1>
        <p className="mt-3 text-body-lg">{errorPage.lead}</p>
        <p className="mt-2">
          <a href={telHref(site.contact.build.phone)} className="font-bold text-brand-600 tabular">
            {site.contact.build.phone}
          </a>
        </p>
        <Button size="lg" className="mt-8" onClick={reset}>
          {errorPage.retry}
        </Button>
      </Container>
    </section>
  );
}
