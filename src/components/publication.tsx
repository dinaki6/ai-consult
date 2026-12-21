import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { AUTHOR_COLUMN_RUBRIC, AuthorColumnBanner } from "@/components/author-column-banner";
import { BlogPostByline, BlogPostCover, BlogPostTiming } from "@/components/blog-post";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { isBlogPreview, type BlogPost } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { getTopicsBySlugs } from "@/lib/topics";

const previewHost = process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : undefined;
const socialOrigin = previewHost ? `https://${previewHost}` : SITE_URL;

export function publicationMetadata(post: BlogPost, path: string): Metadata {
  const url = new URL(path, SITE_URL).href;
  const image = post.cover && {
    url: new URL(post.cover.src, socialOrigin).href,
    width: post.cover.width,
    height: post.cover.height,
    alt: post.cover.alt,
  };

  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    robots: !post.date || isBlogPreview ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url: new URL(path, socialOrigin).href,
      title: post.title,
      description: post.description,
      siteName: "AI Consult",
      locale: "ru_RU",
      authors: [post.author],
      section: post.rubric,
      tags: getTopicsBySlugs(post.topics).map(({ title }) => title),
      publishedTime: post.date || undefined,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

export function Publication({ post, section }: { post: BlogPost; section: "blog" | "articles" }) {
  const analytics = section === "articles";
  const { cover, cta, related = [] } = post;
  const hasRubricBanner = post.rubric === AUTHOR_COLUMN_RUBRIC;
  const titleOnCover = !hasRubricBanner && cover?.containsTitle === true;
  const compactHeader = hasRubricBanner || titleOnCover;
  const headingClass = hasRubricBanner
    ? "mt-3.5 text-balance text-[clamp(1.625rem,7vw,1.875rem)] leading-[1.24] sm:mt-4 sm:text-[clamp(1.875rem,4vw,2.5rem)]"
    : "mt-3 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.12]";
  const url = new URL(`/${section}/${post.slug}`, SITE_URL).href;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    articleSection: post.rubric,
    inLanguage: "ru",
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "AI Consult" },
    datePublished: post.date || undefined,
    image: cover ? new URL(cover.src, socialOrigin).href : undefined,
  };

  return (
    <article className="bg-surface text-copy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={analytics ? "shell pb-16 pt-2 sm:pt-5" : compactHeader ? "shell pb-16 pt-5 sm:pt-7 lg:pb-24" : "shell pb-16 pt-10 sm:pt-14 lg:pb-24"}>
        {analytics ? (
          <header className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-1 text-sm">
              <Link href="/articles" className="font-semibold text-accent hover:underline">← Статьи</Link>
              <BlogPostTiming date={post.date} readingTime={post.readingTime} />
            </div>
            <div className="mt-2 flex items-center gap-2 sm:mt-5 sm:gap-6">
              <div className="flex-1">
                <p className="text-xs font-bold text-accent sm:text-sm">{post.rubric}</p>
                <h1 className="mt-1 text-[clamp(1.125rem,5vw,2rem)] font-bold leading-[1.16] tracking-tight text-ink">
                  {post.title}
                </h1>
              </div>
              {cover && (
                <BlogPostCover cover={cover} sizes="(min-width: 768px) 240px, 24vw"
                  className="aspect-square w-[23%] rounded-xl object-cover object-right sm:aspect-[6/5] sm:w-[31%]" />
              )}
            </div>
          </header>
        ) : (
          <header>
            <nav aria-label="Навигация по блогу" className="mx-auto max-w-3xl">
              <Link href="/blog" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
                ← Вернуться в блог
              </Link>
            </nav>
            <div className="mx-auto max-w-3xl">
              {hasRubricBanner && (
                <div className="mt-4">
                  <AuthorColumnBanner />
                </div>
              )}
              {!compactHeader && <p className="mt-9 text-sm font-bold text-accent">{post.rubric}</p>}
              <h1 className={titleOnCover ? "sr-only" : `${headingClass} font-semibold tracking-tight text-ink`}>
                {post.title}
              </h1>
              {!titleOnCover && (
                <div className={hasRubricBanner ? "mt-3" : "mt-5"}>
                  <BlogPostByline byline={post.byline} date={post.date} readingTime={post.readingTime} />
                </div>
              )}
            </div>
            {cover && !hasRubricBanner && (
              <div className={titleOnCover
                ? "-mx-5 mt-4 sm:mx-auto sm:max-w-4xl sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line"
                : "mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-line sm:mt-10"}
              >
                <BlogPostCover
                  cover={cover}
                  sizes={`(min-width: 960px) 896px, (min-width: 640px) calc(100vw - 64px), ${titleOnCover ? "100vw" : "calc(100vw - 40px)"}`}
                />
              </div>
            )}
            {titleOnCover && (
              <div className="mx-auto mt-3 max-w-3xl">
                <BlogPostTiming date={post.date} readingTime={post.readingTime} />
              </div>
            )}
          </header>
        )}
        <div className={`mx-auto max-w-3xl ${analytics ? "mt-3 sm:mt-6" : hasRubricBanner ? "mt-4" : titleOnCover ? "mt-5 sm:mt-6" : "mt-9 sm:mt-12"}`}>
          <div className={analytics ? "prose-column max-sm:[&>p:first-child]:text-[15px] max-sm:[&>p:first-child]:leading-[1.4]" : "prose-column"}>
            <MDXRemote
              source={post.content}
              components={{ h1: (props) => <h2 {...props} /> }}
            />
          </div>

          {cta && (
            <aside className="mt-12 rounded-2xl border border-line bg-tint p-5 sm:p-7">
              <p className="max-w-lg text-base leading-7 text-ink">{cta.text}</p>
              <Link
                href={cta.href}
                className="btn-primary mt-4"
              >
                {cta.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </aside>
          )}

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-semibold text-ink">Читайте также</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {related.map(({ title, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-start justify-between gap-2 rounded-xl border border-line bg-canvas p-4 text-sm font-semibold leading-6 text-ink transition-colors hover:border-accent hover:bg-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {title}
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
