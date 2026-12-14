import { useState, useMemo } from "react";

// Project galactic coordinates (l, b in degrees) into Mollweide projection coordinates (x, y)
// l in [-180, 180] (deg), b in [-90, 90] (deg)
// Semi-axes: a = 420, b = 210, center (cx=470, cy=240)
function mollweideProject(lDeg, bDeg, cx = 470, cy = 240, a = 410, b = 205) {
  // Normalize l to [-180, 180]
  let l = ((lDeg + 180) % 360) - 180;
  // Astronomers usually display l decreasing to the right (l=0 at center, +180 at left, -180 at right)
  const radL = (-l * Math.PI) / 180;
  const radB = (bDeg * Math.PI) / 180;

  // Solve 2*theta + sin(2*theta) = pi * sin(b) via Newton-Raphson
  let theta = radB;
  const target = Math.PI * Math.sin(radB);
  for (let i = 0; i < 8; i++) {
    const f = 2 * theta + Math.sin(2 * theta) - target;
    const fPrime = 2 + 2 * Math.cos(2 * theta);
    if (Math.abs(fPrime) < 1e-8) break;
    const delta = f / fPrime;
    theta -= delta;
    if (Math.abs(delta) < 1e-6) break;
  }

  const x = cx + (a / (Math.PI / 2)) * radL * Math.cos(theta) * 0.5;
  const y = cy - b * Math.sin(theta);
  return { x, y };
}

