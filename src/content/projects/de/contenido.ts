import heroImg from "../../../assets/thumbnails/mkt-contenido.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Werbegrafik & Flyer",
  theme: "dark",
  tags: ["flyers", "branding", "campaigns", "social-media"],
  videoBorder: false,
  description:
    "Gestaltung von Werbematerialien, digitalen Flyern und wirkungsvollen Grafiken für Produkte, Dienstleistungen und Aktionen.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Werbegrafik & Digitale Flyer",
        caption: "Visuelle Gestaltung für digitale Kampagnen und Social Media",
      },
    },
    {
      type: "list",
      props: {
        title: "Design-Leistungen",
        items: [
          "Digitale Flyer für Aktionen, Rabatte und Unternehmensservices.",
          "Werbemittel für Feed-Posts, Stories und Messenger-Kanäle.",
          "Klare visuelle Hierarchie und starke Handlungsaufforderungen.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
