import MissionImage from "../../components/missions/MissionImage";
import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const CYCLONE_SPECS = [
  {
    id: "north",
    titleUk: "Октагональний вінець Північного полюса (8 циклонів)",
    titleEn: "North Polar Octagonal Cyclone Array (8 Vortices)",
    diamUk: "Діаметр кожного циклону: 4 000 – 4 600 км",
    diamEn: "Individual vortex diameter: 4,000 – 4,600 km",
    windUk: "Швидкість вітру: до 360 км/год",
    windEn: "Wind speed: up to 360 km/h",
    descUk:
      "Одне з найбільших відкриттів Juno: вісім гігантських циклонів розташовані у вершинах майже ідеального восьмикутника навколо центрального північного вихору. Вони не зливаються докупи протягом років завдяки антициклонічним буферним зонам.",
    descEn:
      "One of Juno's most startling discoveries: eight monster cyclones form a nearly perfect octagon around a central polar vortex. Rather than merging into one mega-cyclone, anticyclonic buffer rings keep each vortex trapped in stable geometric harmony.",
    img: "/juno/images/clouds.jpg",
  },
  {
    id: "south",
    titleUk: "Пентагональний вінець Південного полюса (5 циклонів)",
    titleEn: "South Polar Pentagonal Cyclone Array (5 Vortices)",
    diamUk: "Діаметр кожного циклону: 5 600 – 7 000 км",
    diamEn: "Individual vortex diameter: 5,600 – 7,000 km",
    windUk: "Швидкість вітру: до 380 км/год",
    windEn: "Wind speed: up to 380 km/h",
    descUk:
      "На Південному полюсі п'ять більших циклонів формують стабільний п'ятикутник навколо центру. У листопаді 2019 року з'явився шостий циклон, що тимчасово перетворив вінець на шестикутник перед тим, як знову стабілізуватися.",
    descEn:
      "At the South Pole, five larger cyclones encircle the central vortex in a robust pentagonal geometry. In late 2019, a sixth cyclone formed from the south, briefly creating a hexagon before settling back into a resilient geometric configuration.",
    img: "/juno/images/red_spot.jpg",
  },
  {
    id: "grs",
    titleUk: "Велика Червона Пляма: Коріння на глибині 500 км",
    titleEn: "Great Red Spot: Roots Penetrating 500 km",
    diamUk: "Ширина шторму: ~16 350 км (1.3 діаметра Землі)",
    diamEn: "Storm width: ~16,350 km (1.3x Earth diameter)",
    windUk: "Швидкість вітру: понад 640 км/год",
    windEn: "Wind speed: exceeds 640 km/h",
    descUk:
      "Гравіметричні дані Juno довели, що маса Великої Червоної Плями створює помітну гравітаційну аномалію. Вихор простягається углиб на 300–500 км, що робить його колосальною тривимірною структурою з тепловим живленням із надр.",
    descEn:
      "Juno's high-precision Doppler tracking detected subtle mass perturbations proving the Great Red Spot extends 300 to 500 km below the upper cloud tops, sustained by intense thermodynamic upwelling from Jupiter's convective interior.",
    img: "/juno/images/red_spot.jpg",
  },
];

