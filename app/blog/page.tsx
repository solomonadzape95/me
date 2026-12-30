import type { Metadata } from "next";

import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on software, products, systems, and the work around them.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog" },
};

export default function BlogPage() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <header>
          <h1 className="page-title">notes.</h1>
        </header>

        <p className="label-mono">content coming soon.</p>
      </div>
    </SiteShell>
  );
}
