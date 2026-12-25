import type { Metadata } from "next";
import { TabHero } from "@/components/TabHero";

export const metadata: Metadata = {
  title: "Ressources",
  description: "Conseils et ressources ArchiNova autour de la construction et du génie civil.",
};

export default function RessourcesPage() {
  return (
    <TabHero
      image="/media/ressources-architecte-plans.png"
      imageAlt="Architecte africain travaillant sur des plans et un modèle 3D"
      kicker="Ressources"
      title={<>Partager le savoir, <em>mieux bâtir</em>.</>}
      lead="Conseils, articles et ressources pratiques autour de la construction, du génie civil et des outils numériques du BTP."
      notice="Les ressources seront publiées ici au fur et à mesure de leur disponibilité."
      primary={{ label: "Présenter un besoin", href: "/contact" }}
    />
  );
}
