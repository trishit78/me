import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { currentEmployment, profile } from "@/data/content";
import { siteOrigin, socialImage } from "@/lib/site";
import "./globals.css";
import "./documents.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false });
const title = `${profile.name} · ${profile.role}`;
const description = `${profile.name} is a ${profile.role} at ${currentEmployment.company}, building ${profile.focus}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.socials.github }],
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@localhost400", images: [socialImage] },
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
