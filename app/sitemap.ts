import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { origin } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(p => "/projects/" + p.slug)].map(path => ({
    url: new URL(path, origin).href,
  }));
}
