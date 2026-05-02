import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Articles",
  description: `All articles on ${site.name}. ${site.tagline}`,
  openGraph: {
    title: `Articles — ${site.name}`,
    description: site.tagline,
  },
};

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--ink)]">
          Articles
        </h1>
        <p className="mt-4 text-lg text-[var(--ink-muted)]">
          Browse every story on {site.name}. New guides and essays are added on
          an ongoing basis.
        </p>
      </header>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {sorted.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
