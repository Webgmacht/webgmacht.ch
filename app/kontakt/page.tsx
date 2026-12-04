import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { EnvelopeSimple, Clock, Lightning } from "@phosphor-icons/react/dist/ssr";
import { PricingSelector } from "@/components/pricing-selector";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/badge";
import { packages, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Offerte anfragen",
  description:
    "Fragen Sie unverbindlich eine Offerte für Ihre neue Website an. Fixpreis ab CHF 990, online in 48 Stunden.",
  path: "/kontakt",
});

export default async function KontaktPage({ searchParams }: PageProps<"/kontakt">) {
  const { paket } = await searchParams;
  const preselected = packages.find((p) => p.id === paket)?.id;

  return (
    <section className="relative mx-auto max-w-6xl px-5 pt-16 pb-24 md:px-8 md:pt-24">
      <JsonLd
        data={[
          webPageSchema({ path: "/kontakt", name: "Offerte anfragen", description: "Fragen Sie unverbindlich eine Offerte für Ihre neue Website an. Fixpreis ab CHF 990, online in 48 Stunden.", type: "ContactPage" }),
          breadcrumbSchema([{ name: "Offerte anfragen", path: "/kontakt" }]),
        ]}
      />
      
      {/* Top Section with Info */}
      <div className="mb-16 flex flex-col items-center text-center">
        <Reveal>
          <Badge className="justify-center">Kontakt</Badge>
          <h1 className="mt-7 pb-1 text-4xl leading-[1.1] font-semibold tracking-tighter text-ink md:text-6xl">
            Offerte anfragen.
          </h1>
          <p className="mt-6 mx-auto max-w-[55ch] text-lg leading-relaxed text-muted">
            Wählen Sie Ihr Paket und beschreiben Sie kurz Ihr Vorhaben. Wir melden uns mit einer unverbindlichen Offerte.
          </p>
        </Reveal>

        <ul className="glass mt-12 grid w-full max-w-4xl grid-cols-1 gap-6 rounded-3xl p-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          <li className="flex flex-col items-center px-4 text-center">
            <Lightning size={28} weight="duotone" className="mb-3 text-brand-strong" aria-hidden />
            <p className="font-semibold text-ink">Schnell online</p>
            <p className="text-sm text-muted mt-1">Starter und Professional in 48 Stunden, Premium in 1 Woche.</p>
          </li>
          <li className="flex flex-col items-center px-4 text-center">
            <Clock size={28} weight="duotone" className="mb-3 text-brand-strong" aria-hidden />
            <p className="font-semibold text-ink">Rasche Antwort</p>
            <p className="text-sm text-muted mt-1">In der Regel innert 1 bis 2 Werktagen.</p>
          </li>
          <li className="flex flex-col items-center px-4 text-center">
            <EnvelopeSimple size={28} weight="duotone" className="mb-3 text-brand-strong" aria-hidden />
            <p className="font-semibold text-ink">Lieber per E-Mail?</p>
            <a href={`mailto:${site.email}`} className="text-sm text-brand-strong hover:underline mt-1">
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      {/* Form/Packages Section */}
      <Reveal delay={0.1} className="relative">
        <PricingSelector defaultPackage={preselected} autoOpen />
      </Reveal>
    </section>
  );
}
