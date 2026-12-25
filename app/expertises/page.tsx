import type { Metadata } from "next";
import Image from "next/image";
import { Mask } from "@/components/Mask";
import { TabHero } from "@/components/TabHero";
import { services } from "@/lib/site";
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
        image="/brand/expertises-architecte-plans.png"
        imageAlt="Architecte étudiant un plan de construction"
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
              <div className={styles.shot}>
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 860px) 100vw, 45vw" />
              </div>
            </Mask>
          </article>
        ))}
      </section>

    </>
  );
}
