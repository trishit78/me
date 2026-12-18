import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { profile } from "@/data/content";
import "./globals.css";
import "./documents.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false });
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = `${profile.name} · ${profile.role}`;
const description = `${profile.name} builds ${profile.focus} at Kreatr AI in ${profile.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.socials.github }],
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [{ url: profile.avatar, width: 460, height: 460, alt: profile.name }],
  },
  twitter: { card: "summary", title, description, creator: "@localhost400", images: [profile.avatar] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <a className="skip-link" href="#main">Skip to content</a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
