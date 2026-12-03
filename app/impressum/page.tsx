import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum", robots: { index: false, follow: true }, alternates: { canonical: "/impressum" } };

// TODO: Firmenangaben vor dem Livegang vervollständigen.
export default function ImpressumPage() {
  return (
    <Legal title="Impressum">
      <section>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>
          {site.name}
          <br />
          [Vorname Nachname / Firmenname]
          <br />
          [Strasse Nr.]
          <br />
          [PLZ Ort], Schweiz
        </p>
      </section>
      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
      <section>
        <h2>Haftungsausschluss</h2>
        <p>
          Wir übernehmen keine Gewähr für die Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit
          der Informationen auf dieser Website. Für Inhalte verlinkter Websites sind ausschliesslich deren Betreiber
          verantwortlich.
        </p>
      </section>
      <section>
        <h2>Urheberrechte</h2>
        <p>
          Die Urheber- und alle anderen Rechte an Inhalten, Bildern und Dateien auf dieser Website gehören
          ausschliesslich {site.name} oder den speziell genannten Rechteinhabern.
        </p>
      </section>
    </Legal>
  );
}
