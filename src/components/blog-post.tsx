import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { blogPostPath, type BlogCover, type BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/format";

type BlogPostCoverProps = {
  cover: BlogCover;
  sizes: string;
  className?: string;
};

export function BlogPostCover({ cover, sizes, className = "block h-auto w-full" }: BlogPostCoverProps) {
  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      sizes={sizes}
      className={className}
    />
  );
}

export function BlogPostTiming({ date, readingTime }: Pick<BlogPost, "date" | "readingTime">) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
      {date ? <time dateTime={date}>{formatDate(date, "Europe/Moscow")}</time> : <span>На согласовании</span>}
      <span aria-hidden="true">·</span>
      <span>{readingTime}</span>
    </p>
  );
}

export function BlogPostByline({ byline, date, readingTime }: Pick<BlogPost, "byline" | "date" | "readingTime">) {
  return (
    <div className="space-y-2">
      <p className="font-semibold text-blue-950">{byline}</p>
      <BlogPostTiming date={date} readingTime={readingTime} />
    </div>
  );
}

export function BlogPostCard({ post }: { post: BlogPost }) {
  const href = blogPostPath(post.slug);
  const cardCover = post.cardCover ?? post.cover;
  const cropCardCover = Boolean(post.cardCover);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className={cardCover ? "grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : ""}>
        <div className="max-w-3xl p-6 sm:p-8 lg:p-9">
          <p className="text-sm font-semibold text-teal-800">{post.rubric}</p>
          <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-blue-950 sm:text-3xl">
            {post.title}
          </h2>
          <div className="mt-4">
            <BlogPostByline byline={post.byline} date={post.date} readingTime={post.readingTime} />
          </div>
          <p className="mt-5 text-[15px] leading-7 text-slate-700">{post.excerpt}</p>
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-blue-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
          >
            Читать статью <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        {cardCover && (
          <div className={cropCardCover ? "relative aspect-[4/3] overflow-hidden bg-sky-50 md:aspect-auto" : "self-center"}>
            <BlogPostCover
              cover={cardCover}
              sizes={cropCardCover
                ? "(min-width: 768px) 800px, (min-width: 640px) calc(133vw - 85px), calc(133vw - 54px)"
                : "(min-width: 1088px) 410px, (min-width: 768px) calc(40vw - 26px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"}
              className={cropCardCover
                ? "absolute inset-0 h-full w-full object-cover object-right md:object-[93%_center] lg:object-right"
                : undefined}
            />
          </div>
        )}
      </div>
    </article>
  );
}
