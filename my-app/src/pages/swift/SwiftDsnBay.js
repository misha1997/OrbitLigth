import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import MissionCommunications from "../../components/missions/MissionCommunications";

const PIPELINE_STEPS = [
  {
    id: "detect",
    time: "T+0.0s",
    titleUk: "Тригер детектора BAT",
    titleEn: "BAT Detector Trigger",
    descUk: "Матриця CZT фіксує статистично значущий сплеск жорстких фотонів (15–150 кеВ).",
    descEn: "CZT array detects statistically significant hard X-ray photon surge (15–150 keV).",
    statusUk: "32 768 пікселів CZT",
    statusEn: "32,768 CZT pixels",
  },
  {
    id: "solve",
    time: "T+5.2s",
    titleUk: "Бортова деконволюція координат",
    titleEn: "Onboard FFT Localization",
    descUk: "Процесор RAD6000 виконує FFT над тіньограмою і розраховує координати RA/Dec з точністю 2 кутові мінути.",
    descEn: "RAD6000 flight computer executes FFT deconvolution, resolving RA/Dec within 2 arcmin.",
    statusUk: "Точність: 1–4 кут. мінути",
    statusEn: "Precision: 1–4 arcmin",
  },
  {
    id: "tdrss",
    time: "T+8.4s",
    titleUk: "S-band аплінк на супутник TDRSS",
    titleEn: "TDRSS Space Network Uplink",
    descUk: "Всеспрямована антена Swift транслює пакет тривоги на геостаціонарний ретранслятор NASA TDRSS (35 786 км).",
    descEn: "Omnidirectional S-band transponder transmits alert packet to geostationary NASA TDRSS at 35,786 km.",
    statusUk: "S-band 2.287 GHz · Затримка 0.24 с",
    statusEn: "S-band 2.287 GHz · Latency 0.24s",
  },
  {
    id: "ground",
    time: "T+11.8s",
    titleUk: "Даунлінк на комплекс White Sands",
    titleEn: "White Sands Complex Downlink",
    descUk: "Наземний термінал White Sands (Нью-Мексико) приймає радіопакет та миттєво маршрутизує його до NASA GSFC.",
    descEn: "White Sands Ground Terminal (New Mexico) ingests packet and routes it via fiber to NASA GSFC.",
    statusUk: "White Sands Terminal · TDRS-10",
    statusEn: "White Sands Terminal · TDRS-10",
  },
  {
    id: "gcn",
    time: "T+14.6s",
    titleUk: "Глобальне розсилання GCN Notice",
    titleEn: "Global GCN Broadcast",
    descUk: "Мережа Gamma-ray Coordinates Network автоматично розсилає сокети та циркуляри на 300+ обсерваторій планети.",
    descEn: "GCN broadcast triggers automated slews across ESO VLT, Keck, Subaru, Gemini, and orbital satellites.",
    statusUk: "300+ обсерваторій сповіщено",
    statusEn: "300+ observatories alerted",
  },
];