const SOURCES = [
  // PULSARS & SUPERNOVA REMNANTS
  {
    id: "vela",
    name: "Vela Pulsar (PSR J0835-4510)",
    catalog: "4FGL J0835.3-4510",
    type: "pulsar",
    l: 263.6,
    b: -2.8,
    flux: "1.02 × 10⁻⁵ ph/cm²/s",
    specIndex: "1.74",
    energyMin: 100, // MeV
    descUk:
      "Найяскравіше постійне точкове джерело гамма-випромінювання на небі. Молодий пульсар обертається 11 разів на секунду, випромінюючи вузькі релятивістські пучки з магнітосфери.",
    descEn:
      "The brightest persistent point source in the gamma-ray sky. A young 11,000-year-old pulsar spinning 11 times per second, accelerating particles to ultra-relativistic energies.",
  },
  {
    id: "crab",
    name: "Crab Pulsar & Nebula (PSR B0531+21)",
    catalog: "4FGL J0534.5+2200",
    type: "pulsar",
    l: 184.6,
    b: -5.8,
    flux: "2.85 × 10⁻⁶ ph/cm²/s",
    specIndex: "2.12",
    energyMin: 100,
    descUk:
      "Залишок наднової 1054 року. Fermi відкрив у крабоподібній туманності непередбачені потужні гамма-спалахи магнітного перез'єднання, що суперечили попереднім моделям.",
    descEn:
      "Remnant of SN 1054. Fermi discovered surprising synchrotron flares where gamma-ray flux soared by a factor of 30, challenging conventional pulsar wind nebulae physics.",
  },
  {
    id: "geminga",
    name: "Geminga Pulsar (PSR J0633+1746)",
    catalog: "4FGL J0633.9+1746",
    type: "pulsar",
    l: 195.1,
    b: 4.3,
    flux: "4.12 × 10⁻⁶ ph/cm²/s",
    specIndex: "1.32",
    energyMin: 100,
    descUk:
      "Знаменитий «радіомовчазний» пульсар на відстані всього 800 св. років. Fermi виявив гігантське гамма-гало навколо Джемінги, що пояснює надлишок позитронів у навколоземному просторі.",
    descEn:
      "Famous radio-quiet pulsar just 800 ly from Earth. Fermi mapped an expansive 20-degree gamma halo around Geminga, confirming pulsars produce nearby cosmic-ray positron excesses.",
  },
  {
    id: "cta1",
    name: "CTA 1 (PSR J0007+7303)",
    catalog: "4FGL J0007.0+7303",
    type: "pulsar",
    l: 119.7,
    b: 10.5,
    flux: "4.20 × 10⁻⁷ ph/cm²/s",
    specIndex: "1.58",
    energyMin: 100,
    descUk:
      "Перший у світі пульсар, відкритий виключно за гамма-пульсаціями апаратом Fermi (2008), який до того залишався невидимим для радіотелескопів.",
    descEn:
      "The first-ever pulsar discovered purely through gamma-ray pulsations by Fermi LAT in 2008, solving a 25-year mystery of the unidentified CTA 1 remnant source.",
  },

  // BLAZARS & ACTIVE GALACTIC NUCLEI
  {
    id: "3c454",
    name: "3C 454.3 («Crazy Diamond» Blazar)",
    catalog: "4FGL J2253.9+1608",
    type: "blazar",
    l: 86.1,
    b: -38.2,
    flux: "8.50 × 10⁻⁶ ph/cm²/s (Peak)",
    specIndex: "2.45",
    energyMin: 100,
    descUk:
      "Один із найяскравіших блазарів (z = 0.859). Під час мегаспалаху в листопаді 2010 року випромінював більше гамма-енергії, ніж уся решта видимого неба разом узята.",
    descEn:
      "Flat Spectrum Radio Quasar at z = 0.859. Dubbed the \"Crazy Diamond\" for violent flaring; in Nov 2010 its gamma output briefly eclipsed every other celestial source combined.",
  },
  {
    id: "3c279",
    name: "3C 279 (Historic Gamma Blazar)",
    catalog: "4FGL J1256.1-0547",
    type: "blazar",
    l: 305.1,
    b: 57.1,
    flux: "3.20 × 10⁻⁶ ph/cm²/s",
    specIndex: "2.20",
    energyMin: 100,
    descUk:
      "Надмасивна чорна діра з релятивістським джетом, спрямованим майже точно на Землю. У червні 2015 року Fermi зафіксував подвоєння яскравості менш ніж за 5 хвилин.",
    descEn:
      "Classic blazar displaying minute-scale gamma-ray flares in June 2015, proving particle acceleration happens in compact turbulent sub-zones inside relativistic jets.",
  },
  {
    id: "mrk421",
    name: "Markarian 421",
    catalog: "4FGL J1104.4+3812",
    type: "blazar",
    l: 179.8,
    b: 65.0,
    flux: "1.80 × 10⁻⁶ ph/cm²/s",
    specIndex: "1.78",
    energyMin: 1000,
    descUk:
      "Близький блазар типу BL Lac (z = 0.030). Потужне джерело фотонів дуже високих енергій (ТЕВ), що використовується для вимірювання фонового позагалактичного випромінювання (EBL).",
    descEn:
      "Nearby BL Lacertae object (z = 0.030). Standard candle for high-energy astrophysics, probing photon attenuation against Extragalactic Background Light (EBL).",
  },
  {
    id: "cena",
    name: "Centaurus A (NGC 5128)",
    catalog: "4FGL J1325.4-4301",
    type: "blazar",
    l: 309.5,
    b: 19.4,
    flux: "9.20 × 10⁻⁷ ph/cm²/s",
    specIndex: "2.65",
    energyMin: 100,
    descUk:
      "Найближча радіогалактика (12 млн св. років). Fermi вперше збудував просторово розрізнену гамма-карту гігантських пелюсток протяжністю понад 1 мільйон світлових років.",
    descEn:
      "Nearest active galaxy (12 Mly). Fermi spatially resolved its giant radio lobes spanning over 1 million light-years, showing cosmic-ray electron acceleration in intergalactic space.",
  },

  // HISTORIC GAMMA-RAY BURSTS (GRBs)
  {
    id: "grb221009a",
    name: "GRB 221009A («The BOAT»)",
    catalog: "GBM Trigger 687000438",
    type: "grb",
    l: 53.0,
    b: 4.3,
    flux: "Енергія спалаху: ~10⁵⁵ ерг",
    specIndex: "Hard broken power-law",
    energyMin: 100,
    descUk:
      "Найяскравіший гамма-спалах в історії («Brightest Of All Time»). Фотон з енергією 99.3 ГеВ зареєстровано через 4 години після вибуху колапсуючої масивної зорі на z = 0.151.",
    descEn:
      "The Brightest Of All Time (\"The BOAT\"). Saturated multiple space detectors, ionizing Earth's upper ionosphere and yielding a record 99.3 GeV photon hours after the burst onset.",
  },
  {
    id: "grb170817a",
    name: "GRB 170817A (Кілонова / GW170817)",
    catalog: "GBM Trigger 524666471",
    type: "grb",
    l: 308.8,
    b: 40.6,
    flux: "Fluence: (2.8 ± 0.2) × 10⁻⁷ erg/cm²",
    specIndex: "Short Duration (T90 = 0.5s)",
    energyMin: 100,
    descUk:
      "Короткий гамма-спалах, зареєстрований детектором Fermi GBM через 1.7 секунди після гравітаційних хвиль LIGO GW170817 від зіткнення двох нейтронних зір.",
    descEn:
      "Historic short GRB captured by Fermi GBM 1.7 seconds post-LIGO gravitational wave trigger GW170817, inaugurating multi-messenger astronomy with colliding neutron stars.",
  },
  {
    id: "grb080916c",
    name: "GRB 080916C (Рекордна енергія)",
    catalog: "GBM Trigger 243216766",
    type: "grb",
    l: 270.8,
    b: -33.6,
    flux: "Еквівалент: 9000 наднових",
    specIndex: "Ultra-relativistic blast",
    energyMin: 100,
    descUk:
      "Рекордний спалах із повною ізотропною енергією, еквівалентною 9000 звичайних наднових. Вперше підтверджено Lorentz-фактор струменя Γ > 800 (99.9999% швидкості світла).",
    descEn:
      "Extreme cosmological fireball releasing total equivalent energy of nearly 9,000 supernovae, proving jet bulk Lorentz factors exceed Gamma > 800.",
  },
];

