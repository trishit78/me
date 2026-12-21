import type { MetadataRoute } from "next";
import { documentHref, getPublishedDocuments } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const documents = await getPublishedDocuments();
  return [
    { url: siteUrl("/") },
    { url: siteUrl("/resume") },
    ...documents.map(({ project, updated }) => ({
      url: siteUrl(documentHref(project.slug)),
      ...(updated && { lastModified: updated }),
    })),
  ];
}
