import type { CSSProperties } from "react";

/**
 * Formats d'image : AVIF d'abord (≈ moitié du WebP), WebP puis JPG en secours.
 * Chaque photo existe en `<base>.avif`, `<base>.webp` et `<base>.jpg`.
 */

/** Chemin sans extension (accepte "/brand/hero" comme "/brand/hero.jpg"). */
const stripExt = (src: string) => src.replace(/\.(avif|webp|jpe?g|png)$/i, "");

/**
 * Variables d'une image de fond multi-format, à poser avec la classe globale
 * `bg-set` (app/globals.css) : AVIF → WebP → JPG, et JPG seul pour les
 * navigateurs qui ne comprennent pas `image-set(… type())`.
 */
export function bgSet(src: string): CSSProperties {
  const base = stripExt(src);
  return {
    "--bg-avif": `url("${base}.avif")`,
    "--bg-webp": `url("${base}.webp")`,
    "--bg-jpg": `url("${base}.jpg")`,
  } as CSSProperties;
}

/** Indique si le navigateur accepte les images AVIF dans image-set(). */
export function supportsAvif(): Promise<boolean> {
  return Promise.resolve(
    typeof CSS !== "undefined" &&
      CSS.supports("background-image", 'image-set(url("x.avif") type("image/avif"))')
  );
}

