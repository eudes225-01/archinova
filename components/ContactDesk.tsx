"use client";

import { useState } from "react";
import { contactReasons, services, whatsappFor } from "@/lib/site";
import { bgSet } from "@/lib/media";
import { LeadForm } from "./LeadForm";
import styles from "./ContactDesk.module.css";

/**
 * Cœur de /contact. « Ce sur quoi nous intervenons » = panneaux d'images
 * extensibles (un ouvert, les autres en bandes au titre pivoté) qui pilotent le
 * besoin du formulaire ; le menu du formulaire pilote les panneaux en retour.
 */
export function ContactDesk({ aside }: { aside: React.ReactNode }) {
  const [topic, setTopic] = useState(services[0].title);
  const reason = contactReasons.find((r) => r.topic === topic);

  return (
    <>
      <section className={styles.services} aria-labelledby="interventions">
        <p id="interventions" className="overline">
          Ce sur quoi nous intervenons
        </p>
        <div className={styles.panels}>
          {services.map((s) => {
            const on = s.title === topic;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                className={`bg-set ${styles.panel}`}
                onClick={() => setTopic(s.title)}
                style={bgSet(s.image)}
              >
                <span className={styles.panelTitle}>{s.title}</span>
                <span className={styles.panelBody} aria-hidden={!on}>
                  <span className={styles.panelSummary}>{s.summary}</span>
                  <span className={styles.panelState}>
                    {on ? "Besoin choisi" : "Choisir ce besoin"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className={styles.layout}>
        <div id="formulaire" className={styles.form}>
          <h2 className={styles.formTitle}>Écrivez-nous</h2>
          <LeadForm
            subject={`Nouvelle demande — ${topic}`}
            topics={contactReasons.map((r) => r.topic)}
            topicValue={topic}
            onTopicChange={setTopic}
            topicLabel="Votre besoin"
            messagePlaceholder={reason?.hint}
            submitLabel="Envoyer la demande"
            whatsappHref={whatsappFor(topic)}
            successText="Merci — votre demande est bien partie. Nous revenons vers vous rapidement."
          />
        </div>
        {aside}
      </div>
    </>
  );
}
