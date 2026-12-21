"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ArrowClockwise, ArrowRight, Database, GitBranch } from "@phosphor-icons/react/dist/ssr";
import type { FlowStep } from "@/data/content";

export function DiagramReplay({ label, steps, stores }: { label: string; steps: FlowStep[]; stores?: string[] }) {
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
      <div key={run} className="diagram-body">
        <ol className="diagram-flow">
          {steps.map((step, index) => (
            <li className="flow-cell" key={step.label} data-parallel={step.parallel} style={{ "--step": index } as CSSProperties}>
              {index > 0 && !step.parallel && <span className="flow-connector" aria-hidden><ArrowRight size={15} /></span>}
              <div className="flow-card">
                <span className="flow-number" aria-hidden>{step.parallel ? <GitBranch size={13} /> : String(index + 1).padStart(2, "0")}</span>
                <strong>{step.label}</strong>
                <code>{step.note}</code>
                {step.parallel && <span className="sr-only">Parallel service</span>}
              </div>
            </li>
          ))}
        </ol>
        {!!stores?.length && (
          <div className="diagram-stores">
            <span><Database size={16} /> State &amp; storage</span>
            <ul>{stores.map(store => <li className="tag" data-tone="lavender" key={store}>{store}</li>)}</ul>
          </div>
        )}
      </div>
    </figure>
  );
}
