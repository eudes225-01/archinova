"use client";

import type { PointerEvent } from "react";
import { Reveal } from "./Reveal";
import { services } from "@/lib/site";
import { bgSet } from "@/lib/media";
import styles from "./ServiceCards.module.css";

/**
 * Cartes « service » cinématiques : image de fond sombre + animation non-classique.
 * Au survol : tilt 3D vers le curseur, spotlight orange qui suit la souris,
 * parallaxe de profondeur (le texte avance) et révélation de la description.
 * `prefers-reduced-motion` : le JS reste sans effet (le CSS neutralise tilt /
 * spotlight et affiche la description en continu).
 */
export function ServiceCards() {
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
  };
  const handleLeave = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <ol className={styles.grid}>
      {services.map((s, i) => (
        <Reveal as="li" key={s.id} delay={i * 110} className={styles.cardWrap}>
          <article
            className={styles.card}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
          >
            <span
              className={`bg-set ${styles.media}`}
              style={bgSet(s.image)}
              aria-hidden="true"
            />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.glow} aria-hidden="true" />
            <div className={styles.body}>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.summary}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
