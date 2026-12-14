import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import { MISSIONS } from "../lib/missions";
import { MISSION_FIELD_GUIDE } from "../lib/missionFieldGuide";
import MissionImage from "../components/missions/MissionImage";
import MissionFlight from "../components/missions/MissionFlight";
import MissionNews from "../components/missions/MissionNews";
import MissionPageNav from "../components/missions/MissionPageNav";
import {
  MissionAnatomySection, MissionChronology, MissionDataLinks,
  MissionGuide, MissionGuideGallery, MissionGuideSources,
} from "../components/missions/MissionFieldGuide";
import "../styles/mission-design.css";

export default function LunarMission({ mission }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const lang = uk ? 1 : 0;
  useSeo();
  const guide = MISSION_FIELD_GUIDE[mission];
  const { accent } = MISSIONS.find(item => item.key === mission);
  const photo = guide.gallery[0];

  return <div className="mission-page active-mission lunar-mission" style={{ "--psp-accent": accent }}>
    <section className="hero mission-hero" id="hero"><div className="wrap mission-hero-grid">
      <div>
        <div className="eyebrow">{guide.badge[lang]}</div>
        <h1 className="mission-hero-title">{guide.name[lang]}<br /><span>{guide.tagline[lang]}</span></h1>
        <p className="mission-hero-description">{guide.intro[lang]}</p>
        <div className="mission-hero-actions">
          <a className="mission-btn-primary" href="#instruments">{uk ? "Будова апарата" : "Explore the spacecraft"}</a>
          <a className="mission-btn-secondary" href="#timeline">{uk ? "Хронологія" : "Timeline"}</a>
        </div>
      </div>
      <figure className="mission-hero-image">
        <MissionImage src={photo.image} alt={photo.title[lang]} loading="eager" />
        <figcaption>{photo.title[lang]} · <a className="section-link" href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption>
      </figure>
    </div></section>
    <MissionPageNav mission={mission} />
    <MissionAnatomySection mission={mission} />
    {mission === "lro" && <MissionFlight mission={mission} />}
    <MissionChronology mission={mission} />
    <MissionGuide mission={mission} />
    <MissionDataLinks mission={mission} />
    <MissionGuideGallery mission={mission} />
    <MissionNews mission={mission} />
    <MissionGuideSources mission={mission} />
  </div>;
}
