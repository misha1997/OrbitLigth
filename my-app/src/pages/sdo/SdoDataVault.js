import { useState, useEffect, useMemo } from "react";

const JSOC_SERIES = [
  {
    name: "aia.lev1_euv_12s",
    cadenceUk: "12 секунд",
    cadenceEn: "12 seconds",
    descriptionUk: "Калібровані наукові кадри AIA високої роздільності 4096×4096 для всіх 7 каналів екстремального УФ.",
    descriptionEn: "Level 1 calibrated 4096×4096 full-disk EUV imagery across all 7 extreme ultraviolet bands.",
    sampleQuery: "aia.lev1_euv_12s[2024.05.10_00:00:00_TAI/10m][171]",
    headerKeys: [
      { key: "TELESCOP", val: "'SDO/NASA'", descUk: "Космічна обсерваторія SDO" },
      { key: "INSTRUME", val: "'AIA'", descUk: "Комплекс 4 телескопів AIA" },
      { key: "WAVELNTH", val: "171.0", descUk: "Довжина хвилі (Ångström)" },
      { key: "EXPTIME", val: "2.00034", descUk: "Час експозиції матриці (сек)" },
      { key: "QUALITY", val: "0x00000000", descUk: "Статус якості (0 = Бездоганно)" },
      { key: "CDELT1", val: "0.599733", descUk: "Роздільність по X (arcsec/pixel)" },
    ],
  },
  {
    name: "hmi.M_720s",
    cadenceUk: "720 секунд (12 хв)",
    cadenceEn: "720 seconds (12 min)",
    descriptionUk: "Повні карти магнітного поля прямої видимості фотосфери Сонця (Line-of-Sight Magnetograms).",
    descriptionEn: "Full-disk line-of-sight photospheric magnetic field maps calibrated at 12-minute cadence.",
    sampleQuery: "hmi.M_720s[2024.05.10_00:00:00_TAI/2h]",
    headerKeys: [
      { key: "TELESCOP", val: "'SDO/NASA'", descUk: "Космічна обсерваторія SDO" },
      { key: "INSTRUME", val: "'HMI_SIDE1'", descUk: "Магнітометр HMI" },
      { key: "WAVELNTH", val: "6173.3", descUk: "Спектральна лінія заліза Fe I" },
      { key: "POLARIZ", val: "'CIRCULAR'", descUk: "Кругова поляризація Зеемана" },
      { key: "BUNIT", val: "'Gauss'", descUk: "Одиниці вимірювання напруженості" },
      { key: "QUALITY", val: "0x00000000", descUk: "Статус якості (0 = Бездоганно)" },
    ],
  },
  {
    name: "hmi.sharp_720s",
    cadenceUk: "720 секунд (12 хв)",
    cadenceEn: "720 seconds (12 min)",
    descriptionUk: "Векторні магнітні поля активних областей сонячних плям (Space-Weather HMI Active Region Patches).",
    descriptionEn: "Definitive vector magnetic field patches mapped around high-risk solar active regions.",
    sampleQuery: "hmi.sharp_720s[][2024.05.10_12:00:00_TAI][? (NOAA_AR == 13664) ?]",
    headerKeys: [
      { key: "TELESCOP", val: "'SDO/NASA'", descUk: "Космічна обсерваторія SDO" },
      { key: "INSTRUME", val: "'HMI'", descUk: "Векторний спектрополяриметр" },
      { key: "NOAA_AR", val: "13664", descUk: "Номер активної області NOAA" },
      { key: "USFLUX", val: "3.42e+22", descUk: "Загальний беззнаковий потік (Mx)" },
      { key: "R_VALUE", val: "5.82", descUk: "Логарифмічний градієнт спалаху" },
      { key: "QUALITY", val: "0x00000000", descUk: "Статус якості (0 = Бездоганно)" },
    ],
  },
  {
    name: "eve.level2_evl",
    cadenceUk: "10 секунд",
    cadenceEn: "10 seconds",
    descriptionUk: "Спектрофотометрія абсолютного потоку випромінювання сонячної корони (0.1–105 нм) для моделювання іоносфери.",
    descriptionEn: "EUV spectral irradiance variations from 0.1 to 105 nm driving Earth's thermospheric heating.",
    sampleQuery: "eve.level2_evl[2024.05.10_00:00:00/1d]",
    headerKeys: [
      { key: "TELESCOP", val: "'SDO/NASA'", descUk: "Космічна обсерваторія SDO" },
      { key: "INSTRUME", val: "'EVE'", descUk: "Спектрометр EVE" },
      { key: "DATATYPE", val: "'IRRADIANCE'", descUk: "Абсолютний спектральний потік" },
      { key: "SPECTRES", val: "0.1 nm", descUk: "Спектральна роздільність" },
      { key: "QUALITY", val: "0x00000000", descUk: "Статус якості (0 = Бездоганно)" },
    ],
  },
];

