import { existsSync } from "node:fs";
import path from "node:path";
import settings from "../../content/homepage.json";
import { getAllArticles, type Article } from "./articles";
import { blogPostPath, getBlogPosts, type BlogPost } from "./blog";
import { getTopicsBySlugs } from "./topics";

type StoryOptions = { cover?: string; continueThrough?: string };

export const homepage: {
  featured: string;
  stories: Record<string, StoryOptions>;
  summaries: Record<string, string>;
  guideTitles: Record<string, string>;
  cases: Record<string, { label: string; description: string }>;
} = settings;

export function articleTopic(article: Article) {
  return getTopicsBySlugs(article.topics)[0]?.title ?? "Статья";
}

function storyPath(item: Article | BlogPost) {
  return "rubric" in item ? blogPostPath(item.slug) : `/articles/${item.slug}`;
}

function storyCover(item: Article | BlogPost, options?: StoryOptions) {
  const covers = "rubric" in item
    ? [item.cardCover, item.cover].filter((cover) => !cover?.containsTitle).map((cover) => cover?.src)
    : [];
  return [options?.cover, ...covers].find((src) =>
    src?.startsWith("/") && existsSync(path.join(process.cwd(), "public", src))
  );
}

function opening(item: Article | BlogPost, options?: StoryOptions) {
  // Skip MDX headings and lists; keep the author's paragraph breaks and punctuation.
  const [first, second] = item.content.trim().split(/\r?\n\s*\r?\n/)
    .filter((block) => !/^(?:#|>|[-+*] |\d+\. |<|!\[|```)/.test(block));
  const marker = options?.continueThrough;
  const end = marker && second ? second.indexOf(marker) : -1;
  return {
    first: first || item.excerpt,
    continuation: marker && end >= 0 ? second.slice(0, end + marker.length) + "…" : undefined,
  };
}

function featuredStory(item: Article | BlogPost) {
  const href = storyPath(item);
  const options = homepage.stories[href];
  return {
    href,
    title: item.title,
    date: item.date,
    label: "rubric" in item ? item.rubric : articleTopic(item),
    byline: "byline" in item ? item.byline : undefined,
    cover: storyCover(item, options),
    ...opening(item, options),
  };
}

export function homePublications() {
  const articles = getAllArticles().filter((article) => article.date);
  const posts = getBlogPosts({ includeDrafts: false });
  const published: (Article | BlogPost)[] = [...posts, ...articles];
  const selected = published.find((item) => storyPath(item) === homepage.featured)
    ?? posts[0] ?? articles[0];
  const latest = articles.filter((article) => article !== selected).slice(0, 3);
  return { latest, featured: selected && featuredStory(selected) };
}
