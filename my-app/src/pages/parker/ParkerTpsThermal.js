import { useState } from "react";
import { useTranslation } from "react-i18next";

const MODES_DATA = {
  perihelion: { maxT: 1370, minT: 30, labelUk: "Перигелій 2024 (+1,370 °C)", labelEn: "Perihelion 2024 (+1,370 °C)" },
  cme: { maxT: 1450, minT: 34, labelUk: "Спалах CME (+1,450 °C)", labelEn: "CME Flare Event (+1,450 °C)" },
  aphelion: { maxT: -130, minT: 15, labelUk: "Афелій 1.0 AU (-130 °C)", labelEn: "Aphelion 1.0 AU (-130 °C)" },
};

const LAYERS = [
  {
    depth: 0.0,
    nameUk: "Шар 1: Біле керамічне відбивне напилення Al₂O₃",
    nameEn: "Layer 1: White Al₂O₃ Ceramic Facecoat",
    thicknessUk: "0.3 мм • Відбиття 99% UV/VIS",
    thicknessEn: "0.3 mm • 99% UV/VIS Reflection",
    roleUk: "Фронтальний бар'єр",
    roleEn: "Frontal Barrier",
    dotColor: "var(--coral)",
  },
  {
    depth: 0.2,
    nameUk: "Шар 2: Передня опорна пластина C-C (Carbon-Carbon)",
    nameEn: "Layer 2: Front Carbon-Carbon Face Sheet",
    thicknessUk: "3.2 мм • Структурний каркас",
    thicknessEn: "3.2 mm • Structural Face Sheet",
    roleUk: "Первинна дисипація",
    roleEn: "Primary Dissipation",
    dotColor: "var(--psp-accent)",
  },
  {
    depth: 5.7,
    nameUk: "Шар 3: Вуглецева піна низької густини (97% порожнеч)",
    nameEn: "Layer 3: Ultra-Lightweight Carbon Foam Core (97% Void)",
    thicknessUk: "105.0 мм • Вакуумна ізоляція",
    thicknessEn: "105.0 mm • Vacuum Insulation",
    roleUk: "Головний термобар'єр",
    roleEn: "Core Thermal Barrier",
    dotColor: "var(--gold)",
  },
  {
    depth: 11.2,
    nameUk: "Шар 4: Задня композитна панель C-C (Carbon-Carbon)",
    nameEn: "Layer 4: Aft Carbon-Carbon Face Sheet",
    thicknessUk: "3.2 мм • Тильна пластина",
    thicknessEn: "3.2 mm • Aft Face Sheet",
    roleUk: "Тіньова оболонка",
    roleEn: "Shadow Enclosure",
    dotColor: "var(--nh-accent)",
  },
  {
    depth: 11.4,
    nameUk: "Шар 5: Титанові кріплення та холодний відсік апарата",
    nameEn: "Layer 5: Titanium Truss Mounts & Payload Bus",
    thicknessUk: "Трубчасті стійки • Тіньовий борт",
    thicknessEn: "Titanium Truss • Shaded Spacecraft",
    roleUk: "Борт авіоніки (+30 °C)",
    roleEn: "Avionics Bus (+30 °C)",
    dotColor: "var(--teal)",
  },
];

