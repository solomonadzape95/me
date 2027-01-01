import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import "./globals.css";

import { CommandPaletteMount } from "@/components/command-palette-mount";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeBootstrap } from "@/components/theme-bootstrap";
import { DATABUDDY_CLIENT_ID, UMAMI_WEBSITE_ID } from "@/lib/analytics";

const selera = localFont({
  src: "../public/fonts/selera-regular.ttf",
  variable: "--font-selera",
  display: "swap",
});

const mapleMono = localFont({
  src: [
    { path: "../public/fonts/maple-mono-regular.ttf", weight: "400" },
    { path: "../public/fonts/maple-mono-medium.ttf", weight: "500" },
    { path: "../public/fonts/maple-mono-semibold.ttf", weight: "600" },
    { path: "../public/fonts/maple-mono-bold.ttf", weight: "700" },
  ],
  variable: "--font-maple-mono",
  display: "swap",
});

const DESCRIPTION =
  "Portfolio of Solomon Adzape (solenoid), a software engineer building local-first apps, developer tools, and systems with TypeScript, Rust, Go, React, Next.js, SQLite, PostgreSQL, and Tauri.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thesolenoid.space"),
  title: {
    default: "Solomon Adzape (solenoid) — Software Engineer",
    template: "%s · Solomon Adzape",
  },
  description: DESCRIPTION,
  applicationName: "Solomon Adzape — Software Engineer",
  authors: [{ name: "Solomon Adzape", url: "https://www.thesolenoid.space" }],
  creator: "Solomon Adzape",
  publisher: "Solomon Adzape",
  category: "technology",
  keywords: [
    "Solomon Adzape",
    "solenoid",
    "software engineer",
    "TypeScript developer",
    "Rust developer",
    "Go developer",
    "React developer",
    "Next.js developer",
    "Tauri developer",
    "developer tools",
    "local-first software",
    "Nigeria software engineer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Solomon Adzape (solenoid) — Software Engineer",
    description:
      "Software engineer building local-first apps, developer tools, and systems.",
    url: "https://www.thesolenoid.space",
    siteName: "Solomon Adzape",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@0xsolenoid",
    title: "Solomon Adzape (solenoid) — Software Engineer",
    description:
      "Software engineer building local-first apps, developer tools, and systems.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eae8e3" },
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.thesolenoid.space/#person",
        name: "Solomon Adzape",
        alternateName: "solenoid",
        url: "https://www.thesolenoid.space",
        image: "https://www.thesolenoid.space/content/images/file.jpg",
        jobTitle: "Software Engineer",
        email: "mailto:adzapesolomon@gmail.com",
        sameAs: [
          "https://github.com/solomonadzape95",
          "https://www.linkedin.com/in/solomon-adzape/",
          "https://x.com/0xsolenoid",
          "https://discord.com/users/1146837971375505428",
        ],
        knowsAbout: [
          "TypeScript",
          "Rust",
          "Go",
          "React",
          "Next.js",
          "SQLite",
          "PostgreSQL",
          "Tauri",
          "Developer tools",
          "Local-first software",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.thesolenoid.space/#website",
        url: "https://www.thesolenoid.space",
        name: "Solomon Adzape — Software Engineer",
        alternateName: "solenoid",
        inLanguage: "en",
        author: { "@id": "https://www.thesolenoid.space/#person" },
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${selera.variable} ${mapleMono.variable}`}
    >
      <head>
        <ThemeBootstrap />
        <script
          src="https://cdn.databuddy.cc/databuddy.js"
          data-client-id={DATABUDDY_CLIENT_ID}
          data-track-outgoing-links="true"
          data-track-web-vitals="true"
          data-track-errors="true"
          crossOrigin="anonymous"
          async
        />
        <script
          src="https://cdn.databuddy.cc/replay.js"
          data-client-id={DATABUDDY_CLIENT_ID}
          crossOrigin="anonymous"
          async
        />
      </head>
      <body className="font-body text-[1.0625rem] text-(--color-ink) bg-(--color-paper)">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        <main className="flex w-full flex-col gap-10 pb-20 md:pb-28 lg:gap-14">
          {children}
        </main>
        <SiteFooter />
        <AnalyticsTracker />
        <CommandPaletteMount />
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
