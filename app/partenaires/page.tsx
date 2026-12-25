import type { Metadata } from "next";
import { Mask } from "@/components/Mask";
import { TabHero } from "@/components/TabHero";
import { LeadForm } from "@/components/LeadForm";
import styles from "./partenaires.module.css";

export const metadata: Metadata = {
  title: "Partenaires",
  description:
    "Devenez partenaire d'ArchiNova et bénéficiez de réductions sur nos prestations et nos solutions. Programme payant, tarif communiqué sur demande.",
};

const AVANTAGES = [
  {
    k: "Réductions partenaires",
    t: "Des tarifs préférentiels sur nos prestations — plans de construction, calcul de métrés, suivi de chantier — et sur Civil Estimator.",
  },
  {
    k: "Une collaboration suivie",
    t: "Un partenariat pensé dans la durée : on avance ensemble, projet après projet, avec un interlocuteur dédié.",
  },
  {
    k: "Programme payant, sur mesure",
    t: "L'adhésion est payante. Le tarif et le détail des avantages vous sont communiqués sur demande, selon votre profil et vos besoins.",
  },
];

const ETAPES = [
  {
    t: "Candidature",
    d: "Remplissez le formulaire ci-dessous en quelques minutes.",
  },
  {
    t: "Échange",
    d: "Nous revenons vers vous avec les formules, les avantages et le tarif du partenariat.",
  },
  {
    t: "Activation",
    d: "Une fois l'adhésion confirmée, vos avantages partenaires s'appliquent.",
  },
];

export default function PartenairesPage() {
  return (
    <>
      <TabHero
        image="/brand/partenaires-collaboration-plans.png"
        imageAlt="Deux professionnels du BTP collaborent autour de plans architecturaux"
        kicker="Partenaires"
        title={
          <>
            Devenez <em>partenaire</em> d&apos;ArchiNova.
          </>
        }
        lead="Rejoignez le réseau de partenaires d'ArchiNova et bénéficiez de réductions sur nos prestations et nos solutions. Un programme payant, pensé pour les professionnels et structures qui construisent avec nous dans la durée."
        primary={{ label: "Devenir partenaire", href: "#candidature" }}
        secondary={{ label: "Nous écrire", href: "/contact" }}
      />

      <section className="section container--wide">
        <Mask as="p" className="overline">
          Avantages
        </Mask>
        <Mask as="h2" delay={80} className={styles.secTitle}>
          Ce que le partenariat vous apporte.
        </Mask>
        <div className={styles.cols}>
          {AVANTAGES.map((a, i) => (
            <Mask key={a.k} delay={i * 90} className={styles.col}>
              <p className={styles.colTitle}>{a.k}</p>
              <p className={styles.colText}>{a.t}</p>
            </Mask>
          ))}
        </div>
      </section>

      <section className="section--tight container--wide">
        <Mask as="p" className="overline">
          Comment ça marche
        </Mask>
        <Mask as="h2" delay={80} className={styles.secTitle}>
          Devenir partenaire, étape par étape.
        </Mask>
        <div className={styles.steps}>
          {ETAPES.map((e, i) => (
            <Mask key={e.t} delay={i * 90} className={styles.step}>
              <p className={styles.stepTitle}>{e.t}</p>
              <p className={styles.colText}>{e.d}</p>
            </Mask>
          ))}
        </div>
      </section>

      <section id="candidature" className="section--tight container--wide">
        <div className={styles.formWrap}>
          <div className={styles.formIntro}>
            <p className="overline">Candidature</p>
            <h2 className={styles.secTitle}>Déposez votre candidature.</h2>
            <p className={styles.formLead}>
              Dites-nous qui vous êtes et ce que vous recherchez. Nous revenons
              vers vous avec les modalités et le tarif du partenariat.
            </p>
          </div>
          <div className={styles.formBox}>
            <LeadForm
              subject="Candidature partenaire — Site ArchiNova"
              topics={[
                "Entreprise / BTP",
                "Bureau d'études",
                "Fournisseur / matériaux",
                "Indépendant",
                "Autre",
              ]}
              topicLabel="Votre profil"
              nameLabel="Nom / Organisation"
              messageLabel="Votre activité et vos attentes"
              submitLabel="Envoyer ma candidature"
              successTitle="Candidature envoyée ✓"
              successText="Merci — nous étudions votre candidature et revenons vers vous avec les modalités du partenariat."
            />
          </div>
        </div>
      </section>
    </>
  );
}
