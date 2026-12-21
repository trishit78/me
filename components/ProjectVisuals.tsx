import Image from "next/image";
import { ArrowsLeftRight, Code, Database, FileCode, FileText, GitBranch, MapPin, PaperPlaneTilt, Queue } from "@phosphor-icons/react/dist/ssr";
import type { Cover } from "@/data/content";

const glyphs = {
  queue: Queue,
  pair: Code,
  flight: PaperPlaneTilt,
  ride: MapPin,
  workflow: GitBranch,
  storage: Database,
  api: ArrowsLeftRight,
};

export function ProjectIcon({ cover, size = 18 }: { cover?: Cover; size?: number }) {
  const Icon = cover ? glyphs[cover.motif] : FileCode;
  return <span className="project-icon" data-tone={cover?.tone}><Icon size={size} weight="bold" aria-hidden /></span>;
}

export function CoverArt({ cover }: { cover: Cover }) {
  return (
    <div className="cover-art" data-tone={cover.tone}>
      <Image src={cover.src} alt="" width={300} height={150} />
    </div>
  );
}

const tones = ["blue", "lavender", "green", "orange", "pink", "yellow"];

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item, index) => <li key={item} className="tag" data-tone={tones[index % tones.length]}>{item}</li>)}
    </ul>
  );
}

export function DocumentLink({ href, children = "Read notes" }: { href: string; children?: React.ReactNode }) {
  return <a href={href} className="inline-link project-document-link"><FileText size={15} /> {children}</a>;
}
