import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export function FeaturedPost({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="grid md:grid-cols-2 bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all hover:border-primary mb-16"
    >
      <div className="bg-gradient-to-br from-primary to-purple-300 dark:from-primary dark:to-purple-900 flex items-center justify-center text-7xl min-h-[240px]">
        🧠
      </div>
      <div className="p-10 flex flex-col justify-center">
        <span className="inline-flex items-center gap-1 text-primary font-bold text-xs uppercase tracking-wider mb-3">
          ⭐ 本周精选
        </span>
        <h2 className="text-2xl font-extrabold text-text mb-2">{post.title}</h2>
        <p className="text-text-muted mb-5 leading-relaxed">{post.excerpt}</p>
        <div className="flex gap-4 text-sm text-text-light">
          <span>{post.date}</span>
          <span>{post.readingTime} min 阅读</span>
          <span>{post.tags.map((t) => `#${t}`).join(" · ")}</span>
        </div>
      </div>
    </Link>
  );
}
