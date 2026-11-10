"use client";

import { useEffect, useState } from "react";

type Line = { t: string; tag: string; msg: string; tone?: "ok" | "accent" | "muted" };

const LINES: Line[] = [
  { t: "14:02:07.118", tag: "api", msg: "POST /submissions  202  17ms", tone: "muted" },
  { t: "14:02:07.121", tag: "queue", msg: "enqueued evaluate#4821", tone: "muted" },
  { t: "14:02:07.164", tag: "worker", msg: "picked job 4821  attempt 1", tone: "muted" },
  { t: "14:02:07.402", tag: "docker", msg: "run node:20  --network none  256m", tone: "accent" },
  { t: "14:02:08.937", tag: "judge", msg: "13/13 test cases passed", tone: "ok" },
  { t: "14:02:08.941", tag: "redis", msg: "zadd leaderboard 1430 trishit", tone: "muted" },
  { t: "14:02:08.953", tag: "ws", msg: "pushed verdict to 3 clients", tone: "muted" },
];

export function LiveConsole() {
  const [count, setCount] = useState(LINES.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    let n = 0;
    const id = window.setInterval(() => {
      n = n >= LINES.length + 4 ? 0 : n + 1;
      setCount(Math.min(n, LINES.length));
    }, 650);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="card overflow-hidden rounded-2xl text-left">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <p className="font-mono text-xs text-subtle">algoquest · evaluator.log</p>
        <span className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="status-dot" aria-hidden />
          live
        </span>
      </div>
      <ol
        className="min-h-[236px] space-y-2 px-4 py-4 font-mono text-[12.5px] leading-5 sm:text-[13px]"
        aria-label="Example log of a code submission moving through the AlgoQuest pipeline"
      >
        {LINES.slice(0, count).map((l) => (
          <li key={l.t} className="console-line flex gap-3 whitespace-nowrap">
            <span className="hidden text-subtle tabular sm:inline">{l.t}</span>
            <span className="w-12 shrink-0 text-subtle">{l.tag}</span>
            <span
              className={`truncate ${
                l.tone === "ok"
                  ? "text-ok"
                  : l.tone === "accent"
                    ? "text-accent-ink"
                    : "text-foreground/80"
              }`}
            >
              {l.msg}
            </span>
          </li>
        ))}
        {count < LINES.length && (
          <li className="flex gap-3" aria-hidden>
            <span className="inline-block h-4 w-2 animate-pulse bg-foreground/50" />
          </li>
        )}
      </ol>
    </div>
  );
}
