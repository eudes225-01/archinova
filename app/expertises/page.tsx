import type { Metadata } from "next";
import { Mask } from "@/components/Mask";
import { TabHero } from "@/components/TabHero";
import { services } from "@/lib/site";
import { bgSet } from "@/lib/media";
import styles from "./expertises.module.css";

export const metadata: Metadata = {
  title: "Expertises",
  description:
    "Plans de construction, calcul de métrés et suivi de chantier : les expertises d'ArchiNova pour préparer et conduire vos projets de construction.",
};

export default function ExpertisesPage() {
  return (
    <>
      <TabHero
        image="/brand/expertises-hero"
        kicker="Expertises"
        title={
          <>
            Préparer et <em>conduire</em> vos projets de construction.
          </>
        }
        lead="ArchiNova intervient sur les étapes qui conditionnent la réussite d'un chantier — de la préparation à l'exécution."
        primary={{ label: "Présenter un besoin", href: "/contact" }}
        secondary={{ label: "Voir les expertises", href: "#expertises" }}
      />

      <section id="expertises" className="section container--wide">
        {services.map((s) => (
          <article key={s.id} className={styles.block}>
            <div className={styles.text}>
              <Mask as="h2" delay={80} className={styles.title}>
                {s.title}
              </Mask>
              <Mask as="p" delay={150} className={styles.lead}>
                {s.summary}
              </Mask>
            </div>
            <Mask from="right" delay={120} className={styles.visual}>
              <div
                className={`bg-set ${styles.shot}`}
                aria-hidden="true"
                style={bgSet(s.image)}
              />
            </Mask>
          </article>
        ))}
      </section>

    </>
  );
}
