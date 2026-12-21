import type { MetadataRoute } from "next";
import { getArticleSlugs } from "@/lib/articles";
import { blogPostPath, getBlogPosts } from "@/lib/blog";
import { getCaseSlugs } from "@/lib/cases";
import { getAllGuides } from "@/lib/knowledge";
import { SITE_URL } from "@/lib/site";
import { TOPICS } from "@/lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Set([
    "/",
    "/articles",
    "/blog",
    "/cases",
    "/knowledge",
    "/services",
    "/topics",
    ...getArticleSlugs(false).map((slug) => `/articles/${slug}`),
    ...getCaseSlugs().map((slug) => `/cases/${slug}`),
    ...getAllGuides().map(({ path }) => path),
    ...TOPICS.map(({ slug }) => `/topics/${slug}`),
    ...getBlogPosts({ includeDrafts: false }).map(({ slug }) => blogPostPath(slug)),
  ]);

  return Array.from(pages, (path) => ({ url: new URL(path, SITE_URL).href }));
}
