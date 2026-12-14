import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const TRAJECTORY_STAGES = {
  launch: {
    key: "launch",
    btnUk: "Запуск 2018",
    btnEn: "Launch 2018",
    speedUk: "342,000 км/год",
    speedEn: "342,000 km/h",
    speedSubUk: "95.0 км/с біля Сонця",
    speedSubEn: "95.0 km/s at perihelion",
    distUk: "24.8 млн км",
    distEn: "24.8 M km",
    distSubUk: "0.166 AU (Перигелій 1)",
    distSubEn: "0.166 AU (Perihelion 1)",
    ecc: "e = 0.6820",
    eccSubUk: "Початковий еліпс",
    eccSubEn: "Initial ellipse",
    periodUk: "150 діб",
    periodEn: "150 days",
    periodSubUk: "До першого маневру",
    periodSubEn: "Prior to Venus-1",
    rx: 340,
    ry: 160,
    cx: 430,
  },
  venus1: {
    key: "venus1",
    btnUk: "Маневр 1 (2018)",
    btnEn: "Venus Flyby 1",
    speedUk: "468,000 км/год",
    speedEn: "468,000 km/h",
    speedSubUk: "130.0 км/с біля Сонця",
    speedSubEn: "130.0 km/s at perihelion",
    distUk: "18.7 млн км",
    distEn: "18.7 M km",
    distSubUk: "0.125 AU (Перигелій 2)",
    distSubEn: "0.125 AU (Perihelion 2)",
    ecc: "e = 0.7915",
    eccSubUk: "Резонанс скорочено",
    eccSubEn: "Resonance tightened",
    periodUk: "130 діб",
    periodEn: "130 days",
    periodSubUk: "Зниження енергії",
    periodSubEn: "Orbital energy drain",
    rx: 320,
    ry: 140,
    cx: 445,
  },
  venus2: {
    key: "venus2",
    btnUk: "Маневр 2 (2019)",
    btnEn: "Venus Flyby 2",
    speedUk: "558,000 км/год",
    speedEn: "558,000 km/h",
    speedSubUk: "155.0 км/с біля Сонця",
    speedSubEn: "155.0 km/s at perihelion",
    distUk: "13.5 млн км",
    distEn: "13.5 M km",
    distSubUk: "0.090 AU (Перигелій 3)",
    distSubEn: "0.090 AU (Perihelion 3)",
    ecc: "e = 0.8812",
    eccSubUk: "Звуження перигелію",
    eccSubEn: "Tighter perihelion",
    periodUk: "112 діб",
    periodEn: "112 days",
    periodSubUk: "Крок до корони",
    periodSubEn: "Step into corona",
    rx: 305,
    ry: 118,
    cx: 460,
  },
  final: {
    key: "final",
    btnUk: "Фінальний Рекорд 2024",
    btnEn: "Final Record 2024",
    speedUk: "692,000 км/год",
    speedEn: "692,000 km/h",
    speedSubUk: "192.2 км/с відносно Сонця",
    speedSubEn: "192.2 km/s relative to Sun",
    distUk: "6.16 млн км",
    distEn: "6.16 M km",
    distSubUk: "0.041 AU (Сонячна корона)",
    distSubEn: "0.041 AU (Solar Corona)",
    ecc: "e = 0.9702",
    eccSubUk: "Екстремальний еліпс",
    eccSubEn: "Extreme ellipse",
    periodUk: "88 діб",
    periodEn: "88 days",
    periodSubUk: "Перигелій 3-4 рази на рік",
    periodSubEn: "Perihelion 3-4 times/yr",
    rx: 290,
    ry: 98,
    cx: 475,
  },
};

