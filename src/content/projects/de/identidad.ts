import heroImg from "../../../assets/thumbnails/mkt-identidad.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Visuelle Identität",
  theme: "dark",
  tags: ["branding", "flyers", "social-media"],
  videoBorder: false,
  description:
    "Entwicklung konsistenter visueller Identitäten und Grafiksysteme, damit Marken professionell und wiedererkennbar auf allen digitalen Plattformen auftreten.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Visuelle Identität & Branding",
        caption: "Markensysteme, Farbpaletten und visuelle Richtlinien",
      },
    },
    {
      type: "list",
      props: {
        title: "Ergebnisse",
        items: [
          "Definition von Ästhetik, Farbpalette und Typografie für Social Media.",
          "Wiederverwendbare Vorlagen für Posts, Karussells und Stories.",
          "Einheitliches Erscheinungsbild auf Instagram und Facebook.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
