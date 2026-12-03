import type { Metadata } from "next";
import { faqs, packages, site } from "./site";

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
    alternates: { canonical: path },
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

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.slogan} Websites zum Fixpreis, online in 48 Stunden.`,
};

const priceNumber = (price: string) => price.replace(/[^0-9]/g, "");

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  slogan: site.slogan,
  description: site.description,
  url: site.url,
  email: site.email,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/opengraph-image`,
  priceRange: "CHF 990 - CHF 1990",
  currenciesAccepted: "CHF",
  areaServed: { "@type": "Country", name: "Schweiz" },
  address: { "@type": "PostalAddress", addressCountry: "CH" },
  knowsLanguage: ["de-CH"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website-Pakete",
    itemListElement: packages.map((pkg) => ({
      "@type": "Offer",
      name: `Website ${pkg.name}`,
      description: pkg.description,
      price: priceNumber(pkg.price),
      priceCurrency: "CHF",
      url: `${site.url}/pakete`,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "Service",
        name: `Website ${pkg.name}`,
        serviceType: "Webdesign",
        description: `${pkg.features.join(", ")}. Lieferung in ${pkg.delivery}.`,
        provider: { "@id": `${site.url}/#organization` },
      },
    })),
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "de-CH",
  publisher: { "@id": `${site.url}/#organization` },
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
