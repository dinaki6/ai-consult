import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import type { homePublications } from "@/lib/homepage";
import styles from "./featured-story.module.css";

type Story = NonNullable<ReturnType<typeof homePublications>["featured"]>;

export function FeaturedStory({ story }: { story: Story }) {
  const date = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric", month: "long", timeZone: "Europe/Moscow",
  }).format(new Date(story.date));
  const lead = story.first.match(/^\S{1,20}[.!?](?=\s)/)?.[0];

  return (
    <article className={`relative overflow-hidden rounded-lg bg-canvas ${story.cover ? styles.illustrated : ""}`}>
      {story.cover && (
        <span aria-hidden="true" className={styles.cover} style={{ backgroundImage: `url("${story.cover}")` }} />
      )}
      <div className="relative p-[18px] md:px-6 md:pb-[21px] md:pt-[23px]">
        <div className={styles.heading}>
          <div className="text-xs font-bold text-accent">{story.label}</div>
          <h3 className="mb-2.5 mt-[9px] max-w-[365px] text-xl font-bold leading-[1.21] tracking-[-0.025em] [text-wrap:wrap] lg:text-[25px]">
            {story.title}
          </h3>
          <p className="text-xs text-copy [text-wrap:balance]">
            {story.byline && <>{story.byline} · </>}<time className="whitespace-nowrap" dateTime={story.date}>{date}</time>
          </p>
        </div>
        <div className={styles.opening}>
          <p>{lead && <strong>{lead}</strong>}{story.first.slice(lead?.length ?? 0)}</p>
          {story.continuation && <p className="mt-2">{story.continuation}</p>}
        </div>
        <Link href={story.href} aria-label={`Читать далее — ${story.title}`}
          className="mt-3 inline-flex min-h-6 items-center gap-1.5 border-b border-accent text-xs font-bold text-accent hover:text-active">
          Читать далее <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
