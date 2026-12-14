import { useTranslation } from "react-i18next";
import { useSeo } from "../../hooks/useSeo";
import LocalizedLink from "../primitives/LocalizedLink";
import { MISSION_DETAILS } from "../../lib/missionDetails";
import { useApi } from "../../hooks/useApi";
import MissionOrbitExplorer from "./MissionOrbitExplorer";
import MissionFlight from "./MissionFlight";
import { MissionTelemetry, MissionContact, SignalCalculator } from "./MissionLiveData";
import MissionNews from "./MissionNews";
import MissionRoverImages from "./MissionRoverImages";
import MissionDiscovery from "./MissionDiscovery";
import GaiaParallaxLab from "./GaiaParallaxLab";
import KeplerTransitLab from "./KeplerTransitLab";
import PioneerFlybyLab from "./PioneerFlybyLab";
import MissionEvidenceExplorer from "./MissionEvidenceExplorer";
import MissionPageNav from "./MissionPageNav";
import MissionAnatomy from "./MissionAnatomy";
import MissionHero from "./MissionHero";
import MissionTimeline from "./MissionTimeline";
import MissionFaq from "./MissionFaq";
import MissionGallery from "./MissionGallery";
import MissionBibliography, { missionSourceFromLink } from "./MissionBibliography";
import MissionSectionHeader from "./MissionSectionHeader";
import { MissionDataLinks } from "./MissionFieldGuide";
import { MISSION_PAGE_SECTIONS } from "../../lib/activeMissionSections";
import { ORBIT_MISSIONS } from "../../lib/missionOrbitData";
import "../../styles/mission-detail.css";
import "../../styles/mission-design.css";
import "../../styles/parker.css";

const ARCHIVE_EPHEMERIS = { data: null };

export default function MissionDetail({ mission }) {
  return MISSION_DETAILS[mission].experience
    ? <MissionDetailContent key={mission} mission={mission} ephemeris={ARCHIVE_EPHEMERIS} />
    : <TrackedMissionDetail key={mission} mission={mission} />;
}

function TrackedMissionDetail({ mission }) {
  const ephemeris = useApi(`/api/missions/${mission}/ephemeris`, { deps: [mission], interval: 3600000 });
  return <MissionDetailContent mission={mission} ephemeris={ephemeris} />;
}

