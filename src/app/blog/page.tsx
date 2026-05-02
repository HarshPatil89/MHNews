import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `All articles on ${site.name}. ${site.tagline}`,
  openGraph: {
    title: `Blog — ${site.name}`,
    description: site.tagline,
  },
};

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const categories = [...new Set(posts.map((p) => p.category))];

  return (
    <main className="border-b border-[var(--border)] bg-[var(--surface-muted)]/50">
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Blog
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)]">
            Every article on {site.name}, newest first. Use the topic tags below
            to scan what we cover—classic archive page pattern.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">
              All posts
            </span>
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-medium text-[var(--ink-muted)]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <p className="mt-14 text-center text-sm text-[var(--ink-muted)]">
          Replace demo copy with your niche content before monetization review.{" "}
          <Link href="/contact" className="font-semibold text-[var(--accent)] hover:underline">
            Contact
          </Link>
        </p>
      </div>
    </main>
  );
}
