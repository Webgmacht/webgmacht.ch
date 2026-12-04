import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/hero";
import { StatementMarquee } from "@/components/statement-marquee";
import { ImageStatement } from "@/components/image-statement";
import { FeatureList } from "@/components/feature-list";
import { PricingSelector } from "@/components/pricing-selector";
import { StepsPanel } from "@/components/steps-panel";
import { FaqSection } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, webPageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/", name: "Webdesign Zürich zum Fixpreis", description: site.description }),
          faqSchema,
        ]}
      />
      <Hero />
      <StatementMarquee />
      <FeatureList />

      <ImageStatement
        src="/images/meeting.webp"
        alt="Moderner Arbeitsraum in Blautönen"
        title="Professionell, ohne"
        accent="Agenturpreise."
        text="Kleine Unternehmen verdienen einen starken Auftritt. Wir machen ihn bezahlbar und schnell."
        stats={[
          { value: "48h", label: "Starter und Professional" },
          { value: "1 Woche", label: "Premium" },
          { value: "CHF 990", label: "Einstiegspreis" },
          { value: "bis 8", label: "Inhaltsseiten" },
        ]}
      />

      <section id="pakete" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:px-8 md:py-40">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-3xl pb-2 text-5xl leading-[1] font-semibold tracking-[-0.045em] text-ink md:text-7xl">
            Drei Pakete. Ein fairer Preis.
          </h2>
          <Link
            href="/pakete#vergleich"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line-strong underline-offset-8 hover:text-brand-strong"
          >
            Alle Pakete vergleichen <ArrowRight size={13} weight="bold" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <PricingSelector />
        </Reveal>
      </section>

      <StepsPanel />
      <FaqSection />
      <CtaBand />
    </>
  );
}
