import type { Metadata } from "next";

import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Videos",
  description: "Videos and visual explanations by Solomon Adzape.",
  alternates: { canonical: "/videos" },
  openGraph: { url: "/videos" },
};

export default function VideosPage() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <header>
          <h1 className="page-title">videos.</h1>
        </header>

        <p className="label-mono">content coming soon.</p>
      </div>
    </SiteShell>
  );
}
