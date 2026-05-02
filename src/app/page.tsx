import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { AdSlot } from "@/components/AdSlot";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function Home() {
  const [featured, ...rest] = posts;
  const recent = rest.slice(0, 3);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            Editorial blog
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
            Stories and guides for everyday life
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)]">
            {site.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-hover)]"
            >
              Browse articles
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--ink-faint)]"
            >
              About us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
              Featured
            </h2>
            <p className="mt-2 max-w-xl text-[var(--ink-muted)]">
              Our latest long read—practical ideas you can use this week.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-10">
          <PostCard post={featured} featured />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdSlot minHeight={250} className="mb-14" />
      </div>

      <section className="border-t border-[var(--border)] bg-[var(--surface-warm)]/60 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
            Recent articles
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recent.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <p className="mt-12 text-center text-sm text-[var(--ink-muted)]">
            Publishing original articles regularly helps meet program policies
            for advertising platforms. Replace sample copy with your own niche
            before applying.
          </p>
        </div>
      </section>
    </main>
  );
}
