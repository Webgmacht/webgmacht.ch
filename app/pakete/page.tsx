import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata, webPageSchema, pricingSchema, faqSchema } from "@/lib/seo";
import { Check, Minus } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { PricingSelector } from "@/components/pricing-selector";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { comparison, packages } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Pakete und Preise",
  description:
    "Website-Pakete zum Fixpreis: Starter CHF 990, Professional CHF 1’490, Premium CHF 1’990. Starter und Professional online in 48 Stunden, Premium in 1 Woche.",
  path: "/pakete",
});

function Value({ v }: { v: boolean | string }) {
  if (v === true) return <Check size={18} weight="bold" className="mx-auto text-brand-strong" aria-label="Inklusive" />;
  if (v === false) return <Minus size={18} className="mx-auto text-muted/50" aria-label="Nicht enthalten" />;
  return <span className="text-sm text-ink">{v}</span>;
}

export default function PaketePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/pakete", name: "Pakete und Preise", description: "Website-Pakete zum Fixpreis: Starter CHF 990, Professional CHF 1’490, Premium CHF 1’990. Starter und Professional online in 48 Stunden, Premium in 1 Woche.", type: "CollectionPage" }),
          breadcrumbSchema([{ name: "Pakete und Preise", path: "/pakete" }]), pricingSchema, faqSchema,
        ]}
      />
      <PageIntro badge="Pakete" title="Pakete und" accent="Preise.">
        Drei klare Pakete zum Fixpreis. Starter und Professional sind in 48 Stunden online, Premium in 1 Woche.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <PricingSelector />
      </section>

      <section id="vergleich" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="mb-12 text-center">
            <h2 className="pb-1 text-4xl leading-[1.1] font-semibold tracking-tighter text-ink md:text-5xl">
              Pakete im Vergleich.
            </h2>
          </Reveal>
          <Reveal>
            <div className="glass overflow-x-auto rounded-3xl p-6 md:p-10">
              <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    <th scope="col" className="w-2/5 pb-6 text-sm font-medium text-muted">
                      <span className="sr-only">Leistung</span>
                    </th>
                    {packages.map((p) => (
                      <th key={p.id} scope="col" className="pb-6 text-center">
                        <span className={`block text-base font-semibold ${p.featured ? "text-brand-strong" : "text-ink"}`}>
                          {p.name}
                        </span>
                        <span className="text-sm tabular-nums text-muted">CHF {p.price}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {comparison.map((group) => (
                  <tbody key={group.group}>
                    <tr>
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="border-t border-line pt-8 pb-3 text-sm font-semibold text-ink"
                      >
                        {group.group}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row" className="py-3 pr-4 text-sm font-normal text-muted">
                          {row.label}
                        </th>
                        {row.values.map((v, i) => (
                          <td key={i} className={`py-3 text-center ${i === 1 ? "bg-brand-soft" : ""}`}>
                            <Value v={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection />

      <CtaBand title="Das passende Paket" accent="gefunden?" />
    </>
  );
}
