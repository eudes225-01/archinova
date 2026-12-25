"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Mask.module.css";

type MaskProps = {
  children: React.ReactNode;
  /** direction du wipe */
  from?: "left" | "right" | "bottom";
  /** décalage d'apparition (ms) pour cascader */
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
};

/**
 * Révélation par clip-path (wipe directionnel) — signature motion de l'onglet
 * Solutions, distincte du fondu-remontée (Reveal) de l'accueil.
 * Le contenu reste réel (accessible) ; seul le clip varie.
 * Respecte prefers-reduced-motion (affiché d'emblée, sans effet).
 */
export function Mask({
  children,
  from = "left",
  delay = 0,
  as = "div",
  className,
}: MaskProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={`${styles.mask} ${styles[from]} ${inView ? styles.in : ""} ${
        className ?? ""
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
