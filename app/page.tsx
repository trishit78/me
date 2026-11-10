import Image from "next/image";
import {
  ArrowRight as ArrowRightIcon,
  ArrowUpRight as ArrowUpRightIcon,
  Check as CheckIcon,
  EnvelopeSimple as EnvelopeSimpleIcon,
  GithubLogo as GithubLogoIcon,
  LinkedinLogo as LinkedinLogoIcon,
  LockSimple as LockSimpleIcon,
  MapPin as MapPinIcon,
  XLogo as XLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { LiveConsole } from "@/components/LiveConsole";
import { SystemDiagram } from "@/components/SystemDiagram";
import { TaglineReveal } from "@/components/TaglineReveal";
import { CopyEmail } from "@/components/CopyEmail";
import {
  education,
  experiences,
  featured,
  profile,
  recognition,
  stack,
  workshop,
} from "@/data/content";

const socials = [
  { href: profile.socials.github, label: "GitHub", Icon: GithubLogoIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedinLogoIcon },
  { href: profile.socials.x, label: "X", Icon: XLogoIcon },
];

function SectionHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <Reveal className="max-w-[680px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading-2 mt-4 text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main id="main">
        {/* ---------------- Hero ---------------- */}
        <section id="top" className="relative mx-auto max-w-6xl px-4 pt-32 pb-24 md:px-6 md:pt-40">
          <div className="mx-auto max-w-[680px] text-center">
            <Reveal>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-card/70 py-1 pr-4 pl-1 text-sm text-muted shadow-[var(--shadow-card)] backdrop-blur transition-colors duration-300 ease-out-soft hover:text-foreground"
              >
                <Image
                  src={profile.avatar}
                  alt=""
                  width={28}
                  height={28}
                  priority
                  className="size-7 rounded-full bg-surface object-cover"
                />
                Now building AI products at Kreatr AI
                <ArrowRightIcon
                  size={14}
                  className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
                />
              </a>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="heading-1 text-hero-gradient mt-8 text-5xl sm:text-6xl md:text-7xl">
                Backend systems that stay calm under load.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mx-auto mt-6 max-w-[560px] text-lg leading-relaxed text-muted">
                I&apos;m Trishit, a full stack engineer in Kolkata. I design queues, sandboxes
                and realtime services, then ship the interface that sits on top of them.
              </p>
            </Reveal>

            <Reveal delay={240} className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="#projects" className="btn btn-primary">
                See selected work
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <EnvelopeSimpleIcon size={16} />
                Email me
              </a>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-subtle">
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon size={14} />
                  {profile.location}
                </span>
                <span aria-hidden>·</span>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-1 hover:text-foreground"
                >
                  <GithubLogoIcon size={14} />
                  124 public repositories
                </a>
              </p>
            </Reveal>
          </div>

          <Reveal delay={400} className="mx-auto mt-16 max-w-3xl">
            <LiveConsole />
          </Reveal>
        </section>

        {/* ---------------- Experience ---------------- */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-24 md:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeader
                eyebrow="Experience"
                title="Where I’ve shipped."
                intro="Startups where I owned features from the database up to the button you click."
              />
            </div>

            <ol className="space-y-4">
              {experiences.map((exp, i) => (
                <Reveal as="li" key={exp.company} delay={i * 80}>
                  <article className="card rounded-2xl p-6 transition-transform duration-500 ease-out-soft hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        width={48}
                        height={48}
                        className="size-12 shrink-0 rounded-xl border border-line object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="heading-3 text-2xl">{exp.company}</h3>
                          <p className="flex items-center gap-2 font-mono text-xs text-subtle tabular">
                            {exp.current && <span className="status-dot" aria-hidden />}
                            {exp.period}
                          </p>
                        </div>
                        <p className="mt-1 text-sm text-muted">{exp.role}</p>
                        <p className="mt-4 leading-relaxed text-foreground/85">{exp.summary}</p>
                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link mt-4 inline-flex items-center gap-1 text-sm text-accent-ink"
                          >
                            View internship work
                            <ArrowUpRightIcon size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Projects ---------------- */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-24 md:px-6">
          <SectionHeader
            eyebrow="Selected work"
            title="Systems I’ve designed end to end."
            intro="Each one started as a question about how something works at scale. The diagrams show the path a single request takes."
          />

          <div className="mt-16 space-y-24 md:space-y-32">
            {featured.map((p, i) => (
              <article
                key={p.slug}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                aria-labelledby={`${p.slug}-title`}
              >
                <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="eyebrow tabular">
                    {String(i + 1).padStart(2, "0")} · {p.kind}
                  </p>
                  <h3 id={`${p.slug}-title`} className="heading-2 mt-4 text-3xl sm:text-4xl">
                    {p.headline}
                  </h3>
                  <p className="mt-2 text-sm text-subtle">{p.name}</p>
                  <p className="mt-6 leading-relaxed text-muted">{p.summary}</p>

                  <ul className="mt-6 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-6">
                        <CheckIcon size={16} weight="bold" className="mt-1 shrink-0 text-accent" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full bg-surface px-3 py-1 font-mono text-xs text-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        Open live demo
                        <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                    {p.repo ? (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <GithubLogoIcon size={16} />
                        Read the code
                      </a>
                    ) : (
                      <p className="inline-flex items-center gap-2 text-sm text-subtle">
                        <LockSimpleIcon size={14} />
                        Private repository, walkthrough on request
                      </p>
                    )}
                  </div>
                </Reveal>

                <Reveal delay={120} className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <SystemDiagram project={p} />
                </Reveal>
              </article>
            ))}
          </div>

          {/* Workshop */}
          <div className="mt-32">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Workshop</p>
                <h3 className="heading-2 mt-4 text-3xl sm:text-4xl">Smaller builds and experiments.</h3>
              </div>
              <a
                href={`${profile.socials.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
              >
                Browse all repositories
                <ArrowUpRightIcon size={14} />
              </a>
            </Reveal>

            <Reveal delay={80} className="card mt-10 overflow-hidden rounded-2xl">
              <ul className="grid md:grid-cols-2">
                {workshop.map((w, i) => {
                  const href = w.live ?? w.repo;
                  const inner = (
                    <>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{w.name}</span>
                          {!href && <LockSimpleIcon size={12} className="text-subtle" aria-label="Private" />}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{w.blurb}</p>
                        <p className="mt-3 font-mono text-xs text-subtle">{w.tags.join("  ·  ")}</p>
                      </div>
                      {href && (
                        <ArrowUpRightIcon
                          size={16}
                          className="mt-1 shrink-0 text-subtle transition-[transform,color] duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        />
                      )}
                    </>
                  );
                  const cls = `group flex gap-4 p-6 transition-colors duration-300 ease-out-soft ${
                    href ? "hover:bg-surface" : ""
                  }`;
                  return (
                    <li
                      key={w.name}
                      className={`border-line ${i > 0 ? "border-t" : ""} ${
                        i === 1 ? "md:border-t-0" : ""
                      } ${i % 2 === 1 ? "md:border-l" : ""}`}
                    >
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {inner}
                        </a>
                      ) : (
                        <div className={cls}>{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Tagline ---------------- */}
        <section aria-label="Philosophy" className="mx-auto max-w-6xl px-4 py-32 md:px-6 md:py-48">
          <div className="mx-auto max-w-[680px]">
            <TaglineReveal
              lines={[
                "I like software that is boring in production.",
                "Queues that drain, containers that exit cleanly, and errors that tell you what to fix.",
              ]}
            />
          </div>
        </section>

        {/* ---------------- Stack ---------------- */}
        <section id="stack" className="mx-auto max-w-6xl px-4 py-24 md:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <SectionHeader
              eyebrow="Toolbox"
              title="What I reach for."
              intro="TypeScript for most things, Go when I want to get close to the metal, and Redis more often than I should admit."
            />
            <Reveal delay={80}>
              <dl className="card divide-y divide-line rounded-2xl">
                {stack.map((g) => (
                  <div key={g.group} className="grid gap-2 p-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                    <dt className="eyebrow pt-1">{g.group}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <span
                          key={it}
                          className="rounded-full border border-line px-3 py-1 text-sm text-foreground/85"
                        >
                          {it}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-24 md:px-6">
          <SectionHeader eyebrow="About" title="A little more about me." />

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <Reveal className="card overflow-hidden rounded-3xl p-2 lg:col-span-7">
              <div className="flex h-full flex-col gap-6 rounded-2xl bg-surface p-6 sm:flex-row sm:p-8">
                <Image
                  src={profile.avatar}
                  alt="Portrait of Trishit Bhowmik"
                  width={160}
                  height={160}
                  className="size-32 shrink-0 rounded-2xl bg-card object-cover sm:size-40 dark:brightness-[0.85]"
                />
                <div className="space-y-4 leading-relaxed text-muted">
                  <p>
                    <span className="text-foreground">
                      I enjoy turning messy ideas into reliable products,
                    </span>{" "}
                    and occasionally breaking things just to understand them better. Most of my
                    projects start with a question like “how does a judge run code safely?” and end
                    with a working system I can point at.
                  </p>
                  <p>
                    Off the keyboard I lift, ride motorbikes, dive under the sea and collect stories
                    worth telling.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="card rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <p className="eyebrow">Recognition</p>
              <ul className="mt-6 space-y-6">
                {recognition.map((r) => (
                  <li key={r.title}>
                    {r.link ? (
                      <a
                        href={r.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link inline-flex items-center gap-1 font-medium"
                      >
                        {r.title}
                        <ArrowUpRightIcon size={14} className="text-subtle" />
                      </a>
                    ) : (
                      <p className="font-medium">{r.title}</p>
                    )}
                    <p className="mt-1 text-sm text-muted">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="card rounded-3xl p-6 sm:p-8 lg:col-span-12">
              <p className="eyebrow">Education</p>
              <ol className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr_1fr]">
                {education.map((e, i) => (
                  <li key={e.school} className={i === 0 ? "" : "md:pl-6"}>
                    <p className="heading-3 text-xl">{e.school}</p>
                    <p className="mt-1 text-sm text-muted">{e.degree}</p>
                    <p className="mt-3 font-mono text-xs text-subtle tabular">
                      {e.period} · {e.grade}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-24 md:px-6 md:py-32">
          <Reveal className="card rounded-3xl p-2">
            <div className="rounded-2xl bg-surface px-6 py-16 text-center sm:px-12 md:py-24">
              <p className="eyebrow">Contact</p>
              <h2 className="heading-1 mx-auto mt-6 max-w-[680px] text-4xl sm:text-5xl md:text-6xl">
                Have something that needs to hold up?
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] text-lg leading-relaxed text-muted">
                I&apos;m open to full stack and backend roles, freelance builds, and good
                conversations about distributed systems.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <EnvelopeSimpleIcon size={16} />
                  Email Trishit
                </a>
                <CopyEmail email={profile.email} />
              </div>
              <ul className="mt-10 flex items-center justify-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full text-muted transition-colors duration-300 ease-out-soft hover:bg-card hover:text-foreground"
                    >
                      <Icon size={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <div className="hairline" />
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-sm text-subtle sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name}. Set in Fraunces and Lexend.</p>
          <div className="flex items-center gap-6">
            {socials.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link hover:text-foreground"
              >
                {label}
              </a>
            ))}
            <a href="#top" className="link hover:text-foreground">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
