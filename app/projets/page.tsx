import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Projets — En maintenance" };

export default function ProjetsPage() {
  return (
    <PlaceholderPage
      eyebrow="Projets"
      title="Nos réalisations"
      intent="Les réalisations et expérimentations documentées d'ArchiNova, sous forme d'études de cas : contexte, difficultés, démarche et résultats vérifiables. Les projets terminés, prototypes et travaux en cours y seront clairement distingués."
      maintenance
    />
  );
}
