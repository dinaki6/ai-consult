import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { CaseCard } from "@/components/case-card";
import { GuideRow } from "@/components/guide-row";
import { ArrowRight, ArrowUpRight, Book, Chart, Document, Layers, MailIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { TopicCard } from "@/components/topic-card";
import { getAllArticles } from "@/lib/articles";
import { getAllCases } from "@/lib/cases";
import { getAllGuides } from "@/lib/knowledge";
import { TOPICS } from "@/lib/topics";

export const metadata: Metadata = {
  title: "Практический ИИ для бизнеса",
  description:
    "Практический ИИ для бизнеса. Кейсы внедрения, статьи, руководства и темы: автоматизация, стратегия, аналитика и клиентский сервис.",
};

export default function HomePage() {
  const articles = getAllArticles();
  const guides = getAllGuides();
  const cases = getAllCases();

  const latestArticles = articles.slice(0, 3);
  const latestGuides = guides.slice(0, 3);
  const latestCases = cases.slice(0, 2);

  const indexItems = [
    { href: "/services", icon: Layers, label: "Услуги", note: "Внедрение и аудит", count: "04" },
    { href: "/cases", icon: Chart, label: "Кейсы", note: "Результаты в цифрах", count: String(cases.length).padStart(2, "0") },
    { href: "/articles", icon: Document, label: "Статьи", note: "Практика и разборы", count: String(articles.length).padStart(2, "0") },
    { href: "/knowledge", icon: Book, label: "База знаний", note: "Гайды и чек-листы", count: String(guides.length).padStart(2, "0") },
  ];

  return (
    <>
      <section className="bg-canvas">
        <div className="shell grid items-center gap-6 py-10 md:grid-cols-[1.08fr_1fr] md:py-14 lg:py-16">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-0.5 w-9 bg-accent" />
              Практический ИИ
            </p>
            <h1 className="mt-6 text-[clamp(1.8rem,8.6vw,4rem)] font-bold leading-[1.09] tracking-[-0.045em] md:text-[clamp(2rem,4.85vw,4.1rem)]">
              Практический ИИ, <br />
              который можно <br />
              <span className="text-accent">внедрить сегодня</span>
            </h1>
            <p className="mt-6 max-w-[32rem] text-base leading-7 text-muted lg:text-lg lg:leading-[1.65]">
              Кейсы, статьи и руководства о том, как ИИ меняет реальные процессы: без хайпа, с метриками и понятными
              следующими шагами.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-[440px]:flex-col md:max-lg:[&>a]:flex-1 md:max-lg:[&>a]:px-2 md:max-lg:[&>a]:text-sm">
              <Link href="/services" className="btn-primary">
                Смотреть услуги <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/knowledge" className="btn-ghost">
                База знаний <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div aria-hidden="true" className="mx-auto aspect-[6/5] w-full max-w-[320px] bg-[url('/layers.svg')] bg-contain bg-center bg-no-repeat md:max-w-none" />
        </div>
        <div className="shell">
          <nav aria-label="Разделы сайта" className="panel index-grid grid sm:grid-cols-2 lg:grid-cols-4">
            {indexItems.map(({ href, label, note, count, icon: Icon }) => (
              <Link key={href} href={href} className="group rounded-2xl p-5 transition-colors hover:bg-tint sm:p-6 lg:p-7">
                <div className="flex items-center justify-between text-accent">
                  <Icon className="h-7 w-7" />
                  <ArrowUpRight className="h-5 w-5 text-muted group-hover:text-accent" />
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-xl font-bold tracking-tight group-hover:text-accent">{label}</span>
                  <span className="rounded-md bg-tint px-2 py-0.5 text-xs font-bold tabular-nums text-accent">{count}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{note}</p>
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap justify-between gap-4 py-6 text-sm font-semibold text-muted">
            <nav aria-label="На этой странице" className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href="#articles" className="hover:text-accent">Статьи</Link>
              <Link href="#knowledge" className="hover:text-accent">База знаний</Link>
              <Link href="#topics" className="hover:text-accent">Темы</Link>
              <Link href="#cases" className="hover:text-accent">Кейсы</Link>
            </nav>
            <a href="mailto:ai-consult@yandex.ru" className="inline-flex items-center gap-2 text-accent hover:underline">
              <MailIcon className="h-4 w-4" /> ai-consult@yandex.ru
            </a>
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section id="articles" className="scroll-mt-24 border-t border-line">
        <div className="shell py-20 lg:py-24">
          <SectionHeading
            index="01"
            label="Статьи"
            title={
              <>
                Свежая <span className="text-accent">практика</span>
              </>
            }
            description="Разбираем сценарии, метрики и ошибки на пути от ИИ-пилота к работающей системе."
            action={
              <Link href="/articles" className="group section-link">
                Все статьи
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />

          {latestArticles.length > 0 ? (
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {latestArticles.map((article, index) => (
                <ArticleCard key={article.slug} article={article} index={index + 1} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
              <p className="meta text-accent">Скоро</p>
              <p className="mt-3 text-sm text-muted">Первые статьи уже готовятся.</p>
            </div>
          )}
        </div>
      </section>

      {/* KNOWLEDGE */}
      <section id="knowledge" className="scroll-mt-24 border-t border-line bg-canvas">
        <div className="shell py-20 lg:py-24">
          <SectionHeading
            index="02"
            label="База знаний"
            title={
              <>
                Руководства
              </>
            }
            description="Чек-листы, шаблоны и практические гайды для подготовки процесса, данных и команды."
            action={
              <Link href="/knowledge" className="group section-link">
                Все руководства
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />

          {latestGuides.length > 0 ? (
            <div className="mt-10 border-t border-line">
              {latestGuides.map((guide) => (
                <GuideRow key={guide.slug} guide={guide} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
              <p className="meta text-accent">Скоро</p>
              <p className="mt-3 text-sm text-muted">База знаний наполняется.</p>
            </div>
          )}
        </div>
      </section>

      {/* TOPICS */}
      <section id="topics" className="scroll-mt-24 border-t border-line">
        <div className="shell py-20 lg:py-24">
          <SectionHeading
            index="03"
            label="Темы"
            title={
              <>
                Выберите <span className="text-accent">направление</span>
              </>
            }
            description="Собрали материалы по темам, чтобы было проще найти близкий вам процесс."
            action={
              <Link href="/topics" className="group section-link">
                Все темы
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((topic, index) => {
              const count =
                articles.filter((article) => article.topics.includes(topic.slug)).length +
                guides.filter((guide) => guide.topics.includes(topic.slug)).length;

              return <TopicCard key={topic.slug} topic={topic} count={count} index={index + 1} />;
            })}
          </div>
        </div>
      </section>

      {/* CASES */}
      <section id="cases" className="scroll-mt-24 border-t border-line bg-canvas">
        <div className="shell py-20 lg:py-24">
          <SectionHeading
            index="04"
            label="Кейсы"
            title={
              <>
                Из <span className="text-accent">практики</span>
              </>
            }
            description="Проекты, где автоматизация дала измеримый эффект: время, конверсия, стоимость обработки."
            action={
              <Link href="/cases" className="group section-link">
                Все кейсы
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {latestCases.map((caseItem, index) => (
              <CaseCard key={caseItem.slug} caseItem={caseItem} index={index + 1} />
            ))}

            {latestCases.length < 2 && (
              <Link
                href="/services#contact"
                className="group flex min-h-[300px] flex-col justify-between rounded-2xl border border-dashed border-line p-7 transition duration-300 hover:border-accent hover:bg-tint"
              >
                <div className="flex items-start justify-between">
                  <span className="meta text-muted">Следующий кейс</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition duration-300 group-hover:border-accent group-hover:text-accent">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold leading-snug tracking-tight text-ink">
                    Следующий кейс — <span className="text-accent">ваш бизнес</span>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Покажем, где ИИ окупится быстрее всего, и посчитаем эффект до старта.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 meta text-accent">
                    Обсудить проект
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="shell py-16 lg:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-tint p-8 sm:p-12">
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="meta text-accent">Работа с нами</p>
                <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight tracking-tight text-ink">
                  Обсудим, где ИИ окупится в вашем бизнесе
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  30 минут разбора: найдём 2–3 сценария автоматизации и честно скажем, где ИИ пока не нужен.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link href="/services#contact" className="btn-primary">
                  Обсудить проект
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services" className="btn-ghost">
                  Услуги и подход
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
