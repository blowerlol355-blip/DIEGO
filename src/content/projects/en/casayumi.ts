import heroImg from "../../../assets/thumbnails/case-casayumi.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Casa Yumi",
  theme: "dark",
  tags: ["social-media", "community", "flyers"],
  videoBorder: false,
  description:
    "Encargado de Redes Sociales (2022 – 2025). Responsable integral de la presencia digital de la empresa, cumpliendo con la planificación, el diseño gráfico y la organización constante de publicaciones.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Caso Casa Yumi — Planificación y Diseño de Redes Sociales",
        caption: "Organización editorial y diseño continuo del feed digital (2022 – 2025)",
      },
    },
    {
      type: "list",
      props: {
        title: "Funciones desempeñadas",
        items: [
          "Organización y programación periódica del calendario de publicaciones.",
          "Diseño de piezas visuales y material gráfico para mantener activa la vitrina digital.",
          "Gestión diaria de redes sociales asegurando continuidad y orden comunicacional.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
