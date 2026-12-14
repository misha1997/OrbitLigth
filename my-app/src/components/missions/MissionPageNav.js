import { useTranslation } from "react-i18next";
import { MISSION_PAGE_SECTIONS } from "../../lib/activeMissionSections";
import LocalizedLink from "../primitives/LocalizedLink";
import "../../styles/active-missions.css";

export default function MissionPageNav({ mission, sectionLinks, backLabel }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const { instruments, flight, experiment, timeline, science, data, communications, news = "news" } = MISSION_PAGE_SECTIONS[mission] || {};
  const links = sectionLinks || [
    [instruments, uk ? "Будова апарата" : "Spacecraft"],
    [flight, uk ? "Траєкторія" : "Trajectory"],
    [experiment, uk ? "Інфрачервоний експеримент" : "Infrared experiment"],
    ["questions", uk ? "Науковий довідник" : "Science guide"],
    [science, uk ? "Відкриття" : "Discoveries"],
    [timeline, uk ? "Хронологія" : "Timeline"],
    ["gallery", uk ? "Галерея" : "Gallery"],
    [data, uk ? "Дані місії" : "Mission data"],
    [communications, uk ? "Зв’язок" : "Communications"],
    [news, uk ? "Новини" : "News"],
    ["sources", uk ? "Джерела" : "Sources"],
  ];

  return (
    <nav className="wrap mission-page-nav" aria-label={uk ? "На цій сторінці" : "On this page"}>
      <LocalizedLink to="missions" className="mission-page-nav-back">← {backLabel || (uk ? "Усі місії" : "All missions")}</LocalizedLink>
      <ul>{links.filter(([id]) => id).map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    </nav>
  );
}
