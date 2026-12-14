import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { missionText } from "../../lib/missionText";

// Predefined 1D slice of the cyclic URA (Uniformly Redundant Array) mask pattern (1 = lead tile, 0 = open)
const URA_TILES = [
  1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0,
];

const MASK_SUBSYSTEMS = [
  {
    num: "01",
    code: "D-SHAPED URA MASK",
    titleUk: "Кодована Маска з 52 000 Свинцевих Плиток",
    titleEn: "52,000-Tile Lead Coded Aperture Mask",
    spec: "2.4 × 1.2 m (2.7 m²) • 5×5×1 mm Pb tiles",
    descUk: "Псевдовипадкова матриця (50% відкрита апертура) на композитній стільниковій панелі з кевлару на висоті 1.0 м над детекторами.",
    descEn: "50%-open pseudo-random pattern bonded to a Kevlar honeycomb panel suspended 1.0 meter above the detector plane.",
  },
  {
    num: "02",
    code: "CdZnTe ARRAY",
    titleUk: "32 768 Напівпровідникових Детекторів CZT",
    titleEn: "32,768 CdZnTe Semiconductor Pixels",
    spec: "5,240 cm² Active Area • 4×4×2 mm elements",
    descUk: "Масив телуриду кадмію-цинку (256 модулів по 128 пікселів), що працює за кімнатної температури (+20 °C) у діапазоні 15–150 кеВ.",
    descEn: "Room-temperature Cadmium Zinc Telluride array arranged in 256 modules of 128 detectors each, sensitive across 15–150 keV.",
  },
  {
    num: "03",
    code: "GRADED-Z SHIELD",
    titleUk: "Багатошаровий Екран Graded-Z (Pb-Ta-Sn-Cu)",
    titleEn: "Graded-Z Side Shielding Envelope",
    spec: "Pb • Ta • Sn • Cu Four-Layer Frustum",
    descUk: "Чотиришаровий конічний кожух зі свинцю, танталу, олова та міді, що поглинає фонове космічне випромінювання та вторинну рентгенівську флуоресценцію.",
    descEn: "Four-layer metallic frustum absorbing isotropic cosmic X-ray background and suppressing K-shell fluorescence photons.",
  },
  {
    num: "04",
    code: "RAD6000 FFT ENGINE",
    titleUk: "Бортовий Процесор Деконволюції Тіні",
    titleEn: "Onboard FFT Deconvolution Processor",
    spec: "< 5 s Localization • 1–4 arcmin Precision",
    descUk: "Радіаційно-стійкий процесор виконує 2D швидке перетворення Фур'є над тіньограмою та миттєво видає команду на розворот платформи.",
    descEn: "Radiation-hardened processor computes 2D Fast Fourier Transform correlation maps in under 5 seconds to command autonomous slews.",
  },
];

