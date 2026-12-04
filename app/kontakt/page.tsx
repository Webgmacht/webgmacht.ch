import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { EnvelopeSimple, Clock, Lightning } from "@phosphor-icons/react/dist/ssr";
import { OfferteModalTrigger } from "@/components/offerte-modal-trigger";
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
    <section className="relative mx-auto max-w-7xl px-5 pt-16 pb-24 md:px-8 md:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
      />
      <JsonLd data={breadcrumbSchema([{ name: "Offerte anfragen", path: "/kontakt" }])} />
      
      {/* Top Section with Info */}
      <div className="mb-16 flex flex-col items-center text-center">
        <Reveal>
          <Badge className="justify-center">Kontakt</Badge>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tighter text-ink md:text-6xl">
            Offerte anfragen
          </h1>
          <p className="mt-6 mx-auto max-w-[55ch] text-lg leading-relaxed text-muted">
            In 3 einfachen Schritten zu Ihrer Offerte. Wählen Sie Ihr Paket, teilen Sie Ihre Informationen, und wir melden uns schnell bei Ihnen.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-3xl">
          <li className="flex flex-col items-center text-center">
            <Lightning size={32} weight="duotone" className="text-brand-strong mb-3" aria-hidden />
            <p className="font-semibold text-ink">Schnell online</p>
            <p className="text-sm text-muted mt-1">Starter und Professional in 48 Stunden, Premium in 1 Woche.</p>
          </li>
          <li className="flex flex-col items-center text-center">
            <Clock size={32} weight="duotone" className="text-brand-strong mb-3" aria-hidden />
            <p className="font-semibold text-ink">Rasche Antwort</p>
            <p className="text-sm text-muted mt-1">In der Regel innert 1 bis 2 Werktagen.</p>
          </li>
          <li className="flex flex-col items-center text-center">
            <EnvelopeSimple size={32} weight="duotone" className="text-brand-strong mb-3" aria-hidden />
            <p className="font-semibold text-ink">Lieber per E-Mail?</p>
            <a href={`mailto:${site.email}`} className="text-sm text-brand-strong hover:underline mt-1">
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      {/* Form/Packages Section */}
      <Reveal delay={0.1} className="relative">
        <OfferteModalTrigger defaultPackage={preselected} />
      </Reveal>
    </section>
  );
}
