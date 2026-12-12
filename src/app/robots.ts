import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [],
    sitemap: process.env.VERCEL_ENV === "preview" ? undefined : `${SITE_URL}/sitemap.xml`,
  };
}