export default function JunoAtmosphereVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeTab, setActiveTab] = useState("north");
  const [filterMode, setFilterMode] = useState("optical");

  const activeSpec = CYCLONE_SPECS.find((s) => s.id === activeTab) || CYCLONE_SPECS[0];

  return (
    <div className="juno-wrap">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <div className="juno-badge juno-badge-aurora mission-badge" style={{ marginBottom: 12 }}>
            <span className="juno-dot pulse aurora" />
            <span>{missionText(isUk ? "АТМОСФЕРНЕ СХОВИЩЕ // РОЗДІЛ 05" : "ATMOSPHERIC VAULT & POLAR PHENOMENA // SECTION 05", isUk)}</span>
          </div>
          <h2 className="juno-section-title mission-section-title">
            {missionText(isUk ? "Геометрія Полярних Циклонів та Вихорів Юпітера" : "Polar Cyclone Geometry & Atmospheric Vault", isUk)}
          </h2>
          <p className="juno-section-sub mission-section-description">
            {missionText(isUk
              ? "До місії Juno полярні шапки Юпітера були невідомі через кут зору із Землі. Зонд відкрив дивовижні геометричні багатокутники з циклонів, які не мають аналогів у Сонячній системі."
              : "Before Juno, Jupiter's poles were shrouded in mystery due to Earth's viewing geometry. Juno revealed breathtaking geometric polygons of circumpolar storms unmatched anywhere in the solar system.", isUk)}
          </p>
        </div>

        {/* Cyclone Selector */}
        <div style={{ display: "flex", gap: 6, background: "rgba(10, 8, 18, 0.8)", padding: 4, borderRadius: 12, border: "1px solid var(--border)", flexWrap: "wrap" }}>
          {CYCLONE_SPECS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`juno-preset-btn juno-cyclone-tab ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              {missionText(item.id === "north" ? (isUk ? "Північ (Октагон)" : "North (Octagon)") : item.id === "south" ? (isUk ? "Південь (Пентагон)" : "South (Pentagon)") : (isUk ? "Велика Червона Пляма" : "Great Red Spot"), isUk)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Atmospheric Viewer */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "center" }}>
        {/* Left: Atmospheric Image with Multi-Spectral Modes */}
        <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(168, 85, 247, 0.3)", background: "#000", minHeight: 340 }}>
          <MissionImage
            src={activeSpec.img}
            alt={isUk ? activeSpec.titleUk : activeSpec.titleEn}
            style={{
              width: "100%",
              height: "340px",
              objectFit: "cover",
              display: "block",
              filter:
                filterMode === "ir"
                  ? "hue-rotate(240deg) saturate(1.8) contrast(1.3)"
                  : filterMode === "microwave"
                  ? "invert(0.9) hue-rotate(180deg) saturate(2)"
                  : "none",
              transition: "filter 0.3s ease",
            }}
          />

          {/* Spectral Filter Selector */}
          <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6, zIndex: 10 }}>
            {[
              { id: "optical", labelUk: "Оптичний", labelEn: "Optical" },
              { id: "ir", labelUk: "Тепловий ІЧ", labelEn: "Thermal IR" },
              { id: "microwave", labelUk: "MWR Радіо", labelEn: "Microwave" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id)}
                style={{
                  background: filterMode === f.id ? "rgba(168, 85, 247, 0.4)" : "rgba(10, 8, 18, 0.8)",
                  border: `1px solid ${filterMode === f.id ? "var(--juno-aurora)" : "rgba(255,255,255,0.15)"}`,
                  color: filterMode === f.id ? "#ffffff" : "var(--text-dim)",
                  padding: "4px 8px",
                  borderRadius: 6,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  cursor: "pointer",
                }}
              >
                {missionText(isUk ? f.labelUk : f.labelEn, isUk)}
              </button>
            ))}
          </div>

          {/* Bottom HUD bar */}
          <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", fontSize: 10, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--juno-aurora)", display: "flex", alignItems: "center", gap: 6 }}>
              <span className="juno-dot pulse aurora" />
              <span>JUNOCAM & JIRAM COMPOSITE</span>
            </span>
            <span style={{ color: "var(--juno-cyan)" }}>NASA / JPL-CALTECH / SwRI / ASI / INAF</span>
          </div>
        </div>

        {/* Right: Detailed Dossier */}
        <div style={{ background: "rgba(18, 20, 42, 0.75)", padding: 20, borderRadius: 14, border: "1px solid var(--border)" }}>
          <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700, color: "#ffffff", margin: "0 0 10px" }}>
            {missionText(isUk ? activeSpec.titleUk : activeSpec.titleEn, isUk)}
          </h4>
          <p style={{ fontSize: 12.5, color: "var(--text-dim)", lineHeight: 1.6, margin: "0 0 16px" }}>
            {missionText(isUk ? activeSpec.descUk : activeSpec.descEn, isUk)}
          </p>

          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr", gap: 10, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 10, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9.5 }}>{missionText(isUk ? "ГЕОМЕТРИЧНИЙ РОЗМІР" : "PHYSICAL SCALE", isUk)}</span>
              <span style={{ color: "var(--juno-aurora)", fontWeight: 700 }}>{missionText(isUk ? activeSpec.diamUk : activeSpec.diamEn, isUk)}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 10, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9.5 }}>{missionText(isUk ? "КІНЕТИЧНА ЕНЕРГІЯ ВІТРІВ" : "VORTEX VELOCITY", isUk)}</span>
              <span style={{ color: "var(--juno-cyan)", fontWeight: 700 }}>{missionText(isUk ? activeSpec.windUk : activeSpec.windEn, isUk)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
