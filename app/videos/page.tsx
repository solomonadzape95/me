import type { Metadata } from "next";

import { Section, SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Videos",
  description: "Videos and visual explanations by Solomon Adzape.",
  alternates: { canonical: "/videos" },
  openGraph: { url: "/videos" },
};

export default function VideosPage() {
  return (
    <SiteShell>
      <header className="space-y-5">
        <h1 className="page-title">videos.</h1>
      </header>

      <Section label="videos">
        <div className="py-4">
          <p className="label-mono">content coming soon.</p>
        </div>
      </Section>
    </SiteShell>
  );
}
