import { useState } from "react";
import { useTranslation } from "react-i18next";

const COOLING_MODES = {
  perihelion: {
    inT: 32.0,
    outT: 86.0,
    delta: 54.0,
    press: 3.82,
    flow: 2.4,
    heat: 6240,
    rpm: 4200,
    angleUk: "75° у тіні",
    angleEn: "75° Retracted",
    btnUk: "Перигелій 2024 (6.2 кВт)",
    btnEn: "Perihelion 2024 (6.2 kW)",
  },
  nominal: {
    inT: 24.0,
    outT: 48.0,
    delta: 24.0,
    press: 3.75,
    flow: 1.6,
    heat: 2850,
    rpm: 2800,
    angleUk: "45° частково",
    angleEn: "45° Partial",
    btnUk: "Номінальний політ",
    btnEn: "Nominal Cruise",
  },
  aphelion: {
    inT: 12.0,
    outT: 18.0,
    delta: 6.0,
    press: 3.68,
    flow: 0.8,
    heat: 650,
    rpm: 1400,
    angleUk: "0° повністю відкриті",
    angleEn: "0° Fully Exposed",
    btnUk: "Афелій 1 AU (Антифриз)",
    btnEn: "Aphelion 1 AU (Heater)",
  },
};

export default function ParkerCoolingLoop() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeMode, setActiveMode] = useState("perihelion");
  const data = COOLING_MODES[activeMode];

  return (
    <div className="psp-wrap" id="cooling-loop">
      {/* Header */}
      <div
        className="psp-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div className="psp-badge psp-badge-cyan" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse cyan" />
            <span>
              {isUk
                ? "THERMAL MANAGEMENT & HYDRAULIC SUBSYSTEM // ACTIVE COOLING · SECTION 04.B"
                : "THERMAL MANAGEMENT & HYDRAULICS // SECTION 04.B"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk
              ? "Замкнений Водяний Контур Охолодження"
              : "Closed-Loop Hydraulic Cooling Subsystem"} <br />
            <span className="psp-glow-text" style={{ color: "var(--psp-cyan)" }}>
              {isUk
                ? "Сонячних Батарей (3.7 л H₂O)"
                : "Solar Array Wings (3.7 L H₂O)"}
            </span>
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "У момент рекордного занурення в перигелій сонячні батареї Parker ховаються в конус тіні теплового щита TPS під кутом 75°–80°. Щоб відвести понад 6.2 кВт екстремальної теплової потужності, NASA створило замкнену гідравлічну систему високого тиску з деіонізованою водою (3.8–4.2 bar під азотним акумулятором N₂), що циркулює через тіньові радіатори у відкритий космічний вакуум."
              : "During perihelion plunges, Parker's solar arrays retract deep into the shadow cone of the TPS heat shield at a 75°–80° angle. To dissipate over 6.2 kW of extreme thermal flux, NASA engineered a closed-loop hydraulic system with deionized water (pressurized at 3.8–4.2 bar by an N₂ accumulator) circulating through shadow radiators into vacuum."}
          </p>
        </div>

        {/* Mode Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "Гідрорежим:" : "Hydraulic Mode:"}
          </span>
          <div style={{ display: "flex", gap: 6, background: "rgba(10, 8, 18, 0.8)", padding: 4, borderRadius: 12, border: "1px solid var(--border)" }}>
            {Object.entries(COOLING_MODES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                className={`psp-preset-btn ${activeMode === key ? "active" : ""}`}
                style={{ fontSize: 11 }}
                onClick={() => setActiveMode(key)}
              >
                {isUk ? item.btnUk : item.btnEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Technical Cutaway: Photovoltaic Winglet Array */}
      <div className="psp-glass-panel" style={{ padding: 24, marginBottom: 32, border: "1px solid rgba(0, 240, 255, 0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid var(--border)", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", marginBottom: 4 }}>
              <span className="psp-dot pulse cyan" />
              <span style={{ fontWeight: 700, letterSpacing: "0.08em" }}>
                3D TECHNICAL CUTAWAY // PHOTOVOLTAIC WINGLET ARRAY
              </span>
              <span>•</span>
              <span style={{ color: "var(--gold)" }}>CAD CUTAWAY SPECIFICATION</span>
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {isUk
                ? "3D Технічний Розріз: Сонячне Крило з Титановим Змійовиком"
                : "3D Technical Cutaway: Solar Array Wing with Titanium Cooling Coils"}
            </h3>
          </div>
          <div style={{ display: "flex", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(0, 240, 255, 0.1)", border: "1px solid rgba(0, 240, 255, 0.4)", color: "var(--psp-cyan)" }}>
              8K OCTANE RENDER
            </span>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255, 255, 255, 0.05)", border: "1px solid var(--border)", color: "var(--text-dim)" }}>
              {isUk ? "МАСШТАБ: 1:1 МАКРО" : "SCALE 1:1 MACRO"}
            </span>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255, 119, 0, 0.1)", border: "1px solid rgba(255, 119, 0, 0.3)", color: "var(--psp-accent)" }}>
              ΔT КОНТУРУ: +54°C
            </span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 24, alignItems: "center" }}>
          {/* Left: Render Image with Technical Overlays */}
          <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(0, 240, 255, 0.3)", background: "#000" }}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiHaUs3ESIT7f8CRJ9wAjBPTXK8X6kMS5KiOPrrd05F4cnImSPUgcgb1HGhf55jJtd3ByB8c1gN9lsE7qDrRk3XHIhqY9WQW2oq2TMAI3C3h1KQDRq5K5Md_vANTYPaG2HwKbUIVxikPUEH6plPxEJJZs6A7TcNhDGhhkj7UKVPPNMRtShrpqlKqwBZvd6rYLQsvI0EOknCIvdJvnR1ZPsuNyWa454aDU8SdZLWyyu"
              alt="Detailed 3D technical cutaway of Parker Solar Probe photovoltaic winglet with titanium cooling coil"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)", padding: "4px 8px", borderRadius: 6, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", border: "1px solid rgba(0,240,255,0.4)" }}>
                H₂O FLOW: {data.flow} Л/ХВ @ {data.press.toFixed(2)} BAR
              </span>
              <span style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)", padding: "4px 8px", borderRadius: 6, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)", border: "1px solid rgba(255,183,3,0.4)" }}>
                {isUk ? "ТИСК РОЗРИВУ: >15 BAR" : "BURST PRESSURE: >15 BAR"}
              </span>
            </div>
            <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", fontSize: 10, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "#10b981", display: "flex", alignItems: "center", gap: 6 }}>
                <span className="psp-dot pulse" style={{ background: "#10b981" }} />
                <span>{isUk ? `АКТИВНА ТЕПЛОВА ЕМІСІЯ: ${(data.heat / 1000).toFixed(1)} кВт при зануренні в перигелій` : `HEAT EMISSION: ${(data.heat / 1000).toFixed(1)} kW at perihelion`}</span>
              </span>
              <span style={{ color: "var(--psp-cyan)" }}>APL / NASA GSFC ENGINEERING SUITE</span>
            </div>
          </div>

          {/* Right: 4 Engineering Component Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              {
                num: "1",
                titleUk: "1. Фотоелементи GaAs (Triple-Junction)",
                titleEn: "1. Triple-Junction GaAs Solar Cells",
                tag: "АРСЕНІД ГАЛІЮ",
                descUk: "Високоефективні трикаскадні сонячні елементи арсеніду галію із сапфіровим оптичним склом, стійким до сонячного ультрафіолету.",
                descEn: "High-efficiency triple-junction gallium arsenide cells topped with sapphire optical glass resistant to intense solar UV.",
                color: "var(--psp-cyan)",
              },
              {
                num: "2",
                titleUk: "2. Мідно-графітовий термоінтерфейс (TIM)",
                titleEn: "2. Copper-Graphite TIM Thermal Interface",
                tag: "CU-GRAPHITE",
                descUk: "Забезпечує надвисоку поперечну теплопровідність для миттєвого відведення пікового теплового потоку від кремнієвої підкладки до трубок.",
                descEn: "Provides ultra-high transverse thermal conductivity to rapidly transfer concentrated heat flux into cooling channels.",
                color: "var(--gold)",
              },
              {
                num: "3",
                titleUk: "3. Титановий змійовик охолодження (Ø 4.5 мм)",
                titleEn: "3. Grade-5 Titanium Serpent Tube (Ø 4.5 mm)",
                tag: "Ti GRADE 5",
                descUk: "Змійовикові суцільнотягнені трубки витримують робочий тиск до 15 bar; циркуляція деіонізованої води відбувається під тиском 3.8 bar без закипання.",
                descEn: "Seamless drawn serpentine tubing rated to 15 bar burst pressure; circulates water at 3.8 bar avoiding vapor cavitation.",
                color: "var(--psp-cyan)",
              },
              {
                num: "4",
                titleUk: "4. Гнучкі плетені аерокосмічні муфти",
                titleEn: "4. Flexible Braided Aerospace Couplers",
                tag: "BRAIDED COUPLERS",
                descUk: "Компенсують термічне розширення та вібраційне навантаження при колосальних температурних градієнтах до 1000°C на поворотному шарнірі крила.",
                descEn: "Accommodate thermal expansion and hinge flexing under extreme gradients up to 1000°C across the wing articulation joint.",
                color: "#10b981",
              },
            ].map((card) => (
              <div
                key={card.num}
                style={{
                  background: "rgba(10, 8, 18, 0.6)",
                  padding: 12,
                  borderRadius: 12,
                  border: `1px solid rgba(255,255,255,0.08)`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: card.color }}>
                    <span className="psp-dot" style={{ background: card.color }} />
                    <span>{isUk ? card.titleUk : card.titleEn}</span>
                  </div>
                  <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(255,255,255,0.05)", padding: "2px 6px", borderRadius: 4 }}>
                    {card.tag}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: 0, lineHeight: 1.4 }}>
                  {isUk ? card.descUk : card.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Hydraulic Circuit View & Specs */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 32, alignItems: "start", marginBottom: 32 }}>
        {/* Animated SVG Hydraulic Circuit Diagram */}
        <div className="psp-glass-panel" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)" }}>
              <span className="psp-dot pulse cyan" />
              <span style={{ fontWeight: 700, textTransform: "uppercase" }}>
                {isUk ? "SCHEMATIC // ACTIVE H₂O CIRCULATION LOOP" : "SCHEMATIC // ACTIVE H₂O CIRCULATION LOOP"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f2fe" }} />
                <span>{isUk ? `ХОЛОДНИЙ ТРАКТ (+${data.inT}°C)` : `COLD LINE (+${data.inT}°C)`}</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b" }} />
                <span>{isUk ? `ГАРЯЧИЙ ТРАКТ (+${data.outT}°C)` : `HOT LINE (+${data.outT}°C)`}</span>
              </span>
            </div>
          </div>

          {/* Continuous Closed-Loop SVG Circuit */}
          <div style={{ background: "var(--panel-solid)", borderRadius: 16, padding: 8, border: "1px solid var(--border)", position: "relative" }}>
            <svg id="coolingLoopSvg" viewBox="0 0 880 500" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <linearGradient id="coldFluidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--psp-cyan)" />
                  <stop offset="100%" stopColor="var(--teal)" />
                </linearGradient>
                <linearGradient id="hotFluidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--gold)" />
                  <stop offset="100%" stopColor="var(--coral)" />
                </linearGradient>
                <radialGradient id="coreReservoirGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--psp-cyan)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--panel-solid)" stopOpacity="0.95" />
                </radialGradient>
              </defs>

              {/* Background boundary frame */}
              <rect x="12" y="12" width="856" height="476" rx="16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* CONTINUOUS CLOSED-LOOP HYDRAULIC PATHS */}
              {/* 1. COLD LINE: Reservoir (x=220, y=250) -> Pumps (y=380) -> Solar Arrays bottom (x=640, y=330) */}
              <path
                className="flow-cold"
                d="M 220 250 L 220 380 L 640 380 L 640 330"
                fill="none"
                stroke="var(--psp-cyan)"
                strokeWidth="4"
              />

              {/* 2. HOT LINE: Solar Arrays top (x=640, y=170) -> Radiators right (x=440, y=120) */}
              <path
                className="flow-hot"
                d="M 640 170 L 640 120 L 440 120"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="4"
              />

              {/* 3. COLD RETURN: Radiators (x=440, y=120) -> Reservoir top (x=220, y=210) */}
              <path
                className="flow-cold"
                d="M 440 120 L 220 120 L 220 210"
                fill="none"
                stroke="var(--teal)"
                strokeWidth="4"
              />

              {/* RESERVOIR H₂O (80, 205) */}
              <g transform="translate(80, 205)">
                <rect x="0" y="0" width="140" height="90" rx="16" fill="url(#coreReservoirGrad)" stroke="var(--psp-cyan)" strokeWidth="2" />
                <text x="15" y="28" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="bold">
                  {isUk ? "РЕЗЕРВУАР H₂O" : "H₂O RESERVOIR"}
                </text>
                <text x="15" y="54" fill="#ffffff" fontFamily="var(--font-display)" fontSize="18" fontWeight="bold" id="svgResVol">
                  {isUk ? "3.70 Літра" : "3.70 Liters"}
                </text>
                <text x="15" y="72" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Деіонізована H₂O" : "Deionized H₂O"}
                </text>
                <circle cx="118" cy="45" r="14" fill="var(--psp-cyan)" fillOpacity="0.2" />
                <text x="118" y="49" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle">
                  100%
                </text>
              </g>

              {/* NITROGEN ACCUMULATOR N₂ (80, 80) */}
              <g transform="translate(80, 80)">
                <rect x="0" y="0" width="140" height="75" rx="12" fill="var(--panel-solid)" stroke="var(--teal)" strokeDasharray="3 3" strokeWidth="1.5" />
                <text x="12" y="22" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "АКУМУЛЯТОР N₂" : "N₂ ACCUMULATOR"}
                </text>
                <text x="12" y="44" fill="#ffffff" fontFamily="var(--font-mono)" fontSize="14" fontWeight="bold" id="svgN2Press">
                  {`${data.press.toFixed(2)} bar`}
                </text>
                <text x="12" y="60" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Компенсатор тиску" : "Pressure Buffer"}
                </text>
              </g>
              <line x1="150" y1="155" x2="150" y2="205" stroke="var(--teal)" strokeWidth="2" />

              {/* PUMP A (300, 340) */}
              <g transform="translate(300, 340)">
                <rect x="0" y="0" width="130" height="80" rx="14" fill="var(--panel-solid)" stroke="var(--psp-cyan)" strokeWidth="1.8" />
                <circle cx="30" cy="40" r="16" fill="var(--psp-cyan)" fillOpacity="0.15" stroke="var(--psp-cyan)" strokeWidth="2" className="pump-active-pulse" />
                <circle cx="30" cy="40" r="5" fill="var(--teal)" />
                <text x="54" y="32" fill="#ffffff" fontFamily="var(--font-display)" fontSize="12" fontWeight="bold">
                  {isUk ? "ПОМПА A" : "PUMP A"}
                </text>
                <text x="54" y="48" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "АКТИВНА" : "ACTIVE"}
                </text>
                <text x="54" y="64" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9" id="svgPumpRpm">
                  {`${data.rpm.toLocaleString()} ${isUk ? "об/хв" : "RPM"}`}
                </text>
              </g>

              {/* PUMP B (450, 340) */}
              <g transform="translate(450, 340)">
                <rect x="0" y="0" width="130" height="80" rx="14" fill="var(--panel-solid)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
                <circle cx="30" cy="40" r="16" fill="none" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="30" cy="40" r="4" fill="var(--gold)" />
                <text x="54" y="32" fill="#cbd5e1" fontFamily="var(--font-display)" fontSize="12" fontWeight="bold">
                  {isUk ? "ПОМПА B" : "PUMP B"}
                </text>
                <text x="54" y="48" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "РЕЗЕРВ" : "STANDBY"}
                </text>
                <text x="54" y="64" fill="#64748b" fontFamily="var(--font-mono)" fontSize="9">
                  Hot-Standby
                </text>
              </g>

              {/* SOLAR ARRAYS (560, 180) */}
              <g transform="translate(560, 180)">
                <rect x="0" y="0" width="160" height="140" rx="16" fill="var(--panel-solid)" stroke="var(--gold)" strokeWidth="2" />
                <rect x="12" y="10" width="136" height="34" rx="8" fill="var(--gold)" fillOpacity="0.1" />
                <text x="20" y="26" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "СОНЯЧНІ БАТАРЕЇ" : "SOLAR ARRAYS"}
                </text>
                <text x="20" y="38" fill="#ffffff" fontFamily="var(--font-display)" fontSize="10" fontWeight="bold">
                  Solar Array (ПВХ)
                </text>
                <text x="16" y="68" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "Кут: " : "Angle: "}
                  <tspan fill="var(--gold)" fontWeight="bold" id="svgSolarAngle">
                    {isUk ? data.angleUk : data.angleEn}
                  </tspan>
                </text>
                <text x="16" y="88" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "Теплове навантаж.:" : "Thermal load:"}
                </text>
                <text x="16" y="108" fill="var(--gold)" fontFamily="var(--font-display)" fontSize="15" fontWeight="bold" id="svgHeatLoad">
                  {`${(data.heat / 1000).toFixed(1)} ${isUk ? "кВт тепла" : "kW heat"}`}
                </text>
                <text x="16" y="128" fill="var(--coral)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" id="svgTOutPin">
                  {isUk ? `Т виходу: +${data.outT}°C` : `T Out: +${data.outT}°C`}
                </text>
              </g>

              {/* 4× SHADOW RADIATORS (290, 60) */}
              <g transform="translate(290, 60)">
                <rect x="0" y="0" width="180" height="120" rx="16" fill="var(--panel-solid)" stroke="var(--teal)" strokeWidth="1.8" />
                <text x="14" y="24" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "4× ТІНЬОВІ РАДІАТОРИ" : "4× SHADOW RADIATORS"}
                </text>
                <text x="14" y="38" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  Deep Space Shadow Radiators
                </text>
                <g stroke="var(--psp-cyan)" strokeOpacity="0.7" strokeWidth="1.5">
                  <line x1="20" y1="50" x2="20" y2="85" />
                  <line x1="45" y1="50" x2="45" y2="85" />
                  <line x1="70" y1="50" x2="70" y2="85" />
                  <line x1="95" y1="50" x2="95" y2="85" />
                  <line x1="120" y1="50" x2="120" y2="85" />
                  <line x1="145" y1="50" x2="145" y2="85" />
                </g>
                <text x="14" y="102" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Скидання у космос: " : "Space dump: "}
                  <tspan fill="var(--psp-cyan)" fontWeight="bold">-270°C</tspan>
                </text>
                <text x="14" y="114" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" id="svgTInPin">
                  {isUk ? `Т повернення: +${data.inT}°C` : `Return T: +${data.inT}°C`}
                </text>
              </g>

              {/* FLOW RATE CALLOUT ON COLD FEED LINE (560, 390) */}
              <g transform="translate(560, 390)">
                <rect x="0" y="0" width="140" height="28" rx="6" fill="#000000" fillOpacity="0.7" stroke="var(--psp-cyan)" strokeWidth="1" />
                <text x="70" y="18" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle" id="svgFlowRate">
                  {`${data.flow.toFixed(1)} ${isUk ? "л/хв" : "L/min"} · +${data.inT}°C IN`}
                </text>
              </g>

              {/* DELTA T CALLOUT ON HOT RETURN LINE (560, 100) */}
              <g transform="translate(560, 100)">
                <rect x="0" y="0" width="140" height="28" rx="6" fill="#000000" fillOpacity="0.7" stroke="var(--gold)" strokeWidth="1" />
                <text x="70" y="18" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle" id="svgDeltaTPin">
                  {`ΔT: +${data.delta}°C · +${data.outT}°C OUT`}
                </text>
              </g>
            </svg>
          </div>

          {/* 4 Cards Under Diagram */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ПОМПА A (ОБЕРТИ):" : "PUMP A SPEED:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-cyan)" }} id="cardPumpSpeed">
                {`${data.rpm.toLocaleString()} RPM`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ПОТІК ВОДИ:" : "COOLANT FLOW:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }} id="cardFlowSpeed">
                {`${data.flow.toFixed(1)} ${isUk ? "л / хв" : "L / min"}`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ТЕПЛОВЕ СКИДАННЯ:" : "HEAT DISSIPATION:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-accent)" }} id="cardHeatDissipation">
                {`${data.heat.toLocaleString()} W`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "РЕЗЕРВУАР:" : "RESERVOIR:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--teal)" }}>
                {isUk ? "3.70 л (100%)" : "3.70 L (100%)"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Key Telemetry Cards & Engineering Rationale */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="psp-glass-panel" style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)", paddingBottom: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--psp-cyan)", letterSpacing: "0.08em", fontWeight: 700 }}>
                {isUk ? "ТЕЛЕМЕТРІЯ ГІДРАВЛІКИ В РЕАЛЬНОМУ ЧАСІ" : "REAL-TIME HYDRAULIC TELEMETRY"}
              </span>
              <span className="psp-dot pulse" style={{ background: "var(--teal)" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА ВХОДУ" : "INLET TEMPERATURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-cyan)", display: "block", marginTop: 4 }}>
                  {`+${data.inT.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Охолоджена магістраль" : "Cooled return line"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА ВИХОДУ" : "OUTLET TEMPERATURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--gold)", display: "block", marginTop: 4 }}>
                  {`+${data.outT.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Нагрів від батарей" : "Warmed by solar array"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ДЕЛТА ПЕРЕПАДУ ΔT" : "TEMPERATURE DELTA ΔT"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
                  {`+${data.delta.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", marginTop: 2, display: "block" }}>
                  {isUk ? "Ефективність 98.4%" : "Efficiency 98.4%"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТИСК МАГІСТРАЛІ" : "CIRCUIT PRESSURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-cyan)", display: "block", marginTop: 4 }}>
                  {`${data.press.toFixed(2)} bar`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Подушка азоту N₂" : "Nitrogen N₂ cushion"}
                </span>
              </div>
            </div>

            <div style={{ marginTop: 14, background: "rgba(0,0,0,0.6)", borderRadius: 12, padding: "10px 14px", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА КИПІННЯ ПРИ 3.8 BAR" : "BOILING POINT AT 3.8 BAR"}
                </span>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--teal)", marginTop: 2, display: "block" }}>
                  {isUk ? "+161.2 °C (Запас безпеки +75.2°C)" : "+161.2 °C (Safety Margin +75.2°C)"}
                </span>
              </div>
              <span style={{ padding: "4px 8px", borderRadius: 6, background: "rgba(79, 209, 197, 0.15)", border: "1px solid rgba(79, 209, 197, 0.3)", color: "var(--teal)", fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                {isUk ? "ФАЗА: РІДИНА" : "PHASE: LIQUID"}
              </span>
            </div>
          </div>

          {/* Why Water? NASA Rationale */}
          <div className="psp-glass-panel" style={{ padding: 22, borderLeft: "3px solid var(--psp-accent)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>
              <span className="psp-dot" style={{ background: "var(--gold)" }} />
              <span>{isUk ? "Чому саме деіонізована вода (3.7 л H₂O)?" : "Why Deionized Water (3.7 L H₂O)?"}</span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 10px" }}>
              {isUk
                ? "Замість токсичних фреонів, спиртів чи рідкого натрію, інженери APL вибрали всього 3.7 літра деіонізованої води з кількох ключових причин:"
                : "Instead of toxic freons, alcohols, or liquid metals, APL engineers selected 3.7 liters of pure deionized water for critical advantages:"}
            </p>
            <ul style={{ fontSize: "0.82rem", color: "var(--text-dim)", lineHeight: 1.5, margin: 0, paddingLeft: 16 }}>
              <li style={{ marginBottom: 6 }}>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Теплоємність: " : "Heat Capacity: "}</strong>
                {isUk ? "4,184 Дж/(кг·К) — найвища питома теплоємність серед усіх доступних стабільних рідин." : "4,184 J/(kg·K) — highest specific heat capacity among stable liquid media."}
              </li>
              <li style={{ marginBottom: 6 }}>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Радіаційна стійкість: " : "Radiation Stability: "}</strong>
                {isUk ? "H₂O не деградує та не утворює осаду під потужним потоком космічного випромінювання." : "Water does not polymerize or deposit sludge under intense ionizing radiation."}
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Тиск 3.8 bar: " : "3.8 bar Pressure: "}</strong>
                {isUk ? "Підвищений тиск запобігає закипанню аж до +160 °C, гарантуючи відсутність парових пробок." : "Pressurization elevates boiling threshold above 160°C, preventing vapor cavitation."}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
