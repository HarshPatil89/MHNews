import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${site.name}. How we collect and use information.`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-[var(--ink-faint)]">
        Last updated: May 2, 2026
      </p>
      <div className="mt-10 space-y-6 text-[var(--ink-muted)] leading-relaxed">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
            Introduction
          </h2>
          <p className="mt-3">
            {site.name} (“we”, “us”) operates this website. This policy describes
            how we handle information when you visit {site.url}. Replace
            placeholders with your legal entity details and jurisdiction before
            going live.
          </p>
        </section>
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
            Information we collect
          </h2>
          <p className="mt-3">
            We may collect standard server logs (such as IP address, browser type,
            and pages viewed) through our hosting provider. If you email us, we
            receive the content of your message and your email address.
          </p>
        </section>
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
            Cookies and advertising
          </h2>
          <p className="mt-3">
            We may use third-party advertising partners (such as Google AdSense)
            to show ads. Those partners may use cookies and similar technologies
            to serve ads based on your visits to this and other sites. You can
            learn how Google uses data when you use our partners’ sites or apps in
            Google’s policy documentation, and you can manage ad personalization
            through your Google account or device settings where available.
          </p>
        </section>
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
            Your choices
          </h2>
          <p className="mt-3">
            You can control cookies through your browser settings. Blocking
            cookies may affect how some features work.
          </p>
        </section>
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
            Contact
          </h2>
          <p className="mt-3">
            For privacy-related requests, contact us at {site.contactEmail}.
          </p>
        </section>
      </div>
    </main>
  );
}