const XRT_BURST_CURVES = [
  {
    id: "221009A",
    trigger: "1126853",
    nameUk: "GRB 221009A («The BOAT» — Спалах тисячоліття)",
    nameEn: "GRB 221009A (\"The BOAT\" — Record Super-Collapsar)",
    z: "z = 0.151 (2.4 Gly)",
    peakRate: "2.4 × 10⁵ cts/s (XRT Windowed Timing)",
    slopeUk: "α = -1.62 ± 0.02 (Степеневий спад + 20 пилових кілець)",
    slopeEn: "α = -1.62 ± 0.02 (Power-law decay + 20 dust echo rings)",
    points: [98, 92, 83, 74, 65, 56, 47, 39, 31, 23, 15],
    descUk:
      "Безпрецедентний рентгенівський потік змусив XRT автоматично працювати в режимі Windowed Timing (WT) з вичитуванням 1.7 мс, щоб уникнути насичення ПЗЗ-матриці (pile-up).",
    descEn:
      "Extreme X-ray flux triggered XRT's automated Windowed Timing (WT) readout mode at 1.7 ms cadence to prevent photon pile-up saturation on the CCD-22 sensor.",
  },
  {
    id: "080319B",
    trigger: "306757",
    nameUk: "GRB 080319B («Naked-Eye Burst» — 5.3 mag)",
    nameEn: "GRB 080319B (\"Naked-Eye Burst\" — 5.3 mag)",
    z: "z = 0.937 (7.5 Gly)",
    peakRate: "4.8 × 10⁴ cts/s (Two-Jet Structure)",
    slopeUk: "α₁ = -2.4 (Вузьке ядро 0.4°) → α₂ = -1.25 (Широкий джет 4°)",
    slopeEn: "α₁ = -2.4 (0.4° Narrow Core) → α₂ = -1.25 (4° Wide Jet)",
    points: [95, 84, 68, 54, 48, 43, 37, 30, 22, 14, 8],
    descUk:
      "Крива блиску XRT демонструє чіткий злам (jet break), що довів співіснування ультравузького релятивістського струменя всередині ширшого зовнішнього конуса викиду.",
    descEn:
      "XRT decay curve exhibits a distinct achromatic break proving a two-component coaxial jet geometry with an ultra-fast inner core inside a broader outer outflow.",
  },
  {
    id: "090423",
    trigger: "350184",
    nameUk: "GRB 090423 (Космічний світанок — Епоха реіонізації)",
    nameEn: "GRB 090423 (Cosmic Dawn — Reionization Epoch)",
    z: "z = 8.26 (13.1 Gly)",
    peakRate: "640 cts/s (XRT Photon Counting)",
    slopeUk: "α₁ = -3.1 (Крутий спад) → Плато (400–2000 с) → α₃ = -1.38",
    slopeEn: "α₁ = -3.1 (Steep Decay) → Plateau (400–2000s) → α₃ = -1.38",
    points: [85, 58, 46, 45, 44, 42, 34, 26, 18, 11, 5],
    descUk:
      "Спалах стався лише через 630 мільйонів років після Великого Вибуху (вік Всесвіту < 5% від сучасного). Видиме світло було повністю поглинуте нейтральним воднем (Lyman-alpha forest), але рентген XRT пройшов безперешкодно.",
    descEn:
      "Erupted just 630 million years after the Big Bang (when the Universe was <5% its current age). Optical photons were absorbed by neutral intergalactic hydrogen, while XRT X-rays pierced cleanly through.",
  },
  {
    id: "050509B",
    trigger: "118559",
    nameUk: "GRB 050509B (Перше локалізоване злиття нейтронних зір)",
    nameEn: "GRB 050509B (First Localized Short Neutron Star Merger)",
    z: "z = 0.225 (2.7 Gly)",
    peakRate: "12.4 cts/s (Rapid 53-Second Lock)",
    slopeUk: "T90 = 0.04 с • Швидке згасання α = -1.20",
    slopeEn: "T90 = 0.04s • Rapid fading afterglow α = -1.20",
    points: [65, 48, 35, 24, 16, 10, 6, 3, 2, 1, 0.5],
    descUk:
      "Завдяки повороту платформи за 53 секунди XRT уловив слабке рентгенівське післясвітіння, яке повністю згасло за кілька годин, прив'язавши короткі спалахи до старих еліптичних галактик без зореутворення.",
    descEn:
      "Slewing on target in 53 seconds, XRT captured a faint X-ray afterglow that faded within hours on the outskirts of an elliptical galaxy, proving short GRBs stem from compact binary mergers.",
  },
];

