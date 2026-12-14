import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const SHELL_DATA = [
  { id: 1, name: "Shell 1 (Зовнішня пара)", nameEn: "Shell 1 (Outer Pair)", diameterM: 1.20, lengthCm: 84, grazingAngleDeg: 0.85, energyBand: "0.1 - 2.5 keV (М'який рентген)", energyBandEn: "0.1 - 2.5 keV (Soft X-ray)" },
  { id: 3, name: "Shell 3 (Середня пара A)", nameEn: "Shell 3 (Mid Pair A)", diameterM: 0.96, lengthCm: 84, grazingAngleDeg: 0.68, energyBand: "1.0 - 5.0 keV (Середній рентген)", energyBandEn: "1.0 - 5.0 keV (Medium X-ray)" },
  { id: 4, name: "Shell 4 (Середня пара B)", nameEn: "Shell 4 (Mid Pair B)", diameterM: 0.85, lengthCm: 84, grazingAngleDeg: 0.58, energyBand: "2.0 - 7.0 keV (Жорсткий рентген)", energyBandEn: "2.0 - 7.0 keV (Hard X-ray)" },
  { id: 6, name: "Shell 6 (Внутрішня пара)", nameEn: "Shell 6 (Inner Pair)", diameterM: 0.65, lengthCm: 84, grazingAngleDeg: 0.45, energyBand: "4.0 - 10.0 keV (Глибокий рентген)", energyBandEn: "4.0 - 10.0 keV (Deep Hard X-ray)" },
];

