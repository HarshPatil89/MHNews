import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { AdSlot } from "@/components/AdSlot";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function Home() {
  const [featured, ...rest] = posts;
  const recent = rest.slice(0, 3);
  const topicCount = new Set(posts.map((p) => p.category)).size;

  return (
    <main>
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-template-dots">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-white"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-24 lg:pl-8 lg:pr-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--ink-muted)] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Magazine-style blog
            </div>
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              Ideas, guides & stories for curious readers
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-muted)]">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-[var(--accent-hover)]"
              >
                View all posts
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] shadow-sm transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
              >
                About the site
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[var(--border)] pt-10 sm:max-w-md">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                  Articles
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
                  {posts.length}+
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                  Topics
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
                  {topicCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                  Updated
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink)]">
                  Weekly
                </dd>
              </div>
            </dl>
          </div>
          <div className="relative mt-14 lg:mt-0">
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-transparent blur-2xl"
              aria-hidden
            />
            <div className="template-card relative overflow-hidden p-6 shadow-xl sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                Editor&apos;s pick
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug text-[var(--ink)]">
                {featured.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {featured.excerpt}
              </p>
              <div
                className={`mt-6 h-36 rounded-xl bg-gradient-to-br ${featured.coverGradient}`}
                role="presentation"
              />
              <Link
                href={`/blog/${featured.slug}`}
                className="mt-6 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                Open featured article →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Featured story
            </h2>
            <p className="mt-2 max-w-xl text-[var(--ink-muted)]">
              A full-width highlight card—common on modern blog and news
              templates.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Browse archive →
          </Link>
        </div>
        <div className="mt-10">
          <PostCard post={featured} featured />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot minHeight={250} className="mb-16" />
      </div>

      <section className="border-t border-[var(--border)] bg-[var(--surface-muted)] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                Latest articles
              </h2>
              <p className="mt-2 text-[var(--ink-muted)]">
                Three-column grid layout on large screens—standard for content
                sites.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              See all posts →
            </Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
