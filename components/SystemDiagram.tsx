import type { Project } from "@/data/content";

/** A small HTML rendered architecture view: steps joined by a travelling pulse. */
export function SystemDiagram({ project }: { project: Project }) {
  return (
    <figure
      className="card rounded-3xl p-2"
      aria-label={`${project.name} request flow: ${project.flow.map((s) => s.label).join(", then ")}`}
    >
      <div className="rounded-2xl bg-surface p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-subtle">{project.slug} / request flow</p>
          <span className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="status-dot" aria-hidden />
            healthy
          </span>
        </div>

        <ol>
          {project.flow.map((step, i) => (
            <li key={step.label}>
              {i > 0 && (
                <div
                  className="flow-line"
                  aria-hidden
                  style={{ ["--d" as string]: `${i * 0.35}s` }}
                />
              )}
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-card font-mono text-xs text-muted tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl border border-line bg-card px-3 py-2">
                  <span className="truncate font-mono text-[13px] text-foreground">{step.label}</span>
                  <span className="hidden shrink-0 font-mono text-xs text-subtle sm:inline">
                    {step.note}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-1">Stores</span>
          {project.stores.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-muted"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
