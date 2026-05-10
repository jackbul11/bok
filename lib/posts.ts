import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content/posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  featured: boolean;
  readingTime: number;
}

export interface Post extends PostMeta {
  content: string;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];
  const filenames = fs.readdirSync(postsDir);
  const posts = filenames
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const filePath = path.join(postsDir, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(raw);
      const wordCount = raw.split(/\s+/).length;
      return {
        slug,
        title: data.title ?? slug,
        date: data.date ?? "1970-01-01",
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? "",
        featured: data.featured ?? false,
        readingTime: Math.max(1, Math.round(wordCount / 200)),
      } as PostMeta;
    });

  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(postsDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const wordCount = raw.split(/\s+/).length;
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "1970-01-01",
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? "",
    featured: data.featured ?? false,
    readingTime: Math.max(1, Math.round(wordCount / 200)),
    content,
  };
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export function getAllTags(): { name: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();
  posts.forEach((p) => {
    p.tags.forEach((t) => tagMap.set(t, (tagMap.get(t) ?? 0) + 1));
  });
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function getFeaturedPost(): PostMeta | null {
  return getAllPosts().find((p) => p.featured) ?? null;
}
