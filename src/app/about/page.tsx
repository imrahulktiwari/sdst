import type { Metadata } from "next";
import { AboutPageClient } from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sanatan Dharma Seva Trust — our vision, mission, values, and the guiding principles of Dharma, Seva, Swadhyay, and Karuna that drive our work across India.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
