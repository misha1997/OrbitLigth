import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";
import MissionNews from "../../components/missions/MissionNews";

export default function TessNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div className="tess-wrap">
      <div className="tess-section-head mission-section-head" style={{ marginBottom: 20 }}>
        <div className="tess-badge tess-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="tess-dot pulse gold" />
          <span>{missionText(isUk ? "НОВИНИ ТА ВІДКРИТТЯ // РОЗДІЛ 08" : "MISSION NEWS & DISCOVERIES // SECTION 08", isUk)}</span>
        </div>
        <h2 className="tess-section-title mission-section-title">
          {missionText(isUk ? "Останні Новини Місії TESS та Відкриття Екзопланет" : "Latest TESS Mission News & Planetary Findings", isUk)}
        </h2>
        <p className="tess-section-sub mission-section-description">
          {missionText(isUk
            ? "Прямі новини з Наукового офісу місії TESS у MIT, прес-релізи NASA та останні відкриття екзопланет у розширеній місії."
            : "Live dispatches from the MIT TESS Science Office, NASA Goddard releases, and newly confirmed exoplanetary systems.", isUk)}
        </p>
      </div>

      <MissionNews mission="tess" embedded />
    </div>
  );
}
