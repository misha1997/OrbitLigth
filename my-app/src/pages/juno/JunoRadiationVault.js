import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const ATMOSPHERE_LAYERS = [
  {
    depth: "0 – 1 bar",
    alt: "0 – 50 км",
    temp: "-110°C ... -10°C",
    descUk: "Верхній хмарний шар білого аміачного льоду (NH₃) та гідросульфіду амонію (NH₄SH). Видимий для JunoCam.",
    descEn: "Upper troposphere clouds of ammonia ice (NH₃) and ammonium hydrosulfide (NH₄SH). Imaged by JunoCam.",
    color: "var(--juno-cyan)",
  },
  {
    depth: "1 – 10 bar",
    alt: "50 – 120 км",
    temp: "-10°C ... +60°C",
    descUk: "Шар водяних хмар (H₂O). Джерело надпотужних грозових розрядів та спалахів блискавок, які фіксує датчик Waves.",
    descEn: "Dense water-ice and liquid droplet clouds. Epicenter of super-bolt lightning discharges mapped by Waves.",
    color: "var(--juno-teal)",
  },
  {
    depth: "10 – 100 bar",
    alt: "120 – 300 км",
    temp: "+60°C ... +300°C",
    descUk: "Глибинне коріння Великої Червоної Плями (GRS). MWR виявив, що вихори сягають значно глибше сонячного нагріву.",
    descEn: "Roots of the Great Red Spot. MWR proved that storm vortices penetrate far deeper than solar illumination.",
    color: "var(--juno-gold)",
  },
  {
    depth: "100 – 1000 bar",
    alt: "300 – 550 км",
    temp: "+300°C ... +1200°C",
    descUk: "Зона надкритичного молекулярного водню. Тиск у 1000 разів перевищує земний; аміак починає рівномірно змішуватися.",
    descEn: "Supercritical fluid molecular hydrogen zone. 1000x Earth sea-level pressure; ammonia mixes homogeneously.",
    color: "var(--juno-accent)",
  },
  {
    depth: "> 2 000 000 bar",
    alt: "> 20 000 км",
    temp: "+10 000°C",
    descUk: "Фазовий перехід у рідкий металічний водень. Електрони стають вільними, генеруючи гігантське магнітне поле (MAG).",
    descEn: "Phase transition to liquid metallic hydrogen. Free electrons form a conducting ocean powering the global dynamo.",
    color: "var(--juno-coral)",
  },
];

