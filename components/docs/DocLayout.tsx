import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarBlank, Clock, GithubLogo, Stack, Tag } from "@phosphor-icons/react/dist/ssr";
import { profile, type PortfolioProject } from "@/data/content";
import { documentHref, type ProjectDocument } from "@/lib/projects";
import type { Heading } from "@/lib/mdx";
import { CopyButton } from "@/components/CopyButton";
import { CoverArt, ProjectIcon, Tags } from "@/components/ProjectVisuals";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DocTableOfContents } from "./DocTableOfContents";

export function DocLayout({ document, headings, minutes, previous, next, children }: {
  document: ProjectDocument;
  headings: Heading[];
  minutes: number;
  previous?: PortfolioProject;
  next?: PortfolioProject;
  children: React.ReactNode;
}) {
  const { project, status, updated } = document;
  const date = updated && new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(updated));
  return (
    <>
      <header className="doc-topbar">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="doc-breadcrumb">
            <Link href="/">{profile.name}</Link><span aria-hidden>/</span>
            <Link href="/#projects">Projects</Link><span aria-hidden>/</span>
            <span aria-current="page">{project.name}</span>
          </nav>
          <div className="doc-top-actions">
            {project.repo && <a className="icon-button" href={project.repo} aria-label="GitHub repository" title="GitHub repository"><GithubLogo size={19} /></a>}
            <CopyButton label="Copy document link" iconOnly />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main" className="doc-main">
        {project.cover && <div className="shell doc-cover"><CoverArt cover={project.cover} /></div>}
        <header className={`doc-header reading-width ${project.cover ? "with-cover" : ""}`}>
          <ProjectIcon cover={project.cover} size={32} />
          {status === "draft" && <span className="tag" data-tone="yellow">Local draft</span>}
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <dl className="doc-properties">
            <div><dt><Tag size={17} /> Category</dt><dd><span className="tag" data-tone={project.cover?.tone}>{project.kind}</span></dd></div>
            <div><dt><Stack size={17} /> Technologies</dt><dd><Tags items={project.stack} /></dd></div>
            {project.repo && <div><dt><GithubLogo size={17} /> Repository</dt><dd><a className="inline-link" href={project.repo}>GitHub <ArrowUpRight size={14} /></a></dd></div>}
            {project.live && <div><dt><ArrowUpRight size={17} /> Live demo</dt><dd><a className="inline-link" href={project.live}>Open project <ArrowUpRight size={14} /></a></dd></div>}
            {date && <div><dt><CalendarBlank size={17} /> Last updated</dt><dd><time dateTime={updated}>{date}</time></dd></div>}
            <div><dt><Clock size={17} /> Reading time</dt><dd>{minutes} min read</dd></div>
          </dl>
        </header>
        <div className="doc-reading-grid">
          {headings.length > 2 && <DocTableOfContents headings={headings} />}
          <article className="doc-prose">{children}</article>
        </div>
        <footer className="reading-width doc-footer">
          {(previous || next) && (
            <nav aria-label="More project documents" className="doc-next">
              {previous && <Link href={documentHref(previous.slug)}><small>Previous project</small><span><ArrowLeft size={16} /> {previous.name}</span></Link>}
              {next && <Link href={documentHref(next.slug)}><small>Next project</small><span>{next.name} <ArrowRight size={16} /></span></Link>}
            </nav>
          )}
          <div>
            <Link href="/#projects" className="inline-link"><ArrowLeft size={16} /> Back to all projects</Link>
            {project.repo && <a href={project.repo} className="inline-link">GitHub repository <ArrowUpRight size={16} /></a>}
            <CopyButton label="Copy document link" />
          </div>
        </footer>
      </main>
    </>
  );
}
