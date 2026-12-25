/** Indique si le navigateur accepte les images AVIF dans image-set(). */
export function supportsAvif(): Promise<boolean> {
  return Promise.resolve(
    typeof CSS !== "undefined" &&
      CSS.supports("background-image", 'image-set(url("x.avif") type("image/avif"))')
  );
}

