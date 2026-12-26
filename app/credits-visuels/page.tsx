import type { Metadata } from "next";
import Link from "next/link";
import styles from "./credits.module.css";

export const metadata: Metadata = {
  title: "Crédits des visuels",
  description: "Sources et licences des photos utilisées sur le site ArchiNova.",
};

const credits = [
  {
    title: "Chantier de Glo-Djigbé",
    author: "Fawaz.tairou",
    source: "https://commons.wikimedia.org/wiki/File:GDIZ_en_chantier_au_Bénin_03.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Plans de construction",
    author: "Lorenzo Cafaro",
    source: "https://commons.wikimedia.org/wiki/File:Architecture-1857175_1280.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Tour BCEAO, Cotonou",
    author: "Adoscam",
    source: "https://commons.wikimedia.org/wiki/File:BCEAO_tower_Cotonou,_Benin.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Bâtiment en béton",
    author: "Dmitri Popov",
    source: "https://commons.wikimedia.org/wiki/File:Concrete_building_at_angle_(Unsplash).jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
];

export default function VisualCreditsPage() {
  return (
    <section className={`section container--wide ${styles.page}`}>
      <p className="overline">Transparence</p>
      <h1>Crédits des visuels</h1>
      <p className={styles.intro}>Les photos d’architecture présentées sur ce site sont des photographies réelles, utilisées avec les licences indiquées ci-dessous. Le visuel de conception architecturale est une image générée fournie par ArchiNova.</p>
      <div className={styles.list}>
        {credits.map((credit, index) => (
          <article className={styles.item} key={credit.title}>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{credit.title}</h2><p>Photo : {credit.author}</p></div>
            <div className={styles.links}><Link href={credit.source} target="_blank" rel="noopener noreferrer">Source photo ↗︎</Link><Link href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license} ↗︎</Link></div>
          </article>
        ))}
      </div>
      <p className={styles.note}>Les visuels générés « Espace de conception architecturale moderne », « Plans d’architecture en cours de traçage », « Collaboration sur plans architecturaux », « Chantier de construction en plein air », « Superviseur sur chantier de construction », « Villa moderne tropicale sous ciel bleu », « Architecte étudiant des plans de construction », « Collaboration autour de plans architecturaux » et « Architecte africain au travail sur plans 3D », ainsi que la capture CivilEstimator et sa vidéo de démonstration, ont été fournis par ArchiNova. Le logo ArchiNova provient des fichiers de marque utilisés par ArchiNova Academy.</p>
      <Link className={styles.back} href="/">Retour à l’accueil <span aria-hidden="true">↗︎</span></Link>
    </section>
  );
}
