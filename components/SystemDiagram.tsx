"use client";

import { useState, type CSSProperties } from "react";
import { ArrowClockwise, Database, GitBranch, Info } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/content";
import { useTrace } from "./useTrace";

type DiagramProject = Pick<Project, "slug" | "name" | "flow" | "stores" | "storeNotes">;

export function SystemDiagram({ project }: { project: DiagramProject }) {
  const [inspected, setInspected] = useState<number>();
  const { ref, available, run, replay } = useTrace();

  return (
    <figure className="trace system-trace" ref={ref} aria-labelledby={`${project.slug}-trace`} data-inspecting={inspected !== undefined} onKeyDown={event => { if (event.key === "Escape") setInspected(undefined); }}>
      <div className="trace-heading">
        <figcaption id={`${project.slug}-trace`}><GitBranch size={15} aria-hidden /> System architecture</figcaption>
        {available && (
          <button type="button" className="icon-button replay" aria-label={`Replay ${project.name} request flow`} title="Replay request flow" onClick={() => { setInspected(undefined); replay(); }}>
            <ArrowClockwise size={16} />
          </button>
        )}
      </div>
      <div className="system-body">
        <ol className="system-steps" key={run}>
          {project.flow.map((step, index) => {
            const connected = index > 0 && !step.parallel;
            const expanded = inspected === index;
            const id = `${project.slug}-step-${index}`;

            return (
              <li key={step.label} className="system-step" data-branch={step.parallel} style={{ "--step": index } as CSSProperties}>
                {connected && (
                  <svg aria-hidden="true" className="step-wire" viewBox="0 0 20 22">
                    <path d="M10 0v22" className="trace-wire" />
                    <path d="M7 9l3 3 3-3" className="trace-arrow" />
                    <path d="M10 0v22" pathLength="1" className="trace-packet" />
                  </svg>
                )}
                <span className="system-step-num" aria-hidden>{step.parallel ? <GitBranch size={13} /> : String(index + 1).padStart(2, "0")}</span>
                <button
                  className="system-node trace-node"
                  type="button"
                  onClick={() => setInspected(expanded ? undefined : index)}
                  aria-expanded={expanded}
                  aria-controls={id}
                >
                  <span className="system-node-label">{step.label}</span>
                  <span className="system-node-note">{step.note}</span>
                  <Info size={13} aria-hidden />
                </button>
                <p className="system-tooltip" id={id} hidden={!expanded}>
                  {step.detail ?? (step.parallel ? `Parallel service · ${step.note}` : `${connected ? project.flow[index - 1].label + " → " : "Entry point · "}${step.note}`)}
                </p>
              </li>
            );
          })}
        </ol>
        {project.stores.length > 0 && (
          <div className="system-stores">
            <p className="eyebrow">State &amp; storage</p>
            <ul>
              {project.stores.map(store => (
                <li key={store}>
                  <Database size={15} aria-hidden />
                  <span>{store}{project.storeNotes?.[store] && <small>{project.storeNotes[store]}</small>}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </figure>
  );
}
