"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { team, teamTraining, frameSrc, type FrameFormat } from "@/data/team";
import { FrameSequence } from "@/lib/frameSequence";
import { supportsAvif } from "@/lib/media";
import styles from "./TeamLineup.module.css";

/* Section Équipe — « la ligne d'équipe ».
   Tous les membres sur une même scène (photo de groupe composée des séquences
   détourées, qui se chevauchent légèrement) ; un seul au premier plan : il passe
   devant, net et éclairé, son geste se joue (1re frame → dernière, retour
   rapide quand il repasse en retrait) et sa fiche éditoriale s'affiche à côté.
   Qui est au premier plan : la position dans une courte piste épinglée
   (≈ 0,45 écran par membre), ou le survol, le clic, le balayage, le clavier
   (onglets ARIA) — la dernière interaction l'emporte. */

type Mode = "cinema" | "static";

/** sous ce seuil : séquence mobile (seq-s) — même requête pour le canvas et l'image fixe */
const SMALL = "(max-width: 899px)";
/** cadence de lecture du geste (celle du tournage) ; le retour au repos va 3× plus vite */
const FPS = 24;
const NUMBERS = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];

/** marge (en fraction de segment) avant de changer de membre au scroll : pas de clignotement à une frontière */
const HYSTERESIS = 0.12;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** 1re frame jouée de la séquence d'un membre (saute un éventuel temps mort) */
const firstFrame = (i: number) => team[i].media.sequence?.from ?? 0;

function introFor(n: number) {
  const count = NUMBERS[n] ?? String(n);
  return `${count.charAt(0).toUpperCase()}${count.slice(1)} techniciens supérieurs en génie civil, en formation, réunis autour d’une même conviction : un bon chantier commence par un bon plan.`;
}

