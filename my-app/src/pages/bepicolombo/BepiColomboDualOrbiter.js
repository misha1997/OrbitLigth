import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const MODULES = [
  {
    id: "mpo",
    nameUk: "MPO (Mercury Planetary Orbiter)",
    nameEn: "MPO (Mercury Planetary Orbiter)",
    agency: "ESA (Європейське космічне агентство)",
    mass: "1 150 кг (суха маса) / 11 інструментів",
    orientation: "3-осьова орієнтація на надир",
    accent: "#38bdf8",
    summaryUk:
      "Орбітальний апарат ESA, призначений для глобального картографування поверхні Меркурія, вивчення його гравітації, екзосфери та складу порід. Оснащений лазерним альтиметром BELA, спектрометрами MERTIS та MIXS, а також стереокамерою SIMBIO-SYS.",
    summaryEn:
      "ESA's planet-mapping orbiter dedicated to high-resolution stereoscopic imaging, geochemical spectroscopy, surface libration, and gravitational field measurements. Features 3-axis nadir stabilization in a 400 x 1,500 km polar orbit.",
    keySpecs: [
      { kUk: "Орбіта", kEn: "Orbit", v: "400 × 1 500 км (2.3 год)" },
      { kUk: "Стабілізація", kEn: "Stabilization", v: "3-осьова (надир)" },
      { kUk: "Теплозахист", kEn: "Thermal Protection", v: "Nextel біла кераміка (+450°C)" },
      { kUk: "Корисне навантаження", kEn: "Payload Suite", v: "11 наукових комплексів" }
    ]
  },
  {
    id: "mio",
    nameUk: "Mio (Mercury Magnetospheric Orbiter)",
    nameEn: "Mio (Mercury Magnetospheric Orbiter)",
    agency: "JAXA (Японське агентство аерокосмічних досліджень)",
    mass: "285 кг (восьмигранна призма) / 5 інструментів",
    orientation: "Обертання зі швидкістю 15 об/хв",
    accent: "#fcd34d",
    summaryUk:
      "Японський зонд Mio розроблений ISAS/JAXA для вивчення міні-магнітосфери, заряджених частинок та сонячного вітру. Обертання зі швидкістю 15 об/хв навколо вертикальної осі дозволяє сканувати магнітні поля та плазму на 360° без сліпих зон.",
    summaryEn:
      "JAXA's spin-stabilized magnetospheric probe studying Mercury's inner plasma environment, solar wind reconnection, exospheric dust, and magnetic fields. Spins at 15 rpm on a wide 590 x 11,640 km elliptical polar orbit.",
    keySpecs: [
      { kUk: "Орбіта", kEn: "Orbit", v: "590 × 11 640 км (9.3 год)" },
      { kUk: "Стабілізація", kEn: "Stabilization", v: "Спінова (15 об/хв)" },
      { kUk: "Антени PWI", kEn: "PWI Wire Booms", v: "2 дротові антени по 15 м" },
      { kUk: "Корисне навантаження", kEn: "Payload Suite", v: "5 плазмових інструментів" }
    ]
  },
  {
    id: "mtm",
    nameUk: "MTM (Mercury Transfer Module)",
    nameEn: "MTM (Mercury Transfer Module)",
    agency: "ESA / Airbus Defence and Space",
    mass: "2 600 кг (включаючи 580 кг ксенону)",
    orientation: "Сонячно-електричний круїз",
    accent: "#818cf8",
    summaryUk:
      "Службовий міжпланетний модуль, який несе всю конструкцію під час 7-річного перельоту. Містить чотири ксенонові іонні двигуни QinetiQ T6 та два велетенські сонячні крила розмахом 30 метрів, що живлять двигуни струмом понад 45 кВт біля Сонця.",
    summaryEn:
      "Interplanetary cruise propulsion bus powering the 7-year cruise to Mercury. Equipped with 4 QinetiQ T6 gridded ion engines and dual 30-meter solar wings generating up to 45 kW of electric power near the Sun.",
    keySpecs: [
      { kUk: "Двигуни", kEn: "Propulsion", v: "4 × QinetiQ T6 іонні двигуни" },
      { kUk: "Тяга двигуна", kEn: "Thrust", v: "145 мН на двигун (4 300 с Isp)" },
      { kUk: "Розмах батарей", kEn: "Solar Array Span", v: "30 метрів (GaAs елементи)" },
      { kUk: "Запас ксенону", kEn: "Xenon Load", v: "580 кг у титанових баках" }
    ]
  }
];

