import useMissionActivity from "../../hooks/useMissionActivity";
import { missionText } from "../../lib/missionText";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const ORBIT_MODES = {
  perijove: {
    titleUk: "Перийовій PJ: Занурення крізь полюси (4 200 км)",
    titleEn: "Perijove Dive: Polar Transit (4,200 km)",
    periodUk: "33 доби (після прольотів Іо, 2024)",
    periodEn: "33 days (after the 2024 Io flybys)",
    speedUk: "209 000 км/год (58 км/с)",
    speedEn: "209,000 km/h (58 km/s)",
    altUk: "4 200 км над хмарами",
    altEn: "4,200 km above clouds",
    radDoseUk: "Мінімальна (уникає тора)",
    radDoseEn: "Minimal (skirts belts)",
    descUk:
      "Орбіта з нахилом 90° дозволяє зонду пронизувати зазор між поверхнею Юпітера та смертельними внутрішніми радіаційними поясами. Занурюючись із півночі на південь за лічені години, Juno збирає дані про гравітаційне поле, магнітне динамо та атмосферні глибини.",
    descEn:
      "A 90° polar inclination enables Juno to shoot directly through the narrow gap between Jupiter's cloud tops and the lethal inner radiation belts. Diving north-to-south in hours, Juno maps gravitational harmonics, dynamo fields, and deep atmospheric composition.",
  },
  ganymede: {
    titleUk: "Проліт Ганімеда (PJ34 · 7 червня 2021)",
    titleEn: "Ganymede Close Flyby (PJ34 · June 7, 2021)",
    periodUk: "Зниження періоду з 53 до 43 діб",
    periodEn: "Period drop from 53 to 43 days",
    speedUk: "18.5 км/с відносно Ганімеда",
    speedEn: "18.5 km/s relative speed",
    altUk: "1 046 км над поверхнею",
    altEn: "1,046 km above surface",
    radDoseUk: "Хвилі магнітосфери Waves",
    radDoseEn: "Waves magnetosphere chorus",
    descUk:
      "Гравітаційний маневр біля найбільшого супутника Сонячної системи скоригував орбіту для розширеної місії. Прилад Waves записав звучання власної магнітосфери Ганімеда, а JunoCam зафіксувала борознисті тектонічні хребти льодяної кори.",
    descEn:
      "Gravity assist past the solar system's largest moon shortened Juno's orbital period for extended exploration. Instrument Waves recorded electromagnetic chorus inside Ganymede's unique dynamo-driven magnetosphere while JunoCam imaged fractured icy crusts.",
  },
  europa: {
    titleUk: "Проліт Європи (PJ45 · 29 вересня 2022)",
    titleEn: "Europa Close Encounter (PJ45 · Sept 29, 2022)",
    periodUk: "Зниження періоду з 43 до 38 діб",
    periodEn: "Period drop from 43 to 38 days",
    speedUk: "23.6 км/с відносно Європи",
    speedEn: "23.6 km/s relative speed",
    altUk: "352 км над крижаним панциром",
    altEn: "352 km above ice shell",
    radDoseUk: "Зондування MWR під лід",
    radDoseEn: "MWR subsurface ice sounding",
    descUk:
      "Зближення на відстань лише 352 км дозволило мікрохвильовому радіометру MWR вперше прозондувати товщину крижаного щита над підповерхневим рідким океаном. Камера SRU отримала наддетальні нічні знімки тріщин та викидів водяної пари.",
    descEn:
      "Skimming just 352 km above the cracked icy crust, Juno's Microwave Radiometer sounded subsurface ice purity above Europa's global ocean, while the Stellar Reference Unit captured high-resolution nightside images of lineae and plumes.",
  },
  io: {
    titleUk: "Проліт вулканічного Іо (PJ57/PJ58 · 2023/2024)",
    titleEn: "Volcanic Io Twin Flybys (PJ57/PJ58 · 2023/2024)",
    periodUk: "Орбіта скорочена до 33 діб",
    periodEn: "Orbit trimmed to 33 days",
    speedUk: "24.1 км/с відносно Іо",
    speedEn: "24.1 km/s relative speed",
    altUk: "1 500 км над вулканами",
    altEn: "1,500 km above active volcanoes",
    radDoseUk: "Екстремальний плазмовий тор",
    radDoseEn: "Extreme plasma torus flux",
    descUk:
      "Найближчі за понад 20 років прольоти повз найбільш вулканічно активне тіло системи. JIRAM та JunoCam картографували колосальні магматичні озера лави в патерах Локі та Пеле, а також виміряли магнітний зв'язок плазмового шлейфу Іо з полярними сяйвами Юпітера.",
    descEn:
      "Closest flybys in 20+ years past the solar system's most volcanic moon. Instruments JIRAM and JunoCam mapped incandescent lava lakes in Loki and Pele paterae, probing how volcanic sulfur plumes feed Jupiter's hyper-energetic polar aurora footprint.",
  },
};

