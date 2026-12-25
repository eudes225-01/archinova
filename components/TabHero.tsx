import { Button } from "./Button";
import { Mask } from "./Mask";
import { bgSet } from "@/lib/media";
import styles from "./TabHero.module.css";

type Cta = { label: string; href: string };

type TabHeroProps = {
  /** base path sans extension — ex. "/brand/expertises-hero" (avif + webp + jpg) */
  image: string;
  kicker: string;
  title: React.ReactNode;
  lead: string;
  primary?: Cta;
  secondary?: Cta;
};

/**
 * Hero immersif plein écran partagé par les onglets intérieurs (même base que
 * l'accueil / Solutions). Motion = clip-wipe (Mask). 100svh : l'image couvre
 * toute la section. La route doit figurer dans `immersiveRoutes` (nav overlay).
 */
export function TabHero({
  image,
  kicker,
  title,
  lead,
  primary,
  secondary,
}: TabHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="tab-h">
      <div
        className={`bg-set ${styles.heroMedia}`}
        style={bgSet(image)}
        aria-hidden="true"
      />
      <div className={`container--wide ${styles.heroInner}`}>
        <Mask as="p" className={styles.kicker}>
          {kicker}
        </Mask>
        <Mask delay={90} className={styles.heroTitleMask}>
          <h1 id="tab-h" className={styles.heroTitle}>
            {title}
          </h1>
        </Mask>
        <Mask as="p" delay={190} className={styles.heroLead}>
          {lead}
        </Mask>
        {(primary || secondary) && (
          <Mask delay={290} className={styles.heroActions}>
            {primary && (
              <Button href={primary.href} arrow className={styles.heroCta}>
                {primary.label}
              </Button>
            )}
            {secondary && (
              <Button
                href={secondary.href}
                variant="outline"
                className={styles.heroGhost}
              >
                {secondary.label}
              </Button>
            )}
          </Mask>
        )}
      </div>
    </section>
  );
}
