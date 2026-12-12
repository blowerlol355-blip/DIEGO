import heroImg from "../../../assets/thumbnails/case-rarebloat.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Rarebloat",
  theme: "dark",
  tags: ["community", "branding", "campaigns", "briefing", "organic-growth"],
  videoBorder: false,
  live: "https://rarebloat.com/",
  description:
    "Community Manager (2026 – Heute). Betreuung der Social-Media-Kanäle mit 5 Beiträgen pro Woche, visueller Identität, Werbegrafiken sowie Kampagnen und Briefings mit bis zu 2.389 organischen Aufrufen.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Rarebloat — Community Management & Markenidentität",
        caption: "Content-Strategie (5x/Woche) und Kampagnen mit +2.389 organischen Aufrufen",
      },
    },
    {
      type: "list",
      props: {
        title: "Aufgaben & Erfolge",
        items: [
          "Betreuung der Social-Media-Kanäle mit 5 wöchentlichen Beiträgen.",
          "Gestaltung der visuellen Identität und konsistenter Werbemittel.",
          "Kampagnen und Briefings, die einen Beitrag auf 2.389 organische Aufrufe brachten.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
