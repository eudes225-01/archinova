import type { Metadata } from "next";
import { TabHero } from "@/components/TabHero";

export const metadata: Metadata = {
  title: "Projets",
  description: "Les réalisations et projets de construction accompagnés par ArchiNova.",
};

export default function ProjetsPage() {
  return (
    <TabHero
      image="/media/projets-supervision-chantier.png"
      imageAlt="Ingénieur supervisant un chantier de construction au coucher du soleil"
      kicker="Projets"
      title={<>Nos <em>réalisations</em>.</>}
      lead="Découvrez les projets de construction accompagnés par ArchiNova, de la préparation des plans au suivi du chantier."
      notice="Les études de cas détaillées seront publiées ici dès qu’elles seront disponibles."
      primary={{ label: "Présenter un besoin", href: "/contact" }}
    />
  );
}
