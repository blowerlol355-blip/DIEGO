import heroImg from "../../../assets/thumbnails/mkt-community.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Community Management",
  theme: "dark",
  tags: ["community", "social-media", "copywriting", "organic-growth"],
  videoBorder: false,
  description:
    "Ganzheitliches Social-Media-Management mit Fokus auf Kontinuität, Markenstimme und echte Bindung zur Zielgruppe. Planung von Redaktionskalendern und strategische Veröffentlichung (bis zu 5x pro Woche).",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Community Management & Social Media",
        caption: "Redaktionsplanung, regelmäßige Beiträge und aktive Community-Betreuung",
      },
    },
    {
      type: "list",
      props: {
        title: "Leistungsumfang",
        items: [
          "Aktive Verwaltung von Instagram, Facebook und digitalen Markenkanälen.",
          "Planung von Content-Kalendern abgestimmt auf Unternehmensziele.",
          "Überzeugende Texte und souveräne Community-Kommunikation.",
          "Analyse von organischer Reichweite und Engagement.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
