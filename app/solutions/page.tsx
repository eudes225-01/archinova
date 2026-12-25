import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Mask } from "@/components/Mask";
import { solutions } from "@/data/solutions";
import styles from "./solutions.module.css";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Les outils numériques développés par ArchiNova pour le BTP — à commencer par Civil Estimator (métré & DQE, en francs CFA).",
};

const STATUS_LABEL: Record<string, string> = {
  disponible: "Disponible",
  beta: "Bêta",
  "en-developpement": "En développement",
  concept: "Concept",
};

export default function SolutionsPage() {
  return (
    <>
      {/* HERO — product-led, modèle de l'accueil, motion propre (clip-wipe) */}
      <section className={styles.hero} aria-labelledby="sol-h">
        <div className={styles.heroMedia} aria-hidden="true"><Image src="/brand/solutions-bim-conception.png" alt="" fill sizes="100vw" priority /></div>
        <div className={`container--wide ${styles.heroInner}`}>
          <Mask as="p" className={styles.kicker}>
            Solutions numériques
          </Mask>
          <Mask delay={90} className={styles.heroTitleMask}>
            <h1 id="sol-h" className={styles.heroTitle}>
              Des outils nés d&apos;un <em>besoin précis</em>.
            </h1>
          </Mask>
          <Mask as="p" delay={190} className={styles.heroLead}>
            ArchiNova conçoit des outils numériques à partir de problèmes
            concrets du terrain. Aujourd&apos;hui, une solution disponible&nbsp;:
            Civil Estimator.
          </Mask>
          <Mask delay={290} className={styles.heroActions}>
            <Button href="#civil-estimator" arrow className={styles.heroCta}>
              Voir Civil Estimator
            </Button>
            <Button
              href="/contact"
              variant="outline"
              className={styles.heroGhost}
            >
              Présenter un besoin
            </Button>
          </Mask>
        </div>
      </section>

      {/* FEATURE — blocs produit (détail réel) */}
      <section className="section container--wide">
        {solutions.map((sol) => (
          <article key={sol.id} id={sol.slug} className={styles.feature}>
            <div className={styles.text}>
              <Mask className={styles.topRow}>
                <h2 className={styles.name}>{sol.name}</h2>
                <span
                  className={`${styles.badge} ${
                    sol.status === "disponible" ? styles.badgeLive : ""
                  }`}
                >
                  {STATUS_LABEL[sol.status]}
                </span>
              </Mask>

              <Mask as="p" delay={70} className={styles.summary}>
                {sol.summary}
              </Mask>

              {sol.highlights.length > 0 && (
                <Mask as="ul" delay={140} className={styles.points}>
                  {sol.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </Mask>
              )}

              {sol.context && (
                <Mask as="p" delay={210} className={styles.context}>
                  {sol.context}
                </Mask>
              )}

              <Mask delay={280} className={styles.actions}>
                {sol.externalUrl && (
                  <Button href={sol.externalUrl} arrow>
                    Voir le produit
                  </Button>
                )}
                <Button href={`/solutions/${sol.slug}`} variant="outline">
                  En savoir plus
                </Button>
              </Mask>
            </div>

            <Mask from="right" delay={120} className={styles.visual}>
              {sol.image ? (
                <div className={styles.shot}>
                  <Image src={sol.image} alt={`Capture de l’interface ${sol.name}`} fill sizes="(max-width: 860px) 100vw, 45vw" />
                </div>
              ) : null}
            </Mask>
          </article>
        ))}
      </section>

      {/* ET APRÈS — honnête, pas de produit inventé */}
      <section className="section--tight container--wide">
        <Mask className={styles.more}>
          <p className="overline">Et après</p>
          <h2 className={styles.moreTitle}>
            D&apos;autres outils viendront, nés des mêmes besoins.
          </h2>
          <p className={styles.moreText}>
            La structure du site accueillera de nouvelles solutions dès
            qu&apos;elles seront disponibles — sans rien promettre qui ne le soit
            pas encore.
          </p>
          <Button href="/contact" variant="outline" arrow>
            Un outil spécifique en tête&nbsp;?
          </Button>
        </Mask>
      </section>
    </>
  );
}
