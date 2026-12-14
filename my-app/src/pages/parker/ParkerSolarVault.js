import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";

const getHotspots = (isUk) => ({
  tps: {
    title: isUk ? "ТЕПЛОВИЙ ЩИТ TPS (CARBON-COMPOSITE)" : "TPS CARBON-COMPOSITE HEAT SHIELD",
    shortTitle: isUk ? "Щит TPS" : "TPS Shield",
    coords: "1,377°C / 2,500°F",
    desc: isUk
      ? "11.4-сантиметровий моноліт з армованої вуглецевої піни, вкритий білою керамікою на основі оксиду алюмінію. Відбиває 99.9% сонячного випромінювання, знижуючи температуру з пекельних 1377°C на сонці до комфортних +28°C для всієї електроніки зонда."
      : "11.4 cm thick carbon-composite foam core clad in reinforced carbon-carbon with a white alumina ceramic facecoat. Reflects 99.9% of solar radiation, plunging temperatures from 1,377°C on the sunward face to a mild +28°C behind it.",
    tempSunward: "1,377°C",
    tempShadow: "+28.2°C",
    flux: "475× Earth",
    material: "C/C Foam + Al₂O₃",
    zoom: 2.3,
    panX: -160,
    panY: 40,
    pinLeft: "60%",
    pinTop: "48%",
  },
  switchbacks: {
    title: isUk ? "МАГНІТНІ ЗВИВИ (MAGNETIC SWITCHBACKS)" : "MAGNETIC SWITCHBACKS",
    shortTitle: isUk ? "Світчбеки" : "Switchbacks",
    coords: "12–25 R☉ (Coronal Loops)",
    desc: isUk
      ? "Різкі зигзагоподібні розвороти ліній магнітного поля Сонця на 180°, де плазма раптово розганяється на додаткові сотні кілометрів на секунду. Це відкриття FIELDS пояснює таємницю прискорення швидкого сонячного вітру."
      : "Violent S-shaped kinks where solar magnetic field lines flip 180° back toward the Sun, unleashing localized bursts of plasma accelerating by hundreds of km/s. Discovered by FIELDS, explaining the origin of fast solar wind.",
    tempSunward: "1,200,000 K",
    tempShadow: "Coronal Field",
    flux: "ΔB ~ 85 nT",
    material: "Alfvénic Flux Ropes",
    zoom: 2.2,
    panX: 280,
    panY: -140,
    pinLeft: "24%",
    pinTop: "26%",
  },
  alfven: {
    title: isUk ? "КРИТИЧНА ТОЧКА АЛЬФВЕНА (ALFVÉN POINT)" : "ALFVÉN CRITICAL SURFACE",
    shortTitle: isUk ? "Точка Альфвена" : "Alfvén Point",
    coords: "18.8 R☉ (13.0M km)",
    desc: isUk
      ? "Межа, де швидкість сонячного вітру перевищує швидкість альфвенівських хвиль, і плазма остаточно відривається від сонячної гравітації та магнітного контролю. 28 квітня 2021 року Parker Solar Probe вперше перетнув цю межу, увійшовши в атмосферу Сонця."
      : "The fundamental boundary where solar wind speed surpasses the Alfvén wave speed, severing magnetic tethering to the Sun. On April 28, 2021, Parker Solar Probe crossed this threshold, making humankind's first direct plunge into the solar atmosphere.",
    tempSunward: "1,500,000 K",
    tempShadow: "Coronal Plasma",
    flux: "Mach > 1.0 (Alfvénic)",
    material: "Magnetized Solar Corona",
    zoom: 2.1,
    panX: 320,
    panY: 180,
    pinLeft: "18%",
    pinTop: "74%",
  },
  spc: {
    title: isUk ? "ЧАША СОНЯЧНОГО ЗОНДА (SWEAP SPC CUP)" : "SWEAP SOLAR PROBE CUP (SPC)",
    shortTitle: isUk ? "Чаша SPC" : "SPC Cup",
    coords: "Sunward Facing Rim",
    desc: isUk
      ? "Єдиний вимірювальний прилад, що мужньо визирає з-за краю теплозахисного екрана прямо в розпечену плазму. Виготовлений із надчистого вольфраму, молібдену та сапфірових ізоляторів, що витримують прямий вплив фотонів Сонця при температурах понад 1000°C."
      : "The only instrument boldly peering past the heat shield edge into the direct solar inferno. Crafted from high-purity tungsten, molybdenum, and monocrystalline sapphire insulators to sample electrons, protons, and alpha particles unshielded.",
    tempSunward: "1,050°C",
    tempShadow: "Direct Solar Exposure",
    flux: "10⁸–10¹¹ ions/cm²s",
    material: "Tungsten / Sapphire",
    zoom: 2.4,
    panX: -20,
    panY: -80,
    pinLeft: "49%",
    pinTop: "38%",
  },
});

