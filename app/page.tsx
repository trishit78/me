import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Books, CaretRight, Code, EnvelopeSimple, GithubLogo,
  GraduationCap, LinkedinLogo, LockSimple, Trophy, XLogo,
} from "@phosphor-icons/react/dist/ssr";
import { CopyEmail } from "@/components/CopyEmail";
import { JsonLd } from "@/components/JsonLd";
import { GalleryViews } from "@/components/GalleryViews";
import { LiveConsole } from "@/components/LiveConsole";
import { Nav } from "@/components/Nav";
import { CoverArt, DocumentLink, ProjectIcon, Tags } from "@/components/ProjectVisuals";
import { StackIcon } from "@/components/StackIcon";
import { SystemDiagram } from "@/components/SystemDiagram";
import { currentEmployment, education, experiences, profile, projects, recognition, stack, type PortfolioProject } from "@/data/content";
import { documentHref, getVisibleProjectDocuments } from "@/lib/projects";
import { personId, siteUrl, websiteId } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: siteUrl(),
      image: siteUrl(profile.avatar),
      jobTitle: profile.role,
      worksFor: { "@type": "Organization", name: currentEmployment.company },
      address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
      sameAs: Object.values(profile.socials),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl(),
      name: profile.name,
      publisher: { "@id": personId },
    },
  ],
};

function ProjectLinks({ project, documented }: { project: PortfolioProject; documented: boolean }) {
  return (
    <div className="project-links">
      {documented && <DocumentLink href={documentHref(project.slug)} />}
      {project.repo && <a href={project.repo} className="inline-link" aria-label={`${project.name} source on GitHub`}><GithubLogo size={16} /> GitHub <ArrowUpRight size={13} /></a>}
      {project.live && <a href={project.live} className="inline-link" aria-label={`${project.name} live demo`}>Live demo <ArrowUpRight size={13} /></a>}
      {!project.repo && !project.live && !documented && <span className="private-project"><LockSimple size={14} /> Private repository</span>}
    </div>
  );
}

function ProjectCard({ project, documented }: { project: PortfolioProject; documented: boolean }) {
  return (
    <li id={`project-${project.slug}`} className="project-card">
      {project.cover && <CoverArt cover={project.cover} />}
      <div className="project-info">
        <header>
          <ProjectIcon cover={project.cover} size={19} />
          <div><h3>{project.name}</h3><p>{project.kind}</p></div>
        </header>
        <p className="project-description">{project.summary}</p>
        <Tags items={project.stack} />
        <ProjectLinks project={project} documented={documented} />
        {project.flow && (
          <details className="project-details">
            <summary><CaretRight size={15} /> Engineering notes<span className="sr-only"> for {project.name}</span></summary>
            {project.headline && <p className="project-thesis">{project.headline}</p>}
            <ul>{project.points?.map(point => <li key={point}>{point}</li>)}</ul>
            <SystemDiagram project={project.slug} />
          </details>
        )}
      </div>
    </li>
  );
}

const social = [
  { label: "GitHub", href: profile.socials.github, Icon: GithubLogo },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinLogo },
  { label: "Email", href: `mailto:${profile.email}`, Icon: EnvelopeSimple },
];

