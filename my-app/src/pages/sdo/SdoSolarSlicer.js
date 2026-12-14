import { useState, useMemo } from "react";

const SDO_CHANNELS = [
  {
    key: "171",
    code: "0171",
    label: "171 Å",
    ion: "Fe IX",
    temp: "1,000,000 K",
    layerUk: "Тиха корона та верхня перехідна зона",
    layerEn: "Quiet corona & upper transition region",
    color: "#eab308",
    accent: "rgba(234, 179, 8, 0.2)",
    descUk:
      "Фіксує золоті магнітні арки та спокійні корональні петлі над сонячними плямами. Дозволяє картографувати великомасштабну топологію коронального магнітного поля.",
    descEn:
      "Reveals quiet coronal magnetic loops rooted in photosphere magnetic dipoles, outlining the Sun's large-scale coronal magnetic skeleton.",
    discoveryUk: "Безперервний моніторинг корональних дір та утворення первинних джерел повільного сонячного вітру.",
    discoveryEn: "Traces slow solar wind outflow channels originating at open magnetic boundary funnels.",
  },
  {
    key: "193",
    code: "0193",
    label: "193 Å",
    ion: "Fe XII & XXIV",
    temp: "1.25M K / 20M K",
    layerUk: "Корональні діри та надгаряча плазма спалахів",
    layerEn: "Coronal holes & flaring plasma",
    color: "#d97706",
    accent: "rgba(217, 119, 6, 0.2)",
    descUk:
      "Візуалізує темні корональні діри — ділянки з відкритими магнітними лініями, звідки витікає високошвидкісний сонячний вітер (до 800 км/с), що провокує полярні сяйва на Землі.",
    descEn:
      "Highlights dark open-field coronal holes funneling high-speed solar wind gusts (up to 800 km/s) responsible for geomagnetic storms at Earth.",
    discoveryUk: "Точне прогнозування геомагнітних бурь G1–G5 за 2–3 доби до прибуття швидкісних потоків до Землі.",
    discoveryEn: "Provides 48–72h advance warning of terrestrial geomagnetic storms triggered by geoeffective coronal holes.",
  },
  {
    key: "211",
    code: "0211",
    label: "211 Å",
    ion: "Fe XIV",
    temp: "2,000,000 K",
    layerUk: "Гаряча корона над активними областями",
    layerEn: "Hot active region corona",
    color: "#a855f7",
    accent: "rgba(168, 85, 247, 0.2)",
    descUk:
      "Фіолетовий канал діагностує гарячі вершини магнітних арок над складними групами сонячних плям напередодні вибухового магнітного перез'єднання.",
    descEn:
      "Maps million-degree magnetic loops crowning active sunspot groups where stress energy accumulates before catastrophic eruption.",
    discoveryUk: "Виявлення накопичення магнітної напруги закручених джгутів (magnetic flux ropes) перед корональними викидами.",
    discoveryEn: "Detection of pre-eruptive magnetic flux rope twists preceding CME launches.",
  },
  {
    key: "304",
    code: "0304",
    label: "304 Å",
    ion: "He II",
    temp: "50,000 K",
    layerUk: "Хромосфера та протуберанці",
    layerEn: "Chromosphere & eruptive prominences",
    color: "#ef4444",
    accent: "rgba(239, 68, 68, 0.2)",
    descUk:
      "Іонізований гелій випромінює у яскраво-червоному світлі, показуючи холодні щільні волокна газу (протуберанці), які зависають над поверхнею та зриваються у відкритий космос.",
    descEn:
      "He II line captures dense, cooler chromospheric plasma and gargantuan solar prominences suspended by magnetic hammocks before explosive lift-off.",
    discoveryUk: "Картографування торнадоподібних вихорів плазми та гігантських протуберанців розмахом понад 500 000 км.",
    discoveryEn: "Imaging of solar plasma tornadoes and giant prominence eruptions larger than Jupiter's diameter.",
  },
  {
    key: "131",
    code: "0131",
    label: "131 Å",
    ion: "Fe VIII & XXI",
    temp: "400,000 K / 10,000,000 K",
    layerUk: "Сонячні спалахи X- та M-класу",
    layerEn: "X-ray & Extreme flare ribbons",
    color: "#06b6d4",
    accent: "rgba(6, 182, 212, 0.2)",
    descUk:
      "Бірюзовий канал оптимізований для спалахів. Під час спалаху температура плазми миттєво підскакує до 10–20 мільйонів градусів, перетворюючи ділянку на сліпучий ліхтар.",
    descEn:
      "Tailored for explosive flare reconnections where temperatures skyrocket to 10–20 million K, illuminating post-flare arcade ribbons in brilliant cyan.",
    discoveryUk: "Фіксація спалахів найвищого балу X-класу з субсекундною часовою динамікою та термодинамічним розігрівом.",
    discoveryEn: "Direct observation of magnetic reconnection trigger points in X-class superflares.",
  },
  {
    key: "094",
    code: "0094",
    label: "094 Å",
    ion: "Fe XVIII",
    temp: "6,000,000 K",
    layerUk: "Зони зародження потужних спалахів",
    layerEn: "Pre-flare heating & flaring cores",
    color: "#10b981",
    accent: "rgba(16, 185, 129, 0.2)",
    descUk:
      "Зелений спектральний канал ідеально підходить для виявлення раннього теплового розігріву корони перед катастрофічними вибухами спалахів.",
    descEn:
      "Green spectral channel tuned for detecting coronal thermal pre-heating before explosive flare eruptions.",
    discoveryUk: "Діагностика зародження спалахів за 10–15 хвилин до досягнення максимуму рентгенівського потоку.",
    discoveryEn: "Diagnostic pre-flare detection 10–15 minutes prior to peak X-ray irradiance.",
  },
  {
    key: "335",
    code: "0335",
    label: "335 Å",
    ion: "Fe XVI",
    temp: "2,500,000 K",
    layerUk: "Високоенергетична корона",
    layerEn: "High-energy flare arcade corona",
    color: "#3b82f6",
    accent: "rgba(59, 130, 246, 0.2)",
    descUk:
      "Синє світло Fe XVI виділяє перегріті плазмові аркади, які остигають після спалахів, служачи індикатором залишкової термічної енергії в короні.",
    descEn:
      "Captures superheated post-flare arcades as they cool from peak temperatures, quantifying total thermal energy retention.",
    discoveryUk: "Оцінка теплового балансу та швидкості остигання корональної плазми за допомогою радіаційного випромінювання.",
    discoveryEn: "Quantified radiative cooling rates across decaying flare loops.",
  },
  {
    key: "1700",
    code: "1700",
    label: "1700 Å",
    ion: "УФ Континуум",
    temp: "4,500 K",
    layerUk: "Фотосфера та температурний мінімум",
    layerEn: "Photosphere & temperature minimum",
    color: "#fb7185",
    accent: "rgba(251, 113, 133, 0.2)",
    descUk:
      "Рожевий канал показує поверхню Сонця, сонячну грануляцію та яскраві факельні поля на межі фотосфери і хромосфери.",
    descEn:
      "Salmon-pink continuum channel revealing photospheric granulation and magnetic faculae at the temperature minimum.",
    discoveryUk: "Картографування сонячної магнітної сітки та факелів без спотворень земної атмосфери.",
    discoveryEn: "Space-based imaging of photospheric magnetic network and facular brightenings.",
  },
  {
    key: "hmi_cont",
    code: "HMIIC",
    label: "HMI Видимий",
    ion: "Видиме світло Fe I",
    temp: "6,000 K",
    layerUk: "Фотосфера Сонця (Сонячні плями)",
    layerEn: "Photosphere & Sunspots (Visible)",
    color: "#f59e0b",
    accent: "rgba(245, 158, 11, 0.2)",
    descUk:
      "Телескоп HMI знімає поверхню Сонця такою, як її бачить людське око. Чітко видно сонячні плями з темною тінню (umbra) та світлішою півтінню (penumbra), а також грануляцію фотосфери.",
    descEn:
      "Provides true optical visible-light mapping of sunspot umbrae, penumbrae filaments, and convective granulation cells across the 6,000 K photosphere.",
    discoveryUk: "Виявлення доплерівських звукових хвиль під плямами, що дозволило зазирнути всередину зворотного боку Сонця.",
    discoveryEn: "Acoustic holography detecting major sunspot clusters forming on the far side of the Sun.",
  },
  {
    key: "hmi_mag",
    code: "HMIB",
    label: "HMI Магнітограма",
    ion: "Ефект Зеемана (Fe I 6173 Å)",
    temp: "Векторне B-поле",
    layerUk: "Карта магнітної полярності (Північ / Південь)",
    layerEn: "Line-of-sight magnetic polarity",
    color: "#94a3b8",
    accent: "rgba(148, 163, 184, 0.2)",
    descUk:
      "Магнітограма HMI показує напруженість і напрямок ліній магнітного поля: білий колір — лінії виходять із Сонця (північний полюс), чорний колір — входять углиб (південний полюс).",
    descEn:
      "Zeeman splitting map revealing photospheric magnetic vectors: white regions denote outward flux (north polarity); black denote inward flux (south polarity).",
    discoveryUk: "Розрахунок вільного магнітного зсуву вздовж ліній нейтралі (polarity inversion lines), що живить сонячні спалахи.",
    discoveryEn: "Real-time calculation of magnetic shear and free energy along polarity inversion boundaries.",
  },
];

