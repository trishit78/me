import type { Metadata, Viewport } from "next";
import { Fraunces, Lexend, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Trishit Bhowmik is a full stack engineer in Kolkata who builds queues, sandboxes and realtime systems, then ships the interface on top.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trishit Bhowmik · Full stack engineer",
    template: "%s · Trishit Bhowmik",
  },
  description,
  authors: [{ name: "Trishit Bhowmik", url: "https://github.com/trishit78" }],
  openGraph: {
    type: "website",
    title: "Trishit Bhowmik · Full stack engineer",
    description,
    images: [{ url: "/ProfileImage.png", width: 460, height: 460, alt: "Trishit Bhowmik" }],
  },
  twitter: {
    card: "summary",
    title: "Trishit Bhowmik · Full stack engineer",
    description,
    creator: "@localhost400",
    images: ["/ProfileImage.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#131209" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${lexend.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="grain min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
