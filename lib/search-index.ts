import { getAllPosts } from "./posts";
import fs from "fs";
import path from "path";

export function generateSearchIndex() {
  const posts = getAllPosts();
  const index = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    tags: p.tags,
    excerpt: p.excerpt,
  }));

  const outPath = path.join(process.cwd(), "public", "search.json");
  fs.writeFileSync(outPath, JSON.stringify(index));
  console.log(`Search index generated: ${index.length} posts`);
}

generateSearchIndex();
