import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for inquiries, corrections, and reader feedback.`,
};

export default function ContactPage() {
  return (
    <main className="bg-[var(--surface)]">
      <div className="border-b border-[var(--border)] bg-[var(--surface-muted)]/40">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Contact
          </h1>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
          We welcome feedback, typo reports, and good-faith questions about our
          articles. Replace the email below with your real address before you
          apply to advertising programs—publishers are expected to provide a
          reachable contact.
        </p>
        <div className="template-card mt-10 p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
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
      </div>
    </main>
  );
}
