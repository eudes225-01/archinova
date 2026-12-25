import type { CSSProperties } from "react";

/**
 * Formats d'image : AVIF d'abord (≈ moitié du WebP), WebP puis JPG en secours.
 * Chaque photo existe en `<base>.avif`, `<base>.webp` et `<base>.jpg`.
 */

/** « Version PC » : grand écran avec souris (les téléphones et tablettes n'y entrent pas). */
export const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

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

// AVIF 1×1 transparent : vérifie le décodage AVIF *avec* canal alpha.
const AVIF_PROBE =
  "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGGbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAACxpbG9jAAAAAEQAAAIAAQAAAAEAAAHCAAAAIQACAAAAAQAAAa4AAAAUAAAAQmlpbmYAAAAAAAIAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAABppbmZlAgAAAAACAABhdjAxQWxwaGEAAAAAGmlyZWYAAAAAAAAADmF1eGwAAgABAAEAAADDaXBycAAAAJ1pcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAAA5waXhpAAAAAAEIAAAADGF2MUOBABwAAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAeaXBtYQAAAAAAAAACAAEEAQKDBAACBAEFhgcAAAA9bWRhdBIACgQYAAYVMgoYACihAAIhHctgEgAKCBgABogIaDQgMhMZR4eGIYeeeeaAAACQQMkcYUK+";

let avifSupport: Promise<boolean> | undefined;

/** true si le navigateur décode l'AVIF (résultat mémorisé, côté client uniquement). */
export function supportsAvif(): Promise<boolean> {
  avifSupport ??= new Promise<boolean>((resolve) => {
    const img = new Image();
    img.src = AVIF_PROBE;
    img
      .decode()
      .then(() => resolve(img.naturalWidth === 1))
      .catch(() => resolve(false));
  });
  return avifSupport;
}
