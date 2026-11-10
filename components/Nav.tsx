"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight as ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  // Pill background appears after the first scroll.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const sections = ["#top", ...links.map((l) => l.href), "#contact"]
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6">
        <nav
          aria-label="Primary"
          className="relative flex items-center justify-between rounded-full px-3 py-2"
        >
          <div
            aria-hidden
            className={`absolute inset-0 rounded-full border border-line/70 bg-[var(--nav-bg)] shadow-[0_4px_24px_#0000000f] backdrop-blur-md transition-opacity duration-300 ease-out-soft ${
              scrolled || open ? "opacity-100" : "opacity-0"
            }`}
          />

          <a href="#top" className="relative flex items-center gap-2 pl-2" aria-label="Back to top">
            <span className="grid size-7 place-items-center rounded-full bg-foreground font-serif text-sm text-background">
              t
            </span>
            <span className="text-base tracking-tight">{profile.first}</span>
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? "location" : undefined}
                  className={`relative block py-2 transition-colors duration-300 ease-out-soft hover:text-foreground ${
                    active === l.href ? "text-foreground" : "text-muted"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-[opacity,transform] duration-500 ease-out-soft ${
                      active === l.href ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="relative flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="btn btn-primary btn-sm hidden lg:inline-flex">
              Get in touch
            </a>
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-px w-4 bg-foreground transition-transform duration-500 ease-out-soft ${
                    open ? "top-1.5 rotate-45" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-foreground transition-transform duration-500 ease-out-soft ${
                    open ? "top-1.5 -rotate-45" : "top-2.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className={`fixed inset-0 -z-10 bg-background/95 backdrop-blur-xl transition-opacity duration-500 ease-out-soft lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-6">
          {[...links, { href: "#contact", label: "Contact" }].map((l, i) => (
            <li
              key={l.href}
              className="menu-link"
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" } as CSSProperties}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="heading-2 flex items-center justify-between py-2 text-4xl"
              >
                {l.label}
                <ArrowUpRightIcon size={24} className="text-subtle" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
