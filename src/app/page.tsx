import type { Metadata } from "next";
import Link from "next/link";
import { FeaturedStory } from "@/components/featured-story";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getAllCases } from "@/lib/cases";
import { articleTopic, homepage, homePublications } from "@/lib/homepage";
import { getAllGuides } from "@/lib/knowledge";

export const metadata: Metadata = {
  title: "Практический ИИ для бизнеса",
  description:
    "Практический ИИ для бизнеса. Кейсы внедрения, статьи, руководства и темы: автоматизация, стратегия, аналитика и клиентский сервис.",
};

function SectionTitle({ title, href, link = "Все" }: { title: string; href: string; link?: string }) {
  return (
    <div className="mb-3.5 mt-[17px] flex items-center justify-between gap-3">
      <h2 className="text-[22px] font-bold leading-tight tracking-[-0.035em]">{title}</h2>
      <Link href={href} aria-label={`${link} — ${title}`}
        className="inline-flex min-h-6 items-center gap-1 text-xs font-bold text-accent hover:underline">
        {link} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function ConsultationLink({ children }: { children: string }) {
  return (
    <Link href="/services#contact" className="btn-primary shrink-0 gap-2 rounded-md px-4 py-[11px] text-xs">
      {children} <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}

function Publications() {
  const { featured, latest } = homePublications();
  return (
    <section id="articles">
      <SectionTitle title="Публикации" href="/articles" link="Все материалы" />
      <div className="grid items-start gap-4 min-[720px]:grid-cols-[1.95fr_1fr] lg:gap-6">
        {featured && <FeaturedStory story={featured} />}
        {latest.length > 0 && (
          <aside className="pt-0.5">
            <h3 className="text-xs font-bold text-accent">Последние статьи</h3>
            {latest.map((article, index) => (
              <Link key={article.slug} href={`/articles/${article.slug}`}
                className="group block border-b py-[13px] last:border-0">
                <span className="text-xs text-muted">{articleTopic(article)} · {article.readingTime}</span>
                <h4 className="mb-1.5 mt-1 text-[15px] font-bold leading-[1.35] tracking-tight group-hover:text-accent">
                  {article.title}
                </h4>
                {index === 0 && (
                  <p className="text-xs leading-relaxed text-muted">{homepage.summaries[article.slug] ?? article.excerpt}</p>
                )}
              </Link>
            ))}
          </aside>
        )}
      </div>
    </section>
  );
}

function WorkBand() {
  return (
    <section className="mb-5 mt-[26px] grid items-center gap-5 rounded-lg bg-ink p-5 text-surface md:grid-cols-[1fr_1.15fr] md:gap-[26px] md:px-[26px] md:py-[22px]">
      <div>
        <span className="text-xs text-[var(--inverse-accent)]">Консалтинг и внедрение</span>
        <h2 className="mb-[7px] mt-[5px] text-2xl font-bold leading-tight tracking-[-0.035em]">
          <Link href="/services" className="underline-offset-4 hover:underline focus-visible:outline-surface">
            От задачи бизнеса — к решению
          </Link>
        </h2>
        <p className="text-xs leading-relaxed text-[var(--inverse-muted)]">Разбираем процессы, проверяем гипотезы и внедряем автоматизацию.</p>
      </div>
      <ul className="grid gap-3 min-[365px]:grid-cols-2">
        {["ИИ-ассистенты", "Автоматизация", "Аналитика и отчётность", "Интеграции"].map((service) => (
          <li key={service} className="flex items-center gap-2 border-b border-[var(--inverse-line)] pb-2 text-xs">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--inverse-marker)]" />
            {service}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage() {
  const guides = getAllGuides().slice(0, 3);
  const [project] = getAllCases();
  const summary = project && homepage.cases[project.slug];

  return (
    <div className="mx-auto w-[91%] max-w-[1000px] text-sm leading-[1.55] tracking-[-0.012em]">
      <section className="flex flex-col items-start justify-between gap-3 border-b py-[22px] sm:flex-row sm:items-end sm:gap-5 sm:pb-6 sm:pt-[27px]">
        <div>
          <h1 className="text-[clamp(28px,4.35vw,41px)] font-[750] leading-[1.13] tracking-[-0.045em]">
            Практический ИИ для бизнеса
          </h1>
          <p className="mt-2 text-muted">Автоматизация процессов, аналитика и решения на основе ИИ.</p>
        </div>
        <ConsultationLink>Обсудить задачу</ConsultationLink>
      </section>

      <Publications />
      <WorkBand />

      <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr] sm:gap-[25px]">
        <section id="knowledge">
          <SectionTitle title="База знаний" href="/knowledge" />
          {guides.map((guide) => (
            <Link key={guide.slug} href={guide.path} className="flex items-center justify-between gap-4 border-b py-3 last:border-0 hover:text-accent">
              <h3 className="font-semibold leading-snug tracking-tight">{homepage.guideTitles[guide.slug] ?? guide.title}</h3>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" />
            </Link>
          ))}
        </section>
        <section id="cases">
          <SectionTitle title="Кейсы" href="/cases" />
          {project && (
            <Link href={`/cases/${project.slug}`} className="group block rounded-md bg-canvas px-[19px] py-4">
              <span className="text-xs font-bold text-accent">{summary?.label ?? project.client}</span>
              <h3 className="my-1.5 text-lg font-bold leading-snug tracking-tight">{project.title}</h3>
              {summary && <p className="mb-3 text-xs text-muted">{summary.description}</p>}
              <span className="inline-flex items-center gap-1 text-xs font-bold text-accent group-hover:underline">
                Смотреть кейс <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </section>
      </div>

      <section className="my-6 flex flex-col items-start justify-between gap-5 rounded-lg bg-tint p-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.035em]">Не знаете, с чего начать?</h2>
          <p className="mt-1 text-xs text-muted">Обсудим вашу задачу на бесплатной консультации.</p>
        </div>
        <ConsultationLink>Записаться</ConsultationLink>
      </section>
    </div>
  );
}
