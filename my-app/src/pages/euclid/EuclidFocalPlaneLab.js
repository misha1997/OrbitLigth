import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function EuclidFocalPlaneLab() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeFocal, setActiveFocal] = useState("vis"); // vis or nisp

  return (
    <div className="mission-module" >
      {/* Header */}
      <div className="mission-section-head" >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span className="ecl-badge ecl-badge-violet mission-badge">
            {missionText(isUk ? "ГІГАНТСЬКА ФОКАЛЬНА ПЛОЩИНА // ДИХРОЇЧНИЙ РОЗПОДІЛЬНИК" : "GIGAPIXEL FOCAL PLANE ARRAY // DICHROIC SPLITTER", isUk)}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            609 MP OPTICAL + 65 MP NEAR-INFRARED
          </span>
        </div>
        <h2 className="mission-section-title" >
          {missionText(isUk ? "Лабораторія Фокальної Площини: VIS та NISP" : "Euclid Dual Focal Plane Array Architecture", isUk)}
        </h2>
        <p className="mission-section-description" >
          {missionText(isUk
            ? "Дихроїчне напівпрозоре дзеркало розділяє світловий пучок від 1.2-метрового телескопа Korsch: видиме світло відбивається на 609-мегапіксельну матрицю VIS, а інфрачервоне проходить крізь дзеркало на 65-мегапіксельний спектрофотометр NISP. Обидва прилади спостерігають одну й ту саму ділянку неба одночасно."
            : "A precision dichroic beam splitter directs optical light to the 609-megapixel VIS CCD array while transmitting near-infrared photons to the 65-megapixel cryogenic NISP array, observing the exact same field of view simultaneously.", isUk)}
        </p>
      </div>

      {/* Switcher Buttons */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button
          type="button"
          onClick={() => setActiveFocal("vis")}
          style={{
            flex: 1,
            padding: "16px 20px",
            borderRadius: 12,
            background: activeFocal === "vis" ? "rgba(99, 102, 241, 0.18)" : "rgba(15, 23, 42, 0.6)",
            border: activeFocal === "vis" ? "1px solid var(--ecl-accent)" : "1px solid rgba(255, 255, 255, 0.08)",
            textAlign: "left",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--ecl-accent)" }}>
              VIS // OPTICAL IMAGER
            </span>
            {activeFocal === "vis" && <span className="ecl-dot pulse indigo" />}
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)" }}>
            609 Megapixels (36 CCDs)
          </div>
          <span style={{ fontSize: 11.5, color: "var(--text-dim)", marginTop: 4, display: "block" }}>
            550–900 nm · 0.10 arcsec/pixel · Cosmic Shear
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveFocal("nisp")}
          style={{
            flex: 1,
            padding: "16px 20px",
            borderRadius: 12,
            background: activeFocal === "nisp" ? "rgba(139, 92, 246, 0.18)" : "rgba(15, 23, 42, 0.6)",
            border: activeFocal === "nisp" ? "1px solid var(--ecl-violet)" : "1px solid rgba(255, 255, 255, 0.08)",
            textAlign: "left",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--ecl-violet)" }}>
              NISP // NIR SPECTRO-PHOTOMETER
            </span>
            {activeFocal === "nisp" && <span className="ecl-dot pulse violet" />}
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-display)" }}>
            65 Megapixels (16 H2RG)
          </div>
          <span style={{ fontSize: 11.5, color: "var(--text-dim)", marginTop: 4, display: "block" }}>
            920–2000 nm · 0.30 arcsec/pixel · Slitless BAO Redshifts
          </span>
        </button>
      </div>

      {/* Visual Detector Array Layout */}
      <div className="mission-grid"
        style={{
          background: "rgba(3, 7, 18, 0.85)",
          borderRadius: 14,
          border: "1px solid rgba(255, 255, 255, 0.08)",
          padding: 24,
          display: "grid",
          "--mission-columns": "1.2fr 0.8fr",
          gap: 24,
          alignItems: "center"
        }}
      >
        {/* Array Grid Visual */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: activeFocal === "vis" ? "var(--ecl-accent)" : "var(--ecl-violet)", fontWeight: 700 }}>
              {missionText(activeFocal === "vis" ? (isUk ? "МАТРИЦЯ VIS: СІТКА 6 × 6 e2v CCD273" : "VIS FOCAL PLANE: 6 × 6 CCD GRID") : (isUk ? "МАТРИЦЯ NISP: СІТКА 4 × 4 TELEDYNE H2RG" : "NISP FOCAL PLANE: 4 × 4 H2RG GRID"), isUk)}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {missionText(activeFocal === "vis" ? "36 SENSORS · T = -120 °C" : "16 SENSORS · T = 93 K (-180 °C)", isUk)}
            </span>
          </div>

          <div className="mission-grid mission-grid--matrix"
            style={{
              display: "grid",
              "--mission-columns": activeFocal === "vis" ? "repeat(6, 1fr)" : "repeat(4, 1fr)",
              gap: 5,
              padding: 12,
              background: "#020617",
              borderRadius: 10,
              border: "1px solid rgba(255, 255, 255, 0.06)"
            }}
          >
            {Array.from({ length: activeFocal === "vis" ? 36 : 16 }).map((_, i) => (
              <div
                key={i}
                style={{
                  aspectRatio: "1/1",
                  borderRadius: 3,
                  background:
                    activeFocal === "vis"
                      ? "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(56,189,248,0.15))"
                      : "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.15))",
                  border:
                    activeFocal === "vis"
                      ? "1px solid rgba(99,102,241,0.4)"
                      : "1px solid rgba(139,92,246,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "var(--font-mono)",
                  fontSize: activeFocal === "vis" ? 8 : 10
                }}
              >
                #{missionText(i + 1, isUk)}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specification Side Card */}
        <div style={{ background: "rgba(15, 23, 42, 0.7)", borderRadius: 12, padding: 18, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
          <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ecl-cyan)", fontWeight: 700, marginBottom: 12 }}>
            {missionText(isUk ? "СПЕЦИФІКАЦІЯ СЕНСОРІВ" : "INSTRUMENT ARCHITECTURE", isUk)}
          </span>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
                {missionText(isUk ? "Тип напівпровідника" : "Sensor Semiconductor", isUk)}
              </span>
              <div style={{ fontSize: 13, color: "#FFFFFF", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                {missionText(activeFocal === "vis" ? "e2v CCD273-84 (4096×4132 px, 12 μm)" : "Teledyne HgCdTe H2RG (2048×2048 px, 18 μm)", isUk)}
              </div>
            </div>

            <div>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
                {missionText(isUk ? "Робоча температура матриці" : "Operating Temperature", isUk)}
              </span>
              <div style={{ fontSize: 13, color: "var(--ecl-cyan)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                {missionText(activeFocal === "vis" ? "153 K (-120 °C, пасивний радіатор)" : "93 K (-180 °C, глибокий кріоген)", isUk)}
              </div>
            </div>

            <div>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
                {missionText(isUk ? "Наукове призначення" : "Primary Cosmological Observable", isUk)}
              </span>
              <div style={{ fontSize: 12.5, color: "rgba(226, 232, 240, 0.85)", marginTop: 2, lineHeight: 1.4 }}>
                {missionText(activeFocal === "vis"
                  ? (isUk ? "Вимірювання космічного зсуву 1.5 млрд галактик з роздільною здатністю 0.1 кутової секунди." : "Cosmic shear shape measurements of 1.5 billion galaxies to 0.1 arcsec resolution.")
                  : (isUk ? "Фотометричні смуги Y, J, H та безщілинна спектроскопія баріонних акустичних осциляцій (BAO)." : "Near-IR photometric bands Y, J, H and slitless grism spectroscopy for 35M redshifts."), isUk)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
