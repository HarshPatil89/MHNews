import Link from "next/link";
import type { Post } from "@/lib/posts";

type PostCardProps = { post: Post; featured?: boolean };

export function PostCard({ post, featured }: PostCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition hover:border-[var(--accent)]/30 hover:shadow-md ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <Link
        href={`/blog/${post.slug}`}
        className={`relative shrink-0 bg-gradient-to-br ${post.coverGradient} ${
          featured ? "aspect-[16/10] md:aspect-auto md:w-2/5 md:min-h-[220px]" : "aspect-[16/10]"
        }`}
        aria-label={`Read ${post.title}`}
      >
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[var(--ink)] shadow-sm backdrop-blur">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <time
          dateTime={post.date}
          className="text-xs font-medium text-[var(--ink-faint)]"
        >
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.readTime}
        </time>
        <h2
          className={`mt-2 font-[family-name:var(--font-display)] font-semibold tracking-tight text-[var(--ink)] transition group-hover:text-[var(--accent)] ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]"
        >
          Read article
          <span aria-hidden className="transition group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
