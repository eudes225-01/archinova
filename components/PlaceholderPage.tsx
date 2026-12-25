import { Button } from "./Button";
import styles from "./PlaceholderPage.module.css";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  intent: string;
  /** ce que la page accueillera, honnêtement (pas de faux contenu) */
  planned?: string[];
  /** rubrique momentanément en travaux de maintenance */
  maintenance?: boolean;
};

/**
 * Gabarit d'une page de rubrique encore en construction, ou momentanément en
 * travaux de maintenance. Affiche l'INTENTION réelle de la page plutôt qu'un
 * faux contenu de remplissage.
 */
export function PlaceholderPage({
  eyebrow,
  title,
  intent,
  planned,
  maintenance = false,
}: PlaceholderPageProps) {
  return (
    <section className={`section container--wide ${styles.wrap}`}>
      <p className={`overline ${styles.index}`}>
        {eyebrow}
      </p>
      <h1 className={styles.title}>{title}</h1>
      <p className={`measure ${styles.intent}`}>{intent}</p>

      {!maintenance && planned && planned.length > 0 && (
        <div className={styles.planned}>
          <p className="overline">Contenu à venir</p>
          <ul>
            {planned.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      {maintenance ? (
        <div className={`${styles.note} ${styles.noteMaint}`}>
          <span className={styles.dot} aria-hidden="true" />
          En travaux de maintenance — cette rubrique est momentanément
          indisponible et sera de nouveau accessible prochainement.
        </div>
      ) : (
        <div className={styles.note}>
          <span className={styles.dot} aria-hidden="true" />
          Rubrique en construction — structure prête à recevoir les contenus
          définitifs.
        </div>
      )}

      <Button href="/" variant="outline">
        ← Retour à l&apos;accueil
      </Button>
    </section>
  );
}