export function TeamLineup() {
  const n = team.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const activeRef = useRef(0);
  const kickRef = useRef<() => void>(() => {});
  const swipeRef = useRef<{ x: number; y: number; done: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("cinema");
  const [failed, setFailed] = useState<boolean[]>(() => team.map(() => false));

  // Mode statique : mouvement réduit, économie de données, ou écran trop bas
  // (téléphone en paysage) où l'épinglage n'aurait pas la place de respirer.
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const low = window.matchMedia("(max-height: 520px)");
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slow = !!conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType ?? ""));
    const apply = () => setMode(rm.matches || low.matches || slow ? "static" : "cinema");
    apply();
    rm.addEventListener("change", apply);
    low.addEventListener("change", apply);
    return () => {
      rm.removeEventListener("change", apply);
      low.removeEventListener("change", apply);
    };
  }, []);

  // le membre au premier plan pilote la lecture des gestes
  useEffect(() => {
    activeRef.current = active;
    kickRef.current();
  }, [active]);

  // Scroll → membre au premier plan (piste épinglée découpée en n segments).
  useEffect(() => {
    if (mode !== "cinema") return;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    let raf = 0;
    let last = -1;
    const read = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const run = r.height - stage.offsetHeight;
      const p = run > 0 ? clamp01((top - r.top) / run) : 0;
      const x = p * n;
      // on garde le membre courant tant qu'on ne dépasse pas nettement son segment
      if (last >= 0 && x > last - HYSTERESIS && x < last + 1 + HYSTERESIS) return;
      const idx = Math.min(n - 1, Math.floor(x));
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode, n]);

  // Lecture des gestes : une boucle rAF, active seulement pendant un mouvement.
  useEffect(() => {
    if (mode !== "cinema") return;
    const track = trackRef.current;
    if (!track) return;

    const small = window.matchMedia(SMALL).matches;
    // créées une fois le format connu (AVIF si décodable, sinon WebP)
    let format: FrameFormat = "webp";
    let seqs: (FrameSequence | null)[] = team.map(() => null);
    const pos = team.map(() => 0); // frame affichée (fractionnaire pendant la lecture)
    const drawn = team.map(() => -1);
    let raf = 0;
    let lastT = 0;
    let dirty = true; // force un redessin (nouvelle image chargée)
    let cancelled = false;

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    function tick(now: number) {
      raf = 0;
      const dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;
      let moving = false;

      team.forEach((m, i) => {
        const seq = seqs[i];
        const cv = canvasRefs.current[i];
        if (!seq || !cv) return;
        const target = i === activeRef.current ? seq.count - 1 : 0;
        const fwd = target > pos[i];
        if (pos[i] !== target) {
          const step = ((dt * FPS) / 1000) * (fwd ? 1 : 3);
          const next = fwd ? Math.min(target, pos[i] + step) : Math.max(target, pos[i] - step);
          // le geste avance dès que la frame suivante est décodée (lecture en flux) ;
          // sinon il attend sur place — onProgress relance la boucle
          if (!fwd || seq.has(Math.ceil(next))) {
            pos[i] = next;
            if (pos[i] !== target) moving = true;
          }
        }

        const f = Math.round(pos[i]);
        if (f === drawn[i] && !dirty) return;
        const img = seq.nearest(f);
        if (!img) return;
        if (cv.width !== img.naturalWidth) {
          cv.width = img.naturalWidth;
          cv.height = img.naturalHeight;
        }
        const ctx = cv.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.drawImage(img, 0, 0, cv.width, cv.height);
        cv.setAttribute("data-drawn", "");
        // n'enregistre la frame que si c'est la bonne (sinon on redessinera)
        drawn[i] = img.src.endsWith(frameSrc(m.slug, firstFrame(i) + f, small, format)) ? f : -1;
      });
      dirty = false;
      if (moving) schedule();
    }

    const onProgress = () => {
      dirty = true;
      schedule();
    };
    // Chargement à la demande : rien avant que la section approche, puis
    // seulement le membre au premier plan et son voisin suivant (celui que le
    // scroll amène). Les autres se chargent quand ils passent devant.
    let near = false;
    const load = (i: number) => {
      const s = seqs[i];
      if (!s || !near) return;
      s.load().then(() => {
        if (s.failed && !cancelled) {
          setFailed((prev) => prev.map((v, k) => (k === i ? true : v)));
        }
      });
    };
    const loadAround = () => {
      load(activeRef.current);
      load(activeRef.current + 1);
    };
    kickRef.current = () => {
      lastT = 0;
      loadAround();
      schedule();
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        near = true;
        loadAround();
      },
      { rootMargin: "100% 0px" }
    );
    supportsAvif().then((avif) => {
      if (cancelled) return;
      format = avif ? "avif" : "webp";
      seqs = team.map((m, i) =>
        m.media.sequence
          ? new FrameSequence(
              Array.from({ length: m.media.sequence.count - firstFrame(i) }, (_, k) =>
                frameSrc(m.slug, firstFrame(i) + k, small, format)
              ),
              onProgress
            )
          : null
      );
      io.observe(track);
    });

    return () => {
      cancelled = true;
      io.disconnect();
      kickRef.current = () => {};
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);

  const select = (i: number) => setActive(Math.min(n - 1, Math.max(0, i)));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === "ArrowRight" ? active + 1
      : e.key === "ArrowLeft" ? active - 1
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    const i = Math.min(n - 1, Math.max(0, next));
    select(i);
    tabRefs.current[i]?.focus();
  };

  // balayage horizontal (tactile) : membre suivant / précédent
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") swipeRef.current = { x: e.clientX, y: e.clientY, done: false };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = swipeRef.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      s.done = true; // le clic qui suit ne doit pas re-sélectionner le membre touché
      select(activeRef.current + (dx < 0 ? 1 : -1));
    } else {
      swipeRef.current = null;
    }
  };

  const m = team[active];

  return (
    <section
      id="equipe"
      className={`${styles.section} ${mode === "static" ? styles.static : ""}`}
      aria-labelledby="equipe-h"
    >
      <header className={`container--wide ${styles.head}`}>
        <span className={`overline ${styles.overlineDark}`}>L&apos;équipe</span>
        <h2 id="equipe-h" className={styles.title}>
          Derrière chaque plan, des personnes qui le portent.
        </h2>
        <p className={styles.intro}>{introFor(n)}</p>
      </header>

      <div ref={trackRef} className={styles.track} style={{ "--n": n } as CSSProperties}>
        <div ref={stageRef} className={`container--wide ${styles.stage}`}>
          <div
            className={styles.lineup}
            style={{ "--a": active } as CSSProperties}
            role="tablist"
            aria-label="Membres de l'équipe"
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeRef.current = null)}
          >
            {team.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`equipe-tab-${p.id}`}
                aria-selected={i === active}
                aria-controls="equipe-fiche"
                aria-label={`${p.firstName} ${p.lastName}, ${p.role}`}
                tabIndex={i === active ? 0 : -1}
                className={styles.member}
                data-active={i === active ? "" : undefined}
                style={{ "--i": i } as CSSProperties}
                onClick={() => {
                  if (swipeRef.current?.done) {
                    swipeRef.current = null;
                    return;
                  }
                  select(i);
                }}
                onFocus={() => select(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
              >
                <span className={styles.figure}>
                  {/* canvas AVANT l'image fixe : `.canvas[data-drawn] + picture` la masque */}
                  {mode === "cinema" && p.media.sequence && !failed[i] && (
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[i] = el;
                      }}
                      className={styles.canvas}
                      aria-hidden="true"
                    />
                  )}
                  {failed[i] && mode === "cinema" ? (
                    <span className={styles.monogram} aria-hidden="true">
                      {p.firstName[0]}
                      {p.lastName[0]}
                    </span>
                  ) : (
                    // 1re frame = pose au repos (aucun saut quand le canvas prend le
                    // relais), à la taille du canvas ; pose finale en mode statique.
                    <picture>
                      {mode === "static" || !p.media.sequence ? (
                        <source type="image/avif" srcSet={p.media.poster.replace(/\.webp$/, ".avif")} />
                      ) : (
                        <>
                          <source media={SMALL} type="image/avif" srcSet={frameSrc(p.slug, firstFrame(i), true, "avif")} />
                          <source media={SMALL} type="image/webp" srcSet={frameSrc(p.slug, firstFrame(i), true)} />
                          <source type="image/avif" srcSet={frameSrc(p.slug, firstFrame(i), false, "avif")} />
                        </>
                      )}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className={styles.still}
                        src={
                          mode === "static" || !p.media.sequence
                            ? p.media.poster
                            : frameSrc(p.slug, firstFrame(i), false)
                        }
                        alt=""
                        width={540}
                        height={960}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onError={() =>
                          setFailed((prev) => prev.map((v, k) => (k === i ? true : v)))
                        }
                      />
                    </picture>
                  )}
                </span>
                <span className={styles.label} aria-hidden="true">
                  {p.firstName}
                </span>
              </button>
            ))}
          </div>

          {/* Fiche éditoriale (sans cadre) — remontée à chaque changement de
              membre pour un fondu court d'un seul bloc */}
          <div
            role="tabpanel"
            id="equipe-fiche"
            aria-labelledby={`equipe-tab-${m.id}`}
            className={styles.panel}
          >
            <div key={m.id} className={styles.fiche}>
              <p className={styles.role}>{m.role}</p>
              <h3 className={styles.name}>
                <span>{m.firstName}</span> <span className={styles.last}>{m.lastName}</span>
              </h3>
              <p className={styles.training}>{m.training ?? teamTraining}</p>
              <ul className={styles.skills} aria-label="Compétences">
                {m.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {m.quote && (
                <blockquote className={styles.quote}>
                  <p>{m.quote}</p>
                </blockquote>
              )}
              {m.placeholder && (
                <p className={styles.status}>Profil provisoire, informations en cours de validation.</p>
              )}
              <p className="visually-hidden">{m.motion}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
