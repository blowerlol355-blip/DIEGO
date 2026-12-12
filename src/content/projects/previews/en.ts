import thumbnailCommunity from "../../../assets/thumbnails/mkt-community.jpg";
import thumbnailIdentidad from "../../../assets/thumbnails/mkt-identidad.jpg";
import thumbnailCampanas from "../../../assets/thumbnails/mkt-campanas.jpg";
import thumbnailContenido from "../../../assets/thumbnails/mkt-contenido.jpg";
import thumbnailRareBloat from "../../../assets/thumbnails/case-rarebloat.jpg";
import thumbnailLekars from "../../../assets/thumbnails/case-lekars.jpg";
import thumbnailCasaYumi from "../../../assets/thumbnails/case-casayumi.jpg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Community Management",
    slug: "community",
    category: "service",
    thumbnail: thumbnailCommunity,
    description: "Gestión estratégica de redes sociales, calendarios editoriales y constancia de marca",
  },
  {
    title: "Identidad Visual",
    slug: "identidad",
    category: "service",
    thumbnail: thumbnailIdentidad,
    description: "Construcción de estética coherente y profesional para todas tus plataformas digitales",
  },
  {
    title: "Campañas & Briefings",
    slug: "campanas",
    category: "service",
    thumbnail: thumbnailCampanas,
    description: "Planificación creativa enfocada en alcance orgánico y crecimiento de comunidad",
  },
  {
    title: "Diseño Publicitario",
    slug: "contenido",
    category: "service",
    thumbnail: thumbnailContenido,
    description: "Flyers, promociones y piezas gráficas de alto impacto para Instagram y Facebook",
  },
  {
    title: "Rarebloat",
    slug: "rarebloat",
    category: "project",
    thumbnail: thumbnailRareBloat,
    description: "2026 – Actualidad · Community Manager, identidad visual y campañas (+2.389 vistas)",
  },
  {
    title: "Multiservicios Lekars 28",
    slug: "lekars",
    category: "project",
    thumbnail: thumbnailLekars,
    description: "2025 · Administrador de Redes Sociales, flyers promocionales (+500 seguidores)",
  },
  {
    title: "Casa Yumi",
    slug: "casayumi",
    category: "project",
    thumbnail: thumbnailCasaYumi,
    description: "2022 – 2025 · Encargado de redes sociales, diseño y organización de publicaciones",
  },
] as const satisfies ProjectPreview[];
