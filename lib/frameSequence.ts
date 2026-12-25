/**
 * Chargement progressif d'une séquence d'images (portrait détouré piloté par le
 * scroll). Une séquence d'images donne une frame exacte et instantanée à toute
 * position, dans tous les navigateurs.
 *
 * - 1re image d'abord (état initial affichable), puis le reste en parallèle limité.
 * - `decode()` avant de marquer prête → pas de décodage pendant le scroll.
 * - `nearest(i)` renvoie l'image prête la plus proche : la scène reste cohérente
 *   même si l'utilisateur scrolle plus vite que le réseau.
 */
export class FrameSequence {
  private imgs: (HTMLImageElement | null)[];
  private started = false;
  /** true si la 1re image est inaccessible → la scène passe sur l'image de repli */
  failed = false;
  loadedCount = 0;

  constructor(
    private srcs: string[],
    private onProgress: () => void
  ) {
    this.imgs = srcs.map(() => null);
  }

  get count() {
    return this.srcs.length;
  }

  get complete() {
    return this.loadedCount === this.srcs.length;
  }

  private loadOne(i: number) {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.src = this.srcs[i];
      img
        .decode()
        .then(() => {
          this.imgs[i] = img;
          this.loadedCount++;
          this.onProgress();
        })
        .catch(() => {
          if (i === 0) this.failed = true;
        })
        .finally(resolve);
    });
  }

  /** Lance le chargement (idempotent). Résout quand toute la séquence est traitée. */
  async load(concurrency = 6) {
    if (this.started) return;
    this.started = true;
    await this.loadOne(0);
    if (this.failed) {
      this.onProgress();
      return;
    }
    let next = 1;
    const worker = async () => {
      while (next < this.srcs.length) await this.loadOne(next++);
    };
    await Promise.all(Array.from({ length: concurrency }, worker));
  }

  /** true si l'image i est décodée — la lecture avance tant que la suivante est prête */
  has(i: number) {
    return !!this.imgs[i];
  }

  nearest(i: number): HTMLImageElement | null {
    if (this.imgs[i]) return this.imgs[i];
    for (let d = 1; d < this.imgs.length; d++) {
      const a = this.imgs[i - d];
      if (a) return a;
      const b = this.imgs[i + d];
      if (b) return b;
    }
    return null;
  }
}
