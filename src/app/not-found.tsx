import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-template-dots px-4 py-24">
      <div className="template-card max-w-md p-10 text-center shadow-lg">
        <p className="text-sm font-bold text-[var(--accent)]">404</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink)]">
          Page not found
        </h1>
        <p className="mt-4 text-[var(--ink-muted)]">
          That URL may be outdated or mistyped. Try the home page or blog.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex rounded-lg border border-[var(--border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
          >
            Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
