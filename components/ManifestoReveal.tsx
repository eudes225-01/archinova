"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./ManifestoReveal.module.css";

/* Déclaration : partie neutre + chute en accent (orange). Découpée en mots pour
   le reveal au scroll. Le texte reste réel (accessible) ; seule l'opacité varie. */
const LEAD =
  "Un projet, c’est souvent bien plus qu’un bâtiment : un investissement, un rêve, parfois";
const ACCENT = "l’aboutissement de plusieurs années d’efforts.";

const WORDS: { t: string; accent: boolean }[] = [
  ...LEAD.split(" ").map((t) => ({ t, accent: false })),
  ...ACCENT.split(" ").map((t) => ({ t, accent: true })),
];

export function ManifestoReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const footRef = useRef<HTMLDivElement>(null);

  // Reveal mot à mot de la déclaration, piloté par le scroll.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", String(WORDS.length));
      return;
    }

    let raf = 0;
    const compute = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.3;
      const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      el.style.setProperty("--p", (progress * WORDS.length).toFixed(2));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Aligne le HAUT du bloc contexte sur la DERNIÈRE ligne de l'énoncé (desktop).
  useEffect(() => {
    const st = ref.current;
    const ft = footRef.current;
    if (!st || !ft) return;
    const apply = () => {
      if (window.innerWidth >= 900) {
        const lh = parseFloat(getComputedStyle(st).lineHeight) || 0;
        ft.style.marginTop = `${Math.max(0, st.offsetHeight - lh)}px`;
      } else {
        ft.style.marginTop = "";
      }
    };
    apply();
    window.addEventListener("resize", apply);
    const t = window.setTimeout(apply, 350); // recalcul après swap de police
    return () => {
      window.removeEventListener("resize", apply);
      window.clearTimeout(t);
    };
  }, []);

  // Entrée (glissé doux depuis la droite + stagger) du bloc contexte.
  useEffect(() => {
    const el = footRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add(styles.footVisible);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add(styles.footVisible);
            io.disconnect();
          }
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-labelledby="manifesto-h">
      <div className="container--wide">
        <p className={styles.label}>Notre raison d&apos;être</p>

        <div className={styles.grid}>
          <p ref={ref} className={styles.statement} id="manifesto-h">
            {WORDS.map((w, i) => (
              <span
                key={i}
                className={w.accent ? styles.accent : styles.word}
                style={{ "--i": i } as React.CSSProperties}
              >
                {w.t}{" "}
              </span>
            ))}
          </p>

          <div ref={footRef} className={styles.foot}>
            <p className={styles.support}>
              C&apos;est dans cet esprit qu&apos;ArchiNova voit le jour à
              Lokossa, au Bénin : contribuer à une meilleure préparation et à une
              meilleure conduite des projets de construction.
            </p>
            <Link href="/a-propos" className={styles.link}>
              Notre histoire ↗︎
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
