import MissionImage from "../../components/missions/MissionImage";
import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const RADAR_MODES = {
  clouds: {
    id: "clouds",
    nameUk: "Оптичні Хмари (Непрозорі)",
    nameEn: "Visible Cloud Deck (100% Opaque)",
    badgeUk: "ВИДИМИЙ ОПТИЧНИЙ СПЕКТР",
    badgeEn: "OPTICAL VISIBLE SPECTRUM",
    descUk:
      "У видимому світлі Венера являє собою монотонну жовтувато-білу завісу із суцільних хмар сірчаної кислоти (H₂SO₄). Тиск на поверхні сягає 92 атмосфер, а температура — +465 °C. Жоден оптичний телескоп не здатен побачити крізь цю товщу бодай один камінь.",
    descEn:
      "In human visible light, Venus is blanketed by a seamless, featureless shroud of concentrated sulfuric acid (H₂SO₄) clouds. With surface pressure at 92 bars and temperatures at +465 °C, optical sensors are completely blind to the surface beneath.",
  },
  sar: {
    id: "sar",
    nameUk: "Радарне SAR-Зображення (12.6 см)",
    nameEn: "Synthetic Aperture Radar (12.6 cm)",
    badgeUk: "S-ДІАПАЗОН SAR (2.385 ГГц)",
    badgeEn: "S-BAND SAR (2.385 GHz)",
    descUk:
      "Радіохвилі S-діапазону довжиною 12.6 см безперешкодно пронизують хмари. Яскраві ділянки відповідають шорсткому базальтовому рельєфу (лава аа, скидові розломи тессер), що інтенсивно відбиває радіоімпульси назад до 3.7-метрової антени.",
    descEn:
      "Magellan's 12.6 cm radar waves effortlessly pierced the dense cloud deck. Bright radar returns map high surface roughness (aa lava flows, fault scarps, shattered tesserae), which scatter microwave pulses back into the 3.7-meter dish.",
  },
  altimetry: {
    id: "altimetry",
    nameUk: "Топографічна Альтиметрія",
    nameEn: "Radar Altimetry (Topography)",
    badgeUk: "НАДИРНИЙ АЛЬТИМЕТР",
    badgeEn: "NADIR RADAR ALTIMETER",
    descUk:
      "Окремий рупорний альтиметр вимірював вертикальну висоту з похибкою менше 30 метрів. На карті виділяються велетенські континенти: Земля Іштар із гірським масивом Максвелла заввишки 11 км та екваторіальна Земля Афродіти.",
    descEn:
      "A dedicated nadir horn antenna timed radar pulses to profile vertical heights within 30 meters accuracy. Mapped colossal highlands including Ishtar Terra crowned by 11-km-high Maxwell Montes and the equatorial Aphrodite Terra continent.",
  },
  emissivity: {
    id: "emissivity",
    nameUk: "Радіометрія та Металевий «Сніг»",
    nameEn: "Microwave Emissivity & Metallic Snow",
    badgeUk: "ПАСИВНИЙ РАДІОМЕТР",
    badgeEn: "MICROWAVE RADIOMETER",
    descUk:
      "Пасивний радіометр вимірював теплову випромінювальну здатність ґрунту. На висотах понад 2.5 км (на вершинах вулканів Маат Монс та Озза) випромінювальна здатність падає вдвічі, що свідчить про конденсацію напівпровідникового «металевого снігу» (піриту або телуру).",
    descEn:
      "The passive radiometer sensed intrinsic thermal surface emissivity. Above 2.5 km altitude on peaks like Maat Mons, emissivity drops dramatically, revealing the deposition of heavy-metal conductive 'snow' (pyrite, bismuth, or telluride frosts).",
  },
};

