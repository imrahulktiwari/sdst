import { notFound } from "next/navigation";
import { wings } from "@/data/wings";
import { WingPageClient } from "./WingPageClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return wings.map((wing) => ({ slug: wing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const wing = wings.find((w) => w.slug === slug);
  if (!wing) return { title: "Wing Not Found" };

  return {
    title: `${wing.name} | Our Work`,
    description: wing.description,
  };
}

export default async function WingPage({ params }: Props) {
  const { slug } = await params;
  // If it's vedic-gyan, we have a specialized page, but let's handle it here or redirect.
  // Actually, I created src/app/wings/vedic-gyan/page.tsx, so Next.js will prefer that more specific route.
  const wing = wings.find((w) => w.slug === slug);
  if (!wing) notFound();

  return <WingPageClient wing={wing} />;
}
