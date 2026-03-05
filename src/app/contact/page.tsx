import type { Metadata } from "next";
import { ContactPageClient } from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Sanatan Dharma Seva Trust. Find office addresses, phone numbers, and email for our Delhi, Varanasi, and Jaipur locations.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
