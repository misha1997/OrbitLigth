import useMissionActivity from "../../hooks/useMissionActivity";
import { missionText } from "../../lib/missionText";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function ChandraOrbitSimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [activePhase, setActivePhase] = useState("all"); // 'all' | 'apogee' | 'perigee'
  const [telemetry, setTelemetry] = useState({
    altitudeKm: 139000,
    velocityKmh: 4100,
    phase: "apogee",
    radiationLevel: "LOW (OUTSIDE BELTS)",
    observingActive: true,
  });

  const angleRef = useRef(0);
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
      const cx = width * 0.62;
      const cy = height * 0.5;

      // Ellipse geometry:
      // a = semi-major axis, b = semi-minor axis, c = linear eccentricity
      const a = Math.min(width * 0.3, height * 0.48 / 0.6);
      const e = 0.8; // Chandra eccentricity ~ 0.80
      const b = a * Math.sqrt(1 - e * e);
      const c = a * e;
      const centerEllipseX = cx - c; // focus at (cx, cy) where Earth sits

      if (motionActive) {
        // Keplerian angular velocity approximation: dθ/dt ~ 1 / r^2
        // r = a(1 - e^2) / (1 + e*cos(theta))
        const theta = angleRef.current;
        const rNorm = (1 - e * e) / (1 + e * Math.cos(theta));
        const omega = (0.35 * orbitSpeed) / (rNorm * rNorm);
        angleRef.current = (angleRef.current + omega * dt) % (2 * Math.PI);
      }

      const curTheta = angleRef.current;
      const curR = (a * (1 - e * e)) / (1 + e * Math.cos(curTheta));
      const satX = cx + curR * Math.cos(curTheta);
      const satY = cy + curR * Math.sin(curTheta);

      // Calculate simulated telemetry
      const rRatio = curR / a;
      const altKm = Math.round(10000 + (139000 - 10000) * (rRatio - (1 - e)) / (2 * e));
      // Velocity inversely proportional to distance (approx 1.2 km/s at apogee up to 9.8 km/s at perigee)
      const velKmh = Math.round(Math.sqrt(398600.4418 * (2 / (altKm + 6371) - 1 / 80871)) * 3600);
      const inBelts = altKm < 30000;

      if (time - lastTelemetry >= 250 || !motionActive) {
        lastTelemetry = time;
        setTelemetry({
          altitudeKm: altKm,
          velocityKmh: velKmh,
          phase: inBelts ? "perigee" : "apogee",
          radiationLevel: inBelts ? "CRITICAL (BELTS TRANSIT)" : "NOMINAL (SAFE)",
          observingActive: !inBelts,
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

      // 1. Draw Van Allen Radiation Belts centered on Earth (cx, cy)
      // Outer electron belt: 13,000 - 25,000 km (~35 - 55 px radius)
      ctx.save();
      const outerBeltGrad = ctx.createRadialGradient(cx, cy, 25, cx, cy, 60);
      outerBeltGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
      outerBeltGrad.addColorStop(0.5, "rgba(168, 85, 247, 0.22)");
      outerBeltGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = outerBeltGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fill();

      // Inner proton belt: 1,000 - 6,000 km (~16 - 28 px radius)
      const innerBeltGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 30);
      innerBeltGrad.addColorStop(0, "rgba(245, 158, 11, 0)");
      innerBeltGrad.addColorStop(0.6, "rgba(245, 158, 11, 0.35)");
      innerBeltGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = innerBeltGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Draw Chandra Orbit Ellipse
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Highlight Observing Arc (outside radiation belts, theta from ~ 45 deg to 315 deg)
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, 0.5, Math.PI * 2 - 0.5);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Highlight Radiation Belt Crossing Arc (near perigee, red/orange)
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerEllipseX, cy, a, b, 0, Math.PI * 2 - 0.5, 0.5);
      ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();

      // Apogee marker (at rightmost point: centerEllipseX + a)
      const apoX = centerEllipseX - a;
      ctx.fillStyle = "rgba(56, 189, 248, 0.6)";
      ctx.beginPath();
      ctx.arc(apoX, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "10px monospace";
      ctx.fillStyle = "var(--chandra-accent, #38bdf8)";
      ctx.fillText(isUk ? "АПОГЕЙ: 139 000 км" : "APOGEE: 139,000 km", apoX - 60, cy - 12);
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.fillText(isUk ? "55 год спостережень" : "55h Observing Window", apoX - 60, cy + 18);

      // Perigee marker (at leftmost point: centerEllipseX - a)
      const periX = centerEllipseX + a;
      ctx.fillStyle = "rgba(239, 68, 68, 0.8)";
      ctx.beginPath();
      ctx.arc(periX, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.fillText(isUk ? "ПЕРИГЕЙ: 10 000 км" : "PERIGEE: 10,000 km", periX - 100, cy - 12);
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.fillText(isUk ? "Детектори вимкнені" : "Detectors Safed", periX - 100, cy + 18);

      // Earth at Focus (cx, cy)
      ctx.save();
      const earthGrad = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 14);
      earthGrad.addColorStop(0, "#60a5fa");
      earthGrad.addColorStop(0.7, "#1d4ed8");
      earthGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(147, 197, 253, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Earth label
      ctx.font = "11px monospace";
      ctx.fillStyle = "#fff";
      ctx.fillText(isUk ? "ЗЕМЛЯ" : "EARTH", cx - 20, cy + 30);
      ctx.restore();

      // 3. Draw Chandra Satellite at (satX, satY)
      ctx.save();
      // Orbit trail line to Earth
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(satX, satY);
      ctx.strokeStyle = inBelts ? "rgba(239, 68, 68, 0.25)" : "rgba(56, 189, 248, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Satellite glow
      const satGrad = ctx.createRadialGradient(satX, satY, 2, satX, satY, 14);
      satGrad.addColorStop(0, inBelts ? "#ef4444" : "#38bdf8");
      satGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = satGrad;
      ctx.beginPath();
      ctx.arc(satX, satY, 14, 0, Math.PI * 2);
      ctx.fill();

      // Satellite body
      ctx.fillStyle = inBelts ? "#ef4444" : "#ffffff";
      ctx.beginPath();
      ctx.arc(satX, satY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Solar panels (tiny perpendicular bar)
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(satX - 8, satY - 5);
      ctx.lineTo(satX + 8, satY + 5);
      ctx.stroke();

      // Satellite label
      ctx.font = "bold 10.5px monospace";
      ctx.fillStyle = inBelts ? "#ef4444" : "#38bdf8";
      ctx.fillText("CHANDRA", satX + 12, satY - 6);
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
      angleRef.current = Math.PI; // rightmost point
    } else if (phase === "perigee") {
      angleRef.current = Math.PI; // leftmost point
    }
  };

  return (
    <div className="chandra-wrap">
      {/* Section Header */}
      <div className="chandra-section-head mission-section-head">
        <div className="chandra-badge chandra-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
          <span className="chandra-dot pulse cyan" />
          <span>{missionText(isUk ? "КЕПЛЕРІВСЬКА ОРБІТАЛЬНА ДИНАМІКА // РОЗДІЛ 02" : "KEPLERIAN ORBIT DYNAMICS // SECTION 02", isUk)}</span>
        </div>
        <h2 className="chandra-section-title mission-section-title">
          {missionText(isUk ? "64-Годинна Еліптична Орбіта (HEO) та Радіаційні Пояси" : "64-Hour High-Earth Orbit (HEO) & Radiation Belts", isUk)}
        </h2>
        <p className="chandra-section-sub mission-section-description">
          {missionText(isUk
            ? "Chandra обертається унікальною високоеліптичною орбітою з апогеєм ~139 000 км — понад третина відстані до Місяця. Це дозволяє обсерваторії проводити 85% часу поза радіаційними поясами Ван Аллена для безперервного спостереження найтьмяніших рентгенівських джерел до 55 годин поспіль."
            : "Chandra traverses a highly eccentric 64-hour orbit reaching an apogee of ~139,000 km — over one-third of the distance to the Moon. This places the observatory outside Earth's Van Allen radiation belts for 85% of each orbit, enabling uninterrupted ultra-deep X-ray exposures up to 55 continuous hours.", isUk)}
        </p>
      </div>

      {/* Orbit Canvas Container */}
      <div
        className="chandra-glass-panel mission-panel"
        style={{
          padding: 20,
          position: "relative",
          overflow: "hidden",
          marginBottom: 20,
        }}
      >
        {/* Top interactive control bar */}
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
              className={`chandra-preset-btn ${activePhase === "all" ? "active" : ""}`}
              onClick={() => jumpToPhase("all")}
            >
              {missionText(isUk ? "Повний оберт (64 год)" : "Full Orbit (64h)", isUk)}
            </button>
            <button
              type="button"
              className={`chandra-preset-btn ${activePhase === "apogee" ? "active" : ""}`}
              onClick={() => jumpToPhase("apogee")}
            >
              {missionText(isUk ? "Апогей (Вікно 55 год)" : "Apogee (55h Window)", isUk)}
            </button>
            <button
              type="button"
              className={`chandra-preset-btn ${activePhase === "perigee" ? "active" : ""}`}
              onClick={() => jumpToPhase("perigee")}
            >
              {missionText(isUk ? "Перигей (Пояси Ван Аллена)" : "Perigee (Radiation Belts)", isUk)}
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
                  color: "var(--chandra-accent)",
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
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            borderRadius: 8,
            background: "#080913",
          }}
        />

        {/* Legend */}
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
            <span style={{ width: 12, height: 3, background: "#38bdf8", display: "inline-block" }} />
            <span>{missionText(isUk ? "Траєкторія спостережень (85% орбіти)" : "Science Observing Arc (85%)", isUk)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 3, background: "#ef4444", display: "inline-block" }} />
            <span>{missionText(isUk ? "Транзит крізь радіаційні пояси" : "Radiation Belt Passage", isUk)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(168, 85, 247, 0.6)", display: "inline-block" }} />
            <span>{missionText(isUk ? "Зовнішній електронний пояс" : "Outer Electron Belt", isUk)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(245, 158, 11, 0.6)", display: "inline-block" }} />
            <span>{missionText(isUk ? "Внутрішній протонний пояс" : "Inner Proton Belt", isUk)}</span>
          </div>
        </div>
      </div>

      {/* Real-time Telemetry Status Cards (Matching Design System) */}
      <div className="mission-grid"
        style={{
          display: "grid",
          "--mission-columns": "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
        }}
      >
        <div className="chandra-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Поточна висота" : "Current Altitude", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--text)", marginTop: 4 }}>
            {missionText(telemetry.altitudeKm.toLocaleString(), isUk)} <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--chandra-accent)" }}>km</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--chandra-teal)", marginTop: 4 }}>
            {missionText(isUk ? "Апогей: 139 000 км · Перигей: 10 000 км" : "Apogee: 139,000 km · Perigee: 10,000 km", isUk)}
          </div>
        </div>

        <div className="chandra-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Орбітальна швидкість" : "Orbital Velocity", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--chandra-accent)", marginTop: 4 }}>
            {missionText(telemetry.velocityKmh.toLocaleString(), isUk)} <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>km/h</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>
            {missionText(isUk ? "Кеплерівське прискорення в перигеї" : "Keplerian periapsis speed-up", isUk)}
          </div>
        </div>

        <div className="chandra-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Радіаційне середовище" : "Radiation Environment", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: telemetry.observingActive ? "var(--chandra-teal)" : "var(--coral)", marginTop: 6 }}>
            {missionText(telemetry.radiationLevel, isUk)}
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
            {missionText(telemetry.observingActive
              ? (isUk ? "Фоновий шум: мінімальний (Чистий космос)" : "Background noise: Minimal (Deep space)")
              : (isUk ? "Детектори в безпечному стані" : "Detectors in safe stowed state"), isUk)}
          </div>
        </div>

        <div className="chandra-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Ефективність спостережень" : "Observing Efficiency", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--gold)", marginTop: 4 }}>
            85% <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>/ 64.2 hr</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--chandra-teal)", marginTop: 4 }}>
            {missionText(isUk ? "55 год безперервної експозиції" : "55 hours continuous single-target dwell", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
