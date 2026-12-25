import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Pages publiques indexables (Projets & Ressources en maintenance exclues). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  const routes = [
    "",
    "/solutions",
    "/expertises",
    "/partenaires",
    "/a-propos",
    "/contact",
    "/credits-visuels",
  ];
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/credits-visuels" ? 0.2 : 0.7,
  }));
}
