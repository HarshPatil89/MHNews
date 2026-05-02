import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for inquiries, corrections, and reader feedback.`,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
        Contact
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-[var(--ink-muted)]">
        We welcome feedback, typo reports, and good-faith questions about our
        articles. Replace the email below with your real address before you
        apply to advertising programs—publishers are expected to provide a
        reachable contact.
      </p>
      <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--ink-faint)]">
          Email
        </p>
        <a
          href={`mailto:${site.contactEmail}`}
          className="mt-2 inline-block text-xl font-semibold text-[var(--accent)] hover:underline"
        >
          {site.contactEmail}
        </a>
        <p className="mt-6 text-sm text-[var(--ink-muted)]">
          Typical response time: a few business days. We do not guarantee
          replies to unsolicited promotional messages.
        </p>
      </div>
    </main>
  );
}
