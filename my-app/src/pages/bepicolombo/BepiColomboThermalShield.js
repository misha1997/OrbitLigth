import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function BepiColomboThermalShield() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [arrayAngle, setArrayAngle] = useState(65);

  // Solar flux calculation based on tilt angle: cos(theta)
  const solarFluxSun = 14000; // W/m² at 0.31 AU (10x Earth's 1361 W/m²)
  const effectiveFlux = Math.round(solarFluxSun * Math.cos((arrayAngle * Math.PI) / 180));
  const panelTemp = Math.round(180 - (arrayAngle / 75) * 60);

  return (
    <div className="bepi-wrap">
      <div className="bepi-section-head mission-section-head">
        <div className="bepi-badge bepi-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="bepi-dot pulse gold" />
          <span>{missionText(isUk ? "ЕКСТРЕМАЛЬНА ТЕРМОДИНАМІКА // 10× СОНЯЧНИЙ ПОТІК" : "EXTREME THERMODYNAMICS // 10× SOLAR FLUX", isUk)}</span>
        </div>
        <h2 className="bepi-section-title mission-section-title">
          {missionText(isUk ? "Термозахист біля Сонця (+450 °C) та Нахил Крила" : "Heat Shield at +450 °C & Solar Wing Articulation", isUk)}
        </h2>
        <p className="bepi-section-sub mission-section-description">
          {missionText(isUk
            ? "На орбіті Меркурія сонячне випромінювання сягає 14 000 Вт/м² — у 10 разів інтенсивніше, ніж біля Землі. BepiColombo застосовує білу керамічну багатошарову ізоляцію (Nextel), титанові радіаторні жалюзі та керований нахил крила батарей до 75°, щоб уникнути плавлення фотоелементів."
            : "At Mercury perihelion, solar irradiance exceeds 14,000 W/m²—ten times Earth's flux. BepiColombo leverages Nextel white ceramic multi-layer blankets, deep-space cold titanium louvers, and a dynamic 75° solar panel tilt mechanism to regulate internal heat.", isUk)}
        </p>
      </div>

      <div className="bepi-glass-panel mission-panel" style={{ padding: "26px" }}>
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 32, alignItems: "center" }}>
          {/* Interactive Visual Canvas / SVG */}
          <div style={{ background: "rgba(9, 10, 20, 0.7)", borderRadius: 12, padding: 20, border: "1px solid var(--border)" }}>
            <svg viewBox="0 0 320 240" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <linearGradient id="sunBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Sun Light Rays from Left */}
              <line x1="10" y1="50" x2="140" y2="50" stroke="url(#sunBeamGrad)" strokeWidth="3" strokeDasharray="6 3" />
              <line x1="10" y1="100" x2="140" y2="100" stroke="url(#sunBeamGrad)" strokeWidth="3" strokeDasharray="6 3" />
              <line x1="10" y1="150" x2="140" y2="150" stroke="url(#sunBeamGrad)" strokeWidth="3" strokeDasharray="6 3" />
              <line x1="10" y1="190" x2="140" y2="190" stroke="url(#sunBeamGrad)" strokeWidth="3" strokeDasharray="6 3" />

              {/* Spacecraft Body (MPO) */}
              <rect x="180" y="70" width="100" height="110" rx="6" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
              <text x="230" y="125" textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">MPO</text>
              <text x="230" y="142" textAnchor="middle" fill="#0369a1" fontSize="10" fontFamily="var(--font-mono)">+20 °C INSIDE</text>

              {/* Ceramic Shield Outer Layer */}
              <line x1="175" y1="65" x2="175" y2="185" stroke="#fcd34d" strokeWidth="5" />
              <text x="165" y="55" textAnchor="end" fill="#fcd34d" fontSize="9" fontFamily="var(--font-mono)">CERAMIC +450°C</text>

              {/* Rotating Solar Array Panel */}
              <g transform="translate(230, 70)">
                <g transform={`rotate(-${arrayAngle})`}>
                  <line x1="0" y1="0" x2="0" y2="-70" stroke="#60a5fa" strokeWidth="6" />
                  <rect x="-8" y="-70" width="16" height="70" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1" />
                </g>
                <circle cx="0" cy="0" r="5" fill="#fcd34d" />
              </g>

              {/* Angle arc indicator */}
              <text x="270" y="45" fill="#93c5fd" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                θ = {missionText(arrayAngle, isUk)}°
              </text>
            </svg>
          </div>

          {/* Interactive Slider & Metrics */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: "var(--font-mono)", fontSize: 12 }}>
                <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "КУТ НАХИЛУ СОНЯЧНОГО КРИЛА (θ):" : "SOLAR WING TILT ANGLE (θ):", isUk)}</span>
                <strong style={{ color: "var(--bepi-accent)", fontSize: 14 }}>{missionText(arrayAngle, isUk)}°</strong>
              </div>
              <input aria-label={isUk ? "Кут сонячних панелей" : "Solar array angle"}
                type="range"
                min="0"
                max="75"
                value={arrayAngle}
                onChange={(e) => setArrayAngle(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--bepi-accent)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                <span>{missionText("0° (Прямий потік: перегрів)", isUk)}</span>
                <span>{missionText("75° (Максимальний захист)", isUk)}</span>
              </div>
            </div>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 14px", borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ЕФЕКТИВНИЙ ПОТІК" : "EFFECTIVE FLUX", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--bepi-gold)", marginTop: 4 }}>
                  {missionText(effectiveFlux.toLocaleString(), isUk)} <span style={{ fontSize: 11, fontWeight: 400 }}>{missionText("Вт/м²", isUk)}</span>
                </div>
              </div>

              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 14px", borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ТЕМПЕРАТУРА ЕЛЕМЕНТІВ" : "PANEL TEMPERATURE", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: panelTemp > 160 ? "var(--bepi-heat)" : "var(--bepi-accent)", marginTop: 4 }}>
                  +{missionText(panelTemp, isUk)} <span style={{ fontSize: 11, fontWeight: 400 }}>°C</span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk
                ? `При куті нахилу ${arrayAngle}°, сонячні фотоелементи з арсеніду галію (GaAs) поглинають лише ${Math.round(Math.cos((arrayAngle * Math.PI) / 180) * 100)}% максимальної теплоти, забезпечуючи вихідну потужність електроживлення без ризику термічного руйнування контактів.`
                : `At a ${arrayAngle}° tilt angle, GaAs cells receive only ${Math.round(Math.cos((arrayAngle * Math.PI) / 180) * 100)}% incident irradiance, maintaining structural cell integrity and continuous power generation.`, isUk)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
