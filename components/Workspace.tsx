"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUpRight, Books, Briefcase, CaretDown, Code, EnvelopeSimple, GraduationCap, House, MapPin, Queue, Stack, Trophy, UserCircle, ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr";

const glyphs = {
  home: House,
  about: UserCircle,
  work: Briefcase,
  queue: Queue,
  pair: Code,
  api: ArrowsLeftRight,
  ride: MapPin,
  stack: Stack,
  recognition: Trophy,
  education: GraduationCap,
  contact: EnvelopeSimple,
};

export type WorkspacePage = {
  id: string;
  title: string;
  icon: keyof typeof glyphs;
  featured?: boolean;
  href: string;
  content: ReactNode;
};

export function Workspace({ pages }: { pages: WorkspacePage[] }) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const page = pages[index];

  function keyboard(event: KeyboardEvent) {
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % pages.length; break;
      case "ArrowUp": next = (index + pages.length - 1) % pages.length; break;
      case "Home": next = 0; break;
      case "End": next = pages.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setIndex(next);
    document.getElementById(`${id}-tab-${pages[next].id}`)?.focus();
  }

  return (
    <div className="workspace" aria-label="Interactive engineering notebook">
      <div className="workspace-aside">
        <div className="workspace-name"><span><Books size={18} weight="bold" /></span> Trishit’s Notebook</div>
        <div className="workspace-tabs" role="tablist" aria-label="Notebook pages" aria-orientation="vertical">
          {pages.map((item, itemIndex) => {
            const Icon = glyphs[item.icon];
            return (
              <div key={item.id} role="presentation">
                {item.featured && !pages[itemIndex - 1]?.featured && <p className="workspace-group">Projects</p>}
                <button
                  type="button"
                  role="tab"
                  id={`${id}-tab-${item.id}`}
                  aria-selected={itemIndex === index}
                  aria-controls={`${id}-panel-${item.id}`}
                  tabIndex={itemIndex === index ? 0 : -1}
                  onClick={() => setIndex(itemIndex)}
                  onKeyDown={keyboard}
                  data-featured={item.featured}
                >
                  <Icon size={17} aria-hidden /> {item.title}
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <div className="workspace-main">
        <div className="workspace-toolbar">
          <p><span>Notebook</span><span aria-hidden>/</span><strong>{page.title}</strong></p>
          <a href={page.href} className="inline-link">
            {page.href.startsWith("/projects/") ? "Read notes" : "Open section"} <ArrowUpRight size={14} />
          </a>
          <div className="workspace-picker">
            <select aria-label="Notebook page" value={index} onChange={event => setIndex(Number(event.target.value))}>
              {pages.map((item, itemIndex) => <option key={item.id} value={itemIndex}>{item.title}</option>)}
            </select>
            <CaretDown size={15} aria-hidden />
          </div>
        </div>
        {pages.map((item, itemIndex) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`${id}-panel-${item.id}`}
            aria-label={item.title}
            hidden={index !== itemIndex}
            tabIndex={0}
            className="workspace-panel"
          >
            {index === itemIndex && item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
