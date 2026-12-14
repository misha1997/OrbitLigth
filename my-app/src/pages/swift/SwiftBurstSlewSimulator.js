import { missionText } from "../../lib/missionText";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const PRESETS = [
  {
    id: "long_grb",
    num: "01",
    nameUk: "Довгий спалах (Колапсар масивної зорі)",
    nameEn: "Long GRB (Massive Star Collapsar)",
    duration: 35,
    slewAngle: 38,
    targetX: 0.76,
    targetY: 0.3,
    ra: "14h 28m 12s",
    dec: "+34° 18′ 40″",
    distUk: "z = 2.15 (10.7 млрд св. р.)",
    distEn: "z = 2.15 (10.7 Gly)",
    fluenceUk: "4.8 × 10⁻⁴ ерг/см²",
    fluenceEn: "4.8 × 10⁻⁴ erg/cm²",
    uvotMag: "18.4 mag (B-band)",
    descUk: "Гравітаційний колапс ядра зірки Вольфа-Райє в чорну діру. Утворюються надрелятивістські джети з тривалим рентгенівським плато.",
    descEn: "Gravitational core-collapse of a massive Wolf-Rayet star into a black hole launching ultra-relativistic jets with sustained X-ray plateau.",
  },
  {
    id: "short_grb",
    num: "02",
    nameUk: "Короткий спалах (Злиття нейтронних зір)",
    nameEn: "Short GRB (Binary Neutron Star Merger)",
    duration: 0.8,
    slewAngle: 46,
    targetX: 0.24,
    targetY: 0.28,
    ra: "13h 09m 48s",
    dec: "-23° 22′ 53″",
    distUk: "z = 0.35 (4.1 млрд св. р.)",
    distEn: "z = 0.35 (4.1 Gly)",
    fluenceUk: "1.2 × 10⁻⁶ ерг/см²",
    fluenceEn: "1.2 × 10⁻⁶ erg/cm²",
    uvotMag: "20.1 mag (UVW1)",
    descUk: "Зіткнення двох нейтронних зір, що супроводжується коротким гамма-імпульсом (< 2 с), гравітаційними хвилями та r-процесом кілонової.",
    descEn: "Coalescence of two neutron stars emitting sub-2s hard gamma spike, gravitational waves, and an r-process radioactive kilonova.",
  },
  {
    id: "boat",
    num: "03",
    nameUk: "GRB 221009A 'The BOAT' (Рекорд тисячоліття)",
    nameEn: "GRB 221009A 'The BOAT' (Brightest Of All Time)",
    duration: 300,
    slewAngle: 52,
    targetX: 0.78,
    targetY: 0.72,
    ra: "19h 13m 03s",
    dec: "+19° 46′ 24″",
    distUk: "z = 0.151 (2.4 млрд св. р.)",
    distEn: "z = 0.151 (2.4 Gly)",
    fluenceUk: "2.1 × 10⁻¹ ерг/см²",
    fluenceEn: "2.1 × 10⁻¹ erg/cm²",
    uvotMag: "14.2 mag (V-band)",
    descUk: "Найяскравіший гамма-спалах за 10 000 років. Засліпив детектори в космосі та породив 20+ концентричних кілець рентгенівської луни.",
    descEn: "Brightest burst in 10,000 years, saturating orbital detectors, ionizing Earth's atmosphere, and forming 20+ X-ray dust echo rings.",
  },
];

