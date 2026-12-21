import { Publication, publicationMetadata } from "@/components/publication";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { getAllArticles, getArticleBySlug, getArticleSlugs } from "@/lib/articles";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return { title: "Статья не найдена" };
  }

  if (article.analytics) return publicationMetadata(article.analytics, `/articles/${article.slug}`);

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  if (article.analytics) return <Publication post={article.analytics} section="articles" />;

  const related = getAllArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <ContentPage
      eyebrow="Статья"
      title={article.title}
      excerpt={article.excerpt}
      date={article.date}
      readingTime={article.readingTime}
      topics={article.topics}
      content={article.content}
      backHref="/articles"
      backLabel="Статьи"
    >
      {related.length > 0 && (
        <div className="mt-16">
          <p className="meta text-muted">Читайте также</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/articles/${item.slug}`}
                className="group rounded-xl border border-line bg-surface p-5 transition hover:border-accent hover:shadow-card"
              >
                <p className="text-[15px] font-medium leading-snug text-ink transition group-hover:text-accent">
                  {item.title}
                </p>
                <p className="mt-2 meta text-muted">{item.readingTime}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </ContentPage>
  );
}
