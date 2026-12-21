import { notFound, permanentRedirect } from "next/navigation";
import { Publication, publicationMetadata } from "@/components/publication";
import { getArticleBySlug } from "@/lib/articles";
import { blogPostPath, getBlogPost, getBlogPosts } from "@/lib/blog";

type BlogPostPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

function resolvePost(slug: string) {
  const post = getBlogPost(slug);
  if (post) return post;
  if (getArticleBySlug(slug)?.analytics) permanentRedirect(`/articles/${slug}`);
  notFound();
}

export function generateMetadata({ params }: BlogPostPageProps) {
  return publicationMetadata(resolvePost(params.slug), blogPostPath(params.slug));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return <Publication post={resolvePost(params.slug)} section="blog" />;
}