export default function SwiftBurstSlewSimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activePreset, setActivePreset] = useState("long_grb");
  const [stage, setStage] = useState("idle"); // idle, detecting, slewing, observing, completed
  const [slewProgress, setSlewProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [xrtPhotons, setXrtPhotons] = useState(0);
  const timerRef = useRef(null);
  const radarCanvasRef = useRef(null);
  const curveCanvasRef = useRef(null);

  const preset = PRESETS.find((p) => p.id === activePreset) || PRESETS[0];

  const handleTrigger = () => {
    setStage("detecting");
    setSlewProgress(0);
    setElapsedSec(0);
    setXrtPhotons(0);
  };

  useEffect(() => {
    if (stage === "detecting") {
      timerRef.current = setTimeout(() => {
        setStage("slewing");
      }, 1100);
    } else if (stage === "slewing") {
      const interval = setInterval(() => {
        setSlewProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStage("observing");
            return 100;
          }
          return prev + 5;
        });
        setElapsedSec((prev) => +(prev + 1.8).toFixed(1));
      }, 85);
      return () => clearInterval(interval);
    } else if (stage === "observing") {
      const interval = setInterval(() => {
        setXrtPhotons((prev) => {
          if (prev >= 1450) {
            clearInterval(interval);
            setStage("completed");
            return 1450;
          }
          return prev + 115;
        });
      }, 95);
      return () => clearInterval(interval);
    }
    return () => clearTimeout(timerRef.current);
  }, [stage]);

  // 1. Draw Celestial Boresight & Autonomous Slew Radar Canvas
  useEffect(() => {
    const canvas = radarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Deep space background
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, "#0F172A");
    bg.addColorStop(1, "#030712");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Celestial RA/Dec Coordinate Grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 30; y < h; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Wide BAT 1.4 sr Field-of-View Boundary
    const cx = w * 0.5;
    const cy = h * 0.54;
    ctx.save();
    ctx.strokeStyle = "rgba(244, 63, 94, 0.35)";
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, w * 0.42, h * 0.38, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Target GRB Position
    const tx = w * preset.targetX;
    const ty = h * preset.targetY;

    // Initial Pre-planned Target Position (Center Zenith)
    const sx = cx;
    const sy = cy;

    // Current Slewing Boresight Position (XRT / UVOT Narrow FOV)
    const frac = stage === "idle" || stage === "detecting" ? 0 : stage === "slewing" ? slewProgress / 100 : 1;
    const bx = sx + (tx - sx) * frac;
    const by = sy + (ty - sy) * frac;

    // Slew Trajectory Vector Line
    if (stage !== "idle") {
      ctx.save();
      ctx.strokeStyle = "rgba(192, 132, 252, 0.65)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.restore();
    }

    // Draw GRB Burst Flash at (tx, ty)
    const burstRadius = stage === "idle" ? 10 : stage === "detecting" ? 26 : 18;
    const burstGrad = ctx.createRadialGradient(tx, ty, 1, tx, ty, burstRadius);
    burstGrad.addColorStop(0, "#FFFFFF");
    burstGrad.addColorStop(0.35, "#F43F5E");
    burstGrad.addColorStop(1, "rgba(244, 63, 94, 0)");
    ctx.fillStyle = burstGrad;
    ctx.beginPath();
    ctx.arc(tx, ty, burstRadius, 0, Math.PI * 2);
    ctx.fill();

    // Error Localization Circle around GRB
    if (stage !== "idle") {
      const errR = stage === "detecting" || stage === "slewing" ? 24 : stage === "observing" ? 13 : 7;
      ctx.save();
      ctx.strokeStyle = stage === "completed" ? "#F59E0B" : stage === "observing" ? "#38BDF8" : "#F43F5E";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(tx, ty, errR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Narrow-Field XRT & UVOT Boresight Reticle at (bx, by)
    ctx.save();
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(bx - 10, by - 10, 20, 20);
    ctx.beginPath();
    ctx.moveTo(bx - 22, by);
    ctx.lineTo(bx - 12, by);
    ctx.moveTo(bx + 12, by);
    ctx.lineTo(bx + 22, by);
    ctx.moveTo(bx, by - 22);
    ctx.lineTo(bx, by - 12);
    ctx.moveTo(bx, by + 12);
    ctx.lineTo(bx, by + 22);
    ctx.stroke();
    ctx.restore();

    // HUD Canvas Labels
    ctx.save();
    ctx.font = "600 10px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(244, 63, 94, 0.85)";
    ctx.fillText("BAT WIDE FOV (1.4 sr / 1/6 SKY)", 16, 20);
    ctx.fillStyle = "#38BDF8";
    ctx.fillText(`XRT/UVOT BORESIGHT (${Math.round(frac * preset.slewAngle)}° / ${preset.slewAngle}°)`, 16, h - 12);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(`RA ${preset.ra}`, w - 155, 20);
    ctx.restore();
  }, [preset, stage, slewProgress]);

  // 2. Draw Multi-Wavelength Afterglow Light Curve Canvas
  useEffect(() => {
    const canvas = curveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#030712";
    ctx.fillRect(0, 0, w, h);

    const padL = 42;
    const padR = 18;
    const padT = 22;
    const padB = 28;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (i / 4) * ph;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + pw, y);
      ctx.stroke();
    }

    // Time progress fraction for curve reveal
    const reveal =
      stage === "idle"
        ? 0.15
        : stage === "detecting"
        ? 0.28
        : stage === "slewing"
        ? 0.28 + (slewProgress / 100) * 0.32
        : stage === "observing"
        ? 0.6 + (xrtPhotons / 1450) * 0.35
        : 1.0;

    const maxX = padL + pw * reveal;

    // Helper to plot curve
    const drawCurve = (color, fn) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = padL + t * pw;
        if (x > maxX) break;
        const val = Math.max(0, Math.min(1, fn(t)));
        const y = padT + (1 - val) * ph;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    // 1. Prompt Gamma-Ray Spike (BAT 15-150 keV)
    const isShort = preset.id === "short_grb";
    drawCurve("#F43F5E", (t) => {
      const peakT = isShort ? 0.08 : 0.14;
      const widthT = isShort ? 0.035 : 0.09;
      return Math.exp(-Math.pow((t - peakT) / widthT, 2)) * 0.92 + (t > peakT ? Math.exp(-(t - peakT) * 9) * 0.15 : 0);
    });

    // 2. XRT X-Ray Afterglow (0.2-10 keV: Steep decay -> Plateau -> Power-law decay)
    if (reveal > 0.25) {
      drawCurve("#38BDF8", (t) => {
        if (t < 0.22) return 0;
        const dt = t - 0.22;
        return 0.78 * Math.exp(-dt * 2.2) + 0.18 * Math.exp(-dt * 0.6);
      });
    }

    // 3. UVOT Optical/UV Afterglow (170-650 nm: Smooth rise and decay)
    if (reveal > 0.35) {
      drawCurve("#F59E0B", (t) => {
        if (t < 0.28) return 0;
        const dt = t - 0.28;
        return Math.min(0.68, dt * 6) * Math.exp(-dt * 1.65);
      });
    }

    // Axes Labels
    ctx.save();
    ctx.font = "600 9.5px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(148, 163, 184, 0.75)";
    ctx.fillText("log Flux", 4, padT + 8);
    ctx.fillText("T+0s (BAT)", padL, h - 8);
    ctx.fillText("T+50s (XRT Lock)", padL + pw * 0.42, h - 8);
    ctx.fillText("T+10⁴s (Afterglow)", padL + pw - 95, h - 8);
    ctx.restore();
  }, [preset, stage, slewProgress, xrtPhotons]);

  return (
    <div className="mission-module swift-module soho-module ecl-module">
      {/* 1. Header */}
      <div className="mission-section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span className="swift-badge swift-badge-accent mission-badge">
              <span className="swift-dot pulse crimson" />
              <span>{missionText(isUk ? "АВТОНОМНИЙ СПАЛАХОВИЙ КОМПЛЕКС // ТЕЛЕМЕТРІЯ BAT-XRT-UVOT" : "AUTONOMOUS BURST & SLEW CONTROLLER", isUk)}</span>
            </span>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)" }}>
              RESPONSE TIME: &lt; 50 SECONDS
            </span>
          </div>
          <h2 className="psp-section-title mission-section-title swift-section-title">
            {missionText(isUk ? "Симулятор Автономного Перенацілювання на Спалах" : "Autonomous Rapid Slew & Follow-up Simulator", isUk)}
          </h2>
          <p className="psp-section-sub mission-section-description swift-section-desc">
            {missionText(
              isUk
                ? "Swift — єдиний космічний телескоп, який автономно (без втручання Землі) розраховує координати гамма-спалаху за секунди і повертає весь 1.5-тонний апарат на 50° за десятки секунд для спектроскопії післясвітіння."
                : "Swift is the only orbital observatory capable of autonomously computing GRB coordinates and slewing its entire 1.5-tonne body within tens of seconds to lock narrow-field X-ray and UV instruments on target.",
              isUk
            )}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleTrigger}
          className="swift-btn-primary mission-btn-primary"
          disabled={stage === "detecting" || stage === "slewing"}
          style={{
            opacity: stage === "detecting" || stage === "slewing" ? 0.6 : 1,
            cursor: stage === "detecting" || stage === "slewing" ? "not-allowed" : "pointer",
          }}
        >
          <span>⚡</span>
          <span>
            {missionText(
              stage === "idle" || stage === "completed"
                ? isUk
                  ? "Симулювати спалах (Trigger GRB)"
                  : "Trigger Synthetic GRB"
                : isUk
                ? "Виконується поворот…"
                : "Slewing in progress…",
              isUk
            )}
          </span>
        </button>
      </div>

      {/* 2. Preset Selector Cards (Matching Euclid & SOHO Standard) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {PRESETS.map((p) => {
          const isSel = p.id === activePreset;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePreset(p.id);
                setStage("idle");
                setSlewProgress(0);
                setElapsedSec(0);
                setXrtPhotons(0);
              }}
              style={{
                background: isSel ? "rgba(244, 63, 94, 0.2)" : "rgba(10, 14, 26, 0.7)",
                border: isSel ? "1.5px solid var(--swift-accent, #F43F5E)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSel ? "0 0 18px rgba(244, 63, 94, 0.25)" : "none",
                borderRadius: 12,
                padding: "14px 16px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isSel ? "var(--swift-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                  {`${p.num} // T90 = ${p.duration}s • SLEW ${p.slewAngle}°`}
                </span>
                {isSel && <span className="swift-dot pulse crimson" />}
              </div>
              <strong style={{ display: "block", fontSize: 13.5, color: isSel ? "#FFFFFF" : "var(--text)", fontFamily: "var(--font-display)", marginBottom: 4 }}>
                {missionText(isUk ? p.nameUk : p.nameEn, isUk)}
              </strong>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-violet)", marginBottom: 6 }}>
                {isUk ? `Відстань: ${p.distUk} · Потік: ${p.fluenceUk}` : `Distance: ${p.distEn} · Fluence: ${p.fluenceEn}`}
              </div>
              <p style={{ margin: 0, fontSize: 12, color: "var(--text-dim)", lineHeight: 1.45 }}>
                {missionText(isUk ? p.descUk : p.descEn, isUk)}
              </p>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Interactive HUD Stage: Sky Boresight Radar on Left, Multi-Wavelength Light Curve on Right */}
      <div
        className="swift-gallery-stage ecl-gallery-stage"
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {/* Left: Celestial Boresight & Autonomous Slew Radar */}
        <div
          className="swift-glass-panel soho-glass-panel"
          style={{
            padding: 18,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.28)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--swift-cyan, #38BDF8)", fontWeight: 700 }}>
              {isUk ? "РАДАР НЕБЕСНОЇ СФЕРИ: ПЕРЕНАВЕДЕННЯ ВІСІ XRT/UVOT" : "CELESTIAL FOV RADAR: AUTONOMOUS BORESIGHT SLEW"}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--swift-accent)" }}>
              {isUk ? `Кут маневру: ${preset.slewAngle}° (4 маховики)` : `Slew Arc: ${preset.slewAngle}° (4 Reaction Wheels)`}
            </span>
          </div>

          <div
            style={{
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "#030712",
            }}
          >
            <canvas
              ref={radarCanvasRef}
              width={520}
              height={230}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            <span>
              {isUk ? "Координати цілі: " : "Target RA/Dec: "}
              <strong style={{ color: "#FFFFFF" }}>{`${preset.ra} / ${preset.dec}`}</strong>
            </span>
            <span style={{ color: stage === "completed" ? "#10B981" : "var(--swift-cyan)" }}>
              {stage === "completed"
                ? isUk
                  ? "✓ УТРИМАННЯ ЦІЛІ: ТОЧНІСТЬ 0.5″"
                  : "✓ TARGET LOCKED: 0.5″ PRECISION"
                : isUk
                ? "Натисніть «Симулювати спалах» для запуску"
                : "Click 'Trigger Synthetic GRB' to launch"}
            </span>
          </div>
        </div>

        {/* Right: Real-Time Multi-Wavelength Afterglow Light-Curve Plotter */}
        <div
          className="swift-glass-panel soho-glass-panel"
          style={{
            padding: 18,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(192, 132, 252, 0.28)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--swift-violet, #C084FC)", fontWeight: 700 }}>
              {isUk ? "МУЛЬТИХВИЛЬОВА КРИВА БЛИСКУ (BAT + XRT + UVOT)" : "SYNCHRONIZED MULTI-WAVELENGTH LIGHT CURVE"}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--text-dim)" }}>
              LOG-LOG FLUX DECAY
            </span>
          </div>

          <div
            style={{
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "#030712",
            }}
          >
            <canvas
              ref={curveCanvasRef}
              width={460}
              height={230}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          {/* Spectral Channel Legend */}
          <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, fontSize: 10.5, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "#F43F5E", display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F43F5E" }} />
              <span>BAT (15–150 keV)</span>
            </span>
            <span style={{ color: "#38BDF8", display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              <span>XRT (0.2–10 keV)</span>
            </span>
            <span style={{ color: "#F59E0B", display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F59E0B" }} />
              <span>UVOT (170–650 nm)</span>
            </span>
          </div>
        </div>
      </div>

      {/* 4. Real-time State Banner & 4 Subsystem Telemetry Cards */}
      <div
        className="swift-glass-panel soho-glass-panel"
        style={{
          background: "rgba(10, 14, 26, 0.85)",
          borderRadius: 14,
          border: "1px solid rgba(244, 63, 94, 0.25)",
          padding: 22,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* State Banner */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              className={`swift-dot pulse ${
                stage === "detecting" ? "crimson" : stage === "slewing" ? "violet" : stage === "observing" ? "cyan" : "amber"
              }`}
            />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>
              {missionText(stage === "idle" && (isUk ? "СТАН ОЧІКУВАННЯ: BAT моніторить 1.4 стерадіана неба" : "STANDBY: BAT monitoring 1.4 steradians"), isUk)}
              {missionText(stage === "detecting" && (isUk ? "ВИЯВЛЕНО СПАЛАХ! Деконволюція маски BAT (1.2 сек)" : "GRB DETECTED! BAT coded-mask deconvolution"), isUk)}
              {missionText(stage === "slewing" && (isUk ? `АВТОНОМНИЙ ПОВОРОТ ОБСЕРВАТОРІЇ: ${slewProgress}% (Час: ${elapsedSec} с)` : `AUTONOMOUS REACTION WHEEL SLEW: ${slewProgress}% (${elapsedSec}s)`), isUk)}
              {missionText(stage === "observing" && (isUk ? `ЗАХОПЛЕННЯ XRT & UVOT! Реєстрація фотонів: ${xrtPhotons}` : `NARROW-FIELD LOCK! XRT & UVOT photon counting: ${xrtPhotons}`), isUk)}
              {missionText(stage === "completed" && (isUk ? "ПІСЛЯСВІТІННЯ ЗАФІКСОВАНО // Телеграма GCN відправлена на Землю" : "AFTERGLOW SECURED // GCN Notice broadcast globally via TDRSS"), isUk)}
            </span>
          </div>

          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--swift-accent)" }}>
            T+ {missionText(elapsedSec, isUk)}s / GCN ALERT &lt; 15s
          </div>
        </div>

        {/* Visual Instrument Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          {/* Card 1: BAT */}
          <div
            style={{
              background: "rgba(15, 23, 42, 0.75)",
              borderRadius: 10,
              padding: 16,
              border: stage !== "idle" ? "1px solid var(--swift-accent)" : "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--swift-accent)" }}>
                01 // BAT GAMMA RAY
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>15–150 keV</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)", marginBottom: 4 }}>
              {missionText(stage === "idle" ? "Scanning 1.4 sr" : "Trigger #98421", isUk)}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)", lineHeight: 1.4 }}>
              {missionText(isUk ? "Точність положення: 1–3 кутові хвилини за 5 секунд" : "Localization: 1–3 arcmin within 5 seconds", isUk)}
            </div>
          </div>

          {/* Card 2: Spacecraft Slew */}
          <div
            style={{
              background: "rgba(15, 23, 42, 0.75)",
              borderRadius: 10,
              padding: 16,
              border: stage === "slewing" ? "1px solid var(--swift-violet)" : "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--swift-violet)" }}>
                02 // REACTION WHEELS
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>~1° / sec</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)", marginBottom: 4 }}>
              {missionText(
                stage === "slewing"
                  ? `${slewProgress}%`
                  : stage === "observing" || stage === "completed"
                  ? `Locked (${preset.slewAngle}° arc)`
                  : "Aligned",
                isUk
              )}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)", lineHeight: 1.4 }}>
              {missionText(isUk ? "4 маховики надвисокого моменту, автономний розворот" : "Autonomous slew initiated without ground command", isUk)}
            </div>
          </div>

          {/* Card 3: XRT */}
          <div
            style={{
              background: "rgba(15, 23, 42, 0.75)",
              borderRadius: 10,
              padding: 16,
              border: stage === "observing" || stage === "completed" ? "1px solid var(--swift-cyan)" : "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--swift-cyan)" }}>
                03 // XRT WOLTER-I
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>0.2–10 keV</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)", marginBottom: 4 }}>
              {missionText(stage === "observing" || stage === "completed" ? `${xrtPhotons} cts` : "Standby", isUk)}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)", lineHeight: 1.4 }}>
              {missionText(isUk ? "Точність рентгенівського положення: 3–5 кутових секунд" : "Pinpoint localization to 3–5 arcsec", isUk)}
            </div>
          </div>

          {/* Card 4: UVOT */}
          <div
            style={{
              background: "rgba(15, 23, 42, 0.75)",
              borderRadius: 10,
              padding: 16,
              border: stage === "completed" ? "1px solid var(--swift-gold)" : "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--swift-gold)" }}>
                04 // UVOT OPTICAL/UV
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>170–650 nm</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)", marginBottom: 4 }}>
              {missionText(stage === "completed" ? preset.uvotMag : "Awaiting Lock", isUk)}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)", lineHeight: 1.4 }}>
              {missionText(isUk ? "Субсекундне оптичне післясвітіння (0.5″) для VLT та Keck" : "Delivers 0.5″ coordinates to giant ground observatories", isUk)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
