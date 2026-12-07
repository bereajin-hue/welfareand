import { Container } from "@/components/ui/container";

/** 개인정보처리방침/이용약관 공용 레이아웃. "TODO(확인필요)"로 시작하는 항목은 확정 필요 표시 */
export function LegalDocument({
  doc,
  children,
}: {
  doc: { title: string; intro: string; sections: { heading: string; items: string[] }[] };
  children?: React.ReactNode;
}) {
  return (
    <article aria-labelledby="legal-title" className="py-14 lg:py-20">
      <Container className="max-w-3xl">
        <h1 id="legal-title" className="text-h1">
          {doc.title}
        </h1>
        <p className="mt-6 text-body-lg">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-h3">{s.heading}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {s.items.map((it) =>
                it.startsWith("TODO(확인필요)") ? (
                  <li
                    key={it}
                    className="-ml-5 list-none rounded-button bg-soon-50 px-3 py-2 text-[0.9375rem] font-semibold text-soon-800"
                  >
                    {it.replace("TODO(확인필요): ", "확정 필요 · ")}
                  </li>
                ) : (
                  <li key={it}>{it}</li>
                ),
              )}
            </ul>
          </section>
        ))}
        {children}
      </Container>
    </article>
  );
}
