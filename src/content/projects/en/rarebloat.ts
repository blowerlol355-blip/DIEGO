import heroImg from "../../../assets/thumbnails/case-rarebloat.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Rarebloat",
  theme: "dark",
  tags: ["community", "branding", "campaigns", "briefing", "organic-growth"],
  videoBorder: false,
  live: "https://rarebloat.com/",
  description:
    "Community Manager (2026 – Actualidad). Gestión integral de las redes sociales de la marca, diseñando su identidad visual, piezas publicitarias, campañas y briefings que impulsaron una publicación a 2.389 visualizaciones orgánicas.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Caso Rarebloat — Community Management e Identidad Visual",
        caption: "Estrategia de contenido semanal (5x/semana) y campañas con +2.389 visualizaciones orgánicas",
      },
    },
    {
      type: "list",
      props: {
        title: "Responsabilidades y logros",
        items: [
          "Gestión de redes sociales publicando 5 veces por semana con contenido alineado a la estrategia de marca.",
          "Diseño de identidad visual y piezas publicitarias con estética consistente y profesional en todas las plataformas.",
          "Creación de campañas y briefings que impulsaron una publicación a 2.389 visualizaciones, mejorando el alcance orgánico.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
