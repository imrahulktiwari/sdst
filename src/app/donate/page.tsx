import type { Metadata } from "next";
import { DonatePageClient } from "./DonatePageClient";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Sanatan Dharma Seva Trust\'s mission in Vedic education, healthcare, food distribution, and cultural preservation. All donations are 80G tax-deductible.",
};

export default function DonatePage() {
  return <DonatePageClient />;
}
