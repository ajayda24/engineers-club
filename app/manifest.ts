import type { MetadataRoute } from "next";
import { CLUB_NAME, TAGLINE } from "./data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${CLUB_NAME} — ${TAGLINE}`,
    short_name: CLUB_NAME,
    description:
      "One club for every branch. Hackathons, workshops, sports, games and tech talks.",
    start_url: "/",
    display: "standalone",
    background_color: "#eaeef3",
    theme_color: "#0054a8",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
