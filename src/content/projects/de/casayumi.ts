import heroImg from "../../../assets/thumbnails/case-casayumi.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Casa Yumi",
  theme: "dark",
  tags: ["social-media", "community", "flyers"],
  videoBorder: false,
  description:
    "Social-Media-Verantwortlicher (2022 – 2025). Zuständig für die Planung, grafische Gestaltung und Organisation der Unternehmensbeiträge in sozialen Netzwerken.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Casa Yumi — Content-Planung & Visueller Feed",
        caption: "Redaktionsorganisation und Feed-Gestaltung (2022 – 2025)",
      },
    },
    {
      type: "list",
      props: {
        title: "Tätigkeiten",
        items: [
          "Organisation und regelmäßige Planung von Veröffentlichungen.",
          "Gestaltung von Grafiken und visuellem Content für den digitalen Auftritt.",
          "Kontinuierliche Pflege der Social-Media-Kanäle.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
