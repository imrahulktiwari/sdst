import type { Metadata } from "next";
import { VolunteerPageClient } from "./VolunteerPageClient";

export const metadata: Metadata = {
  title: "Volunteer with Us",
  description:
    "Join the Sanatan Dharma Seva Trust as a volunteer. Contribute your skills in Vedic teaching, healthcare, food distribution, or digital media for the service of humanity.",
};

export default function VolunteerPage() {
  return <VolunteerPageClient />;
}
