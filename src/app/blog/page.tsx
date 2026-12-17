import type { Metadata } from "next";
import Link from "next/link";
import { BlogPostCard } from "@/components/blog-post";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Блог — AI Consult",
  description: "Авторские колонки о бизнесе, внедрении ИИ и автоматизации.",
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="shell max-w-[1088px] pb-16 pt-12 lg:pb-24 lg:pt-16">
      <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-sm text-copy">
        <Link href="/" className="underline-offset-4 hover:underline">Главная</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Блог</span>
      </nav>
      <h1 className="mt-7 text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-tight tracking-tight text-ink">
        Блог
      </h1>
      {posts.length > 0 ? (
        <div className="mt-8 grid max-w-5xl gap-6">
          {posts.map((post) => <BlogPostCard key={post.slug} post={post} />)}
        </div>
      ) : (
        <p className="mt-6 text-copy">
          Материалы о внедрении ИИ можно найти в разделе{" "}
          <Link href="/articles" className="underline underline-offset-4">«Статьи»</Link>.
        </p>
      )}
    </div>
  );
}
