import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, CaretDown, EnvelopeSimple,
  GithubLogo, ImageSquare, LinkedinLogo, LockSimple, MapPin, XLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { LiveConsole } from "@/components/LiveConsole";
import { SystemDiagram } from "@/components/SystemDiagram";
import { StackIcon } from "@/components/StackIcon";
import { CopyEmail } from "@/components/CopyEmail";
import { education, experiences, featured, profile, recognition, sections, stack, workshop, type Project } from "@/data/content";

const socials = [
  { href: profile.socials.github, label: "GitHub", Icon: GithubLogo },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
  { href: profile.socials.x, label: "X", Icon: XLogo },
];

function ExternalLink({ href, children, className = "text-link", indicator = true }: {
  href: string;
  children: React.ReactNode;
  className?: string;
  indicator?: boolean;
}) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}{indicator && <ArrowUpRight size={15} aria-hidden />}</a>;
}

function SectionHeader({ title, children, label }: {
  title: string;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow section-label">{label}</p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </Reveal>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const { slug, name, flow, stores, storeNotes, preview } = project;
  const productPreview = preview && (
    <details className="project-preview" open={preview.lead || undefined}>
      <summary><ImageSquare size={17} /> Product preview <span className="sr-only">of {name}</span><CaretDown size={15} /></summary>
      <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(max-width: 760px) 95vw, 570px" />
    </details>
  );

  return (
    <>
      {preview?.lead && productPreview}
      <SystemDiagram project={{ slug, name, flow, stores, storeNotes }} />
      {!preview?.lead && productPreview}
    </>
  );
}

export default function Home() {
  const current = experiences.find(experience => experience.current);
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <section id={sections.top} className="shell hero" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-role">{profile.role}</p>
              <h1 id="hero-title">Trishit <em>Bhowmik</em></h1>
              <p className="hero-description">{profile.intro}</p>
              {current && <p className="hero-current">Currently building at <a href={`#${sections.work}`} className="underlined">{current.company}</a></p>}
              <div className="hero-actions">
                <a className="btn btn-primary" href={`#${sections.projects}`}>Selected work <ArrowDown size={16} weight="bold" /></a>
                <a className="btn btn-ghost" href={profile.resume}>View résumé <ArrowUpRight size={16} /></a>
              </div>
              <div className="hero-meta">
                <p className="eyebrow"><MapPin size={16} /> {profile.location}</p>
                <ul aria-label="Social and email links">
                  {socials.slice(0, 2).map(({ href, label, Icon }) => (
                    <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label={label} title={label}><Icon size={19} /></a></li>
                  ))}
                  <li><a href={`mailto:${profile.email}`} className="icon-button" aria-label="Email" title="Email"><EnvelopeSimple size={19} /></a></li>
                </ul>
              </div>
            </div>
            <LiveConsole flow={featured[0].flow} />
          </div>
        </section>

        <section id={sections.work} className="shell section split-section" tabIndex={-1}>
          <div className="sticky-heading">
            <SectionHeader label="Experience" title="Where I’ve worked." />
          </div>
          <ol className="timeline">
            {experiences.map((experience, index) => (
              <Reveal as="li" key={experience.company} delay={index * 60} className="timeline-entry">
                <article>
                  <div className="timeline-head">
                    <Image src={experience.logo} width={42} height={42} alt="" className="company-logo" />
                    <div>
                      <h3>{experience.company}</h3>
                      <p>{experience.role}</p>
                    </div>
                  </div>
                  <p className="timeline-time eyebrow">{experience.current && <span className="trace-dot" />} {experience.period}</p>
                  <p className="timeline-summary">{experience.summary}</p>
                  <ul className="tech-line" aria-label="Technologies and focus">
                    {experience.stack.map(item => <li key={item}>{item}</li>)}
                  </ul>
                  {experience.link && <ExternalLink href={experience.link}>View internship work</ExternalLink>}
                </article>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id={sections.projects} className="shell section projects-section" tabIndex={-1}>
          <SectionHeader label="Selected work" title="Systems I’ve built.">
            Code execution, real-time collaboration, and the services behind them.
          </SectionHeader>
          <div className="projects">
            {featured.map((project, index) => (
              <article className="project" key={project.slug} aria-labelledby={`${project.slug}-title`}>
                <Reveal className="project-copy">
                  <p className="eyebrow project-kind"><span>{String(index + 1).padStart(2, "0")}</span> {project.kind}</p>
                  <h3 id={`${project.slug}-title`}>{project.name}</h3>
                  <p className="project-headline">{project.headline}</p>
                  <p className="project-summary">{project.summary}</p>
                  <ul className="project-points" aria-label="Engineering decisions">
                    {project.points.map(point => (
                      <li key={point}><ArrowRight size={14} aria-hidden />{point}</li>
                    ))}
                  </ul>
                  <ul className="tech-line" aria-label="Technology stack">
                    {project.stack.map(item => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="project-actions">
                    {project.repo && <ExternalLink href={project.repo}><GithubLogo size={17} aria-hidden /> Source code<span className="sr-only"> for {project.name}</span></ExternalLink>}
                    {project.live && <ExternalLink href={project.live}>Live demo<span className="sr-only"> for {project.name}</span></ExternalLink>}
                    {!project.repo && <span className="project-private"><LockSimple size={15} /> Private repository. Walkthrough on request.</span>}
                  </div>
                </Reveal>
                <Reveal delay={60} className="project-visual">
                  <ProjectVisual project={project} />
                </Reveal>
              </article>
            ))}
          </div>

          <div className="workshop" aria-labelledby="workshop-title">
            <Reveal className="workshop-heading">
              <h3 id="workshop-title">Workshop</h3>
              <ExternalLink href={`${profile.socials.github}?tab=repositories`}>All repositories</ExternalLink>
            </Reveal>
            <ul className="archive">
              {workshop.map(project => (
                <li key={project.name} className="archive-row">
                  <h4>{project.name}</h4>
                  <p>{project.blurb}</p>
                  <ul className="tech-line" aria-label="Technologies">
                    {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="archive-links">
                    {project.repo && <ExternalLink href={project.repo} className="icon-button" indicator={false}><GithubLogo size={17} /><span className="sr-only">{project.name} source code</span></ExternalLink>}
                    {project.live && <ExternalLink href={project.live} className="icon-button"><span className="sr-only">{project.name} live demo</span></ExternalLink>}
                    {!project.repo && !project.live && <span className="icon-button archive-private" title="Private repository"><LockSimple size={16} /><span className="sr-only">Private repository</span></span>}
                  </div>
                  {project.preview && (
                    <details className="archive-preview">
                      <summary>Preview <CaretDown size={14} /></summary>
                      <Image {...project.preview} alt={project.preview.alt} />
                    </details>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id={sections.stack} className="shell section split-section" tabIndex={-1}>
          <SectionHeader label="Stack" title="What I build with.">
            TypeScript for most projects, Go for storage experiments, and Redis for queues and real-time state.
          </SectionHeader>
          <dl className="stack-list">
            {stack.map(group => (
              <div className="stack-row" key={group.group}>
                <dt className="eyebrow">{group.group}</dt>
                <dd>
                  <ul>
                    {group.items.map(item => <li key={item}><StackIcon technology={item} />{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id={sections.about} className="shell section about" tabIndex={-1}>
          <SectionHeader label="About" title="A little about me." />
          <div className="about-grid">
            <Reveal className="about-bio">
              <figure>
                <Image src={profile.avatar} alt={`Portrait of ${profile.name}`} width={460} height={460} sizes="(max-width: 599px) 160px, 224px" />
                <figcaption className="eyebrow">{profile.location}</figcaption>
              </figure>
              <div>{profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </Reveal>
            <Reveal className="about-notes" delay={60}>
              <h3 className="eyebrow">Recognition &amp; community</h3>
              <ul className="about-list">
                {recognition.map(item => (
                  <li key={item.title}>
                    <h4>{item.link ? <ExternalLink href={item.link}>{item.title}</ExternalLink> : item.title}</h4>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="education">
              <h3 className="eyebrow">Education</h3>
              <ul>
                {education.map(item => (
                  <li key={item.school}>
                    <h4>{item.school}</h4>
                    <p>{item.degree}</p>
                    <p className="eyebrow">{item.period} · {item.grade}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id={sections.contact} className="contact" tabIndex={-1}>
          <div className="shell contact-inner">
            <Reveal>
              <p className="eyebrow section-label">Contact</p>
              <h2>Let’s build <em>something.</em></h2>
              <p className="section-intro">I’m open to backend and full-stack roles, freelance projects, and conversations about distributed systems.</p>
              <div className="contact-email">
                <a href={`mailto:${profile.email}`} className="underlined">{profile.email}</a>
                <CopyEmail email={profile.email} />
              </div>
            </Reveal>
            <ul className="contact-socials">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}><ExternalLink href={href}><Icon size={18} aria-hidden /> {label}</ExternalLink></li>
              ))}
              <li><a href={profile.resume} className="text-link">Résumé <ArrowUpRight size={15} /></a></li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href={`#${sections.top}`} className="text-link">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}
