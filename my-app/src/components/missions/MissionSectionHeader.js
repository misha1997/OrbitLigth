export default function MissionSectionHeader({ eyebrow, title, description }) {
  return <div className="mission-section-head">
    {eyebrow && <div className="mission-section-badge">{eyebrow}</div>}
    <h2 className="mission-section-title">{title}</h2>
    {description && <p className="mission-section-description">{description}</p>}
  </div>;
}
