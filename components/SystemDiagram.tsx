import type { CSSProperties } from "react";
import { ArrowRight, Database, GitBranch } from "@phosphor-icons/react/dist/ssr";
import { projects } from "@/data/content";
import { DiagramReplay } from "./DiagramReplay";

export function SystemDiagram({ project: slug, wide = false }: { project: string; wide?: boolean }) {
  const project = projects.find(item => item.slug === slug);
  if (!project?.flow?.length) return null;

  return (
    <div className={wide ? "diagram-wrap doc-wide" : "diagram-wrap"}>
      <DiagramReplay label={`${project.name} request flow`}>
        <ol className="diagram-flow">
          {project.flow.map((step, index) => (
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
        {!!project.stores?.length && (
          <div className="diagram-stores">
            <span><Database size={16} /> State &amp; storage</span>
            <ul>{project.stores.map(store => <li className="tag" data-tone="lavender" key={store}>{store}</li>)}</ul>
          </div>
        )}
      </DiagramReplay>
    </div>
  );
}