export default function SwiftCodedApertureLab() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [sourceAngle, setSourceAngle] = useState(14); // -35 to +35 deg
  const [energyBand, setEnergyBand] = useState("50_100"); // 15-25, 25-50, 50-100, 100-150 keV
  const canvasRef = useRef(null);

  const tanTheta = Math.tan((sourceAngle * Math.PI) / 180);
  const shadowShiftMm = (tanTheta * 1000).toFixed(0);
  const snrValue = (28.4 * Math.cos((sourceAngle * Math.PI) / 90)).toFixed(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#030712");
    bgGrad.addColorStop(1, "#0A0E1A");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const maskY = 70;
    const maskH = 14;
    const detY = 175;
    const detH = 18;
    const margin = 35;
    const usableW = width - margin * 2;
    const tileW = usableW / URA_TILES.length;

    const rad = (sourceAngle * Math.PI) / 180;
    const pixShift = Math.tan(rad) * (detY - maskY);

    // 1. Draw Collimated Incident Gamma Rays
    ctx.save();
    ctx.lineWidth = 1.2;
    const rayCount = 18;
    for (let r = 0; r < rayCount; r++) {
      const startX = margin + (r / (rayCount - 1)) * usableW;
      const topX = startX - Math.tan(rad) * 45;
      const grad = ctx.createLinearGradient(topX, 15, startX, maskY);
      grad.addColorStop(0, "rgba(244, 63, 94, 0.15)");
      grad.addColorStop(1, "rgba(244, 63, 94, 0.65)");
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(topX, 15);
      ctx.lineTo(startX, maskY);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Draw Shadow Beams (Casting from open mask apertures to CZT plane)
    ctx.save();
    URA_TILES.forEach((tile, idx) => {
      const tx = margin + idx * tileW;
      if (tile === 0) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
        ctx.beginPath();
        ctx.moveTo(tx, maskY + maskH);
        ctx.lineTo(tx + tileW, maskY + maskH);
        ctx.lineTo(tx + tileW + pixShift, detY);
        ctx.lineTo(tx + pixShift, detY);
        ctx.closePath();
        ctx.fill();
      }
    });
    ctx.restore();

    // 3. Draw Coded Mask (Lead Tiles)
    ctx.save();
    ctx.fillStyle = "rgba(30, 41, 59, 0.7)";
    ctx.fillRect(margin - 4, maskY - 2, usableW + 8, maskH + 4);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.strokeRect(margin - 4, maskY - 2, usableW + 8, maskH + 4);

    URA_TILES.forEach((tile, idx) => {
      const tx = margin + idx * tileW;
      if (tile === 1) {
        const leadGrad = ctx.createLinearGradient(tx, maskY, tx, maskY + maskH);
        leadGrad.addColorStop(0, "#CBD5E1");
        leadGrad.addColorStop(0.5, "#94A3B8");
        leadGrad.addColorStop(1, "#64748B");
        ctx.fillStyle = leadGrad;
        ctx.fillRect(tx + 0.5, maskY, tileW - 1, maskH);
        ctx.strokeStyle = "#475569";
        ctx.strokeRect(tx + 0.5, maskY, tileW - 1, maskH);
      } else {
        ctx.clearRect(tx, maskY, tileW, maskH);
      }
    });
    ctx.restore();

    // 4. Draw Projected Shadowgram on CZT Detector Array
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.95)";
    ctx.fillRect(margin - 4, detY - 2, usableW + 8, detH + 4);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.strokeRect(margin - 4, detY - 2, usableW + 8, detH + 4);

    const cztCount = 40;
    const cztW = usableW / cztCount;
    for (let c = 0; c < cztCount; c++) {
      const cx = margin + c * cztW;
      const mappedX = cx + cztW / 2 - pixShift;
      const maskIdx = Math.floor((mappedX - margin) / tileW);
      const isIlluminated = maskIdx >= 0 && maskIdx < URA_TILES.length && URA_TILES[maskIdx] === 0;

      if (isIlluminated) {
        ctx.fillStyle = "#38BDF8";
        ctx.shadowColor = "#38BDF8";
        ctx.shadowBlur = 4;
        ctx.fillRect(cx + 1, detY, cztW - 2, detH);
      } else {
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(30, 41, 59, 0.6)";
        ctx.fillRect(cx + 1, detY, cztW - 2, detH);
      }
    }
    ctx.restore();

    // 5. Annotations & Dimension Labels
    ctx.save();
    ctx.font = "600 9.5px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(226, 232, 240, 0.75)";
    ctx.fillText("BAT D-MASK (52 000 Pb TILES)", margin, maskY - 8);
    ctx.fillStyle = "var(--swift-cyan, #38BDF8)";
    ctx.fillText(`CZT DETECTOR ARRAY (ΔX = ${shadowShiftMm} mm)`, margin, detY + detH + 16);
    ctx.restore();
  }, [sourceAngle, energyBand, shadowShiftMm]);

  return (
    <div className="mission-module swift-module soho-module ecl-module">
      {/* 1. Header */}
      <div className="psp-section-head mission-section-head swift-section-header" style={{ marginBottom: 20 }}>
        <div className="psp-badge-row swift-badge-row" style={{ marginBottom: 12 }}>
          <span className="psp-pill swift-pill">
            <span className="psp-dot pulse" style={{ background: "var(--swift-violet, #C084FC)" }} />
            {missionText(
              isUk ? "ОПТИКА БЕЗ ЛІНЗ // КОДОВАНА АПЕРТУРА BAT" : "LENSLESS GAMMA-RAY OPTICS // CODED APERTURE",
              isUk
            )}
          </span>
          <span className="psp-pill swift-pill">
            🔭 {missionText(isUk ? "52 000 СВИНЦЕВИХ ПЛИТОК · 32 768 CZT ПІКСЕЛІВ" : "52,000 LEAD TILES · 32,768 CZT PIXELS", isUk)}
          </span>
        </div>

        <h2 className="psp-section-title mission-section-title swift-section-title">
          {missionText(
            isUk ? "Лабораторія Кодованої Апертури: Як Сфокусувати Гамма-Промені" : "Coded-Aperture Shadowgram & Reconstruction Lab",
            isUk
          )}
        </h2>
        <p className="psp-section-sub mission-section-description swift-section-desc">
          {missionText(
            isUk
              ? "Жорстке гамма-випромінювання (15–150 кеВ) проходить крізь будь-які лінзи й дзеркала. Замість фокусування BAT використовує свинцеву маску площею 2.7 м² із 52 000 плиток, що відкидає тінь (тіньограму) на детектори. Комп'ютер за лічені секунди виконує деконволюцію тіні й обчислює кутові координати спалаху."
              : "High-energy gamma rays pierce through conventional glass lenses and mirrors. Swift's Burst Alert Telescope uses a 2.7 m² mask of 52,000 lead tiles to cast a pseudo-random shadowgram across 32,768 CdZnTe detectors, deconvolving the exact sky coordinates in real-time.",
            isUk
          )}
        </p>
      </div>

      {/* 2. Interactive Controls Dashboard */}
      <div
        className="ecl-controls-dashboard"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: "16px 20px",
            background: "rgba(10, 14, 26, 0.85)",
            border: "1px solid rgba(244, 63, 94, 0.25)",
            borderRadius: 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--swift-accent, #F43F5E)", fontWeight: 700 }}>
              {missionText(isUk ? "Кут падіння променів спалаху (Off-Axis Angle):" : "Incident Burst Angle (Off-Axis Angle):", isUk)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FFFFFF", fontWeight: 700 }}>
              {sourceAngle > 0 ? `+${sourceAngle}°` : `${sourceAngle}°`}
            </span>
          </div>
          <input
            aria-label={isUk ? "Кут джерела" : "Source angle"}
            type="range"
            min="-35"
            max="35"
            value={sourceAngle}
            onChange={(e) => setSourceAngle(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--swift-accent, #F43F5E)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 6 }}>
            <span>{isUk ? "-35° (Західний край FOV)" : "-35° (West FOV Edge)"}</span>
            <span>{isUk ? "0° (Зеніт / On-Axis)" : "0° (Zenith / On-Axis)"}</span>
            <span>{isUk ? "+35° (Східний край FOV)" : "+35° (East FOV Edge)"}</span>
          </div>
        </div>

        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: "16px 20px",
            background: "rgba(10, 14, 26, 0.85)",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            borderRadius: 12,
          }}
        >
          <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--swift-violet, #C084FC)", fontWeight: 700, marginBottom: 10 }}>
            {missionText(isUk ? "Енергетичний діапазон фотометрії:" : "Energy Band Discriminator:", isUk)}
          </span>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { id: "15_25", label: "15–25 keV" },
              { id: "25_50", label: "25–50 keV" },
              { id: "50_100", label: "50–100 keV" },
              { id: "100_150", label: "100–150 keV" },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setEnergyBand(b.id)}
                style={{
                  padding: "7px 14px",
                  borderRadius: 8,
                  border: energyBand === b.id ? "1.5px solid var(--swift-violet, #C084FC)" : "1px solid rgba(255, 255, 255, 0.1)",
                  background: energyBand === b.id ? "rgba(192, 132, 252, 0.25)" : "rgba(255, 255, 255, 0.04)",
                  color: energyBand === b.id ? "#FFFFFF" : "var(--text-dim)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Visual Ray-Tracing & FFT Reconstruction Stage */}
      <div
        className="swift-gallery-stage ecl-gallery-stage"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 20,
          alignItems: "stretch",
          marginBottom: 20,
        }}
      >
        {/* Left: Physical Ray-Tracing & Shadowgram Canvas */}
        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: 20,
            background: "rgba(10, 14, 26, 0.88)",
            border: "1px solid rgba(244, 63, 94, 0.25)",
            borderRadius: 14,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--swift-cyan, #38BDF8)", fontWeight: 700 }}>
              {missionText(isUk ? "ТРАСУВАННЯ ГАММА-ФОТОНІВ КРІЗЬ СВИНЦЕВУ МАСКУ URA" : "URA CODED APERTURE RAY-TRACING SIMULATION", isUk)}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              D-MASK: 1.0 m ABOVE CZT
            </span>
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "#030712",
            }}
          >
            <canvas
              ref={canvasRef}
              width={540}
              height={230}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            <span>{isUk ? `Зсув тіньограми: ΔX = ${shadowShiftMm} мм` : `Shadowgram offset: ΔX = ${shadowShiftMm} mm`}</span>
            <span style={{ color: "var(--swift-accent, #F43F5E)" }}>
              {isUk ? `Кут джерела: ${sourceAngle}°` : `Source angle: ${sourceAngle}°`}
            </span>
          </div>
        </div>

        {/* Right: Deconvolved Sky Reconstruction (FFT PSF Sky Map) */}
        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: 20,
            background: "rgba(10, 14, 26, 0.88)",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            borderRadius: 14,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--swift-violet, #C084FC)", fontWeight: 700 }}>
                {missionText(isUk ? "РЕЗУЛЬТАТ ДЕКОНВОЛЮЦІЇ (FFT SKY MAP)" : "DECONVOLVED SKY RECONSTRUCTION", isUk)}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#10B981" }}>
                SNR: {snrValue}σ · LATENCY &lt; 5 SEC
              </span>
            </div>

            <div
              style={{
                height: 160,
                background: "#020617",
                borderRadius: 10,
                border: "1px solid rgba(192, 132, 252, 0.3)",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.1)" }} />
              <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.1)" }} />

              <div
                style={{
                  position: "absolute",
                  left: `${50 + (sourceAngle / 35) * 40}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, #F43F5E 0%, rgba(244,63,94,0.4) 60%, transparent 100%)",
                  boxShadow: "0 0 24px #F43F5E",
                  transition: "left 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />

              <div style={{ position: "absolute", bottom: 8, left: 10, fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--swift-accent, #F43F5E)", fontWeight: 700 }}>
                Point Source PSF Peak: {sourceAngle > 0 ? `+${sourceAngle.toFixed(2)}°` : `${sourceAngle.toFixed(2)}°`}
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 12.5, color: "rgba(226, 232, 240, 0.9)", lineHeight: 1.6 }}>
              {missionText(
                isUk
                  ? "Швидке перетворення Фур'є (FFT) над тіньограмою детектора за 5 секунд знаходить пік функції розсіювання точки (PSF) із точністю до 1–4 кутових мінут, видаючи точні координати для розвороту телескопа."
                  : "Onboard Fast Fourier Transform (FFT) deconvolution over the shadowgram isolates the Point Spread Function (PSF) peak within 5 seconds to 1-4 arcmin precision, dispatching coordinates to slew motors.",
                isUk
              )}
            </p>
          </div>

          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid rgba(255, 255, 255, 0.08)", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            BAT AUTONOMOUS TARGETING SYSTEM · VERIFIED NOMINAL
          </div>
        </div>
      </div>

      {/* 4. Bottom 4-Card Hardware Architecture Strip (Matching EuclidKorschOpticalScheme) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 14,
        }}
      >
        {MASK_SUBSYSTEMS.map((sub) => (
          <div
            key={sub.num}
            className="swift-glass-panel soho-glass-panel"
            style={{
              padding: "14px 16px",
              background: "rgba(10, 14, 26, 0.72)",
              borderRadius: 12,
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", fontWeight: 700 }}>
                {`${sub.num} // ${sub.code}`}
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
              {isUk ? sub.titleUk : sub.titleEn}
            </h4>
            <p style={{ fontSize: 11.5, color: "var(--text-dim)", margin: "0 0 8px", lineHeight: 1.45 }}>
              {isUk ? sub.descUk : sub.descEn}
            </p>
            <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#FDA4AF", borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: 6 }}>
              {sub.spec}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
