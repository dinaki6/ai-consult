import type { Metadata } from "next";
import Link from "next/link";
import { CaseCard } from "@/components/case-card";
import { ContactForm } from "@/components/contact-form";
import { ArrowRight, ArrowUpRight, Chart, Check, Funnel, Plug, Sparkles } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { getAllCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Внедрение ИИ под ключ: ассистенты, автоматизация продаж, аналитика и интеграции с CRM. Аудит процесса, пилот и запуск за 4–6 недель.",
};

const SERVICES = [
  {
    index: "01",
    icon: Sparkles,
    title: "ИИ-ассистенты",
    description:
      "Отвечают клиентам, квалифицируют лиды и закрывают типовые задачи поддержки — круглосуточно и без потери качества.",
    tags: ["Чат-боты", "База знаний", "Поддержка 24/7"],
  },
  {
    index: "02",
    icon: Funnel,
    title: "Автоматизация продаж",
    description:
      "Собираем воронку, где ИИ сам обрабатывает заявки, расставляет приоритеты и подсказывает менеджеру следующий шаг.",
    tags: ["Квалификация", "CRM", "Скоринг"],
  },
  {
    index: "03",
    icon: Chart,
    title: "Аналитика и отчётность",
    description:
      "Превращаем разрозненные данные в живые дашборды и автоматические сводки, на которые можно опереться в решениях.",
    tags: ["Дашборды", "Прогнозы", "Сводки"],
  },
  {
    index: "04",
    icon: Plug,
    title: "Интеграции и API",
    description:
      "Связываем ИИ с CRM, телефонией, почтой и внутренними системами — без замены привычных инструментов команды.",
    tags: ["API", "Webhooks", "Безопасность"],
  },
] as const;

const PIPELINE_STEPS = [
  { id: "01", title: "Заявка получена", meta: "сайт · форма", status: "done" },
  { id: "02", title: "ИИ-квалификация", meta: "0.8 сек", status: "active" },
  { id: "03", title: "Сделка в CRM", meta: "Битрикс24", status: "done" },
  { id: "04", title: "Отчёт руководителю", meta: "09:00", status: "done" },
] as const;

const APPROACH_STEPS = [
  {
    index: "01",
    time: "2–3 дня",
    title: "Аудит и гипотезы",
    text: "Разбираем процессы, находим узкие места и считаем потенциал автоматизации в часах и деньгах.",
  },
  {
    index: "02",
    time: "1–2 недели",
    title: "Прототип на реальных данных",
    text: "Собираем рабочий сценарий на ваших данных, чтобы вы увидели результат до финальных инвестиций.",
  },
  {
    index: "03",
    time: "4–6 недель",
    title: "Запуск и сопровождение",
    text: "Интегрируем решение в CRM и системы команды, обучаем сотрудников и остаёмся на поддержке.",
  },
] as const;

function PipelinePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-lg font-bold text-ink">Воронка · онлайн</p>
            <span className="meta text-accent">лид квалифицирован</span>
          </div>
          <div className="mt-5 space-y-2.5">
            {PIPELINE_STEPS.map((step) => {
              const isActive = step.status === "active";
              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-2 rounded-xl border px-2 sm:gap-4 sm:px-4 py-3 transition ${
                    isActive ? "border-line bg-tint" : "border-line bg-surface"
                  }`}
                >
                  <span className={`meta ${isActive ? "text-accent" : "text-muted"}`}>{step.id}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm ${isActive ? "text-ink" : "text-copy"}`}>{step.title}</p>
                    <p className="mt-0.5 meta text-muted">{step.meta}</p>
                  </div>
                  {isActive ? (
                    <span className="flex items-center gap-1.5 meta text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      В работе
                    </span>
                  ) : (
                    <Check className="h-3.5 w-3.5 text-accent" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex items-end justify-between rounded-xl border border-line bg-tint px-4 py-4">
            <div>
              <p className="meta text-accent">Среднее время обработки</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                35 <span className="text-sm font-normal text-muted">минут</span>
              </p>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-1 meta font-bold text-surface">−70%</span>
          </div>
        </div>
      </div>

    </div>
  );
}

export default function HomePage() {
  const latestCases = getAllCases().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-canvas">
        <div className="shell relative grid items-center gap-10 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div>
            <div className="eyebrow">Внедрение ИИ · под ключ
            </div>
            <h1 className="mt-7 text-[clamp(1.75rem,4.8vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
              ИИ-автоматизация{" "}
              <br />
              для{" "}
              <span className="text-accent">
                бизнеса
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-[16px] leading-7 text-muted">
              Проектируем и запускаем ИИ-системы, которые снимают рутину с команды, ускоряют продажи и дают данные для
              решений. Без хайпа — только измеримый результат.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className="btn-primary">
                Получить консультацию
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/cases" className="btn-ghost">
                Смотреть кейсы
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-2 sm:gap-6 border-t border-line pt-7">
              <div className="flex flex-col-reverse justify-end gap-2">
                <dt className="meta text-muted">меньше рутины</dt>
                <dd className="text-base font-semibold tracking-tight text-ink sm:text-[26px]">до 70%</dd>
              </div>
              <div className="flex flex-col-reverse justify-end gap-2 border-l border-line pl-2 sm:pl-6">
                <dt className="meta text-muted">к конверсии</dt>
                <dd className="text-base font-semibold tracking-tight text-accent sm:text-[26px]">+45%</dd>
              </div>
              <div className="flex flex-col-reverse justify-end gap-2 border-l border-line pl-2 sm:pl-6">
                <dt className="meta text-muted">до запуска</dt>
                <dd className="text-base font-semibold tracking-tight text-ink sm:text-[26px]">4–6 нед.</dd>
              </div>
            </dl>
          </div>

          <div>
            <PipelinePreview />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-24 border-t border-line">
        <div className="shell py-20 lg:py-20">
          <SectionHeading
            index="01"
            label="Услуги"
            title={
              <>
                Что мы <span className="text-accent">внедряем</span>
              </>
            }
            description="Четыре направления, из которых собирается рабочая ИИ-система под ваш процесс — от первого сценария до поддержки."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.index}
                  className="panel flex flex-col p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-tint text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="meta text-muted">{service.index}</span>
                  </div>

                  <h3 className="mt-7 text-[17px] font-semibold tracking-tight text-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
                  <div className="mt-auto flex flex-wrap gap-x-2 gap-y-1 pt-6 meta text-muted">
                    {service.tags.map((tag, i) => (
                      <span key={tag} className="flex items-center gap-2">
                        {i > 0 && <span className="h-0.5 w-0.5 rounded-full bg-accent" />}
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="scroll-mt-24 border-y border-line bg-canvas">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-accent">02</span>
              <span className="h-px w-7 bg-accent" />
              <span className="eyebrow">Подход</span>
            </div>
            <h2 className="mt-5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              От аудита до работающей системы
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
              Стартуем с маленького сценария, доказываем эффект на цифрах и только потом масштабируем. Никаких
              многомесячных внедрений «в стол».
            </p>
            <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 meta text-muted">
              <Check className="h-3.5 w-3.5 text-accent" />
              Фиксируем результат в договоре
            </div>
          </div>

          <ol className="divide-y divide-line border-t border-line">
            {APPROACH_STEPS.map((step) => (
              <li key={step.index} className="group grid grid-cols-[auto_1fr] gap-5 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-start">
                <span className="meta text-accent">{step.index}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted">{step.text}</p>
                </div>
                <span className="col-start-2 mt-1 w-fit rounded-full border border-line bg-surface px-3 py-1 meta text-muted sm:col-start-3 sm:mt-1.5">
                  {step.time}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASES */}
      <section id="cases" className="scroll-mt-24">
        <div className="shell py-20 lg:py-20">
          <SectionHeading
            index="03"
            label="Кейсы"
            title={
              <>
                Результат, который можно <span className="text-accent">посчитать</span>
              </>
            }
            description="Не «магия ИИ», а конкретные метрики: время, конверсия, стоимость обработки."
            action={
              <Link
                href="/cases"
                className="group section-link"
              >
                Все кейсы
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestCases.map((caseItem, index) => (
              <CaseCard key={caseItem.slug} caseItem={caseItem} index={index + 1} />
            ))}

            <Link
              href="#contact"
              className="group flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-dashed border-line p-7 transition duration-300 hover:border-accent hover:bg-tint"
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
                  Покажем, где ИИ окупится быстрее всего, и посчитаем эффект ещё до старта.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 meta text-accent">
                  Обсудить проект
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line">
        <div className="shell relative grid gap-12 py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="meta text-accent">04</span>
              <span className="h-px w-7 bg-accent" />
              <span className="eyebrow">Заявка</span>
            </div>
            <h2 className="mt-5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Обсудим ваш процесс
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
              На 30-минутном разборе найдём 2–3 сценария автоматизации и честно скажем, где ИИ пока не нужен.
            </p>

            <ul className="mt-9 space-y-4">
              {[
                "Бесплатный разбор процесса — 30 минут",
                "Отвечаем в течение рабочего дня",
                "NDA и работа с вашими данными по запросу",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-copy">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-tint text-accent">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-line pt-6">
              <p className="meta text-muted">Или напишите напрямую</p>
              <a href="mailto:ai-consult@yandex.ru" className="mt-3 inline-block text-lg font-medium text-ink transition hover:text-accent">
                ai-consult@yandex.ru
              </a>
            </div>
          </div>
          <div className="relative min-w-0 self-start overflow-hidden rounded-2xl border bg-canvas p-3 text-copy shadow-card sm:p-8">
            <div className="mb-6 flex flex-wrap gap-2 items-center justify-between">
              <p className="text-sm font-semibold">Оставить заявку</p>
              <span className="meta text-muted">ответ ~2 часа</span>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
