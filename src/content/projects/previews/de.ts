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
    description: "Strategisches Social-Media-Management, Redaktionspläne und Markenpräsenz",
  },
  {
    title: "Visuelle Identität",
    slug: "identidad",
    category: "service",
    thumbnail: thumbnailIdentidad,
    description: "Konsistente und professionelle Ästhetik über alle digitalen Plattformen hinweg",
  },
  {
    title: "Kampagnen & Briefings",
    slug: "campanas",
    category: "service",
    thumbnail: thumbnailCampanas,
    description: "Kreative Planung mit Fokus auf organische Reichweite und Community-Wachstum",
  },
  {
    title: "Werbegrafik & Flyer",
    slug: "contenido",
    category: "service",
    thumbnail: thumbnailContenido,
    description: "Flyer, Promotions und Grafikdesign für Instagram und Facebook",
  },
  {
    title: "Rarebloat",
    slug: "rarebloat",
    category: "project",
    thumbnail: thumbnailRareBloat,
    description: "2026 – Heute · Community Manager, visuelle Identität & Kampagnen (+2.389 Aufrufe)",
  },
  {
    title: "Multiservicios Lekars 28",
    slug: "lekars",
    category: "project",
    thumbnail: thumbnailLekars,
    description: "2025 · Social-Media-Manager, Werbeflyer (+500 Follower)",
  },
  {
    title: "Casa Yumi",
    slug: "casayumi",
    category: "project",
    thumbnail: thumbnailCasaYumi,
    description: "2022 – 2025 · Social-Media-Verantwortlicher, Design & Content-Planung",
  },
] as const satisfies ProjectPreview[];
