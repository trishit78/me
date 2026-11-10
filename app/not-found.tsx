import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 text-center">
      <p className="eyebrow">404 · not found</p>
      <h1 className="heading-1 text-hero-gradient mt-6 text-5xl sm:text-6xl">
        This route returned nothing.
      </h1>
      <p className="mt-6 max-w-[440px] text-lg leading-relaxed text-muted">
        The page you asked for does not exist or has moved. The home page is still up and healthy.
      </p>
      <Link href="/" className="btn btn-primary mt-10">
        Go back home
      </Link>
    </main>
  );
}
