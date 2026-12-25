"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { primaryNav, primaryCta, immersiveRoutes } from "@/lib/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // État « défilé » : la barre se densifie après un court scroll.
  // Sur l'accueil (hero plein écran sous la nav), on reste transparent jusqu'à
  // avoir presque dépassé le hero.
  useEffect(() => {
    const onScroll = () => {
      const threshold = immersiveRoutes.has(pathname)
        ? window.innerHeight * 0.7
        : 24;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Ferme le menu mobile au changement de route.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Échap ferme le menu ; verrouille le scroll quand il est ouvert.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Mode overlay : header transparent + texte clair par-dessus un hero sombre.
  const overlay = immersiveRoutes.has(pathname) && !scrolled && !open;

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
        overlay ? styles.overlay : ""
      }`}
      data-open={open || undefined}
    >
      <div className={`container--wide ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={`${"ArchiNova"} — accueil`}>
          <Logo variant={overlay ? "light" : "auto"} />
        </Link>

        <nav className={styles.nav} aria-label="Navigation principale">
          <ul className={styles.navList}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href={primaryCta.href} arrow className={styles.cta}>
            {primaryCta.label}
          </Button>

          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visually-hidden">
              {open ? "Fermer le menu" : "Ouvrir le menu"}
            </span>
            <span className={styles.burgerBars} data-open={open || undefined} />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={styles.mobile}
        data-open={open || undefined}
        hidden={!open}
      >
        <nav aria-label="Navigation mobile" className={styles.mobileNav}>
          <ul>
            {primaryNav.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={item.href}
                  className={styles.mobileLink}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={primaryCta.href} arrow size="lg" className={styles.mobileCta}>
            {primaryCta.label}
          </Button>
        </nav>
      </div>
    </header>
  );
}