export default function ChandraWolterOptics() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedShell, setSelectedShell] = useState("all");
  const [grazingAngle, setGrazingAngle] = useState(0.7);

  // Critical angle for Iridium at ~3 keV is around 1.1 degrees
  const isReflected = grazingAngle <= 1.15;
  const reflectivityPct = Math.max(0, Math.min(96, Math.round(96 - Math.pow(Math.max(0, grazingAngle - 0.4), 2.2) * 90)));

  return (
    <div className="chandra-wrap">
      {/* Section Header */}
      <div className="chandra-section-head mission-section-head">
        <div className="chandra-badge chandra-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="chandra-dot pulse gold" />
          <span>{missionText(isUk ? "РЕНТГЕНІВСЬКА ОПТИКА ВОЛЬТЕРА-I // РОЗДІЛ 03" : "WOLTER TYPE-I GRAZING OPTICS // SECTION 03", isUk)}</span>
        </div>
        <h2 className="chandra-section-title mission-section-title">
          {missionText(isUk ? "Дзеркальна Система HRMA: Атомна Гладкість та Ковзне Падіння" : "HRMA Optics: Sub-Nanometer Smoothness & Grazing Reflection", isUk)}
        </h2>
        <p className="chandra-section-sub mission-section-description">
          {missionText(isUk
            ? "Високоенергетичні рентгенівські фотони мають довжину хвилі менше 1 нм і пронизують звичайні дзеркала. Щоб сфокусувати їх на відстані 10.05 метрів із рекордною роздільністю 0.5 кутової секунди, Chandra використовує 4 вкладені циліндричні пари параболоїд-гіперболоїд із чистим іридієвим покриттям під кутом менше 1°."
            : "High-energy X-ray photons possess sub-nanometer wavelengths that penetrate standard normal-incidence mirrors. To focus X-rays across a 10.05-meter focal length to 0.5 arcsecond precision, Chandra employs 4 nested pairs of paraboloid-hyperboloid Zerodur mirrors coated in pure iridium at shallow grazing angles under 1°.", isUk)}
        </p>
      </div>

      {/* Main Interactive Optics Bay */}
      <div
        className="chandra-glass-panel mission-panel"
        style={{
          padding: 24,
          position: "relative",
          marginBottom: 20,
        }}
      >
        {/* Controls Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 20,
            borderBottom: "1px solid var(--border)",
            paddingBottom: 16,
          }}
        >
          {/* Shell Selector Pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className={`chandra-preset-btn ${selectedShell === "all" ? "active" : ""}`}
              onClick={() => setSelectedShell("all")}
            >
              {missionText(isUk ? "Всі 4 пари дзеркал (HRMA)" : "All 4 Shell Pairs (HRMA)", isUk)}
            </button>
            {SHELL_DATA.map((shell) => (
              <button
                key={shell.id}
                type="button"
                className={`chandra-preset-btn ${selectedShell === shell.id.toString() ? "active" : ""}`}
                onClick={() => setSelectedShell(shell.id.toString())}
              >
                {missionText(isUk ? `Оболонка ${shell.id} (Ø ${(shell.diameterM * 100).toFixed(0)} см)` : `Shell ${shell.id} (Ø ${(shell.diameterM * 100).toFixed(0)} cm)`, isUk)}
              </button>
            ))}
          </div>

          {/* Grazing Angle Slider */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-mono)", fontSize: 12 }}>
            <span style={{ color: "var(--text-dim)" }}>
              {missionText(isUk ? "Кут ковзання θ:" : "Grazing Angle θ:", isUk)}
            </span>
            <input aria-label={isUk ? "Кут ковзного падіння" : "Grazing incidence angle"}
              id="grazingAngleSlider"
              type="range"
              min="0.2"
              max="1.6"
              step="0.05"
              value={grazingAngle}
              onChange={(e) => setGrazingAngle(parseFloat(e.target.value))}
              style={{ width: 120, accentColor: "var(--chandra-gold)" }}
            />
            <span style={{ color: isReflected ? "var(--chandra-gold)" : "var(--coral)", fontWeight: 700, minWidth: 42 }}>
              {missionText(grazingAngle.toFixed(2), isUk)}°
            </span>
          </div>
        </div>

        {/* Optical Schematic Vector Diagram */}
        <div
          style={{
            position: "relative",
            width: "100%",
            background: "#080914",
            borderRadius: 10,
            padding: "20px 10px",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            overflow: "hidden",
          }}
        >
          <svg viewBox="0 0 940 320" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <linearGradient id="mirrorIridiumGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e8b94d" />
                <stop offset="50%" stopColor="#ffd700" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
              <linearGradient id="rayGradNominal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="rayGradAbsorbed" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Central Optical Axis */}
            <line x1="20" y1="160" x2="900" y2="160" stroke="rgba(255, 255, 255, 0.15)" strokeDasharray="6 4" strokeWidth="1" />
            <text x="30" y="152" fill="rgba(255, 255, 255, 0.4)" fontSize="10" fontFamily="monospace">
              {missionText(isUk ? "ГОЛОВНА ОПТИЧНА ВІСЬ" : "OPTICAL AXIS", isUk)}
            </text>

            {/* 10.05 m Focal Length Marker */}
            <line x1="200" y1="285" x2="880" y2="285" stroke="var(--chandra-gold)" strokeWidth="1" />
            <polyline points="205,282 200,285 205,288" fill="none" stroke="var(--chandra-gold)" strokeWidth="1.2" />
            <polyline points="875,282 880,285 875,288" fill="none" stroke="var(--chandra-gold)" strokeWidth="1.2" />
            <text x="500" y="280" fill="var(--chandra-gold)" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {missionText(isUk ? "ФОКУСНА ВІДСТАНЬ = 10.05 МЕТРІВ" : "FOCAL LENGTH = 10.05 METERS", isUk)}
            </text>

            {/* Mirror Shell 1: Upper Paraboloid (x: 200 to 290, y: 35 to 45) */}
            <g opacity={selectedShell === "all" || selectedShell === "1" ? 1 : 0.2}>
              <path d="M 180 30 Q 235 38 290 44 L 290 40 Q 235 34 180 26 Z" fill="url(#mirrorIridiumGrad)" />
              {/* Upper Hyperboloid */}
              <path d="M 295 44 Q 350 56 405 66 L 405 62 Q 350 52 295 40 Z" fill="url(#mirrorIridiumGrad)" />
              {/* Lower Mirror Pair */}
              <path d="M 180 290 Q 235 282 290 276 L 290 280 Q 235 286 180 294 Z" fill="url(#mirrorIridiumGrad)" />
              <path d="M 295 276 Q 350 264 405 254 L 405 258 Q 350 268 295 280 Z" fill="url(#mirrorIridiumGrad)" />
            </g>

            {/* Mirror Shell 6 (Inner pair) */}
            <g opacity={selectedShell === "all" || selectedShell === "6" ? 1 : 0.2}>
              <path d="M 180 75 Q 235 80 290 85 L 290 82 Q 235 77 180 72 Z" fill="#e8b94d" />
              <path d="M 295 85 Q 350 94 405 102 L 405 99 Q 350 91 295 82 Z" fill="#e8b94d" />
              <path d="M 180 245 Q 235 240 290 235 L 290 238 Q 235 243 180 248 Z" fill="#e8b94d" />
              <path d="M 295 235 Q 350 226 405 218 L 405 221 Q 350 229 295 238 Z" fill="#e8b94d" />
            </g>

            {/* Labels for Mirror Elements */}
            <text x="235" y="20" fill="var(--chandra-gold)" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
              {missionText(isUk ? "Параболоїд P1" : "Paraboloid P1", isUk)}
            </text>
            <text x="350" y="32" fill="var(--chandra-violet)" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
              {missionText(isUk ? "Гіперболоїд H1" : "Hyperboloid H1", isUk)}
            </text>

            {/* Focal Plane Assembly (SIM at x: 880) */}
            <rect x="880" y="120" width="10" height="80" rx="3" fill="#a855f7" />
            <text x="898" y="164" fill="#a855f7" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              SIM (ACIS / HRC)
            </text>

            {/* Dynamic Ray Tracing */}
            {isReflected ? (
              <g>
                {/* Ray 1: Shell 1 Upper */}
                <path
                  d="M 20 37 L 235 37 L 350 56 L 880 160"
                  fill="none"
                  stroke="url(#rayGradNominal)"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
                {/* Ray 2: Shell 6 Upper */}
                <path
                  d="M 20 78 L 235 78 L 350 94 L 880 160"
                  fill="none"
                  stroke="url(#rayGradNominal)"
                  strokeWidth="1.8"
                  strokeDasharray="6 3"
                />
                {/* Ray 3: Shell 1 Lower */}
                <path
                  d="M 20 283 L 235 283 L 350 264 L 880 160"
                  fill="none"
                  stroke="url(#rayGradNominal)"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
                {/* Focus Hot Spot */}
                <circle cx="880" cy="160" r="5" fill="#00f0ff" />
                <circle cx="880" cy="160" r="10" fill="none" stroke="#00f0ff" strokeWidth="1.5" opacity="0.6" />
                <text x="860" y="110" fill="#00f0ff" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
                  {missionText(isUk ? "Фокальна точка (0.5″)" : "Focal Spot (0.5″)", isUk)}
                </text>
              </g>
            ) : (
              <g>
                {/* Absorbed Rays (penetrate into mirror bulk and scatter) */}
                <line x1="20" y1="37" x2="245" y2="37" stroke="url(#rayGradAbsorbed)" strokeWidth="2.5" />
                <line x1="245" y1="37" x2="280" y2="20" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="245" cy="37" r="4" fill="#ef4444" />
                <text x="260" y="55" fill="#ef4444" fontSize="10" fontFamily="monospace">
                  {missionText(isUk ? "ПОГЛИНАННЯ ФОТОНА (θ > θ_c)" : "PHOTON ABSORBED (θ > θ_c)", isUk)}
                </text>
              </g>
            )}

            {/* Incident Angle Annotation */}
            <text x="120" y="30" fill="var(--text-dim)" fontSize="10" fontFamily="monospace">
              {missionText(isUk ? `Вхідний кут: ${grazingAngle}°` : `Incident: ${grazingAngle}°`, isUk)}
            </text>
          </svg>
        </div>

        {/* Real-time Optics Status Bar */}
        <div className="mission-grid"
          style={{
            display: "grid",
            "--mission-columns": "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
            marginTop: 18,
          }}
        >
          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Статус відбиття" : "Reflection Status", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: isReflected ? "var(--chandra-teal)" : "var(--coral)", marginTop: 4 }}>
              {missionText(isReflected ? (isUk ? "КОЗИРНЕ ВІДБИТТЯ" : "TOTAL GRAZING REFLECTION") : (isUk ? "ПОГЛИНАННЯ РЕНТГЕНУ" : "CRITICAL ATTENUATION"), isUk)}
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? `Ефективне відбиття: ${reflectivityPct}%` : `Net Reflectivity: ${reflectivityPct}%`, isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Шорсткість дзеркал" : "Surface Smoothness", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--chandra-gold)", marginTop: 4 }}>
              &lt; 0.28 nm RMS
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "Менше 3 атомів висоти (Рекорд)" : "<3 atoms high (Smoothness record)", isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Покриття поверхні" : "Optical Coating", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--chandra-violet)", marginTop: 4 }}>{missionText("Iridium + Gold (Іридій)", isUk)}</div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "Густина ρ = 22.56 г/см³" : "Density ρ = 22.56 g/cm³", isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Кутова роздільність" : "Angular Resolution", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--chandra-accent)", marginTop: 4 }}>
              0.492″ FWHM
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "Прочитати літери на монеті за 20 км" : "Resolve coin lettering from 20 km", isUk)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
