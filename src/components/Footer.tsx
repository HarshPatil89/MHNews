import Link from "next/link";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/blog", label: "Blog" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface-muted)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-2">
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
              {site.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
              {site.tagline}. Original articles, clear navigation, and a
              reading-first layout—similar to popular magazine-style blog
              templates used across the web.
            </p>
            <p className="mt-6 text-xs font-medium uppercase tracking-wider text-[var(--ink-faint)]">
              Stay updated
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              New posts are published regularly.{" "}
              <Link
                href="/contact"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Contact the editor
              </Link>{" "}
              for questions or corrections.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm font-medium text-[var(--ink-muted)] transition hover:text-[var(--accent)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-center text-xs text-[var(--ink-faint)] sm:text-left">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-center text-xs text-[var(--ink-faint)] sm:text-right">
            Built with Next.js · Template-inspired layout
          </p>
        </div>
      </div>
    </footer>
  );
}