export default function FermiSkyMap({ isUk }) {
  const [energyBand, setEnergyBand] = useState(1); // 0: 100 MeV, 1: 1 GeV, 2: 10 GeV, 3: >100 GeV
  const [layers, setLayers] = useState({
    bubbles: true,
    plane: true,
    pulsars: true,
    blazars: true,
    grbs: true,
    grid: true,
  });
  const [selectedSource, setSelectedSource] = useState(SOURCES[0]);
  const [hoveredSource, setHoveredSource] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanOffset, setScanOffset] = useState(0);

  const toggleLayer = (layerKey) => {
    setLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  };

  const energyLabels = [
    { label: "100 MeV – 1 GeV", val: 100, noteUk: "Домінує міжзоряний газ", noteEn: "Interstellar diffuse gas" },
    { label: "1 GeV – 10 GeV", val: 1000, noteUk: "Чіткі Бульбашки Фермі", noteEn: "Fermi Bubbles sharpest" },
    { label: "10 GeV – 100 GeV", val: 10000, noteUk: "Жорсткі пульсари й блазари", noteEn: "Hard pulsars & blazars" },
    { label: "> 100 GeV (Ultra)", val: 100000, noteUk: "Екстремальні спалахи", noteEn: "Extreme flaring events" },
  ];

  const currentEnergy = energyLabels[energyBand];

  // Filter sources based on energy
  const visibleSources = useMemo(() => {
    return SOURCES.filter((s) => {
      if (s.type === "pulsar" && !layers.pulsars) return false;
      if (s.type === "blazar" && !layers.blazars) return false;
      if (s.type === "grb" && !layers.grbs) return false;
      // High-energy filter
      if (energyBand >= 2 && s.id === "cta1") return false;
      if (energyBand === 3 && (s.id === "cena" || s.id === "grb170817a")) return false;
      return true;
    });
  }, [layers, energyBand]);

  // Projected SVG coordinates for all visible sources
  const projectedSources = useMemo(() => {
    return visibleSources.map((s) => {
      const pt = mollweideProject(s.l, s.b);
      return { ...s, pt };
    });
  }, [visibleSources]);

  // Fermi Bubbles geometry in Mollweide SVG projection
  // North Bubble: center l=0, b=28, height ±26 deg, width ±22 deg
  // South Bubble: center l=0, b=-28, height ±26 deg, width ±22 deg
  const northBubblePt = mollweideProject(0, 28);
  const southBubblePt = mollweideProject(0, -28);

  const handleSimulateScan = () => {
    setIsScanning(true);
    let step = 0;
    const interval = setInterval(() => {
      step += 4;
      setScanOffset(step);
      if (step >= 360) {
        clearInterval(interval);
        setIsScanning(false);
        setScanOffset(0);
      }
    }, 40);
  };

  const activeSource = hoveredSource || selectedSource;

  return (
    <section className="sdo-slicer-section psp-section mission-section" id="skymap">
      <div className="psp-wrap">
        <div className="psp-section-header">
          <div className="psp-badge-row">
            <span className="psp-pill">
              <span className="psp-dot pulse" style={{ background: "#C084FC" }} />
              {isUk ? "ІНТЕРАКТИВНА ПРОЕКЦІЯ МОЛЬВЕЙДЕ · ВСЕ ГАММА-НЕБО" : "MOLLWEIDE CELESTIAL PROJECTION · ALL-SKY GAMMA"}
            </span>
            <span className="psp-pill">
              ✨ {isUk ? "КАТАЛОГ 4FGL-DR4 · >7000 ДЖЕРЕЛ" : "4FGL-DR4 CATALOG · >7,000 SOURCES"}
            </span>
          </div>

          <h2 className="psp-section-title">
            {isUk ? "All-Sky Gamma-Ray Sky Map: Карта Екстремального Всесвіту" : "All-Sky Gamma-Ray Sky Map: Extreme Universe Explorer"}
          </h2>
          <p className="psp-section-desc">
            {isUk
              ? "Навчальна карта вибраних гамма-джерел у проєкції Мольвейде. Перемикайте шари пульсарів, блазарів і спалахів. Світіння галактичної площини й контури Бульбашок Фермі показані схематично."
              : "An educational Mollweide map of selected gamma-ray sources. Toggle pulsars, blazars and bursts. The glow of the Galactic plane and the outlines of the Fermi Bubbles are schematic."}
          </p>
        </div>

        {/* Interactive Controls Bar */}
        <div
          style={{
            background: "rgba(10, 12, 26, 0.75)",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            borderRadius: "14px",
            padding: "16px 20px",
            marginBottom: "20px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px 24px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Energy Band Selector */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#cbd5e1" }}>
              ⚡ {isUk ? "Енергетичний зріз:" : "Energy Band:"}
            </span>
            <div style={{ display: "flex", gap: 6, background: "rgba(255,255,255,0.04)", padding: 4, borderRadius: 8 }}>
              {energyLabels.map((b, i) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => setEnergyBand(i)}
                  style={{
                    background: energyBand === i ? "var(--fermi-accent, #C084FC)" : "transparent",
                    color: energyBand === i ? "#060714" : "#94a3b8",
                    fontWeight: energyBand === i ? 700 : 500,
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 6,
                    fontSize: 11,
                    cursor: "pointer",
                    fontFamily: "var(--font-mono)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal, #06B6D4)" }}>
              ({isUk ? currentEnergy.noteUk : currentEnergy.noteEn})
            </span>
          </div>

          {/* Layer Checkboxes */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#cbd5e1" }}>
              👁️ {isUk ? "Шари:" : "Layers:"}
            </span>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.bubbles}
                onChange={() => toggleLayer("bubbles")}
                style={{ accentColor: "#C084FC" }}
              />
              <span style={{ color: "#C084FC" }}>{isUk ? "Бульбашки Фермі" : "Fermi Bubbles"}</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.plane}
                onChange={() => toggleLayer("plane")}
                style={{ accentColor: "#F59E0B" }}
              />
              <span style={{ color: "#FCD34D" }}>{isUk ? "Площина Галактики" : "Galactic Ridge"}</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.pulsars}
                onChange={() => toggleLayer("pulsars")}
                style={{ accentColor: "#38BDF8" }}
              />
              <span style={{ color: "#38BDF8" }}>{isUk ? "Пульсари" : "Pulsars"}</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.blazars}
                onChange={() => toggleLayer("blazars")}
                style={{ accentColor: "#A855F7" }}
              />
              <span style={{ color: "#A855F7" }}>{isUk ? "Блазари (AGN)" : "Blazars"}</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.grbs}
                onChange={() => toggleLayer("grbs")}
                style={{ accentColor: "#EF4444" }}
              />
              <span style={{ color: "#EF4444" }}>{isUk ? "Спалахи GRB" : "GRBs"}</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#fff", fontFamily: "var(--font-mono)" }}>
              <input
                type="checkbox"
                checked={layers.grid}
                onChange={() => toggleLayer("grid")}
                style={{ accentColor: "#64748b" }}
              />
              <span style={{ color: "#94a3b8" }}>{isUk ? "Сітка (l, b)" : "Grid (l, b)"}</span>
            </label>
          </div>

          {/* 3-Hour Sky Sweep Button */}
          <button
            type="button"
            disabled={isScanning}
            onClick={handleSimulateScan}
            style={{
              background: isScanning ? "rgba(139, 92, 246, 0.4)" : "rgba(139, 92, 246, 0.2)",
              border: "1px solid rgba(192, 132, 252, 0.5)",
              color: "#fff",
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 12,
              cursor: isScanning ? "wait" : "pointer",
              fontFamily: "var(--font-mono)",
            }}
          >
            {isScanning ? (isUk ? "⏳ Сканування неба 360°..." : "⏳ Scanning 360° Sky...") : (isUk ? "▶ Симуляція 3-год огляду неба" : "▶ Simulate 3-hour Sky Sweep")}
          </button>
        </div>

        {/* Mollweide Projection Canvas & SVG Map */}
        <div
          style={{
            position: "relative",
            width: "100%",
            background: "radial-gradient(ellipse at center, #0e112a 0%, #050611 100%)",
            borderRadius: "16px",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            padding: "24px 16px 20px 16px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.8), inset 0 0 60px rgba(139, 92, 246, 0.08)",
            overflow: "hidden",
          }}
        >
          <svg
            viewBox="0 0 940 480"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              maxHeight: "560px",
            }}
          >
            <defs>
              {/* Mollweide Ellipse Clip Path */}
              <clipPath id="mollweideClip">
                <ellipse cx="470" cy="240" rx="410" ry="205" />
              </clipPath>

              {/* Galactic Center Radial Glow */}
              <radialGradient id="galacticCenterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
                <stop offset="25%" stopColor="#F59E0B" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#C084FC" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
              </radialGradient>

              {/* North Fermi Bubble Gradient */}
              <radialGradient id="northBubbleGrad" cx="50%" cy="60%" r="50%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.75" />
                <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
                <stop offset="85%" stopColor="#4C1D95" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
              </radialGradient>

              {/* South Fermi Bubble Gradient */}
              <radialGradient id="southBubbleGrad" cx="50%" cy="40%" r="50%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.75" />
                <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
                <stop offset="85%" stopColor="#4C1D95" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
              </radialGradient>

              {/* Glowing Pulse Filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ellipse Outline & Deep Space Background */}
            <ellipse
              cx="470"
              cy="240"
              rx="410"
              ry="205"
              fill="#060716"
              stroke="rgba(192, 132, 252, 0.45)"
              strokeWidth="2"
            />

            {/* Everything inside Mollweide Projection is clipped */}
            <g clipPath="url(#mollweideClip)">
              {/* Star Background Clusters */}
              {Array.from({ length: 180 }).map((_, i) => {
                const rx = 60 + ((i * 47) % 820);
                const ry = 40 + ((i * 73) % 400);
                const op = 0.2 + ((i * 13) % 60) / 100;
                return (
                  <circle
                    key={`star-${i}`}
                    cx={rx}
                    cy={ry}
                    r={0.8}
                    fill="#fff"
                    opacity={op}
                  />
                );
              })}

              {/* Coordinate Grid (l, b) */}
              {layers.grid && (
                <g stroke="rgba(148, 163, 184, 0.18)" strokeWidth="0.8" fill="none">
                  {/* Galactic Equator (b=0) */}
                  <line x1="60" y1="240" x2="880" y2="240" stroke="rgba(192, 132, 252, 0.45)" strokeDasharray="3 3" />
                  {/* Central Meridian (l=0) */}
                  <line x1="470" y1="35" x2="470" y2="445" stroke="rgba(192, 132, 252, 0.45)" strokeDasharray="3 3" />

                  {/* Parallels at b = +30, -30, +60, -60 */}
                  {[-60, -30, 30, 60].map((bVal) => {
                    const pt = mollweideProject(0, bVal);
                    // In Mollweide, parallels are straight horizontal chords!
                    const chordW = 410 * Math.sqrt(Math.max(0, 1 - Math.pow((240 - pt.y) / 205, 2)));
                    return (
                      <line
                        key={`b-${bVal}`}
                        x1={470 - chordW}
                        y1={pt.y}
                        x2={470 + chordW}
                        y2={pt.y}
                        stroke="rgba(148, 163, 184, 0.15)"
                      />
                    );
                  })}

                  {/* Meridians at l = ±60, ±120 */}
                  {[-120, -60, 60, 120].map((lVal) => {
                    const pts = [];
                    for (let bDeg = -85; bDeg <= 85; bDeg += 10) {
                      const p = mollweideProject(lVal, bDeg);
                      pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
                    }
                    return (
                      <polyline
                        key={`l-${lVal}`}
                        points={pts.join(" ")}
                        stroke="rgba(148, 163, 184, 0.15)"
                      />
                    );
                  })}
                </g>
              )}

              {/* 1. FERMI BUBBLES (Monumental 25,000 ly lobes) */}
              {layers.bubbles && (
                <g>
                  {/* North Bubble Oval */}
                  <ellipse
                    cx={northBubblePt.x}
                    cy={northBubblePt.y}
                    rx="68"
                    ry="84"
                    fill="url(#northBubbleGrad)"
                    stroke="rgba(192, 132, 252, 0.65)"
                    strokeWidth="1.2"
                    strokeDasharray="4 2"
                    filter="url(#glow)"
                  />
                  {/* South Bubble Oval */}
                  <ellipse
                    cx={southBubblePt.x}
                    cy={southBubblePt.y}
                    rx="68"
                    ry="84"
                    fill="url(#southBubbleGrad)"
                    stroke="rgba(192, 132, 252, 0.65)"
                    strokeWidth="1.2"
                    strokeDasharray="4 2"
                    filter="url(#glow)"
                  />

                  {/* Bubble Filament Structures */}
                  <path
                    d={`M ${northBubblePt.x - 45} ${northBubblePt.y + 40} Q ${northBubblePt.x} ${northBubblePt.y - 60} ${northBubblePt.x + 45} ${northBubblePt.y + 40}`}
                    fill="none"
                    stroke="rgba(243, 232, 255, 0.5)"
                    strokeWidth="1.5"
                  />
                  <path
                    d={`M ${southBubblePt.x - 45} ${southBubblePt.y - 40} Q ${southBubblePt.x} ${southBubblePt.y + 60} ${southBubblePt.x + 45} ${southBubblePt.y - 40}`}
                    fill="none"
                    stroke="rgba(243, 232, 255, 0.5)"
                    strokeWidth="1.5"
                  />

                  {/* Annotations */}
                  <text
                    x={northBubblePt.x}
                    y={northBubblePt.y - 25}
                    textAnchor="middle"
                    fill="#F3E8FF"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    {isUk ? "ПІВНІЧНА БУЛЬБАШКА FERMI" : "NORTH FERMI BUBBLE"}
                  </text>
                  <text
                    x={northBubblePt.x}
                    y={northBubblePt.y - 12}
                    textAnchor="middle"
                    fill="#C084FC"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    25,000 ly · E &gt; 10 GeV
                  </text>

                  <text
                    x={southBubblePt.x}
                    y={southBubblePt.y + 25}
                    textAnchor="middle"
                    fill="#F3E8FF"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    {isUk ? "ПІВДЕННА БУЛЬБАШКА FERMI" : "SOUTH FERMI BUBBLE"}
                  </text>
                  <text
                    x={southBubblePt.x}
                    y={southBubblePt.y + 38}
                    textAnchor="middle"
                    fill="#C084FC"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    25,000 ly · Sgr A* Chimney
                  </text>
                </g>
              )}

              {/* 2. MILKY WAY GALACTIC PLANE & DIFFUSE INTERSTELLAR RIDGE */}
              {layers.plane && (
                <g>
                  {/* Broad Galactic Ribbon */}
                  <rect
                    x="60"
                    y="226"
                    width="820"
                    height="28"
                    fill="url(#northBubbleGrad)"
                    opacity="0.35"
                  />

                  {/* Dense Pi-Zero Diffuse Ridge (Golden Core) */}
                  <path
                    d="M 60 240 Q 250 234 470 240 Q 690 246 880 240 Q 690 235 470 240 Q 250 245 60 240"
                    fill="#F59E0B"
                    opacity={energyBand === 0 ? "0.6" : energyBand === 1 ? "0.45" : "0.25"}
                    filter="url(#glow)"
                  />

                  {/* Galactic Center (Sagittarius A*) Super-Emission Core */}
                  <circle
                    cx="470"
                    cy="240"
                    r={energyBand === 0 ? 34 : 24}
                    fill="url(#galacticCenterGlow)"
                    filter="url(#glow)"
                  />

                  {/* Cygnus Superbubble / Cocoon (l ≈ 80°) */}
                  {(() => {
                    const cygPt = mollweideProject(80, 1);
                    return (
                      <ellipse
                        cx={cygPt.x}
                        cy={cygPt.y}
                        rx="24"
                        ry="16"
                        fill="#06B6D4"
                        opacity="0.45"
                        filter="url(#glow)"
                      />
                    );
                  })()}
                </g>
              )}

              {/* 3-Hour Scanning FOV Footprint (if active) */}
              {isScanning && (
                <ellipse
                  cx={60 + (scanOffset * 820) / 360}
                  cy={240 + Math.sin((scanOffset * Math.PI) / 90) * 80}
                  rx="75"
                  ry="95"
                  fill="rgba(6, 182, 212, 0.18)"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                >
                  <animate attributeName="opacity" values="0.25;0.65;0.25" dur="1s" repeatCount="indefinite" />
                </ellipse>
              )}

              {/* 3. HIGH-ENERGY POINT SOURCES (Pulsars, Blazars, GRBs) */}
              {projectedSources.map((s) => {
                const isSelected = activeSource?.id === s.id;
                let color = "#38BDF8";
                let glyph = "★";
                if (s.type === "blazar") {
                  color = "#C084FC";
                  glyph = "◆";
                } else if (s.type === "grb") {
                  color = "#EF4444";
                  glyph = "▲";
                }

                return (
                  <g
                    key={s.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelectedSource(s)}
                    onMouseEnter={() => setHoveredSource(s)}
                    onMouseLeave={() => setHoveredSource(null)}
                  >
                    {/* Glowing Aura for selected/hovered */}
                    {isSelected && (
                      <circle
                        cx={s.pt.x}
                        cy={s.pt.y}
                        r="16"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                        opacity="0.85"
                      >
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from={`0 ${s.pt.x} ${s.pt.y}`}
                          to={`360 ${s.pt.x} ${s.pt.y}`}
                          dur="6s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}

                    {/* Source Point Core */}
                    <circle
                      cx={s.pt.x}
                      cy={s.pt.y}
                      r={isSelected ? 6 : 4}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={isSelected ? 2 : 1}
                      filter="url(#glow)"
                    />

                    {/* Label Tag */}
                    <text
                      x={s.pt.x}
                      y={s.pt.y - 10}
                      textAnchor="middle"
                      fill={isSelected ? "#fff" : color}
                      fontSize={isSelected ? "11" : "9.5"}
                      fontFamily="var(--font-mono)"
                      fontWeight={isSelected ? 700 : 500}
                      style={{ pointerEvents: "none" }}
                    >
                      {s.name.split(" ")[0]} {glyph}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Coordinate Axis Labels Outside Boundary */}
            {layers.grid && (
              <g fill="#94a3b8" fontSize="9" fontFamily="var(--font-mono)">
                <text x="470" y="22" textAnchor="middle">b = +90° (NGP)</text>
                <text x="470" y="470" textAnchor="middle">b = -90° (SGP)</text>
                <text x="40" y="244" textAnchor="end">l = +180°</text>
                <text x="900" y="244" textAnchor="start">l = -180°</text>
                <text x="470" y="258" textAnchor="middle" fill="#C084FC" fontWeight="700">l = 0° (GC)</text>
              </g>
            )}
          </svg>

          {/* Map Legend Overlay (Bottom Left) */}
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 20,
              display: "flex",
              gap: 16,
              background: "rgba(10, 12, 26, 0.85)",
              backdropFilter: "blur(8px)",
              padding: "6px 14px",
              borderRadius: "8px",
              border: "1px solid rgba(192, 132, 252, 0.2)",
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#38BDF8" }} />
              {isUk ? "Пульсари" : "Pulsars"}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#C084FC" }} />
              {isUk ? "Блазари (AGN)" : "Blazars"}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444" }} />
              {isUk ? "Спалахи GRB" : "GRBs"}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#A855F7" }} />
              {isUk ? "Бульбашки Фермі" : "Fermi Bubbles"}
            </span>
          </div>
        </div>

        {/* Selected Source Astrophysical Telemetry Card */}
        {activeSource && (
          <div
            style={{
              marginTop: "20px",
              background: "rgba(10, 12, 26, 0.85)",
              border: "1px solid rgba(192, 132, 252, 0.35)",
              borderRadius: "14px",
              padding: "20px 24px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span
                  style={{
                    background:
                      activeSource.type === "pulsar"
                        ? "rgba(56, 189, 248, 0.2)"
                        : activeSource.type === "blazar"
                        ? "rgba(192, 132, 252, 0.2)"
                        : "rgba(239, 68, 68, 0.2)",
                    color:
                      activeSource.type === "pulsar"
                        ? "#38BDF8"
                        : activeSource.type === "blazar"
                        ? "#C084FC"
                        : "#EF4444",
                    border: `1px solid ${
                      activeSource.type === "pulsar"
                        ? "#38BDF8"
                        : activeSource.type === "blazar"
                        ? "#C084FC"
                        : "#EF4444"
                    }`,
                    padding: "3px 8px",
                    borderRadius: 6,
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  {activeSource.type}
                </span>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {activeSource.catalog}
                </span>
              </div>

              <h3
                style={{
                  fontSize: 18,
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  margin: "0 0 10px 0",
                }}
              >
                {activeSource.name}
              </h3>

              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: "#cbd5e1",
                  margin: 0,
                }}
              >
                {isUk ? activeSource.descUk : activeSource.descEn}
              </p>
            </div>

            {/* Astrophysical Parameters Column */}
            <div
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: 10,
                padding: "16px 20px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px 16px",
              }}
            >
              <div>
                <span style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                  {isUk ? "Галактичні координати:" : "Galactic Coordinates:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#fff" }}>
                  l = {activeSource.l.toFixed(1)}°, b = {activeSource.b.toFixed(1)}°
                </strong>
              </div>

              <div>
                <span style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                  {isUk ? "Спектральний індекс Γ:" : "Photon Index Γ:"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--teal, #06B6D4)" }}>
                  {activeSource.specIndex}
                </strong>
              </div>

              <div style={{ gridColumn: "span 2" }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                  {isUk ? "Потік квантів (Flux E > 100 MeV):" : "Photon Flux (E > 100 MeV):"}
                </span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--fermi-accent, #C084FC)" }}>
                  {activeSource.flux}
                </strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
