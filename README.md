# webgmacht.ch

Marketing-Website für webgmacht.ch. Websites made easy: Websites zum Fixpreis für KMU und Selbstständige in der Schweiz.

Next.js 16 (App Router), Tailwind CSS v4, Motion, Phosphor Icons, Supabase. Dunkel- und Hellmodus mit Schalter im Header.

## Entwicklung

```bash
npm install
npm run dev
```

## Seiten

- `/` Startseite mit Paketen, Ablauf und FAQ
- `/pakete` Pakete und Vergleich
- `/ablauf` Ablauf eines Projekts
- `/ueber-uns` Über uns
- `/kontakt` Offertanfrage (`?paket=starter|professional|premium` wählt das Paket vor)
- `/impressum`, `/datenschutz`

Inhalte (Pakete, Preise, FAQ, Kontakt-E-Mail, Domain) liegen zentral in `lib/site.ts`.

## Kontaktformular und Supabase

Anfragen aus `/kontakt` werden über `app/api/kontakt/route.ts` in die Supabase-Tabelle `contact_requests` geschrieben.

1. Supabase-Projekt erstellen
2. Migration ausführen: Inhalt von `supabase/migrations/20261204000000_contact_requests.sql` im SQL-Editor ausführen oder `supabase db push`
3. `.env.local` ausfüllen (Vorlage: `.env.example`)

| Variable | Beschreibung |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Öffentliche URL, z.B. `https://webgmacht.ch` |
| `SUPABASE_URL` | Project URL aus Supabase (Project Settings > API) |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable bzw. anon Key, nur serverseitig genutzt |

Die RLS-Policy erlaubt der Website nur das Anlegen neuer Einträge. Lesen und Bearbeiten erfolgt im Supabase-Dashboard.
Ist Supabase nicht konfiguriert, bietet das Formular den Versand per E-Mail-Programm an.

## SEO

Metadaten und Canonical-URLs pro Seite (`lib/seo.ts`), JSON-LD (ProfessionalService mit Angeboten, WebSite, FAQPage,
BreadcrumbList), generiertes Open-Graph-Bild, `sitemap.xml`, `robots.txt`, `manifest.webmanifest` und `llms.txt`.

## Vor dem Livegang

- Platzhalterbilder in `public/images/` durch eigene Bilder ersetzen
- Impressum und Datenschutz mit echten Firmenangaben ergänzen

## Firmennetz / Proxy

`npm run dev` setzt `NODE_USE_ENV_PROXY=1` und `NODE_OPTIONS=--use-system-ca`. Damit nutzt Node.js (ab v24) den
Proxy aus `HTTPS_PROXY` und die Zertifikate aus dem macOS-Schlüsselbund. Ohne diese Einstellungen schlägt die
Verbindung zu Supabase hinter einem Firmen-Proxy mit `fetch failed` fehl. Ausserhalb eines Proxys hat das keine Wirkung.
