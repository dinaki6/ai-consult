import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

export type BlogCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
  containsTitle?: boolean;
};

type BlogLink = { title: string; href: string };

type BlogFrontmatter = {
  title: string;
  rubric: string;
  author: string;
  byline?: string;
  date: string;
  readingTime: string;
  excerpt: string;
  topics: string[];
  seoTitle: string;
  description: string;
  cover?: BlogCover;
  cardCover?: BlogCover;
  cta?: { text: string; label: string; href: string };
  related?: BlogLink[];
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
};

export const isBlogPreview =
  process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

export function blogPostPath(slug: string): string {
  return `/blog/${slug}`;
}

export function getBlogPosts({ includeDrafts = isBlogPreview } = {}): BlogPost[] {
  return fs.readdirSync(BLOG_DIRECTORY)
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => {
      const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIRECTORY, name), "utf8"));
      return { ...(data as BlogFrontmatter), slug: name.slice(0, -4), content };
    })
    .filter((post) => includeDrafts || post.date)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}
