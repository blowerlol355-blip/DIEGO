import heroImg from "../../../assets/thumbnails/mkt-community.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Community Management",
  theme: "dark",
  tags: ["community", "social-media", "copywriting", "organic-growth"],
  videoBorder: false,
  description:
    "Gestión integral de redes sociales con enfoque en constancia, voz de marca y conexión real con la audiencia. Planificación de calendarios editoriales, publicación de alto valor (hasta 5 veces por semana) y seguimiento de métricas.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Community Management y Gestión de Redes Sociales",
        caption: "Planificación editorial, constancia de publicación e interacción con la comunidad",
      },
    },
    {
      type: "list",
      props: {
        title: "Qué incluye este servicio",
        items: [
          "Administración activa de Instagram, Facebook y canales digitales de la marca.",
          "Planificación de parrillas de contenido alineadas a objetivos comerciales.",
          "Redacción de copys persuasivos y comunicación asertiva con la comunidad.",
          "Seguimiento de alcance orgánico e interacción para optimizar resultados.",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Enfoque de trabajo",
        text: "Cada publicación responde a una estrategia clara: mantener una presencia constante, fortalecer el posicionamiento de la marca y transformar seguidores en clientes potenciales.",
      },
    },
  ],
} as const satisfies ProjectContent;
