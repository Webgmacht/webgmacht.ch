import Image from "next/image";
import Link from "next/link";
import { DeviceMobile, Lightning, MagnifyingGlass, MapPin, Tag } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/hero";
import { Badge } from "@/components/badge";
import { PricingCards } from "@/components/pricing-cards";
import { StepsPanel } from "@/components/steps-panel";
import { Faq } from "@/components/faq";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/seo";

const promises = [
  { icon: Tag, label: "Fixpreis ab CHF 990" },
  { icon: Lightning, label: "Online in 48 Stunden" },
  { icon: DeviceMobile, label: "Mobiloptimiert" },
  { icon: MagnifyingGlass, label: "SEO inklusive" },
  { icon: MapPin, label: "Aus der Schweiz" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero />

      <section aria-label="Unsere Versprechen" className="px-3 pt-6 md:px-4">
        <ul className="mx-auto grid max-w-[1400px] grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {promises.map(({ icon: Icon, label }, i) => (
            <Reveal
              as="li"
              key={label}
              delay={i * 0.05}
              className={`flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-line px-4 py-4 text-sm font-medium text-ink ${
                i === promises.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Icon size={18} weight="duotone" className="text-brand-strong" aria-hidden />
              {label}
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="pakete" className="mx-auto max-w-7xl px-5 pt-24 pb-20 md:px-8 md:pt-32 md:pb-28">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <Badge>Pakete</Badge>
          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
            Drei Pakete. Ein fairer Preis.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Sie wissen von Anfang an, was Ihre Website kostet und wann sie online ist.
          </p>
        </Reveal>
        <PricingCards />
        <p className="mt-10 text-center text-sm text-muted">
          Unsicher, welches Paket passt?{" "}
          <Link href="/pakete#vergleich" className="font-medium text-ink underline underline-offset-4 hover:text-brand-strong">
            Zum Paketvergleich
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <StepsPanel />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
            Professionell. Schnell. Bezahlbar.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <article className="relative flex min-h-[22rem] h-full items-end overflow-hidden rounded-3xl border border-line">
              <Image
                src="/images/keyboard.webp"
                alt="Blau beleuchtete Laptop-Tastatur"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#05070d] via-[#05070d]/50 to-transparent" />
              <div className="relative p-7 md:p-9">
                <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Design, das zu Ihnen passt</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                  Keine Baukasten-Optik. Jede Website wird passend zu Ihrem Unternehmen gestaltet.
                </p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.06} className="md:col-span-2">
            <article className="relative flex min-h-[22rem] h-full items-end overflow-hidden rounded-3xl border border-line">
              <Image
                src="/images/phone.webp"
                alt="Blaues Smartphone"
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#05070d] via-[#05070d]/40 to-transparent" />
              <div className="relative p-7">
                <h3 className="text-xl font-semibold tracking-tight text-white">Auf jedem Gerät</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">Perfekt auf Smartphone, Tablet und Desktop.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.04} className="md:col-span-2">
            <article className="brand-gradient flex h-full min-h-[15rem] flex-col justify-between rounded-3xl p-7">
              <Tag size={26} weight="duotone" className="text-white" aria-hidden />
              <div>
                <p className="text-sm text-white/80">Fixpreis ab</p>
                <p className="text-4xl font-semibold tabular-nums tracking-tighter text-white">CHF 990</p>
                <p className="mt-2 text-sm text-white/85">Keine versteckten Kosten.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <article className="glass flex h-full min-h-[15rem] flex-col justify-between rounded-3xl p-7">
              <Lightning size={26} weight="duotone" className="text-brand-strong" aria-hidden />
              <div>
                <p className="text-sm text-muted">Online in</p>
                <p className="text-4xl font-semibold tracking-tighter text-ink">48 Stunden</p>
                <p className="mt-2 text-sm text-muted">Premium in 1 Woche.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-2">
            <article className="relative flex h-full min-h-[15rem] items-end overflow-hidden rounded-3xl border border-line">
              <Image
                src="/images/building.webp"
                alt="Moderne Glasfassade unter blauem Himmel"
                fill
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#05070d] via-[#05070d]/45 to-transparent" />
              <div className="relative p-7">
                <h3 className="text-xl font-semibold tracking-tight text-white">Aus der Schweiz</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">Persönlich, direkt und auf Augenhöhe.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pt-24 md:px-8 md:pt-32">
        <Reveal className="mb-10 text-center">
          <Badge>FAQ</Badge>
          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">Häufige Fragen</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <Faq />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
