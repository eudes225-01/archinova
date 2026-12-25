import styles from "./Logo.module.css";

type LogoProps = {
  /** "auto" suit le thème ; "light" force la version claire (surfaces sombres). */
  variant?: "auto" | "light" | "dark";
  /** n'affiche que le mark (sans le wordmark). */
  markOnly?: boolean;
  className?: string;
};

/**
 * Logo ArchiNova — mark vectoriel + wordmark typographique.
 * Le mark reprend le motif du logo officiel (échafaudage + deux tours, barre
 * orange de marque). Les parties structurelles utilisent `currentColor`
 * (navy sur fond clair, crème sur fond sombre) ; la barre reste orange.
 * Le lockup raster complet existe par ailleurs dans /public/brand/.
 */
export function Logo({ variant = "auto", markOnly = false, className }: LogoProps) {
  const cls = [styles.logo, styles[variant], className].filter(Boolean).join(" ");

  return (
    <span className={cls}>
      <svg
        className={styles.mark}
        viewBox="0 0 36 40"
        role="img"
        aria-label="ArchiNova"
        focusable="false"
      >
        {/* échafaudage — traits techniques */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.5">
          <line x1="9" y1="3" x2="9" y2="37" />
          <line x1="14" y1="3" x2="14" y2="37" />
          <line x1="19" y1="3" x2="19" y2="37" />
          <line x1="24" y1="3" x2="24" y2="37" />
          <line x1="29" y1="3" x2="29" y2="37" />
          <line x1="8" y1="13" x2="30" y2="13" />
          <line x1="8" y1="29" x2="30" y2="29" />
        </g>
        {/* tour navy + toit */}
        <rect x="20" y="12" width="7" height="25" fill="currentColor" />
        <path
          d="M20 12 L23.5 7 L27 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        {/* barre orange de marque */}
        <rect x="12" y="16" width="4" height="21" fill="var(--c-signal-500)" />
      </svg>

      {!markOnly && (
        <span className={styles.wordmark} aria-hidden="true">
          ArchiNova
        </span>
      )}
    </span>
  );
}
