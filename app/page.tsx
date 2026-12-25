import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WorkflowTabs } from "@/components/WorkflowTabs";
import { solutions } from "@/data/solutions";
import styles from "./page.module.css";

const tools = [
  { number: "01", title: "Plans de construction", text: "Des plans pensés pour guider les décisions et faciliter le passage à l’exécution.", href: "/expertises" },
  { number: "02", title: "Métrés et estimations", text: "Structurez les quantités de votre projet avec Civil Estimator, en francs CFA.", href: "/solutions/civil-estimator" },
  { number: "03", title: "Accompagnement chantier", text: "Gardez une lecture claire des étapes, des besoins et de l’avancement du projet.", href: "/contact" },
  { number: "04", title: "Formation et certification", text: "Développez vos compétences avec les parcours ArchiNova Academy.", href: "/ressources" },
];

export default function HomePage() {
  const featured = solutions[0];
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={`container--wide ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}><span /> Ingénierie & outils pour le BTP</p>
            <h1 id="hero-title">Du plan au chantier, <em>construisons mieux.</em></h1>
            <p className={styles.lead}>ArchiNova réunit expertise en construction, outils numériques et accompagnement pour faire avancer vos projets avec méthode.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/contact">Présenter un besoin <span aria-hidden="true">↗</span></Link>
              <Link className={styles.secondary} href="#solutions">Explorer nos solutions <span aria-hidden="true">↓</span></Link>
            </div>
            <div className={styles.heroNote}><span className={styles.noteMark}><Logo markOnly variant="light" /></span><span>Un bon chantier commence<br />par un bon plan.</span></div>
          </div>
          <div className={styles.demo} aria-label="Aperçu d’un projet de construction">
            <div className={styles.demoTop}><span className={styles.demoBrand}><Logo variant="dark" /></span><span className={styles.demoStatus}><i /> Projet en étude</span><span className={styles.demoDots}>•••</span></div>
            <div className={styles.demoBody}>
              <aside className={styles.demoRail} aria-hidden="true"><span className={styles.railActive}>⌂</span><span>▤</span><span>⌖</span><span>◷</span></aside>
              <div className={styles.planCanvas}>
                <div className={styles.planHeader}><div><small>PROJET RÉSIDENTIEL</small><strong>Résidence A · Avant-projet</strong></div><span>PLAN 01 / 04</span></div>
                <div className={styles.planDrawing} aria-hidden="true"><div className={styles.planHouse}><b /><i /><em /><span /><small /><strong /></div><div className={`${styles.measure} ${styles.measureA}`}>12,40 m</div><div className={`${styles.measure} ${styles.measureB}`}>8,60 m</div><div className={styles.planCross}>+</div></div>
                <div className={styles.planFooter}><span><i /> Plan architectural</span><span>Échelle 1:100</span><span>Modifié aujourd’hui</span></div>
              </div>
              <div className={styles.demoPanel}><small>RÉCAPITULATIF</small><strong>Votre projet, en clair.</strong><div className={styles.metric}><span>Surface estimée</span><b>124,8 <small>m²</small></b></div><div className={styles.metric}><span>Lots étudiés</span><b>08</b></div><div className={styles.miniBars}><i /><i /><i /><i /><i /><i /><i /><i /></div><span className={styles.panelFoot}><i /> Données de projet structurées</span></div>
            </div>
            <div className={styles.demoBottom}><span><b>ARCHINOVA / 01</b> — Maquette illustrative</span><span>CONCEVOIR · ESTIMER · RÉALISER</span></div>
            <div className={styles.demoCaption}><span className={styles.captionIcon}>↗</span><span>Des décisions plus lisibles,<br />à chaque étape du projet.</span></div>
          </div>
        </div>
        <div className={styles.heroFoot}><span>Lokossa · Bénin</span><a href="#parcours">Découvrir notre approche <span aria-hidden="true">↓</span></a><span>01 — 04</span></div>
      </section>

      <section className={styles.demoSection} id="demo" aria-labelledby="demo-title">
        <div className={`container--wide ${styles.demoSectionInner}`}>
          <div className={styles.demoSectionHead}>
            <div><p className={styles.eyebrow}>Démonstration produit</p><h2 id="demo-title">CivilEstimator<br /><em>en action.</em></h2></div>
            <div className={styles.demoSectionAside}><p>Découvrez l’interface de l’outil ArchiNova pour le métré et l’estimation de vos projets de construction.</p><Link className={styles.textLink} href={featured.externalUrl ?? `/solutions/${featured.slug}`} target="_blank" rel="noopener noreferrer">Ouvrir CivilEstimator <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className={styles.productDemo}>
            <video controls autoPlay muted loop playsInline preload="metadata" poster="/brand/civilestimator-parcours.png" aria-label="Démonstration vidéo de CivilEstimator">
              <source src="/video/civilestimator.mp4" type="video/mp4" />
              Votre navigateur ne peut pas lire cette vidéo. Ouvrez CivilEstimator pour découvrir l’application.
            </video>
            <div className={styles.demoVideoLabel}><span><i /> DÉMO CIVILESTIMATOR</span><span>PRÉSENTATION DE L’APPLICATION</span></div>
          </div>
        </div>
      </section>

      <section className={styles.proof} aria-label="Notre approche">
        <div className={`container--wide ${styles.proofInner}`}><p>Les bons projets s’appuient sur</p><span>UNE VISION CLAIRE</span><span>DES QUANTITÉS FIABLES</span><span>UN SUIVI STRUCTURÉ</span><span>DES OUTILS ADAPTÉS</span></div>
      </section>

      <section className={`section ${styles.workflow}`} id="parcours" aria-labelledby="workflow-title">
        <div className={`container--wide ${styles.workflowInner}`}><div className={styles.sectionIntro}><p className={styles.eyebrow}>Une méthode, du début à la fin</p><h2 id="workflow-title">De la première idée<br />à la réalisation.</h2><p>Chaque phase s’appuie sur la précédente. Découvrez comment ArchiNova peut faire avancer votre projet.</p><Link className={styles.textLink} href="/expertises">Voir nos expertises <span aria-hidden="true">↗</span></Link></div><WorkflowTabs /></div>
      </section>

      <section className={`section ${styles.tools}`} id="solutions" aria-labelledby="tools-title">
        <div className={`container--wide ${styles.toolsInner}`}><div className={styles.toolsHeading}><div><p className={styles.eyebrow}>L’écosystème ArchiNova</p><h2 id="tools-title">Les bons outils<br />pour mieux bâtir.</h2></div><p>Une expertise de terrain, soutenue par des solutions conçues pour les réalités de vos projets.</p></div><div className={styles.toolGrid}>{tools.map((tool) => <Link href={tool.href} className={styles.toolCard} key={tool.number}><span className={styles.toolNumber}>{tool.number}</span><span className={styles.toolArrow} aria-hidden="true">↗</span><h3>{tool.title}</h3><p>{tool.text}</p><span className={styles.toolMore}>Découvrir <span aria-hidden="true">→</span></span></Link>)}</div></div>
      </section>

      <section className={styles.feature} aria-labelledby="feature-title"><div className={`container--wide ${styles.featureInner}`}><div className={styles.featureText}><p className={styles.eyebrow}>L’outil ArchiNova</p><p className={styles.featureTag}>Disponible · Bénin & UEMOA</p><h2 id="feature-title">{featured.name}<br /><em>l’estimation, simplifiée.</em></h2><p>{featured.summary} Passez du relevé sur plan à un devis quantitatif estimatif, avec des calculs adaptés à vos dimensions.</p><ul>{featured.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul><Link className={styles.primary} href={`/solutions/${featured.slug}`}>Découvrir Civil Estimator <span aria-hidden="true">↗</span></Link></div><div className={styles.featureVisual}><div className={styles.sheet}><div className={styles.sheetTop}><Logo variant="dark" /><span>DEVIS QUANTITATIF</span></div><h3>Récapitulatif du projet</h3><p>Résidence A · Estimation des travaux</p><div className={styles.sheetLine}><span>Désignation</span><span>Quantité</span><span>Unité</span></div>{[["Béton de fondation", "8,40", "m³"], ["Maçonnerie", "126,00", "m²"], ["Enduit intérieur", "248,50", "m²"]].map((row) => <div className={styles.sheetLine} key={row[0]}><span>{row[0]}</span><b>{row[1]}</b><span>{row[2]}</span></div>)}<div className={styles.sheetTotal}><span>Montant estimatif</span><b>2 480 000 <small>FCFA</small></b></div><div className={styles.sheetSeal}>CE <span>CIVIL<br />ESTIMATOR</span></div></div><span className={styles.visualLabel}>UNE ESTIMATION PLUS STRUCTURÉE</span></div></div></section>

      <section className={`section ${styles.ctaSection}`}><div className={`container--wide ${styles.ctaInner}`}><div><p className={styles.eyebrow}>Votre prochain projet commence ici</p><h2>Parlons de ce que<br />vous voulez construire.</h2></div><Link className={styles.ctaButton} href="/contact">Échanger avec ArchiNova <span aria-hidden="true">↗</span></Link><span className={styles.ctaMark}><Logo markOnly variant="light" /></span></div></section>
    </>
  );
}
