import type { MetadataRoute } from "next";
import { documentHref, getPublishedDocuments } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const documents = await getPublishedDocuments();
  return [
    { url: new URL("/", base).href },
    ...documents.map(({ project, updated }) => ({
      url: new URL(documentHref(project.slug), base).href,
      ...(updated && { lastModified: updated }),
    })),
  ];
}
