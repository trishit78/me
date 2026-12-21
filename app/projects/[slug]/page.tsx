import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { DocLayout } from "@/components/docs/DocLayout";
import { documentComponents } from "@/components/docs/DocumentBlocks";
import { profile } from "@/data/content";
import { compileDocument } from "@/lib/mdx";
import { documentHref, getProjectDocument, getPublishedDocuments } from "@/lib/projects";
import { personId, siteUrl, socialImage, websiteId } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPublishedDocuments()).map(({ project }) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const document = await getProjectDocument(slug);
  if (!document) notFound();
  const { project, status } = document;

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: documentHref(project.slug) },
    openGraph: {
      type: "article",
      title: project.name,
      description: project.summary,
      url: documentHref(project.slug),
      images: [socialImage],
      ...(document.updated && { modifiedTime: document.updated }),
    },
    twitter: { card: "summary_large_image", title: project.name, description: project.summary, images: [socialImage] },
    ...(status === "draft" && { robots: { index: false, follow: false } }),
  };
}

export default async function ProjectDocumentPage({ params }: Props) {
  const { slug } = await params;
  const document = await getProjectDocument(slug);
  if (!document) notFound();

  const { Content, headings, minutes } = await compileDocument(document.source);
  const published = await getPublishedDocuments();
  const index = published.findIndex(item => item.project.slug === slug);
  const url = siteUrl(documentHref(slug));

  return (
    <>
      {document.status === "published" && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          "@id": `${url}#article`,
          url,
          mainEntityOfPage: url,
          headline: document.project.name,
          description: document.project.summary,
          image: siteUrl(socialImage.url),
          author: { "@type": "Person", "@id": personId, name: profile.name, url: siteUrl() },
          isPartOf: { "@id": websiteId },
          ...(document.updated && { dateModified: document.updated }),
        }} />
      )}
      <DocLayout
        document={document}
        headings={headings}
        minutes={minutes}
        previous={index > 0 ? published[index - 1].project : undefined}
        next={index >= 0 ? published[index + 1]?.project : undefined}
      >
        <Content components={documentComponents} />
      </DocLayout>
    </>
  );
}