const HOTSPOTS = [
  {
    id: "maat",
    nameUk: "Вулкан Маат Монс (Висота 8.0 км)",
    nameEn: "Maat Mons Volcano (Elevation 8.0 km)",
    tagUk: "НАЙВИЩИЙ ВУЛКАН ВЕНЕРИ",
    tagEn: "HIGHEST VOLCANO ON VENUS",
    detailsUk:
      "Колосальний щитовий вулкан, що підноситься на 8 км над навколишніми рівнинами. На його схилах зафіксовані свіжі, не окислені радаром радіотемні лавові потоки, що свідчить про сучасну вулканічну активність.",
    detailsEn:
      "A colossal shield volcano rising 8 km above surrounding plains. Houses fresh, unweathered radar-dark basalt flows at its summit caldera, providing strong evidence of recent active eruptions.",
    statsUk: "Висота: 8.0 км · Кальдера: 28 × 31 км",
    statsEn: "Height: 8.0 km · Caldera: 28 × 31 km",
  },
  {
    id: "pancake",
    nameUk: "«Млинцеві» куполи (Farra) Альфа Регіо",
    nameEn: "Pancake Domes (Farra) of Alpha Regio",
    tagUk: "В'ЯЗКА КРЕМНІЄВА ЛАВА",
    tagEn: "VISCOUS SILICIC LAVA",
    detailsUk:
      "Унікальні круглі куполи з пласкими вершинами та крутими стінками діаметром до 35 км і висотою до 1 км. Утворилися внаслідок повільного вичавлювання надзвичайно в'язкої магми під високим атмосферним тиском.",
    detailsEn:
      "Remarkable circular flat-topped volcanic domes with steep margins up to 35 km wide and 1 km tall. Formed by single-event effusions of hyper-viscous silicic lava erupting into the crushing 92-bar atmosphere.",
    statsUk: "Діаметр: 25–35 км · Стінки: до 750 м",
    statsEn: "Diameter: 25–35 km · Scarp: up to 750 m",
  },
  {
    id: "baltis",
    nameUk: "Лавове русло Балтіс Валліс (6 800 км)",
    nameEn: "Baltis Vallis Sinuous Lava Channel (6,800 km)",
    tagUk: "НАЙДОВША РІЧКА ЛАВИ",
    tagEn: "LONGEST LAVA RIVER",
    detailsUk:
      "Найдовше вулканічне русло в Сонячній системі (6 800 км), що перевищує довжину річки Ніл на Землі. Канал має сталу ширину ~2 км і прорізаний надплинною карбонатитною або коматіїтовою лавою.",
    detailsEn:
      "The longest continuous sinuous lava channel known in the Solar System, stretching 6,800 km (longer than Earth's Nile River). Maintains a steady 2-km width, carved by super-fluid turbulent carbonatite lava.",
    statsUk: "Довжина: 6 800 км · Ширина каналу: 2 км",
    statsEn: "Length: 6,800 km · Channel Width: 2 km",
  },
];

