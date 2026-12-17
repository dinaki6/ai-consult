import type { Metadata } from "next";
import Link from "next/link";
import { TopicCard } from "@/components/topic-card";
import { getAllArticles } from "@/lib/articles";
import { getAllGuides } from "@/lib/knowledge";
import { TOPICS } from "@/lib/topics";

export const metadata: Metadata = {
  title: "Темы",
  description: "Направления материалов: автоматизация, стратегия, аналитика и клиентский сервис.",
};

export default function TopicsPage() {
  const articles = getAllArticles();
  const guides = getAllGuides();
  const totalMaterials = articles.length + guides.length;

  return (
    <section className="relative overflow-hidden">
      <div className="shell relative py-10 lg:py-16">
        <nav
          aria-label="Хлебные крошки"
          className="flex flex-wrap items-center gap-2 meta text-muted"
        >
          <Link href="/" className="transition hover:text-accent">
            Главная
          </Link>
          <span className="text-copy">/</span>
          <span className="text-copy">Темы</span>
        </nav>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-accent" />
              <span className="eyebrow">Направления</span>
            </div>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
              Темы, в которые можно <span className="text-accent">погрузиться</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
              Собрали статьи и руководства по направлениям. Начните с темы, которая ближе к вашему процессу.
            </p>
          </div>
          <div className="flex gap-10 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="text-[22px] tracking-tight text-ink">{String(TOPICS.length).padStart(2, "0")}</p>
              <p className="mt-1.5 meta text-muted">тем</p>
            </div>
            <div>
              <p className="text-[22px] tracking-tight text-accent">{String(totalMaterials).padStart(2, "0")}</p>
              <p className="mt-1.5 meta text-muted">материалов</p>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((topic, index) => {
            const count =
              articles.filter((article) => article.topics.includes(topic.slug)).length +
              guides.filter((guide) => guide.topics.includes(topic.slug)).length;

            return <TopicCard key={topic.slug} topic={topic} count={count} index={index + 1} />;
          })}
        </div>
      </div>
    </section>
  );
}