function MissionDetailContent({ mission, ephemeris }) {
  const { t, i18n } = useTranslation();
  useSeo();
  const data = MISSION_DETAILS[mission];
  const content = t(`missionDetail.${mission}`, { returnObjects: true });
  const ui = t("missionDetail.ui", { returnObjects: true });
  const flightId = ORBIT_MISSIONS[mission] && MISSION_PAGE_SECTIONS[mission]?.flight;
  const surfaceMission = mission === "perseverance" || mission === "curiosity";
  const experiment = [
    ["parallax", content.parallax], ["transit", content.transit],
    ["flyby", content.flyby], ["evidence", content.evidence],
  ].find(([, item]) => item);
  const explorationLink = experiment
    ? { href: `#${experiment[0]}`, label: experiment[1].nav }
    : { href: "#trajectory", label: content.exploration?.nav || ui.trajectory };
  const links = [
    ["instruments", ui.instruments], [explorationLink.href.slice(1), explorationLink.label],
    ["questions", content.guideTitle || ui.questions], ["timeline", ui.timeline], ["gallery", ui.gallery],
    surfaceMission ? ["mission-data", i18n.language === "uk" ? "Дані місії" : "Mission data"] : null,
    !data.experience ? ["live", ui.live.title] : null,
    !content.evidence ? ["science", content.scienceTitle || ui.science] : null,
    ["communication", ui.communication], ["news", ui.news.title], ["sources", ui.sources],
  ].filter(Boolean);
  const gallery = data.gallery.map((photo, index) => ({
    ...photo, ...content.gallery[index], desc: content.gallery[index].body,
  }));
  const events = content.timeline.map(event => ({
    id: event.date, date: event.date, year: event.date.slice(0, 4), displayDate: event.displayDate,
    title: event.title, description: event.body,
  }));
  const sources = data.sources.map(source => missionSourceFromLink(source.label, source.url));

  return (
    <div className={`mission-page psp-page mission-detail--${mission}`} style={{ "--psp-accent": data.accent }}>
      <MissionHero content={content} model={data.model} image={data.hero}
        primary={explorationLink} secondary={{ href: "#gallery", label: ui.gallery }} />
      <MissionPageNav mission={mission} sectionLinks={links} backLabel={ui.back} />

      {!data.experience && <MissionTelemetry mission={mission} {...ephemeris} />}
      {flightId ? <MissionFlight mission={mission} id={flightId} ephemeris={ephemeris} orbit={content.orbit} />
        : !experiment && (content.exploration ? <MissionDiscovery mission={mission} content={content.exploration} /> : <section className="section mission-section" id="trajectory">
          <div className="wrap">
            <MissionSectionHeader eyebrow={ui.trajectory} title={content.orbit.title} description={content.orbit.body} />
            <MissionOrbitExplorer mission={mission} {...ephemeris} content={content} accent={data.accent} />
          </div>
        </section>)}

      {content.parallax && <GaiaParallaxLab content={content.parallax} />}
      {content.transit && <KeplerTransitLab content={content.transit} />}
      {content.flyby && <PioneerFlybyLab mission={mission} content={content.flyby} />}
      {content.evidence && <MissionEvidenceExplorer mission={mission} content={content.evidence} photos={data.gallery} captions={content.gallery} additional={(data.additionalScience || []).map(index => content.science[index])} />}

      <section className="section mission-section" id="instruments"><div className="wrap">
        <MissionSectionHeader eyebrow={ui.technology} title={ui.instruments} description={content.instrumentIntro} />
        <MissionAnatomy mission={mission} />
        <div className="mission-record-grid">
          {content.instruments.map((instrument, index) => <article className="mission-record-card mission-instrument" key={instrument.name}>
            <h3>{instrument.name}</h3><p>{instrument.body}</p>
            <details><summary>{ui.howItWorks}</summary><p>{content.instrumentDetails[index]}</p></details>
          </article>)}
        </div>
      </div></section>

      <section className="section mission-section" id="gallery"><div className="wrap">
        <MissionGallery items={gallery} title={content.galleryTitle} description={content.galleryIntro} labels={ui} showDescriptions />
        {surfaceMission && <MissionRoverImages mission={mission} />}
      </div></section>

      {surfaceMission && <MissionDataLinks mission={mission} />}
      <section className="section mission-section" id="communication"><div className="wrap">
        <MissionSectionHeader eyebrow={ui.contact.eyebrow} title={ui.communication} />
        <div className="mission-two-columns mission-layout-top">
          {content.communication ? <article className="mission-record-card">
            <header>{content.communication.eyebrow}</header><h3>{content.communication.title}</h3>
            <p>{content.communication.body}</p><p>{content.communication.note}</p>
            <footer><a href={content.communication.source} target="_blank" rel="noopener noreferrer">{ui.readResearch} ↗</a></footer>
          </article> : <MissionContact mission={mission} />}
          <details className="mission-record-card mission-optional-tool"><summary>{ui.signal.title}</summary>
            <SignalCalculator key={mission} mission={mission} data={ephemeris.data} />
          </details>
        </div>
      </div></section>

      <MissionTimeline eyebrow={ui.history} title={ui.timeline} events={events} />
      {!content.evidence && <section className="section mission-section" id="science"><div className="wrap">
        <MissionSectionHeader eyebrow={content.scienceEyebrow || ui.discoveries} title={content.scienceTitle || ui.science} description={content.scienceIntro} />
        <div className="mission-record-grid">
          {content.science.map(item => <article className="mission-record-card" key={item.title}>
            <h3>{item.title}</h3><p>{item.body}</p><footer><a href={item.source} target="_blank" rel="noopener noreferrer">{ui.readResearch} ↗</a></footer>
          </article>)}
        </div>
      </div></section>}
      <MissionFaq title={content.guideTitle || ui.questions} questions={content.faq} source={data.sources[0].url} sourceLabel={data.sources[0].label} />
      <MissionNews mission={mission} />
      <MissionBibliography title={ui.sources} description={content.sourceNote || ui.sourceNote} sources={sources}
        footer={<LocalizedLink to="missions" className="mission-btn-secondary">← {ui.back}</LocalizedLink>} />
    </div>
  );
}
