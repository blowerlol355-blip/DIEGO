import heroImg from "../../../assets/thumbnails/mkt-campanas.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Kampagnen & Briefings",
  theme: "dark",
  tags: ["campaigns", "briefing", "organic-growth", "community"],
  videoBorder: false,
  description:
    "Strukturierung von Werbekampagnen und kreativen Briefings zur Steigerung der organischen Reichweite und Sichtbarkeit.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Kampagnen & Organische Reichweite",
        caption: "Kreative Briefings und Wachstumsstrategien",
      },
    },
    {
      type: "list",
      props: {
        title: "Methodik",
        items: [
          "Erstellung klarer Briefings mit Zielen, Zielgruppe und Tonalität.",
          "Kreative Konzepte zur Maximierung organischer Aufrufe.",
          "Auswertung der Kampagnenleistung für nachhaltiges Wachstum.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
