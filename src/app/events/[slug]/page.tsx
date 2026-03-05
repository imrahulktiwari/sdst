import { notFound } from "next/navigation";
import { events } from "@/data/events";
import { EventDetailClient } from "./EventDetailClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };

  return {
    title: event.title,
    description: event.description,
    openGraph: {
      title: event.title,
      description: event.description,
      type: "article",
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  const relatedEvents = events
    .filter((e) => e.slug !== slug && e.status !== "Past")
    .slice(0, 2);

  return <EventDetailClient event={event} relatedEvents={relatedEvents} />;
}
