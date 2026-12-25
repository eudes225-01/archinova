"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./WorkflowTabs.module.css";

const steps = [
  { number: "01", label: "Concevoir", title: "Poser les bases du projet.", text: "Clarifiez le besoin, le site et les objectifs. Nous traduisons cette vision en plans de construction lisibles et exploitables.", detail: "Plans · Architecture · Étude", icon: "plan", image: "/brand/conception-architecturale.png" },
  { number: "02", label: "Quantifier", title: "Comprendre chaque quantité.", text: "À partir des plans, structurez les métrés et préparez une estimation adaptée aux matériaux et aux réalités locales.", detail: "Métrés · Quantités · Devis", icon: "measure", image: "/brand/plans-en-cours-de-tracage.png" },
  { number: "03", label: "Planifier", title: "Préparer la suite avec méthode.", text: "Organisez les interventions et les besoins du chantier pour donner à l’équipe une direction claire.", detail: "Organisation · Étapes · Coordination", icon: "calendar", image: "/brand/collaboration-plans-architecturaux.png" },
  { number: "04", label: "Réaliser", title: "Faire avancer le chantier.", text: "Suivez l’exécution et gardez le projet aligné avec les plans, les objectifs et les décisions prises.", detail: "Suivi · Contrôle · Accompagnement", icon: "build", image: "/brand/chantier-construction-plein-air.png" },
];

function StepIcon({ kind }: { kind: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "plan") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M4 4.5h16v15H4z"/><path d="M9 4.5v6h11M9 10.5v9M9 14h11M6.5 7h.01"/></svg>;
  if (kind === "measure") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="M7 6v4M10 6v2.5M13 6v4M16 6v2.5M19 6v4"/></svg>;
  if (kind === "calendar") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="4" y="5.5" width="16" height="15" rx="1.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16M8 14h3M8 17h2M14 14l1.4 1.4L18 13"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3.5 12a8.5 8.5 0 0 1 17 0v2.5h-17z"/><path d="M3.5 14.5h17M8 14.5v3M16 14.5v3M8 18h8M10 8.5h4"/></svg>;
}

export function WorkflowTabs() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Étapes de notre approche">
        {steps.map((item, index) => <button type="button" role="tab" id={`workflow-tab-${index}`} aria-controls="workflow-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} className={active === index ? styles.active : ""} onClick={() => setActive(index)} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); const next = (index + (event.key === "ArrowRight" ? 1 : steps.length - 1)) % steps.length; setActive(next); document.getElementById(`workflow-tab-${next}`)?.focus(); } }} key={item.number}><span>{item.number}</span>{item.label}</button>)}
      </div>
      <div className={styles.panel} role="tabpanel" id="workflow-panel" aria-labelledby={`workflow-tab-${active}`}>
        <div className={styles.panelCopy}><p className={styles.panelEyebrow}>ÉTAPE {step.number} <span> / 04</span></p><h3>{step.title}</h3><p>{step.text}</p><div className={styles.detail}>{step.detail}</div></div>
        <div className={styles.scene} aria-hidden="true"><div className={styles.sceneTop}><span>ARCHINOVA / PROCESSUS</span><span>{step.number} — 04</span></div><div className={styles.sceneDrawing} data-photographic={step.image ? "true" : undefined}>{step.image ? <Image className={styles.scenePhoto} src={step.image} alt="" fill sizes="(max-width: 1050px) 100vw, 55vw" /> : <div className={styles.blueprint}><i /><i /><i /><i /><b /><em /><span /><small /></div>}<span className={styles.sceneIcon}><StepIcon kind={step.icon} /></span><div className={styles.sceneCallout}><span>PHASE {step.number}</span><strong>{step.label}</strong><i /></div></div><div className={styles.sceneBottom}><span>PROJET · RÉSIDENCE A</span><span>ÉTUDE EN COURS</span></div></div>
      </div>
      <div className={styles.progress} aria-hidden="true"><span style={{ width: `${(active + 1) * 25}%` }} /></div>
    </div>
  );
}
