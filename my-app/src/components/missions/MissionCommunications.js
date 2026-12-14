import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { missionFacts } from "../../lib/missionFacts";
import "../../styles/mission-shared.css";
import MissionSectionHeader from "./MissionSectionHeader";

export default function MissionCommunications({ mission }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const facts = missionFacts[mission];
  const [distanceKm, setDistanceKm] = useState(facts.distanceKm);
  const id = useId();
  const number = value => new Intl.NumberFormat(isUk ? "uk-UA" : "en-GB", { maximumFractionDigits: 1 }).format(value);
  return <div className="mission-communications">
    <MissionSectionHeader eyebrow={isUk ? "НАЗЕМНИЙ СЕГМЕНТ" : "GROUND SEGMENT"}
      title={isUk ? "Зв’язок із Землею" : "Communications with Earth"}
      description={isUk ? "Наземні комплекси, пов’язані з місією. Перелік не показує їхню поточну зайнятість або стан радіолінії." : "Ground facilities associated with the mission. This list does not indicate current tracking activity or radio-link status."} />
    <ul className="mission-stations">{facts.stations.map(station => <li key={station}>{station}</li>)}</ul>
    <div className="mission-panel mission-communications-calculator">
    <h3>{isUk ? "Навчальний калькулятор затримки сигналу" : "Signal-delay learning calculator"}</h3>
    <p>{isUk ? "Задайте умовну відстань. Результат враховує лише поширення сигналу зі швидкістю світла, без обробки та мережевих затримок." : "Choose a hypothetical distance. The result includes light travel time only, excluding processing and network delays."}</p>
    <label htmlFor={id}>{isUk ? "Умовна відстань до Землі, км" : "Hypothetical distance from Earth, km"}</label>
    <input id={id} type="range" min={Math.max(1, facts.distanceKm * 0.1)} max={facts.distanceKm * 2} step={Math.max(1, Math.round(facts.distanceKm / 1000))}
      value={distanceKm} onChange={event => setDistanceKm(Number(event.target.value))} style={{ width: "100%" }} />
    <dl className="mission-grid" style={{ "--mission-columns": "repeat(3, minmax(0, 1fr))", gap: 20 }}>
      <div><dt>{isUk ? "Відстань" : "Distance"}</dt><dd>{number(distanceKm)} {isUk ? "км" : "km"}</dd></div>
      <div><dt>{isUk ? "В один бік" : "One way"}</dt><dd>{number(distanceKm / 299792.458)} {isUk ? "с" : "s"}</dd></div>
      <div><dt>{isUk ? "Туди й назад" : "Round trip"}</dt><dd>{number(2 * distanceKm / 299792.458)} {isUk ? "с" : "s"}</dd></div>
    </dl>
    </div>
  </div>;
}
