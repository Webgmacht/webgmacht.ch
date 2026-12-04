import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false, follow: true }, alternates: { canonical: "/datenschutz" } };

// TODO: Vor dem Livegang rechtlich prüfen und an Hosting/Analytics anpassen.
export default function DatenschutzPage() {
  return (
    <Legal title="Datenschutzerklärung">
      <section>
        <p>
          Diese Datenschutzerklärung informiert darüber, wie {site.name} Personendaten gemäss dem Schweizer
          Bundesgesetz über den Datenschutz (DSG) bearbeitet.
        </p>
      </section>
      <section>
        <h2>Verantwortliche Stelle</h2>
        <p>
          {site.company}, {site.address.street}, {site.address.postalCode} {site.address.city}, <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
      <section>
        <h2>Kontaktformular</h2>
        <p>
          Wenn Sie uns über das Kontaktformular eine Anfrage senden, speichern wir Ihre Angaben (Name, E-Mail, Firma,
          gewünschtes Paket, Nachricht) in einer Datenbank unseres Anbieters Supabase, um Ihre Anfrage zu beantworten.
          Die Daten werden nicht zu anderen Zwecken verwendet oder weitergegeben und gelöscht, sobald sie nicht mehr
          benötigt werden.
        </p>
      </section>
      <section>
        <h2>Server-Logfiles</h2>
        <p>
          Beim Besuch der Website erfasst unser Hosting-Anbieter technisch notwendige Daten wie IP-Adresse, Datum und
          Uhrzeit des Zugriffs. Diese dienen dem sicheren Betrieb der Website.
        </p>
      </section>
      <section>
        <h2>Cookies und Tracking</h2>
        <p>
          Diese Website verwendet keine Tracking-Cookies. Ihre Wahl zwischen Hell- und Dunkelmodus wird nur lokal in
          Ihrem Browser gespeichert.
        </p>
      </section>
      <section>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Personendaten. Wenden Sie sich dazu an{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </Legal>
  );
}
