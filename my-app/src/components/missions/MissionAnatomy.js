import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MISSION_ANATOMY } from "../../lib/missionAnatomy";
import { ARCHIVED_MISSION_ANATOMY } from "../../lib/archivedMissionAnatomy";

export default function MissionAnatomy({ mission }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const [selected, setSelected] = useState(0);
  const anatomy = MISSION_ANATOMY[mission] || ARCHIVED_MISSION_ANATOMY[mission];
  if (!anatomy) return null;
  const { drawing, parts, source } = anatomy;
  const label = uk ? 3 : 2;
  const description = uk ? 5 : 4;
  return <div className="mission-anatomy">
    <figure>
      <div className="mission-anatomy-visual">
        <svg viewBox="0 0 300 200" aria-hidden="true">
          <path d={drawing} fill="none" stroke="var(--mission-accent, var(--teal))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {parts.map((part, index) => <button type="button" key={part[2]} className="mission-anatomy-marker"
          style={{ left: `${part[0]}%`, top: `${part[1]}%` }} aria-label={part[label]} aria-pressed={index === selected}
          onClick={() => setSelected(index)}>{index + 1}</button>)}
      </div>
      <figcaption>{uk ? "Схема без масштабу. Виберіть позначку, щоб дізнатися більше." : "Schematic, not to scale. Select a marker to explore a component."}
        {source && <> <a className="section-link" href={source} target="_blank" rel="noreferrer">{uk ? "Опис апарата" : "Spacecraft reference"} ↗</a></>}
      </figcaption>
    </figure>
    <div className="card mission-panel">
      <div className="mission-anatomy-parts" role="group" aria-label={uk ? "Компоненти апарата" : "Spacecraft components"}>
        {parts.map((part, index) => <button type="button" key={part[2]} className="btn ghost"
          aria-pressed={index === selected} onClick={() => setSelected(index)}>{part[label]}</button>)}
      </div>
      <div aria-live="polite">
        <h3>{parts[selected][label]}</h3>
        <p>{parts[selected][description]}</p>
      </div>
    </div>
  </div>;
}
