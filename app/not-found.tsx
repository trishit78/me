import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="shell missing-page">
      <h1>Page not found.</h1>
      <Link href="/" className="button button-primary"><ArrowLeft size={16} /> Return to the portfolio</Link>
    </main>
  );
}
