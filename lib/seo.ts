import type { Metadata } from "next";
import { faqs, packages, site } from "./site";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.slogan} Webdesign aus Zürich zum Fixpreis, online in 48 Stunden.`,
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: { "de-CH": path, "x-default": path } },
    openGraph: {
      type: "website",
      locale: "de_CH",
      siteName: site.name,
      url: path,
      title: `${title} | ${site.name}`,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [ogImage],
    },
  };
}

const priceNumber = (price: string) => price.replace(/[^0-9]/g, "");
const orgId = `${site.url}/#organization`;

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  postalCode: site.address.postalCode,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
};

const offers = packages.map((pkg) => ({
  "@type": "Offer",
  name: `Website ${pkg.name}`,
  description: pkg.description,
  price: priceNumber(pkg.price),
  priceCurrency: "CHF",
  priceSpecification: {
    "@type": "PriceSpecification",
    price: priceNumber(pkg.price),
    priceCurrency: "CHF",
    valueAddedTaxIncluded: false,
  },
  url: `${site.url}/pakete`,
  availability: "https://schema.org/InStock",
  seller: { "@id": orgId },
  itemOffered: {
    "@type": "Service",
    name: `Website ${pkg.name}`,
    serviceType: "Webdesign",
    description: `${pkg.features.join(", ")}. Lieferung in ${pkg.delivery}.`,
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "Schweiz" },
  },
}));

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": orgId,
  name: site.name,
  alternateName: [site.company, "Webgmacht Zürich"],
  slogan: site.slogan,
  description: site.description,
  url: site.url,
  email: site.email,
  logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 689, height: 370 },
  image: `${site.url}/opengraph-image`,
  address: postalAddress,
  priceRange: "CHF 990 - CHF 1990",
  currenciesAccepted: "CHF",
  paymentAccepted: "Rechnung, Banküberweisung",
  knowsLanguage: ["de-CH", "de"],
  knowsAbout: ["Webdesign", "Webentwicklung", "Suchmaschinenoptimierung", "Responsive Design", "Next.js"],
  areaServed: [
    { "@type": "City", name: "Zürich" },
    { "@type": "AdministrativeArea", name: "Kanton Zürich" },
    { "@type": "Country", name: "Schweiz" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: site.email,
    areaServed: "CH",
    availableLanguage: ["German"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website-Pakete",
    itemListElement: offers,
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: site.company,
  url: site.url,
  inLanguage: "de-CH",
  publisher: { "@id": orgId },
};

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "de-CH",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": orgId },
    primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/opengraph-image` },
  };
}

export const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Website-Pakete von webgmacht.ch",
  itemListElement: offers.map((offer, i) => ({ "@type": "ListItem", position: i + 1, item: offer })),
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
