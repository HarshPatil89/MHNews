import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--surface)]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-violet-600 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition group-hover:shadow-lg group-hover:shadow-indigo-500/20"
            aria-hidden
          >
            MJ
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight tracking-tight text-[var(--ink)]">
              {site.name}
            </span>
            <span className="text-xs text-[var(--ink-faint)]">
              Ideas worth reading
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-muted)] transition hover:bg-[var(--muted)] hover:text-[var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-hover)]"
          >
            Read blog
          </Link>
        </div>
      </div>
      <nav
        className="flex border-t border-[var(--border)] bg-[var(--surface-muted)]/80 px-4 py-2 md:hidden"
        aria-label="Mobile main"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--muted)] hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
