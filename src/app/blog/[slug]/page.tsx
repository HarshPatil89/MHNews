import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumb } from "@/components/Breadcrumb";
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
    <main className="bg-[var(--surface)]">
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
              {post.category}
            </span>
            <span className="text-sm text-[var(--ink-faint)]">·</span>
            <time dateTime={post.date} className="text-sm text-[var(--ink-muted)]">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="text-sm text-[var(--ink-faint)]">·</span>
            <span className="text-sm text-[var(--ink-muted)]">{post.readTime}</span>
            <span className="text-sm text-[var(--ink-faint)]">·</span>
            <span className="text-sm text-[var(--ink-muted)]">{site.author}</span>
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold leading-[1.15] tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-[var(--ink-muted)]">
            {post.excerpt}
          </p>
        </header>

        <div
          className={`mt-10 h-52 w-full rounded-2xl bg-gradient-to-br sm:h-64 ${post.coverGradient}`}
          role="presentation"
        />

        <div className="prose-article mt-12 max-w-none">
          {post.content.map((paragraph, i) => (
            <p
              key={i}
              className="mb-6 text-[17px] leading-[1.8] text-[var(--ink)] sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <AdSlot className="mt-14" minHeight={280} />

        <footer className="mt-16 border-t border-[var(--border)] pt-10">
          <p className="text-center text-sm text-[var(--ink-muted)] sm:text-left">
            Thanks for reading.{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--accent)] hover:underline"
            >
              Get in touch
            </Link>
            .
          </p>
          <nav
            className="mt-8 grid gap-4 sm:grid-cols-2"
            aria-label="Adjacent posts"
          >
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="template-card template-card-hover group block p-5"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-faint)]">
                  ← Previous
                </span>
                <span className="mt-2 block font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="template-card template-card-hover group block p-5 sm:text-right"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-faint)]">
                  Next →
                </span>
                <span className="mt-2 block font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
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
