import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-[var(--accent)]">404</p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink)]">
        Page not found
      </h1>
      <p className="mt-4 text-[var(--ink-muted)]">
        That link may be outdated or mistyped.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
      >
        Back to home
      </Link>
    </main>
  );
}
