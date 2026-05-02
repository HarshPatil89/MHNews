import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, our editorial standards, and how we publish.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        About {site.name}
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--ink-muted)]">
        <p>
          {site.name} is an independent editorial blog. We publish original
          articles on wellness, work, technology, food, and daily life—written
          for readers who want practical ideas without noise.
        </p>
        <p>
          Our goal is clarity: useful structure, respectful pacing, and accurate
          information. We do not use clickbait headlines or misleading summaries.
          When we cover health or technical topics, we aim for sensible,
          mainstream guidance and encourage readers to consult professionals for
          personal decisions.
        </p>
        <p>
          This site may display advertisements to support our work. Advertising
          is labeled according to network policies, and editorial content is
          produced separately from ad placement. See our{" "}
          <Link
            href="/privacy"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            Privacy Policy
          </Link>{" "}
          for how data is handled when ads are shown.
        </p>
        <p>
          For questions or corrections, please visit our{" "}
          <Link
            href="/contact"
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            Contact
          </Link>{" "}
          page.
        </p>
      </div>
    </main>
  );
}
