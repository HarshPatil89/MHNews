import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { getAllSlugs, getPostBySlug, posts } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const idx = posts.findIndex((p) => p.slug === slug);
  const prev = idx < posts.length - 1 ? posts[idx + 1] : null;
  const next = idx > 0 ? posts[idx - 1] : null;

  return (
    <main>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/blog"
          className="text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          ← All articles
        </Link>
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--ink-muted)]">
            <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-medium text-[var(--ink)]">
              {post.category}
            </span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{site.author}</span>
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-[var(--ink-muted)]">
            {post.excerpt}
          </p>
        </header>

        <div
          className={`mt-12 h-48 w-full rounded-2xl bg-gradient-to-br sm:h-56 ${post.coverGradient}`}
          role="presentation"
        />

        <div className="prose-custom mt-12">
          {post.content.map((paragraph, i) => (
            <p key={i} className="mb-6 text-lg leading-[1.75] text-[var(--ink)]">
              {paragraph}
            </p>
          ))}
        </div>

        <AdSlot className="mt-14" minHeight={280} />

        <footer className="mt-16 border-t border-[var(--border)] pt-10">
          <p className="text-sm text-[var(--ink-muted)]">
            Thanks for reading. Questions?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--accent)] hover:underline"
            >
              Get in touch
            </Link>
            .
          </p>
          <nav
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between"
            aria-label="Adjacent posts"
          >
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:border-[var(--accent)]/40 sm:max-w-[48%]"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-faint)]">
                  Older
                </span>
                <span className="mt-1 block font-[family-name:var(--font-display)] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition hover:border-[var(--accent)]/40 sm:max-w-[48%]"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-faint)]">
                  Newer
                </span>
                <span className="mt-1 block font-[family-name:var(--font-display)] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        </footer>
      </article>
    </main>
  );
}
