import Link from "next/link";
import type { Post } from "@/lib/posts";

type PostCardProps = { post: Post; featured?: boolean };

export function PostCard({ post, featured }: PostCardProps) {
  if (featured) {
    return (
      <article className="template-card template-card-hover group overflow-hidden lg:flex lg:max-h-[min(100%,420px)] lg:min-h-[280px]">
        <Link
          href={`/blog/${post.slug}`}
          className={`relative flex min-h-[200px] w-full shrink-0 bg-gradient-to-br lg:w-[46%] lg:min-h-full ${post.coverGradient}`}
          aria-label={`Read ${post.title}`}
        >
          <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--ink)] shadow-sm backdrop-blur">
            {post.category}
          </span>
          <span className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/90 px-4 py-3 text-sm font-medium text-[var(--ink)] shadow-sm backdrop-blur sm:hidden">
            {post.readTime}
          </span>
        </Link>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:p-10">
          <time
            dateTime={post.date}
            className="hidden text-xs font-semibold uppercase tracking-wide text-[var(--ink-faint)] sm:block"
          >
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {post.readTime}
          </time>
          <h2 className="mt-0 font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug tracking-tight text-[var(--ink)] sm:mt-3 sm:text-3xl lg:text-4xl">
            <Link
              href={`/blog/${post.slug}`}
              className="transition group-hover:text-[var(--accent)]"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mt-3 line-clamp-3 text-base leading-relaxed text-[var(--ink-muted)] sm:line-clamp-none">
            {post.excerpt}
          </p>
          <Link
            href={`/blog/${post.slug}`}
            className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)]"
          >
            Continue reading
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="template-card template-card-hover group flex h-full flex-col overflow-hidden">
      <Link
        href={`/blog/${post.slug}`}
        className={`relative aspect-[16/10] w-full bg-gradient-to-br ${post.coverGradient}`}
        aria-label={`Read ${post.title}`}
      >
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--ink)] shadow-sm">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <time
          dateTime={post.date}
          className="text-xs font-medium text-[var(--ink-faint)]"
        >
          {new Date(post.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {post.readTime}
        </time>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug tracking-tight text-[var(--ink)]">
          <Link
            href={`/blog/${post.slug}`}
            className="transition group-hover:text-[var(--accent)]"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]"
        >
          Read more
          <span aria-hidden className="transition group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
