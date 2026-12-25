import type { Metadata } from "next";
import { Mask } from "@/components/Mask";
import { TabHero } from "@/components/TabHero";
import { contact } from "@/lib/site";
import styles from "./a-propos.module.css";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "ArchiNova, start-up d'innovation dans le BTP à Lokossa (Bénin) : notre mission, notre conviction et notre approche.",
};

const PILIERS = [
  {
    k: "Mission",
    t: "Contribuer à une meilleure préparation et à une meilleure conduite des projets de construction, en leur donnant vie de manière sûre et professionnelle.",
  },
  {
    k: "Conviction",
    t: "Un projet représente souvent bien plus qu'un bâtiment : un investissement, un rêve, parfois l'aboutissement de plusieurs années d'efforts. Chaque projet mérite sérieux et attention.",
  },
  {
    k: "Au-delà des services",
    t: "Faire d'ArchiNova un espace de partage, de conseils et de découverte autour de la construction, du génie civil et des solutions innovantes dans le BTP.",
  },
];

export default function AProposPage() {
  return (
    <>
      <TabHero
        image="/brand/a-propos-villa-tropicale.png"
        imageAlt="Villa contemporaine dans un environnement tropical"
        kicker="À propos"
        title={
          <>
            Une start-up d&apos;<em>innovation</em> au service du BTP.
          </>
        }
        lead={`Chaque projet de construction commence par une idée. Pour lui donner vie, il faut aussi une bonne préparation, des choix réfléchis et un accompagnement adapté. C'est dans cet esprit qu'ArchiNova voit le jour à ${contact.location}.`}
        primary={{ label: "Présenter un besoin", href: "/contact" }}
      />

      <section className="section container--wide">
        <div className={styles.cols}>
          {PILIERS.map((p, i) => (
            <Mask key={p.k} delay={i * 90} className={styles.col}>
              <p className="overline">{p.k}</p>
              <p className={styles.colText}>{p.t}</p>
            </Mask>
          ))}
        </div>
      </section>

    </>
  );
}
