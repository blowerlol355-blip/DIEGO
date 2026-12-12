import heroImg from "../../../assets/thumbnails/mkt-campanas.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Campañas & Briefings",
  theme: "dark",
  tags: ["campaigns", "briefing", "organic-growth", "community"],
  videoBorder: false,
  description:
    "Estructuración de campañas publicitarias y briefings creativos diseñados para multiplicar el alcance orgánico, generar conversación y cumplir objetivos medibles de visibilidad.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Estrategia de Campañas y Alcance Orgánico",
        caption: "Briefings creativos y estrategias orientadas al crecimiento de visibilidad",
      },
    },
    {
      type: "list",
      props: {
        title: "Metodología",
        items: [
          "Elaboración de briefings claros con objetivos, público meta y tono comunicacional.",
          "Diseño de conceptos creativos orientados a maximizar visualizaciones orgánicas.",
          "Coordinación con equipos de trabajo para ejecutar lanzamientos en tiempo y forma.",
          "Evaluación de desempeño para replicar formatos ganadores.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
