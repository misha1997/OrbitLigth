import { missionText } from "../../lib/missionText";
import { useTranslation } from "react-i18next";

export default function MagellanNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const DISPATCHES = [
    {
      date: "15.05.1991",
      badgeUk: "КАРТОГРАФІЧНИЙ ТРІУМФ",
      badgeEn: "MAPPING TRIUMPH",
      titleUk: "Magellan Завершив Цикл 1: Картографовано 84% Венери",
      titleEn: "Magellan Concludes Cycle 1: 84% of Venus Charted via SAR",
      descUk:
        "За один повний оберт планети навколо своєї осі зонд повернув тисячі радіолокаційних смуг, довівши, що Венера всіяна тисячами вулканічних центрів, млинцевими куполами та колосальними лавовими каньйонами.",
      descEn:
        "Over one full 243-day Venusian sidereal rotation, Magellan stitched thousands of radar strips, proving the planet is covered in thousands of active volcanic centers, viscous pancake domes, and colossal lava canyons.",
    },
    {
      date: "03.08.1993",
      badgeUk: "ІНЖЕНЕРНИЙ ПРОРИВ",
      badgeEn: "AEROSPACE FIRST",
      titleUk: "Перше у Світі Міжпланетне Аерогальмування Завершено Успішно",
      titleEn: "World's First Planetary Aerobraking Experiment Completed",
      descUk:
        "730 занурень у верхні шари мезосфери Венери дозволили перевести Magellan на кругову 94-хвилинну орбіту без жодного грама ракетного палива, заклавши основу для майбутніх марсіанських місій NASA.",
      descEn:
        "730 successive dips into the upper mesosphere successfully circularized Magellan's orbit to 94 minutes using pure atmospheric friction, creating a flight-tested engineering blueprint for all future Mars orbiters.",
    },
    {
      date: "12.10.1994",
      badgeUk: "ФІНАЛЬНИЙ ВІТРЯК",
      badgeEn: "WINDMILL FINALE",
      titleUk: "Експеримент «Windmill» та Завершення Легендарної Місії",
      titleEn: "'Windmill' Dynamic Torque Experiment & Controlled Atmospheric Demise",
      descUk:
        "Після вимірювання глобального гравітаційного поля сонячні батареї зонда повернули під кутом для вимірювання атмосферного крутного моменту. Апарат увійшов в атмосферу у щільних шарах хмар Венери.",
      descEn:
        "Following global high-resolution gravity mapping, solar arrays were canted into a windmill to measure hypersonic molecular torque before the spacecraft disintegrated into incandescent plasma in the dense lower atmosphere.",
    },
  ];

  return (
    <div className="mgn-wrap">
      <div className="mgn-section-head mission-section-head">
        <div className="mgn-badge mgn-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="mgn-dot pulse accent" />
          <span>{missionText(isUk ? "ГОЛОВНІ ВІХИ МІСІЇ // РОЗДІЛ 09" : "MISSION HIGHLIGHTS // SECTION 09", isUk)}</span>
        </div>
        <h2 className="mgn-section-title mission-section-title">
          {missionText(isUk ? "Історичні Відкриття та Хронологія Magellan" : "Historic Discoveries & Magellan Milestones", isUk)}
        </h2>
        <p className="mgn-section-sub mission-section-description">
          {missionText(isUk
            ? "Провідні наукові досягнення, що назавжди розсіяли загадку непроглядних хмар Венери та встановили світовий рекорд обсягу космічних даних XX століття."
            : "Groundbreaking achievements that forever dispelled the enigmatic veil of Venus and established the 20th century's crowning planetary data record.", isUk)}
        </p>
      </div>

      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {DISPATCHES.map((d) => (
          <div key={d.date} className="mgn-glass-panel mission-panel" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-accent)", fontWeight: 700 }}>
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
