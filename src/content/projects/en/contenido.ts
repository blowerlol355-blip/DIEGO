import heroImg from "../../../assets/thumbnails/mkt-contenido.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "Diseño Publicitario",
  theme: "dark",
  tags: ["flyers", "branding", "campaigns", "social-media"],
  videoBorder: false,
  description:
    "Elaboración de piezas publicitarias, flyers promocionales y material gráfico directo y efectivo para destacar productos, servicios y ofertas especiales.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: heroImg,
        alt: "Diseño Publicitario y Flyers Digitales",
        caption: "Composición gráfica publicitaria para formatos digitales y redes sociales",
      },
    },
    {
      type: "list",
      props: {
        title: "Piezas que diseño",
        items: [
          "Flyers digitales para promociones, descuentos y servicios corporativos.",
          "Piezas publicitarias adaptadas a formatos de feed, stories y mensajería.",
          "Composición visual enfocada en jerarquía de lectura y llamado a la acción.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
