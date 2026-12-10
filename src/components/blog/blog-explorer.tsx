import { useState } from "react";
import ChoiceGroup from "@components/ui/choice-group";
import { focusClass } from "@components/ui/styles";
import { blogCategories, searchPosts, type BlogCard } from "@utils/blog";
import BlogTile from "./blog-tile";

type Props = { posts: BlogCard[] };

export default function BlogExplorer({ posts }: Readonly<Props>) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const shown = searchPosts(posts, query, category);
  const options = [
    { value: null, label: "All" },
    ...blogCategories(posts).map((value) => ({ value, label: value })),
  ];

  return (
    <div>
      <label htmlFor="blog-search" className="mb-2 block font-bold">
        Search posts
      </label>
      <input
        id="blog-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Title, author or tag"
        className={`w-full rounded-full border border-rule px-5 py-3 placeholder:text-ink-muted ${focusClass}`}
      />
      <div className="mt-4">
        <ChoiceGroup<string | null>
          label="Category"
          tone="card"
          options={options}
          selected={category}
          onSelect={setCategory}
        />
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((post) => (
          <BlogTile key={post.slug} post={post} />
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="py-5 text-ink-muted">No posts match that search.</p>
      )}
    </div>
  );
}
