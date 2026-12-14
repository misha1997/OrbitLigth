import { missionText } from "../../lib/missionText";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const ORBIT_MODES = {
  orbital: {
    titleUk: "Орбітальний режим навколо Меркурія (MOI · 18 березня 2011)",
    titleEn: "Mercury Orbit Insertion (MOI · March 18, 2011)",
    periodUk: "12 годин (згодом скорочено до 8 годин)",
    periodEn: "12 hours (later trimmed to 8 hours)",
    speedUk: "2.1 – 4.2 км/с (у перицентрі)",
    speedEn: "2.1 – 4.2 km/s (at periapsis)",
    altUk: "200 км (перицентр) / 15 193 км (апоцентр)",
    altEn: "200 km (periapsis) / 15,193 km (apoapsis)",
    eccUk: "e = 0.74 · Нахил: 82.5° (полярний)",
    eccEn: "e = 0.74 · Inclination: 82.5° (polar)",
    descUk:
      "MESSENGER став першим в історії штучним супутником Меркурія. Високоеліптична полярна орбіта була обрана спеціально: апарат проводив над поверхнею лише 30 хвилин за виток, щоб встигнути остигнути в холодному далекому апоцентрі від відбитого інфрачервоного тепла розпеченої денної півкулі планети (+430 °C).",
    descEn:
      "MESSENGER made history as the very first artificial satellite of Mercury. Its highly elliptical polar orbit was strategically engineered: the craft skimmed close to the surface for merely 30 minutes per revolution, spending the remaining time cooling off in deep space from the blistering infrared heat (+430 °C) radiating from Mercury's dayside.",
  },
  flybys: {
    titleUk: "6 Гравітаційних маневрів (Земля, 2× Венера, 3× Меркурій)",
    titleEn: "6 Planetary Gravity Assists (Earth, 2× Venus, 3× Mercury)",
    periodUk: "6.6 років подорожі у внутрішній системі",
    periodEn: "6.6 years interplanetary cruise",
    speedUk: "Зміна ΔV: понад 7.9 км/с за рахунок планет",
    speedEn: "Total ΔV assist: over 7.9 km/s from planets",
    altUk: "Найближчий проліт: 200 км над Меркурієм",
    altEn: "Closest pass: 200 km above Mercury",
    eccUk: "Синхронізація орбіти 1:1, 2:3, 3:4",
    eccEn: "Resonant phasing: 1:1, 2:3, 3:4 orbits",
    descUk:
      "Прямий вихід на орбіту Меркурія вимагав би більше палива, ніж важив сам апарат. Геніальна балістична траєкторія включала 1 проліт Землі (2005), 2 прольоти Венери (2006, 2007) та 3 прольоти Меркурія (2008, 2009), повільно загальмувавши зонд у глибокому гравітаційному колодязі Сонця.",
    descEn:
      "Direct injection into Mercury orbit would have required more propellant than the spacecraft's total mass. The trajectory utilized 1 Earth flyby (2005), 2 Venus flybys (2006, 2007), and 3 Mercury flybys (2008, 2009), shaving orbital velocity and dropping aphelion step by step into the Sun's deep gravity well.",
  },
  lowalt: {
    titleUk: "Низьковисотна кампанія та Фінальний удар (Квітень 2015)",
    titleEn: "Low-Altitude Campaign & Final Impact (April 2015)",
    periodUk: "8 годин на орбіту",
    periodEn: "8 hours per orbit",
    speedUk: "3.91 км/с (швидкість зіткнення)",
    speedEn: "3.91 km/s (impact velocity)",
    altUk: "5 – 15 км над хребтами і кратерами",
    altEn: "5 – 15 km above ridges and craters",
    eccUk: "Завершення місії після 4 105 витків",
    eccEn: "Mission end after 4,105 orbits",
    descUk:
      "На фінальній стадії розширеної місії, коли запаси гелію та гідразину вичерпалися, інженери дозволили перицентру опуститися до неймовірних 5–15 км. Магнітометр та нейтронний спектрометр зібрали наддетальні дані про поклади водяного льоду в кратері Прокоф'єв, перш ніж апарат створив новий 16-метровий кратер 30 квітня 2015 року.",
    descEn:
      "During the final extended mission with hydrazine depleted, engineers lowered the periapsis to an astonishing 5–15 km altitude. The magnetometer and neutron spectrometers gathered unprecedented resolution data over polar ice in Prokofiev crater before the probe impacted at 3.91 km/s on April 30, 2015, excavating a new 16-meter crater.",
  },
};

