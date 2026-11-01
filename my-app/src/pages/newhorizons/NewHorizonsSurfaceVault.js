import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";

const getHotspots = (isUk) => ({
  sputnik: {
    title: isUk ? "КОНВЕКЦІЯ РІВНИНИ СУПУТНИКА" : "SPUTNIK PLANITIA CONVECTION",
    shortTitle: isUk ? "Супутник" : "Sputnik",
    coords: "19.4°N, 175.3°E",
    desc: isUk
      ? "Полігональні конвекційні комірки азотного льоду шириною 20–40 км. Термічна конвекція оновлює гладку поверхню кожні ~500 000 років без жодних ударних кратерів."
      : "Polygonal nitrogen-ice convection cells 20–40 km wide. Buoyancy driven thermal turnover replenishes smooth surface every ~500,000 years with zero impact craters.",
    compDominant: isUk ? "Збагачений азотом (N₂)" : "Nitrogen (N₂) Rich",
    n2: "87.2%",
    ch4: "8.4%",
    co: "4.1%",
    h2o: "0.3%",
    zoom: 2.5,
    panX: -80,
    panY: -20,
    pinLeft: "58%",
    pinTop: "48%",
  },
  tenzing: {
    title: isUk ? "ВОДЯНО-КРИЖАНІ ПІКИ ГІР ТЕНЦИНГА" : "TENZING MONTES WATER-ICE PEAKS",
    shortTitle: isUk ? "Тенцинг" : "Tenzing",
    coords: "16.1°S, 154.2°E",
    desc: isUk
      ? "Величні 3400-метрові круті гірські піки з кріогенного водяного льоду, який за -230°C твердий як граніт і плаває на щільних масивах твердого азоту."
      : "Majestic 3,400-meter steep mountain peaks composed of cryogenic water-ice, which behaves like rigid granite at -230°C and floats atop dense solid nitrogen glaciers.",
    compDominant: isUk ? "Основа з водяного льоду (H₂O)" : "Water Ice (H₂O) Bedrock",
    n2: "14.2%",
    ch4: "12.6%",
    co: "1.2%",
    h2o: "72.0%",
    zoom: 2.5,
    panX: 220,
    panY: -140,
    pinLeft: "22%",
    pinTop: "68%",
  },
  cthulhu: {
    title: isUk ? "ТОЛІНОВИЙ ПОЯС ПЛЯМИ КТУЛХУ" : "CTHULHU MACULA THOLIN BELT",
    shortTitle: isUk ? "Ктулху" : "Cthulhu",
    coords: "0.8°S, 192.4°E",
    desc: isUk
      ? "Стародавня екваторіальна темна височина, всіяна кратерами й вкрита червонуватими високомолекулярними органічними толінами від фотохімічного розпаду метану."
      : "Ancient heavily cratered equatorial dark terrain coated in reddish macromolecular organic tholins formed by photochemical destruction of atmospheric methane.",
    compDominant: isUk ? "Органічні толіни / іній метану" : "Tholin Organics / Methane Frost",
    n2: "21.5%",
    ch4: "48.2%",
    co: "6.3%",
    h2o: "24.0%",
    zoom: 2.5,
    panX: -260,
    panY: 60,
    pinLeft: "82%",
    pinTop: "38%",
  },
  hillary: {
    title: isUk ? "ЛЬОДОВИКОВІ СХИЛИ ГІР ГІЛЛАРІ" : "HILLARY MONTES GLACIAL ESCARPMENTS",
    shortTitle: isUk ? "Гілларі" : "Hillary",
    coords: "5.2°S, 156.8°E",
    desc: isUk
      ? "Хаотичний зубчастий скельний масив висотою 1.6 км на краю басейну рівнини Супутника, де азотні льодовики точать тектонічні краї."
      : "Chaotic, jagged blocky mountain terrain rising 1.6 km bordering Sputnik Planitia basin edge, marking the shear zone where nitrogen glaciers scour tectonic margins.",
    compDominant: isUk ? "Змішаний льодовиковий край H₂O / N₂" : "Mixed H₂O / N₂ Glacial Margin",
    n2: "46.0%",
    ch4: "18.5%",
    co: "3.5%",
    h2o: "32.0%",
    zoom: 2.5,
    panX: 180,
    panY: 40,
    pinLeft: "28%",
    pinTop: "42%",
  },
});