export default function JunoTrajectorySimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeMode, setActiveMode] = useState("perijove");
  const [isPlaying, setIsPlaying] = useState(true);
  const [showBelts, setShowBelts] = useState(true);
  const [showTorus, setShowTorus] = useState(true);
  const orbitAngleRef = useRef(0);

  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  const activeData = ORBIT_MODES[activeMode];

  const motionActive = useMissionActivity(canvasRef, isPlaying);

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTime = performance.now();
    const draw = time => {
      if (motionActive) orbitAngleRef.current = (orbitAngleRef.current + Math.min((time - lastTime) / 1000, 0.05) * 0.4) % (Math.PI * 2);
      lastTime = time;
      const orbitAngle = orbitAngleRef.current;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round((canvas.offsetWidth || 800) * pixelRatio);
      const pixelHeight = Math.round((canvas.offsetHeight || 480) * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }

      ctx.save();
      ctx.scale(Math.min(window.devicePixelRatio || 1, 2), Math.min(window.devicePixelRatio || 1, 2));
      const w = canvas.offsetWidth || 800;
      const h = canvas.offsetHeight || 480;
      const cx = w * 0.48;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      // Deep space background grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Jupiter Glow
      const jupiterRadius = 54;
      const glowGrad = ctx.createRadialGradient(cx, cy, jupiterRadius * 0.8, cx, cy, jupiterRadius * 2.2);
      glowGrad.addColorStop(0, "rgba(232, 163, 116, 0.25)");
      glowGrad.addColorStop(0.5, "rgba(168, 85, 247, 0.1)");
      glowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, jupiterRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Dangerous Radiation Belts (Inner & Outer Torus)
      if (showBelts) {
        // Outer Belts
        ctx.save();
        ctx.strokeStyle = "rgba(255, 107, 74, 0.22)";
        ctx.fillStyle = "rgba(255, 107, 74, 0.05)";
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 140, 48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();

        // Inner High-Intensity Belts
        ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 95, 30, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Io Plasma Torus
      if (showTorus) {
        ctx.save();
        ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 190, 65, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Jupiter Body with atmospheric bands
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, jupiterRadius, 0, Math.PI * 2);
      ctx.clip();

      // Planetary gradient base
      const planetGrad = ctx.createLinearGradient(cx - jupiterRadius, cy, cx + jupiterRadius, cy);
      planetGrad.addColorStop(0, "#d98a58");
      planetGrad.addColorStop(0.3, "#f4c297");
      planetGrad.addColorStop(0.6, "#c67240");
      planetGrad.addColorStop(1, "#663319");
      ctx.fillStyle = planetGrad;
      ctx.fillRect(cx - jupiterRadius, cy - jupiterRadius, jupiterRadius * 2, jupiterRadius * 2);

      // Cloud Belts (Stripes)
      ctx.fillStyle = "rgba(70, 25, 10, 0.35)";
      ctx.fillRect(cx - jupiterRadius, cy - 28, jupiterRadius * 2, 9);
      ctx.fillRect(cx - jupiterRadius, cy - 8, jupiterRadius * 2, 12);
      ctx.fillRect(cx - jupiterRadius, cy + 14, jupiterRadius * 2, 10);

      ctx.fillStyle = "rgba(255, 235, 215, 0.35)";
      ctx.fillRect(cx - jupiterRadius, cy - 19, jupiterRadius * 2, 11);
      ctx.fillRect(cx - jupiterRadius, cy + 4, jupiterRadius * 2, 10);

      // Great Red Spot (GRS)
      ctx.fillStyle = "rgba(180, 45, 25, 0.85)";
      ctx.beginPath();
      ctx.ellipse(cx + 12, cy + 18, 14, 8, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Shadow on nightside
      const shadowGrad = ctx.createRadialGradient(cx - 15, cy - 15, 10, cx, cy, jupiterRadius);
      shadowGrad.addColorStop(0, "transparent");
      shadowGrad.addColorStop(0.75, "rgba(0, 0, 0, 0.35)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0.88)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, jupiterRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Jupiter Polar Glow Rings (Aurora Borealis & Australis)
      ctx.save();
      ctx.strokeStyle = "rgba(0, 240, 255, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#00f0ff";
      ctx.shadowBlur = 8;
      // North Aurora
      ctx.beginPath();
      ctx.ellipse(cx, cy - jupiterRadius + 6, 18, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      // South Aurora
      ctx.beginPath();
      ctx.ellipse(cx, cy + jupiterRadius - 6, 16, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Juno's Highly Elliptical Polar Orbit Path (90° vertical inclination)
      ctx.save();
      ctx.strokeStyle = "rgba(232, 163, 116, 0.65)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);

      // Polar ellipse centered vertically
      const orbitA = 195; // semi-major vertical
      const orbitB = 68;  // semi-minor horizontal
      const orbitCenterY = cy + 40; // shifted so perijove is close to north/equator

      ctx.beginPath();
      ctx.ellipse(cx, orbitCenterY, orbitB, orbitA, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Perijove closest approach marker
      const pjX = cx - orbitB;
      const pjY = orbitCenterY;
      ctx.setLineDash([]);
      ctx.fillStyle = "var(--juno-cyan)";
      ctx.beginPath();
      ctx.arc(pjX, pjY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Text label for Perijove
      ctx.font = "10px 'IBM Plex Mono', monospace";
      ctx.fillStyle = "var(--juno-cyan)";
      ctx.fillText(isUk ? "ПЕРИЙОВІЙ 4 200 км" : "PERIJOVE 4,200 km", pjX - 110, pjY - 6);

      // Juno Probe Position on Ellipse
      const probeX = cx + orbitB * Math.cos(orbitAngle);
      const probeY = orbitCenterY + orbitA * Math.sin(orbitAngle);

      // Probe motion trace line
      ctx.strokeStyle = "rgba(232, 163, 116, 0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(probeX, probeY, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.stroke();

      // Juno Solar Wings (tri-blade icon)
      ctx.strokeStyle = "var(--juno-accent)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const wingAng = orbitAngle * 2 + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.moveTo(probeX, probeY);
        ctx.lineTo(probeX + Math.cos(wingAng) * 14, probeY + Math.sin(wingAng) * 14);
        ctx.stroke();
      }

      // Probe HUD Tag
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 10px 'IBM Plex Mono', monospace";
      ctx.fillText("JUNO // ORBITING", probeX + 12, probeY + 4);

      ctx.restore();
      ctx.restore();
      if (motionActive) animFrameRef.current = requestAnimationFrame(draw);
    };
    draw(performance.now());
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { if (!motionActive) draw(performance.now()); });
    observer?.observe(canvas);
    return () => { cancelAnimationFrame(animFrameRef.current); observer?.disconnect(); };
  }, [motionActive, showBelts, showTorus, isUk]);

  return (
    <div className="juno-wrap">
      {/* Section Subhead */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <div className="juno-badge juno-badge-accent mission-badge" style={{ marginBottom: 8 }}>
            <span className="juno-dot pulse accent" />
            <span>{missionText(isUk ? "КЕПЛЕРІВСЬКА ПОЛЯРНА ДИНАМІКА // РОЗДІЛ 02" : "KEPLERIAN POLAR DYNAMICS // SECTION 02", isUk)}</span>
          </div>
          <h2 className="juno-section-title mission-section-title">
            {missionText(isUk ? "Траєкторія Перийовію та Маневри біля Супутників" : "Perijove Orbit & Galilean Flybys", isUk)}
          </h2>
          <p className="juno-section-sub mission-section-description">
            {missionText(isUk
              ? "Унікальна високоеліптична полярна орбіта з нахилом 90° дозволяє зонду оминати інтенсивні радіаційні пояси Юпітера, пролітаючи крізь безпечний коридор на висоті лише 4 200 км над бурхливими хмарами."
              : "Juno's unique 90° inclined polar orbit avoids Jupiter's deadly radiation belts, swooping down through a narrow clearance window just 4,200 km above the cloud tops.", isUk)}
          </p>
        </div>

        {/* Phase Buttons */}
        <div style={{ display: "flex", gap: 6, background: "rgba(10, 8, 18, 0.8)", padding: 4, borderRadius: 12, border: "1px solid var(--border)", flexWrap: "wrap" }}>
          {Object.entries(ORBIT_MODES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              className={`juno-preset-btn ${activeMode === key ? "active" : ""}`}
              onClick={() => setActiveMode(key)}
            >
              {missionText(key === "perijove" ? "Перийовій PJ" : key === "ganymede" ? "Ганімед" : key === "europa" ? "Європа" : "Іо", isUk)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Simulator Canvas & Stats */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.25fr 0.75fr", gap: 24, alignItems: "center" }}>
        {/* Canvas Stage */}
        <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(232, 163, 116, 0.25)", background: "#05070f", minHeight: 380 }}>
          <canvas
            ref={canvasRef}
            style={{ width: "100%", height: "380px", display: "block" }}
          />

          {/* Interactive Floating Layers Toggles */}
          <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, flexWrap: "wrap", zIndex: 10 }}>
            <button
              type="button"
              onClick={() => setShowBelts((prev) => !prev)}
              style={{
                background: showBelts ? "rgba(255, 107, 74, 0.25)" : "rgba(10, 8, 18, 0.8)",
                border: `1px solid ${showBelts ? "var(--juno-coral)" : "rgba(255,255,255,0.15)"}`,
                color: showBelts ? "#ffffff" : "var(--text-dim)",
                padding: "4px 8px",
                borderRadius: 6,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
              }}
            >
              {missionText(isUk ? "Пояси радіації" : "Radiation Belts", isUk)}
            </button>
            <button
              type="button"
              onClick={() => setShowTorus((prev) => !prev)}
              style={{
                background: showTorus ? "rgba(0, 240, 255, 0.25)" : "rgba(10, 8, 18, 0.8)",
                border: `1px solid ${showTorus ? "var(--juno-cyan)" : "rgba(255,255,255,0.15)"}`,
                color: showTorus ? "#ffffff" : "var(--text-dim)",
                padding: "4px 8px",
                borderRadius: 6,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
              }}
            >
              {missionText(isUk ? "Плазмовий тор Іо" : "Io Plasma Torus", isUk)}
            </button>
          </div>

          {/* Play/Pause Control */}
          <div style={{ position: "absolute", bottom: 12, right: 12, zIndex: 10 }}>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                background: "rgba(18, 20, 42, 0.9)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "6px 12px",
                borderRadius: 8,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
              }}
            >
              {missionText(isPlaying ? (isUk ? "⏸ Пауза" : "⏸ Pause") : (isUk ? "▶ Симуляція" : "▶ Resume"), isUk)}
            </button>
          </div>
        </div>

        {/* Right: Telemetry & Mission Phase Dossier */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "rgba(18, 20, 42, 0.65)", padding: 16, borderRadius: 12, border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--juno-accent)", fontWeight: 700 }}>
                {missionText(isUk ? activeData.titleUk : activeData.titleEn, isUk)}
              </span>
              <span className="juno-badge juno-badge-gold mission-badge" style={{ fontSize: 9, padding: "2px 8px" }}>
                EXTENDED PHASE
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-dim)", lineHeight: 1.55, margin: "0 0 12px" }}>
              {missionText(isUk ? activeData.descUk : activeData.descEn, isUk)}
            </p>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "ПЕРІОД ОБЕРТАННЯ" : "ORBIT PERIOD", isUk)}</span>
                <span style={{ color: "var(--juno-accent)", fontWeight: 700 }}>{missionText(isUk ? activeData.periodUk : activeData.periodEn, isUk)}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "ПІКОВА ШВИД parse" : "MAX SPEED", isUk)}</span>
                <span style={{ color: "var(--juno-cyan)", fontWeight: 700 }}>{missionText(isUk ? activeData.speedUk : activeData.speedEn, isUk)}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "ВИСОТА ПЕРИЙОВІЮ" : "PERIJOVE ALT", isUk)}</span>
                <span style={{ color: "var(--juno-gold)", fontWeight: 700 }}>{missionText(isUk ? activeData.altUk : activeData.altEn, isUk)}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "РАДІАЦІЙНЕ НАВАНТАЖ." : "RAD EXPOSURE", isUk)}</span>
                <span style={{ color: "var(--juno-teal)", fontWeight: 700 }}>{missionText(isUk ? activeData.radDoseUk : activeData.radDoseEn, isUk)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
