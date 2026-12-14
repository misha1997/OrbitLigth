import SectionHead from "../primitives/SectionHead";
import { briefText } from "../../lib/missionBriefs";

export default function MissionBriefContent({ content, ui, methods, isUk }) {
  const { stats, orbit, scienceTitle, scienceIntro, science, instrumentIntro, instruments, instrumentDetails, timeline, communication, faq } = content;

  return <>
    <section className="section" id="facts">
      <div className="wrap">
        <SectionHead title={ui.facts} />
        <dl className="card brief-specs">
          {stats.map(({ label, value, note }) => <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
            <dd className="brief-spec-note">{note}</dd>
          </div>)}
        </dl>
        {orbit && <div className="brief-orbit-note">
          <h3>{orbit.title}</h3>
          <p>{orbit.body}</p>
        </div>}
      </div>
    </section>
    <section className="section" id="methods">
      <div className="wrap">
        <SectionHead eyebrow={ui.howItWorks} title={briefText(methods.title, isUk)} sub={briefText(methods.intro, isUk)} />
        <ul className="card brief-methods">
          {methods.topics.map(({ title, body, source, label }) => <li key={title[0]}>
            <h3>{briefText(title, isUk)}</h3>
            <div>
              <p>{briefText(body, isUk)}</p>
              <a className="section-link" href={source} target="_blank" rel="noopener noreferrer">{briefText(label, isUk)} ↗</a>
            </div>
          </li>)}
        </ul>
      </div>
    </section>
    <section className="section" id="science">
      <div className="wrap">
        <SectionHead title={scienceTitle || ui.science} sub={scienceIntro} />
        <div className="brief-reading-grid">
          {science.map(({ title, body, source }) => <article className="card brief-reading-card" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
            {source && <a className="section-link" href={source} target="_blank" rel="noopener noreferrer" aria-label={`${ui.readResearch} · ${title}`}>{ui.readResearch} ↗</a>}
          </article>)}
        </div>
      </div>
    </section>
    <section className="section" id="instruments">
      <div className="wrap">
        <SectionHead title={ui.instruments} sub={instrumentIntro} />
        <div className="brief-reading-grid brief-instrument-grid">
          {instruments.map(({ name, body }, index) => <article className="card brief-reading-card" key={name}>
            <h3>{name}</h3>
            <p>{body}</p>
            {instrumentDetails?.[index] && <p>{instrumentDetails[index]}</p>}
          </article>)}
        </div>
      </div>
    </section>
    <section className="section" id="timeline">
      <div className="wrap">
        <SectionHead title={ui.timeline} />
        <ol className="brief-timeline">
          {timeline.map(({ date, displayDate, title, body }) => <li key={date}>
            <time dateTime={date}>{displayDate}</time>
            <div><h3>{title}</h3><p>{body}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
    {communication && <section className="section" id="communication">
      <div className="wrap">
        <SectionHead title={ui.communication} />
        <div className="card brief-reading-card">
          <h3>{communication.title}</h3>
          <p>{communication.body}</p>
          {communication.source && <a className="section-link" href={communication.source} target="_blank" rel="noopener noreferrer">{ui.readResearch} ↗</a>}
        </div>
      </div>
    </section>}
    <section className="section" id="questions">
      <div className="wrap">
        <SectionHead title={ui.questions} />
        <div className="brief-questions">
          {faq.map(({ question, answer }) => <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  </>;
}
