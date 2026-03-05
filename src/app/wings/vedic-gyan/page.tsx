import type { Metadata } from "next";
import { VedicGyanPageClient } from "./VedicGyanPageClient";

export const metadata: Metadata = {
  title: "Vedic Gyan Kendra | Preserving the Sacred Science of the Vedas",
  description:
    "Explore SDST flagship wing dedicated to Vedic education, supporting scholars, and authentic Gurukul tradition training custodians of an unbroken lineage of knowledge.",
};

export default function VedicGyanPage() {
  return <VedicGyanPageClient />;
}
