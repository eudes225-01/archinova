/**
 * Modèle de données des SOLUTIONS développées par ArchiNova.
 * Structure pensée pour accueillir de futurs produits sans réorganisation.
 *
 * RÈGLE : aucune fonctionnalité inventée. `status` et `claims` reflètent
 * uniquement ce qui est réellement connu/validé. Les champs incertains
 * restent vides et sont marqués [À COMPLÉTER] jusqu'à validation.
 */

export type SolutionStatus = "disponible" | "beta" | "en-developpement" | "concept";

export type Solution = {
  id: string;
  slug: string;
  name: string;
  /** phrase de positionnement courte */
  summary: string;
  status: SolutionStatus;
  /** problème concret adressé */
  problem: string;
  /** site de référence du produit, si public */
  externalUrl?: string;
  /** étiquettes courtes (teaser accueil) */
  tags: string[];
  /** points détaillés — pour la page dédiée (ne pas inventer) */
  highlights: string[];
  /** repère de contexte (marché / devise) */
  context?: string;
  /** capture produit (jpg) */
  image?: string;
};

export const solutions: Solution[] = [
  {
    id: "civil-estimator",
    slug: "civil-estimator",
    name: "Civil Estimator",
    summary: "Du relevé sur plan au devis estimatif, en francs CFA.",
    status: "disponible",
    problem:
      "Passer d'un relevé sur plan à un devis quantitatif estimatif, rapidement et de manière fiable.",
    externalUrl: "https://www.civilestimator-archinova.store/",
    // Étiquettes courtes pour l'accueil.
    tags: ["Métré automatique", "DQE & export PDF", "Plans par type"],
    // Points réels détaillés (civilestimator-archinova.store) — page dédiée.
    highlights: [
      "Métré automatique : quantités, dosages et totaux calculés à partir de vos dimensions.",
      "DQE gratuit & export PDF (export réservé aux comptes Premium).",
      "Plans par type — fondation, étages, coupe, plomberie, électricité, poutraison, toiture, coffrage — lus et calculés séparément.",
    ],
    context: "Bénin · UEMOA · FCFA",
    image: "/brand/civilestimator-parcours.png",
  },
];
