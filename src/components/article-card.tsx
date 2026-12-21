import { BlogPostCover } from "./blog-post";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { getTopicsBySlugs } from "@/lib/topics";

type ArticleCardProps = {
  article: Article;
  index?: number;
};

export function ArticleCard({ article, index }: ArticleCardProps) {
  const topics = getTopicsBySlugs(article.topics);

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group relative flex h-full flex-col overflow-hidden card-link p-6"
    >
      <div className="flex items-center justify-between gap-4 meta">
        <span className="flex items-center gap-2 text-accent">
          <span className="h-1 w-1 rounded-full bg-accent" />
          {article.analytics?.rubric ?? "Статья"}{typeof index === "number" ? ` · ${String(index).padStart(2, "0")}` : ""}
        </span>
        <span className="text-muted">{formatDate(article.date) || "На согласовании"}</span>
      </div>

      <div className="mt-6 flex items-start gap-2">
        <h3 className="flex-1 text-[20px] font-semibold leading-snug tracking-tight text-ink transition duration-300 group-hover:text-accent">
          {article.title}
        </h3>
        {article.analytics?.cardCover && (
          <BlogPostCover cover={article.analytics.cardCover} sizes="84px"
            className="aspect-square w-1/4 max-w-[84px] rounded-xl object-cover object-right" />
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{article.excerpt}</p>
      <div className="mt-auto pt-7">
        {topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                key={topic.slug}
                className="rounded-full border border-line px-2.5 py-1 meta text-muted"
              >
                {topic.title}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 meta text-muted">
          <span>{article.readingTime}</span>
          <span className="flex items-center gap-1.5 transition duration-300 group-hover:text-accent">
            Читать
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
