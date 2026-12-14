import useMissionActivity from "../../hooks/useMissionActivity";
import { missionText } from "../../lib/missionText";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function TessOrbitSimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [activePhase, setActivePhase] = useState("all");
  const [telemetry, setTelemetry] = useState({
    altitudeKm: 373000,
    velocityKmh: 4200,
    phase: "apogee",
    downlinkActive: false,
    sectorStatus: "SECTOR OBSERVING (13.7d)",
  });

  const angleRef = useRef(Math.PI);
  const moonAngleRef = useRef(Math.PI / 2); // 90 degrees out of phase
  const animFrameRef = useRef(null);

  const motionActive = useMissionActivity(canvasRef, isPlaying);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTime = performance.now();
    let lastTelemetry = -Infinity;

    const render = (time) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const width = canvas.width;
      const height = canvas.height;
      const cx = width * 0.5;
      const cy = height * 0.5;

      // Orbit Geometry
      // Semi-major axis of TESS orbit ~ a = 240,000 km
      // Lunar orbit radius ~ 384,400 km
      const scale = Math.min((width - 180) / 2, (height - 100) / 2) / 384400;
      const moonR = 384000 * scale; // pixels
      const aKm = (108000 + 373000) / 2 + 6371;
      const a = aKm * scale;
      const e = (373000 - 108000) / (2 * aKm); // eccentricity of TESS orbit
      const b = a * Math.sqrt(1 - e * e);
      const c = a * e;
      const centerEllipseX = cx - c; // focus at Earth (cx, cy)

      if (motionActive) {
        // TESS Keplerian speed: faster at perigee, slower at apogee
        const theta = angleRef.current;
        const rNorm = (1 - e * e) / (1 + e * Math.cos(theta));
        const omega = (0.28 * orbitSpeed * Math.sqrt(1 - e * e)) / (rNorm * rNorm);
        angleRef.current = (angleRef.current + omega * dt) % (2 * Math.PI);

        // Moon moves at exactly half TESS's orbital frequency (2:1 resonance)
        const moonOmega = 0.14 * orbitSpeed * dt;
        moonAngleRef.current = (moonAngleRef.current + moonOmega) % (2 * Math.PI);
      }

      const curTheta = angleRef.current;
      const curR = (a * (1 - e * e)) / (1 + e * Math.cos(curTheta));
      const satX = cx + curR * Math.cos(curTheta);
      const satY = cy + curR * Math.sin(curTheta);

      // Moon position in circular orbit around Earth
      const moonX = cx + moonR * Math.cos(moonAngleRef.current);
      const moonY = cy + moonR * Math.sin(moonAngleRef.current);

      // Telemetry calculation
      const altKm = Math.round(curR / scale - 6371);
      const velKmh = Math.round(Math.sqrt(398600.4418 * (2 / (curR / scale) - 1 / aKm)) * 3600);
      const isPerigeeDownlink = altKm < 135000;

      if (time - lastTelemetry >= 250 || !motionActive) {
        lastTelemetry = time;
        setTelemetry({
          altitudeKm: altKm,
          velocityKmh: velKmh,
          phase: isPerigeeDownlink ? "perigee" : "apogee",
          downlinkActive: isPerigeeDownlink,
          sectorStatus: isPerigeeDownlink
            ? (isUk ? "СКИДАННЯ ДАНИХ (100 Mbps Ka-Band)" : "DOWNLINK BUFFER DUMP (100 Mbps)")
            : (isUk ? "НЕПЕРЕРВНА ЗЙОМКА (20s/2m)" : "SCIENCE OBSERVING RUN (20s/2m)"),
        });
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Deep space grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 1. Lunar Orbit Circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, moonR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Moon Body
      ctx.save();
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.arc(moonX, moonY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "10px monospace";
      ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
      ctx.fillText(isUk ? "МІСЯЦЬ (27.4 дні)" : "MOON (27.4 d)", moonX + 10, moonY - 4);
      ctx.restore();

      // 2. Geosynchronous Orbit Circle (35,786 km) to show scale
      const geoR = 35786 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, geoR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = "9px monospace";
      ctx.fillStyle = "rgba(245, 158, 11, 0.5)";
      ctx.fillText("GEO (35 786 km)", cx - geoR - 40, cy - geoR - 4);

      // 3. TESS Orbit Ellipse
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Highlight Science Observing Arc (outside perigee window)
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, 0.45, Math.PI * 2 - 0.45);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.85)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Highlight Perigee Downlink Arc (near Earth, cyan/blue)
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, Math.PI * 2 - 0.45, 0.45);
      ctx.strokeStyle = "rgba(6, 182, 212, 0.95)";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();

      // Apogee Annotation
      const apoX = centerEllipseX - a;
      ctx.fillStyle = "var(--tess-accent)";
      ctx.beginPath();
      ctx.arc(apoX, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "10px monospace";
      ctx.fillStyle = "var(--tess-accent)";
      ctx.fillText(isUk ? "АПОГЕЙ: 373 000 км" : "APOGEE: 373,000 km", apoX - 50, cy - 12);
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.fillText(isUk ? "90° до Місяця (Стабільність)" : "90° to Moon (Stable)", apoX - 50, cy + 18);

      // Perigee Annotation
      const periX = centerEllipseX + a;
      ctx.fillStyle = "#06b6d4";
      ctx.beginPath();
      ctx.arc(periX, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#06b6d4";
      ctx.fillText(isUk ? "ПЕРИГЕЙ: 108 000 км" : "PERIGEE: 108,000 km", periX - 90, cy - 12);
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.fillText(isUk ? "Скидання 1.3 TB / 100 Mbps" : "1.3 TB Dump / 100 Mbps", periX - 90, cy + 18);

      // Earth at Focus (cx, cy)
      ctx.save();
      const earthGrad = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 14);
      earthGrad.addColorStop(0, "#38bdf8");
      earthGrad.addColorStop(0.7, "#1d4ed8");
      earthGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(147, 197, 253, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.font = "11px monospace";
      ctx.fillStyle = "#fff";
      ctx.fillText(isUk ? "ЗЕМЛЯ" : "EARTH", cx - 20, cy + 28);
      ctx.restore();

      // 4. Draw TESS Spacecraft at (satX, satY)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(satX, satY);
      ctx.strokeStyle = isPerigeeDownlink ? "rgba(6, 182, 212, 0.4)" : "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Satellite glow
      const satGrad = ctx.createRadialGradient(satX, satY, 2, satX, satY, 14);
      satGrad.addColorStop(0, isPerigeeDownlink ? "#06b6d4" : "#10b981");
      satGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = satGrad;
      ctx.beginPath();
      ctx.arc(satX, satY, 14, 0, Math.PI * 2);
      ctx.fill();

      // Satellite body
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(satX, satY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Solar panels (perpendicular bar)
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(satX - 7, satY - 5);
      ctx.lineTo(satX + 7, satY + 5);
      ctx.stroke();

      // Satellite label
      ctx.font = "bold 10.5px monospace";
      ctx.fillStyle = isPerigeeDownlink ? "#06b6d4" : "#10b981";
      ctx.fillText("TESS", satX + 12, satY - 6);
      ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
      ctx.font = "9.5px monospace";
      ctx.fillText(`${altKm.toLocaleString()} km`, satX + 12, satY + 8);
      ctx.restore();

      if (motionActive) animFrameRef.current = requestAnimationFrame(render);
    };

    render(performance.now());
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [motionActive, orbitSpeed, isUk, activePhase]);

  const jumpToPhase = (phase) => {
    setActivePhase(phase);
    if (phase === "apogee") {
      angleRef.current = Math.PI;
    } else if (phase === "perigee") {
      angleRef.current = 0;
    }
  };

  return (
    <div className="tess-wrap">
      {/* Section Header */}
      <div className="tess-section-head mission-section-head">
        <div className="tess-badge tess-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="tess-dot pulse gold" />
          <span>{missionText(isUk ? "ОРБІТАЛЬНА МЕХАНІКА P/2 // РОЗДІЛ 04" : "P/2 LUNAR RESONANT ORBIT // SECTION 04", isUk)}</span>
        </div>
        <h2 className="tess-section-title mission-section-title">
          {missionText(isUk ? "Унікальний 2:1 Резонанс із Місяцем: Вічна Стабільність" : "2:1 Lunar Resonant Orbit: Perpetual Fuel-Free Stability", isUk)}
        </h2>
        <p className="tess-section-sub mission-section-description">
          {missionText(isUk
            ? "TESS обертається першою в історії астронавтики орбітою з резонансом P/2: період становить рівно 13.7 доби — рівно половину орбітального періоду Місяця. Апогей (373 000 км) синхронізований під кутом 90° до Місяця, що взаємно нейтралізує гравітаційні збурення і дозволяє обсерваторії функціонувати десятиліттями без палива."
            : "TESS flies the first-ever 2:1 lunar resonant P/2 orbit in history: a 13.7-day elliptical circuit completing exactly two laps for every single lunar orbit. Apogee sits 90° out of phase with the Moon, neutralizing gravitational perturbations and providing indefinite dynamic stability with zero station-keeping fuel.", isUk)}
        </p>
      </div>

      {/* Main Orbit Canvas Container */}
      <div className="tess-glass-panel mission-panel" style={{ padding: 20, marginBottom: 20, position: "relative" }}>
        {/* Control Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 16,
            borderBottom: "1px solid var(--border)",
            paddingBottom: 14,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className={`tess-preset-btn ${activePhase === "all" ? "active" : ""}`}
              onClick={() => jumpToPhase("all")}
            >
              {missionText(isUk ? "Повний цикл (13.7 доби)" : "Full 13.7d Cycle", isUk)}
            </button>
            <button
              type="button"
              className={`tess-preset-btn ${activePhase === "apogee" ? "active" : ""}`}
              onClick={() => jumpToPhase("apogee")}
            >
              {missionText(isUk ? "Апогей (Фотометрична зйомка)" : "Apogee (Science Imaging)", isUk)}
            </button>
            <button
              type="button"
              className={`tess-preset-btn ${activePhase === "perigee" ? "active" : ""}`}
              onClick={() => jumpToPhase("perigee")}
            >
              {missionText(isUk ? "Перигей (Скидання 100 Mbps)" : "Perigee (Ka-Band Dump)", isUk)}
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "var(--font-mono)", fontSize: 12 }}>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "6px 14px",
                color: "var(--text)",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
              }}
            >
              {missionText(isPlaying ? (isUk ? "⏸ Пауза" : "⏸ Pause") : (isUk ? "▶ Пуск" : "▶ Resume"), isUk)}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Швидкість:" : "Speed:", isUk)}</span>
              <button
                type="button"
                onClick={() => setOrbitSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  padding: "3px 8px",
                  color: "var(--tess-accent)",
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                }}
              >
                {missionText(orbitSpeed, isUk)}x
              </button>
            </div>
          </div>
        </div>

        {/* HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          width={980}
          height={420}
          style={{ width: "100%", height: "auto", display: "block", borderRadius: 8, background: "#080913" }}
        />

        {/* Canvas Legend */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--text-dim)",
            marginTop: 14,
            paddingTop: 12,
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 3, background: "var(--tess-accent)", display: "inline-block" }} />
            <span>{missionText(isUk ? "Фотометричний сектор (13.7 діб)" : "Science Observation Arc", isUk)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 3, background: "#06b6d4", display: "inline-block" }} />
            <span>{missionText(isUk ? "Вікно скидання даних Ka-діапазону (16 год)" : "Ka-Band 100 Mbps Downlink Window", isUk)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#cbd5e1", display: "inline-block" }} />
            <span>{missionText(isUk ? "Місяць (27.4 дні, 2:1 резонанс)" : "Moon (27.4d, 2:1 Resonance)", isUk)}</span>
          </div>
        </div>
      </div>

      {/* Orbit Metrics Grid */}
      <div className="mission-grid"
        style={{
          display: "grid",
          "--mission-columns": "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
        }}
      >
        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Поточна висота" : "Current Altitude", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--text)", marginTop: 4 }}>
            {missionText(telemetry.altitudeKm.toLocaleString(), isUk)} <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--tess-accent)" }}>km</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-teal)", marginTop: 4 }}>
            {missionText(isUk ? "Перигей: 108 000 км · Апогей: 373 000 км" : "Perigee: 108,000 km · Apogee: 373,000 km", isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Орбітальна швидкість" : "Orbital Velocity", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--tess-cyan)", marginTop: 4 }}>
            {missionText(telemetry.velocityKmh.toLocaleString(), isUk)} <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>km/h</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-gold)", marginTop: 4 }}>
            {missionText(isUk ? "Кеплерівське гальмування на апогеї" : "Keplerian apoapsis deceleration", isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Статус наукового циклу" : "Mission Operating State", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: telemetry.downlinkActive ? "var(--tess-cyan)" : "var(--tess-accent)", marginTop: 6 }}>
            {missionText(telemetry.sectorStatus, isUk)}
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
            {missionText(telemetry.downlinkActive
              ? (isUk ? "Скидання 1.3 ТБ сирих кадрів FFIs" : "1.3 TB Full-Frame Images dump")
              : (isUk ? "Експозиція сектору неба 24°×96°" : "Exposing 24°×96° sky sector"), isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Резонансна стабільність" : "Resonant Stability", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--tess-gold)", marginTop: 4 }}>
            20+ {missionText(isUk ? "Років" : "Years", isUk)}
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-teal)", marginTop: 4 }}>
            {missionText(isUk ? "0 кг палива на підтримання орбіти" : "Zero station-keeping fuel required", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
