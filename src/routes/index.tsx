import { createFileRoute } from "@tanstack/react-router";

import { KeretumLandingPage } from "@/components/keretum/keretum-landing-page";

export const Route = createFileRoute("/")({
  component: KeretumLandingPage,
  head: () => ({
    meta: [
      { title: "KERETUM | The Intelligent Route" },
      {
        name: "description",
        content:
          "Discover KERETUM, the intelligent logistics technology platform for smarter connections, coordinated operations and greater control.",
      },
      { property: "og:title", content: "KERETUM | The Intelligent Route" },
      {
        property: "og:description",
        content:
          "Smarter logistics. Better connections. Greater control. Discover KERETUM’s connected logistics platform.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});