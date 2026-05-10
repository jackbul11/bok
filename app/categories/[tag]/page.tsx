import { getPostsByTag, getAllPosts, getAllTags } from "@/lib/posts";
import { PostCard } from "@/components/post-card";
import { Sidebar } from "@/components/sidebar";
import { Pagination } from "@/components/pagination";

const POSTS_PER_PAGE = 6;

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { tag } = await params;
  const sp = await searchParams;
  const page = typeof sp.page === "string" ? parseInt(sp.page) : 1;

  const posts = getPostsByTag(decodeURIComponent(tag));
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const pagedPosts = posts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const allTags = getAllTags();
  const popularPosts = getAllPosts().slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-extrabold text-text mb-2">分类：{tag}</h1>
      <p className="text-text-muted mb-10">{posts.length} 篇文章</p>

      <div className="grid lg:grid-cols-[1fr_300px] gap-12 mb-16">
        <div>
          <div className="grid sm:grid-cols-2 gap-6">
            {pagedPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          {posts.length === 0 && (
            <p className="text-text-muted text-center py-20">暂无此分类的文章</p>
          )}
          {totalPages > 1 && (
            <Pagination
              current={page}
              total={totalPages}
              baseHref={`/categories/${encodeURIComponent(tag)}`}
            />
          )}
        </div>
        <Sidebar tags={allTags} popularPosts={popularPosts} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const { getAllTags } = await import("@/lib/posts");
  return getAllTags().map((t) => ({ tag: t.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  return { title: decodeURIComponent(tag), description: `浏览 ${tag} 分类的所有教程` };
}
