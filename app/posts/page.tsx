import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/post-card";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-extrabold text-text mb-2">全部教程</h1>
      <p className="text-text-muted mb-10">{posts.length} 篇文章</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
