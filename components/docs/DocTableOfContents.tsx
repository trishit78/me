"use client";

import { useEffect, useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import type { Heading } from "@/lib/mdx";

export function DocTableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string>();
  const rootLevel = Math.min(...headings.map(heading => heading.level));

  useEffect(() => {
    const elements = headings.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      const current = elements.findLast(element => element && element.getBoundingClientRect().top <= window.innerHeight * 0.29);
      setActive(current?.id ?? headings[0].id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headings]);

  function renderLinks() {
    return (
      <ol>
        {headings.map(heading => (
          <li key={heading.id} data-depth={heading.level - rootLevel}>
            <a href={`#${heading.id}`} title={heading.text} aria-current={active === heading.id ? "location" : undefined}>
              <span className="toc-tick" aria-hidden /><span className="toc-name">{heading.text}</span>
            </a>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <>
      <nav className="doc-toc" aria-label="On this page">
        <p>On this page</p>
        {renderLinks()}
      </nav>
      <details className="doc-toc-mobile">
        <summary>On this page <CaretDown size={15} /></summary>
        <nav aria-label="On this page">{renderLinks()}</nav>
      </details>
    </>
  );
}
