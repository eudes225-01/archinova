import Link from "next/link";
import { Logo } from "./Logo";
import { CollaborationBand } from "./CollaborationBand";
import { SocialIcon } from "./SocialIcon";
import {
  primaryNav,
  services,
  contact,
  site,
  socials,
} from "@/lib/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container--wide">
        <CollaborationBand />

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Logo variant="light" />
            <p className={styles.tagline}>
              Startup d&apos;innovation dans le BTP, basée à {contact.location}.
            </p>
            <ul className={styles.socials}>
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className={styles.social}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <SocialIcon name={s.icon} className={styles.socialIcon} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Pied de page" className={styles.linksCol}>
            <p className="overline">Navigation</p>
            <ul>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.linksCol}>
            <p className="overline">Expertises</p>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link href="/expertises" className={styles.footLink}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.legal}>
          <p>
            © {year} {site.name} — {contact.location}. Tous droits réservés.
          </p>
          <Link href="/credits-visuels" className={styles.footLink}>Crédits des visuels</Link>
          <p className={styles.slogan}>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