export default function MagellanRadarVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeMode, setActiveMode] = useState("sar");
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);
  const [zoomLevel, setZoomLevel] = useState(1);

  const mode = RADAR_MODES[activeMode];

  return (
    <div className="mgn-wrap">
      {/* Header */}
      <div className="mgn-section-head mission-section-head">
        <div className="mgn-badge mgn-badge-radar mission-badge" style={{ marginBottom: 12 }}>
          <span className="mgn-dot pulse radar" />
          <span>{missionText(isUk ? "РАДАРНЕ ПРОНИКНЕННЯ КРІЗЬ ХМАРИ // РОЗДІЛ 02" : "RADAR CLOUD PENETRATION // SECTION 02", isUk)}</span>
        </div>
        <h2 className="mgn-section-title mission-section-title">
          {missionText(isUk ? "Прорив Крізь Сірчані Хмари: Радарний Погляд на Венеру" : "Piercing the Acid Shroud: Synthetic Aperture Radar", isUk)}
        </h2>
        <p className="mgn-section-sub mission-section-description">
          {missionText(isUk
            ? "Як 12.6-сантиметровий синтезований радар Magellan вперше в історії пронизав непроникну 92-барну атмосферу Венери і відкрив розпечений геологічний світ вулканів та лавових річок."
            : "How Magellan's 12.6 cm synthetic aperture radar pierced the suffocating 92-bar atmosphere of Venus for the first time, exposing a volcanic netherworld of colossal calderas and ancient lava flows.", isUk)}
        </p>
      </div>

      {/* Mode Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {Object.keys(RADAR_MODES).map((k) => {
          const item = RADAR_MODES[k];
          const active = activeMode === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setActiveMode(k)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: 600,
                padding: "8px 14px",
                borderRadius: 8,
                border: active ? "1px solid var(--mgn-radar)" : "1px solid var(--border)",
                background: active ? "rgba(0, 240, 255, 0.18)" : "rgba(18, 20, 42, 0.6)",
                color: active ? "#fff" : "var(--text-dim)",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {missionText(isUk ? item.nameUk : item.nameEn, isUk)}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Visual Vault + Analytical Side Panel */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "start" }}>
        {/* Left: Interactive Image Viewer */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 16, position: "relative" }}>
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: "1px solid var(--border)",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
            }}
          >
            <span style={{ color: "var(--mgn-radar)", fontWeight: 700 }}>
              {missionText(isUk ? mode.badgeUk : mode.badgeEn, isUk)}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, z - 0.25))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                -
              </button>
              <span style={{ color: "var(--text-dim)" }}>{missionText(zoomLevel.toFixed(2), isUk)}×</span>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2, z + 0.25))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Image Frame */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 8,
              aspectRatio: "16 / 10",
              background: "#030712",
            }}
          >
            <MissionImage
              src="/magellan/images/venus.jpg"
              alt={isUk ? "Сіф Монс · радарна реконструкція" : "Sif Mons · radar reconstruction"}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                transform: `scale(${zoomLevel})`,
                transition: "transform 0.2s ease",
              }}
            />

          </div>
          <p className="mission-reference-note">{isUk ? "Реконструкція з радарних даних і висот. Кнопки нижче відкривають описи інших об’єктів Венери." : "Reconstructed from radar and elevation data. The buttons below open descriptions of other Venusian features."}<br /><a className="section-link" href="https://science.nasa.gov/photojournal/venus-3-d-perspective-view-of-sif-mons/" target="_blank" rel="noopener noreferrer">{isUk ? "Сіф Монс · NASA / JPL" : "Sif Mons · NASA / JPL"} ↗</a></p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            {HOTSPOTS.map(item => <button type="button" key={item.id} className="mission-btn-secondary"
              aria-pressed={activeHotspot.id === item.id} onClick={() => setActiveHotspot(item)}>
              {isUk ? item.nameUk : item.nameEn}
            </button>)}
          </div>
        </div>

        {/* Right: Technical Details Panel */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="mgn-dot pulse radar" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-radar)", fontWeight: 700 }}>
              {missionText(isUk ? activeHotspot.tagUk : activeHotspot.tagEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#fff", margin: "0 0 10px" }}>
            {missionText(isUk ? activeHotspot.nameUk : activeHotspot.nameEn, isUk)}
          </h3>

          <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)", margin: "0 0 16px" }}>
            {missionText(isUk ? activeHotspot.detailsUk : activeHotspot.detailsEn, isUk)}
          </p>

          <div
            style={{
              padding: "10px 14px",
              background: "rgba(0, 240, 255, 0.08)",
              border: "1px solid rgba(0, 240, 255, 0.25)",
              borderRadius: 8,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#fff",
              marginBottom: 16,
            }}
          >
            {missionText(isUk ? activeHotspot.statsUk : activeHotspot.statsEn, isUk)}
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--mgn-accent)", marginBottom: 6, fontWeight: 700 }}>
              {missionText(isUk ? "РАДАРНИЙ МЕХАНІЗМ РЕЖИМУ:" : "RADAR MODALITY INSIGHT:", isUk)}
            </div>
            <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk ? mode.descUk : mode.descEn, isUk)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
