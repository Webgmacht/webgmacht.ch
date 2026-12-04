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
    <section className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-16 pb-24 md:px-8 md:pt-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
      />
      <JsonLd data={breadcrumbSchema([{ name: "Offerte anfragen", path: "/kontakt" }])} />
      <Reveal className="relative">
        <Badge className="justify-start [&>span:first-child]:hidden">Kontakt</Badge>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tighter text-ink md:text-6xl">
          Offerte anfragen
        </h1>
        <p className="mt-6 max-w-[45ch] text-lg leading-relaxed text-muted">
          In 3 einfachen Schritten zu Ihrer Offerte. Wählen Sie Ihr Paket, teilen Sie Ihre Informationen, und wir melden uns schnell bei Ihnen.
        </p>
        <ul className="mt-10 space-y-6">
          <li className="flex gap-4">
            <Lightning size={24} weight="duotone" className="shrink-0 text-brand-strong" aria-hidden />
            <div>
              <p className="font-semibold text-ink">Schnell online</p>
              <p className="text-sm text-muted">Starter und Professional in 48 Stunden, Premium in 1 Woche.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <Clock size={24} weight="duotone" className="shrink-0 text-brand-strong" aria-hidden />
            <div>
              <p className="font-semibold text-ink">Rasche Antwort</p>
              <p className="text-sm text-muted">In der Regel innert 1 bis 2 Werktagen.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <EnvelopeSimple size={24} weight="duotone" className="shrink-0 text-brand-strong" aria-hidden />
            <div>
              <p className="font-semibold text-ink">Lieber per E-Mail?</p>
              <a href={`mailto:${site.email}`} className="text-sm text-brand-strong hover:underline">
                {site.email}
              </a>
            </div>
          </li>
        </ul>
      </Reveal>
      <Reveal delay={0.1} className="relative">
        <OfferteModalTrigger defaultPackage={preselected} />
      </Reveal>
    </section>
  );
}
