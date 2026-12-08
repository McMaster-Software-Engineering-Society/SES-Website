import { getImage } from "astro:assets";
import { getCollection, type CollectionEntry } from "astro:content";
import type { BlogCard } from "./blog";

export const toBlogCard = ({
  slug,
  data,
}: CollectionEntry<"blogPosts">): BlogCard => ({
  slug,
  title: data.title,
  author: data.author,
  category: data.category,
  tags: data.tags,
  image: data.image,
  snippet: data.snippet,
  date: data.publishDate.toISOString().slice(0, 10),
});

// shortcut: posts dated in the future appear at the first build after
// their date, not on the day itself; move this to the browser if scheduled
// posts become common.
export const getPublishedPosts = async () =>
  (
    await getCollection(
      "blogPosts",
      ({ data }) => !data.draft && data.publishDate < new Date(),
    )
  ).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());

const minCoverWidth = 1200;

// A small cover turns to mush when stretched across the page, so only wide
// ones are used as a page's backdrop. An unreachable image counts as small.
export async function sharpCover(image: BlogCard["image"]) {
  if (!image) return undefined;
  try {
    const { attributes } = await getImage({ src: image.src, inferSize: true });
    return Number(attributes.width) >= minCoverWidth ? image : undefined;
  } catch {
    return undefined;
  }
}

// The newest post with a cover sharp enough for the blog's front page.
export async function getCoverPost() {
  for (const entry of await getPublishedPosts()) {
    const post = toBlogCard(entry);
    const image = await sharpCover(post.image);
    if (image) return { ...post, image };
  }
  return undefined;
}