const getFilters = (isUk) => [
  {
    id: "optical",
    label: isUk ? "Справжній оптичний / біле світло (WISPR)" : "True Optical / White Light (WISPR)",
    btn: isUk ? "Оптичний (WISPR)" : "Optical (WISPR)",
  },
  {
    id: "euv",
    label: isUk ? "Екстремальний ультрафіолет (EUV 171 Å)" : "Extreme Ultraviolet (EUV 171 Å)",
    btn: isUk ? "EUV 171 Å (Корона)" : "EUV 171 Å (Corona)",
  },
  {
    id: "thermal",
    label: isUk ? "Тепловий інфрачервоний градієнт TPS" : "Thermal Infrared Flux Gradient (TPS)",
    btn: isUk ? "Тепловий ІЧ градієнт" : "Thermal IR Gradient",
  },
  {
    id: "magnetic",
    label: isUk ? "Магнітна топологія та світчбеки FIELDS" : "Magnetic Topology & Switchbacks (FIELDS)",
    btn: isUk ? "Магнітні світчбеки" : "Magnetic Switchbacks",
  },
];

export default function ParkerSolarVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const hotspots = getHotspots(isUk);
  const filters = getFilters(isUk);

  const [activeFilter, setActiveFilter] = useState("optical");
  const [activeHotspot, setActiveHotspot] = useState("tps");
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const currentHotspotData = hotspots[activeHotspot] || hotspots.tps;

  const handleMouseDown = (e) => {
    setIsPanning(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isPanning) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => setIsPanning(false);

  const selectHotspot = (key) => {
    const data = hotspots[key];
    if (!data) return;
    setActiveHotspot(key);
    setZoom(data.zoom);
    setPan({ x: data.panX, y: data.panY });
  };

  const resetView = () => {
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
  };

  // Minimap viewport box indicator
  const size = Math.max(16, 70 / zoom);
  const normOffsetX = (-pan.x / (400 * zoom)) * 25;
  const normOffsetY = (-pan.y / (400 * zoom)) * 25;
  const miniLeft = Math.min(Math.max(5, 50 - size / 2 + normOffsetX), 95 - size);
  const miniTop = Math.min(Math.max(5, 50 - size / 2 + normOffsetY), 95 - size);

  const solarImageSrc = "/parker/images/parker_corona_hd.jpg";

  return (
    <div className="psp-wrap">
      {/* Header */}
      <div className="psp-section-head">
        <div className="psp-badge psp-badge-accent">
          <span className="psp-dot pulse accent" />
          <span>{isUk ? "СОНЯЧНА КОРОНА // РОЗДІЛ 03" : "SOLAR CORONA RECONNAISSANCE // SECTION 03"}</span>
          <span>•</span>
          <span style={{ color: "var(--gold)" }}>
            {isUk ? "МУЛЬТИСПЕКТРАЛЬНЕ СХОВИЩЕ" : "MULTISPECTRAL CORONAL VAULT"}
          </span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "Корональне пекло:" : "The Coronal Abyss:"} <br />
          <span className="psp-glow-text" style={{ color: "var(--psp-accent)" }}>
            {isUk
              ? "Сонце зблизька, точка Альфвена та щит TPS"
              : "Sun Up-Close, Alfvén Surface & TPS Heat Shield"}
          </span>
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "Parker Solar Probe занурився в незвідану корону нашого світила на швидкості понад 690 000 км/год. Тепловий екран витримує пекельні 1377°C під ударами сонячного вітру, поки датчики вперше фіксують народження магнітних світчбеків і перетинають точку Альфвена."
            : "Parker Solar Probe plunges into humanity's star at over 690,000 km/h. Its revolutionary heat shield withstands 1,377°C under blazing solar wind, while onboard sensors directly witness the genesis of magnetic switchbacks and cross the Alfvén critical surface."}
        </p>
      </div>

      {/* Observation Metrics */}
      <div className="psp-metric-grid" style={{ marginBottom: 24 }}>
        <div className="psp-metric-card">
          <div className="psp-metric-label">{isUk ? "Перигелій (найближча точка)" : "Closest Approach"}</div>
          <div className="psp-metric-val">
            6.16 <span>{isUk ? "млн км" : "M km"}</span>
          </div>
          <div className="psp-metric-sub">{isUk ? "8.86 сонячних радіусів" : "8.86 Solar Radii (R☉)"}</div>
        </div>
        <div className="psp-metric-card">
          <div className="psp-metric-label">{isUk ? "Максимальна швидкість" : "Top Velocity"}</div>
          <div className="psp-metric-val" style={{ color: "var(--psp-accent)" }}>
            692 000 <span>{isUk ? "км/год" : "km/h"}</span>
          </div>
          <div className="psp-metric-sub">{isUk ? "192 км/с (0.064% c)" : "192 km/s (0.064% speed of light)"}</div>
        </div>
        <div className="psp-metric-card">
          <div className="psp-metric-label">{isUk ? "Температура щита" : "Heat Shield Temp."}</div>
          <div className="psp-metric-val" style={{ color: "var(--psp-flare)" }}>
            1 377 <span>°C</span>
          </div>
          <div className="psp-metric-sub">{isUk ? "+28°C в тіні зонда" : "+28°C behind in shade"}</div>
        </div>
        <div className="psp-metric-card">
          <div className="psp-metric-label">{isUk ? "Сонячний потік" : "Solar Radiation Flux"}</div>
          <div className="psp-metric-val" style={{ color: "var(--gold)" }}>
            475× <span>{isUk ? "Земля" : "Earth"}</span>
          </div>
          <div className="psp-metric-sub">{isUk ? "650 кВт/м² сонячної енергії" : "650 kW/m² thermal load"}</div>
        </div>
      </div>

      {/* Multi-spectral Filter Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`psp-preset-btn ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.btn}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {filters.find((f) => f.id === activeFilter)?.label}
          </span>
          <button
            type="button"
            className="psp-preset-btn"
            onClick={resetView}
            style={{ fontWeight: 700 }}
          >
            ↺ {isUk ? "1.0× Огляд" : "1.0× Reset"}
          </button>
        </div>
      </div>

      {/* Interactive Coronal Canvas Viewport */}
      <div
        className="psp-solar-viewport"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: isPanning ? "grabbing" : "grab" }}
      >
        <div className="psp-solar-wrapper">
          <div
            className="psp-solar-canvas"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            <img
              src={solarImageSrc}
              alt="Parker Solar Probe & Coronal Abyss"
              className={`psp-solar-img psp-filter-${activeFilter}`}
            />

            {/* Hotspot Pins */}
            {Object.entries(hotspots).map(([key, data]) => {
              const isActive = activeHotspot === key;
              return (
                <div
                  key={key}
                  className={`psp-hotspot-pin ${isActive ? "active" : ""}`}
                  style={{ left: data.pinLeft, top: data.pinTop }}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectHotspot(key);
                  }}
                >
                  <div className="psp-hotspot-ring">
                    <span style={{ fontSize: 10, fontWeight: 900, color: "#fff" }}>
                      {key === "tps" ? "01" : key === "switchbacks" ? "02" : key === "alfven" ? "03" : "04"}
                    </span>
                  </div>
                  <div className="psp-hotspot-tag">{data.shortTitle}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* HUD Overlay: Minimap radar */}
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            zIndex: 20,
            pointerEvents: "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 9,
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)",
              marginBottom: 4,
            }}
          >
            <span style={{ color: "var(--psp-accent)", fontWeight: 700 }}>
              {isUk ? "РАДАРНИЙ HUD" : "RADAR HUD"}
            </span>
            <span>{zoom.toFixed(1)}X</span>
          </div>
          <div className="psp-minimap-box">
            <img src={solarImageSrc} alt="Minimap preview" />
            <div
              className="psp-minimap-viewport"
              style={{
                width: `${size}%`,
                height: `${size}%`,
                left: `${miniLeft}%`,
                top: `${miniTop}%`,
              }}
            />
          </div>
        </div>

        {/* HUD Bottom Panel: Selected Hotspot Details */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            zIndex: 20,
            maxWidth: 500,
            padding: "16px 20px",
            borderRadius: 16,
            background: "rgba(10, 8, 18, 0.85)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 119, 0, 0.35)",
            boxShadow: "0 12px 36px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-accent)", fontWeight: 700 }}>
              {currentHotspotData.coords}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
              {currentHotspotData.material}
            </span>
          </div>

          <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", margin: "0 0 6px", color: "var(--text)" }}>
            {currentHotspotData.title}
          </h4>

          <p style={{ fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 12px" }}>
            {currentHotspotData.desc}
          </p>

          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(3, 1fr)", gap: 10, borderTop: "1px solid var(--border)", paddingTop: 10 }}>
            <div>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "ТЕМП. ЛОБОВА" : "SUNWARD TEMP"}
              </div>
              <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-flare)" }}>
                {currentHotspotData.tempSunward}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "ТІНЬОВА ТЕМП." : "SHADOW TEMP"}
              </div>
              <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-cyan)" }}>
                {currentHotspotData.tempShadow}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "ПОТІК / СИЛА" : "FLUX / LOAD"}
              </div>
              <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--gold)" }}>
                {currentHotspotData.flux}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