export default function JunoRadiationVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [shieldDepth, setShieldDepth] = useState(10); // mm of titanium
  const [activeLayer, setActiveLayer] = useState(2);

  // Attenuation calculation: 10mm Ti provides ~800x reduction
  const unshieldedRad = 20000000; // 20 Mrad
  const attenuationFactor = Math.pow(2, shieldDepth / 1.05);
  const internalRad = Math.round(unshieldedRad / attenuationFactor);

  return (
    <div className="juno-wrap">
      {/* Header */}
      <div className="juno-section-head mission-section-head">
        <div className="juno-badge juno-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="juno-dot pulse gold" />
          <span>{missionText(isUk ? "РАДІАЦІЙНИЙ САХАРА // РОЗДІЛ 04" : "RADIATION VAULT & DEEP SOUNDING // SECTION 04", isUk)}</span>
        </div>
        <h2 className="juno-section-title mission-section-title">
          {missionText(isUk ? "Титановий Саркофаг та Глибинне Зондування Надр" : "Titanium Radiation Vault & Deep Sounding", isUk)}
        </h2>
        <p className="juno-section-sub mission-section-description">
          {missionText(isUk
            ? "Магнітне поле Юпітера утримує найлютіші радіаційні пояси Сонячної системи. Щоб захистити бортову електроніку від дози у 20 000 000 рад, інженери створили перший у космонавтиці цілісний титановий бункер масою 180 кг."
            : "Jupiter's magnetic trap harbors the most intense radiation belts in the solar system. To shield flight computers from a 20,000,000 rad onslaught, NASA engineered spaceflight's first 180 kg solid titanium radiation vault.", isUk)}
        </p>
      </div>

      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 24, alignItems: "start" }}>
        {/* Left: Titanium Radiation Vault Simulator */}
        <div style={{ background: "rgba(18, 20, 42, 0.75)", padding: 20, borderRadius: 14, border: "1px solid rgba(245, 158, 11, 0.3)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--juno-gold)", fontWeight: 700 }}>
              {missionText(isUk ? "СИМУЛЯТОР ТИТАНОВОГО ЗАХИСТУ (180 КГ Ti)" : "TITANIUM VAULT ATTENUATION (180 KG Ti)", isUk)}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(255,255,255,0.06)", padding: "2px 8px", borderRadius: 4 }}>
              BAE RAD750 AVIONICS
            </span>
          </div>

          <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 16px" }}>
            {missionText(isUk
              ? "Стінки бункера товщиною 10 мм із титану Grade-5 гасять енергійні електрони та протони, зменшуючи радіаційний потік у 800 разів до безпечного рівня <25 крад."
              : "The 10 mm thick Grade-5 titanium walls absorb mega-electron-volt electrons and protons, slashing radiation doses by 800x down to a safe <25 krad threshold.", isUk)}
          </p>

          {/* Radiation Comparison Cards */}
          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "rgba(255, 107, 74, 0.1)", padding: 12, borderRadius: 10, border: "1px solid rgba(255, 107, 74, 0.3)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--juno-coral)", display: "block", marginBottom: 4 }}>
                {missionText(isUk ? "ЗОВНІ (ВІДКРИТИЙ КОСМОС)" : "EXTERNAL (SPACE)", isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--juno-coral)" }}>
                20.0M <span style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}>rad</span>
              </span>
              <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", marginTop: 2 }}>
                {missionText(isUk ? "Смертельно за 1 оберт" : "Fatal within 1 orbit", isUk)}
              </span>
            </div>

            <div style={{ background: "rgba(0, 240, 255, 0.1)", padding: 12, borderRadius: 10, border: "1px solid rgba(0, 240, 255, 0.3)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--juno-cyan)", display: "block", marginBottom: 4 }}>
                {missionText(isUk ? "ВСЕРЕДИНІ БУНКЕРА (Ti)" : "INSIDE VAULT (Ti)", isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--juno-cyan)" }}>
                {missionText((internalRad / 1000).toFixed(1), isUk)}k <span style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}>rad</span>
              </span>
              <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--juno-teal)", display: "block", marginTop: 2 }}>
                {missionText(isUk ? `Захист: ${(unshieldedRad / internalRad).toFixed(0)}× кращий` : `Shield factor: ${(unshieldedRad / internalRad).toFixed(0)}×`, isUk)}
              </span>
            </div>
          </div>

          {/* Interactive Slider */}
          <div style={{ background: "rgba(0,0,0,0.4)", padding: 14, borderRadius: 10, border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "var(--font-mono)", marginBottom: 8 }}>
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Товщина титанової броні:" : "Titanium wall thickness:", isUk)}</span>
              <span style={{ color: "var(--juno-gold)", fontWeight: 700 }}>{missionText(shieldDepth, isUk)}{missionText("мм Ti", isUk)}</span>
            </div>
            <input aria-label={isUk ? "Товщина радіаційного захисту" : "Radiation shield thickness"}
              id="vaultThicknessSlider"
              type="range"
              min="1"
              max="20"
              value={shieldDepth}
              onChange={(e) => setShieldDepth(Number(e.target.value))}
              style={{ width: "100%", accentColor: "var(--juno-gold)", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
              <span>{missionText("1 мм (вразливо)", isUk)}</span>
              <span>{missionText("10 мм (Juno Vault)", isUk)}</span>
              <span>{missionText("20 мм (макс. броня)", isUk)}</span>
            </div>
          </div>
        </div>

        {/* Right: MWR Atmospheric Sounding (Down to 1000 bar) */}
        <div style={{ background: "rgba(18, 20, 42, 0.75)", padding: 20, borderRadius: 14, border: "1px solid rgba(0, 240, 255, 0.3)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--juno-cyan)", fontWeight: 700 }}>
              {missionText(isUk ? "ГЛИБИННЕ ЗОНДУВАННЯ MWR (ДО 1000 BAR)" : "MWR DEEP SOUNDING (DOWN TO 1000 BAR)", isUk)}
            </span>
            <span className="juno-badge juno-badge-cyan mission-badge" style={{ fontSize: 9, padding: "2px 8px" }}>
              MICROWAVE 0.6–22 GHz
            </span>
          </div>

          <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 14px" }}>
            {missionText(isUk
              ? "Оптичні камери бачать лише хмари на рівні 1 bar. Радіометр MWR проникає крізь непрозорий серпанок на сотні кілометрів углиб."
              : "Visible light only penetrates down to the 1 bar cloud deck. MWR sounds hundreds of kilometers into pitch-black supercritical depths.", isUk)}
          </p>

          {/* Interactive Atmosphere Layers */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ATMOSPHERE_LAYERS.map((layer, index) => {
              const isSelected = index === activeLayer;
              return (
                <div
                  key={layer.depth}
                  onClick={() => setActiveLayer(index)}
                  style={{
                    background: isSelected ? "rgba(0, 240, 255, 0.12)" : "rgba(255, 255, 255, 0.02)",
                    padding: 10,
                    borderRadius: 10,
                    border: `1px solid ${isSelected ? layer.color : "rgba(255,255,255,0.06)"}`,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                    <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: layer.color }}>
                      {missionText(layer.depth, isUk)} · {missionText(layer.alt, isUk)}
                    </span>
                    <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                      {missionText(layer.temp, isUk)}
                    </span>
                  </div>
                  <p style={{ fontSize: 11, color: "var(--text)", margin: 0, lineHeight: 1.4 }}>
                    {missionText(isUk ? layer.descUk : layer.descEn, isUk)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
