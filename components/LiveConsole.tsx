import Image from "next/image";
import { ArrowDownRight, BookOpenText, Briefcase, EnvelopeSimple, GraduationCap, MapPin, Stack, Trophy, UserCircle } from "@phosphor-icons/react/dist/ssr";
import { education, experiences, profile, projects, recognition, stack } from "@/data/content";
import { documentHref } from "@/lib/projects";
import { ProjectIcon, Tags } from "./ProjectVisuals";
import { SystemDiagram } from "./SystemDiagram";
import { Workspace, type WorkspacePage } from "./Workspace";

const highlights = [
  { slug: "algoquest", icon: "queue" },
  { slug: "rideflow", icon: "ride" },
  { slug: "codepair", icon: "pair" },
  { slug: "api-box", icon: "api" },
] as const;

export function LiveConsole({ documented }: { documented: string[] }) {
  const pages: WorkspacePage[] = [
    {
      id: "home", title: "Home", icon: "home", href: "#top",
      content: (
        <div className="notebook-home">
          <div className="notebook-intro">
            <span className="section-icon notebook-icon" data-tone="blue"><BookOpenText size={24} aria-hidden /></span>
            <h2>Engineering notebook.</h2>
            <p>A collection of the systems I build, the tools I use, and what I learn along the way.</p>
            <dl>
              <div><dt><Briefcase size={16} /> Currently</dt><dd><span className="tag" data-tone="green">{experiences.find(item => item.current)?.company}</span></dd></div>
              <div><dt><MapPin size={16} /> Based in</dt><dd>{profile.location}</dd></div>
            </dl>
            <a href="#projects" className="inline-link notebook-start">Explore the projects <ArrowDownRight size={16} /></a>
          </div>
          <Image className="notebook-art" src="/ink/desk.svg" alt="" width={360} height={300} sizes="(max-width: 600px) 60vw, 330px" />
        </div>
      ),
    },
    {
      id: "about", title: "About me", icon: "about", href: "#about",
      content: <><UserCircle size={34} /><h2>About me</h2>{profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</>,
    },
    {
      id: "work", title: "Experience", icon: "work", href: "#work",
      content: <><Briefcase size={32} /><h2>Experience</h2>{experiences.map(item => <div className="notebook-line" key={item.company}><strong>{item.company} · {item.role}</strong><p>{item.period}</p></div>)}</>,
    },
    ...highlights.flatMap(({ slug, icon }) => {
      const project = projects.find(item => item.slug === slug);
      if (!project) return [];
      return [{
        id: slug, title: project.name, icon, featured: true,
        href: documented.includes(slug) ? documentHref(slug) : `#project-${slug}`,
        content: (
          <>
            <ProjectIcon cover={project.cover} size={24} />
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <Tags items={project.stack} />
            {project.flow ? <SystemDiagram project={slug} /> : <div className="notebook-line"><strong>Client features</strong><p>Workspaces, collections, and the Monaco request editor.</p></div>}
          </>
        ),
      }];
    }),
    {
      id: "stack", title: "Tech Stack", icon: "stack", href: "#stack",
      content: <><Stack size={32} /><h2>Tech Stack</h2>{stack.map(group => <p key={group.group}><strong>{group.group}</strong> · {group.items.join(", ")}</p>)}</>,
    },
    {
      id: "recognition", title: "Recognition", icon: "recognition", href: "#recognition",
      content: <><Trophy size={32} /><h2>Recognition</h2>{recognition.map(item => <div key={item.title} className="notebook-line"><strong>{item.title}</strong><p>{item.detail}</p></div>)}</>,
    },
    {
      id: "education", title: "Education", icon: "education", href: "#education",
      content: <><GraduationCap size={32} /><h2>Education</h2>{education.map(item => <div className="notebook-line" key={item.school}><strong>{item.school}</strong><p>{item.degree} · {item.period}</p></div>)}</>,
    },
    {
      id: "contact", title: "Contact", icon: "contact", href: "#contact",
      content: <><EnvelopeSimple size={32} /><h2>Let’s work together.</h2><p><a className="inline-link" href={`mailto:${profile.email}`}>{profile.email}</a></p></>,
    },
  ];

  return <div className="workspace-stage"><Workspace pages={pages} /></div>;
}
