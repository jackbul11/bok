import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

interface SidebarProps {
  tags: { name: string; count: number }[];
  popularPosts: PostMeta[];
}

export function Sidebar({ tags, popularPosts }: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Author card */}
      <div className="bg-bg-card border border-border rounded-xl p-6 text-center">
        <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-primary to-purple-400 mx-auto mb-3 flex items-center justify-center text-3xl">
          🤖
        </div>
        <h4 className="font-bold text-text mb-1">Chen AI</h4>
        <p className="text-sm text-text-muted leading-relaxed">
          AI 研究员 · 前大厂 MLE
          <br />
          专注 LLM / Diffusion 技术分享
        </p>
        <div className="flex justify-center gap-2 mt-3">
          {["🐙", "𝕏", "📧"].map((icon) => (
            <a
              key={icon}
              href="#"
              className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-border text-sm hover:border-primary hover:text-primary transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="bg-bg-card border border-border rounded-xl p-6">
        <h4 className="font-bold text-text text-sm mb-4">📂 分类浏览</h4>
        <div className="flex flex-wrap gap-1.5">
          {tags.map(({ name, count }) => (
            <Link
              key={name}
              href={`/categories/${encodeURIComponent(name)}`}
              className="text-xs px-3 py-1 rounded-md border border-border text-text-muted hover:border-primary hover:text-primary transition-colors"
            >
              {name} ({count})
            </Link>
          ))}
        </div>
      </div>

      {/* Popular posts */}
      <div className="bg-bg-card border border-border rounded-xl p-6">
        <h4 className="font-bold text-text text-sm mb-4">🔥 热门排行</h4>
        <ol className="space-y-2.5 pl-5">
          {popularPosts.map((post, i) => (
            <li key={post.slug} className="text-sm">
              <Link href={`/posts/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
