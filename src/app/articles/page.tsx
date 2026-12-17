import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { getAllArticles } from "@/lib/articles";
import { TOPICS } from "@/lib/topics";

export const metadata: Metadata = {
  title: "Статьи",
  description:
    "Практические статьи о внедрении ИИ в бизнес: сценарии, метрики, ошибки и решения без хайпа.",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <>
      <section className="relative bg-canvas border-b border-line">
        <div className="shell relative py-10 lg:py-16">
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 meta text-muted"
          >
            <Link href="/" className="transition hover:text-accent">
              Главная
            </Link>
            <span className="text-copy">/</span>
            <span className="text-copy">Статьи</span>
          </nav>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-accent" />
                <span className="eyebrow">Публикации</span>
              </div>
              <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                Практика внедрения <span className="text-accent">ИИ</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
                Разбираем сценарии, метрики и ошибки на пути от пилота к работающей системе. Без общих слов и
                «трансформации ради трансформации».
              </p>
            </div>
            <div className="flex gap-10 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="text-[22px] tracking-tight text-ink">{String(articles.length).padStart(2, "0")}</p>
                <p className="mt-1.5 meta text-muted">статей</p>
              </div>
              <div>
                <p className="text-[22px] tracking-tight text-accent">{String(TOPICS.length).padStart(2, "0")}</p>
                <p className="mt-1.5 meta text-muted">тем</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="shell py-16 lg:py-24">
        <div className="flex flex-wrap items-center gap-2 border-b border-line pb-6">
          <span className="mr-1 meta text-muted">Темы:</span>
          {TOPICS.map((topic) => (
            <Link
              key={topic.slug}
              href={`/topics/${topic.slug}`}
              className="rounded-full border border-line px-3 py-1.5 meta text-muted transition hover:border-accent hover:text-accent"
            >
              {topic.title}
            </Link>
          ))}
        </div>

        {articles.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <ArticleCard key={article.slug} article={article} index={index + 1} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line p-12 text-center">
            <p className="meta text-accent">Пока нет публикаций</p>
            <h2 className="mt-4 text-xl font-semibold text-ink">Статьи скоро появятся</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Добавьте MDX-файл в <code className="text-accent">content/articles/</code> — материал появится здесь
              автоматически.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
