import type { Metadata } from "next";
import { ContactDesk } from "@/components/ContactDesk";
import { contact } from "@/lib/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Présenter un besoin",
  description:
    "Contactez ArchiNova à Lokossa (Bénin) pour vos plans de construction, calculs de métrés et suivi de chantier. Formulaire ou WhatsApp.",
};

export default function ContactPage() {
  return (
    <section className={`section container--wide ${styles.wrap}`}>
      <div className={styles.head}>
        <p className="overline">Contact</p>
        <h1 className={styles.title}>Présentez-nous votre besoin.</h1>
      </div>

      <ContactDesk
        aside={
          <aside className={styles.aside} aria-label="Nous joindre directement">
            <p className="overline">Plus direct</p>
            <a
              href={contact.whatsapp}
              className={styles.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className={styles.channel}>WhatsApp</span>
              <span className={styles.phone}>
                {contact.phoneDisplay}
                <span className={styles.arrow} aria-hidden="true">
                  ↗︎
                </span>
              </span>
            </a>
            <dl className={styles.meta}>
              <div>
                <dt>Email</dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className={styles.metaLink}
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Localisation</dt>
                <dd>{contact.location}</dd>
              </div>
            </dl>
          </aside>
        }
      />
    </section>
  );
}
