"use client";

import { useState } from "react";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import styles from "./WorkflowTabs.module.css";

const steps = [
  { number: "01", label: "Concevoir", title: "Poser les bases du projet.", text: "Clarifiez le besoin, le site et les objectifs. Nous traduisons cette vision en plans de construction lisibles et exploitables.", detail: "Plans · Architecture · Étude", deliverable: "Plans de construction", status: "Étude en cours", image: "/brand/conception-architecturale.png" },
  { number: "02", label: "Quantifier", title: "Comprendre chaque quantité.", text: "À partir des plans, structurez les métrés et préparez une estimation adaptée aux matériaux et aux réalités locales.", detail: "Métrés · Quantités · Devis", deliverable: "Métré et devis", status: "Métré en cours", image: "/brand/plans-en-cours-de-tracage.png" },
  { number: "03", label: "Planifier", title: "Préparer la suite avec méthode.", text: "Organisez les interventions et les besoins du chantier pour donner à l’équipe une direction claire.", detail: "Organisation · Étapes · Coordination", deliverable: "Planning de chantier", status: "Planification", image: "/brand/collaboration-plans-architecturaux.png" },
  { number: "04", label: "Réaliser", title: "Faire avancer le chantier.", text: "Suivez l’exécution et gardez le projet aligné avec les plans, les objectifs et les décisions prises.", detail: "Suivi · Contrôle · Accompagnement", deliverable: "Suivi d’exécution", status: "Chantier en cours", image: "/brand/chantier-construction-plein-air.png" },
];

export function WorkflowTabs() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Étapes de notre approche">
        {steps.map((item, index) => <button type="button" role="tab" id={`workflow-tab-${index}`} aria-controls="workflow-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} className={active === index ? styles.active : ""} onClick={() => setActive(index)} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); const next = (index + (event.key === "ArrowRight" ? 1 : steps.length - 1)) % steps.length; setActive(next); document.getElementById(`workflow-tab-${next}`)?.focus(); } }} key={item.number}><span className={styles.tabText}><small>{item.number}</small>{item.label}</span></button>)}
      </div>
      <div className={styles.panel} role="tabpanel" id="workflow-panel" aria-labelledby={`workflow-tab-${active}`}>
        <div className={styles.panelCopy}><p className={styles.panelEyebrow}>ÉTAPE {step.number} <span> / 04</span></p><h3>{step.title}</h3><p>{step.text}</p><ul className={styles.tags}>{step.detail.split(" · ").map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
        <div className={styles.scene} aria-hidden="true">
          <div className={styles.sceneTop}>
            <div className={styles.brand}><Logo variant="dark" markOnly /><span><strong>ArchiNova</strong><small>Processus de projet</small></span></div>
            <div className={styles.counter}><span>Phase {step.number} / 04</span><div>{steps.map((item, index) => <i key={item.number} data-done={index <= active} />)}</div></div>
          </div>
          <div className={styles.sceneDrawing}>
            <Image className={styles.scenePhoto} src={step.image} alt="" fill sizes="(max-width: 1050px) 100vw, 55vw" />
            <div className={styles.sceneCallout}><div><span>Phase {step.number}</span><strong>{step.label}</strong></div></div>
          </div>
          <dl className={styles.sceneBottom}>
            <div><dt>Projet</dt><dd>Résidence A</dd></div>
            <div><dt>Livrable</dt><dd>{step.deliverable}</dd></div>
            <div><dt>Statut</dt><dd className={styles.status}>{step.status}</dd></div>
          </dl>
        </div>
      </div>
      <div className={styles.progress} aria-hidden="true"><span style={{ width: `${(active + 1) * 25}%` }} /></div>
    </div>
  );
}
