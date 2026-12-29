import { navigation, legal, site } from "@/content/site";
import { articles } from "@/content/articles";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...navigation, ...legal].map(([, path]) => ({ url: site.url + path })),
    ...articles.map((a) => ({ url: site.url + "/journal/" + a.slug, lastModified: a.date })),
  ];
}