export default function ParkerTpsThermal() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [mode, setMode] = useState("perihelion");
  const [depth, setDepth] = useState(0.0);

  const modeData = MODES_DATA[mode];
  const maxT = modeData.maxT;
  const minT = modeData.minT;
  const pct = Math.min(1, Math.max(0, depth / 11.4));

  // Non-linear exponential temperature decay through the vacuum-insulated foam
  let currentTempC;
  if (mode === "aphelion") {
    currentTempC = Math.round(maxT + pct * (minT - maxT));
  } else {
    currentTempC = Math.round(minT + (maxT - minT) * Math.pow(1 - pct, 2.3));
  }
  const currentTempF = Math.round((currentTempC * 9) / 5 + 32);

  // Material physics based on current depth
  let matName, matRole, matDensity, matPorosity, matConductivity;
  if (depth <= 0.05) {
    matName = isUk ? "Кераміка Al₂O₃" : "Al₂O₃ Ceramic";
    matRole = isUk ? "Відбивний екран (99%)" : "Reflective Facecoat (99%)";
    matDensity = isUk ? "3,95 г/см³" : "3.95 g/cm³";
    matPorosity = isUk ? "Порожнечі: 0%" : "Void: 0%";
    matConductivity = isUk ? "25,0 Вт/(м·К)" : "25.0 W/(m·K)";
  } else if (depth <= 0.2) {
    matName = isUk ? "Пластина C-C" : "C-C Face Sheet";
    matRole = isUk ? "Фронтальна матриця" : "Frontal Substrate";
    matDensity = "1.75 г/см³";
    matPorosity = isUk ? "Порожнечі: 5%" : "Void: 5%";
    matConductivity = "4.2 Вт/(м·К)";
  } else if (depth < 11.2) {
    matName = isUk ? "Вуглецева піна C-Foam" : "C-Foam Core";
    matRole = isUk ? "Термобар'єр вакууму" : "Vacuum Thermal Core";
    matDensity = "0.09 г/см³";
    matPorosity = isUk ? "Порожнечі: 97%" : "Void: 97%";
    matConductivity = "0.06 Вт/(м·К)";
  } else {
    matName = isUk ? "Тильна C-C + H₂O" : "Aft C-C & Cooling";
    matRole = isUk ? "Тіньовий борт авіоніки" : "Shaded Avionics Bus";
    matDensity = "1.75 г/см³";
    matPorosity = isUk ? "Порожнечі: 0%" : "Void: 0%";
    matConductivity = "2.1 Вт/(м·К)";
  }

  // Probe marker coordinates along curve
  const markerX = 10 + (depth / 11.4) * 580;
  const markerY = 15 + Math.pow(depth / 11.4, 0.6) * 95;

  return (
    <div className="psp-wrap">
      {/* Header Block */}
      <div className="psp-section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div className="psp-badge psp-badge-accent" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse accent" />
            <span>{isUk ? "ТЕРМОФІЗИКА ТА МАТЕРІАЛОЗНАВСТВО // РОЗДІЛ 04" : "THERMAL ENGINEERING // SECTION 04"}</span>
          </div>
          <h2 className="psp-section-title">
            {isUk
              ? "Інтерактивна Карта Температурного Градієнта Щита TPS (11.4 см)"
              : "Interactive Thermal Gradient Map: TPS Heat Shield (11.4 cm)"}
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Теплозахисний екран (Thermal Protection System) діаметром 2.4 м розсіює колосальне випромінювання сонячної корони. Завдяки вакуумованій структурі вуглецевої піни (97% порожнеч) та білому керамічному напиленню Al₂O₃, температура падає від пекельних +1,370 °C на сонці до комфортних +30 °C у затінку для електроніки зонда."
              : "The 2.4-meter Thermal Protection System dissipates intense coronal solar flux. Thanks to 97% porous carbon foam vacuum insulation and white alumina ceramic facecoat, temperatures plunge from 1,370 °C on the sunward face to a mild +30 °C in shade for payload electronics."}
          </p>
        </div>

        {/* Solar State Mode Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "Сонячний Режим:" : "Solar Mode:"}
          </span>
          <div style={{ display: "flex", gap: 6, background: "rgba(10, 8, 18, 0.8)", padding: 4, borderRadius: 12, border: "1px solid var(--border)" }}>
            {Object.entries(MODES_DATA).map(([key, val]) => (
              <button
                key={key}
                type="button"
                className={`psp-preset-btn ${mode === key ? "active" : ""}`}
                style={{ fontSize: 11 }}
                onClick={() => setMode(key)}
              >
                {isUk ? val.labelUk : val.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.1fr 0.9fr", gap: 32, alignItems: "start", marginBottom: 32 }}>
        {/* Left Side: Layer Stack */}
        <div className="psp-glass-panel" style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid var(--border)", marginBottom: 20 }}>
            <div>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
                {isUk ? "Пошаровий розріз щита (Товщина: 114 мм)" : "Shield Cross-Section (Thickness: 114 mm)"}
              </span>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text)", margin: "4px 0 0" }}>
                {isUk ? "Структурна анатомія сендвіча TPS" : "Structural Anatomy of TPS Sandwich"}
              </h3>
            </div>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", padding: "4px 10px", borderRadius: 6, background: "rgba(255,119,0,0.15)", color: "var(--psp-accent)", border: "1px solid rgba(255,119,0,0.3)" }}>
              {isUk ? "Потік: 475× S₀" : "Solar Flux: 475× S₀"}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
            {LAYERS.map((layer, idx) => {
              const isSelected = Math.abs(depth - layer.depth) < 1.0;
              return (
                <div
                  key={idx}
                  onClick={() => setDepth(layer.depth)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    border: isSelected ? "1px solid var(--psp-accent)" : "1px solid var(--border)",
                    background: isSelected ? "rgba(255, 119, 0, 0.12)" : "rgba(10, 8, 18, 0.5)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: layer.dotColor }} />
                      {isUk ? layer.nameUk : layer.nameEn}
                    </span>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-accent)" }}>
                      {layer.depth === 0.0
                        ? `+${maxT} °C`
                        : layer.depth === 11.4
                        ? `+${minT} °C`
                        : idx === 1
                        ? "+1,120 °C"
                        : idx === 2
                        ? "+620 °C"
                        : "+140 °C"}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    <span>{isUk ? layer.thicknessUk : layer.thicknessEn}</span>
                    <span>{isUk ? layer.roleUk : layer.roleEn}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Depth Slider */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text)" }}>
                {isUk ? `Глибина зонда: ${depth.toFixed(2)} см` : `Probe Depth: ${depth.toFixed(2)} cm`}
              </span>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
                {`${Math.round((depth / 11.4) * 100)}% ${isUk ? "товщини" : "thickness"}`}
              </span>
            </div>
            <input
              id="tpsDepthSlider"
              className="tps-slider"
              type="range"
              min="0"
              max="11.4"
              step="0.05"
              value={depth}
              onChange={(e) => setDepth(parseFloat(e.target.value))}
              style={{ width: "100%", accentColor: "var(--psp-accent)", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 6 }}>
              <span>{isUk ? "0,0 см (лицьовий бік)" : "0.0 cm (sunward side)"}</span>
              <span>{isUk ? "5,7 см (серцевина піни)" : "5.7 cm (foam core)"}</span>
              <span>{isUk ? "11,4 см (тіньовий бік)" : "11.4 cm (shaded side)"}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Live Material Specs & Temperature Decay Curve */}
        <div className="psp-glass-panel" style={{ padding: 28 }}>
          <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 20 }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-accent)", textTransform: "uppercase" }}>
              {isUk ? "РОЗРАХУНКОВА ТЕМПЕРАТУРА" : "MODELLED TEMPERATURE"}
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 6 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "2.6rem", fontWeight: 800, color: currentTempC > 800 ? "var(--psp-flare)" : currentTempC > 200 ? "var(--gold)" : "var(--psp-cyan)" }}>
                {`${currentTempC > 0 ? "+" : ""}${currentTempC.toLocaleString("uk-UA")} °C`}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", color: "var(--text-dim)" }}>
                {`(${currentTempF > 0 ? "+" : ""}${currentTempF.toLocaleString("uk-UA")} °F)`}
              </span>
            </div>
          </div>

          {/* SVG Thermal Decay Curve */}
          <div style={{ background: "#030206", borderRadius: 14, padding: 14, border: "1px solid var(--border)", marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
              <span>{isUk ? "ЕКСПОНЕНЦІЙНЕ ЗГАСАННЯ ТЕМПЕРАТУРИ (11.4 СМ)" : "EXPONENTIAL TEMPERATURE DECAY"}</span>
              <span style={{ color: "var(--psp-accent)" }}>ΔT = {maxT - minT} °C</span>
            </div>
            <svg viewBox="0 0 600 130" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff385c" />
                  <stop offset="35%" stopColor="#ff7700" />
                  <stop offset="70%" stopColor="#ffb703" />
                  <stop offset="100%" stopColor="#00f0ff" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="10" y1="20" x2="590" y2="20" stroke="rgba(255,255,255,0.06)" />
              <line x1="10" y1="65" x2="590" y2="65" stroke="rgba(255,255,255,0.06)" />
              <line x1="10" y1="110" x2="590" y2="110" stroke="rgba(255,255,255,0.06)" />
              {/* Exponential Decay Curve Path */}
              <path
                d="M 10 20 Q 90 70 200 95 T 590 110"
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="3.5"
              />
              {/* Interactive Probe Marker */}
              <g transform={`translate(${markerX}, ${markerY})`}>
                <circle r="7" fill="var(--psp-accent)" stroke="#fff" strokeWidth="2" />
                <circle r="14" fill="none" stroke="var(--psp-accent)" strokeWidth="1.5" opacity="0.6" />
              </g>
            </svg>
          </div>

          {/* Material Physical Specs */}
          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(2, 1fr)", gap: 12 }}>
            <div style={{ background: "rgba(10, 8, 18, 0.6)", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "МАТЕРІАЛ ШАРУ" : "LAYER MATERIAL"}
              </div>
              <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)", marginTop: 2 }}>
                {matName}
              </div>
              <div style={{ fontSize: 10, color: "var(--psp-accent)", marginTop: 2 }}>
                {matRole}
              </div>
            </div>

            <div style={{ background: "rgba(10, 8, 18, 0.6)", padding: 12, borderRadius: 10, border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "ГУСТИНА ТА ПОРОЖНЕЧІ" : "DENSITY & VOID"}
              </div>
              <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--gold)", marginTop: 2 }}>
                {matDensity}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>
                {matPorosity}
              </div>
            </div>

            <div style={{ background: "rgba(10, 8, 18, 0.6)", padding: 12, borderRadius: 10, border: "1px solid var(--border)", gridColumn: "span 2" }}>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "ТЕПЛОПРОВІДНІСТЬ У ВАКУУМІ (k)" : "VACUUM THERMAL CONDUCTIVITY"}
              </div>
              <div style={{ fontSize: 14, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-cyan)", marginTop: 2 }}>
                {matConductivity}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>
                {isUk
                  ? "У 400 разів нижча за графіт — забезпечує нульову тепловіддачу до шини зонда"
                  : "400× lower than pure graphite — blocks conductive thermal leak to avionics"}
              </div>
            </div>
          </div>

          {/* Quick Summary Mini-card: Why does the foam not burn? */}
          <div
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 14,
              background: "rgba(255, 183, 3, 0.05)",
              border: "1px solid rgba(255, 183, 3, 0.25)",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "rgba(255, 183, 3, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                color: "var(--gold)",
                flexShrink: 0,
              }}
            >
              ★
            </div>
            <div style={{ fontSize: 11 }}>
              <strong style={{ color: "var(--text)", display: "block", marginBottom: 2 }}>
                {isUk ? "Чому піна не згорає у вакуумі?" : "Why does the foam not burn in vacuum?"}
              </strong>
              <span style={{ color: "var(--text-dim)", lineHeight: 1.4 }}>
                {isUk
                  ? "У космічному вакуумі відсутній кисень, тож горіння неможливе. Тепло передається лише прямим випромінюванням, а 97% порожнечі блокують кондуктивний перенос між графітовими волокнами."
                  : "In hard space vacuum, there is no oxygen for combustion. Heat can only transfer via radiation, while 97% void ratio blocks conduction between carbon fibers."}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Thermal Sensors Map (Grid of 6 Thermocouples TC-01 to TC-06) */}
      <div className="psp-glass-panel" style={{ padding: 24, marginTop: 24 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 16,
            borderBottom: "1px solid var(--border)",
            marginBottom: 20,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", marginBottom: 4 }}>
              <span className="psp-dot pulse cyan" />
              <span style={{ fontWeight: 700, letterSpacing: "0.08em" }}>
                {isUk ? "МОДЕЛЬ ТЕПЛОВОГО ЩИТА TPS" : "TPS HEAT SHIELD MODEL"}
              </span>
            </div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {isUk
                ? "Телеметрія Термопарного Масиву Щита (TC-01 — TC-06)"
                : "Shield Thermocouple Sensor Telemetry (TC-01 — TC-06)"}
            </h3>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "flex", gap: 12 }}>
            <span>{isUk ? "Семплування: 10 Hz" : "Sampling: 10 Hz"}</span>
            <span>•</span>
            <span style={{ color: "var(--psp-cyan)" }}>{isUk ? "НАВЧАЛЬНА МОДЕЛЬ" : "EDUCATIONAL MODEL"}</span>
          </div>
        </div>

        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
          {[
            {
              id: "TC-01",
              nameUk: "Центр фронту Al₂O₃",
              nameEn: "Al₂O₃ Front Center",
              tPeri: 1370,
              tCme: 1450,
              tAph: -130,
              subUk: "Пікове випромінювання",
              subEn: "Peak irradiance",
              color: "var(--psp-flare)",
            },
            {
              id: "TC-02",
              nameUk: "Периферія щита (Край)",
              nameEn: "Shield Perimeter Edge",
              tPeri: 1180,
              tCme: 1240,
              tAph: -140,
              subUk: "Крайовий градієнт",
              subEn: "Edge gradient",
              color: "var(--psp-accent)",
            },
            {
              id: "TC-03",
              nameUk: "Середина C-Foam",
              nameEn: "Mid C-Foam Core",
              tPeri: 640,
              tCme: 710,
              tAph: -60,
              subUk: "Глибина 5.7 см",
              subEn: "5.7 cm depth",
              color: "var(--gold)",
            },
            {
              id: "TC-04",
              nameUk: "Тильна C-C пластина",
              nameEn: "Aft C-C Face Sheet",
              tPeri: 82,
              tCme: 94,
              tAph: 5,
              subUk: "Глибина 11.2 см",
              subEn: "11.2 cm depth",
              color: "var(--psp-cyan)",
            },
            {
              id: "TC-05",
              nameUk: "Титанові пілони",
              nameEn: "Titanium Truss Pylons",
              tPeri: 44,
              tCme: 52,
              tAph: 12,
              subUk: "Терморозрив Truss",
              subEn: "Truss thermal break",
              color: "var(--psp-cyan)",
            },
            {
              id: "TC-06",
              nameUk: "Відсік авіоніки FIELDS",
              nameEn: "FIELDS Avionics Bay",
              tPeri: 28.4,
              tCme: 32.0,
              tAph: 18.0,
              subUk: "Охолодження H₂O",
              subEn: "H₂O Liquid Cooling",
              color: "var(--teal)",
            },
          ].map((tc) => {
            const val = mode === "cme" ? tc.tCme : mode === "aphelion" ? tc.tAph : tc.tPeri;
            return (
              <div
                key={tc.id}
                style={{
                  background: "rgba(10, 8, 18, 0.6)",
                  padding: 14,
                  borderRadius: 14,
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: tc.color }}>
                      {tc.id}
                    </span>
                    <span className="psp-dot pulse" style={{ background: tc.color }} />
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text)", fontWeight: 600 }}>
                    {isUk ? tc.nameUk : tc.nameEn}
                  </div>
                </div>

                <div style={{ marginTop: 14, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontSize: "1.25rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: tc.color }}>
                    {`${val > 0 ? "+" : ""}${val.toLocaleString("uk-UA")} °C`}
                  </div>
                  <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
                    {isUk ? tc.subUk : tc.subEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
