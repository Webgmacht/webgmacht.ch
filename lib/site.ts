export const site = {
  name: "webgmacht.ch",
  slogan: "Websites made easy.",
  domain: "webgmacht.ch",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webgmacht.ch").replace(/\/$/, ""),
  email: "info@webgmacht.ch",
  company: "Webgmacht",
  address: {
    street: "Forchstrasse 59",
    postalCode: "8032",
    city: "Zürich",
    region: "ZH",
    country: "CH",
  },
  description:
    "Websites made easy. Professionelle Websites für KMU und Selbstständige in der Schweiz. Zum Fixpreis ab CHF 990, online in 48 Stunden.",
};

export const keywords = [
  "Webdesign Zürich",
  "Website erstellen lassen Zürich",
  "Webagentur Zürich",
  "Website erstellen lassen",
  "Webdesign Schweiz",
  "Website KMU",
  "Website Fixpreis",
  "günstige Website Schweiz",
  "Homepage erstellen lassen",
  "Website in 48 Stunden",
  "Webdesigner Schweiz",
  "mobiloptimierte Website",
  "SEO Website",
];

export const nav = [
  { href: "/pakete", label: "Pakete" },
  { href: "/ablauf", label: "Ablauf" },
  { href: "/ueber-uns", label: "Über uns" },
] as const;

export const contactCta = { href: "/kontakt", label: "Offerte anfragen" } as const;

export type PackageId = "starter" | "professional" | "premium";

export type Package = {
  id: PackageId;
  name: string;
  price: string;
  audience: string;
  description: string;
  pages: number;
  delivery: string;
  features: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    price: "990",
    audience: "Für kleine Unternehmen und Selbstständige",
    description:
      "Die ideale Lösung für den Start: eine moderne, mobiloptimierte Website, die Ihr Angebot klar zeigt.",
    pages: 3,
    delivery: "48 Stunden",
    features: [
      "Bis zu 3 Inhaltsseiten",
      "Modernes, mobiloptimiertes Design",
      "Kontaktmöglichkeiten per Telefon und E-Mail",
      "SEO-Grundoptimierung",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "1’490",
    audience: "Für einen professionellen Auftritt",
    description:
      "Für Unternehmen, die online professionell auftreten möchten, mit individuellem Design und mehr Platz für Inhalte.",
    pages: 5,
    delivery: "48 Stunden",
    featured: true,
    features: [
      "Bis zu 5 Inhaltsseiten",
      "Individuelles Design",
      "Kontaktformular",
      "Google Maps Einbindung",
      "Erweiterte Designanpassungen",
      "SEO-Grundoptimierung",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "1’990",
    audience: "Für höhere Ansprüche",
    description:
      "Eine umfangreichere Website mit individuellen Gestaltungselementen, erweiterten Funktionen und stärkerer SEO-Basis.",
    pages: 8,
    delivery: "1 Woche",
    features: [
      "Bis zu 8 Inhaltsseiten",
      "Individuelle Gestaltungselemente",
      "Kontaktformular und Google Maps",
      "Erweiterte Funktionen",
      "Umfassendere SEO-Grundlage",
    ],
  },
];

type Cell = boolean | string;

export const comparison: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "Umfang",
    rows: [
      { label: "Lieferzeit", values: ["48 Stunden", "48 Stunden", "1 Woche"] },
      { label: "Inhaltsseiten", values: ["bis 3", "bis 5", "bis 8"] },
      { label: "Mobiloptimiert für Smartphone und Tablet", values: [true, true, true] },
      { label: "Erweiterte Funktionen", values: [false, false, true] },
    ],
  },
  {
    group: "Design",
    rows: [
      { label: "Modernes Design", values: [true, true, true] },
      { label: "Individuelles Design", values: [false, true, true] },
      { label: "Erweiterte Designanpassungen", values: [false, true, true] },
      { label: "Individuelle Gestaltungselemente", values: [false, false, true] },
    ],
  },
  {
    group: "Kontakt und Sichtbarkeit",
    rows: [
      { label: "Kontaktmöglichkeiten", values: [true, true, true] },
      { label: "Kontaktformular", values: [false, true, true] },
      { label: "Google Maps", values: [false, true, true] },
      { label: "SEO", values: ["Grundoptimierung", "Grundoptimierung", "Umfassendere Grundlage"] },
    ],
  },
];

export const steps = [
  {
    title: "Erstgespräch",
    text: "Wir klären Ziele, Inhalte und das passende Paket. Sie erhalten eine verbindliche Offerte zum Fixpreis.",
  },
  {
    title: "Design",
    text: "Wir gestalten Ihre Website passend zu Ihrem Unternehmen. Sie geben Feedback, wir passen an.",
  },
  {
    title: "Umsetzung",
    text: "Wir bauen die Website mobiloptimiert und schnell, inklusive SEO-Grundlage und Kontaktmöglichkeiten.",
  },
  {
    title: "Livegang",
    text: "Nach Ihrer Freigabe geht die Website online. Starter und Professional in 48 Stunden, Premium in 1 Woche.",
  },
];

export const faqs = [
  {
    q: "Wie schnell ist meine Website online?",
    a: "Starter und Professional liefern wir innerhalb von 48 Stunden, Premium innerhalb von 1 Woche. Die Frist beginnt, sobald alle Inhalte wie Texte, Logo und Bilder bei uns sind.",
  },
  {
    q: "Was zählt als Inhaltsseite?",
    a: "Eine Inhaltsseite ist eine eigene Seite Ihrer Website, zum Beispiel Startseite, Angebot, Über uns oder Kontakt. Impressum und Datenschutz zählen wir nicht dazu.",
  },
  {
    q: "Sind die Preise wirklich fix?",
    a: "Ja. Sie erhalten vor Projektstart eine Offerte zum vereinbarten Paketpreis. Zusätzliche Wünsche besprechen wir vorher transparent mit Ihnen.",
  },
  {
    q: "Was brauchen Sie von mir?",
    a: "Ihr Logo, Texte zu Ihrem Angebot und wenn vorhanden eigene Bilder. Fehlt etwas, finden wir gemeinsam eine Lösung.",
  },
  {
    q: "Kann ich später auf ein grösseres Paket wechseln?",
    a: "Ja. Ihre Website wächst mit. Zusätzliche Seiten oder Funktionen lassen sich jederzeit ergänzen.",
  },
  {
    q: "Funktioniert die Website auf dem Smartphone?",
    a: "Jede Website wird mobiloptimiert umgesetzt und auf Smartphone, Tablet und Desktop getestet.",
  },
];