export default function BepiColomboDualOrbiter() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedId, setSelectedId] = useState("mpo");
  const active = MODULES.find((m) => m.id === selectedId) || MODULES[0];

  return (
    <div className="bepi-wrap">
      <div className="bepi-section-head mission-section-head">
        <div className="bepi-badge bepi-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
          <span className="bepi-dot pulse cyan" />
          <span>{missionText(isUk ? "МОДУЛЬНА АРХІТЕКТУРА // 3 АПАРАТИ В ОДНОМУ" : "MODULAR ARCHITECTURE // 3 SPACECRAFT IN ONE", isUk)}</span>
        </div>
        <h2 className="bepi-section-title mission-section-title">
          {missionText(isUk ? "Анатомія Композиту BepiColombo" : "Anatomy of the BepiColombo Composite", isUk)}
        </h2>
        <p className="bepi-section-sub mission-section-description">
          {missionText(isUk
            ? "BepiColombo — це не один космічний зонд, а цілий орбітальний флот, з'єднаний разом на час перельоту. Дослідіть інженерні відмінності європейського планетного апарата MPO, японського магнітосферного зонда Mio та перелітного іонного модуля MTM."
            : "BepiColombo is not a single spacecraft, but an interplanetary flotilla flying stacked together. Explore the contrasting engineering architectures of ESA's MPO, JAXA's Mio, and the MTM electric propulsion stage.", isUk)}
        </p>
      </div>

      {/* Module Selector Tabs */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {MODULES.map((m) => {
          const isSel = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                background: isSel ? "rgba(56, 189, 248, 0.2)" : "rgba(18, 20, 42, 0.65)",
                border: isSel ? `1px solid ${m.accent}` : "1px solid var(--border)",
                color: isSel ? "#FFFFFF" : "var(--text-dim)",
                fontFamily: "var(--font-display)",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.18s ease"
              }}
            >
              {missionText(isUk ? m.nameUk : m.nameEn, isUk).split(" ")[0]} ({missionText(m.id.toUpperCase(), isUk)})
            </button>
          );
        })}
      </div>

      {/* Card Details */}
      <div className="bepi-glass-panel mission-panel" style={{ padding: "28px" }}>
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 32, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span className="bepi-dot" style={{ background: active.accent, boxShadow: `0 0 10px ${active.accent}` }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
                {missionText(active.agency, isUk)}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "#FFFFFF", margin: "0 0 14px" }}>
              {missionText(isUk ? active.nameUk : active.nameEn, isUk)}
            </h3>

            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 24px" }}>
              {missionText(isUk ? active.summaryUk : active.summaryEn, isUk)}
            </p>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 12 }}>
              {active.keySpecs.map((spec, i) => (
                <div key={i} style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 16px", borderRadius: 10, border: "1px solid var(--border)" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--text-dim)", textTransform: "uppercase" }}>
                    {missionText(isUk ? spec.kUk : spec.kEn, isUk)}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                    {missionText(spec.v, isUk)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Graphical Cutaway Schematic */}
          <div style={{ background: "rgba(9, 10, 20, 0.7)", borderRadius: 12, padding: 24, border: "1px solid var(--border)", textAlign: "center" }}>
            <svg viewBox="0 0 280 240" style={{ width: "100%", maxWidth: 240, margin: "0 auto", display: "block" }}>
              {active.id === "mpo" ? (
                <g>
                  {/* MPO box */}
                  <rect x="50" y="50" width="180" height="130" rx="10" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2" />
                  {/* Radiator louvers */}
                  <rect x="70" y="65" width="140" height="40" fill="#1e293b" />
                  <line x1="75" y1="75" x2="205" y2="75" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="75" y1="85" x2="205" y2="85" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="75" y1="95" x2="205" y2="95" stroke="#94a3b8" strokeWidth="2" />
                  {/* High gain dish */}
                  <ellipse cx="230" cy="80" rx="16" ry="32" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1="210" y1="80" x2="230" y2="80" stroke="#64748b" strokeWidth="3" />
                  {/* Nadir sensors */}
                  <circle cx="100" cy="180" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="140" cy="180" r="10" fill="#38bdf8" />
                  <circle cx="175" cy="180" r="8" fill="#fcd34d" />
                  <text x="140" y="215" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="var(--font-mono)">NADIR POINTING</text>
                </g>
              ) : active.id === "mio" ? (
                <g>
                  {/* Mio Octagonal body */}
                  <polygon points="140,40 195,65 220,120 195,175 140,200 85,175 60,120 85,65" fill="#1e293b" stroke="#fcd34d" strokeWidth="2" />
                  <circle cx="140" cy="120" r="45" fill="#0f172a" stroke="#fcd34d" strokeWidth="1" />
                  {/* Spinning arrows */}
                  <path d="M 110,85 A 35,35 0 0,1 170,85" fill="none" stroke="#fcd34d" strokeWidth="2" strokeDasharray="4 2" />
                  <polygon points="172,83 176,90 168,90" fill="#fcd34d" />
                  {/* Long wire booms */}
                  <line x1="140" y1="20" x2="140" y2="40" stroke="#fcd34d" strokeWidth="2" />
                  <line x1="140" y1="200" x2="140" y2="220" stroke="#fcd34d" strokeWidth="2" />
                  <line x1="30" y1="120" x2="60" y2="120" stroke="#fcd34d" strokeWidth="2" />
                  <line x1="220" y1="120" x2="250" y2="120" stroke="#fcd34d" strokeWidth="2" />
                  <text x="140" y="125" textAnchor="middle" fill="#fcd34d" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700">15 RPM</text>
                  <text x="140" y="235" textAnchor="middle" fill="#fcd34d" fontSize="10" fontFamily="var(--font-mono)">SPIN-STABILIZED</text>
                </g>
              ) : (
                <g>
                  {/* MTM Bus */}
                  <rect x="90" y="70" width="100" height="90" rx="8" fill="#334155" stroke="#818cf8" strokeWidth="2" />
                  {/* Solar Array Wings */}
                  <rect x="10" y="95" width="80" height="40" fill="#1e3a8a" stroke="#818cf8" strokeWidth="1" />
                  <rect x="190" y="95" width="80" height="40" fill="#1e3a8a" stroke="#818cf8" strokeWidth="1" />
                  {/* 4 Ion thruster glows */}
                  <circle cx="115" cy="165" r="8" fill="#38bdf8" opacity="0.9">
                    <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="165" cy="165" r="8" fill="#38bdf8" opacity="0.9">
                    <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <path d="M 115,173 L 110,205 L 120,205 Z" fill="url(#ionBeam)" opacity="0.75" />
                  <path d="M 165,173 L 160,205 L 170,205 Z" fill="url(#ionBeam)" opacity="0.75" />
                  <text x="140" y="220" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="var(--font-mono)">4 × T6 ION JETS</text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
