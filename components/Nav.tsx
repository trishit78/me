"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, GithubLogo, List, X } from "@phosphor-icons/react/dist/ssr";
import { profile, sections } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const update = () => header.current?.toggleAttribute("data-scrolled", window.scrollY > 4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const links = () => sections.map(({ id, title }) => (
    <li key={id}><a href={`#${id}`} onClick={() => { if (menu.current) menu.current.open = false; }}>{title}</a></li>
  ));

  return (
    <header className="site-header" ref={header}>
      <nav aria-label="Primary" className="shell nav-inner">
        <a href="#top" className="wordmark" aria-label={`${profile.name}, back to top`}>
          <Image src="/ink/mark.svg" alt="" width={38} height={38} />
          <span>{profile.name}</span>
        </a>
        <ul className="nav-links">{links()}</ul>
        <div className="nav-actions">
          <a href={profile.socials.github} className="icon-button nav-github" aria-label="GitHub" title="GitHub"><GithubLogo size={20} /></a>
          <ThemeToggle />
          <a className="button button-primary nav-resume" href={profile.resume}>Résumé <ArrowUpRight size={14} /></a>
          <details className="mobile-menu" ref={menu} onKeyDown={event => {
            if (event.key !== "Escape" || !menu.current?.open) return;
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          }}>
            <summary className="icon-button" aria-label="Navigation menu"><List size={22} /><X size={22} /></summary>
            <ul>{links()}</ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
