import { getAllPosts, getFeaturedPost, getAllTags } from "@/lib/posts";
import { Hero } from "@/components/hero";
import { TagFilter } from "@/components/tag-filter";
import { FeaturedPost } from "@/components/featured-post";
import { PostCard } from "@/components/post-card";
import { Sidebar } from "@/components/sidebar";
import { Newsletter } from "@/components/newsletter";
import { Pagination } from "@/components/pagination";

const POSTS_PER_PAGE = 6;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const tagFilter = typeof sp.tag === "string" ? sp.tag : undefined;
  const page = typeof sp.page === "string" ? parseInt(sp.page) : 1;

  const allPosts = getAllPosts();
  const filteredPosts = tagFilter
    ? allPosts.filter((p) => p.tags.includes(tagFilter))
    : allPosts;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const pagedPosts = filteredPosts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const featuredPost = getFeaturedPost() ?? allPosts[0];
  const allTags = getAllTags();
  const popularPosts = allPosts.slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto px-6">
      <Hero postCount={allPosts.length} />
      <TagFilter />

      {featuredPost && <FeaturedPost post={featuredPost} />}

      <div className="grid lg:grid-cols-[1fr_300px] gap-12 mb-16">
        <div>
          <div className="flex items-center justify-between mb-7">
            <h2 className="text-2xl font-bold text-text">最新教程</h2>
            <a href="/posts" className="text-sm font-semibold text-primary hover:underline">
              查看全部 →
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {pagedPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination current={page} total={totalPages} baseHref="/" />
          )}
        </div>

        <Sidebar tags={allTags} popularPosts={popularPosts} />
      </div>

      <Newsletter />
    </div>
  );
}
