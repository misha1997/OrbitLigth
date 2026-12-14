import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import { MISSION_DETAILS } from "../lib/missionDetails";
import { MISSION_FIELD_GUIDE } from "../lib/missionFieldGuide";
import MissionAnatomy from "../components/missions/MissionAnatomy";
import MissionBibliography from "../components/missions/MissionBibliography";
import MissionFaq from "../components/missions/MissionFaq";
import MissionFlight from "../components/missions/MissionFlight";
import MissionGallery from "../components/missions/MissionGallery";
import MissionHero from "../components/missions/MissionHero";
import { SignalCalculator } from "../components/missions/MissionLiveData";
import MissionNews from "../components/missions/MissionNews";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionSectionHeader from "../components/missions/MissionSectionHeader";
import MissionTimeline from "../components/missions/MissionTimeline";
import SpitzerInfraredLab from "../components/missions/SpitzerInfraredLab";
import "../styles/mission-design.css";
import "../styles/parker.css";
import "../styles/spitzer.css";

const details = MISSION_DETAILS.spitzer;
const archives = MISSION_FIELD_GUIDE.spitzer.data;
const archiveEphemeris = { data: null };

export default function Spitzer() {
  const { t, i18n } = useTranslation();
  useSeo("spitzer");
  const uk = i18n.language === "uk";
  const [instrument, setInstrument] = useState(0);
  const content = t("missionDetail.spitzer", { returnObjects: true });
  const ui = t("missionDetail.ui", { returnObjects: true });
  const gallery = details.gallery.map((photo, index) => ({ ...photo, ...content.gallery[index], desc: content.gallery[index].body }));
  const events = content.timeline.map(event => ({
    id: event.date, date: event.date, year: event.date.slice(0, 4), displayDate: event.displayDate,
    title: event.title, description: event.body, category: event.date === "2017-02-22" ? "discovery" : "engineering",
  }));
  const categories = [
    { id: "all", label: uk ? "Усі події" : "All milestones" },
    { id: "engineering", label: uk ? "Етапи польоту" : "Mission operations" },
    { id: "discovery", label: uk ? "Відкриття" : "Discoveries" },
  ];
  const sources = details.sources.map((source, index) => {
    const [label, title] = source.label.split(" · ");
    return { title, label, url: source.url, description: content.sourceDescriptions[index] };
  });
  const selected = content.instruments[instrument];

  return <div className="spitzer-page psp-page mission-page" style={{ "--psp-accent": details.accent }}>
    <MissionHero content={content} model={details.model} image={details.hero}
      facts={[content.stats[0], content.stats[1], content.stats[3]]}
      primary={{ href: "#infrared", label: content.infrared.nav + " →" }}
      secondary={{ href: "#trajectory", label: uk ? "3D-траєкторія" : "3D trajectory" }} />
    <MissionPageNav mission="spitzer" />
    <MissionFlight mission="spitzer" id="trajectory" ephemeris={archiveEphemeris} />
    <SpitzerInfraredLab content={content.infrared} />
    <section className="psp-section mission-section" id="instruments"><div className="psp-wrap">
      <MissionSectionHeader eyebrow={ui.technology} title={ui.instruments} description={content.instrumentIntro} />
      <MissionAnatomy mission="spitzer" />
      <div className="mission-record-filters" role="group" aria-label={ui.instruments}>
        {content.instruments.map((item, index) => <button type="button" key={item.name}
          aria-pressed={index === instrument} onClick={() => setInstrument(index)}>{item.name}</button>)}
      </div>
      <article className="mission-panel spitzer-panel" aria-live="polite">
        <h3>{selected.name}</h3><p>{selected.body}</p><p>{content.instrumentDetails[instrument]}</p>
      </article>
    </div></section>
    <section className="section mission-section" id="gallery"><div className="wrap">
      <MissionGallery items={gallery} title={content.galleryTitle} description={content.galleryIntro} />
    </div></section>
    <section className="section mission-section" id="mission-data"><div className="wrap">
      <MissionSectionHeader eyebrow="NASA/IPAC IRSA" title={uk ? "Архів спостережень Spitzer" : "Spitzer observation archive"} />
      <div className="spitzer-grid">
        {archives.map(([label, url, description]) => <article key={url} className="mission-panel spitzer-panel">
          <h3>{label}</h3><p>{description[uk ? 1 : 0]}</p>
          <a href={url} target="_blank" rel="noreferrer" className="section-link">{uk ? "Відкрити архів" : "Open archive"} ↗</a>
        </article>)}
      </div>
    </div></section>
    <section className="section mission-section" id="communication"><div className="wrap">
      <MissionSectionHeader eyebrow={content.communication.eyebrow} title={ui.communication} />
      <div className="spitzer-grid">
        <article className="mission-panel spitzer-panel"><h3>{content.communication.title}</h3><p>{content.communication.body}</p>
          <a href={content.communication.source} target="_blank" rel="noreferrer" className="section-link">NASA ↗</a></article>
        <SignalCalculator mission="spitzer" />
      </div>
    </div></section>
    <MissionTimeline eyebrow={ui.history} title={ui.timeline} events={events} categories={categories} />
    <section className="section mission-section" id="science"><div className="wrap">
      <MissionSectionHeader eyebrow={ui.discoveries} title={content.scienceTitle} description={content.scienceIntro} />
      <div className="mission-record-grid">
        {content.science.map(item => <article key={item.title} className="mission-record-card"><h3>{item.title}</h3><p>{item.body}</p>
          <footer><a href={item.source} target="_blank" rel="noreferrer">{ui.readResearch} ↗</a></footer></article>)}
      </div>
    </div></section>
    <MissionFaq title={content.guideTitle} questions={content.faq} source={details.sources[0].url} sourceLabel="JPL · Spitzer" />
    <MissionNews mission="spitzer" />
    <MissionBibliography eyebrow={uk ? "Наукові джерела" : "Scientific sources"} title={ui.sources} description={content.sourceNote} sources={sources} />
  </div>;
}
