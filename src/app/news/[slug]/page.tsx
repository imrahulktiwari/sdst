import { notFound } from "next/navigation";
import { newsArticles } from "@/data/news";
import { NewsArticleClient } from "./NewsArticleClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = newsArticles
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  return (
    <NewsArticleClient article={article} relatedArticles={relatedArticles} />
  );
}
