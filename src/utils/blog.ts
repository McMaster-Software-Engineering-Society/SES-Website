import Fuse from "fuse.js";
import type { CollectionEntry } from "astro:content";

type PostData = CollectionEntry<"blogPosts">["data"];

// Plain values only, so posts can be passed to browser components.
export type BlogCard = Pick<
  PostData,
  "title" | "author" | "category" | "tags" | "image" | "snippet"
> & { slug: string; date: string };

export const blogCategories = (posts: BlogCard[]) =>
  [...new Set(posts.map((post) => post.category))].sort((a, b) =>
    a.localeCompare(b),
  );

export const searchPosts = (
  posts: BlogCard[],
  query: string,
  category: string | null,
) => {
  const fuse = new Fuse(posts, {
    keys: ["title", "author", "category", "tags"],
    threshold: 0.5,
  });
  const found = query ? fuse.search(query).map(({ item }) => item) : posts;
  return category ? found.filter((post) => post.category === category) : found;
};
