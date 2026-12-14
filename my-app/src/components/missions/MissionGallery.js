import { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionDialog from "./MissionDialog";
import MissionImage from "./MissionImage";
import MissionSectionHeader from "./MissionSectionHeader";
import { missionText } from "../../lib/missionText";

export default function MissionGallery({ items, title, description, categories, showHeading = true, labels, showDescriptions = false }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState("all");
  const text = (item, key) => missionText(item[`${key}${isUk ? "Uk" : "En"}`] || item[key] || "", isUk);
  const visible = category === "all" ? items : items.filter(item => item.category === category);
  const photo = selected === null ? null : visible[selected];
  const move = delta => setSelected(index => (index + delta + visible.length) % visible.length);
  return <div className="mission-gallery">
    {showHeading && <MissionSectionHeader eyebrow={isUk ? "ЗОБРАЖЕННЯ МІСІЇ" : "MISSION IMAGES"} title={title} description={description} />}
    {categories && <div className="mission-record-filters" role="group" aria-label={isUk ? "Фільтри галереї" : "Gallery filters"}>
      {[{ id: "all", label: isUk ? "Усі зображення" : "All images" }, ...categories].map(({ id, label }) => (
        <button type="button" key={id} aria-pressed={category === id} onClick={() => { setSelected(null); setCategory(id); }}>{label}</button>
      ))}
    </div>}
    <div className={`mission-gallery-grid${visible.some(item => item.fit === "contain") ? " mission-gallery-grid--panoramic" : ""}`}>
      {visible.map((item, index) => <button type="button" className={`mission-gallery-card${item.fit === "contain" ? " mission-gallery-card--panorama" : ""}`} key={item.id || item.file || index}
        onClick={() => setSelected(index)} aria-label={`${labels?.enlarge || (isUk ? "Відкрити фото" : "Open image")}: ${text(item, "title")}`}>
        <MissionImage src={item.src || item.image} alt={text(item, "alt") || text(item, "title")} thumbnail={item.fit !== "contain"} />
        <span className="mission-gallery-caption"><strong>{text(item, "title")}</strong>
          {showDescriptions && <span>{text(item, "desc")}</span>}
          <span>{[showDescriptions && item.year, item.credit || item.date].filter(Boolean).join(" · ")}</span>
        </span>
      </button>)}
    </div>
    {photo && <MissionDialog aria-label={text(photo, "title")} onClose={() => setSelected(null)} className="mission-lightbox"
      onKeyDown={event => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }}>
      <div className="mission-lightbox-header">
        <h3>{text(photo, "title")}</h3>
        <button type="button" onClick={() => setSelected(null)} aria-label={labels?.close}>{isUk ? "Закрити" : "Close"} ✕</button>
      </div>
      <MissionImage src={photo.src || photo.image} alt={text(photo, "alt") || text(photo, "title")} />
      <p>{text(photo, "desc")}</p>
      <small>{[photo.date, photo.credit].filter(Boolean).join(" · ")}</small>
      {photo.details?.length > 0 && <dl className="mission-lightbox-details">
        {photo.details.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>}
      {photo.source && <div><a className="section-link" href={photo.source} target="_blank" rel="noopener noreferrer">{labels?.source || (isUk ? "Джерело зображення" : "Image source")} ↗</a></div>}
      {visible.length > 1 && <div className="mission-lightbox-controls">
        <button type="button" onClick={() => move(-1)} aria-label={labels?.previous}>{isUk ? "Попереднє" : "Previous"}</button>
        <span>{selected + 1} / {visible.length}</span>
        <button type="button" onClick={() => move(1)} aria-label={labels?.next}>{isUk ? "Наступне" : "Next"}</button>
      </div>}
    </MissionDialog>}
  </div>;
}
