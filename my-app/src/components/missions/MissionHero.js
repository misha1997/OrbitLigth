import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";

const MissionModelViewer = lazy(() => import("./MissionModelViewer"));
const MissionModelDialog = lazy(() => import("./MissionModelDialog"));

export default function MissionHero({ content, model, image, primary, secondary, facts = content.stats }) {
  const { t, i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const [showModel, setShowModel] = useState(false);
  const modelUi = t("missionDetail.ui.model", { returnObjects: true });
  const ui = content.modelNote ? { ...modelUi, subtitle: content.modelNote } : modelUi;

  return <>
    <section className="hero mission-hero" id="hero"><div className="psp-wrap">
      <div className="mission-hero-grid">
        <div className="mission-hero-copy">
          <p className="mission-section-badge">{content.eyebrow}</p>
          <h1 className="mission-hero-title">{content.name}<br /><span>{content.tagline}</span></h1>
          <p className="mission-hero-description">{content.intro}</p>
          <div className={`mission-hero-facts${facts.length === 4 ? " mission-hero-facts--four" : ""}`} id="facts">
            {facts.map(fact => <div key={fact.label} className="mission-hero-fact">
              <span className="mission-fact-label">{fact.label}</span>
              <strong className="mission-fact-value">{fact.value}</strong>
              {fact.note && <small>{fact.note}</small>}
            </div>)}
          </div>
          <div className="mission-hero-actions">
            {primary && <a className="mission-btn-primary" href={primary.href}>{primary.label}</a>}
            {secondary && <a className="mission-btn-secondary" href={secondary.href}>{secondary.label}</a>}
            {model?.url && <button className="mission-btn-secondary" type="button" onClick={() => setShowModel(true)}>{uk ? "3D-лабораторія" : "3D Spacecraft Lab"}</button>}
          </div>
          {content.status && <p className="mission-status-note"><strong>{content.status.title}</strong> {content.status.body}
            {content.status.source && <> <a className="section-link" href={content.status.source} target="_blank" rel="noopener noreferrer">NASA ↗</a></>}
          </p>}
        </div>
        <div className="mission-hero-model">
          <Suspense fallback={<div className="tele3d-hero-placeholder" role="status" aria-label={ui.loading}><span className="tele3d-spinner" /></div>}>
            <MissionModelViewer model={model} name={content.name} stats={content.stats} ui={ui} preview
              previewActive={!showModel} onOpenFullscreen={() => setShowModel(true)} fallbackImage={image} fallbackAlt={content.heroAlt} />
          </Suspense>
          {content.modelNote && <p className="mission-orbit-note">{content.modelNote}</p>}
        </div>
      </div>
    </div></section>
    {showModel && model?.url && <Suspense fallback={<div className="mission-dialog-loading" role="status">{ui.loading}</div>}>
      <MissionModelDialog model={model} name={content.name} stats={content.stats} ui={ui} onClose={() => setShowModel(false)} />
    </Suspense>}
  </>;
}
