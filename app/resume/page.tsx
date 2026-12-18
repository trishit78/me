import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { education, experiences, featured, profile, recognition, stack } from "@/data/content";
import { PrintResume } from "./PrintResume";

export const metadata = { title: "Résumé" };

export default function Resume() {
  return (
    <main id="main" className="reading-width resume">
      <div className="resume-actions"><Link href="/" className="inline-link"><ArrowLeft size={16} /> Portfolio</Link><PrintResume /></div>
      <header>
        <p>{profile.role}</p>
        <h1>{profile.name}</h1>
        <p>{profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p><a href={profile.socials.github}>GitHub</a> · <a href={profile.socials.linkedin}>LinkedIn</a></p>
      </header>
      <section><h2>Experience</h2>{experiences.map(item => <article key={item.company}><h3>{item.company} · {item.role}</h3><p>{item.period}</p><p>{item.summary}</p></article>)}</section>
      <section><h2>Selected work</h2>{featured.slice(0, 3).map(item => <article key={item.slug}><h3>{item.repo ? <a href={item.repo}>{item.name}</a> : item.name}</h3><p>{item.summary}</p></article>)}</section>
      <section><h2>Education</h2><p>{education[0].school} · {education[0].degree} · {education[0].period} · {education[0].grade}</p></section>
      <section><h2>Recognition &amp; community</h2><ul>{recognition.map(item => <li key={item.title}>{item.title} · {item.detail}</li>)}</ul></section>
      <section><h2>Technologies</h2><dl>{stack.map(group => <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(", ")}</dd></div>)}</dl></section>
    </main>
  );
}
