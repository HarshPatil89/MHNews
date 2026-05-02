import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/blog", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface-warm)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
              {site.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {site.tagline}. We are committed to clear navigation, original
              writing, and respect for your privacy.
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
            aria-label="Footer"
          >
            {footerLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-10 text-center text-xs text-[var(--ink-faint)] md:text-left">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
