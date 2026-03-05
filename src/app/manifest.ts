import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sanatan Dharma Seva Trust",
    short_name: "SDST",
    description:
      "Serving Humanity With Eternal Values — Vedic Education, Healthcare, Food Distribution & Cultural Preservation",
    start_url: "/",
    display: "standalone",
    background_color: "#0A1128",
    theme_color: "#D4A017",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
