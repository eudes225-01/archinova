/**
 * Configuration centrale du site ArchiNova.
 * Libellés, navigation, services réels et contact — jamais codés en dur dans
 * les composants de présentation, afin de pouvoir évoluer sans refonte.
 */

export const site = {
  name: "ArchiNova",
  /** Slogan officiel. */
  tagline: "Un bon chantier commence par un bon plan.",
  description:
    "ArchiNova, start-up d'innovation dans le BTP à Lokossa (Bénin) : plans de construction, calcul de métrés et suivi de chantier. Nous donnons vie à vos projets de construction de manière sûre et professionnelle.",
  /** Domaine canonique de production.
      Priorité : NEXT_PUBLIC_SITE_URL (domaine personnalisé) > URL de production
      Vercel (auto) > valeur de repli. Garantit des métadonnées/OG absolues
      correctes quel que soit le domaine réellement attribué. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://archinova.vercel.app"),
} as const;

export type NavItem = { label: string; href: string };

/** Navigation principale (ordre = ordre d'affichage). */
export const primaryNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Expertises", href: "/expertises" },
  { label: "Projets", href: "/projets" },
  { label: "Ressources", href: "/ressources" },
  { label: "Partenaires", href: "/partenaires" },
  { label: "À propos", href: "/a-propos" },
];

/** Routes dont la première section est un hero sombre plein écran : la nav y
    passe en overlay transparent (texte/logo clairs) tant qu'on n'a pas scrollé. */
export const immersiveRoutes = new Set<string>([
  "/",
  "/solutions",
  "/expertises",
  "/projets",
  "/ressources",
  "/a-propos",
  "/partenaires",
]);

/** Appel à l'action principal. */
export const primaryCta = {
  label: "Présenter un besoin",
  href: "/contact",
} as const;

/** Services réels d'ArchiNova (métier BTP) — distincts des produits (Solutions). */
export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Image dédiée à la carte et à la page détaillée de l’expertise. */
  image: string;
};

export const services: Service[] = [
  {
    id: "plans",
    title: "Plans de construction",
    summary:
      "Concevoir des plans clairs et exploitables, point de départ d'un chantier maîtrisé.",
    image: "/brand/expertises-architecte-plans.png",
  },
  {
    id: "metres",
    title: "Calcul de métrés",
    summary:
      "Quantifier précisément les ouvrages pour fiabiliser les budgets et les approvisionnements.",
    image: "/brand/plans-en-cours-de-tracage.png",
  },
  {
    id: "suivi",
    title: "Suivi de chantier",
    summary:
      "Accompagner l'exécution pour une conduite de projet sûre et professionnelle.",
    image: "/brand/chantier-construction-plein-air.png",
  },
];

/** Coordonnées officielles. */
export const contact = {
  phoneDisplay: "01 40 68 29 49",
  phoneRaw: "0140682949",
  /** Bénin : indicatif +229. */
  whatsapp: "https://wa.me/2290140682949",
  email: "archinova87@gmail.com",
  location: "Lokossa, Bénin",
} as const;

/**
 * Clé publique Web3Forms — sûre côté client (ce n'est pas un secret).
 * À définir dans `.env.local` : NEXT_PUBLIC_WEB3FORMS_KEY=xxxxxxxx
 * Obtenez-la en 1 min sur https://web3forms.com avec l'adresse email
 * d'ArchiNova : les formulaires du site y seront envoyés automatiquement.
 * Tant qu'elle est vide, le formulaire affiche un message de configuration.
 */
export const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/** Réseaux sociaux officiels d'ArchiNova. */
export type SocialIconName = "instagram" | "linkedin" | "facebook";
export type Social = { label: string; href: string; icon: SocialIconName };
export const socials: Social[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/archinova_bj",
    icon: "instagram",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/archinova87/",
    icon: "linkedin",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595237888560",
    icon: "facebook",
  },
];

/**
 * Raisons de contact (bandeau Collaboration + menu de /contact). La raison
 * devient le sujet de l'email envoyé à ArchiNova et le début du message
 * WhatsApp ; `hint` = exemple d'informations utiles, jamais une promesse.
 */
export type ContactReason = { topic: string; hint: string };

export const contactReasons: ContactReason[] = [
  {
    topic: "Plans de construction",
    hint: "Localisation, surface du terrain, usage prévu…",
  },
  {
    topic: "Calcul de métrés",
    hint: "Plans disponibles, ouvrage à quantifier, échéance…",
  },
  {
    topic: "Suivi de chantier",
    hint: "Lieu, avancement, ce que vous attendez du suivi…",
  },
  { topic: "Civil Estimator", hint: "Votre profil et votre question…" },
  { topic: "Partenariat", hint: "Votre structure et ce que vous envisagez…" },
  { topic: "Autre", hint: "Quelques lignes sur votre demande…" },
];

/** Lien WhatsApp avec un premier message déjà rédigé pour la raison choisie. */
export function whatsappFor(topic: string) {
  const text = `Bonjour ArchiNova, je vous contacte pour : ${topic.charAt(0).toLowerCase()}${topic.slice(1)}.`;
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
