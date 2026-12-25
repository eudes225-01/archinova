import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Civil Estimator" };

export default function CivilEstimatorPage() {
  return (
    <PlaceholderPage
      eyebrow="Solution"
      title="Civil Estimator"
      intent="Solution d'estimation développée par ArchiNova. Cette page présentera son objectif, son fonctionnement, ses fonctionnalités réelles et son statut — à partir des informations et captures officielles, sans rien inventer."
      planned={[
        "Présentation et objectif",
        "Fonctionnalités réelles (à renseigner depuis le produit)",
        "Captures d'écran",
        "Lien vers le produit : civilestimator-archinova.store",
      ]}
    />
  );
}
