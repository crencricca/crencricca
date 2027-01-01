import type { MetadataRoute } from "next";
import { resume } from "@/data/resume";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${resume.links.site}/`, lastModified: resume.lastUpdated }];
}
