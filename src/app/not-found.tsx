import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell relative flex min-h-[62vh] flex-col items-center justify-center py-24 text-center">
        <p className="meta text-accent">error 404</p>
        <h1 className="mt-6 text-[clamp(2.4rem,6vw,4rem)] font-semibold tracking-[-0.03em] text-ink">
          Страница не найдена
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
          Возможно, ссылка устарела или материал был перемещён. Вернитесь на главную или посмотрите кейсы и базу
          знаний.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            На главную
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/cases" className="btn-ghost">
            Все кейсы
          </Link>
          <Link href="/knowledge" className="btn-ghost">
            База знаний
          </Link>
        </div>
      </div>
    </section>
  );
}