export default function ParkerTrajectorySimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeStageKey, setActiveStageKey] = useState("final");
  const stage = TRAJECTORY_STAGES[activeStageKey];

  // Animated probe node reference
  const probeRef = useRef(null);

  useEffect(() => {
    let animId;
    let orbitAngle = 0;

    const animate = () => {
      if (probeRef.current) {
        const a = stage.rx;
        const b = stage.ry;
        const cx = stage.cx;
        const cy = 250;

        const x = cx - a * Math.cos(orbitAngle);
        const y = cy + b * Math.sin(orbitAngle);

        // Keplerian acceleration: faster near Sun (x < 380)
        const speed = x < 380 ? 0.035 : 0.01;
        orbitAngle += speed;

        probeRef.current.setAttribute("transform", `translate(${x}, ${y})`);
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [stage]);

  return (
    <div className="psp-wrap" id="trajectory">
      {/* Header & Stage Controls */}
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
                ? "ОРБІТАЛЬНИЙ РЕЗОНАНС 7:1 // ВЕНЕРА · СЕКЦІЯ 02"
                : "ILLUSTRATIVE ORBIT MODEL // SECTION 02"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk
              ? "3D Траєкторія та Гравітаційні Маневри Венери"
              : "Keplerian Trajectory & Venus Gravity Assists"}
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Сім послідовних маневрів біля Венери поетапно поглинали кутовий момент зонда, деформуючи кругову земну орбіту в екстремально ексцентричний сонячний еліпс (e ≈ 0.97)."
              : "Seven successive Venus gravity assists progressively absorbed the probe's orbital momentum, warping a circular terrestrial orbit into an extraordinarily eccentric solar ellipse (e ≈ 0.97)."}
          </p>
        </div>

        {/* Stage Buttons */}
        <div style={{ display: "flex", gap: 6, background: "var(--panel)", padding: 4, borderRadius: 12, border: "1px solid var(--border)", flexWrap: "wrap" }}>
          {Object.entries(TRAJECTORY_STAGES).map(([k, s]) => (
            <button
              key={k}
              type="button"
              className={`psp-preset-btn ${activeStageKey === k ? "active" : ""}`}
              style={{ fontSize: 11 }}
              onClick={() => setActiveStageKey(k)}
            >
              {isUk ? s.btnUk : s.btnEn}
            </button>
          ))}
        </div>
      </div>

      {/* Main Orbit Stage */}
      <div className="psp-glass-panel" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", width: "100%", height: 440, background: "#06070a", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
          <svg viewBox="0 0 900 500" style={{ width: "100%", height: "100%", display: "block" }}>
            <defs>
              <radialGradient id="sunCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="25%" stopColor="#f59e0b" />
                <stop offset="65%" stopColor="#ea580c" stopOpacity="0.8" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="orbitGlowTrail" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--psp-accent)" />
                <stop offset="40%" stopColor="var(--teal)" />
                <stop offset="100%" stopColor="var(--psp-accent)" />
              </linearGradient>
            </defs>

            {/* Glowing Sun Core */}
            <circle cx="360" cy="250" r="55" fill="url(#sunCoreGlow)" />
            <circle cx="360" cy="250" r="18" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
            <text x="360" y="295" fill="#fef08a" fontSize="12" fontFamily="var(--font-mono)" fontWeight="bold" textAnchor="middle">
              {isUk ? "СОНЦЕ" : "SUN"}
            </text>

            {/* Earth Reference Orbit */}
            <ellipse cx="450" cy="250" rx="380" ry="210" fill="none" stroke="var(--teal)" strokeDasharray="4 4" strokeWidth="1.2" opacity="0.35" />
            <circle cx="810" cy="290" r="7" fill="var(--teal)" />
            <text x="770" y="315" fill="var(--teal)" fontSize="10" fontFamily="var(--font-mono)">
              {isUk ? "Земля (1.0 AU)" : "Earth (1.0 AU)"}
            </text>

            {/* Venus Reference Orbit & Assist Pin */}
            <ellipse cx="400" cy="250" rx="270" ry="150" fill="none" stroke="#fbbf24" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.45" />
            <circle cx="230" cy="200" r="6" fill="#fde68a" />
            <text x="242" y="204" fill="#fde68a" fontSize="10" fontFamily="var(--font-mono)">
              {isUk ? "Венера (Асист-7)" : "Venus (Assist-7)"}
            </text>

            {/* Parker Dynamic Orbit Ellipse */}
            <ellipse
              cx={stage.cx}
              cy="250"
              rx={stage.rx}
              ry={stage.ry}
              fill="none"
              stroke="url(#orbitGlowTrail)"
              strokeWidth="2.5"
              opacity="0.95"
            />

            {/* Animated Spacecraft Node */}
            <g ref={probeRef} transform="translate(193, 273)">
              <circle r="12" fill="var(--psp-accent)" opacity="0.4" />
              <circle r="5" fill="#ffffff" stroke="var(--psp-accent)" strokeWidth="2.5" />
              <text x="20" y="-14" fill="#ffffff" fontSize="11" fontFamily="var(--font-mono)" fontWeight="bold">
                Parker Solar Probe
              </text>
              <text x="20" y="2" fill="var(--gold)" fontSize="9" fontFamily="var(--font-mono)">
                {isUk ? `Перигелій ${stage.distUk} • ${stage.speedUk}` : `Perihelion ${stage.distEn} • ${stage.speedEn}`}
              </text>
            </g>
          </svg>
        </div>

        {/* 4 Bottom Telemetry Readouts */}
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginTop: 20, paddingTop: 18, borderTop: "1px solid var(--border)" }}>
          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 14, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ШВИДКІСТЬ У ПЕРИГЕЛІЇ" : "PERIHELION VELOCITY"}
            </span>
            <span style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-accent)", display: "block", marginTop: 4 }}>
              {isUk ? stage.speedUk : stage.speedEn}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
              {isUk ? stage.speedSubUk : stage.speedSubEn}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 14, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ВІДСТАНЬ ДО ПОВЕРХНІ" : "CLOSEST APPROACH"}
            </span>
            <span style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
              {isUk ? stage.distUk : stage.distEn}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)" }}>
              {isUk ? stage.distSubUk : stage.distSubEn}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 14, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ЕКСЦЕНТРИСИТЕТ ОРБІТИ" : "ORBITAL ECCENTRICITY"}
            </span>
            <span style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-cyan)", display: "block", marginTop: 4 }}>
              {stage.ecc}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {isUk ? stage.eccSubUk : stage.eccSubEn}
            </span>
          </div>

          <div style={{ background: "var(--panel)", padding: 14, borderRadius: 14, border: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
              {isUk ? "ОРБІТАЛЬНИЙ ПЕРІОД" : "ORBITAL PERIOD"}
            </span>
            <span style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
              {isUk ? stage.periodUk : stage.periodEn}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--teal)" }}>
              {isUk ? stage.periodSubUk : stage.periodSubEn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
