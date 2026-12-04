import type { Metadata } from "next";
import { MapPin, Lightning, Tag, ChatsCircle } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { PricingSelector } from "@/components/pricing-selector";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const description =
  "Webdesign aus Zürich für KMU und Selbstständige. Professionelle Websites zum Fixpreis ab CHF 990, online in 48 Stunden. Persönlich betreut, komplett online.";

export const metadata: Metadata = pageMetadata({
  title: "Webdesign Zürich",
  description,
  path: "/webdesign-zuerich",
});

const points = [
  {
    icon: MapPin,
    title: "Ein Zürcher Unternehmen",
    text: "Wir sind in Zürich zu Hause. Die Zusammenarbeit läuft unkompliziert online und per E-Mail, ganz ohne Termine vor Ort.",
  },
  {
    icon: Lightning,
    title: "In 48 Stunden online",
    text: "Starter und Professional schalten wir innerhalb von 48 Stunden auf, Premium innerhalb einer Woche.",
  },
  {
    icon: Tag,
    title: "Fixpreis statt Stundensatz",
    text: "Drei Pakete von CHF 990 bis CHF 1’990. Der Preis steht fest, bevor wir starten.",
  },
  {
    icon: ChatsCircle,
    title: "Ein Ansprechpartner",
    text: "Sie reden direkt mit der Person, die Ihre Website baut. Ohne Umwege über Projektleiter.",
  },
];

const localService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Webdesign Zürich",
  serviceType: "Webdesign",
  description,
  provider: { "@id": `${site.url}/#organization` },
  areaServed: [
    { "@type": "City", name: "Zürich" },
    { "@type": "AdministrativeArea", name: "Kanton Zürich" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${site.url}/kontakt`,
  },
  offers: { "@type": "AggregateOffer", lowPrice: "990", highPrice: "1990", priceCurrency: "CHF", offerCount: 3 },
};

export default function WebdesignZuerichPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/webdesign-zuerich", name: "Webdesign Zürich", description }),
          breadcrumbSchema([{ name: "Webdesign Zürich", path: "/webdesign-zuerich" }]),
          localService,
        ]}
      />
      <PageIntro badge="Webdesign Zürich" title="Ihre Website aus" accent="Zürich.">
        Professionelle Websites für KMU und Selbstständige in Zürich und Umgebung. Zum Fixpreis und in 48 Stunden online.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <h2 className="pb-2 text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink md:text-6xl">
            Warum eine Webagentur aus Zürich?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Wir kennen den Zürcher Markt und die Erwartungen Ihrer Kundschaft. Ob Coiffeur im Kreis 7, Treuhandbüro in
            Oerlikon oder Handwerksbetrieb im Limmattal: Ihre Website zeigt klar, was Sie anbieten und wie man Sie
            erreicht.
          </p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className="border-t border-line pt-6">
              <Icon size={26} weight="duotone" className="text-brand-strong" aria-hidden />
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-36">
        <Reveal className="mb-12">
          <h2 className="pb-2 text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink md:text-6xl">
            Pakete für Zürcher KMU
          </h2>
        </Reveal>
        <PricingSelector />
      </section>

      <CtaBand title="Website für Ihr Zürcher" accent="Unternehmen?" />
    </>
  );
}