export default function SdoDataVault({ isUk }) {
  const [activeTab, setActiveTab] = useState("swpc"); // "swpc", "fits", "downlink"

  // 1. NOAA SWPC REAL-TIME FLARE & KP MONITOR STATE
  const [swpcData, setSwpcData] = useState({
    fluxList: [],
    latest: null,
    peak: null,
    flareClass: "C1.9",
    flareColor: "#F59E0B",
    kp: 2.67,
    kpStatusUk: "Спокійно (G0)",
    kpStatusEn: "Calm (G0)",
    timestamp: new Date().toISOString(),
    loading: true,
  });

  const parseFlareClass = (flux) => {
    if (!flux || flux <= 0) return { label: "A0.0", color: "#10B981" };
    if (flux < 1e-7) {
      return { label: `A${(flux / 1e-8).toFixed(1)}`, color: "#10B981" };
    }
    if (flux < 1e-6) {
      return { label: `B${(flux / 1e-7).toFixed(1)}`, color: "#38BDF8" };
    }
    if (flux < 1e-5) {
      return { label: `C${(flux / 1e-6).toFixed(1)}`, color: "#F59E0B" };
    }
    if (flux < 1e-4) {
      return { label: `M${(flux / 1e-5).toFixed(1)}`, color: "#EA580C" };
    }
    return { label: `X${(flux / 1e-4).toFixed(1)}`, color: "#E11D48" };
  };

  useEffect(() => {
    let isMounted = true;

    async function fetchSwpc() {
      try {
        // Fetch 6-hour X-ray flux
        const xRes = await fetch("https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json");
        let xText = await xRes.text();
        xText = xText.trim();
        if (!xText.endsWith("]")) {
          const lastBrace = xText.lastIndexOf("}");
          if (lastBrace !== -1) xText = xText.slice(0, lastBrace + 1) + "]";
        }
        const xJson = JSON.parse(xText);
        const filtered = Array.isArray(xJson) ? xJson.filter((d) => d.energy === "0.1-0.8nm") : [];

        // Fetch Planetary K-index
        let currentKp = 2.67;
        try {
          const kpRes = await fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json");
          const kpJson = await kpRes.json();
          if (Array.isArray(kpJson) && kpJson.length > 0) {
            const lastKp = kpJson[kpJson.length - 1];
            if (lastKp && typeof lastKp.Kp === "number") currentKp = lastKp.Kp;
          }
        } catch (e) {
          console.warn("Kp fetch fallback:", e);
        }

        if (!isMounted) return;

        if (filtered.length > 0) {
          const latest = filtered[filtered.length - 1];
          let peak = latest;
          for (const item of filtered) {
            if (item.flux > peak.flux) peak = item;
          }

          const flare = parseFlareClass(latest.flux);

          let kpUk = "Спокійно (G0)";
          let kpEn = "Calm (G0)";
          if (currentKp >= 5 && currentKp < 6) {
            kpUk = "Слабка буря (G1)";
            kpEn = "Minor Storm (G1)";
          } else if (currentKp >= 6 && currentKp < 7) {
            kpUk = "Помірна буря (G2)";
            kpEn = "Moderate Storm (G2)";
          } else if (currentKp >= 7) {
            kpUk = "Сильна буря (G3+)";
            kpEn = "Strong Storm (G3+)";
          } else if (currentKp >= 4) {
            kpUk = "Активне поле (G0)";
            kpEn = "Active Field (G0)";
          }

          setSwpcData({
            fluxList: filtered,
            latest,
            peak,
            flareClass: flare.label,
            flareColor: flare.color,
            kp: currentKp,
            kpStatusUk: kpUk,
            kpStatusEn: kpEn,
            timestamp: latest.time_tag || new Date().toISOString(),
            loading: false,
          });
        }
      } catch (err) {
        console.warn("NOAA SWPC live fetch fallback:", err);
        if (isMounted) {
          setSwpcData((prev) => ({
            ...prev,
            loading: false,
          }));
        }
      }
    }

    fetchSwpc();
    const interval = setInterval(fetchSwpc, 60000); // 1 minute auto-refresh
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // 2. STANFORD JSOC DRMS / FITS STATE
  const [selectedSeriesName, setSelectedSeriesName] = useState("aia.lev1_euv_12s");
  const [copiedCode, setCopiedCode] = useState(false);

  const currentSeries = useMemo(
    () => JSOC_SERIES.find((s) => s.name === selectedSeriesName) || JSOC_SERIES[0],
    [selectedSeriesName]
  );

  const pythonSnippet = useMemo(() => {
    return `# ========================================================
# Stanford JSOC & NASA SDO Direct FITS Exporter via SunPy
# ========================================================
from sunpy.net import Fido, attrs as a
import astropy.units as u

# 1. Пошук каліброваних кадрів у базі JSOC: ${currentSeries.name}
query = Fido.search(
    a.Time("2024-05-10 00:00:00", "2024-05-10 00:05:00"),
    a.Instrument.aia if "aia" in "${currentSeries.name}" else a.Instrument.hmi,
    a.Wavelength(171 * u.AA) if "aia" in "${currentSeries.name}" else a.Physobs.los_magnetic_field
)

print(f"Знайдено наукових FITS-кадрів: {query.file_num}")

# 2. Пряме завантаження сирих FITS рівня Level 1
downloaded_files = Fido.fetch(query[0, 0:2], path="./sdo_data/{file}")
print("Файли успішно завантажено:", downloaded_files)`;
  }, [currentSeries.name]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pythonSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2400);
  };

  return (
    <div className="psp-wrap" style={{ marginBottom: 48 }}>
      {/* Section Head */}
      <div className="psp-section-head" style={{ marginBottom: 20 }}>
        <div className="psp-badge psp-badge-gold" style={{ marginBottom: 12 }}>
          <span className="psp-dot pulse gold" />
          <span>
            {isUk
              ? "ТЕЛЕМЕТРІЯ ТА НАУКОВИЙ АРХІВ // ПОТІК 1.5 ТБ/ДОБУ // РОЗДІЛ 06"
              : "TELEMETRY & SCIENCE ARCHIVE // 1.5 TB/DAY STREAM // SECTION 06"}
          </span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "SDO Signals & Raw Data Vault:" : "SDO Signals & Raw Data Vault:"} <br />
          <span className="psp-glow-text" style={{ color: "var(--sdo-accent, #F59E0B)" }}>
            {isUk
              ? "Прямий Доступ до Наукових Кадрів FITS, JSOC та NOAA SWPC"
              : "Direct Access to Science FITS, Stanford JSOC & NOAA SWPC"}
          </span>
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "SDO генерує найбільший щоденний науковий потік даних серед усіх місій NASA — 1.5 терабайта щодоби. Досліджуйте живі рентгенівські спалахи NOAA SWPC, відкритий каталог FITS Stanford JSOC та безперервний радіоканал зв'язку Ka-діапазону 130 Мбіт/с."
            : "Generating 1.5 terabytes of uncompressed science files every single day, SDO represents the most prolific space data stream in NASA history. Monitor real-time NOAA SWPC solar flares, inspect open Stanford JSOC FITS archives, and explore the dedicated 130 Mbps Ka-band microwave downlink."}
        </p>
      </div>

      {/* 4 Telemetry Metrics Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div className="sdo-glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            {isUk ? "ДОБОВИЙ ОБСЯГ ДАНИХ" : "DAILY DATA INGEST"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: "var(--sdo-accent, #F59E0B)", marginBottom: 2 }}>
            1.5 TB / day
          </div>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>
            {isUk ? "57 600 кадрів 4096×4096 щодоби" : "57,600 4096×4096 frames daily"}
          </div>
        </div>

        <div className="sdo-glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            {isUk ? "ПОТОЧНИЙ СПАЛАХ СВІТИЛА (NOAA)" : "CURRENT SOLAR FLARE"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: swpcData.flareColor, marginBottom: 2, display: "flex", alignItems: "center", gap: 8 }}>
            <span>{swpcData.flareClass}</span>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,0.1)", color: "#fff", fontWeight: 600 }}>
              {isUk ? "НАЖИВО" : "LIVE"}
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>
            {isUk ? "GOES-18 Primary • 0.1–0.8 nm" : "GOES-18 Primary • 0.1–0.8 nm"}
          </div>
        </div>

        <div className="sdo-glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            {isUk ? "ПРОПУСКНА ЗДАТНІСТЬ KA-BAND" : "KA-BAND DATA RATE"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: "#10b981", marginBottom: 2 }}>
            130 Mbps
          </div>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>
            {isUk ? "Частота 26.0 ГГц на White Sands" : "26.0 GHz carrier to White Sands"}
          </div>
        </div>

        <div className="sdo-glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            {isUk ? "ГЕОМАГНІТНИЙ ІНДЕКС KP" : "PLANETARY KP INDEX"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: swpcData.kp >= 5 ? "#E11D48" : "#38bdf8", marginBottom: 2 }}>
            Kp {swpcData.kp.toFixed(1)}
          </div>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>
            {isUk ? swpcData.kpStatusUk : swpcData.kpStatusEn}
          </div>
        </div>
      </div>

      {/* Main Interactive Terminal Panel */}
      <div className="sdo-glass-panel" style={{ padding: 24, borderRadius: 18 }}>
        {/* Navigation Tabs Header */}
        <div
          style={{
            display: "flex",
            gap: 10,
            borderBottom: "1px solid var(--sdo-border)",
            paddingBottom: 14,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            className={`psp-preset-btn ${activeTab === "swpc" ? "active" : ""}`}
            onClick={() => setActiveTab("swpc")}
            style={{
              fontSize: 12,
              padding: "9px 18px",
              borderRadius: 8,
              background: activeTab === "swpc" ? "rgba(245, 158, 11, 0.2)" : undefined,
              borderColor: activeTab === "swpc" ? "var(--sdo-accent)" : undefined,
              color: activeTab === "swpc" ? "var(--sdo-accent)" : undefined,
              fontWeight: activeTab === "swpc" ? 700 : 500,
            }}
          >
            ⚡ {isUk ? "Оперативний Спалаховий Монітор (NOAA SWPC Live)" : "Solar Flare Monitor (NOAA SWPC Live)"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${activeTab === "fits" ? "active" : ""}`}
            onClick={() => setActiveTab("fits")}
            style={{
              fontSize: 12,
              padding: "9px 18px",
              borderRadius: 8,
              background: activeTab === "fits" ? "rgba(245, 158, 11, 0.2)" : undefined,
              borderColor: activeTab === "fits" ? "var(--sdo-accent)" : undefined,
              color: activeTab === "fits" ? "var(--sdo-accent)" : undefined,
              fontWeight: activeTab === "fits" ? 700 : 500,
            }}
          >
            🔬 {isUk ? "Науковий Архів FITS (Stanford JSOC DRMS)" : "Science FITS Archive (Stanford JSOC DRMS)"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${activeTab === "downlink" ? "active" : ""}`}
            onClick={() => setActiveTab("downlink")}
            style={{
              fontSize: 12,
              padding: "9px 18px",
              borderRadius: 8,
              background: activeTab === "downlink" ? "rgba(245, 158, 11, 0.2)" : undefined,
              borderColor: activeTab === "downlink" ? "var(--sdo-accent)" : undefined,
              color: activeTab === "downlink" ? "var(--sdo-accent)" : undefined,
              fontWeight: activeTab === "downlink" ? 700 : 500,
            }}
          >
            📡 {isUk ? "Радіолінк Ka-Band 130 Мбіт/с (White Sands)" : "Ka-Band 130 Mbps Downlink (White Sands)"}
          </button>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: NOAA SWPC REAL-TIME SOLAR FLARE & KP MONITOR       */}
        {/* ========================================================= */}
        {activeTab === "swpc" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
                  {isUk ? "Оперативний спалаховий монітор NOAA Space Weather Prediction Center" : "NOAA SWPC Real-Time Solar Flare & Radiation Monitor"}
                </h3>
                <p style={{ fontSize: 13, color: "var(--text-dim)", margin: 0 }}>
                  {isUk
                    ? "Прямі дані рентгенівських сенсорів XRS супутників GOES / SDO із затримкою менше 1 хвилини. Класифікація сонячних спалахів у реальному часі:"
                    : "Direct sub-minute XRS flux feed from GOES/SDO primary telemetry. Real-time solar flare classification:"}
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "rgba(16, 185, 129, 0.12)",
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    color: "#10b981",
                    fontSize: 11,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                  }}
                >
                  <span className="psp-dot pulse" style={{ background: "#10b981", width: 6, height: 6 }} />
                  <span>{isUk ? "СИНХРОНІЗАЦІЯ КОЖНУ ХВИЛИНУ" : "1-MIN REAL-TIME SYNC"}</span>
                </span>
              </div>
            </div>

            {/* Flare Scale Visual Meter (A -> B -> C -> M -> X) */}
            <div
              style={{
                background: "rgba(7, 9, 19, 0.8)",
                border: "1px solid var(--sdo-border)",
                borderRadius: 14,
                padding: "18px 22px",
                marginBottom: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      fontFamily: "var(--font-display)",
                      color: swpcData.flareColor,
                      lineHeight: 1,
                      textShadow: `0 0 20px ${swpcData.flareColor}`,
                    }}
                  >
                    {swpcData.flareClass}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                      {isUk ? "ПОТОЧНИЙ РЕНТГЕНІВСЬКИЙ ПОТІК" : "INSTANTANEOUS X-RAY FLUX"}
                    </div>
                    <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "#fff", fontWeight: 700 }}>
                      {swpcData.latest ? `${swpcData.latest.flux.toExponential(2)} W/m²` : "1.95e-06 W/m²"}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                    {isUk ? "ПІК ЗА ОСТАННІ 6 ГОДИН" : "6-HOUR WINDOW PEAK"}
                  </div>
                  <div style={{ fontSize: 15, fontFamily: "var(--font-mono)", color: "var(--sdo-accent)", fontWeight: 700 }}>
                    {swpcData.peak ? parseFlareClass(swpcData.peak.flux).label : "C2.4"}
                  </div>
                </div>
              </div>

              {/* Classification Spectrum Bar */}
              <div style={{ position: "relative", height: 10, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden", display: "flex" }}>
                <div style={{ flex: 1, background: "#10b981", opacity: 0.6 }} title="Class A (Quiet)" />
                <div style={{ flex: 1, background: "#38bdf8", opacity: 0.6 }} title="Class B (Low)" />
                <div style={{ flex: 1, background: "#f59e0b", opacity: 0.8 }} title="Class C (Moderate)" />
                <div style={{ flex: 1, background: "#ea580c", opacity: 0.9 }} title="Class M (Major Alert)" />
                <div style={{ flex: 1, background: "#e11d48", opacity: 1.0 }} title="Class X (Extreme Storm)" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                <span>A (&lt;10⁻⁷)</span>
                <span>B (10⁻⁷)</span>
                <span>C (10⁻⁶)</span>
                <span>M (10⁻⁵) [ALERT]</span>
                <span>X (≥10⁻⁴) [EXTREME]</span>
              </div>
            </div>

            {/* 6-Hour X-Ray Flux SVG Sparkline Curve */}
            <div
              style={{
                background: "rgba(7, 9, 19, 0.85)",
                border: "1px solid var(--sdo-border)",
                borderRadius: 14,
                padding: "16px 20px",
                marginBottom: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#fff", fontWeight: 700 }}>
                  {isUk ? "Графік сонячного рентгенівського потоку за 6 годин (0.1–0.8 нм)" : "6-Hour Solar X-Ray Flux Profile (0.1–0.8 nm)"}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? "Логарифмічна шкала Вт/м²" : "Logarithmic W/m² scale"}
                </span>
              </div>

              {/* Responsive SVG Sparkline */}
              <div style={{ width: "100%", height: 160, position: "relative" }}>
                <svg
                  viewBox="0 0 600 160"
                  style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="fluxGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Threshold Grid Lines: B, C, M, X */}
                  <line x1="0" y1="130" x2="600" y2="130" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                  <text x="595" y="126" textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">B (10⁻⁷)</text>

                  <line x1="0" y1="85" x2="600" y2="85" stroke="rgba(245,158,11,0.2)" strokeDasharray="3 3" />
                  <text x="595" y="81" textAnchor="end" fill="#f59e0b" fontSize="9" fontFamily="monospace">C (10⁻⁶)</text>

                  <line x1="0" y1="35" x2="600" y2="35" stroke="rgba(234,88,12,0.3)" strokeDasharray="3 3" />
                  <text x="595" y="31" textAnchor="end" fill="#ea580c" fontSize="9" fontFamily="monospace">M (10⁻⁵)</text>

                  {/* Dynamic Points or Fallback Path */}
                  {(() => {
                    const list = swpcData.fluxList;
                    if (!list || list.length < 2) {
                      const dummy = "M 0,95 Q 150,105 250,80 T 450,55 T 600,75";
                      return (
                        <>
                          <path d={`${dummy} L 600,160 L 0,160 Z`} fill="url(#fluxGrad)" />
                          <path d={dummy} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                        </>
                      );
                    }

                    const minLog = -8;
                    const maxLog = -4;
                    const coords = list.map((item, idx) => {
                      const x = (idx / (list.length - 1)) * 600;
                      const logVal = Math.log10(Math.max(item.flux, 1e-8));
                      const norm = (logVal - minLog) / (maxLog - minLog);
                      const y = Math.max(10, Math.min(150, 150 - norm * 140));
                      return [x, y];
                    });

                    const pathStr = coords.reduce((acc, pt, i) => `${acc} ${i === 0 ? "M" : "L"} ${pt[0].toFixed(1)},${pt[1].toFixed(1)}`, "");
                    const areaStr = `${pathStr} L 600,160 L 0,160 Z`;

                    return (
                      <>
                        <path d={areaStr} fill="url(#fluxGrad)" />
                        <path d={pathStr} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                <span>-6 годин</span>
                <span>-4 години</span>
                <span>-2 години</span>
                <span style={{ color: "var(--sdo-accent)", fontWeight: 700 }}>Зараз (Live UTC)</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                href="https://www.swpc.noaa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="psp-btn psp-btn-gold"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 8,
                  fontSize: 12,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                <span>⚡</span>
                <span>{isUk ? "NOAA SWPC Operations Dashboard" : "NOAA SWPC Operations Dashboard"}</span>
              </a>

              <a
                href="https://www.swpc.noaa.gov/products/goes-x-ray-flux"
                target="_blank"
                rel="noopener noreferrer"
                className="psp-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 8,
                  fontSize: 12,
                  textDecoration: "none",
                  fontWeight: 600,
                  border: "1px solid var(--sdo-border)",
                  color: "#fff",
                }}
              >
                <span>📊</span>
                <span>{isUk ? "Оригінальні графіки GOES X-Ray" : "GOES X-Ray Primary Plots"}</span>
              </a>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: STANFORD JSOC DRMS / FITS SCIENCE ARCHIVE          */}
        {/* ========================================================= */}
        {activeTab === "fits" && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
                {isUk ? "Прямий експорт наукових FITS через Stanford JSOC DRMS" : "Direct FITS Ingestion via Stanford JSOC DRMS"}
              </h3>
              <p style={{ fontSize: 13, color: "var(--text-dim)", margin: 0 }}>
                {isUk
                  ? "Центр Stanford Joint Science Operations Center (JSOC) обслуговує понад 450 мільйонів наукових файлів FITS. Виберіть наукову серію для інспекції структури заголовка:"
                  : "Stanford's Joint Science Operations Center (JSOC) operates 450+ million calibrated FITS records. Select a science series to inspect header schema:"}
              </p>
            </div>

            {/* Series Selector Buttons */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
              {JSOC_SERIES.map((ser) => {
                const isSel = ser.name === selectedSeriesName;
                return (
                  <button
                    key={ser.name}
                    type="button"
                    onClick={() => setSelectedSeriesName(ser.name)}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11.5,
                      fontWeight: isSel ? 700 : 500,
                      padding: "7px 12px",
                      borderRadius: 6,
                      background: isSel ? "var(--sdo-accent)" : "rgba(255,255,255,0.06)",
                      color: isSel ? "#070913" : "#cbd5e1",
                      border: "1px solid rgba(255,255,255,0.15)",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {ser.name}
                  </button>
                );
              })}
            </div>

            {/* Series Description & FITS Header Card */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginBottom: 20,
              }}
            >
              {/* Series Info */}
              <div style={{ background: "rgba(7, 9, 19, 0.75)", border: "1px solid var(--sdo-border)", borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--sdo-accent)", fontWeight: 700, marginBottom: 4 }}>
                  SERIES RECORD: {currentSeries.name}
                </div>
                <div style={{ fontSize: 13.5, color: "#fff", lineHeight: 1.5, marginBottom: 12 }}>
                  {isUk ? currentSeries.descriptionUk : currentSeries.descriptionEn}
                </div>

                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 4 }}>
                  {isUk ? "ЧАСТОТА КАДРІВ:" : "SAMPLING CADENCE:"}
                </div>
                <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "#38bdf8", fontWeight: 700, marginBottom: 14 }}>
                  {isUk ? currentSeries.cadenceUk : currentSeries.cadenceEn}
                </div>

                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 4 }}>
                  {isUk ? "ПРИКЛАД JSOC ЗАПИТУ:" : "JSOC DRMS QUERY SYNTAX:"}
                </div>
                <div style={{ background: "#050711", padding: "8px 12px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.1)", fontSize: 11, fontFamily: "var(--font-mono)", color: "#f59e0b", wordBreak: "break-all" }}>
                  {currentSeries.sampleQuery}
                </div>
              </div>

              {/* FITS Header Inspector */}
              <div style={{ background: "rgba(5, 7, 15, 0.95)", border: "1px solid rgba(56, 189, 248, 0.3)", borderRadius: 12, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 6 }}>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#38bdf8", fontWeight: 700 }}>
                    FITS HEADER CARD SCHEMA
                  </span>
                  <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                    NAXIS=2 • 4096×4096
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {currentSeries.headerKeys.map((k) => (
                    <div key={k.key} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "var(--font-mono)" }}>
                      <span style={{ color: "#f59e0b", fontWeight: 700 }}>{k.key}</span>
                      <span style={{ color: "#fff" }}>= {k.val}</span>
                      <span style={{ color: "var(--text-dim)", fontSize: 10 }}>/ {k.descUk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Python / SunPy Query Generator Code Snippet */}
            <div style={{ position: "relative", marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0c0e1e", border: "1px solid var(--sdo-border)", borderBottom: "none", borderTopLeftRadius: 10, borderTopRightRadius: 10, padding: "8px 14px" }}>
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#94a3b8" }}>
                  🐍 Python (SunPy / Astropy) Script
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 6,
                    background: copiedCode ? "#10b981" : "rgba(245, 158, 11, 0.15)",
                    border: "1px solid rgba(245, 158, 11, 0.4)",
                    color: copiedCode ? "#fff" : "var(--sdo-accent)",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {copiedCode ? (isUk ? "✓ Скопійовано!" : "✓ Copied!") : (isUk ? "Копіювати код" : "Copy Code")}
                </button>
              </div>
              <pre
                style={{
                  margin: 0,
                  background: "#05060f",
                  border: "1px solid var(--sdo-border)",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  padding: "14px 18px",
                  color: "#38bdf8",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11.5,
                  lineHeight: 1.5,
                  overflowX: "auto",
                }}
              >
                <code>{pythonSnippet}</code>
              </pre>
            </div>

            {/* External JSOC Portal Link */}
            <a
              href="http://jsoc.stanford.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="psp-btn psp-btn-gold"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 16px",
                borderRadius: 8,
                fontSize: 12,
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              <span>🌐</span>
              <span>{isUk ? "Відкрити Stanford JSOC Data Portal" : "Open Stanford JSOC Data Portal"}</span>
            </a>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: SDO KA-BAND TELEMETRY & WHITE SANDS DOWNLINK       */}
        {/* ========================================================= */}
        {activeTab === "downlink" && (
          <div>
            <div style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
                {isUk ? "Наземний термінальний комплекс White Sands та радіоканал Ka-діапазону" : "White Sands Complex & 130 Mbps Ka-Band Microwave Downlink"}
              </h3>
              <p style={{ fontSize: 13, color: "var(--text-dim)", margin: 0 }}>
                {isUk
                  ? "Для скидання нестисненого потоку 1.5 ТБ/добу NASA побудувало виділену наземну станцію у пустелі Нью-Мексико (White Sands Complex). Дві 18-метрові повноповоротні антени ведуть безперервний прийом сигналу на частоті 26.0 ГГц."
                  : "To support SDO's uncompressed 1.5 TB/day data stream, NASA constructed a dedicated ground station in New Mexico. Dual 18-meter dishes maintain continuous Ka-band reception at 26.0 GHz."}
              </p>
            </div>

            {/* Technical Architecture Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <div style={{ background: "rgba(7, 9, 19, 0.75)", border: "1px solid var(--sdo-border)", borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--sdo-accent)", fontWeight: 700, marginBottom: 4 }}>
                  {isUk ? "БОРТОВИЙ ПЕРЕДАВАЧ SDO" : "SDO ONBOARD TRANSMITTER"}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
                  2× TWTA (Travelling Wave Tube)
                </div>
                <p style={{ fontSize: 12.5, color: "#cbd5e1", lineHeight: 1.5, margin: 0 }}>
                  {isUk
                    ? "Дві антени Ka-діапазону діаметром 0.75 м з вуглепластику Carbon-SiC на двовісних карданах. Передавачі потужністю 10 Вт підтримують цілодобовий лок на Нью-Мексико."
                    : "Dual 0.75m steerable carbon-SiC dishes on two-axis gimbals driven by 10W TWTAs maintaining continuous lock on New Mexico."}
                </p>
              </div>

              <div style={{ background: "rgba(7, 9, 19, 0.75)", border: "1px solid var(--sdo-border)", borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#38bdf8", fontWeight: 700, marginBottom: 4 }}>
                  {isUk ? "НАЗЕМНИЙ ТЕРМІНАЛ WHITE SANDS" : "WHITE SANDS GROUND STATION"}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
                  2× 18m Cassegrain Antennas
                </div>
                <p style={{ fontSize: 12.5, color: "#cbd5e1", lineHeight: 1.5, margin: 0 }}>
                  {isUk
                    ? "Станція розташована у зоні з мінімальною хмарністю та вологістю для виключення атмосферного поглинання 26 ГГц дощем (rain fade margin > 10 dB)."
                    : "Located in arid New Mexico desert to minimize 26 GHz atmospheric water vapor absorption, sustaining >10 dB rain fade margin."}
                </p>
              </div>

              <div style={{ background: "rgba(7, 9, 19, 0.75)", border: "1px solid var(--sdo-border)", borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#10b981", fontWeight: 700, marginBottom: 4 }}>
                  {isUk ? "ПРОТОКОЛИ ТА БУФЕРИЗАЦІЯ" : "PROTOCOLS & BUFFERING"}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
                  140 Gbit Solid-State Recorder
                </div>
                <p style={{ fontSize: 12.5, color: "#cbd5e1", lineHeight: 1.5, margin: 0 }}>
                  {isUk
                    ? "У разі короткочасних втрат зв'язку бортова пам'ять SSR зберігає до 24 годин критичних спостережень спалахів до відновлення повної передачі."
                    : "Onboard solid-state recorder buffers up to 24 hours of compressed science exposures during emergency antenna handover intervals."}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                href="https://sdo.gsfc.nasa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="psp-btn psp-btn-gold"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 8,
                  fontSize: 12,
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                <span>🛰️</span>
                <span>{isUk ? "Офіційний портал місії SDO (NASA GSFC)" : "SDO Mission Operations (NASA GSFC)"}</span>
              </a>

              <a
                href="https://helioviewer.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="psp-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 8,
                  fontSize: 12,
                  textDecoration: "none",
                  fontWeight: 600,
                  border: "1px solid var(--sdo-border)",
                  color: "#fff",
                }}
              >
                <span>🌍</span>
                <span>{isUk ? "Helioviewer.org Інтерактор" : "Helioviewer.org Explorer"}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
