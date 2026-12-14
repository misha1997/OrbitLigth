import MissionGallery from "../components/missions/MissionGallery";
import MissionBibliography, { missionSourceFromLink } from "../components/missions/MissionBibliography";
import "../styles/mission-design.css";
import MissionAnatomy from "../components/missions/MissionAnatomy";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionGuide, MissionChronology, MissionDataLinks } from "../components/missions/MissionFieldGuide";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import SectionHead from "../components/primitives/SectionHead";
import LocalizedLink from "../components/primitives/LocalizedLink";
import MissionNews from "../components/missions/MissionNews";
import "../styles/telescope3d.css";
import "../styles/mission-editorial.css";

const RomanHeroPreview = lazy(() => import("./RomanHeroPreview"));
const RomanFullscreen = lazy(() => import("./RomanFullscreen"));
const COMMISSIONING_SOURCE = "https://science.nasa.gov/blogs/roman/2026/10/22/nasas-roman-space-telescope-enters-final-commissioning-phase/";
const UPDATES = [
  { key: "firstImages", date: "2026-12-01", url: "https://science.nasa.gov/astrophysics/programs/cosmic-origins/community/romans-first-images-to-be-revealed/" },
  { key: "commissioning", date: "2026-10-22", url: COMMISSIONING_SOURCE },
  { key: "focus", date: "2026-10-14", url: "https://science.nasa.gov/blogs/roman/2026/10/14/nasa-roman-team-checks-out-main-instrument-sharpens-telescopes-focus/" },
  { key: "data", date: "2026-09-25", url: "https://science.nasa.gov/blogs/roman/2026/09/25/nasas-roman-team-confirms-ground-stations-receiving-data/" },
];
const ICONIC = [{ key: "ic1", image: "mirror.jpg" }, { key: "ic3", image: "full_stack.jpg" }, { key: "ic6", image: "pad.jpg" }];
const SOURCES = [
  ["NASA · Roman", "https://science.nasa.gov/mission/roman-space-telescope/"],
  ["NASA · Commissioning", COMMISSIONING_SOURCE],
  ["NASA · Core Community Surveys", "https://science.nasa.gov/mission/roman-space-telescope/core-community-surveys/"],
  ["NASA · Observatory technical details", "https://science.nasa.gov/mission/roman-space-telescope/observatory-technical/"],
  ["NASA · Fuel and transfer trajectory", "https://science.nasa.gov/blogs/roman/2026/09/14/fuel-savings-double-potential-lifetime-for-nasas-roman-mission/"],
];

