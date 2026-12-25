/**
 * Modèle de données de l'ÉQUIPE — découplé de la présentation et de la logique
 * d'animation (components/TeamLineup.tsx + lib/frameSequence.ts).
 *
 * Faits confirmés par l'utilisateur : les noms, les vidéos, la formation commune
 * (techniciens supérieurs en génie civil, en formation) et deux fonctions :
 * Maxwell KOTY (Trésorier) et Samuel KPOITE (Secrétaire).
 * ⚠️ CONTENU PROVISOIRE : les autres fonctions, les compétences et les citations
 * sont des textes de travail rédigés en attendant le questionnaire envoyé à
 * l'équipe (placeholder: true → mention « Profil provisoire » dans la fiche).
 *
 * Convention média (cf. /public/media/team/[slug]/) — chaque image en .avif
 * (servi en priorité, ≈ −40 %) ET en .webp (navigateurs sans AVIF) :
 *   seq/001.avif …    séquence détourée (alpha) 540×960, toutes les frames (24 fps) — ordinateur/tablette
 *   seq-s/001.avif …  même séquence 360×640 — mobile (mémoire décodée ÷2,25)
 *   poster.avif       pose finale — image fixe (reduced-motion, données réduites, erreur)
 * La 1re frame est la pose « au repos » (membre en retrait), la dernière la pose
 * tenue quand il passe au premier plan.
 * Préparation : voir references/team-media.md du skill archinova-builder.
 */

export type TeamMember = {
  /** identifiant stable (ne change jamais) */
  id: string;
  /** utilisé dans les chemins média */
  slug: string;
  firstName: string;
  lastName: string;
  /** fonction au sein d'ArchiNova */
  role: string;
  /** formation — par défaut celle de toute l'équipe (`teamTraining`) */
  training?: string;
  /** compétences principales (2 à 4) */
  skills: string[];
  /** citation personnelle — validée par la personne */
  quote?: string;
  /** description du geste filmé = alternative textuelle de la séquence */
  motion: string;
  media: {
    /** séquence d'images détourées, jouée quand le membre passe au premier plan.
     *  `count` = fichiers présents ; `from` = 1re frame jouée (0-based, défaut 0) :
     *  saute un temps mort en tête de clip sans supprimer de fichiers. */
    sequence?: { count: number; from?: number };
    /** image fixe de repli — toujours requise */
    poster: string;
  };
  /** true = contenu de travail non validé */
  placeholder?: boolean;
};

/** Formation commune à tous les membres (fait confirmé). */
export const teamTraining = "Technicien supérieur en génie civil, en formation";

export const team: TeamMember[] = [
  {
    id: "jean-eudes-avocegamou",
    slug: "jean-eudes-avocegamou",
    firstName: "Jean-Eudes",
    lastName: "AVOCEGAMOU",
    role: "Développeur web · Interfaces & expérience", // [PROVISOIRE]
    skills: ["Interfaces web", "React · Next.js", "Expérience utilisateur"], // [PROVISOIRE]
    quote: "Une interface claire, c’est un chantier qui démarre sans malentendu.", // [PROVISOIRE]
    motion:
      "Debout face à l’objectif en blazer beige, il croise les bras puis porte la main au menton, l’air réfléchi.",
    media: {
      sequence: { count: 122 },
      poster: "/media/team/jean-eudes-avocegamou/poster.webp",
    },
    placeholder: true,
  },
  {
    id: "godwill-agbomenou",
    slug: "godwill-agbomenou",
    firstName: "Godwill",
    lastName: "AGBOMENOU",
    role: "Développeur web · Produit & intégration", // [PROVISOIRE]
    skills: ["Développement full-stack", "Outils métier BTP", "Performance web"], // [PROVISOIRE]
    quote: "Un bon outil se fait oublier : il laisse toute la place au projet.", // [PROVISOIRE]
    motion:
      "En blazer navy, il fait face à l’objectif, croise les bras puis pivote de trois quarts avec assurance.",
    media: {
      // geste à partir de 1,9 s : on démarre 0,4 s avant (comme les autres)
      sequence: { count: 120, from: 34 },
      poster: "/media/team/godwill-agbomenou/poster.webp",
    },
    placeholder: true,
  },
  {
    id: "maxwell-koty",
    slug: "maxwell-koty",
    firstName: "Maxwell",
    lastName: "KOTY",
    role: "Trésorier",
    skills: ["Gestion financière", "Suivi budgétaire", "Trésorerie"], // [PROVISOIRE]
    motion:
      "En blazer beige, il se tient face à l’objectif, les bras le long du corps, puis joint les mains devant lui avec un sourire.",
    media: {
      sequence: { count: 124 },
      poster: "/media/team/maxwell-koty/poster.webp",
    },
    placeholder: true,
  },
  {
    id: "samuel-kpoite",
    slug: "samuel-kpoite",
    firstName: "Samuel",
    lastName: "KPOITE",
    role: "Secrétaire",
    skills: ["Rédaction administrative", "Gestion documentaire", "Coordination"], // [PROVISOIRE]
    quote: "Un dossier bien tenu, c’est un chantier qui avance sans détour.", // [PROVISOIRE]
    motion:
      "En costume bleu à revers noirs et lunettes, il se tient face à l’objectif et ajuste ses manchettes.",
    media: {
      sequence: { count: 100 },
      poster: "/media/team/samuel-kpoite/poster.webp",
    },
    placeholder: true,
  },
];

export type FrameFormat = "avif" | "webp";

/** Chemin d'une image de la séquence (index 0-based → 001.avif / 001.webp). */
export function frameSrc(slug: string, index: number, small: boolean, format: FrameFormat = "webp") {
  const n = String(index + 1).padStart(3, "0");
  return `/media/team/${slug}/${small ? "seq-s" : "seq"}/${n}.${format}`;
}
