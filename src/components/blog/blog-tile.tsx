import { cardClass, focusClass, headingClass } from "@components/ui/styles";
import { formatDay } from "@utils/dates";
import type { BlogCard } from "@utils/blog";

type Props = { post: BlogCard };

export default function BlogTile({ post }: Readonly<Props>) {
  return (
    <li>
      <a
        href={`/blog/${post.slug}/`}
        className={`${cardClass} group flex h-full flex-col overflow-hidden border border-rule hover:border-maroon ${focusClass}`}>
        <div className="aspect-video bg-rule-soft">
          {post.image && (
            <img
              src={post.image.src}
              alt={post.image.alt}
              loading="lazy"
              className="size-full object-cover"
            />
          )}
        </div>
        <div className="flex grow flex-col p-5">
          <p className="font-code text-xs uppercase text-maroon-link">
            {post.category}
          </p>
          <h2
            className={`${headingClass} mt-1 text-xl group-hover:text-maroon-link`}>
            {post.title}
          </h2>
          <p className="mt-2 grow text-sm text-ink-muted">{post.snippet}</p>
          <p className="mt-4 text-xs text-ink-muted">
            {post.author} ·{" "}
            <time dateTime={post.date} className="font-code">
              {formatDay(post.date, { dateStyle: "medium" })}
            </time>
          </p>
        </div>
      </a>
    </li>
  );
}