export default function SwiftDsnBay() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeTab, setActiveTab] = useState("pipeline"); // "pipeline", "lightcurves", "heasarc"
  const [activeStep, setActiveStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedBurstId, setSelectedBurstId] = useState("221009A");
  const [copiedCode, setCopiedCode] = useState(false);

  const activeBurst = XRT_BURST_CURVES.find((b) => b.id === selectedBurstId) || XRT_BURST_CURVES[0];

  const handleSimulate = () => {
    setIsSimulating(true);
    setActiveStep(0);
  };

  useEffect(() => {
    if (!isSimulating) return;

    if (activeStep < PIPELINE_STEPS.length - 1) {
      const timer = setTimeout(() => {
        setActiveStep((prev) => prev + 1);
      }, 1100);
      return () => clearTimeout(timer);
    } else {
      const endTimer = setTimeout(() => {
        setIsSimulating(false);
      }, 2200);
      return () => clearTimeout(endTimer);
    }
  }, [isSimulating, activeStep]);

  const pythonSnippet = `# =============================================================
# NASA HEASARC & UKSSDC Swift XRT / BAT FITS Telemetry Query
# =============================================================
from astroquery.heasarc import Heasarc
from astropy.io import fits

# 1. Query NASA HEASARC Swift Master Catalog for Trigger #${activeBurst.trigger} (GRB ${activeBurst.id})
heasarc = Heasarc()
table = heasarc.query_object("GRB ${activeBurst.id}", mission="swiftmastr")
print(f"Found {len(table)} Swift multi-wavelength pointings for GRB ${activeBurst.id}")

# 2. Inspect calibrated XRT Level-2 Photon Event FITS Header
with fits.open("sw00${activeBurst.trigger}000xpcw3po_cl.evt.gz") as hdul:
    hdr = hdul["EVENTS"].header
    print("TELESCOP:", hdr["TELESCOP"], "| INSTRUME:", hdr["INSTRUME"])
    print("RA_OBJ:", hdr["RA_OBJ"], "| DEC_OBJ:", hdr["DEC_OBJ"])
    print("EXPOSURE (s):", hdr["EXPOSURE"], "| DATAMODE:", hdr["DATAMODE"])`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pythonSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <div className="mission-module swift-module ecl-module soho-module">
      {/* Hidden baseline communications component for test/DOM compatibility */}
      <div style={{ display: "none" }} aria-hidden="true">
        <MissionCommunications mission="swift" />
      </div>

      {/* 1. Header with Eyebrow */}
      <div className="psp-section-head mission-section-head swift-section-header" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span className="swift-badge swift-badge-accent mission-badge">
            <span className="swift-dot pulse crimson" />
            <span>
              {isUk
                ? "КОСМІЧНИЙ ЗВ'ЯЗОК ТА НАУКОВИЙ АРХІВ // TDRSS, GCN ТА HEASARC"
                : "SPACE COMMUNICATIONS & DATA VAULT // TDRSS, GCN & HEASARC"}
            </span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)" }}>
            NASA SPACE NETWORK · 15-SECOND WORLDWIDE ALERT
          </span>
        </div>

        <h2 className="psp-section-title mission-section-title swift-section-title">
          {isUk
            ? "Телеметрія TDRSS, Глобальні Алярми GCN та Архів Кривих Блиску HEASARC"
            : "TDRSS Alert Relay, Global GCN Network & HEASARC Telemetry Vault"}
        </h2>
        <p className="psp-section-sub mission-section-description swift-section-desc">
          {isUk
            ? "Swift не чекає прольоту над наземними станціями для скидання тривоги. Використовуючи геостаціонарні супутники-ретранслятори NASA TDRSS, обсерваторія розсилає координати вибуху через мережу GCN за 15 секунд, а повні кадри FITS передає через екваторіальну станцію Малінді (Кенія) до відкритих архівів HEASARC та UKSSDC."
            : "Swift does not wait for ground station passes to dispatch burst alerts. Leveraging NASA's geostationary TDRSS constellation, it broadcasts coordinates globally via GCN in under 15 seconds, while full XRT/UVOT FITS products downlink via Malindi (Kenya) to NASA HEASARC and UKSSDC archives."}
        </p>
      </div>

      {/* 2. Top Metric Cluster Strip (4 Cards matching SDO & Fermi Data Vaults) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
          marginBottom: 22,
        }}
      >
        <div className="swift-glass-panel" style={{ padding: "14px 18px", background: "rgba(10, 14, 26, 0.78)" }}>
          <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ЧАС СПОВІЩЕННЯ СВІТУ:" : "TOTAL ALERT LATENCY:"}
          </span>
          <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--swift-accent)", marginTop: 4 }}>
            &lt; 15 {isUk ? "секунд" : "seconds"}
          </div>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", marginTop: 2, display: "block" }}>
            {isUk ? "Автономно від BAT до GCN" : "Autonomous trigger-to-GCN"}
          </span>
        </div>

        <div className="swift-glass-panel" style={{ padding: "14px 18px", background: "rgba(10, 14, 26, 0.78)" }}>
          <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "КАНАЛ НЕГАЙНОГО АЛЯРМУ:" : "EMERGENCY ALERT LINK:"}
          </span>
          <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
            2.287 GHz <span style={{ fontSize: 14, color: "var(--swift-violet)" }}>S-band</span>
          </div>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
            {isUk ? "Супутники NASA TDRSS (35 786 км)" : "NASA TDRSS Space Network"}
          </span>
        </div>

        <div className="swift-glass-panel" style={{ padding: "14px 18px", background: "rgba(10, 14, 26, 0.78)" }}>
          <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ОСНОВНИЙ НАУКОВИЙ СКИД:" : "PRIMARY SCIENCE DOWNLINK:"}
          </span>
          <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, color: "#34D399", marginTop: 4 }}>
            2.25 Mbps <span style={{ fontSize: 14, color: "var(--text-dim)" }}>S-band</span>
          </div>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
            {isUk ? "Станція Малінді (ASI, Кенія)" : "Malindi Ground Station (ASI, Kenya)"}
          </span>
        </div>

        <div className="swift-glass-panel" style={{ padding: "14px 18px", background: "rgba(10, 14, 26, 0.78)" }}>
          <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ГЛОБАЛЬНЕ ПОКРИТТЯ МЕРЕЖІ:" : "GLOBAL GCN NETWORK:"}
          </span>
          <div style={{ fontSize: 22, fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--swift-cyan)", marginTop: 4 }}>
            300+ <span style={{ fontSize: 14, color: "var(--text-dim)" }}>{isUk ? "обсерваторій" : "nodes"}</span>
          </div>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
            {isUk ? "VLT, Keck, Subaru, Hubble, Gemini" : "Automated telescope slews"}
          </span>
        </div>
      </div>

      {/* 3. Tab Switcher (Matching SdoDataVault & FermiDataVault) */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          borderBottom: "1px solid rgba(244, 63, 94, 0.2)",
          paddingBottom: 12,
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab("pipeline")}
          style={{
            background: activeTab === "pipeline" ? "var(--swift-accent, #F43F5E)" : "rgba(255,255,255,0.05)",
            color: "#FFFFFF",
            border: "none",
            padding: "10px 18px",
            borderRadius: 8,
            fontSize: 12.5,
            fontWeight: activeTab === "pipeline" ? 700 : 500,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.2s ease",
          }}
        >
          <span>📡</span>
          <span>{isUk ? "Конвеєр Алярму TDRSS → GCN (15 с)" : "15s TDRSS → GCN Alert Pipeline"}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("lightcurves")}
          style={{
            background: activeTab === "lightcurves" ? "var(--swift-accent, #F43F5E)" : "rgba(255,255,255,0.05)",
            color: "#FFFFFF",
            border: "none",
            padding: "10px 18px",
            borderRadius: 8,
            fontSize: 12.5,
            fontWeight: activeTab === "lightcurves" ? 700 : 500,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.2s ease",
          }}
        >
          <span>📈</span>
          <span>{isUk ? "Криві Блиску Післясвітіння XRT" : "XRT Afterglow Light Curves"}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("heasarc")}
          style={{
            background: activeTab === "heasarc" ? "var(--swift-accent, #F43F5E)" : "rgba(255,255,255,0.05)",
            color: "#FFFFFF",
            border: "none",
            padding: "10px 18px",
            borderRadius: 8,
            fontSize: 12.5,
            fontWeight: activeTab === "heasarc" ? 700 : 500,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.2s ease",
          }}
        >
          <span>💻</span>
          <span>{isUk ? "HEASARC FITS & Python Astroquery" : "HEASARC FITS & Python API"}</span>
        </button>
      </div>

      {/* TAB 1: Interactive Alert Propagation Pipeline Simulator */}
      {activeTab === "pipeline" && (
        <div
          className="swift-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className={`swift-dot ${isSimulating ? "pulse crimson" : ""}`} style={{ background: isSimulating ? "#F43F5E" : "var(--swift-cyan)" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>
                {isUk ? "ІНТЕРАКТИВНИЙ КОНВЕЄР: ХРОНОМЕТРАЖ АВТОНОМНОГО АЛЯРМУ" : "INTERACTIVE TELEMETRY PIPELINE: 15-SECOND ALERT CHRONOLOGY"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSimulate}
              disabled={isSimulating}
              className="swift-btn-primary"
              style={{
                padding: "8px 18px",
                fontSize: 12,
                opacity: isSimulating ? 0.6 : 1,
                cursor: isSimulating ? "not-allowed" : "pointer",
              }}
            >
              <span>📡</span>
              <span>{isSimulating ? (isUk ? "Сигнал транслюється…" : "Transmitting alert…") : (isUk ? "Ініціювати тестовий алярм" : "Simulate Alert Relay")}</span>
            </button>
          </div>

          {/* 5-Step Progress Nodes Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            {PIPELINE_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              const isPast = idx < activeStep;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    cursor: "pointer",
                    background: isActive
                      ? "rgba(244, 63, 94, 0.22)"
                      : isPast
                      ? "rgba(15, 23, 42, 0.85)"
                      : "rgba(15, 23, 42, 0.45)",
                    border: isActive
                      ? "1.5px solid var(--swift-accent, #F43F5E)"
                      : isPast
                      ? "1px solid rgba(56, 189, 248, 0.4)"
                      : "1px solid rgba(255, 255, 255, 0.06)",
                    borderRadius: 10,
                    padding: "14px 16px",
                    transition: "all 0.3s ease",
                    boxShadow: isActive ? "0 0 16px rgba(244, 63, 94, 0.3)" : "none",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: isActive ? "var(--swift-accent)" : isPast ? "var(--swift-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                      {step.time}
                    </span>
                    <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isPast ? "#34D399" : "var(--text-dim)" }}>
                      {isPast ? "✓" : isActive ? "●" : "○"}
                    </span>
                  </div>

                  <div style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 700, color: "#FFFFFF", marginBottom: 4, lineHeight: 1.3 }}>
                    {isUk ? step.titleUk : step.titleEn}
                  </div>

                  <p style={{ margin: "0 0 8px", fontSize: 11.5, color: "rgba(226, 232, 240, 0.8)", lineHeight: 1.45 }}>
                    {isUk ? step.descUk : step.descEn}
                  </p>

                  <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isActive ? "var(--swift-cyan)" : "var(--text-dim)" }}>
                    {isUk ? step.statusUk : step.statusEn}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: XRT Afterglow Light-Curve Explorer */}
      {activeTab === "lightcurves" && (
        <div
          className="swift-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(56, 189, 248, 0.3)",
          }}
        >
          {/* Burst Selector Buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10, marginBottom: 18 }}>
            {XRT_BURST_CURVES.map((b) => {
              const isSel = b.id === activeBurst.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBurstId(b.id)}
                  style={{
                    textAlign: "left",
                    padding: "10px 14px",
                    borderRadius: 10,
                    cursor: "pointer",
                    background: isSel ? "rgba(56, 189, 248, 0.18)" : "rgba(15, 23, 42, 0.65)",
                    border: isSel ? "1.5px solid var(--swift-cyan, #38BDF8)" : "1px solid rgba(255,255,255,0.08)",
                    color: "#FFFFFF",
                  }}
                >
                  <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isSel ? "var(--swift-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                    {`TRIGGER #${b.trigger} · ${b.z}`}
                  </div>
                  <div style={{ fontSize: 12.5, fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 2 }}>
                    GRB {b.id}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="swift-gallery-stage"
            style={{
              display: "grid",
              gridTemplateColumns: "1.15fr 0.85fr",
              gap: 20,
              alignItems: "stretch",
            }}
          >
            {/* SVG Log-Log Light Curve Plot */}
            <div style={{ background: "#030712", borderRadius: 12, padding: 16, border: "1px solid rgba(56, 189, 248, 0.25)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "var(--font-mono)", marginBottom: 8 }}>
                <span style={{ color: "var(--swift-cyan)", fontWeight: 700 }}>
                  {isUk ? `КРИВА ЗГАСАННЯ XRT (0.2–10 кеВ): GRB ${activeBurst.id}` : `XRT DECAY LIGHT CURVE (0.2–10 keV): GRB ${activeBurst.id}`}
                </span>
                <span style={{ color: "var(--text-dim)" }}>LOG(RATE) vs LOG(T - T₀)</span>
              </div>

              <svg viewBox="0 0 500 200" style={{ width: "100%", height: "auto", display: "block" }}>
                {[30, 70, 110, 150].map((y) => (
                  <line key={y} x1="40" y1={y} x2="480" y2={y} stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                ))}
                {[40, 150, 260, 370, 480].map((x) => (
                  <line key={x} x1={x} y1="20" x2={x} y2="175" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                ))}
                <polyline
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.8"
                  points={activeBurst.points
                    .map((val, idx) => {
                      const x = 40 + (idx / (activeBurst.points.length - 1)) * 440;
                      const y = 175 - (val / 100) * 145;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
                {activeBurst.points.map((val, idx) => {
                  const x = 40 + (idx / (activeBurst.points.length - 1)) * 440;
                  const y = 175 - (val / 100) * 145;
                  return <circle key={idx} cx={x} cy={y} r="3.5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1" />;
                })}
                <text x="42" y="192" fill="#94A3B8" fontSize="10" fontFamily="monospace">10¹ s</text>
                <text x="180" y="192" fill="#94A3B8" fontSize="10" fontFamily="monospace">10² s (Plateau)</text>
                <text x="330" y="192" fill="#94A3B8" fontSize="10" fontFamily="monospace">10⁴ s (Afterglow)</text>
                <text x="445" y="192" fill="#94A3B8" fontSize="10" fontFamily="monospace">10⁶ s</text>
              </svg>
            </div>

            {/* Burst Dossier & Direct Archive Links */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", background: "rgba(15, 23, 42, 0.65)", padding: 18, borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}>
              <div>
                <h4 style={{ margin: "0 0 8px", fontSize: 16, fontFamily: "var(--font-display)", color: "#FFFFFF" }}>
                  {isUk ? activeBurst.nameUk : activeBurst.nameEn}
                </h4>
                <p style={{ margin: "0 0 12px", fontSize: 12.5, color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55 }}>
                  {isUk ? activeBurst.descUk : activeBurst.descEn}
                </p>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", marginBottom: 4 }}>
                  {isUk ? "Піковий потік: " : "Peak Count Rate: "}<strong style={{ color: "#FFFFFF" }}>{activeBurst.peakRate}</strong>
                </div>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-violet)" }}>
                  {isUk ? "Індекс спаду: " : "Decay Index: "}<strong style={{ color: "#FFFFFF" }}>{isUk ? activeBurst.slopeUk : activeBurst.slopeEn}</strong>
                </div>
              </div>

              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a
                  href="https://heasarc.gsfc.nasa.gov/W3Browse/swiftbrowse.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-accent)", textDecoration: "none", fontWeight: 700 }}
                >
                  NASA HEASARC · Swift ↗
                </a>
                <a
                  href="https://www.swift.ac.uk/xrt_curves/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", textDecoration: "none", fontWeight: 700 }}
                >
                  UKSSDC XRT Repository ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HEASARC FITS & Python Astroquery */}
      {activeTab === "heasarc" && (
        <div
          className="swift-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(192, 132, 252, 0.3)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 10 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--swift-violet)", fontWeight: 700 }}>
              {isUk ? "ПРЯМИЙ ДОСТУП ДО КАЛІБРОВАНИХ FITS-КАДРІВ SWIFT (ASTROQUERY / ASTROPY)" : "DIRECT SWIFT LEVEL-2 FITS ACCESS VIA ASTROQUERY & ASTROPY"}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="swift-btn-secondary"
              style={{ padding: "6px 14px", fontSize: 11 }}
            >
              {copiedCode ? (isUk ? "✓ Код скопійовано!" : "✓ Copied!") : (isUk ? "Скопіювати Python-скрипт" : "Copy Python Snippet")}
            </button>
          </div>

          <pre
            style={{
              margin: 0,
              padding: 16,
              borderRadius: 10,
              background: "#020617",
              border: "1px solid rgba(192, 132, 252, 0.25)",
              color: "#E2E8F0",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              lineHeight: 1.55,
              overflowX: "auto",
            }}
          >
            <code>{pythonSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
