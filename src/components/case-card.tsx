import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { formatCaseDate, type Case } from "@/lib/cases";

type CaseCardProps = {
  caseItem: Case;
  index?: number;
};

export function CaseCard({ caseItem, index }: CaseCardProps) {
  const date = formatCaseDate(caseItem.date);
  const metrics = caseItem.metrics ?? [];

  return (
    <Link
      href={`/cases/${caseItem.slug}`}
      className="group relative flex h-full flex-col overflow-hidden card-link p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="meta text-muted">
          {typeof index === "number" ? String(index).padStart(2, "0") : "CASE"}
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition duration-300 group-hover:border-accent group-hover:text-accent">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-8 flex items-center gap-2 meta text-accent">
        <span className="h-1 w-1 rounded-full bg-accent" />
        {caseItem.client}
      </div>

      <h3 className="mt-3 text-[22px] font-semibold leading-snug tracking-tight text-ink transition duration-300 group-hover:text-accent">
        {caseItem.title}
      </h3>
      <div className="mt-auto pt-9">
        {metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-5 border-t border-line pt-5">
            {metrics.map((metric) => (
              <div key={`${metric.label}-${metric.value}`}>
                <p className="text-[22px] font-medium tracking-tight text-ink">{metric.value}</p>
                <p className="mt-1 text-xs leading-4 text-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between meta text-muted">
          <span>{date}</span>
          <span className="transition duration-300 group-hover:text-accent">Читать кейс →</span>
        </div>
      </div>
    </Link>
  );
}