export default function Roman() {
  const { t } = useTranslation();
  useSeo();
  const [show3D, setShow3D] = useState(false);
  const [showReplay, setShowReplay] = useState(false);
  const surveys = t("roman.surveys.items", { returnObjects: true });
  return <div className="active-mission mission-page" style={{ "--active-mission-accent": "#B49ADD", "--psp-accent": "#B49ADD" }}>
    <section className="hero mission-hero" id="hero">
      <div className="psp-wrap mission-hero-grid">
        <div className="mission-hero-copy">
          <p className="mission-section-badge">{t("roman.hero.eyebrow")}</p>
          <h1 className="mission-hero-title" dangerouslySetInnerHTML={{ __html: t("roman.hero.title") }} />
          <p className="mission-hero-description">{t("roman.hero.sub")}</p>
          <div className="mission-hero-facts mission-hero-facts--four" id="facts" aria-label={t("roman.s1.title")}>
            {[["mirror", "2.4"], ["fov", "100"], ["distance", "1.5"], ["lifespan", "5"]].map(([fact, value]) => (
              <div className="mission-hero-fact" key={fact}>
                <span className="mission-fact-label">{t(`roman.card.${fact}`)}</span>
                <strong className="mission-fact-value">{value} <span>{t(`roman.card.${fact}Unit`)}</span></strong>
                <small>{t(`roman.card.${fact}Foot`)}</small>
              </div>
            ))}
          </div>
          <div className="mission-hero-actions">
            <a href="#status" className="mission-btn-primary">{t("roman.status.cta")}</a>
            <a href="#science" className="mission-btn-secondary">{t("roman.surveys.cta")}</a>
          </div>
        </div>
        <Suspense fallback={<div className="tele3d-hero-placeholder"><span className="tele3d-spinner" /></div>}>
          <RomanHeroPreview onOpenFullscreen={() => setShow3D(true)} />
        </Suspense>
      </div>
    </section>
    <MissionPageNav mission="roman" />
    <MissionFlight mission="roman" aliases={["orbit"]} />

    <section className="section" id="status"><div className="wrap">
      <SectionHead eyebrow={t("roman.status.eyebrow")} title={t("roman.status.title")} sub={t("roman.status.sub")} />
      <p className="mission-editorial-note"><time dateTime="2026-12-01">{t("roman.status.updated")}</time></p>
      <div className="grid cols-3">{UPDATES.map(({ key, date, url }) => <article className="card" key={key}><time className="k" dateTime={date}>{t(`roman.status.${key}.date`)}</time><h3>{t(`roman.status.${key}.title`)}</h3><p>{t(`roman.status.${key}.body`)}</p><a href={url} className="section-link" target="_blank" rel="noopener noreferrer">{t("roman.status.source")} ↗</a></article>)}</div>
    </div></section>
    <section className="section" id="science"><div className="wrap">
      <SectionHead eyebrow={t("roman.science.eyebrow")} title={t("roman.surveys.title")} sub={t("roman.surveys.intro")} />
      <div className="grid cols-3">{surveys.map(item => <article className="card" key={item.title}><h3>{item.title}</h3><p className="mission-editorial-highlight">{item.method}</p><p>{item.body}</p></article>)}</div>
      <p className="mission-editorial-note">{t("roman.surveys.note")} <a className="section-link" href={SOURCES[2][1]} target="_blank" rel="noopener noreferrer">NASA ↗</a></p>
    </div></section>
    <section className="section" id="instruments"><div className="wrap"><SectionHead eyebrow={t("roman.instruments.eyebrow")} title={t("roman.instruments.title")} sub={t("roman.instruments.sub")} />
      <MissionAnatomy mission="roman" />
      <div className="grid cols-2">{["wfi", "cgi"].map(key => <article className="card" key={key}><h3>{t(`roman.instruments.${key}_title`)}</h3><p>{t(`roman.instruments.${key}_body`)}</p></article>)}</div>
    </div></section>
    <section id="gallery" className="section mission-section"><div className="psp-wrap">
      <MissionGallery title={t("roman.iconic.title")} showDescriptions items={ICONIC.map(item => ({
        id: item.key, src: `/roman/images/${item.image}`, date: t(`roman.iconic.${item.key}_tag`),
        title: t(`roman.iconic.${item.key}_title`), desc: t(`roman.iconic.${item.key}_body`),
      }))} />
      <p className="mission-editorial-note">{t("roman.iconic.note")} · {t("roman.iconic.credit")}</p>
    </div></section>
    <section className="section" id="launch"><div className="wrap">
      <details className="mission-editorial-disclosure card" onToggle={event => setShowReplay(event.currentTarget.open)}><summary>{t("roman.launch.title")} · {t("roman.launch.dateValue")}</summary>
        <p>{t("roman.launch.sub")}</p><p className="mission-editorial-note">{t("roman.launch.note")}</p>
        {showReplay && <div className="video-embed-16x9"><iframe src="https://www.youtube-nocookie.com/embed/bDjpzqRFllY" title={t("roman.launch.title")} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>}
        <a className="section-link" href="https://science.nasa.gov/mission/roman-space-telescope/roman-launch/" target="_blank" rel="noopener noreferrer">NASA · {t("roman.launch.eyebrow")} ↗</a>
      </details>
    </div></section>
    <MissionGuide mission="roman" />
    <MissionChronology mission="roman" />
    <MissionDataLinks mission="roman" />
    <MissionNews mission="roman" />
    <MissionBibliography title={t("missionDetail.ui.sources")}
      sources={SOURCES.map(([label, url]) => ({ ...missionSourceFromLink(label, url), linkLabel: label }))}
      footer={<LocalizedLink to="hubble" className="mission-btn-secondary">{t("roman.vsHubble.hubbleLink")} →</LocalizedLink>} />
    {show3D && <Suspense fallback={null}><RomanFullscreen onClose={() => setShow3D(false)} /></Suspense>}
  </div>;
}
