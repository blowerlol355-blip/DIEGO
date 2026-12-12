import heroImg from "../../../assets/thumbnails/mkt-identidad.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Identidad Visual",
  theme: "dark",
  tags: ["branding", "flyers", "social-media"],
  videoBorder: false,
  description:
    "Diseño de identidad visual y sistemas gráficos coherentes para que tu marca transmita profesionalismo y sea reconocible al instante en todas las plataformas digitales.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Diseño de Identidad Visual y Branding",
        caption: "Construcción de sistemas visuales, paletas y lineamientos de marca",
      },
    },
    {
      type: "list",
      props: {
        title: "Entregables principales",
        items: [
          "Definición de línea estética, paleta cromática y tipografías para redes sociales.",
          "Diseño de plantillas reutilizables para publicaciones, carruseles e historias.",
          "Uniformidad visual en feeds de Instagram y páginas de Facebook.",
          "Adaptación gráfica de promociones y lanzamientos sin perder coherencia de marca.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
