import type { Metadata } from "next";
import { ImpactPageClient } from "./ImpactPageClient";

export const metadata: Metadata = {
  title: "Our Impact | Transparency & Results",
  description:
    "Explore the real-world impact of Sanatan Dharma Seva Trust through key performance indicators, regional growth charts, and verified success stories.",
};

export default function ImpactPage() {
  return <ImpactPageClient />;
}
