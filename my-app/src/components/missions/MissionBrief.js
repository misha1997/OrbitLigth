import { useTranslation } from "react-i18next";
import { useSeo } from "../../hooks/useSeo";
import { MISSIONS } from "../../lib/missions";
import { MISSION_DETAILS } from "../../lib/missionDetails";
import { MISSION_BRIEFS, briefText } from "../../lib/missionBriefs";
import { MISSION_METHODS } from "../../lib/missionMethods";
import { missionFacts } from "../../lib/missionFacts";
import LocalizedLink from "../primitives/LocalizedLink";
import SectionHead from "../primitives/SectionHead";
import MissionModelViewer from "./MissionModelViewer";
import MissionGallery from "./MissionGallery";
import MissionBriefVisual from "./MissionBriefVisual";
import MissionBriefContent from "./MissionBriefContent";
import "../../styles/mission-brief.css";

export default function MissionBrief({ mission }) {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo(mission);
  const entry = MISSIONS.find(item => item.key === mission);
  const brief = MISSION_BRIEFS[mission];
  const methods = MISSION_METHODS[mission];
  const media = brief.media || MISSION_DETAILS[mission];
  const ui = t("missionDetail.ui", { returnObjects: true });
  const detail = t(`missionDetail.${mission}`, { returnObjects: true });
  const content = mission === "parker"
    ? { ...detail, faq: t("parker.reading.items", { returnObjects: true }) }
    : detail;
  const name = t(entry.labelKey);
  const gallery = (brief.gallery || media.gallery).map((photo, index) => {
    const override = photo.title || brief.galleryTitles?.[index];
    const caption = override ? { title: briefText(override, isUk) } : content.gallery?.[index] || {};
    return { ...photo, title: caption.title, alt: caption.alt, desc: caption.body };
  });
  const photos = gallery.filter((_, index) => index !== brief.visual.index);
  const updates = {
    swift: isUk ? "NASA · Завершення місії Swift" : "NASA · End of the Swift mission",
    bepicolombo: isUk ? "ESA · Прибуття до Меркурія" : "ESA · Arrival at Mercury",
    hayabusa2: isUk ? "JAXA · Розширена місія" : "JAXA · Extended mission",
  };
  const sources = updates[mission] ? [{ label: updates[mission], url: missionFacts[mission].source }, ...media.sources] : media.sources;
  const facts = [["Launch", "Запуск", entry.year.split("–")[0]], ...brief.facts];
  const sections = [
    ["facts", ui.facts], ["methods", ui.howItWorks], ["science", ui.science], ["instruments", ui.instruments], ["timeline", ui.timeline],
    ...(content.communication ? [["communication", ui.communication]] : []),
    ["questions", ui.questions], ...(photos.length ? [["gallery", ui.gallery]] : []), ["sources", ui.sources],
  ];

  return <article className="mission-page mission-brief">
    <header className="hero" id="hero">
      <div className="wrap">
        <LocalizedLink to="missions" className="section-link brief-back">← {ui.back}</LocalizedLink>
        <div className="hero-grid brief-hero-grid">
          <div>
            <div className="eyebrow gold">{brief.agency}</div>
            <h1 className="hero-title">{name}</h1>
            <p className="hero-sub">{briefText(brief.intro, isUk)}</p>
            {entry.status === "ended" && <p className="brief-archive">{isUk ? "Завершена місія" : "Completed mission"}</p>}
            <dl className="brief-facts">
              {facts.map(([en, uk, valueEn, valueUk]) => <div key={en}>
                <dt>{isUk ? uk : en}</dt><dd>{isUk ? valueUk ?? valueEn : valueEn}</dd>
              </div>)}
            </dl>
            <a className="btn primary" href="#visualization">{isUk ? "До візуалізації" : "See the visualization"} ↓</a>
          </div>
          <MissionModelViewer key={mission} model={media.model} name={name} stats={content.stats}
            ui={{ ...ui.model, open: isUk ? "Огляд у 3D" : "Explore in 3D" }}
            fallbackImage={entry.img || media.hero} fallbackAlt={name} preview />
        </div>
      </div>
    </header>
    <nav className="wrap brief-nav" aria-label={ui.sections}>
      <ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    </nav>
    <section className="section" id="visualization">
      <div className="wrap">
        <SectionHead title={briefText(brief.visual.title, isUk)} sub={briefText(brief.visual.description, isUk)} />
        <MissionBriefVisual visual={brief.visual} gallery={gallery} isUk={isUk} />
      </div>
    </section>
    <MissionBriefContent content={content} ui={ui} methods={methods} isUk={isUk} />
    {photos.length > 0 && <section className="section" id="gallery">
      <div className="wrap">
        <SectionHead title={isUk ? "Знімки та ілюстрації" : "Images and illustrations"} />
        <MissionGallery items={photos} showHeading={false} />
      </div>
    </section>}
    <section className="section" id="sources">
      <div className="wrap">
        <SectionHead title={ui.sources} />
        <ul className="brief-sources">
          {sources.map(source => <li key={source.url}><a className="section-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}
        </ul>
      </div>
    </section>
  </article>;
}
