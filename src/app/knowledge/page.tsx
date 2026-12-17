import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { GuideRow } from "@/components/guide-row";
import { getAllGuides } from "@/lib/knowledge";

export const metadata: Metadata = {
  title: "База знаний",
  description:
    "Руководства, чек-листы и шаблоны для внедрения ИИ: аудит процессов, требования, данные и поддержка.",
};

export default function KnowledgePage() {
  const guides = getAllGuides();
  const categories = Array.from(new Set(guides.map((guide) => guide.category)));
  const startGuide = guides.find((guide) => guide.category === "Чек-лист") ?? guides[0];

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
            <span className="text-copy">База знаний</span>
          </nav>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-accent" />
                <span className="eyebrow">Knowledge base</span>
              </div>
              <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                Руководства <span className="text-accent">без воды</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
                Чек-листы, шаблоны и практические разборы, которые помогают подготовить процесс, данные и команду к
                внедрению ИИ.
              </p>
            </div>
            <div className="flex gap-10 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="text-[22px] tracking-tight text-ink">{String(guides.length).padStart(2, "0")}</p>
                <p className="mt-1.5 meta text-muted">материалов</p>
              </div>
              <div>
                <p className="text-[22px] tracking-tight text-accent">{String(categories.length).padStart(2, "0")}</p>
                <p className="mt-1.5 meta text-muted">форматов</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="shell py-16 lg:py-24">
        {startGuide && (
          <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-line bg-tint p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-accent meta text-surface">
                →
              </span>
              <div>
                <p className="meta text-accent">С чего начать</p>
                <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">{startGuide.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{startGuide.excerpt}</p>
              </div>
            </div>
            <Link href={startGuide.path} className="btn-ghost shrink-0 !px-5 !py-2.5 text-xs">
              Открыть материал
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-muted">Все материалы</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-line px-2.5 py-1 meta text-muted"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {guides.length > 0 ? (
          <div className="border-t border-line">
            {guides.map((guide) => (
              <GuideRow key={guide.slug} guide={guide} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line p-12 text-center">
            <p className="meta text-accent">Пока нет публикаций</p>
            <h2 className="mt-4 text-xl font-semibold text-ink">База знаний наполняется</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Добавьте MDX-файл в <code className="text-accent">content/knowledge/</code>, чтобы опубликовать руководство.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
