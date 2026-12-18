"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowClockwise } from "@phosphor-icons/react/dist/ssr";

export function DiagramReplay({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const caption = useId();
  const [enabled, setEnabled] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const diagram = ref.current;
    if (!diagram || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!motion.matches);
    const observer = new IntersectionObserver(([entry]) => diagram.dataset.visible = String(entry.isIntersecting));
    observer.observe(diagram);
    motion.addEventListener("change", sync);
    sync();

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <figure className="system-diagram" ref={ref} aria-labelledby={caption}>
      <div className="diagram-top">
        <figcaption id={caption}>{label}</figcaption>
        {enabled && <button className="icon-button" type="button" aria-label={`Replay ${label.toLowerCase()}`} title="Replay flow" onClick={() => setRun(value => value + 1)}><ArrowClockwise size={17} /></button>}
      </div>
      <div key={run} className="diagram-body">{children}</div>
    </figure>
  );
}
