"use client";

import { useState } from "react";
import { web3formsKey, contact } from "@/lib/site";
import styles from "./LeadForm.module.css";

type Status = "idle" | "loading" | "success" | "error";

type LeadFormProps = {
  /** Objet de l'email reçu par ArchiNova. */
  subject: string;
  /** Options du menu déroulant « type de demande » (optionnel). */
  topics?: string[];
  topicLabel?: string;
  nameLabel?: string;
  messageLabel?: string;
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
  /** Sujet imposé (champ caché) au lieu du menu `topics`. */
  topic?: string;
  /** Rendu sur fond sombre (bandeau Collaboration du footer). */
  tone?: "light" | "dark";
  /** Lien WhatsApp du repli (ex. message prérempli). */
  whatsappHref?: string;
  /** Menu `topics` piloté de l'extérieur (ex. panneaux de services). */
  topicValue?: string;
  onTopicChange?: (topic: string) => void;
  /** Exemple d'informations utiles, affiché dans le champ message. */
  messagePlaceholder?: string;
  showPhone?: boolean;
};

/**
 * Formulaire réutilisable (Contact, Partenaires…). Envoie réellement un email
 * à ArchiNova via Web3Forms (pas de back-end à héberger). Accessible, avec
 * honeypot anti-spam et états succès / erreur. Nécessite `web3formsKey`.
 */
export function LeadForm({
  subject,
  topics,
  topicLabel = "Votre demande",
  nameLabel = "Nom / Organisation",
  messageLabel = "Votre message",
  submitLabel = "Envoyer",
  successTitle = "Message envoyé ✓",
  successText = "Merci — nous revenons vers vous rapidement.",
  topic,
  tone = "light",
  whatsappHref = contact.whatsapp,
  topicValue,
  onTopicChange,
  messagePlaceholder,
  showPhone = true,
}: LeadFormProps) {
  const toneCls = tone === "dark" ? ` ${styles.dark}` : "";
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(
      new FormData(form).entries(),
    ) as Record<string, string>;

    // Honeypot : si rempli, c'est un robot — on ignore silencieusement.
    if (payload.botcheck) return;

    if (!web3formsKey) {
      setStatus("error");
      setError(
        "Le formulaire n'est pas encore configuré (clé Web3Forms manquante). En attendant, écrivez-nous sur WhatsApp.",
      );
      return;
    }

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: "Site ArchiNova",
          ...payload,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(
          json.message ??
            "Envoi impossible pour le moment. Réessayez ou écrivez-nous sur WhatsApp.",
        );
      }
    } catch {
      setStatus("error");
      setError(
        "Problème de connexion. Réessayez ou écrivez-nous sur WhatsApp.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className={`${styles.success}${toneCls}`} role="status">
        <p className={styles.successTitle}>{successTitle}</p>
        <p className={styles.successText}>{successText}</p>
      </div>
    );
  }

  return (
    <form
      className={`${styles.form}${toneCls}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Honeypot anti-spam — caché aux humains */}
      <input
        type="checkbox"
        name="botcheck"
        className={styles.hp}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      {topic && <input type="hidden" name="topic" value={topic} />}

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>{nameLabel}</span>
          <input
            className={styles.input}
            type="text"
            name="name"
            required
            autoComplete="name"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            className={styles.input}
            type="email"
            name="email"
            required
            autoComplete="email"
          />
        </label>
      </div>

      {(showPhone || (!topic && topics && topics.length > 0)) && (
        <div className={styles.row}>
          {showPhone && (
            <label className={styles.field}>
              <span className={styles.label}>
                Téléphone / WhatsApp{" "}
                <em className={styles.opt}>(optionnel)</em>
              </span>
              <input
                className={styles.input}
                type="tel"
                name="phone"
                autoComplete="tel"
              />
            </label>
          )}
          {!topic && topics && topics.length > 0 && (
            <label className={styles.field}>
              <span className={styles.label}>{topicLabel}</span>
              <select
                className={styles.input}
                name="topic"
                {...(topicValue !== undefined
                  ? {
                      value: topicValue,
                      onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                        onTopicChange?.(e.target.value),
                    }
                  : { defaultValue: topics[0] })}
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}

      <label className={styles.field}>
        <span className={styles.label}>{messageLabel}</span>
        <textarea
          className={styles.input}
          name="message"
          rows={5}
          required
          placeholder={messagePlaceholder}
        />
      </label>

      {status === "error" && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <button
          className={styles.submit}
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Envoi…" : submitLabel}
        </button>
        <p className={styles.note}>
          Ou directement sur{" "}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.noteLink}
          >
            WhatsApp · {contact.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
