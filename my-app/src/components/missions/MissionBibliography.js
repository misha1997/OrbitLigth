import { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionSectionHeader from "./MissionSectionHeader";
import "../../styles/mission-records.css";

export function missionSourceFromLink(label, url) {
  const divider = label.indexOf(" · ");
  return divider === -1 ? { title: label, url } : { label: label.slice(0, divider), title: label.slice(divider + 3), url };
}

export default function MissionBibliography({ eyebrow, title, description, sources, categories, footer, renderActions, embedded = false }) {
  const [category, setCategory] = useState("all");
  const visible = category === "all" ? sources : sources.filter(source => source.category === category);

  const Section = embedded ? "div" : "section";
  return <Section className={embedded ? "mission-bibliography-embedded" : "psp-section mission-section"} id={embedded ? undefined : "sources"}><div className="psp-wrap">
    <MissionSectionHeader eyebrow={eyebrow} title={title} description={description} />
    {categories && <div className="mission-record-filters" role="group" aria-label={title}>
      {categories.map(item => <button key={item.id} type="button" aria-pressed={category === item.id}
        onClick={() => setCategory(item.id)}>{item.label}</button>)}
    </div>}
    <MissionSourceGrid sources={visible} renderActions={renderActions} />
    {footer && <div className="mission-record-footer">{footer}</div>}
  </div></Section>;
}

export function MissionSourceGrid({ sources, renderActions }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  return <div className="mission-record-grid">
      {sources.map(source => <article key={source.id || source.url} className="mission-record-card psp-source-card">
        {(source.code || source.label) && <header>{source.code && <span className="mission-record-tag">{source.code}</span>}{source.label && <span>{source.label}</span>}</header>}
        <h3>{source.title}</h3>
        {source.meta && <p className="mission-record-meta">{source.meta}</p>}
        {source.description && <p>{source.description}</p>}
        <footer>
          {source.doi && <span>DOI {source.doi}</span>}
          <a className="psp-source-doi" href={source.url} target="_blank" rel="noreferrer">{source.linkLabel || (uk ? "Відкрити джерело" : "View source")} ↗</a>
          {renderActions?.(source)}
        </footer>
      </article>)}
    </div>;
}
