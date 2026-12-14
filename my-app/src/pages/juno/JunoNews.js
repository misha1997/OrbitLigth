import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";
import MissionNews from "../../components/missions/MissionNews";

export default function JunoNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div className="juno-wrap">
      <div className="juno-section-head mission-section-head" style={{ marginBottom: 20 }}>
        <div className="juno-badge juno-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="juno-dot pulse gold" />
          <span>{missionText(isUk ? "НОВИНИ ТА ВІДКРИТТЯ // РОЗДІЛ 09" : "MISSION NEWS & DISCOVERIES // SECTION 09", isUk)}</span>
        </div>
        <h2 className="juno-section-title mission-section-title">
          {missionText(isUk ? "Останні Новини Місії Juno та Дослідження Юпітера" : "Latest Juno Mission News & Jovian Science", isUk)}
        </h2>
        <p className="juno-section-sub mission-section-description">
          {missionText(isUk
            ? "Прямі оновлення з Лабораторії реактивного руху NASA (JPL), нові релізи знімків JunoCam та результати останніх перийовіїв."
            : "Live dispatches from NASA Jet Propulsion Laboratory, freshly processed JunoCam citizen releases, and recent perijove milestones.", isUk)}
        </p>
      </div>

      <MissionNews mission="juno" embedded />
    </div>
  );
}