export default function SdoSolarSlicer({ isUk }) {
  const [activeKey, setActiveKey] = useState("171");
  const [resolution, setResolution] = useState(1024); // 512, 1024, 4096
  const [imgKey, setImgKey] = useState(Date.now());
  const [imgLoading, setImgLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const current = useMemo(
    () => SDO_CHANNELS.find((c) => c.key === activeKey) || SDO_CHANNELS[0],
    [activeKey]
  );

  const currentImgSrc = useMemo(() => {
    return `https://sdo.gsfc.nasa.gov/assets/img/latest/latest_${resolution}_${current.code}.jpg?t=${imgKey}`;
  }, [resolution, current.code, imgKey]);

  const raw4KUrl = `https://sdo.gsfc.nasa.gov/assets/img/latest/latest_4096_${current.code}.jpg`;

  const handleRefresh = () => {
    setImgLoading(true);
    setImgError(false);
    setImgKey(Date.now());
  };

  return (
    <div className="sdo-slicer-container">
      {/* Controls Bar: Channel Selector Pills + Resolution & Refresh */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
          <span>{isUk ? "СПЕКТРАЛЬНИЙ КАНАЛ:" : "OPTICAL BAND:"}</span>
          <span style={{ color: current.color, fontWeight: 700 }}>{current.label} ({current.ion})</span>
        </div>

        {/* Resolution & Refresh Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "РОЗДІЛЬНІСТЬ:" : "RESOLUTION:"}
          </span>
          {[512, 1024, 4096].map((res) => (
            <button
              key={res}
              type="button"
              onClick={() => {
                setResolution(res);
                setImgLoading(true);
              }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: resolution === res ? 700 : 500,
                padding: "4px 8px",
                borderRadius: 6,
                background: resolution === res ? "var(--sdo-accent, #F59E0B)" : "rgba(255,255,255,0.06)",
                color: resolution === res ? "#070913" : "#cbd5e1",
                border: "1px solid rgba(255,255,255,0.15)",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {res === 4096 ? "4K (4096px)" : `${res}px`}
            </button>
          ))}
          <button
            type="button"
            onClick={handleRefresh}
            title={isUk ? "Оновити кадр" : "Refresh frame"}
            style={{
              padding: "4px 10px",
              borderRadius: 6,
              background: "rgba(245, 158, 11, 0.12)",
              border: "1px solid rgba(245, 158, 11, 0.3)",
              color: "var(--sdo-accent, #F59E0B)",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span>↺</span>
            <span>{isUk ? "Оновити" : "Refresh"}</span>
          </button>
        </div>
      </div>

      {/* Channel Selector Pills Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
          gap: 8,
          marginBottom: 20,
        }}
      >
        {SDO_CHANNELS.map((ch) => {
          const isActive = ch.key === activeKey;
          return (
            <button
              key={ch.key}
              type="button"
              className={`sdo-wave-pill ${isActive ? "active" : ""}`}
              onClick={() => {
                setActiveKey(ch.key);
                setImgLoading(true);
                setImgError(false);
              }}
              style={{
                borderColor: isActive ? ch.color : undefined,
                color: isActive ? ch.color : undefined,
                background: isActive ? ch.accent : undefined,
                padding: "8px 6px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: ch.color,
                  boxShadow: `0 0 8px ${ch.color}`,
                }}
              />
              <span style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", whiteSpace: "nowrap" }}>
                {ch.label}
              </span>
              <span style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                {ch.ion}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Slicer Display & Telemetry Dossier */}
      <div
        className="sdo-glass-panel sdo-slicer-grid"
        style={{
          alignItems: "center",
          borderRadius: 18,
        }}
      >
        {/* Left: Live SDO Solar Image Canvas */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            background: "#03040a",
            border: `1.5px solid ${current.color}`,
            boxShadow: `0 0 35px ${current.accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            aspectRatio: "1 / 1",
          }}
        >
          {/* Channel Info Overlay Stamp */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              zIndex: 5,
              background: "rgba(5, 7, 18, 0.85)",
              backdropFilter: "blur(10px)",
              padding: "6px 12px",
              borderRadius: 8,
              border: `1px solid ${current.color}`,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
            }}
          >
            <div style={{ color: current.color, fontWeight: 700 }}>SDO // AIA {current.label}</div>
            <div style={{ color: "#94a3b8", fontSize: 10 }}>{imgError
              ? (isUk ? "Ілюстрація місії" : "Mission illustration")
              : `NASA GSFC · ${resolution}px`}</div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              zIndex: 5,
              background: "rgba(5, 7, 18, 0.85)",
              backdropFilter: "blur(10px)",
              padding: "6px 12px",
              borderRadius: 8,
              border: "1px solid rgba(255, 255, 255, 0.15)",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#fff",
              fontWeight: 700,
            }}
          >
            T ≈ {current.temp}
          </div>

          {/* Loading Indicator */}
          {imgLoading && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                background: "rgba(5, 7, 15, 0.85)",
                zIndex: 3,
              }}
            >
              <span className="tele3d-spinner" />
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--sdo-accent)" }}>
                {isUk ? `ЗАВАНТАЖЕННЯ КАДРУ ${current.label}...` : `LOADING ${current.label} FRAME...`}
              </span>
            </div>
          )}

          {/* Actual NASA SDO Near-Real-Time Image */}
          <img
            src={imgError ? "/sdo/images/preview.jpg" : currentImgSrc}
            alt={imgError ? (isUk ? "Ілюстрація місії SDO" : "SDO mission illustration") : `SDO Solar AIA ${current.label}`}
            onLoad={() => setImgLoading(false)}
            onError={() => {
              setImgLoading(false);
              setImgError(true);
            }}
            style={{
              width: "100%",
              height: "100%",
              maxHeight: 440,
              objectFit: "contain",
              display: imgLoading ? "none" : "block",
              transition: "all 0.3s ease",
            }}
          />
        </div>

        {/* Right: Scientific Dossier & Physical Diagnostics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: current.color }} />
              <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: current.color, fontWeight: 700 }}>
                {current.ion} • {current.label}
              </span>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 6 }}>
              {isUk ? current.layerUk : current.layerEn}
            </h3>
            <p style={{ fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.6 }}>
              {isUk ? current.descUk : current.descEn}
            </p>
          </div>

          {/* 4 Diagnostic Metrics Pills */}
          <div className="sdo-slicer-metrics">
            <div style={{ background: "rgba(9, 11, 24, 0.8)", padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ fontSize: 10, color: "#64748b", fontFamily: "var(--font-mono)" }}>{isUk ? "ІОН / ЕМІСІЯ" : "PRIMARY ION"}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: current.color }}>{current.ion}</div>
            </div>
            <div style={{ background: "rgba(9, 11, 24, 0.8)", padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ fontSize: 10, color: "#64748b", fontFamily: "var(--font-mono)" }}>{isUk ? "ТЕМПЕРАТУРА ПЛАЗМИ" : "KINETIC TEMP"}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{current.temp}</div>
            </div>
            <div style={{ background: "rgba(9, 11, 24, 0.8)", padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ fontSize: 10, color: "#64748b", fontFamily: "var(--font-mono)" }}>{isUk ? "КАДРІВ НА ДОБУ" : "CADENCE"}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#38bdf8" }}>{isUk ? "Кожні 12 сек (7200/добу)" : "Every 12s (7,200/day)"}</div>
            </div>
            <div style={{ background: "rgba(9, 11, 24, 0.8)", padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(245, 158, 11, 0.15)" }}>
              <div style={{ fontSize: 10, color: "#64748b", fontFamily: "var(--font-mono)" }}>{isUk ? "МАТРИЦЯ CCD" : "RESOLUTION"}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>4096 × 4096 (16 Мп)</div>
            </div>
          </div>

          {/* Flagship Discovery Box */}
          <div
            style={{
              background: "rgba(245, 158, 11, 0.08)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
              borderRadius: 12,
              padding: "14px 18px",
            }}
          >
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#f59e0b", fontWeight: 700, marginBottom: 4 }}>
              ★ {isUk ? "ФЛАГМАНСЬКЕ ВІДКРИТТЯ КАНАЛУ" : "FLAGSHIP MISSION DISCOVERY"}
            </div>
            <div style={{ fontSize: 12.5, color: "#e2e8f0", lineHeight: 1.5 }}>
              {isUk ? current.discoveryUk : current.discoveryEn}
            </div>
          </div>

          {/* Direct 4K Link Button */}
          <div>
            <a
              href={raw4KUrl}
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
              <span>🔍</span>
              <span>{isUk ? `Відкрити оригінал ${current.label} у 4K (4096×4096)` : `Open Raw ${current.label} in 4K (4096×4096)`}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
