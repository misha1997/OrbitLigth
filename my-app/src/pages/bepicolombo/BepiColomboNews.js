import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";

const NEWS = [
  {
    date: "08 Jan 2025",
    tagUk: "ГРАВІТАЦІЙНИЙ МАНЕВР",
    tagEn: "GRAVITY ASSIST",
    titleUk: "BepiColombo успішно завершив дев'ятий фінальний проліт планети",
    titleEn: "BepiColombo Concludes 9th and Final Planetary Flyby",
    descUk: "Зонд пройшов на висоті 345 км над Меркурієм, виконавши фінальну гравітаційну корекцію для безпечного входу на орбіту в листопаді 2026 року.",
    descEn: "Passing within 345 km of Mercury, the probe executed its final trajectory shaping gravity assist en route to 2026 orbit insertion."
  },
  {
    date: "04 Sep 2024",
    tagUk: "НАУКОВИЙ ПРОРИВ",
    tagEn: "SCIENCE DISPATCH",
    titleUk: "Рекордно низький проліт 165 км над південними кратерами",
    titleEn: "Record 165 km Low Altitude Encounter Above Polar Craters",
    descUk: "Камери MCAM передали знімки високої чіткості кратера Далі та підтвердили випаровування летких мінералів у розломах «hollows».",
    descEn: "MCAM captured ultra-sharp views of crater Dali, verifying active volatile mineral sublimations carpeting rimless hollows."
  },
  {
    date: "19 Jun 2023",
    tagUk: "МАГНІТОСФЕРА",
    tagEn: "MAGNETOSPHERE",
    titleUk: "Mio зафіксував плазмові струми під час перетину лінії дня і ночі",
    titleEn: "Mio Measures Dayside-Nightside Dynamic Plasma Currents",
    descUk: "Детектори іонів та магнітометр MGF виявили потужні плазмові філаменти сонячного вітру, що проникають у слабке поле Меркурія.",
    descEn: "Ion particle spectrometers and MGF captured solar wind plasma filaments penetrating the miniature hermean magnetosphere."
  }
];

export default function BepiColomboNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div className="bepi-wrap">
      <div className="bepi-section-head mission-section-head">
        <div className="bepi-badge bepi-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="bepi-dot pulse gold" />
          <span>{missionText(isUk ? "ОПЕРАТИВНІ ХРОНІКИ // ESA & JAXA" : "OPERATIONAL DISPATCHES // ESA & JAXA", isUk)}</span>
        </div>
        <h2 className="bepi-section-title mission-section-title">
          {missionText(isUk ? "Новини та Вибрані Звіти Місії" : "Mission News & Scientific Dispatches", isUk)}
        </h2>
        <p className="bepi-section-sub mission-section-description">
          {missionText(isUk
            ? "Вибрані події міжпланетного круїзу BepiColombo, звіти центру управління в Дармштадті та перші наукові результати прольотів Меркурія."
            : "Selected milestones from BepiColombo's cruise, telemetry logs from ESOC Darmstadt, and early science findings from Mercury passes.", isUk)}
        </p>
      </div>

      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(3, 1fr)", gap: 16 }}>
        {NEWS.map((item, idx) => (
          <div key={idx} className="bepi-glass-panel mission-panel" style={{ padding: "20px 22px", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--bepi-gold)", fontWeight: 700 }}>
                {missionText(isUk ? item.tagUk : item.tagEn, isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--text-dim)" }}>
                {missionText(item.date, isUk)}
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px", lineHeight: 1.35 }}>
              {missionText(isUk ? item.titleUk : item.titleEn, isUk)}
            </h4>
            <p style={{ fontSize: 12.5, lineHeight: 1.6, color: "var(--text-dim)", margin: 0, flex: 1 }}>
              {missionText(isUk ? item.descUk : item.descEn, isUk)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