export default async function Home() {
  const documented = (await getVisibleProjectDocuments()).map(({ project }) => project.slug);
  const gallery = projects.filter(project => project.flow || project.cover);
  const archive = projects.filter(project => !gallery.includes(project));
  const current = experiences.find(experience => experience.current);

  return (
    <>
      <JsonLd data={homepageSchema} />
      <Nav />
      <main id="main" tabIndex={-1}>
        <section id="top" className="shell hero" tabIndex={-1}>
          <div className="hero-copy">
            <Image src="/ink/mark.svg" alt="" width={64} height={64} priority className="hero-mark" />
            <h1>Hi, I’m Trishit.<br />Reverse Engineering Everything.</h1>
            <p>{profile.role}{current && <> at <a href="#work">{current.company}</a></>}, building {profile.focus}.</p>
            <div className="hero-ctas">
              <a href="#projects" className="button button-primary">Explore my work <ArrowDown size={17} weight="bold" /></a>
              <a href={profile.resume} className="button button-subtle">View résumé <ArrowUpRight size={17} /></a>
            </div>
            <ul aria-label="Social links" className="hero-socials">
              {social.map(({ label, href, Icon }) => <li key={label}><a href={href} className="inline-link"><Icon size={17} /> {label}</a></li>)}
            </ul>
          </div>
          <LiveConsole documented={documented} />
        </section>

        <section id="work" className="shell content-section">
          <header className="section-header experience-header">
            <div><h2>Where I’ve worked.</h2><p>From AI model integrations and background jobs to the interface people use.</p></div>
            <Image src="/ink/experience.svg" alt="" width={160} height={120} />
          </header>
          <ul className="experience-list">
            {experiences.map(experience => (
              <li key={experience.company}>
                <details className="experience-row">
                  <summary>
                    <Image src={experience.logo} alt="" width={46} height={46} className="company-logo" />
                    <span className="experience-name"><strong>{experience.company}</strong><span>{experience.role}</span></span>
                    {experience.current && <span className="tag experience-current" data-tone="green">Current</span>}
                    <span className="experience-date">{experience.period}</span>
                    <CaretRight size={18} className="disclosure" />
                  </summary>
                  <div>
                    <p>{experience.summary}</p>
                    <Tags items={experience.stack} />
                    {experience.link && <a href={experience.link} className="inline-link">View internship work <ArrowUpRight size={15} /></a>}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="shell content-section">
          <header className="section-header"><h2>Things I’ve built.</h2><p>Projects in code execution, collaboration, automation, and real-time systems.</p></header>
          <GalleryViews>
            <ul className="project-collection">
              {gallery.map(project => <ProjectCard key={project.slug} project={project} documented={documented.includes(project.slug)} />)}
            </ul>
          </GalleryViews>
          <div className="workshop">
            <header><h3>Workshop</h3><a className="inline-link" href={`${profile.socials.github}?tab=repositories`}>Browse all repositories <ArrowUpRight size={15} /></a></header>
            <ul>
              {archive.map(project => (
                <li key={project.slug} id={`project-${project.slug}`}>
                  <div className="archive-title"><ProjectIcon cover={project.cover} /><h4>{project.name}</h4></div>
                  <p>{project.summary}</p>
                  <Tags items={project.stack} />
                  <ProjectLinks project={project} documented={documented.includes(project.slug)} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="stack" className="shell content-section stack-section">
          <header className="section-header">
            <span className="section-icon" data-tone="blue"><Code size={25} /></span>
            <h2>My tool kit.</h2><p>TypeScript for most things, Go for storage experiments, and Redis for queues and real-time state.</p>
          </header>
          <dl className="stack-list">
            {stack.map(group => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd><ul>{group.items.map(item => <li key={item}><StackIcon technology={item} />{item}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="shell content-section">
          <header className="section-header"><h2>A little about me.</h2></header>
          <div className="about-intro">
            <Image src={profile.avatar} alt={`Portrait of ${profile.name}`} width={460} height={460} sizes="(max-width: 560px) 120px, 208px" />
            <div>
              {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              <blockquote><Books size={22} aria-hidden /><p>I like software that is boring in production. Queues that drain, containers that exit cleanly, and errors that tell you what to fix.</p></blockquote>
            </div>
          </div>
          <div className="about-notes">
            <section id="recognition">
              <h3><span className="section-icon" data-tone="yellow"><Trophy size={22} /></span> Recognition &amp; community</h3>
              <ul>
                {recognition.map(item => (
                  <li key={item.title}>
                    <h4>{item.link ? <a href={item.link} className="inline-link">{item.title} <ArrowUpRight size={14} /></a> : item.title}</h4>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section id="education">
              <h3><span className="section-icon" data-tone="lavender"><GraduationCap size={23} /></span> Education</h3>
              <ul>
                {education.map(item => (
                  <li key={item.school}><h4>{item.school}</h4><p>{item.degree}</p><p className="education-meta">{item.period} · {item.grade}</p></li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        <section id="contact" className="shell contact-section">
          <Image src="/ink/letter.svg" alt="" width={300} height={180} />
          <h2>Let’s work together.</h2>
          <p>I’m open to full-stack and backend roles, freelance builds, and conversations about distributed systems.</p>
          <div className="hero-ctas">
            <a href={`mailto:${profile.email}`} className="button button-primary"><EnvelopeSimple size={17} /> Email me</a>
            <CopyEmail email={profile.email} />
          </div>
          <a className="contact-address inline-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <ul aria-label="Other ways to connect" className="contact-links">
            {social.slice(0, 2).map(({ href, label, Icon }) => <li key={label}><a className="inline-link" href={href}><Icon size={17} /> {label}</a></li>)}
            <li><a className="inline-link" href={profile.resume}>Résumé <ArrowUpRight size={15} /></a></li>
          </ul>
        </section>
      </main>
      <footer className="shell site-footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div><a className="inline-link" href={profile.socials.x} aria-label="X"><XLogo size={16} /></a><a className="inline-link" href="#top">Back to top <ArrowUp size={15} /></a></div>
      </footer>
    </>
  );
}
