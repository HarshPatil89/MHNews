import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${site.name}.`,
};

export default function TermsPage() {
  return (
    <main className="bg-[var(--surface)]">
      <div className="border-b border-[var(--border)] bg-[var(--surface-muted)]/40">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
          />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-4 text-sm text-[var(--ink-faint)]">
            Last updated: May 2, 2026
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-8 text-[var(--ink-muted)] leading-relaxed">
          <p>
            By using {site.name} at {site.url}, you agree to these terms. If you do
            not agree, please do not use the site. Have a qualified professional
            review these terms for your situation before launch.
          </p>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Content
            </h2>
            <p className="mt-3">
              Articles are for general information only—not professional, medical,
              legal, or financial advice. We strive for accuracy but do not warrant
              that content is complete or up to date.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Intellectual property
            </h2>
            <p className="mt-3">
              Unless otherwise noted, text and original graphics on this site are
              owned by {site.name} or its licensors. Please do not republish full
              articles without permission; short quotations with attribution may
              be allowed under fair use or similar rules in your jurisdiction.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Limitation of liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, we are not liable for any
              indirect or consequential damages arising from your use of the site.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
              Changes
            </h2>
            <p className="mt-3">
              We may update these terms from time to time. Continued use after
              changes means you accept the revised terms.
            </p>
          </section>
          <p>Questions: {site.contactEmail}</p>
        </div>
      </div>
    </main>
  );
}
