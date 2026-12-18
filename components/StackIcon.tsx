import { Cloud, Code, GitBranch, Plugs, Queue } from "@phosphor-icons/react/dist/ssr";
import {
  siCplusplus, siDocker, siExpress, siGithubactions, siGo, siGrafana, siJavascript,
  siMongodb, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPrometheus,
  siPython, siReact, siRedis, siSocketdotio, siTailwindcss, siTimescale, siTrpc,
  siTypescript, siVercel, type SimpleIcon,
} from "simple-icons";

const logos: Record<string, SimpleIcon> = {
  TypeScript: siTypescript, JavaScript: siJavascript, Go: siGo, "C++": siCplusplus, Python: siPython,
  "Node.js": siNodedotjs, Express: siExpress, "Socket.io": siSocketdotio, Prisma: siPrisma, tRPC: siTrpc,
  PostgreSQL: siPostgresql, TimescaleDB: siTimescale, MongoDB: siMongodb, MySQL: siMysql, Redis: siRedis,
  Docker: siDocker, Prometheus: siPrometheus, Grafana: siGrafana, "GitHub Actions": siGithubactions, Vercel: siVercel,
  React: siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss,
};
const fallbacks: Record<string, typeof Code> = { AWS: Cloud, BullMQ: Queue, ReactFlow: GitBranch, WebSockets: Plugs };

export function StackIcon({ technology }: { technology: string }) {
  const icon = logos[technology];
  if (!icon) {
    const Icon = fallbacks[technology] ?? Code;
    return <Icon size={17} aria-hidden />;
  }
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg>;
}
