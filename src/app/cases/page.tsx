import type { Metadata } from "next";
import Link from "next/link";
import { CaseCard } from "@/components/case-card";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getAllCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Кейсы",
  description:
    "Кейсы внедрения ИИ в бизнес: автоматизация продаж, ИИ-ассистенты, аналитика. Конкретные метрики и результаты проектов.",
};

export default function CasesPage() {
  const cases = getAllCases();

  return (
    <>
      <section className="relative bg-canvas border-b border-line">
        <div className="shell relative py-10 lg:py-16">
          <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-2 meta text-muted">
            <Link href="/" className="transition hover:text-accent">
              Главная
            </Link>
            <span className="text-copy">/</span>
            <span className="text-copy">Кейсы</span>
          </nav>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-accent" />
                <span className="eyebrow">Портфолио</span>
              </div>
              <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                ИИ, который уже <span className="text-accent">работает</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
                Собрали проекты, где автоматизация дала измеримый эффект: сократила ручную работу, ускорила сделки и
                освободила время команды.
              </p>
            </div>
            <div className="flex gap-10 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="text-[22px] tracking-tight text-ink">{String(cases.length).padStart(2, "0")}</p>
                <p className="mt-1.5 meta text-muted">кейсов</p>
              </div>
              <div>
                <p className="text-[22px] tracking-tight text-accent">4–6</p>
                <p className="mt-1.5 meta text-muted">недель до запуска</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="shell py-16 lg:py-24">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <p className="meta text-muted">Все проекты</p>
          <p className="meta text-muted">
            {String(cases.length).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
          </p>
        </div>

        {cases.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((caseItem, index) => (
              <CaseCard key={caseItem.slug} caseItem={caseItem} index={index + 1} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line p-12 text-center">
            <p className="meta text-accent">Пока нет публикаций</p>
            <h2 className="mt-4 text-xl font-semibold text-ink">Кейсы скоро появятся</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
              Добавьте MDX-файл в папку <code className="text-accent">content/cases/</code> — карточка появится здесь
              автоматически.
            </p>
          </div>
        )}
      </section>
      <section className="shell pb-20 lg:pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-tint px-7 py-12 sm:px-12">
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="meta text-accent">Следующий результат</p>
              <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight tracking-tight text-ink">
                Хотите такой же эффект в своём процессе?
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Разберём задачу, оценим потенциал и предложим первый сценарий автоматизации.
              </p>
            </div>
            <Link href="/services#contact" className="btn-primary shrink-0">
              Обсудить проект
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <a
            href="mailto:ai-consult@yandex.ru"
            className="absolute right-8 top-8 hidden items-center gap-2 meta text-muted transition hover:text-accent lg:flex"
          >
            ai-consult@yandex.ru
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </section>
    </>
  );
}
