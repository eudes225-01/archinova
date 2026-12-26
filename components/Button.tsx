import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "solid" | "outline" | "ghost";
type Size = "md" | "lg";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Affiche la flèche « ↗︎ » caractéristique du CTA principal. */
  arrow?: boolean;
  className?: string;
};

/**
 * CTA du site. S'appuie sur next/link pour les routes internes et une
 * balise <a> pour les liens externes, en conservant le même rendu.
 */
export function Button({
  href,
  children,
  variant = "solid",
  size = "md",
  arrow = false,
  className,
}: ButtonProps) {
  const isExternal = /^https?:\/\//.test(href);
  const cls = [styles.btn, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          ↗︎
        </span>
      )}
    </>
  );

  if (isExternal) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      {content}
    </Link>
  );
}
