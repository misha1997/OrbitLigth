import { useTranslation } from "react-i18next";
import "../../styles/parker.css";
import "../../styles/mission-references.css";

export default function MissionFaq({ title, description, questions, source, sourceLabel, legacyId }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  return (
    <section className="section mission-section mission-reference-section" id="questions">
      {legacyId && <span id={legacyId} />}
      <div className="psp-wrap">
        <div className="psp-section-head mission-section-head">
          <div className="psp-badge psp-badge-cyan mission-badge">
            <span className="psp-dot pulse cyan" aria-hidden="true" />
            <span>{isUk ? "НАУКОВИЙ ДОВІДНИК // ЧАСТІ ЗАПИТАННЯ" : "SCIENCE GUIDE // FAQ"}</span>
          </div>
          <h2 className="psp-section-title mission-section-title">{title}</h2>
          {description && <p className="psp-section-sub mission-section-description">{description}</p>}
        </div>
        <div className="mission-faq-list">
          {questions.map(({ question, answer }) => (
            <details key={question} className="psp-faq-card mission-faq-card">
              <summary><span>{question}</span><span className="psp-faq-toggle" aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        {source && <p className="mission-faq-source">
          {isUk ? "Офіційне першоджерело: " : "Official source: "}
          <a href={source} target="_blank" rel="noopener noreferrer">{sourceLabel} ↗</a>
        </p>}
      </div>
    </section>
  );
}