const getFilters = (isUk) => [
  {
    id: "optical",
    label: isUk ? "Справжній оптичний (LORRI 0.35–0.85 мкм)" : "True Optical (LORRI 0.35–0.85 µm)",
    btn: isUk ? "Справжній оптичний (LORRI)" : "True Optical (LORRI)",
  },
  {
    id: "ralph-ir",
    label: isUk ? "ІЧ псевдоколір Ralph MVIC (розподіл CH₄ / N₂)" : "Ralph MVIC False-Color Infrared (CH₄ / N₂ Distribution)",
    btn: isUk ? "ІЧ Ralph MVIC" : "Ralph MVIC False-Color IR",
  },
  {
    id: "alice-uv",
    label: isUk ? "УФ сонячне затемнення Alice (шари серпанку)" : "Alice UV Solar Occultation (Atmospheric Haze Layers)",
    btn: isUk ? "УФ затемнення Alice" : "Alice UV Occultation",
  },
  {
    id: "topographic",
    label: isUk ? "Топографічний рельєф / висотна альтиметрія" : "Topographic Laser Altimetry / Relief",
    btn: isUk ? "Топографічний рельєф" : "Topographic Relief",
  },
];

export default function NewHorizonsSurfaceVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const hotspots = getHotspots(isUk);
  const filters = getFilters(isUk);

  const [activeFilter, setActiveFilter] = useState("optical");
  const [activeHotspot, setActiveHotspot] = useState("sputnik");
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const currentHotspotData = hotspots[activeHotspot] || hotspots.sputnik;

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

  const mosaicSrc = "/newhorizons/images/sputnik_planitia_hd.jpg";

  return (
    <div className="nh-wrap">
      {/* Header */}
      <div className="nh-section-head">
        <div className="nh-badge nh-badge-teal">
          <span className="nh-dot pulse teal" />
          <span>{isUk ? "ОГЛЯД ПОВЕРХНІ // РОЗДІЛ 03" : "IMAGING RECONNAISSANCE // SECTION 03"}</span>
          <span>•</span>
          <span style={{ color: "var(--gold)" }}>{isUk ? "8K МУЛЬТИСПЕКТРАЛЬНЕ СХОВИЩЕ" : "8K MULTISPECTRAL SURFACE VAULT"}</span>
        </div>
        <h2 className="nh-section-title">
          {isUk ? "Крижане серце:" : "The Frozen Heart:"} <br />
          <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
            {isUk ? "Рівнина Супутника та топографія Плутона" : "Sputnik Planitia & Pluto Topography"}
          </span>
        </h2>
        <p className="nh-section-sub">
          {isUk
            ? "New Horizons виявив неочікувано молодий геологічний світ: водяно-крижані гори висотою 3–4 км дрейфують, наче айсберги, по велетенських конвекційних азотних льодовиках, що оновлюються кожні 500 000 років під шаром блакитного серпанку."
            : "New Horizons unveiled a geologically vigorous world defying its distance from the sun. Towering 3–4 km water-ice mountain ranges drift like icebergs on colossal convective nitrogen glaciers, sustained by convection cell turnover cycles every 500,000 years."}
        </p>
      </div>

      {/* Observation Metrics */}
      <div className="nh-metric-grid" style={{ marginBottom: 24 }}>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Роздільна здатність" : "Ground Resolution"}</div>
          <div className="nh-metric-val">
            77–80 <span>{isUk ? "м/пікс" : "m/px"}</span>
          </div>
          <div className="nh-metric-sub">{isUk ? "Телескоп LORRI 20.8 см" : "LORRI 20.8cm Aperture"}</div>
        </div>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Температура поверхні" : "Surface Temp."}</div>
          <div className="nh-metric-val" style={{ color: "var(--nh-accent)" }}>
            -233.1 <span>°C</span>
          </div>
          <div className="nh-metric-sub">{isUk ? "40 Кельвінів (кріоген)" : "40 Kelvin Cryogenic"}</div>
        </div>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Висота атмосфери" : "Haze Altitude"}</div>
          <div className="nh-metric-val" style={{ color: "var(--gold)" }}>
            200+ <span>km</span>
          </div>
          <div className="nh-metric-sub" style={{ color: "var(--gold)" }}>
            {isUk ? "20+ стратифікованих шарів" : "20+ Stratified Layers"}
          </div>
        </div>
      </div>

      {/* Filter and Tool Bar */}
      <div className="nh-glass-panel" style={{ padding: "12px 18px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "СПЕКТРАЛЬНІ КАНАЛИ:" : "SPECTRAL BANDS:"}
          </span>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`nh-hud-btn ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.btn}
            </button>
          ))}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--nh-accent)" }}>
          {filters.find((f) => f.id === activeFilter)?.label}
        </div>
      </div>

      {/* Main Interactive Gigapixel Viewport */}
      <div
        className="nh-mosaic-viewport"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="nh-grid-lines" style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }} />

        {/* HUD Stamp */}
        <div style={{ position: "absolute", top: 16, left: 18, zIndex: 15, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", pointerEvents: "none" }}>
          <span>{isUk ? "ГІГАПІКСЕЛЬНА СИСТЕМА: СИРИЙ МОЗАЇЧНИЙ ЗНІМОК LORRI_MVIC // 8K ВІДНОВЛЕННЯ" : "GIGAPIXEL_SYS: LORRI_MVIC_RAW_MOSAIC // 8K RAW RESTORATION"}</span>
        </div>

        {/* Minimap HUD (Top-Right) */}
        <div className="nh-glass-panel nh-minimap-hud">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 4 }}>
            <span style={{ color: "var(--nh-accent)", fontWeight: 700 }}>{isUk ? "РАДАРНИЙ HUD" : "RADAR HUD"}</span>
            <span>{zoom.toFixed(1)}X</span>
          </div>
          <div className="nh-minimap-box">
            <img src={mosaicSrc} alt="Minimap preview" />
            <div
              className="nh-minimap-viewport"
              style={{
                width: `${size}%`,
                height: `${size}%`,
                left: `${miniLeft}%`,
                top: `${miniTop}%`,
              }}
            />
          </div>
        </div>

        {/* Pan/Zoom Canvas Plane */}
        <div className="nh-mosaic-wrapper">
          <div
            className="nh-mosaic-container"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            <img
              src={mosaicSrc}
              alt="Pluto Surface 8K Mosaic"
              className={`nh-mosaic-img nh-filter-${activeFilter}`}
            />

            {/* Hotspot Pins */}
            {Object.entries(hotspots).map(([key, spot], idx) => (
              <div
                key={key}
                className="nh-hotspot"
                style={{ left: spot.pinLeft, top: spot.pinTop }}
                onClick={(e) => {
                  e.stopPropagation();
                  selectHotspot(key);
                }}
              >
                <div className="nh-hotspot-pin">
                  {idx + 1}
                </div>
                <div className="nh-hotspot-label">
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--nh-accent)", fontWeight: 700 }}>
                    {isUk ? "ТОЧКА 0" : "HOTSPOT 0"}{idx + 1}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 11, fontWeight: 700 }}>
                    {spot.shortTitle || spot.title.split(" ")[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Hotspot Telemetry Card (Bottom-Left) */}
        <div className="nh-glass-panel-glow nh-mosaic-telemetry">
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 6, marginBottom: 6 }}>
            <span style={{ color: "var(--nh-accent)", fontWeight: 700 }}>
              {currentHotspotData.title}
            </span>
            <span style={{ fontSize: 9, color: "var(--teal)" }}>{currentHotspotData.coords}</span>
          </div>
          <p style={{ fontSize: 11, lineHeight: 1.5, color: "var(--text-dim)", margin: "4px 0 8px" }}>
            {currentHotspotData.desc}
          </p>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--text-dim)", marginBottom: 4 }}>
              <span>{isUk ? "СПЕКТРАЛЬНИЙ СКЛАД:" : "SPECTRAL COMPOSITION:"}</span>
              <strong style={{ color: "var(--nh-accent)" }}>{currentHotspotData.compDominant}</strong>
            </div>
            {/* Segmented Bar */}
            <div className="nh-comp-bar">
              <div style={{ width: currentHotspotData.n2, background: "var(--nh-accent)" }} title={`N2: ${currentHotspotData.n2}`} />
              <div style={{ width: currentHotspotData.ch4, background: "var(--gold)" }} title={`CH4: ${currentHotspotData.ch4}`} />
              <div style={{ width: currentHotspotData.co, background: "var(--teal)" }} title={`CO: ${currentHotspotData.co}`} />
              <div style={{ width: currentHotspotData.h2o, background: "var(--coral)" }} title={`H2O: ${currentHotspotData.h2o}`} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, textAlign: "center", fontSize: 9, marginTop: 4 }}>
              <div>N₂: <strong style={{ color: "var(--nh-accent)" }}>{currentHotspotData.n2}</strong></div>
              <div>CH₄: <strong style={{ color: "var(--gold)" }}>{currentHotspotData.ch4}</strong></div>
              <div>CO: <strong style={{ color: "var(--teal)" }}>{currentHotspotData.co}</strong></div>
              <div>H₂O: <strong style={{ color: "var(--coral)" }}>{currentHotspotData.h2o}</strong></div>
            </div>
          </div>
        </div>

        {/* Zoom Controls (Bottom-Right) */}
        <div className="nh-glass-panel" style={{ position: "absolute", bottom: 18, right: 18, zIndex: 20, display: "flex", alignItems: "center", gap: 6, padding: "6px 10px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", marginRight: 4 }}>{isUk ? "МАСШТАБ:" : "ZOOM:"}</span>
          {[1.0, 2.5, 5.0, 10.0].map((z) => (
            <button
              key={z}
              type="button"
              className={`nh-hud-btn ${zoom === z ? "active" : ""}`}
              onClick={() => {
                setZoom(z);
                if (z === 1.0) setPan({ x: 0, y: 0 });
              }}
              style={{ padding: "4px 8px" }}
            >
              {z}x
            </button>
          ))}
          <button type="button" className="nh-hud-btn" onClick={resetView} style={{ padding: "4px 8px" }}>
            {isUk ? "Скинути" : "Reset"}
          </button>
        </div>
      </div>

      {/* Comparative Planetary Science Dossier Cards */}
      <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <div className="nh-glass-panel" style={{ padding: 22, cursor: "pointer" }} onClick={() => selectHotspot("sputnik")}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", marginBottom: 8 }}>
            <span>{isUk ? "ДОСЬЄ 01" : "DOSSIER 01"}</span>
            <span style={{ color: "var(--teal)" }}>{isUk ? "ТЕРМОДИНАМІКА" : "THERMODYNAMICS"}</span>
          </div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, margin: "0 0 10px" }}>
            {isUk ? "Клітинна азотна конвекція" : "Cellular Nitrogen Convection"}
          </h3>
          <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
            {isUk
              ? "Теплова конвекція Релея-Бенара, що живиться слабким радіоактивним розпадом у ядрі Плутона. Твердий азотний лід підіймається в центрі комірок завширшки 30 км і занурюється по краях кожні ~500 000 років."
              : "Explaining Rayleigh-Bénard thermal turnover driven by radioactive decay deep within Pluto’s silicate core. Solid nitrogen ice rises buoyantly in the center of 30-km wide polygonal cells every ~500,000 years."}
          </p>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--teal)" }}>
            {isUk ? "Період оновлення: ~500 000 років" : "Turnover Cycle: ~500 ka"}
          </div>
        </div>

        <div className="nh-glass-panel" style={{ padding: 22, cursor: "pointer" }} onClick={() => setActiveFilter("alice-uv")}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", marginBottom: 8 }}>
            <span>{isUk ? "ДОСЬЄ 02" : "DOSSIER 02"}</span>
            <span style={{ color: "var(--nh-accent)" }}>{isUk ? "СПЕКТРОСКОПІЯ" : "SPECTROSCOPY"}</span>
          </div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, margin: "0 0 10px" }}>
            {isUk ? "Шаруватий атмосферний блакитний серпанок" : "Layered Atmospheric Blue Haze"}
          </h3>
          <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
            {isUk
              ? "Сонячне ультрафіолетове затемнення виявило понад 20 виразних шарів серпанку на висоті до 200 км. УФ-випромінювання руйнує метан і азот, утворюючи толінові аерозолі, що розсіюють блакитне світло."
              : "Solar ultraviolet occultation revealed over 20 distinct, finely stratified atmospheric haze layers extending up to 200 km above the surface, scattering bright blue optical light like Earth's sky."}
          </p>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--nh-accent)" }}>
            {isUk ? "Глибина серпанку: 200 км (20+ шарів)" : "Haze Depth: 200 km (20+ bands)"}
          </div>
        </div>

        <div className="nh-glass-panel-glow" style={{ padding: 22, cursor: "pointer" }} onClick={() => selectHotspot("tenzing")}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)", marginBottom: 8 }}>
            <span>{isUk ? "ДОСЬЄ 03" : "DOSSIER 03"}</span>
            <span style={{ color: "var(--gold)" }}>{isUk ? "ОКЕАНОЛОГІЯ" : "OCEANOGRAPHY"}</span>
          </div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, margin: "0 0 10px" }}>
            {isUk ? "Підповерхневий рідкий океан" : "Underground Liquid Water Ocean"}
          </h3>
          <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
            {isUk
              ? "Справжній рух полюсів та гравітаційна аномалія Рівнини Супутника точно орієнтовані на припливну вісь до Харона, що свідчить про наявність 100-кілометрового шару рідкої води з аміаком під крижаною корою."
              : "True polar wander and the positive mass anomaly of Sputnik Planitia directly aligns with the tidal axis toward Charon, requiring a slushy 100-km thick ammonia-rich liquid water ocean beneath its ice shell."}
          </p>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gold)" }}>
            {isUk ? "Крижана кора: ~100 км глибини" : "Ice Crust: ~100 km depth"}
          </div>
        </div>
      </div>
    </div>
  );
}
