import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import Image from "next/image";
import { FileText, IdentificationCard, ImageSquare, Palette } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { ProcessSteps } from "@/components/process-steps";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Ablauf",
  description:
    "So entsteht Ihre Website: Erstgespräch, Design, Umsetzung und Livegang. Starter und Professional in 48 Stunden online, Premium in 1 Woche.",
  path: "/ablauf",
});

const needs = [
  { icon: IdentificationCard, title: "Logo", text: "Ihr Logo in guter Qualität, wenn vorhanden." },
  { icon: FileText, title: "Texte", text: "Infos zu Ihrem Angebot. Wir helfen beim Strukturieren." },
  { icon: ImageSquare, title: "Bilder", text: "Eigene Fotos oder passende lizenzfreie Bilder." },
  { icon: Palette, title: "Wünsche", text: "Farben, Stil und Websites, die Ihnen gefallen." },
];

export default function AblaufPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/ablauf", name: "Ablauf", description: "So entsteht Ihre Website: Erstgespräch, Design, Umsetzung und Livegang. Starter und Professional in 48 Stunden online, Premium in 1 Woche.", type: "WebPage" }),
          breadcrumbSchema([{ name: "Ablauf", path: "/ablauf" }]),
        ]}
      />
      <PageIntro badge="Ablauf" title="Vom Gespräch zur fertigen" accent="Website.">
        Ein klarer Ablauf in vier Schritten. Starter und Professional sind in 48 Stunden online, Premium in 1 Woche.
      </PageIntro>

      <ProcessSteps title="Vier Schritte bis" accent="online." />

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2">
          <Reveal className="group relative min-h-[22rem] overflow-hidden rounded-3xl border border-line">
            <Image
              src="/images/team.webp"
              alt="Zwei Personen arbeiten an blauen Laptops"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#03050c]/60 to-transparent" />
          </Reveal>
          <Reveal delay={0.08} className="glass rounded-3xl p-7 md:p-10">
            <h2 className="pb-1 text-3xl leading-[1.1] font-semibold tracking-tighter text-ink md:text-4xl">
              Was wir von Ihnen brauchen.
            </h2>
            <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-muted">
              Die Lieferzeit startet, sobald alle Inhalte bei uns sind.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {needs.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-line bg-tint p-5 transition hover:border-brand-strong/40">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-soft">
                    <Icon size={20} weight="duotone" className="text-brand-strong" aria-hidden />
                  </span>
                  <p className="mt-3 font-medium text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Starten wir mit dem" accent="Erstgespräch." />
    </>
  );
}
