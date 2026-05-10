import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="block bg-bg-card border border-border rounded-xl p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-primary transition-all"
    >
      <span className="inline-block text-xs font-semibold text-primary bg-primary-light px-2.5 py-0.5 rounded-md uppercase tracking-wider mb-3.5">
        {post.tags[0]}
      </span>
      <h3 className="text-lg font-bold leading-relaxed text-text mb-2">{post.title}</h3>
      <p className="text-[0.92rem] text-text-muted leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
      <div className="flex items-center gap-4 text-sm text-text-light">
        <span>{post.date}</span>
        <span>{post.readingTime} min 阅读</span>
      </div>
    </Link>
  );
}
