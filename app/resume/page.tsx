import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { education, experiences, featured, profile, recognition, stack } from "@/data/content";
import { PrintResume } from "./PrintResume";

export const metadata = { title: "Résumé" };

export default function Resume() {
  return (
    <main id="main" className="shell resume" tabIndex={-1}>
      <div className="resume-actions">
        <Link href="/" className="text-link"><ArrowLeft size={16} /> Portfolio</Link>
        <PrintResume />
      </div>
      <header>
        <p className="eyebrow">{profile.role}</p>
        <h1>{profile.name}</h1>
        <p>{profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p><a href={profile.socials.github}>GitHub</a> · <a href={profile.socials.linkedin}>LinkedIn</a></p>
      </header>
      <section aria-labelledby="resume-work">
        <h2 id="resume-work">Experience</h2>
        {experiences.map(item => (
          <article key={item.company}>
            <h3>{item.company} <span>· {item.role}</span></h3>
            <p className="eyebrow">{item.period}</p>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>
      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">Selected projects</h2>
        {featured.slice(0, 3).map(item => (
          <article key={item.slug}>
            <h3>{item.repo ? <a href={item.repo}>{item.name}</a> : item.name} <span>· {item.kind}</span></h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>
      <section aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <h3>{education[0].school}</h3>
        <p>{education[0].degree} · {education[0].period} · {education[0].grade}</p>
      </section>
      <section aria-labelledby="resume-recognition">
        <h2 id="resume-recognition">Open source &amp; recognition</h2>
        <ul>{recognition.map(item => <li key={item.title}>{item.link ? <a href={item.link}>{item.title}</a> : item.title} · {item.detail}</li>)}</ul>
      </section>
      <section aria-labelledby="resume-stack">
        <h2 id="resume-stack">Technologies</h2>
        <dl>{stack.map(group => <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(", ")}</dd></div>)}</dl>
      </section>
    </main>
  );
}
