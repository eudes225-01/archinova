import Image from "next/image";
import styles from "./Logo.module.css";

type LogoProps = {
  variant?: "auto" | "light" | "dark";
  markOnly?: boolean;
  className?: string;
};

function Mark() {
  return (
    <svg className={styles.mark} viewBox="0 0 36 40" role="img" aria-label="ArchiNova" focusable="false">
      <g stroke="currentColor" strokeWidth="1" opacity="0.5">
        <line x1="9" y1="3" x2="9" y2="37" /><line x1="14" y1="3" x2="14" y2="37" />
        <line x1="19" y1="3" x2="19" y2="37" /><line x1="24" y1="3" x2="24" y2="37" />
        <line x1="29" y1="3" x2="29" y2="37" /><line x1="8" y1="13" x2="30" y2="13" />
        <line x1="8" y1="29" x2="30" y2="29" />
      </g>
      <rect x="20" y="12" width="7" height="25" fill="currentColor" />
      <path d="M20 12 L23.5 7 L27 12" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="12" y="16" width="4" height="21" fill="var(--c-signal-500)" />
    </svg>
  );
}

export function Logo({ variant = "auto", markOnly = false, className }: LogoProps) {
  const cls = [styles.logo, styles[variant], className].filter(Boolean).join(" ");

  if (markOnly) {
    return <span className={cls}><Mark /></span>;
  }

  if (variant === "auto") {
    return (
      <span className={cls}>
        <Image className={`${styles.logoImage} ${styles.darkImage}`} src="/brand/archinova-transparent.png" alt="ArchiNova" width={440} height={290} />
        <Image className={`${styles.logoImage} ${styles.lightImage}`} src="/brand/archinova-transparent-light.png" alt="" aria-hidden="true" width={440} height={290} />
      </span>
    );
  }

  return (
    <span className={cls}>
      <Image className={styles.logoImage} src={variant === "light" ? "/brand/archinova-transparent-light.png" : "/brand/archinova-transparent.png"} alt="ArchiNova" width={440} height={290} />
    </span>
  );
}
