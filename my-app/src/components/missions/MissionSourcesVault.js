import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LocalizedLink from "../primitives/LocalizedLink";
import { MissionSourceGrid } from "./MissionBibliography";
import MissionSectionHeader from "./MissionSectionHeader";
import "../../styles/parker.css";
import "../../styles/soho.css";
import "../../styles/mission-references.css";

export default function MissionSourcesVault({ sources, description, agency, archive, categories, copyMode = "citation" }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const lang = isUk ? "uk" : "en";
  const [feedback, setFeedback] = useState(null);
  const [category, setCategory] = useState("all");
  const visible = category === "all" ? sources : sources.filter(source => source.category === category);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  const cite = async (source) => {
    const link = source.doi ? `https://doi.org/${source.doi}` : source.url;
    const author = source.year ? `${source.author} (${source.year})` : source.author;
    const citation = `${author}. ${source.titleEn}. ${link}`;
    try {
      await navigator.clipboard.writeText(copyMode === "doi" ? source.doi : citation);
      setFeedback({ id: source.id, message: isUk ? "✓ Скопійовано" : "✓ Copied" });
    } catch {
      setFeedback({ id: source.id, message: isUk ? "Не вдалося скопіювати" : "Could not copy" });
    }
  };

  return (
    <div className="psp-wrap mission-vault">
      <MissionSectionHeader eyebrow={isUk ? "Наукові джерела" : "Scientific sources"}
        title={isUk ? "Офіційні наукові джерела" : "Authoritative scientific sources"} description={description[lang]} />
      <div className="mission-vault-guide">
        <div><span aria-hidden="true">🛡️</span><div>
          <strong>{isUk ? "Рецензовані публікації" : "Peer-reviewed literature"}</strong>
          <small>{isUk ? "Дослідження та описи приладів" : "Research and instrument papers"}</small>
        </div></div>
        <div><span aria-hidden="true">📡</span><div>
          <strong>{agency}</strong><small>{archive}</small>
        </div></div>
        <div><span aria-hidden="true">🔗</span><div>
          <strong>{isUk ? "Постійні ідентифікатори DOI" : "Persistent DOI identifiers"}</strong>
          <small>{isUk ? "Прямі посилання на публікації" : "Direct links to publications"}</small>
        </div></div>
      </div>
      {categories && <div className="mission-record-filters" role="group" aria-label={isUk ? "Категорії джерел" : "Source categories"}>
        {categories.map(([id, uk, en]) => <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>{isUk ? uk : en}</button>)}
      </div>}
      <MissionSourceGrid sources={visible.map(source => ({
        ...source, title: isUk ? source.titleUk : source.titleEn,
        label: isUk ? source.badgeUk : source.badgeEn, meta: [source.org, source.author, source.year].filter(Boolean).join(" · "),
        description: isUk ? source.descUk : source.descEn, url: source.url || `https://doi.org/${source.doi}`,
      }))} renderActions={source => <>
        {(copyMode === "citation" || source.doi?.startsWith("10.")) && <button type="button" className="psp-preset-btn" onClick={() => cite(source)}>
          {copyMode === "doi" ? (isUk ? "Копіювати DOI" : "Copy DOI") : (isUk ? "Цитувати" : "Cite")}
        </button>}
        <span className="mission-vault-feedback" role="status">{feedback?.id === source.id ? feedback.message : ""}</span>
      </>} />
      <div className="mission-vault-footer">
        <LocalizedLink to="missions" className="soho-btn-primary">
          ← {isUk ? "Повернутися до каталогу місій" : "Back to Missions Catalogue"}
        </LocalizedLink>
        <a href="#hero" className="soho-btn-secondary">↑ {isUk ? "Вгору до огляду" : "Back to Top"}</a>
      </div>
    </div>
  );
}
