import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function MessengerThermalShield() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [solarDistanceAU, setSolarDistanceAU] = useState(0.31); // 0.31 AU to 0.47 AU
  const [selectedLayer, setSelectedLayer] = useState("nextel");

  // Thermal physics formulas
  // Solar flux S = 1361 / (r^2) W/m^2
  const solarFlux = Math.round(1361 / (solarDistanceAU * solarDistanceAU));
  // Front shield temperature T_front = (S / (epsilon * sigma))^0.25 (approx ~420°C at 0.31 AU)
  const frontTempC = Math.round(Math.pow(solarFlux / (0.85 * 5.67e-8), 0.25) - 273.15);
  // Cold deck temp stays controlled ~ +18°C .. +24°C thanks to MLI and Nextel shade
  const coldDeckTempC = Math.round(18 + (0.47 - solarDistanceAU) * 35);
  // Planet surface IR re-radiation
  const planetSurfaceC = Math.round(430 - (solarDistanceAU - 0.31) * 220);

  const LAYERS = {
    nextel: {
      titleUk: "1. Керамічна тканина Nextel (зовнішній шар)",
      titleEn: "1. Nextel Ceramic Cloth (Outer Sun-facing Skin)",
      matUk: "Тканина на основі алюмоборосилікатного волокна 3M Nextel 312/440",
      matEn: "3M Nextel 312/440 aluminoborosilicate continuous ceramic fiber",
      tempUk: `+${frontTempC} °C під прямим сонячним промінням`,
      tempEn: `+${frontTempC} °C under direct unattenuated sunlight`,
      descUk:
        "Напівпрозора біла керамічна тканина відбиває та розсіює понад 85% падучого сонячного випромінювання. Вона витримує температури до +1 200 °C без плавлення чи деградації у відкритому вакуумі.",
      descEn:
        "Semi-translucent white ceramic fabric reflects and scatters over 85% of incoming solar irradiance. It withstands continuous temperatures up to +1,200 °C without melting or chemical degradation in deep vacuum.",
    },
    mli: {
      titleUk: "2. Багатошарова вакуумна ізоляція (MLI)",
      titleEn: "2. Multi-Layer Insulation (MLI Thermal Blanket)",
      matUk: "23 шари алюмінізованого каптону (Kapton) та решітки Dacron",
      matEn: "23 layers of embossed aluminized Kapton foil and Dacron mesh",
      tempUk: "Градієнт: падіння від +350 °C до +45 °C",
      tempEn: "Thermal Drop: +350 °C on front to +45 °C on interior",
      descUk:
        "Вакуум між шарами блокує кондуктивну та конвективну теплопередачу. Кожен наступний дзеркальний шар перевідбиває інфрачервоне випромінювання назад у відкритий космос.",
      descEn:
        "Vacuum between foil layers eliminates convective and conductive heat transfer. Emissivity-tuned embossed metal surfaces re-radiate infrared photons back into space.",
    },
    struts: {
      titleUk: "3. Титанові термоізоляційні ферми",
      titleEn: "3. Low-Conductivity Titanium Support Struts",
      matUk: "Тонкостінні трубки сплаву Ti-6Al-4V з керамічними вставками",
      matEn: "Thin-walled Ti-6Al-4V titanium alloy tubes with zirconia standoffs",
      tempUk: "Ізоляція відсіку: падіння на 400 °C",
      tempEn: "400 °C thermal break between shield and spacecraft frame",
      descUk:
        "Щит не торкається корпусу безпосередньо. Він закріплений на триточкових титанових фермах із діелектричними цирконієвими вставками, що повністю переривають тепловий міст.",
      descEn:
        "The sunshade never directly contacts the aluminum spacecraft bus. It mounts on a triangular kinematic truss of titanium tubes tipped with ceramic standoffs, creating a complete thermal break.",
    },
    colddeck: {
      titleUk: "4. Холодна авіонічна палуба (Cold Deck)",
      titleEn: "4. Protected Cold Avionics Deck",
      matUk: "Композитні сендвіч-панелі алюміній-стільники (Al-honeycomb)",
      matEn: "Aluminum honeycomb core with graphite-cyanate face sheets",
      tempUk: `+${coldDeckTempC} °C (комфортна робоча зона)`,
      tempEn: `+${coldDeckTempC} °C (room-temperature operating regime)`,
      descUk:
        "Усі наукові прилади (камери MDIS, лазерний альтиметр MLA, спектрометри) та комп'ютери RAD6000 розташовані в глибокій тіні щита, працюючи при звичайній кімнатній температурі без важких холодильних установок.",
      descEn:
        "All cameras (MDIS), laser altimeter (MLA), spectrometers, and RAD6000 computers sit inside the permanent cone of shade cast by the shield, thriving at room temperature without cryocoolers.",
    },
    osr: {
      titleUk: "5. Сонячні батареї з оптичними відбивачами (OSR)",
      titleEn: "5. Solar Arrays with Optical Solar Reflectors (OSR)",
      matUk: "67% площі — кварцові дзеркала OSR, 33% — елементи GaAs",
      matEn: "67% quartz OSR mirror tiles, 33% high-efficiency GaAs cells",
      tempUk: "Підтримується нижче +150 °C за рахунок відхилення кута",
      tempEn: "Kept below +150 °C by tilting panels up to 70° from Sun",
      descUk:
        "На відстані 0.31 AU сонячне світло настільки концентроване, що звичайні батареї розплавилися б. Панелі MESSENGER були на дві третини вкриті оптичними дзеркалами і відхилялися від Сонця під кутом до 70°, генеруючи 650 Вт чистої енергії.",
      descEn:
        "At 0.31 AU sunlight is so intense standard solar panels would blister and fail. MESSENGER panels were two-thirds mirrors with one-third solar cells, tilted up to 70° away from the Sun to shed heat while yielding 650 W of power.",
    },
  };

  const layer = LAYERS[selectedLayer];

  return (
    <div className="msgr-wrap">
      {/* Header */}
      <div className="msgr-section-head mission-section-head">
        <div className="msgr-badge msgr-badge-heat mission-badge" style={{ marginBottom: 12 }}>
          <span className="msgr-dot pulse heat" />
          <span>{missionText(isUk ? "ТЕРМОДИНАМІЧНИЙ ПРОРИВ // РОЗДІЛ 03" : "THERMODYNAMIC ENGINEERING // SECTION 03", isUk)}</span>
        </div>
        <h2 className="msgr-section-title mission-section-title">
          {missionText(isUk ? "Керамічний Сонячний Щит: Від +450 °C до +20 °C" : "Nextel Ceramic Sunshade: +450 °C to +20 °C", isUk)}
        </h2>
        <p className="msgr-section-sub mission-section-description">
          {missionText(isUk
            ? "Як апарат масою лише 1 093 кг зумів вижити у пекельному сонячному горнилі біля Меркурія, де тепловий потік у 11 разів перевищує земний, без жодного грама активного рідкого охолодження."
            : "How a lightweight 1,093 kg spacecraft survived the blistering thermal cauldron of Mercury, enduring solar flux 11 times stronger than Earth without a single drop of active liquid coolant.", isUk)}
        </p>
      </div>

      {/* Interactive Controls Bar: Solar Distance Slider */}
      <div
        className="msgr-glass-panel mission-panel"
        style={{
          padding: "16px 20px",
          marginBottom: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ flex: "1 1 300px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {missionText(isUk ? "ВІДСТАНЬ ДО СОНЦЯ:" : "SOLAR DISTANCE:", isUk)} <strong>{missionText(solarDistanceAU.toFixed(2), isUk)} AU</strong>
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--msgr-gold)" }}>
              {missionText(solarDistanceAU === 0.31 ? (isUk ? "Перигелій Меркурія" : "Mercury Perihelion") : (isUk ? "Афелій Меркурія" : "Mercury Aphelion"), isUk)}
            </span>
          </div>
          <input aria-label={isUk ? "Відстань до Сонця" : "Distance from the Sun"}
            type="range"
            min="0.31"
            max="0.47"
            step="0.01"
            value={solarDistanceAU}
            onChange={(e) => setSolarDistanceAU(parseFloat(e.target.value))}
            style={{ width: "100%", accentColor: "var(--msgr-accent)", cursor: "pointer" }}
          />
        </div>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ padding: "8px 14px", background: "rgba(255, 107, 74, 0.1)", borderRadius: 8, border: "1px solid rgba(255, 107, 74, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-heat)" }}>
              {missionText(isUk ? "ЩИТ СТЕРЕОСКОПУ" : "SUNSHIELD FACE", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              +{missionText(frontTempC, isUk)} °C
            </div>
          </div>

          <div style={{ padding: "8px 14px", background: "rgba(56, 189, 248, 0.1)", borderRadius: 8, border: "1px solid rgba(56, 189, 248, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-accent)" }}>
              {missionText(isUk ? "АВІОНІКА (COLD DECK)" : "COLD DECK", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              +{missionText(coldDeckTempC, isUk)} °C
            </div>
          </div>

          <div style={{ padding: "8px 14px", background: "rgba(245, 158, 11, 0.1)", borderRadius: 8, border: "1px solid rgba(245, 158, 11, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-gold)" }}>
              {missionText(isUk ? "СОНЯЧНИЙ ПОТІК" : "SOLAR FLUX", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              {missionText(solarFlux.toLocaleString(), isUk)} W/m²
            </div>
          </div>
        </div>
      </div>

      {/* Main Cutaway Layout */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.1fr 0.9fr", gap: 24, alignItems: "start" }}>
        {/* Left: Interactive Diagram / Graphic Representation */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 24, position: "relative" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            <span>{missionText(isUk ? "СХЕМА ТЕРМОЗАХИСТУ У РОЗРІЗІ" : "THERMAL SHIELD CROSS-SECTION", isUk)}</span>
            <span style={{ color: "var(--msgr-heat)" }}>ΔT = {missionText(frontTempC - coldDeckTempC, isUk)} °C</span>
          </div>

          {/* SVG Diagram showing Sun rays, shield, and shadowed instruments */}
          <svg viewBox="0 0 540 320" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <linearGradient id="sunRays" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#ff6b4a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ff6b4a" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="shadowCone" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.02)" />
                <stop offset="100%" stopColor="rgba(56, 189, 248, 0.12)" />
              </linearGradient>
            </defs>

            {/* Sun Rays Beam from Left */}
            {[40, 80, 120, 160, 200, 240, 280].map((y) => (
              <g key={y}>
                <line x1="20" y1={y} x2="160" y2={y} stroke="url(#sunRays)" strokeWidth="2.5" strokeDasharray="8,4" />
                <polygon points={`160,${y} 152,${y - 3} 152,${y + 3}`} fill="#f59e0b" />
              </g>
            ))}

            <text x="30" y="25" fill="#f59e0b" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="bold">
              {missionText(isUk ? `СОНЯЧНИЙ ПОТІК (${solarFlux} W/m²)` : `INTENSE SUNLIGHT (${solarFlux} W/m²)`, isUk)}
            </text>

            {/* Deep Shadow Cone behind Shield */}
            <polygon points="175,20 520,0 520,320 175,300" fill="url(#shadowCone)" />
            <text x="320" y="300" fill="var(--msgr-accent)" fontFamily="IBM Plex Mono" fontSize="9">
              {missionText(isUk ? "ТЕМПЕРАТУРА В ТІНІ: +20 °C" : "SHADOW ZONE: +20 °C", isUk)}
            </text>

            {/* Shield Body (Curved Nextel Sunshield) */}
            <path
              d="M 160,20 Q 185,160 160,300"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="14"
              strokeLinecap="round"
              filter="drop-shadow(0 0 10px rgba(255, 107, 74, 0.6))"
              onClick={() => setSelectedLayer("nextel")}
              style={{ cursor: "pointer" }}
            />
            {/* MLI Foil Layer */}
            <path
              d="M 172,25 Q 194,160 172,295"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="4"
              strokeDasharray="3,2"
              onClick={() => setSelectedLayer("mli")}
              style={{ cursor: "pointer" }}
            />

            {/* Titanium Trusses */}
            <line x1="180" y1="90" x2="250" y2="120" stroke="#94a3b8" strokeWidth="3" onClick={() => setSelectedLayer("struts")} style={{ cursor: "pointer" }} />
            <line x1="180" y1="230" x2="250" y2="200" stroke="#94a3b8" strokeWidth="3" onClick={() => setSelectedLayer("struts")} style={{ cursor: "pointer" }} />

            {/* Spacecraft Bus (Cold Deck) */}
            <rect
              x="250"
              y="100"
              width="140"
              height="120"
              rx="8"
              fill="#1e293b"
              stroke={selectedLayer === "colddeck" ? "var(--msgr-accent)" : "rgba(255, 255, 255, 0.15)"}
              strokeWidth="2"
              onClick={() => setSelectedLayer("colddeck")}
              style={{ cursor: "pointer" }}
            />

            <text x="320" y="155" fill="#fff" fontFamily="Unbounded" fontSize="11" textAnchor="middle" fontWeight="bold">
              BUS ELECTRONICS
            </text>
            <text x="320" y="172" fill="var(--msgr-accent)" fontFamily="IBM Plex Mono" fontSize="10" textAnchor="middle">
              +{missionText(coldDeckTempC, isUk)} °C
            </text>

            {/* OSR Solar Panel (Tilted back) */}
            <g onClick={() => setSelectedLayer("osr")} style={{ cursor: "pointer" }}>
              <rect x="290" y="30" width="70" height="25" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(-20 290 30)" />
              <line x1="300" y1="65" x2="310" y2="100" stroke="#64748b" strokeWidth="2.5" />
              <text x="340" y="28" fill="#38bdf8" fontFamily="IBM Plex Mono" fontSize="9">
                {missionText(isUk ? "Батарея OSR" : "OSR Array", isUk)}
              </text>
            </g>

            {/* Instruments pointing out from Cold Deck */}
            <circle cx="395" cy="140" r="8" fill="#10b981" />
            <text x="410" y="144" fill="#10b981" fontFamily="IBM Plex Mono" fontSize="9">
              MDIS / MLA
            </text>

            {/* Mercury Dayside Planet Surface Infrared Heat from Bottom-Right */}
            <path d="M 380,290 Q 450,270 520,290" stroke="rgba(255, 107, 74, 0.4)" strokeWidth="3" fill="none" />
            <text x="450" y="312" fill="rgba(255, 107, 74, 0.8)" fontFamily="IBM Plex Mono" fontSize="9" textAnchor="middle">
              {missionText(isUk ? `ІЧ-ТЕПЛО МЕРКУРІЯ (+${planetSurfaceC} °C)` : `MERCURY IR GLOW (+${planetSurfaceC} °C)`, isUk)}
            </text>
          </svg>

          {/* Interactive layer chips below diagram */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {Object.keys(LAYERS).map((k) => {
              const active = selectedLayer === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedLayer(k)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: active ? "1px solid var(--msgr-accent)" : "1px solid var(--border)",
                    background: active ? "rgba(56, 189, 248, 0.15)" : "transparent",
                    color: active ? "#fff" : "var(--text-dim)",
                    cursor: "pointer",
                  }}
                >
                  {missionText(k === "nextel" ? "Nextel" : k === "mli" ? "MLI Foil" : k === "struts" ? "Trusses" : k === "colddeck" ? "Cold Deck" : "OSR Arrays", isUk)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Layer Description */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="msgr-dot pulse heat" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--msgr-heat)", fontWeight: 700 }}>
              {missionText(isUk ? layer.tempUk : layer.tempEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "#fff", margin: "0 0 12px" }}>
            {missionText(isUk ? layer.titleUk : layer.titleEn, isUk)}
          </h3>

          <div
            style={{
              padding: "10px 12px",
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: 8,
              marginBottom: 14,
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", marginBottom: 4 }}>
              {missionText(isUk ? "МАТЕРІАЛОЗНАВЧА СПЕЦИФІКАЦІЯ:" : "MATERIAL SPECIFICATION:", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#e2e8f0" }}>
              {missionText(isUk ? layer.matUk : layer.matEn, isUk)}
            </div>
          </div>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 16px" }}>
            {missionText(isUk ? layer.descUk : layer.descEn, isUk)}
          </p>

          <div
            style={{
              padding: "12px 14px",
              background: "rgba(245, 158, 11, 0.05)",
              border: "1px solid rgba(245, 158, 11, 0.2)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--msgr-gold)" }}>{missionText(isUk ? "Пасивний баланс: " : "Zero-Power Balance: ", isUk)}</strong>
            {missionText(isUk
              ? "Щит важив лише 28 кг, проте заощадив понад 300 кг маси активної системи охолодження з рідким теплоносієм, дозволивши розмістити на борту повний спектр із 7 наукових приладів."
              : "The sunshade weighed a mere 28 kg yet replaced what would have required over 300 kg of complex pumped-fluid refrigeration, preserving payload mass for all 7 scientific instruments.", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
