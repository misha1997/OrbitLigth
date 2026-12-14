import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";
import MissionNews from "../../components/missions/MissionNews";

export default function ChandraNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div className="chandra-wrap">
      <div className="chandra-section-head mission-section-head" style={{ marginBottom: 20 }}>
        <div className="chandra-badge chandra-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="chandra-dot pulse gold" />
          <span>{missionText(isUk ? "НОВИНИ ТА ВІДКРИТТЯ // РОЗДІЛ 08" : "MISSION NEWS & DISCOVERIES // SECTION 08", isUk)}</span>
        </div>
        <h2 className="chandra-section-title mission-section-title">
          {missionText(isUk ? "Останні Новини Chandra та Рентгенівські Відкриття" : "Latest Chandra Observatory News & High-Energy Science", isUk)}
        </h2>
        <p className="chandra-section-sub mission-section-description">
          {missionText(isUk
            ? "Прямі новини з Рентгенівського центру Chandra (CXC) та NASA: нові відкриття чорних дір, залишки наднових і 25-річні підсумки спостережень."
            : "Live dispatches from the Chandra X-ray Center (CXC) and NASA: supermassive black hole findings, stellar explosion remnants, and deep field surveys.", isUk)}
        </p>
      </div>

      <MissionNews mission="chandra" embedded />
    </div>
  );
}
