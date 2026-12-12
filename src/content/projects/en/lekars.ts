import heroImg from "../../../assets/thumbnails/case-lekars.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Multiservicios Lekars 28, CA",
  theme: "dark",
  tags: ["social-media", "flyers", "organic-growth", "branding"],
  videoBorder: false,
  description:
    "Administrador de Redes Sociales (2025). Gestión de cuentas de Instagram y Facebook, planificación de contenido, diseño de flyers promocionales y crecimiento sostenido de la comunidad durante el período de pasantías.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Caso Multiservicios Lekars 28 — Redes Sociales y Flyers",
        caption: "Administración de Instagram y Facebook con crecimiento de +500 seguidores en pasantías",
      },
    },
    {
      type: "list",
      props: {
        title: "Resultados clave",
        items: [
          "Administración de cuentas oficiales de Instagram y Facebook alineadas a la identidad de la empresa.",
          "Diseño de flyers y piezas gráficas para promociones y servicios con imagen visual uniforme.",
          "Crecimiento orgánico de la comunidad con un aumento aproximado de 500 seguidores durante las pasantías.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