export default function MessengerTrajectorySimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeMode, setActiveMode] = useState("orbital");
  const [isPlaying, setIsPlaying] = useState(true);
  const [showDipole, setShowDipole] = useState(true);
  const [showColdTraps, setShowColdTraps] = useState(true);
  const [orbitAngle, setOrbitAngle] = useState(0);

  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setOrbitAngle((prev) => (prev + 0.02) % (Math.PI * 2));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2 + 30;

    ctx.clearRect(0, 0, width, height);

    // Deep space backdrop grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Solar Illumination Direction (From top-left)
    const sunAngle = -Math.PI / 4;
    const gradSun = ctx.createLinearGradient(
      cx + Math.cos(sunAngle) * 200,
      cy + Math.sin(sunAngle) * 200,
      cx,
      cy
    );
    gradSun.addColorStop(0, "rgba(245, 158, 11, 0.15)");
    gradSun.addColorStop(1, "rgba(245, 158, 11, 0)");
    ctx.fillStyle = gradSun;
    ctx.beginPath();
    ctx.arc(cx, cy, 220, 0, Math.PI * 2);
    ctx.fill();

    // Planet Mercury Body
    const rMercury = 65;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rMercury, 0, Math.PI * 2);
    ctx.clip();

    // Night/Day shadow
    const planetGrad = ctx.createRadialGradient(
      cx - 20,
      cy - 20,
      10,
      cx + 25,
      cy + 25,
      rMercury + 10
    );
    planetGrad.addColorStop(0, "#cbd5e1");
    planetGrad.addColorStop(0.5, "#64748b");
    planetGrad.addColorStop(0.85, "#1e293b");
    planetGrad.addColorStop(1, "#090d16");
    ctx.fillStyle = planetGrad;
    ctx.fillRect(cx - rMercury, cy - rMercury, rMercury * 2, rMercury * 2);

    // Caloris Basin crater feature
    ctx.fillStyle = "rgba(30, 41, 59, 0.7)";
    ctx.beginPath();
    ctx.arc(cx - 15, cy - 10, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Impact craters texture
    const craters = [
      { x: cx + 18, y: cy + 15, r: 9 },
      { x: cx - 35, y: cy + 18, r: 7 },
      { x: cx + 25, y: cy - 25, r: 8 },
      { x: cx - 10, y: cy + 32, r: 12 },
    ];
    craters.forEach((c) => {
      ctx.fillStyle = "rgba(15, 23, 42, 0.6)";
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.stroke();
    });

    ctx.restore();

    // Mercury North Pole Cold Traps (Ice deposits in craters)
    if (showColdTraps) {
      ctx.save();
      ctx.fillStyle = "rgba(34, 211, 238, 0.85)";
      ctx.shadowColor = "rgba(34, 211, 238, 0.9)";
      ctx.shadowBlur = 8;
      // North pole craters Prokofiev, Kandinsky
      ctx.beginPath();
      ctx.arc(cx - 2, cy - rMercury + 7, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 8, cy - rMercury + 9, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(isUk ? "ПОЛЯРНИЙ ЛІД (КРАТЕР ПРОКОФ'ЄВ)" : "POLAR ICE (PROKOFIEV)", cx + 18, cy - rMercury + 8);
      ctx.restore();
    }

    // Offset Magnetic Dipole (+484 km northwards, Mercury unique quirk)
    if (showDipole) {
      ctx.save();
      const dipoleY = cy - 22; // shifted north
      ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Magnetic field lines loops
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.ellipse(cx + dir * 55, dipoleY, 55, 95, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Dipole axis
      ctx.strokeStyle = "rgba(245, 158, 11, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, dipoleY - 75);
      ctx.lineTo(cx, dipoleY + 75);
      ctx.stroke();

      // Dipole center marker
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(cx, dipoleY, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.fillText(isUk ? "ЗСУВ МАГНІТНОГО ДИПОЛЯ (+484 км ПН)" : "MAGNETIC DIPOLE OFFSET (+484 km N)", cx + 10, dipoleY - 4);
      ctx.restore();
    }

    // Orbit ellipse definition
    // For MESSENGER, eccentric polar orbit: periapsis is close to north pole, apoapsis far to south
    let a, b, ellipseCenterY;
    if (activeMode === "orbital") {
      a = 150; // semi-major
      b = 85;  // semi-minor
      ellipseCenterY = cy + 50; // shift so periapsis is at North ~cy - rMercury - 15
    } else if (activeMode === "lowalt") {
      a = 120;
      b = 75;
      ellipseCenterY = cy + 42;
    } else {
      // Flyby hyperbolic arc
      a = 175;
      b = 100;
      ellipseCenterY = cy + 10;
    }

    // Draw Orbit Line
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash(activeMode === "flybys" ? [6, 4] : []);
    ctx.beginPath();
    ctx.ellipse(cx, ellipseCenterY, b, a, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Periapsis & Apoapsis Markers
    const periY = ellipseCenterY - a;
    const apoY = ellipseCenterY + a;

    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(cx, periY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "9px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(
      activeMode === "lowalt"
        ? (isUk ? "ПЕРИЦЕНТР: 15 км" : "PERIAPSIS: 15 km")
        : (isUk ? "ПЕРИЦЕНТР: 200 км (Північ)" : "PERIAPSIS: 200 km (North)"),
      cx + 10,
      periY + 3
    );

    ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
    ctx.beginPath();
    ctx.arc(cx, apoY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(isUk ? "АПОЦЕНТР: 15 193 км" : "APOAPSIS: 15,193 km", cx + 10, apoY - 2);

    // Spacecraft Position on Ellipse
    const probeX = cx + b * Math.sin(orbitAngle);
    const probeY = ellipseCenterY - a * Math.cos(orbitAngle);

    // Spacecraft body & sunshade representation
    ctx.save();
    ctx.translate(probeX, probeY);

    // Glowing halo
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 16);
    halo.addColorStop(0, "rgba(56, 189, 248, 0.8)");
    halo.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    // Probe bus
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-3, -3, 6, 6);

    // Ceramic sunshield facing Sun (pointing up-left)
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-7, -7);
    ctx.lineTo(7, -7);
    ctx.stroke();

    // Solar panels
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(-11, -1.5, 6, 3);
    ctx.fillRect(5, -1.5, 6, 3);

    // Laser Altimeter MLA green beam firing down towards Mercury if near periapsis
    const distToCenter = Math.hypot(probeX - cx, probeY - cy);
    if (distToCenter < rMercury + 60 && probeY < cy) {
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.lineTo(cx - probeX, cy - probeY);
      ctx.stroke();
    }

    ctx.restore();

    // Craft Callout
    ctx.font = "bold 10px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "#fff";
    ctx.fillText("MESSENGER", probeX + 16, probeY - 6);

    // Calculate dynamic telemetry
    const currentAlt = Math.round(
      Math.max(15, ((distToCenter - rMercury) / a) * 15000)
    );
    const currentSpeed = (
      2.1 + (1 - Math.min(1, currentAlt / 15000)) * 2.1
    ).toFixed(2);

    ctx.font = "9px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(`h: ${currentAlt.toLocaleString()} km · v: ${currentSpeed} km/s`, probeX + 16, probeY + 8);

  }, [orbitAngle, activeMode, showDipole, showColdTraps, isUk]);

  const mode = ORBIT_MODES[activeMode];

  return (
    <div className="msgr-wrap">
      {/* Section Header */}
      <div className="msgr-section-head mission-section-head">
        <div className="msgr-badge msgr-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="msgr-dot pulse accent" />
          <span>{missionText(isUk ? "КЕПЛЕРІВСЬКА ПОЛЯРНА ДИНАМІКА // РОЗДІЛ 02" : "KEPLERIAN POLAR DYNAMICS // SECTION 02", isUk)}</span>
        </div>
        <h2 className="msgr-section-title mission-section-title">
          {missionText(isUk ? "Орбітальна Траєкторія та Гравітаційне Гальмування" : "Orbital Trajectory & Gravity Resonances", isUk)}
        </h2>
        <p className="msgr-section-sub mission-section-description">
          {missionText(isUk
            ? "Унікальна високоеліптична полярна орбіта з нахилом 82.5° дозволила захистити апарат від теплового випромінювання поверхні (+430 °C) та виконати повне лазерне картографування північних полярних кратерів."
            : "A unique 82.5° high-eccentricity polar orbit protected payload avionics from blistering dayside IR re-radiation (+430 °C) while laser-profiling northern polar deep shadow craters.", isUk)}
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {Object.keys(ORBIT_MODES).map((key) => {
          const active = activeMode === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveMode(key)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                fontWeight: 600,
                padding: "8px 16px",
                borderRadius: 8,
                border: active ? "1px solid var(--msgr-accent)" : "1px solid var(--border)",
                background: active ? "rgba(56, 189, 248, 0.15)" : "rgba(18, 20, 42, 0.6)",
                color: active ? "#fff" : "var(--text-dim)",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {missionText(key === "orbital" ? (isUk ? "Орбіта MOI" : "MOI Orbit") : key === "flybys" ? (isUk ? "6 Маневрів" : "6 Flybys") : (isUk ? "Фінал та Удар" : "Low Altitude & Impact"), isUk)}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Interactive Canvas + Telemetry Console */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "start" }}>
        {/* Left: Canvas Simulator */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 16, position: "relative" }}>
          {/* Canvas Controls Overlay */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 12,
              paddingBottom: 10,
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="msgr-btn-secondary mission-btn-secondary"
                style={{ padding: "6px 12px", fontSize: 11 }}
              >
                {missionText(isPlaying ? (isUk ? "Пауза ⏸" : "Pause ⏸") : (isUk ? "Пуск ▶" : "Play ▶"), isUk)}
              </button>
              <button
                type="button"
                onClick={() => setShowColdTraps(!showColdTraps)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: showColdTraps ? "rgba(34, 211, 238, 0.15)" : "transparent",
                  color: showColdTraps ? "#22d3ee" : "var(--text-dim)",
                  cursor: "pointer",
                }}
              >
                {missionText(isUk ? "Полярний лід" : "Polar Ice", isUk)}
              </button>
              <button
                type="button"
                onClick={() => setShowDipole(!showDipole)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: showDipole ? "rgba(245, 158, 11, 0.15)" : "transparent",
                  color: showDipole ? "#f59e0b" : "var(--text-dim)",
                  cursor: "pointer",
                }}
              >
                {missionText(isUk ? "Диполь (+484 км)" : "Offset Dipole", isUk)}
              </button>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {missionText(isUk ? "МАСШТАБ: 1:12 000" : "SCALE: 1:12,000", isUk)}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            width={620}
            height={440}
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 8, background: "#050711" }}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
              {missionText(isUk ? "● Зелений промінь — лазерний альтиметр MLA" : "● Green ray denotes Mercury Laser Altimeter (MLA)", isUk)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-accent)" }}>
              JHU/APL ORBIT MODEL
            </span>
          </div>
        </div>

        {/* Right: Technical Specification Panel */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="msgr-dot pulse gold" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--msgr-gold)", fontWeight: 700 }}>
              {missionText(isUk ? mode.eccUk : mode.eccEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#fff", margin: "0 0 14px" }}>
            {missionText(isUk ? mode.titleUk : mode.titleEn, isUk)}
          </h3>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 20px" }}>
            {missionText(isUk ? mode.descUk : mode.descEn, isUk)}
          </p>

          <div style={{ display: "grid", gap: 10 }}>
            {[
              [isUk ? "Орбітальний період" : "Orbital Period", isUk ? mode.periodUk : mode.periodEn],
              [isUk ? "Орбітальна швидкість" : "Orbital Velocity", isUk ? mode.speedUk : mode.speedEn],
              [isUk ? "Діапазон висот" : "Altitude Range", isUk ? mode.altUk : mode.altEn],
              [isUk ? "Сонячне випромінювання" : "Solar Irradiance", "9 126 W/m² (11× сонячної Землі)"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: 8,
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>{missionText(k, isUk)}</span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#fff" }}>{missionText(v, isUk)}</strong>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "12px 14px",
              background: "rgba(56, 189, 248, 0.05)",
              border: "1px solid rgba(56, 189, 248, 0.2)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--msgr-accent)" }}>{missionText(isUk ? "Фізичний факт: " : "Physics Insight: ", isUk)}</strong>
            {missionText(isUk
              ? "Через припливне блокування Меркурій робить рівно 3 оберти навколо своєї осі за 2 оберти навколо Сонця (спін-орбітальний резонанс 3:2). Один сонячний день на планеті триває 176 земних діб!"
              : "Due to gravitational tidal locking, Mercury rotates exactly 3 times on its axis for every 2 revolutions around the Sun (a 3:2 spin-orbit resonance). One solar day lasts 176 Earth days!", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
