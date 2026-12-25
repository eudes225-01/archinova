"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { contactReasons, whatsappFor } from "@/lib/site";
import { LeadForm } from "./LeadForm";
import styles from "./CollaborationBand.module.css";

/**
 * Bandeau Collaboration (haut du footer). Une raison, trois champs : le
 * message part sur l'email d'ArchiNova avec la raison pour sujet. Raisons =
 * vrais boutons radio (flèches natives), stylés en grande typo.
 */
export function CollaborationBand() {
  const [topic, setTopic] = useState(contactReasons[0].topic);
  const pathname = usePathname();
  // /contact porte déjà son formulaire : pas de second formulaire en pied.
  if (pathname === "/contact") return null;

  const reason = contactReasons.find((r) => r.topic === topic)!;

  return (
    <section className={styles.band} aria-labelledby="collab-title">
      <div className={styles.side}>
        <p className="overline">Collaboration</p>
        <h2 id="collab-title" className={styles.title}>
          Pour quelle raison nous contactez-vous&nbsp;?
        </h2>
        <fieldset className={styles.reasons}>
          <legend className="visually-hidden">Raison du contact</legend>
          {contactReasons.map((r) => (
            <label key={r.topic} className={styles.reason}>
              <input
                type="radio"
                name="collab-topic"
                value={r.topic}
                checked={r.topic === topic}
                onChange={() => setTopic(r.topic)}
                className={styles.radio}
              />
              <span>{r.topic}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <LeadForm
        tone="dark"
        subject={`Collaboration — ${topic}`}
        topic={topic}
        showPhone={false}
        nameLabel="Nom"
        messageLabel="Message"
        messagePlaceholder={reason.hint}
        submitLabel="Envoyer"
        whatsappHref={whatsappFor(topic)}
      />
    </section>
  );
}
