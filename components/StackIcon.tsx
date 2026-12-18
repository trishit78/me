import type { CSSProperties } from "react";
import { Code, GitBranch, Plugs, Queue } from "@phosphor-icons/react/dist/ssr";
import {
  siCplusplus, siDocker, siExpress, siGithubactions, siGo, siGrafana, siJavascript,
  siMongodb, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPrometheus,
  siPython, siReact, siRedis, siSocketdotio, siTailwindcss, siTimescale, siTrpc,
  siTypescript, siVercel, type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  "C++": siCplusplus,
  Docker: siDocker,
  Express: siExpress,
  "GitHub Actions": siGithubactions,
  Go: siGo,
  Grafana: siGrafana,
  JavaScript: siJavascript,
  MongoDB: siMongodb,
  MySQL: siMysql,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Prometheus: siPrometheus,
  Python: siPython,
  React: siReact,
  Redis: siRedis,
  "Socket.io": siSocketdotio,
  "Tailwind CSS": siTailwindcss,
  TimescaleDB: siTimescale,
  tRPC: siTrpc,
  TypeScript: siTypescript,
  Vercel: siVercel,
};

const fallbackIcons: Record<string, typeof Code> = {
  BullMQ: Queue,
  ReactFlow: GitBranch,
  WebSockets: Plugs,
};

export function StackIcon({ technology }: { technology: string }) {
  const icon = icons[technology];
  if (!icon) {
    const Fallback = fallbackIcons[technology] ?? Code;
    return <Fallback size={17} aria-hidden />;
  }

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="stack-icon" style={{ "--brand": `#${icon.hex}` } as CSSProperties}>
      <path d={icon.path} />
    </svg>
  );
}
