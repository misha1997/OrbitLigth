import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function MagellanAerobrakingSimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [perigeeAltKm, setPerigeeAltKm] = useState(140); // 136 km to 148 km
  const [selectedComponent, setSelectedComponent] = useState("dish");

  // Aerodynamic & Thermal calculations
  // Atmospheric density rho drops exponentially with scale height H ~ 4.5 km in Venus mesosphere
  // rho(140 km) ~ 4.2e-8 kg/m^3
  const scaleHeight = 4.5;
  const baseDensity = 4.2e-8; // at 140 km
  const density = baseDensity * Math.exp(-(perigeeAltKm - 140) / scaleHeight);

  // Speed at periapsis ~ 8.6 km/s (8600 m/s)
  const speed = 8600;
  // Dynamic pressure q = 0.5 * rho * v^2
  const dynamicPressure = (0.5 * density * speed * speed).toFixed(2);
  // Total drag force F_D = q * C_D * A (Area ~ 13 m^2 for dish + bus, C_D ~ 2.2)
  const dragForceN = (dynamicPressure * 2.2 * 13).toFixed(1);
  // Stagnation friction heat on dish edge (approx +110°C to +175°C)
  const dishTempC = Math.round(160 - (perigeeAltKm - 136) * 5.5);
  // Deceleration delta-V per pass ~ 1.5 - 3.5 m/s
  const deltaVPass = (dragForceN / 1035 * 60).toFixed(2); // craft mass ~1035 kg at aerobraking phase, pass duration ~60 s

  const COMPONENTS = {
    dish: {
      titleUk: "1. 3.7-метрова антена високого підсилення (HGA)",
      titleEn: "1. 3.7-meter High Gain Antenna (HGA Aerobrake Face)",
      matUk: "Алюмінієвий стільниковий сендвіч із вуглепластиковою оболонкою (спадщина Voyager)",
      matEn: "Aluminum honeycomb core with graphite-epoxy face sheets (Voyager spare)",
      tempUk: `+${dishTempC} °C піковий нагрів на передній крайці`,
      tempEn: `+${dishTempC} °C peak aerothermal edge heating`,
      descUk:
        "Апарат входив в атмосферу антеною вперед. 3.7-метрове дзеркало діяло як гігантське парашутне гальмо площею 10.7 м², створюючи понад 75% усього аеродинамічного опору при зануренні в мезосферу.",
      descEn:
        "Flown blunt-side forward, the 3.7 m parabolic reflector acted as an aerodynamic aerobraking shield with 10.7 m² frontal area, absorbing 75%+ of total atmospheric drag across each mesospheric sweep.",
    },
    arrays: {
      titleUk: "2. Сонячні батареї у флюгерному режимі",
      titleEn: "2. Solar Arrays in Feathered Low-Drag Config",
      matUk: "Дві кремнієві панелі площею 12.6 м² з титановими приводами",
      matEn: "Twin silicon photovoltaic wings (12.6 m²) on titanium drive gimbals",
      tempUk: "Обмеження температури: не вище +130 °C",
      tempEn: "Thermal ceiling constraint: < +130 °C to prevent cell delamination",
      descUk:
        "Щоб уникнути руйнівного вигинального моменту від напору газу, сонячні батареї орієнтували паралельно набігаючому потоку (флюгування). Це мінімізувало асиметричне кручення корпусу.",
      descEn:
        "To prevent destructive structural torque from hypersonic dynamic pressure, solar array wings were rotated edge-on ('feathered') into the incoming gas flow, neutralizing aerodynamic roll disturbance.",
    },
    thrusters: {
      titleUk: "3. Маневровий блок реактивного керування (RCS)",
      titleEn: "3. Hydrazine Reaction Control System (RCS Thrusters)",
      matUk: "24 мікродвигуни монопалива N₂H₄ (гідразин) тягою від 0.9 до 22 Н",
      matEn: "24 monopropellant hydrazine thrusters generating 0.9 to 22 N pulses",
      tempUk: "Витрата: лише кілька грамів газу на виток для утримання крену",
      tempEn: "Propellant use: minimal micro-pulsing for attitude deadband hold",
      descUk:
        "Під час 60-секундного занурення в атмосферу аеродинамічний тиск намагався розвернути зонд. Двигуни RCS виконували короткі імпульси для точного збереження положення антени строго проти вітру.",
      descEn:
        "During each 60-second atmospheric pass, ram dynamic pressure induced destabilizing pitch/yaw moments. RCS thrusters fired precise milliseconds-long pulses to hold the craft centered against the supersonic gale.",
    },
    altimeter_horn: {
      titleUk: "4. Рупорна антена радіолокаційного альтиметра",
      titleEn: "4. Nadir Altimeter Horn Standoff Assembly",
      matUk: "Хвилеводний рупор із гофрованою геометрією та термозахистом",
      matEn: "Corrugated scalar feed horn with high-temperature Kapton shroud",
      tempUk: "Захищений у зоні аеродинамічної тіні антени HGA",
      tempEn: "Shielded in the wake stagnation bubble behind the main dish",
      descUk:
        "Допоміжні наукові антени та датчики були заховані в зоні аеродинамічної тіні за великим дзеркалом HGA, де швидкість газу та тепловий потік падали практично до нуля.",
      descEn:
        "Ancillary radar altimeter horns and sensors sat inside the aerodynamic wake bubble cast behind the massive HGA reflector, escaping direct shockwave impingement.",
    },
  };

  const comp = COMPONENTS[selectedComponent];

  return (
    <div className="mgn-wrap">
      {/* Header */}
      <div className="mgn-section-head mission-section-head">
        <div className="mgn-badge mgn-badge-lava mission-badge" style={{ marginBottom: 12 }}>
          <span className="mgn-dot pulse lava" />
          <span>{missionText(isUk ? "ПЕРШЕ В ІСТОРІЇ АЕРОГАЛЬМУВАННЯ // РОЗДІЛ 03" : "FIRST PLANETARY AEROBRAKING // SECTION 03", isUk)}</span>
        </div>
        <h2 className="mgn-section-title mission-section-title">
          {missionText(isUk ? "Експеримент 1993 Року: Циркуляризація Орбіти без Палива" : "The 1993 Aerobraking Milestone: Propellantless Circularization", isUk)}
        </h2>
        <p className="mgn-section-sub mission-section-description">
          {missionText(isUk
            ? "У травні–серпні 1993 року Magellan виконав 730 послідовних занурень у верхню мезосферу Венери, використовуючи лише опір газу для зниження апоцентру з 8 500 км до 540 км."
            : "Between May and August 1993, Magellan executed 730 successive dips into the upper Venusian mesosphere, using purely atmospheric friction to collapse apolune from 8,500 km down to 540 km.", isUk)}
        </p>
      </div>

      {/* Interactive Controls Bar: Perigee Altitude Slider */}
      <div
        className="mgn-glass-panel mission-panel"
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
              {missionText(isUk ? "ВИСОТА ПЕРИЦЕНТРУ В АТМОСФЕРІ:" : "PERIAPSIS ALTITUDE:", isUk)} <strong>{missionText(perigeeAltKm, isUk)} km</strong>
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--mgn-accent)" }}>
              {missionText(perigeeAltKm === 140 ? (isUk ? "Номінальна траєкторія" : "Nominal Corridor") : perigeeAltKm < 138 ? (isUk ? "Глибоке гальмування" : "Deep Drag") : (isUk ? "Верхня межа" : "Shallow Dip"), isUk)}
            </span>
          </div>
          <input aria-label={isUk ? "Висота перицентру" : "Pericentre altitude"}
            type="range"
            min="136"
            max="148"
            step="1"
            value={perigeeAltKm}
            onChange={(e) => setPerigeeAltKm(parseInt(e.target.value, 10))}
            style={{ width: "100%", accentColor: "var(--mgn-accent)", cursor: "pointer" }}
          />
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <div style={{ padding: "8px 14px", background: "rgba(255, 107, 74, 0.1)", borderRadius: 8, border: "1px solid rgba(255, 107, 74, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-lava)" }}>
              {missionText(isUk ? "СИЛА ОПОРУ" : "DRAG FORCE", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              {missionText(dragForceN, isUk)} N
            </div>
          </div>

          <div style={{ padding: "8px 14px", background: "rgba(245, 158, 11, 0.1)", borderRadius: 8, border: "1px solid rgba(245, 158, 11, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-accent)" }}>
              {missionText(isUk ? "ТЕМПЕРАТУРА КРАЙКИ" : "EDGE HEAT", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              +{missionText(dishTempC, isUk)} °C
            </div>
          </div>

          <div style={{ padding: "8px 14px", background: "rgba(0, 240, 255, 0.1)", borderRadius: 8, border: "1px solid rgba(0, 240, 255, 0.25)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-radar)" }}>
              {missionText(isUk ? "ГАЛЬМУВАННЯ ΔV" : "ΔV PER PASS", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff" }}>
              -{missionText(deltaVPass, isUk)} m/s
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout: Aerodynamic Cross Section Diagram + Details Panel */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.1fr 0.9fr", gap: 24, alignItems: "start" }}>
        {/* Left: SVG Diagram of Atmospheric Drag Streamlines */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 24, position: "relative" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            <span>{missionText(isUk ? "АЕРОДИНАМІЧНИЙ ПОТІК МЕЗОСФЕРИ (v = 8.6 км/с)" : "MESOSPHERIC RAM SHOCKWAVE (v = 8.6 km/s)", isUk)}</span>
            <span style={{ color: "var(--mgn-radar)" }}>q = {missionText(dynamicPressure, isUk)} N/m²</span>
          </div>

          <svg viewBox="0 0 540 320" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <linearGradient id="shockWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6b4a" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gasDensity" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(234, 179, 8, 0.3)" />
                <stop offset="100%" stopColor="rgba(234, 179, 8, 0.02)" />
              </linearGradient>
            </defs>

            {/* Venus Upper Mesosphere Gradient Base */}
            <rect x="0" y="240" width="540" height="80" fill="url(#gasDensity)" />
            <line x1="0" y1="240" x2="540" y2="240" stroke="rgba(234, 179, 8, 0.5)" strokeDasharray="4,4" />
            <text x="20" y="260" fill="#eab308" fontFamily="IBM Plex Mono" fontSize="9">
              {missionText(isUk ? `ВЕРХНЯ МЕЗОСФЕРА ВЕНЕРИ (${perigeeAltKm} км) · ρ = ${(density * 1e8).toFixed(1)}×10⁻⁸ kg/m³` : `VENUS MESOSPHERE (${perigeeAltKm} km) · ρ = ${(density * 1e8).toFixed(1)}×10⁻⁸ kg/m³`, isUk)}
            </text>

            {/* Atmospheric Supersonic Streamlines rushing from Right to Left */}
            {[50, 90, 130, 170, 210].map((y) => (
              <g key={y}>
                <line x1="520" y1={y} x2="340" y2={y} stroke="url(#shockWave)" strokeWidth="2" strokeDasharray="6,4" />
                <polygon points={`340,${y} 348,${y - 3} 348,${y + 3}`} fill="#ff6b4a" />
              </g>
            ))}

            {/* Shockwave Bow ahead of Dish */}
            <path
              d="M 330,40 Q 360,160 330,280"
              fill="none"
              stroke="#ff6b4a"
              strokeWidth="4"
              filter="drop-shadow(0 0 10px rgba(255, 107, 74, 0.8))"
            />
            <text x="350" y="35" fill="#ff6b4a" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="bold">
              {missionText(isUk ? `УДАРНА ХВИЛЯ (+${dishTempC} °C)` : `BOW SHOCK (+${dishTempC} °C)`, isUk)}
            </text>

            {/* 3.7m Parabolic Dish Face pointing Right into the flow */}
            <path
              d="M 310,60 Q 280,160 310,260"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="12"
              strokeLinecap="round"
              onClick={() => setSelectedComponent("dish")}
              style={{ cursor: "pointer" }}
            />
            <circle cx="280" cy="160" r="6" fill="#f59e0b" onClick={() => setSelectedComponent("dish")} style={{ cursor: "pointer" }} />

            {/* Spacecraft Central Bus behind Dish */}
            <rect
              x="170"
              y="110"
              width="110"
              height="100"
              rx="6"
              fill="#1e293b"
              stroke="rgba(245, 158, 11, 0.4)"
              strokeWidth="2"
            />
            <text x="225" y="165" fill="#fff" fontFamily="Unbounded" fontSize="10" textAnchor="middle" fontWeight="bold">
              EQUIPMENT BUS
            </text>

            {/* Feathered Solar Arrays (Rotated edge-on, drawn as thin bars above and below) */}
            <g onClick={() => setSelectedComponent("arrays")} style={{ cursor: "pointer" }}>
              <rect x="150" y="35" width="80" height="8" rx="2" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
              <line x1="190" y1="43" x2="200" y2="110" stroke="#64748b" strokeWidth="2" />
              <text x="140" y="28" fill="#38bdf8" fontFamily="IBM Plex Mono" fontSize="9">
                {missionText(isUk ? "Панель (флюгер)" : "Feathered Array", isUk)}
              </text>
            </g>

            {/* RCS Thrusters */}
            <g onClick={() => setSelectedComponent("thrusters")} style={{ cursor: "pointer" }}>
              <polygon points="170,120 155,115 155,125" fill="#ff6b4a" />
              <text x="90" y="124" fill="#ff6b4a" fontFamily="IBM Plex Mono" fontSize="9">
                RCS Pulse
              </text>
            </g>

            {/* Altimeter horn in wake */}
            <polygon points="280,155 265,150 265,170" fill="#10b981" onClick={() => setSelectedComponent("altimeter_horn")} style={{ cursor: "pointer" }} />
          </svg>

          {/* Component selection buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {Object.keys(COMPONENTS).map((k) => {
              const active = selectedComponent === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedComponent(k)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: active ? "1px solid var(--mgn-accent)" : "1px solid var(--border)",
                    background: active ? "rgba(245, 158, 11, 0.15)" : "transparent",
                    color: active ? "#fff" : "var(--text-dim)",
                    cursor: "pointer",
                  }}
                >
                  {missionText(k === "dish" ? "HGA Dish" : k === "arrays" ? "Solar Wings" : k === "thrusters" ? "RCS Jets" : "Altimeter Horn", isUk)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Component Details */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="mgn-dot pulse lava" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--mgn-lava)", fontWeight: 700 }}>
              {missionText(isUk ? comp.tempUk : comp.tempEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "#fff", margin: "0 0 12px" }}>
            {missionText(isUk ? comp.titleUk : comp.titleEn, isUk)}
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
              {missionText(isUk ? "МАТЕРІАЛОЗНАВЧА СПЕЦИФІКАЦІЯ:" : "MATERIAL & SUBSYSTEM SPEC:", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#e2e8f0" }}>
              {missionText(isUk ? comp.matUk : comp.matEn, isUk)}
            </div>
          </div>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 16px" }}>
            {missionText(isUk ? comp.descUk : comp.descEn, isUk)}
          </p>

          <div
            style={{
              padding: "12px 14px",
              background: "rgba(0, 240, 255, 0.05)",
              border: "1px solid rgba(0, 240, 255, 0.2)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--mgn-radar)" }}>{missionText(isUk ? "Історична спадщина: " : "Historic Precedent: ", isUk)}</strong>
            {missionText(isUk
              ? "Успіх аерогальмування Magellan довів життєздатність маневру для майбутніх міжпланетних місій. Без нього марсіанські місії NASA (Mars Global Surveyor, Mars Odyssey, MRO) вимагали б вдвічі важчих ракет-носіїв."
              : "Magellan's aerobraking triumph demonstrated that atmospheric drag could safely replace rocket propellant, paving the operational blueprint for NASA's later Mars missions (MGS, Odyssey, and MRO).", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
