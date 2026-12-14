import { useState } from "react";
import MissionSectionHeader from "./MissionSectionHeader";
import "../../styles/mission-records.css";

export default function MissionTimeline({ eyebrow, title, description, events, categories, id = "timeline", embedded = false }) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? events : events.filter(event => event.category === filter);

  const Section = embedded ? "div" : "section";
  return <Section className={embedded ? "mission-timeline-embedded" : "psp-section mission-section"} id={embedded ? undefined : id}><div className="psp-wrap">
    {title && <MissionSectionHeader eyebrow={eyebrow} title={title} description={description} />}
    {categories && <div className="mission-record-filters" role="group" aria-label={title}>
      {categories.map(category => <button key={category.id} type="button" aria-pressed={filter === category.id}
        onClick={() => setFilter(category.id)}>{category.label}</button>)}
    </div>}
    <ol className="mission-record-timeline">
      {visible.map(event => <li key={event.id} className="mission-record-card" style={{ "--record-accent": event.color }}>
        <header>{event.year && <span className="mission-record-tag">{event.year}</span>}{event.type && <span>{event.type}</span>}
          {event.date ? <time dateTime={event.date}>{event.displayDate}</time> : <span className="mission-record-date">{event.displayDate}</span>}
        </header>
        <h3>{event.title}</h3>
        {event.description && <p>{event.description}</p>}
        {event.metrics?.length > 0 && <dl>
          {event.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
        </dl>}
      </li>)}
    </ol>
  </div></Section>;
}

export function LocalizedMissionTimeline({ isUk, entries, filters, ...props }) {
  const events = entries.map(event => ({
    id: event.key, category: event.category, color: event.color, year: event.year,
    type: isUk ? event.typeUk : event.typeEn, displayDate: isUk ? event.dateUk : event.dateEn,
    title: isUk ? event.titleUk : event.titleEn, description: isUk ? event.descUk : event.descEn,
    metrics: event.metrics.map(metric => ({
      label: isUk ? metric.labelUk : metric.labelEn,
      value: (isUk ? metric.valUk : metric.valEn) || metric.val,
    })),
  }));
  const categories = [["all", "Усі події", "All milestones"], ...filters].map(([id, uk, en]) => ({ id, label: isUk ? uk : en }));
  return <MissionTimeline embedded eyebrow={isUk ? "Віхи місії" : "Mission milestones"}
    events={events} categories={categories} {...props} />;
}
