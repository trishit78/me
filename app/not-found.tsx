import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="shell not-found" tabIndex={-1}>
      <p className="eyebrow section-label">Error 404</p>
      <h1>Page not found.</h1>
      <Link href="/" className="btn btn-primary"><ArrowLeft size={16} /> Back to portfolio</Link>
    </main>
  );
}
