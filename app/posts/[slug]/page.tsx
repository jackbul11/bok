import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { MDXContent } from "@/components/mdx-content";
import { compileMdx } from "@/lib/mdx";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await compileMdx(post.content);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <a
              key={tag}
              href={`/categories/${encodeURIComponent(tag)}`}
              className="text-xs font-semibold text-primary bg-primary-light px-2.5 py-0.5 rounded-md uppercase tracking-wider"
            >
              {tag}
            </a>
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-text leading-tight mb-4">
          {post.title}
        </h1>
        <p className="text-lg text-text-muted mb-4">{post.excerpt}</p>
        <div className="flex items-center gap-4 text-sm text-text-light">
          <span>{post.date}</span>
          <span>{post.readingTime} min 阅读</span>
        </div>
      </header>

      <MDXContent html={html} />
    </div>
  );
}

export async function generateStaticParams() {
  const { getAllPosts } = await import("@/lib/posts");
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}
