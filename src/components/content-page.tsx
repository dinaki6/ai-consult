import Link from "next/link";
import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import { ArrowRight } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { getTopicsBySlugs } from "@/lib/topics";

const mdxComponents: MDXComponents = {
  h1: (props) => <h2 className="case-section-title" {...props} />,
};

type ContentPageProps = {
  eyebrow: string;
  meta?: string[];
  title: string;
  excerpt: string;
  date: string;
  readingTime?: string;
  topics?: string[];
  content: string;
  backHref: string;
  backLabel: string;
  ctaLabel?: string;
  children?: ReactNode;
};

export function ContentPage({
  eyebrow,
  meta = [],
  title,
  excerpt,
  date,
  readingTime,
  topics = [],
  content,
  backHref,
  backLabel,
  ctaLabel = "Обсудить задачу",
  children,
}: ContentPageProps) {
  const topicItems = getTopicsBySlugs(topics);

  return (
    <article>
      <section className="relative bg-canvas border-b border-line">
        <div className="shell max-w-[832px] py-10 lg:py-14">
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 meta text-muted"
          >
            <Link href="/" className="transition hover:text-accent">
              Главная
            </Link>
            <span className="text-copy">/</span>
            <Link href={backHref} className="transition hover:text-accent">
              {backLabel}
            </Link>
            <span className="text-copy">/</span>
            <span className="text-copy">{title}</span>
          </nav>
          <div className="mt-12 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 meta">
              <span className="flex items-center gap-2 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {eyebrow}
              </span>
              {meta.map((item) => (
                <span key={item} className="rounded-full border border-line px-2.5 py-1 text-muted">
                  {item}
                </span>
              ))}
              <span className="text-muted">{formatDate(date)}</span>
              {readingTime && (
                <>
                  <span className="h-0.5 w-0.5 rounded-full bg-muted" />
                  <span className="text-muted">{readingTime}</span>
                </>
              )}
            </div>
            <h1 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              {title}
            </h1>
            <p className="mt-6 text-[16px] leading-7 text-muted">{excerpt}</p>

            {topicItems.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {topicItems.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${topic.slug}`}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 meta text-muted transition hover:border-accent hover:text-accent"
                  >
                    {topic.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="shell py-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="meta text-muted">Материал</span>
          </div>
          <div className="prose-case">
            <MDXRemote source={content} components={mdxComponents} />
          </div>
          <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={backHref}
              className="inline-flex flex-wrap items-center gap-2 meta text-muted transition hover:text-accent"
            >
              ← {backLabel}
            </Link>
            <Link href="/services#contact" className="btn-primary !px-5 !py-3 text-xs">
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {children}
        </div>
      </section>
    </article>
  );
}
