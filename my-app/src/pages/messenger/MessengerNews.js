import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";

export default function MessengerNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const DISPATCHES = [
    {
      date: "29.11.2012",
      badgeUk: "ПРОРИВ SCIENCE",
      badgeEn: "SCIENCE BREAKTHROUGH",
      titleUk: "MESSENGER Остаточно Підтвердив Водяний Лід на Полюсах Меркурія",
      titleEn: "MESSENGER Confirms Abundant Water Ice in Mercury's Polar Craters",
      descUk:
        "Три незалежні лінії доказів із лазерного альтиметра MLA, нейтронного спектрометра GRNS та теплових моделей NASA підтвердили, що вічно затінені кратери містять достатньо льоду, аби вкрити Вашингтон шаром завтовшки понад 4 кілометри.",
      descEn:
        "Three independent lines of empirical data from MLA laser altimetry, GRNS neutron spectroscopy, and thermal physics models definitively proved polar craters harbor enough pure water ice to encase Washington D.C. under a 4-kilometer-thick glacier.",
    },
    {
      date: "21.03.2012",
      badgeUk: "ГЕОДИНАМІКА",
      badgeEn: "GEODYNAMICS",
      titleUk: "Ядро Меркурія Становить 85% Радіуса Планети та Залишається Рідким",
      titleEn: "Mercury's Immense Core Spans 85% of Planet Radius and Retains Liquid Shell",
      descUk:
        "Аналіз гравітаційного поля за допомогою радіотрекінгу X-діапазону показав, що залізне ядро Меркурія колосальне і сягає 2 020 км у радіусі. Наявність активного рідкого шару підтримує глобальне магнітне динамо.",
      descEn:
        "Precision X-band radio Doppler gravity science established that Mercury's iron-rich metallic core is astonishingly massive, spanning 2,020 km radius with an outer molten liquid shell driving its active magnetic dynamo.",
    },
    {
      date: "30.04.2015",
      badgeUk: "ФІНАЛ МІСІЇ",
      badgeEn: "MISSION FINALE",
      titleUk: "Історичний Удар об Поверхню: Завершення 4 105 Орбіт",
      titleEn: "Historic Planetary Impact: Final Curtain After 4,105 Orbits",
      descUk:
        "Вичерпавши запаси гелію та гідразину, зонд на швидкості 3.91 км/с створив новий 16-метровий кратер на рівнинах басейну Шекспір, залишивши по собі спадщину з 10 Тб безцінних відкриттів.",
      descEn:
        "Having depleted its hydrazine reserves after a 4-year orbital campaign, MESSENGER impacted Mercury at 3.91 km/s, excavating an estimated 16-meter crater and concluding an unprecedented mission of discovery.",
    },
  ];

  return (
    <div className="msgr-wrap">
      <div className="msgr-section-head mission-section-head">
        <div className="msgr-badge msgr-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="msgr-dot pulse accent" />
          <span>{missionText(isUk ? "ГОЛОВНІ ВІДКРИТТЯ // РОЗДІЛ 09" : "MISSION HIGHLIGHTS // SECTION 09", isUk)}</span>
        </div>
        <h2 className="msgr-section-title mission-section-title">
          {missionText(isUk ? "Історичні Наукові Відкриття MESSENGER" : "Historic Scientific Milestones & Dispatches", isUk)}
        </h2>
        <p className="msgr-section-sub mission-section-description">
          {missionText(isUk
            ? "Ключові переломні моменти місії, що переписали підручники планетології та змінили уявлення людства про еволюцію планет земної групи."
            : "Pivotal watershed discoveries that revolutionized terrestrial planetology and rewrote scientific dogma regarding Solar System genesis.", isUk)}
        </p>
      </div>

      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {DISPATCHES.map((d) => (
          <div key={d.date} className="msgr-glass-panel mission-panel" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-accent)", fontWeight: 700 }}>
                {missionText(isUk ? d.badgeUk : d.badgeEn, isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>{missionText(d.date, isUk)}</span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "#fff", margin: "0 0 10px" }}>
              {missionText(isUk ? d.titleUk : d.titleEn, isUk)}
            </h3>

            <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk ? d.descUk : d.descEn, isUk)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
