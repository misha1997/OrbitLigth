import { useTranslation } from "react-i18next";
import { missionFacts, MISSION_CHECKED } from "../../lib/missionFacts";
import "../../styles/mission-shared.css";

export default function MissionStatus({ mission }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const facts = missionFacts[mission];
  return <aside className="mission-reference-note" aria-label={isUk ? "Про дані місії" : "About the mission data"}>
    <strong>{facts.ended ? (isUk ? "Архів місії" : "Mission archive") : (isUk ? "Довідник місії" : "Mission guide")}</strong>
    {" · "}{isUk ? "Перевірено " : "Checked "}<time dateTime={MISSION_CHECKED}>{new Intl.DateTimeFormat(isUk ? "uk-UA" : "en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${MISSION_CHECKED}T12:00:00Z`))}</time>
    {" · "}<a href={facts.source} target="_blank" rel="noopener noreferrer">{isUk ? "Офіційне джерело" : "Official source"} ↗</a>
    <div>{isUk ? "Характеристики та навчальні моделі. Поточна телеметрія тут не передається." : "Reference specifications and educational models. This page does not receive current spacecraft telemetry."}</div>
  </aside>;
}
