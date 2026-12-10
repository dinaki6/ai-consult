import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { AUTHOR_COLUMN_RUBRIC, AuthorColumnBanner } from "@/components/author-column-banner";
import { BlogPostByline, BlogPostCover, BlogPostTiming } from "@/components/blog-post";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { blogPostPath, getBlogPost, getBlogPosts, isBlogPreview, type BlogPost } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { getTopicsBySlugs } from "@/lib/topics";

type BlogPostPageProps = { params: { slug: string } };

const previewHost = process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : undefined;
const socialOrigin = previewHost ? `https://${previewHost}` : SITE_URL;

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

function postUrl(post: BlogPost) {
  return new URL(blogPostPath(post.slug), SITE_URL).href;
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const url = postUrl(post);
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
      url: new URL(blogPostPath(post.slug), socialOrigin).href,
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

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const { cover, cta, related = [] } = post;
  const hasRubricBanner = post.rubric === AUTHOR_COLUMN_RUBRIC;
  const titleOnCover = !hasRubricBanner && cover?.containsTitle === true;
  const compactHeader = hasRubricBanner || titleOnCover;
  const headingClass = hasRubricBanner
    ? "mt-3.5 text-balance text-[clamp(1.625rem,7vw,1.875rem)] leading-[1.24] sm:mt-4 sm:text-[clamp(1.875rem,4vw,2.5rem)]"
    : "mt-3 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.12]";
  const url = postUrl(post);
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
    <article className="bg-white text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={compactHeader ? "shell pb-16 pt-5 sm:pt-7 lg:pb-24" : "shell pb-16 pt-10 sm:pt-14 lg:pb-24"}>
        <header>
          <nav aria-label="Навигация по блогу" className="mx-auto max-w-3xl">
            <Link href="/blog" className="text-sm font-semibold text-blue-800 underline-offset-4 hover:underline">
              ← Вернуться в блог
            </Link>
          </nav>
          <div className="mx-auto max-w-3xl">
            {hasRubricBanner && (
              <div className="mt-4">
                <AuthorColumnBanner />
              </div>
            )}
            {!compactHeader && <p className="mt-9 text-sm font-bold text-teal-800">{post.rubric}</p>}
            <h1 className={titleOnCover ? "sr-only" : `${headingClass} font-semibold tracking-tight text-blue-950`}>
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
              ? "-mx-5 mt-4 sm:mx-auto sm:max-w-4xl sm:overflow-hidden sm:rounded-2xl sm:border sm:border-slate-200"
              : "mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-slate-200 sm:mt-10"}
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

        <div className={`mx-auto max-w-3xl ${hasRubricBanner ? "mt-4" : titleOnCover ? "mt-5 sm:mt-6" : "mt-9 sm:mt-12"}`}>
          <div className="prose-column">
            <MDXRemote
              source={post.content}
              components={{ h1: (props) => <h2 {...props} /> }}
            />
          </div>

          {cta && (
            <aside className="mt-12 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-7">
              <p className="max-w-lg text-base leading-7 text-blue-950">{cta.text}</p>
              <Link
                href={cta.href}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
              >
                {cta.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </aside>
          )}

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-semibold text-blue-950">Читайте также</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {related.map(({ title, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-blue-950 transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    {title}
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-700" />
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
