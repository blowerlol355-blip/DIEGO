import heroImg from "../../../assets/thumbnails/case-lekars.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Multiservicios Lekars 28, CA",
  theme: "dark",
  tags: ["social-media", "flyers", "organic-growth", "branding"],
  videoBorder: false,
  description:
    "Social-Media-Manager (2025). Verwaltung von Instagram und Facebook, Gestaltung von Werbeflyern und organisches Community-Wachstum von rund 500 Followern während des Praktikums.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Multiservicios Lekars 28 — Social Media & Flyer",
        caption: "Betreuung von Instagram und Facebook mit +500 neuen Followern",
      },
    },
    {
      type: "list",
      props: {
        title: "Wichtige Ergebnisse",
        items: [
          "Verwaltung der offiziellen Instagram- und Facebook-Konten.",
          "Design von Flyern und Grafiken für Aktionen und Dienstleistungen.",
          "Steigerung der Community um ca. 500 Follower während des Praktikums.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
