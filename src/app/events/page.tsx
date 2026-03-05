import type { Metadata } from "next";
import { EventsPageClient } from "./EventsPageClient";

export const metadata: Metadata = {
  title: "Events & Programmes",
  description:
    "Explore upcoming events, shibirs, health camps, and cultural programmes organized by Sanatan Dharma Seva Trust across India.",
};

export default function EventsPage() {
  return <EventsPageClient />;
}
