import Link from "next/link";
import { ArrowLeft, FileText } from "@phosphor-icons/react/dist/ssr";

export default function ProjectNotFound() {
  return (
    <main id="main" className="shell missing-page">
      <FileText size={44} weight="duotone" />
      <h1>Project document unavailable.</h1>
      <Link href="/#projects" className="button button-primary"><ArrowLeft size={16} /> Back to projects</Link>
    </main>
  );
}
