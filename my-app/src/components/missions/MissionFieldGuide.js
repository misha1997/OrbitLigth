import { useTranslation } from "react-i18next";
import { MISSION_FIELD_GUIDE } from "../../lib/missionFieldGuide";
import LocalizedLink from "../primitives/LocalizedLink";
import MissionAnatomy from "./MissionAnatomy";
import MissionFaq from "./MissionFaq";
import MissionGallery from "./MissionGallery";
import MissionTimeline from "./MissionTimeline";
import MissionBibliography, { missionSourceFromLink } from "./MissionBibliography";
import MissionSectionHeader from "./MissionSectionHeader";
import "../../styles/mission-detail.css";
import "../../styles/active-missions.css";

function useGuide(mission) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  return { uk, lang: uk ? 1 : 0, guide: MISSION_FIELD_GUIDE[mission] };
}

export function MissionAnatomySection({ mission }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  return <section className="section mission-section" id="instruments"><div className="wrap">
    <MissionSectionHeader title={uk ? "Будова апарата" : "Explore the spacecraft"} />
    <MissionAnatomy mission={mission} />
  </div></section>;
}

export function MissionGuide({ mission }) {
  const { uk, lang, guide } = useGuide(mission);
  const { t } = useTranslation();
  const legacyGuide = t(`${mission}.reading`, { returnObjects: true });
  const additional = { hubble: [1, 2], jwst: [0, 1], roman: [1] }[mission] || [];
  const questions = guide.questions.map(([question, answer]) => ({ question: question[lang], answer: answer[lang] }));
  additional.forEach(index => { if (legacyGuide?.items?.[index]) questions.push(legacyGuide.items[index]); });
  return <MissionFaq title={uk ? "Науковий довідник" : "Science guide"}
    questions={questions}
    source={guide.sources[0][1]} sourceLabel={guide.sources[0][0]} />;
}

export function MissionChronology({ mission }) {
  const { uk, lang, guide } = useGuide(mission);
  const events = guide.events.map(([date, title, text]) => ({
    id: date, date, year: date.slice(0, 4), title: title[lang], description: text[lang],
    displayDate: new Intl.DateTimeFormat(uk ? "uk-UA" : "en-GB", {
      timeZone: "UTC", year: "numeric", month: "short", ...(date.length === 10 ? { day: "numeric" } : {}),
    }).format(new Date(date)),
  }));
  return <MissionTimeline eyebrow={uk ? "Віхи місії" : "Mission milestones"}
    title={uk ? "Хронологія місії" : "Mission timeline"} events={events} />;
}

export function MissionDataLinks({ mission }) {
  const { uk, lang, guide } = useGuide(mission);
  return <section className="section mission-section mission-data-links" id="mission-data"><div className="wrap">
    <MissionSectionHeader title={uk ? "Дані місії" : "Mission data"} />
    <div className="mission-record-grid">
      {guide.data.map(([label, url, description]) => <article key={url} className="mission-record-card">
        <h3>{label}</h3><p>{description[lang]}</p>
        <footer><a href={url} target="_blank" rel="noopener noreferrer">{uk ? "Відкрити дані" : "Open mission data"} ↗</a></footer>
      </article>)}
    </div>
  </div></section>;
}

export function MissionGuideGallery({ mission }) {
  const { uk, guide } = useGuide(mission);
  return <section className="section mission-section" id="gallery"><div className="wrap">
    <MissionGallery items={guide.gallery} title={uk ? "Галерея" : "Gallery"} />
  </div></section>;
}

export function MissionGuideSources({ mission }) {
  const { uk, guide } = useGuide(mission);
  return <MissionBibliography title={uk ? "Джерела" : "Sources"}
    sources={guide.sources.map(([label, url]) => missionSourceFromLink(label, url))}
    footer={<LocalizedLink to="missions" className="mission-btn-secondary">← {uk ? "Усі місії" : "All missions"}</LocalizedLink>} />;
}
