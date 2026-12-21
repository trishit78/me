import { projects } from "@/data/content";
import { DiagramReplay } from "./DiagramReplay";

export function SystemDiagram({ project: slug, wide = false }: { project: string; wide?: boolean }) {
  const project = projects.find(item => item.slug === slug);
  if (!project?.flow?.length) return null;

  return (
    <div className={wide ? "diagram-wrap doc-wide" : "diagram-wrap"}>
      <DiagramReplay label={`${project.name} request flow`} steps={project.flow} stores={project.stores} />
    </div>
  );
}
