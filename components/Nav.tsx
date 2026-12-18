"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react/dist/ssr";
import { ThemeToggle } from "./ThemeToggle";
import { profile, sections } from "@/data/content";

const links = [
  { id: sections.work, label: "Experience" },
  { id: sections.projects, label: "Projects" },
  { id: sections.stack, label: "Stack" },
  { id: sections.about, label: "About" },
  { id: sections.contact, label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string>(sections.top);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);
  const activeIndex = links.findIndex(link => link.id === active);

  useEffect(() => {
    const targets = [sections.top, ...links.map(link => link.id)]
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= viewport.scrollHeight - 3;
      const visible = targets.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * 0.32);
      setActive(atEnd ? sections.contact : (visible?.id ?? sections.top));
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 8);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const renderLinks = () => links.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => { if (mobile.current) mobile.current.open = false; }}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className="site-header" ref={header}>
      <nav className="shell site-nav" aria-label="Primary">
        <a className="wordmark" href={`#${sections.top}`} aria-label={`${profile.name}, back to top`}>
          <span className="monogram" aria-hidden>TB<span>.</span></span>
          <span>{profile.first} Bhowmik</span>
        </a>
        <div className="nav-desktop" data-active={activeIndex >= 0} style={{ "--nav-index": Math.max(0, activeIndex) } as CSSProperties}>
          <ul>{renderLinks()}</ul>
          <span className="nav-indicator" aria-hidden />
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a href={profile.resume} className="nav-resume">Résumé <ArrowUpRight size={14} /></a>
          <details
            ref={mobile}
            className="mobile-nav"
            onKeyDown={event => {
              if (event.key !== "Escape" || !mobile.current?.open) return;
              mobile.current.open = false;
              mobile.current.querySelector("summary")?.focus();
            }}
          >
            <summary className="icon-button" aria-label="Navigation menu"><List size={21} /><X size={21} /></summary>
            <ul>{renderLinks()}</ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
