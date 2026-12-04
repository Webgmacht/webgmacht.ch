import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/pakete", priority: 0.9 },
  { path: "/kontakt", priority: 0.8 },
  { path: "/ablauf", priority: 0.7 },
  { path: "/webdesign-zuerich", priority: 0.9 },
  { path: "/ueber-uns", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates: { languages: { "de-CH": `${site.url}${path}` } },
    images: [`${site.url}/opengraph-image`],
  }));
}
