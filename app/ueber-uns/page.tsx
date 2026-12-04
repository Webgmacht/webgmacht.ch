import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import Image from "next/image";
import { Lightning, ShieldCheck, Tag } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { CtaBand } from "@/components/cta-band";
import { ImageStatement } from "@/components/image-statement";
import { GlowIcon } from "@/components/glow-icon";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Über uns",
  description:
    "webgmacht.ch ist ein Schweizer Webdesign-Unternehmen. Wir machen professionelle Websites für KMU und Selbstständige einfach, schnell und bezahlbar.",
  path: "/ueber-uns",
});

const values = [
  { icon: Tag, title: "Ehrliche Preise", text: "Fixpreise statt offener Stundenabrechnung. Was wir anbieten, steht vorher fest." },
  { icon: Lightning, title: "Tempo ohne Hektik", text: "Klare Pakete und ein eingespielter Ablauf. In 48 Stunden online, ohne an Qualität zu sparen." },
  { icon: ShieldCheck, title: "Sauberes Handwerk", text: "Moderne Technik, schnelle Ladezeiten und Websites, die auf jedem Gerät gut aussehen." },
];

export default function UeberUnsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/ueber-uns", name: "Über uns", description: "webgmacht.ch ist ein Schweizer Webdesign-Unternehmen. Wir machen professionelle Websites für KMU und Selbstständige einfach, schnell und bezahlbar.", type: "AboutPage" }),
          breadcrumbSchema([{ name: "Über uns", path: "/ueber-uns" }]),
        ]}
      />
      <PageIntro badge="Über uns" title="Gute Websites müssen nicht" accent="kompliziert sein.">
        Viele kleine Unternehmen verzichten auf einen professionellen Webauftritt, weil Agenturen teuer und Baukästen
        aufwendig sind. Genau dafür gibt es webgmacht.ch.
      </PageIntro>

      <ImageStatement
        src="/images/meeting.webp"
        alt="Moderner Besprechungsraum in Blautönen"
        title="Persönlich, direkt,"
        accent="aus der Schweiz."
        text="Ein fester Ansprechpartner von der ersten Idee bis zum Livegang."
      />

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="pb-1 text-4xl leading-[1.1] font-semibold tracking-tighter text-ink md:text-5xl">
            Wofür wir stehen.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.3fr_1fr]">
          <Reveal className="glass rounded-3xl p-7 md:row-span-2 md:p-10">
            <div className="grid gap-8">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5">
                  <GlowIcon icon={Icon} className="shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
                    <p className="mt-1.5 max-w-[50ch] text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="relative min-h-[18rem] overflow-hidden rounded-3xl border border-line md:row-span-2">
            <Image
              src="/images/building.webp"
              alt="Glasfassade unter blauem Himmel"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#03050c] via-transparent to-transparent" />
            <p className="absolute right-7 bottom-7 left-7 text-xl font-semibold tracking-tight text-white">
              Ein Schweizer Unternehmen. Persönlich und direkt erreichbar.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
