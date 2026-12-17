import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { Topic } from "@/lib/topics";

type TopicCardProps = {
  topic: Topic;
  count: number;
  index: number;
};

export function TopicCard({ topic, count, index }: TopicCardProps) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="group relative flex min-h-[200px] flex-col overflow-hidden card-link p-6"
    >
      <div className="flex items-center justify-between">
        <span className="meta text-muted">{String(index).padStart(2, "0")}</span>
        <ArrowUpRight className="h-4 w-4 text-muted transition duration-300 group-hover:text-accent" />
      </div>

      <h3 className="mt-7 text-lg font-semibold tracking-tight text-ink transition duration-300 group-hover:text-accent">
        {topic.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">{topic.description}</p>
      <div className="mt-auto flex items-center gap-2 pt-6 meta text-muted">
        <span className="h-1 w-1 rounded-full bg-accent" />
        {count} {count === 1 ? "материал" : count < 5 ? "материала" : "материалов"}
      </div>
    </Link>
  );
}
