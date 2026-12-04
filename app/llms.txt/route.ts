import { faqs, packages, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.slogan} ${site.description}`,
    "",
    "## Pakete",
    ...packages.map(
      (p) => `- ${p.name}: CHF ${p.price}, online in ${p.delivery}. ${p.features.join(", ")}.`,
    ),
    "",
    "## Seiten",
    `- [Pakete und Preise](${site.url}/pakete)`,
    `- [Ablauf](${site.url}/ablauf)`,
    `- [Webdesign Zürich](${site.url}/webdesign-zuerich)`,
    `- [Über uns](${site.url}/ueber-uns)`,
    `- [Offerte anfragen](${site.url}/kontakt)`,
    "",
    "## Häufige Fragen",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
    `${site.company}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}, Schweiz`,
    `Kontakt: ${site.email}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
