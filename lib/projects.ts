import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { VFile } from "vfile";
import { matter } from "vfile-matter";
import { projects, type PortfolioProject } from "@/data/content";

export function documentHref(slug: string) {
  return `/projects/${slug}`;
}

export type ProjectDocument = {
  project: PortfolioProject;
  status: "draft" | "published";
  updated?: string;
  source: VFile;
};

const directory = join(process.cwd(), "content", "projects");

const readDocument = cache(async (slug: string): Promise<ProjectDocument | undefined> => {
  const project = projects.find(item => item.slug === slug);
  if (!project || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return;

  const path = join(directory, `${slug}.mdx`);
  let value: string;
  try {
    value = await readFile(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return;
    throw error;
  }

  const source = new VFile({ path, value });
  matter(source, { strip: true });
  const fields = source.data.matter as { status?: unknown; updated?: unknown } | undefined;
  const status = fields?.status ?? "draft";
  if (status !== "draft" && status !== "published") {
    throw new Error(`Invalid document status in ${slug}.mdx`);
  }
  if (!String(source).trim()) {
    if (status === "published") throw new Error(`Published document ${slug}.mdx is empty`);
    return;
  }

  const updated = fields?.updated;
  if (updated !== undefined && (
    typeof updated !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(updated) ||
    Number.isNaN(Date.parse(updated)) || new Date(updated).toISOString().slice(0, 10) !== updated
  )) {
    throw new Error(`Use a quoted YYYY-MM-DD date for updated in ${slug}.mdx`);
  }
  return { project, status, updated, source };
});

export const getPublishedDocuments = cache(async () => {
  const documents = await Promise.all(projects.map(project => readDocument(project.slug)));
  return documents.filter((document): document is ProjectDocument => document?.status === "published");
});

export async function getProjectDocument(slug: string) {
  const document = await readDocument(slug);
  if (document?.status === "published" || process.env.NODE_ENV === "development") return document;
}

export async function getVisibleProjectDocuments() {
  if (process.env.NODE_ENV !== "development") return getPublishedDocuments();
  const documents = await Promise.all(projects.map(project => getProjectDocument(project.slug)));
  return documents.filter(document => document !== undefined);
}
