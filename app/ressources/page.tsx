import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Ressources — ArchiNova" };

export default function RessourcesPage() {
  return (
    <PlaceholderPage
      eyebrow="Ressources"
      title="Partage & conseils"
      intent="Un espace de partage, de conseils et de découverte autour de la construction, du génie civil et des solutions innovantes dans le BTP. Articles, tutoriels et documents techniques y seront publiés dès que leur contenu sera disponible."
      image="/media/ressources-architecte-plans.png"
      imageAlt="Architecte africain étudiant des plans de bâtiment et un modèle 3D sur écran"
      maintenance
    />
  );
}
