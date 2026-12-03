import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Lightning, ShieldCheck, Tag } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { CtaBand } from "@/components/cta-band";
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
      <JsonLd data={breadcrumbSchema([{ name: "Über uns", path: "/ueber-uns" }])} />
      <PageIntro badge="Über uns" title="Gute Websites müssen nicht kompliziert sein.">
        Viele kleine Unternehmen verzichten auf einen professionellen Webauftritt, weil Agenturen teuer und Baukästen
        aufwendig sind. Genau dafür gibt es webgmacht.ch.
      </PageIntro>

      <section className="px-3 md:px-4">
        <Reveal className="relative mx-auto aspect-[16/10] max-w-[1400px] overflow-hidden rounded-[2rem] border border-line md:aspect-[21/8]">
          <Image
            src="/images/meeting.webp"
            alt="Moderner Besprechungsraum in Blautönen"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#05070d]/70 to-transparent" />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">Wofür wir stehen</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.3fr_1fr]">
          <Reveal className="glass rounded-3xl p-7 md:row-span-2 md:p-10">
            <div className="grid gap-8">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <Icon size={20} weight="fill" aria-hidden />
                  </span>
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
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#05070d] via-transparent to-transparent" />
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
