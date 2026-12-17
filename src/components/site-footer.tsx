import Link from "next/link";
import { MailIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="relative bg-canvas border-t border-line">
      <div className="shell py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.7fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-baseline gap-3">
              <span className="text-2xl font-extrabold tracking-tight text-ink">AI Consult</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
              Проектируем и внедряем ИИ-системы, которые дают измеримый результат: меньше рутины, быстрее сделки, прозрачнее данные.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 meta text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Принимаем проекты на Q1 2027
            </div>
          </div>

          <div>
            <p className="meta text-muted">Навигация</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/services" className="text-copy transition hover:text-accent">
                  Услуги
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-copy transition hover:text-accent">
                  Кейсы
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-copy transition hover:text-accent">
                  Статьи
                </Link>
              </li>
              <li>
                <Link href="/knowledge" className="text-copy transition hover:text-accent">
                  База знаний
                </Link>
              </li>
              <li>
                <Link href="/topics" className="text-copy transition hover:text-accent">
                  Темы
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-copy transition hover:text-accent">
                  Блог
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="meta text-muted">Контакты</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:ai-consult@yandex.ru"
                  className="inline-flex items-center gap-2.5 text-copy transition hover:text-accent"
                >
                  <MailIcon className="h-4 w-4 text-accent" />
                  ai-consult@yandex.ru
                </a>
              </li>
              <li className="pt-1 meta leading-5 text-muted">
                Москва · работаем
                <br />
                по всей России и СНГ
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-muted">
            © {new Date().getFullYear()} Умные цифровые решения. Все права защищены
          </p>
          <p className="meta text-muted">Built with Next.js + MDX</p>
        </div>
      </div>
    </footer>
  );
}
