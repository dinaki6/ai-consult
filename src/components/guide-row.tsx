import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { formatDate } from "@/lib/format";
import type { Guide } from "@/lib/knowledge";

type GuideRowProps = {
  guide: Guide;
};

export function GuideRow({ guide }: GuideRowProps) {
  return (
    <Link
      href={guide.path}
      className="group grid gap-3 border-b border-line py-6 transition md:grid-cols-[150px_1fr_auto] md:items-start md:gap-6"
    >
      <div className="flex flex-wrap items-center gap-2 md:pt-1">
        <span className="rounded-full border border-line bg-tint px-2.5 py-1 meta text-accent">
          {guide.category}
        </span>
        <span className="meta text-muted">{guide.level}</span>
      </div>

      <div>
        <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-ink transition duration-300 group-hover:text-accent">
          {guide.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{guide.excerpt}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 meta text-muted">
          <span>{formatDate(guide.date)}</span>
          <span className="h-0.5 w-0.5 rounded-full bg-muted" />
          <span>{guide.readingTime}</span>
        </div>
      </div>
      <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition duration-300 group-hover:border-accent group-hover:text-accent md:flex">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
