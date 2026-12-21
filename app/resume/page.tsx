import type { Metadata } from "next";
import Link from "next/link";
import "./resume.css";
import { ArrowLeft, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { currentEmployment, profile } from "@/data/content";
import { socialImage } from "@/lib/site";

const title = `Résumé · ${profile.name}`;
const description = `Experience, projects, skills, and education of ${profile.name}, ${profile.role} at ${currentEmployment.company}.`;

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume" },
  openGraph: { type: "profile", title, description, url: "/resume", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, creator: "@localhost400", images: [socialImage] },
};
const experience = [
  {
    company: currentEmployment.company,
    location: currentEmployment.location,
    roles: [
      {
        title: currentEmployment.role,
        period: currentEmployment.period,
        bullets: [
          "Engineered a workflow-based credit system with atomic reservations, deductions, and refunds and transaction logging, preventing duplicate charges.",
          "Enabled platform monetization by integrating Razorpay for credit purchases.",
          "Launched AI-powered multilingual captions for generated videos, using audio-text alignment for word-level sync and FFmpeg for dynamic subtitle rendering.",
          "Automated Docker image builds and deployments to AWS ECS through CI/CD pipelines on AWS CodeBuild.",
          "Built an automated email notification system for platform-wide events and real-time browser notifications for workflow execution status.",
        ],
      },
      {
        title: "Full-Stack Developer Intern",
        period: "Mar 2026–Aug 2026",
        bullets: [
          "Cut file transfer time by 40% by parallelizing AWS S3 uploads and downloads with multithreading.",
          "Created AI media workflows that automate video and audio generation using Gemini, ElevenLabs, and Fal AI.",
          "Expanded the video editor with script editing, media replacement, and video regeneration, and added unsaved-change detection to prevent lost work.",
          "Tech stack: Next.js, TypeScript, Python, FastAPI, MongoDB, AWS.",
        ],
      },
    ],
  },
  {
    company: "Roamio",
    location: "New Delhi, Remote",
    roles: [
      {
        title: "Front-End Development Intern",
        period: "Jul 2024–Oct 2024",
        bullets: [
          "Built the company’s core web platform from scratch using React.js, Redux, and Tailwind CSS.",
          "Added AI features with the Google Gemini API and integrated online payment processing.",
        ],
      },
    ],
  },
];

const projects = [
  {
    name: "AlgoQuest",
    description: "Code Submission Platform",
    url: "https://github.com/trishit78/algoquest",
    bullets: [
      "Architected code-evaluation microservices that run untrusted code in isolated Docker containers via Dockerode.",
      "Designed a fault-tolerant, async submission and evaluation pipeline with BullMQ.",
      "Powered a real-time leaderboard with Redis Sorted Sets, achieving O(log N) score updates and rank lookups.",
      "Developed the in-browser coding interface with Next.js and Tailwind CSS.",
    ],
  },
  {
    name: "Uber Clone",
    description: "On-Demand Ride Matching Platform",
    url: "https://github.com/trishit78/uber",
    bullets: [
      "Matched riders with nearby drivers through radius-based geospatial search using Redis GEO and geohashing.",
      "Streamed live locations and ride events over Socket.IO, with Redis-backed driver-socket mapping for reconnections.",
      "Delivered live tracking and routing with React and Google Maps, backed by JWT-secured Node.js/MongoDB.",
    ],
  },
  {
    name: "CodePair",
    description: "Real-Time Collaborative Platform",
    url: "https://github.com/trishit78/p2p-program",
    bullets: [
      "Engineered a collaborative code editor with conflict-free synchronization using Yjs CRDTs and Monaco Editor.",
      "Maintained real-time collaboration across dropped connections with auto-reconnecting WebSockets.",
      "Unified LiveKit WebRTC video calls and Judge0 code execution in a single Next.js interview dashboard.",
    ],
  },
];

const skills = [
  ["Languages", "C++ · Python · JavaScript · TypeScript"],
  ["Frameworks", "React.js · Next.js · Node.js · FastAPI · Redux · Tailwind CSS · ShadCN UI · Framer Motion"],
  ["Databases", "MongoDB · MySQL · Redis"],
  ["Messaging", "Kafka · BullMQ · Socket.IO"],
  ["Cloud & Tools", "AWS (S3, EC2, ECS, CodeBuild) · Docker · Prometheus · Grafana · Git · GitHub"],
];

const achievements = [
  "Won 2 tracks at an inter-college hackathon for excellence in web development and innovation.",
  "Placed 62nd in HackSquad, a team-based open-source contribution event.",
  "Served on the Tech Team of the CSE Students’ Chapter, maintaining the college website and building features for events and seminars.",
];

function BulletList({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-1 pl-5">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function Resume() {
  return (
    <main id="main" className="reading-width resume resume-cv">
      <div className="resume-actions">
        <Link href="/" className="inline-link"><ArrowLeft size={16} /> Portfolio</Link>
        <a className="button button-subtle" href={profile.resumePdf} download><DownloadSimple size={17} aria-hidden /> Download résumé</a>
      </div>
      <header>
        <h1>{profile.name}</h1>
        <p className="cv-contact">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p><a href={profile.socials.github}>GitHub</a> · <a href={profile.socials.linkedin}>LinkedIn</a></p>
      </header>
      <div className="cv-columns">
        <div>
          <section>
            <h2>Experience</h2>
            {experience.map(({ company, location, roles }) => (
              <article key={company}>
                <div className="cv-row"><h3>{company}</h3><p>{location}</p></div>
                {roles.map(({ title, period, bullets }) => (
                  <div key={title} className="cv-role">
                    <div className="cv-row"><h4>{title}</h4><p>{period}</p></div>
                    <BulletList items={bullets} />
                  </div>
                ))}
              </article>
            ))}
          </section>
          <section>
            <h2>Projects</h2>
            {projects.map(({ name, description, url, bullets }) => (
              <article key={name}>
                <div className="cv-row"><h3>{name} <span> | {description}</span></h3><a href={url} aria-label={`${name} on GitHub`}>[GitHub]</a></div>
                <BulletList items={bullets} />
              </article>
            ))}
          </section>
        </div>
        <div className="cv-sidebar">
          <section>
            <h2>Skills</h2>
            <dl>{skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}</dl>
          </section>
          <section>
            <h2>Achievements</h2>
            <BulletList items={achievements} />
          </section>
          <section>
            <h2>Education</h2>
            <article><h3>Academy of Technology</h3><p>B.Tech in CSE, MAKAUT</p><div className="cv-row"><p>CGPA: 7.34</p><span>2022–26</span></div></article>
            <article><h3>Higher Secondary Education</h3><div className="cv-row"><p>Percentage: 85.4%</p><span>2021</span></div></article>
            <article><h3>Secondary Education</h3><div className="cv-row"><p>Percentage: 87.14%</p><span>2019</span></div></article>
          </section>
        </div>
      </div>
    </main>
  );
}
