import { useState } from "react";
import { useTranslation } from "react-i18next";

export const SWIFT_PAYLOAD_DATA = [
  {
    key: "bat",
    num: "01",
    acronym: "BAT",
    pinLeft: "50%",
    pinTop: "24%",
    badgeOrg: "BAT // NASA GSFC & LANL",
    badgeTypeUk: "ТЕЛЕСКОП ГАММА-СПАЛАХІВ (15–150 КЕВ)",
    badgeTypeEn: "BURST ALERT TELESCOPE (15–150 KEV)",
    titleUk: "BAT: Телескоп Попередження про Спалахи з Кодованою Маскою",
    titleEn: "BAT: Burst Alert Telescope with Coded Aperture Mask",
    descUk:
      "Ширококутний гамма-детектор, що відстежує 1/6 неба одночасно. За 5 секунд реконструює положення спалаху з точністю 1–4 кутові мінути за тіньограмою 52 000 свинцевих плиток, передає алярм через TDRSS і запускає автономний поворот платформи.",
    descEn:
      "Wide-field coded-aperture hard X-ray monitor surveying 1/6th of the sky simultaneously. Calculates burst coordinates in 5 seconds via FFT deconvolution of its 52,000 lead tiles, broadcasting instant TDRSS triggers and slewing the spacecraft.",
    spec1KUk: "ДЕТЕКТОРНА МАТРИЦЯ:",
    spec1KEn: "DETECTOR ARRAY:",
    spec1VUk: "32,768 CdZnTe (CZT)",
    spec1VEn: "32,768 CdZnTe (CZT)",
    spec1SubUk: "5,240 см² площа детектора",
    spec1SubEn: "5,240 cm² detector area",
    spec2KUk: "КОДОВАНА АПЕРТУРА:",
    spec2KEn: "CODED APERTURE:",
    spec2VUk: "52 000 плиток Pb",
    spec2VEn: "52,000 lead tiles",
    spec2SubUk: "2.7 м² площа маски",
    spec2SubEn: "2.7 m² mask area",
    spec3KUk: "ПОЛЕ ЗОРУ (FOV):",
    spec3KEn: "FIELD OF VIEW:",
    spec3VUk: "1.4 sr (напівтінь 2.2 sr)",
    spec3VEn: "1.4 sr (2.2 sr partial)",
    spec3SubUk: "1/6 частина всього неба",
    spec3SubEn: "1/6th of the sky",
    spec4KUk: "ШВИДКІСТЬ РЕАКЦІЇ:",
    spec4KEn: "RESPONSE LATENCY:",
    spec4VUk: "< 5 секунд",
    spec4VEn: "< 5 seconds",
    spec4SubUk: "Автономна FFT-деконволюція",
    spec4SubEn: "Autonomous FFT trigger",
    breakthroughUk:
      "Вперше забезпечив повністю автономне виявлення гамма-спалахів та миттєве перенаведення космічного телескопа без участі людини на Землі.",
    breakthroughEn:
      "Delivered humanity's first autonomous onboard burst localization and automated slew trigger without ground intervention.",
    statusUk: "СТАТУС: АВТОНОМНИЙ МОНІТОРИНГ 100% НОМІНАЛ",
    statusEn: "STATUS: AUTONOMOUS TRIGGER 100% NOMINAL",
    contractor: "NASA Goddard & Los Alamos National Lab",
    rangeInfoUk: "15 — 150 кеВ • 32k CZT",
    rangeInfoEn: "15 — 150 keV • 32k CZT",
  },
  {
    key: "xrt",
    num: "02",
    acronym: "XRT",
    pinLeft: "56%",
    pinTop: "48%",
    badgeOrg: "XRT // PENN STATE & LEICESTER & INAF",
    badgeTypeUk: "РЕНТГЕНІВСЬКИЙ ФОКУСУЮЧИЙ ТЕЛЕСКОП",
    badgeTypeEn: "WOLTER I X-RAY TELESCOPE",
    titleUk: "XRT: Рентгенівський Телескоп Косого Падіння Вольтера I",
    titleEn: "XRT: Grazing-Incidence Wolter I X-ray Telescope",
    descUk:
      "Фокусуючий телескоп косого падіння на 12 вкладених золотих дзеркалах. Захоплює джерело після повороту платформи, уточнює координати до 3–5 кутових секунд і знімає криву згасання післясвітіння протягом днів і тижнів.",
    descEn:
      "Grazing-incidence Wolter I telescope focusing 0.2-10 keV photons onto an e2v CCD-22 sensor. Pinpoints burst coordinates down to 3-5 arcseconds and measures afterglow decay light curves across weeks.",
    spec1KUk: "ОПТИЧНИЙ ТРАКТ:",
    spec1KEn: "OPTICAL ARCHITECTURE:",
    spec1VUk: "Дзеркала Вольтера I",
    spec1VEn: "Wolter I gold mirrors",
    spec1SubUk: "12 золотих оболонок (f = 3.5 м)",
    spec1SubEn: "12 gold shells (f = 3.5 m)",
    spec2KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec2KEn: "SPECTRAL BAND:",
    spec2VUk: "0.2 — 10 keV",
    spec2VEn: "0.2 — 10 keV",
    spec2SubUk: "М'який та середній рентген",
    spec2SubEn: "Soft & medium X-ray",
    spec3KUk: "ДЕТЕКТОРНА СИСТЕМА:",
    spec3KEn: "DETECTOR SYSTEM:",
    spec3VUk: "e2v CCD-22 (-100 °C)",
    spec3VEn: "e2v CCD-22 (-100 °C)",
    spec3SubUk: "ПЗЗ EPIC від XMM-Newton",
    spec3SubEn: "XMM-Newton EPIC MOS CCD",
    spec4KUk: "ТОЧНІСТЬ КООРДИНАТ:",
    spec4KEn: "ANGULAR PRECISION:",
    spec4VUk: "3 — 5 кутових секунд",
    spec4VEn: "3 — 5 arcseconds",
    spec4SubUk: "Субхвилинна локалізація",
    spec4SubEn: "Sub-arcmin localization",
    breakthroughUk:
      "Відкрив ранні фази рентгенівських спалахів у перші 60 секунд після вибуху та зафіксував 20 концентричних пилових кілець рентгенівської луни спалаху The BOAT.",
    breakthroughEn:
      "Unveiled the earliest minutes of X-ray afterglow decay and imaged 20 concentric dust echo rings from monster burst The BOAT.",
    statusUk: "СТАТУС: ФОКУСУВАННЯ 100% НОМІНАЛ",
    statusEn: "STATUS: FOCUSING X-RAY 100% NOMINAL",
    contractor: "Penn State, Univ of Leicester, INAF Brera",
    rangeInfoUk: "0.2 — 10 кеВ • CCD-22",
    rangeInfoEn: "0.2 — 10 keV • CCD-22",
  },
  {
    key: "uvot",
    num: "03",
    acronym: "UVOT",
    pinLeft: "44%",
    pinTop: "48%",
    badgeOrg: "UVOT // MULLARD MSSL & PENN STATE",
    badgeTypeUk: "ОПТИЧНИЙ ТА УФ ТЕЛЕСКОП РІЧІ-КРЕТЬЄНА",
    badgeTypeEn: "OPTICAL & UV RITCHEY-CHRÉTIEN",
    titleUk: "UVOT: Ультрафіолетовий та Оптичний Телескоп з ЕОП",
    titleEn: "UVOT: Ultraviolet and Optical Telescope",
    descUk:
      "30-сантиметровий телескоп системи Річі-Кретьєна із підсилювачем яскравості на мікроканальних пластинах (MCP). Здійснює надчутливу фотометрію та спектроскопію оптичного післясвітіння до 24-ї величини.",
    descEn:
      "Modified 30 cm Ritchey-Chrétien telescope with microchannel plate (MCP) intensified CCD. Executes ultra-sensitive photometry and grism spectroscopy down to 24th magnitude with sub-arcsecond accuracy.",
    spec1KUk: "ГОЛОВНЕ ДЗЕРКАЛО:",
    spec1KEn: "PRIMARY MIRROR:",
    spec1VUk: "Ø 30 см (f/12.7)",
    spec1VEn: "Ø 30 cm (f/12.7)",
    spec1SubUk: "Річі-Кретьєн із блендою",
    spec1SubEn: "Baffled Ritchey-Chrétien",
    spec2KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec2KEn: "SPECTRAL BAND:",
    spec2VUk: "170 — 650 nm",
    spec2VEn: "170 — 650 nm",
    spec2SubUk: "Ближній УФ та видиме світло",
    spec2SubEn: "Near-UV & optical",
    spec3KUk: "ФІЛЬТРОВА СИСТЕМА:",
    spec3KEn: "FILTER WHEEL:",
    spec3VUk: "17 фільтрів і грізмів",
    spec3VEn: "17 filters & grisms",
    spec3SubUk: "Колесо V, B, U, UVW1, UVM2, UVW2",
    spec3SubEn: "V, B, U, UVW1, UVM2, UVW2, grisms",
    spec4KUk: "ГРАНИЧНА ЧУТЛИВІСТЬ:",
    spec4KEn: "LIMITING MAGNITUDE:",
    spec4VUk: "B = 24.0 mag",
    spec4VEn: "B = 24.0 mag",
    spec4SubUk: "Субсекундна точність 0.5″",
    spec4SubEn: "Sub-arcsec precision 0.5″",
    breakthroughUk:
      "Виявив найяскравіший оптичний об'єкт у Всесвіті GRB 080319B, видимий неозброєним оком з 7.5 млрд світлових років, та перше УФ-світіння кілонової GW170817.",
    breakthroughEn:
      "Resolved the record naked-eye burst GRB 080319B from 7.5 Gly and captured crucial early UV emission of the GW170817 kilonova.",
    statusUk: "СТАТУС: ФОТОМЕТРИЧНЕ КОЛЕСО АКТИВНЕ",
    statusEn: "STATUS: PHOTOMETRIC WHEEL ACTIVE",
    contractor: "Mullard Space Science Lab & Penn State",
    rangeInfoUk: "170 — 650 нм • MCP-CCD",
    rangeInfoEn: "170 — 650 nm • MCP-CCD",
  },
  {
    key: "bus",
    num: "04",
    acronym: "BUS",
    pinLeft: "50%",
    pinTop: "74%",
    badgeOrg: "BUS // SPECTRUM ASTRO & ORBITAL",
    badgeTypeUk: "ВИСОКОМАНЕВРЕНА ПЛАТФОРМА І СИСТЕМА ОРІЄНТАЦІЇ",
    badgeTypeEn: "HIGH-AGILITY BUS & ACS REACTION WHEELS",
    titleUk: "BUS: Швидкоповоротна Космічна Платформа та Маховики",
    titleEn: "BUS: High-Agility Spacecraft Bus & Reaction Wheel Suite",
    descUk:
      "1.5-тонна платформа, оптимізована для екстремальної кутової маневреності. Оснащена 4 маховиками високого моменту, що повертають весь апарат на 50° за менш ніж 50 секунд без збурення оптичного тракту.",
    descEn:
      "High-agility spacecraft bus engineered by Spectrum Astro / Orbital ATK with four high-momentum reaction wheels. Pivots 50 degrees in under 50 seconds and settles immediately for arcsecond stability.",
    spec1KUk: "ШВИДКІСТЬ ПОВОРОТУ:",
    spec1KEn: "SLEW VELOCITY:",
    spec1VUk: "> 1.0° на секунду",
    spec1VEn: "> 1.0° / second",
    spec1SubUk: "50° за < 50 секунд",
    spec1SubEn: "50° in < 50 seconds",
    spec2KUk: "СИСТЕМА СТАБІЛІЗАЦІЇ:",
    spec2KEn: "STABILIZATION SUITE:",
    spec2VUk: "4 реактивні маховики",
    spec2VEn: "4 reaction wheels",
    spec2SubUk: "Надвисокий кутовий момент",
    spec2SubEn: "High angular momentum",
    spec3KUk: "ЕНЕРГОЗАБЕЗПЕЧЕННЯ:",
    spec3KEn: "SOLAR POWER GENERATION:",
    spec3VUk: "1 040 Вт (GaAs крила)",
    spec3VEn: "1,040 W (GaAs wings)",
    spec3SubUk: "Нікель-водневі акумулятори",
    spec3SubEn: "Ni-H₂ storage batteries",
    spec4KUk: "ЗВ'ЯЗОК ТРИВОГИ:",
    spec4KEn: "ALERT RELAY LINK:",
    spec4VUk: "TDRSS S-band / X-band",
    spec4VEn: "TDRSS S-band / X-band",
    spec4SubUk: "GCN алярм менш ніж за 15 секунд",
    spec4SubEn: "GCN alert in < 15 seconds",
    breakthroughUk:
      "Здійснила понад 300 000 успішних автономних перенаведень за 22 роки на орбіті без жодної відмови механіки маховиків.",
    breakthroughEn:
      "Executed over 300,000 successful autonomous slews across 22 years in flight with zero momentum wheel failures.",
    statusUk: "СТАТУС: ОРІЄНТАЦІЯ ТА ЗВ'ЯЗОК 100% НОМІНАЛ",
    statusEn: "STATUS: BUS & ACS 100% NOMINAL",
    contractor: "Spectrum Astro / Orbital Sciences",
    rangeInfoUk: "50° за <50 с • 1,040 Вт",
    rangeInfoEn: "50° in <50 s • 1,040 W",
  },
];

export default function SwiftInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeKey, setActiveKey] = useState("bat");

  const current =
    SWIFT_PAYLOAD_DATA.find((i) => i.key === activeKey) ||
    SWIFT_PAYLOAD_DATA[0];

  return (
    <div className="mission-module swift-module soho-module ecl-module">
      {/* 1. Section Header (Matching Euclid & SOHO Standard) */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span className="psp-badge swift-badge swift-badge-accent soho-badge-gold">
            <span className="psp-dot pulse swift-dot crimson" />
            <span>
              {isUk
                ? "НАУКОВЕ ОСНАЩЕННЯ // ГАММА-МАСКА, РЕНТГЕН ТА ОПТИКА"
                : "SCIENTIFIC PAYLOAD // CODED MASK, X-RAY & UV/OPTICAL"}
            </span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan, #38BDF8)" }}>
            TRI-BAND CO-ALIGNED OBSERVATORY
          </span>
        </div>

        <h2 className="psp-section-title mission-section-title swift-section-title">
          {isUk
            ? "Анатомія Обсерваторії Swift: Три Коаксіальні Телескопи"
            : "Anatomy of the Swift Observatory: Three Co-Aligned Telescopes"}
        </h2>
        <p className="psp-section-sub mission-section-description swift-section-desc">
          {isUk
            ? "Унікальна комбінація надширококутного гамма-монітора BAT (1.4 sr) та двох вузькокутних фокусуючих телескопів XRT і UVOT, що працюють як єдиний автономний механізм на високоманевреній платформі."
            : "A revolutionary marriage of an ultra-wide 1.4 sr gamma monitor (BAT) with two high-resolution narrow-field X-ray (XRT) and UV/optical (UVOT) telescopes on an ultra-agile reaction-wheel platform."}
        </p>
      </div>

      {/* 2. Spacecraft Top Metrics Strip (Matching Euclid & SOHO Standard) */}
      <div
        className="swift-glass-panel psp-glass-panel soho-glass-panel ecl-glass-panel"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          padding: "14px 20px",
          marginBottom: 20,
          background: "rgba(10, 14, 26, 0.75)",
          borderColor: "rgba(244, 63, 94, 0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="swift-dot pulse crimson" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "СТАРТОВА МАСА:" : "SPACECRAFT MASS:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FFFFFF" }}>1,525 kg</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="swift-dot pulse cyan" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ПОТУЖНІСТЬ СБ:" : "SOLAR ARRAY OUTPUT:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--swift-cyan, #38BDF8)" }}>1,040 W (GaAs)</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="swift-dot pulse violet" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ШВИДКІСТЬ ПОВОРОТУ:" : "SLEW AGILITY:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--swift-violet, #C084FC)" }}>50° &lt; 50s (4 Wheels)</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="swift-dot pulse amber" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ОРБІТАЛЬНА СТАНЦІЯ:" : "ORBITAL STATION:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FFFFFF" }}>LEO 570 km (20.6°)</strong>
        </div>
      </div>

      {/* 3. Instrument Selection Button Grid (Matching Euclid 3-Line Card Buttons) */}
      <div
        className="soho-tabs-nav ecl-tabs-nav"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {SWIFT_PAYLOAD_DATA.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              className={`soho-inst-btn ecl-inst-btn ${isActive ? "active" : ""}`}
              onClick={() => setActiveKey(item.key)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "12px 16px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isActive ? "rgba(244, 63, 94, 0.22)" : "rgba(10, 14, 26, 0.6)",
                border: isActive ? "1.5px solid var(--swift-accent, #F43F5E)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isActive ? "0 0 20px rgba(244, 63, 94, 0.25)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isActive ? "var(--swift-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                {isActive && <span className="swift-dot pulse crimson" />}
              </div>
              <strong style={{ fontSize: 13, color: isActive ? "#FFFFFF" : "var(--text)", fontFamily: "var(--font-display)" }}>
                {isUk ? item.titleUk.split(": ")[1] || item.titleUk : item.titleEn.split(": ")[1] || item.titleEn}
              </strong>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? item.rangeInfoUk : item.rangeInfoEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Main 2-Column HUD Cockpit Display (Matching SOHO & Euclid Standard) */}
      <div
        className="swift-instrument-cockpit ecl-instrument-cockpit soho-instrument-cockpit"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Left: Spacecraft Schematic Viewport Stage */}
        <div
          className="swift-glass-panel psp-glass-panel psp-instrument-stage soho-glass-panel"
          style={{
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(244, 63, 94, 0.3)",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--swift-cyan, #38BDF8)", textTransform: "uppercase" }}>
                {isUk ? "СХЕМА АПАРАТА // 2D ТОПОЛОГІЯ SWIFT" : "SPACECRAFT SCHEMATIC // 2D TOPOLOGY VIEW"}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "Клікніть на мітку для інспекції" : "Click targeting pin to inspect"}
              </span>
            </div>

            {/* Viewport with Spacecraft Poster, SVG Reticles & Glowing Pins */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 380,
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(244, 63, 94, 0.25)",
                background: "radial-gradient(circle at center, #180C1E 0%, #030712 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/swift/images/preview.jpg"
                alt={isUk ? "Схема космічної обсерваторії Swift" : "Neil Gehrels Swift spacecraft schematic"}
                style={{
                  position: "absolute",
                  maxWidth: "88%",
                  maxHeight: "88%",
                  objectFit: "contain",
                  opacity: 0.9,
                  filter: "drop-shadow(0 0 35px rgba(244, 63, 94, 0.28))",
                  pointerEvents: "none",
                }}
              />

              {/* High-Tech HUD Reticles & Distance Rings */}
              <svg
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.28 }}
                viewBox="0 0 600 380"
              >
                <circle cx="300" cy="190" r="140" fill="none" stroke="var(--swift-accent, #F43F5E)" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="300" cy="190" r="80" fill="none" stroke="var(--swift-cyan, #38BDF8)" strokeWidth="0.8" />
                <circle cx="300" cy="190" r="220" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" strokeDasharray="2 4" />
                <line x1="300" y1="20" x2="300" y2="360" stroke="rgba(244, 63, 94, 0.2)" strokeWidth="0.8" />
                <line x1="20" y1="190" x2="580" y2="190" stroke="rgba(244, 63, 94, 0.2)" strokeWidth="0.8" />
              </svg>

              {/* Interactive Glowing Pins */}
              {SWIFT_PAYLOAD_DATA.map((inst) => {
                const isActive = inst.key === activeKey;
                return (
                  <button
                    key={inst.key}
                    type="button"
                    className="soho-pin-target swift-pin-target"
                    style={{
                      position: "absolute",
                      left: inst.pinLeft,
                      top: inst.pinTop,
                      transform: "translate(-50%, -50%)",
                      cursor: "pointer",
                      background: "none",
                      border: "none",
                      padding: 0,
                      zIndex: isActive ? 20 : 6,
                    }}
                    onClick={() => setActiveKey(inst.key)}
                    title={`${inst.num} ${inst.acronym}: ${isUk ? inst.titleUk : inst.titleEn}`}
                  >
                    {isActive ? (
                      <div className="soho-active-badge swift-active-badge">
                        <span className="soho-badge-dot pulse" style={{ background: "#FFFFFF" }} />
                        <span>{inst.num}</span>
                        <span>{inst.acronym}</span>
                      </div>
                    ) : (
                      <div className="soho-mini-target swift-mini-target">
                        <span>{inst.num}</span>
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Bottom Overlay Status Banner */}
              <div
                style={{
                  position: "absolute",
                  bottom: 12,
                  left: 12,
                  right: 12,
                  background: "rgba(10, 14, 26, 0.88)",
                  backdropFilter: "blur(10px)",
                  padding: "9px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(244, 63, 94, 0.3)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
              >
                <div style={{ color: "var(--swift-cyan, #38BDF8)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="psp-dot pulse cyan" />
                  <span style={{ fontWeight: 700 }}>LOCK:</span>
                  <span>{`${current.acronym} • ${current.contractor}`}</span>
                </div>
                <div style={{ color: "#FDA4AF", display: "flex", gap: 12 }}>
                  <span>SLEW: 50° &lt; 50s</span>
                  <span style={{ color: "var(--text-dim)" }}>|</span>
                  <span>ORBIT: 570 KM LEO</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry HUD Bar (3 Cells matching SOHO & Euclid) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              fontSize: 10,
              fontFamily: "var(--font-mono)",
            }}
          >
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>GAMMA MONITOR:</span>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>BAT 1.4 sr (52k Pb)</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>POINTING MODE:</span>
              <span style={{ color: "var(--swift-cyan, #38BDF8)", fontWeight: 700 }}>Autonomous Slew Lock</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>ALERT RELAY:</span>
              <span style={{ color: "var(--swift-violet, #C084FC)", fontWeight: 700 }}>TDRSS S-Band (&lt;15s)</span>
            </div>
          </div>
        </div>

        {/* Right: Deep Technical Dossier for Active Instrument */}
        <div
          className="swift-glass-panel psp-glass-panel psp-instrument-panel soho-glass-panel"
          style={{
            padding: 22,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(244, 63, 94, 0.3)",
          }}
        >
          <div>
            {/* Dossier Header Badges */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "10px 14px",
                paddingBottom: 12,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "#FDA4AF",
                  background: "rgba(244, 63, 94, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(244, 63, 94, 0.3)",
                  lineHeight: 1.3,
                }}
              >
                {current.badgeOrg}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--swift-cyan, #38BDF8)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  paddingTop: 4,
                  lineHeight: 1.3,
                }}
              >
                {isUk ? current.badgeTypeUk : current.badgeTypeEn}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px", lineHeight: 1.3 }}>
              {isUk ? current.titleUk : current.titleEn}
            </h3>

            <p style={{ fontSize: "0.88rem", color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? current.descUk : current.descEn}
            </p>

            {/* 2x2 Metric Data Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 10,
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec1KUk : current.spec1KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--swift-cyan, #38BDF8)", marginTop: 2 }}>
                  {isUk ? current.spec1VUk : current.spec1VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec1SubUk : current.spec1SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec2KUk : current.spec2KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {isUk ? current.spec2VUk : current.spec2VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec2SubUk : current.spec2SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec3KUk : current.spec3KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--swift-violet, #C084FC)", marginTop: 2 }}>
                  {isUk ? current.spec3VUk : current.spec3VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec3SubUk : current.spec3SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec4KUk : current.spec4KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#34D399", marginTop: 2 }}>
                  {isUk ? current.spec4VUk : current.spec4VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec4SubUk : current.spec4SubEn}
                </div>
              </div>
            </div>

            {/* Scientific Breakthrough Callout */}
            <div
              style={{
                background: "rgba(244, 63, 94, 0.1)",
                padding: 12,
                borderRadius: 12,
                border: "1px solid rgba(244, 63, 94, 0.3)",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700, color: "#FDA4AF", textTransform: "uppercase", marginBottom: 4 }}>
                {isUk ? "★ ФЛАГМАНСЬКЕ ВІДКРИТТЯ & МІСІЯ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <p style={{ fontSize: "0.82rem", color: "rgba(226, 232, 240, 0.95)", margin: 0, lineHeight: 1.45 }}>
                {isUk ? current.breakthroughUk : current.breakthroughEn}
              </p>
            </div>
          </div>

          {/* Action Row & Status Strip */}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255, 255, 255, 0.08)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", flexWrap: "wrap", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#34D399", fontWeight: 700 }}>
                <span className="psp-dot pulse" style={{ background: "#34D399", width: 7, height: 7 }} />
                <span>{isUk ? current.statusUk : current.statusEn}</span>
              </span>
              <span style={{ color: "var(--text-dim)" }}>Telemetry Pkt: 0x5357</span>
            </div>

            <button
              type="button"
              className="psp-btn-primary swift-btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 20px",
                fontSize: 12,
                cursor: "pointer",
                background: "linear-gradient(135deg, #F43F5E, #E11D48)",
                color: "#FFFFFF",
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(244, 63, 94, 0.35)",
              }}
              onClick={() => onOpen3D && onOpen3D(current.key)}
            >
              <span>⛶</span>
              <span>{isUk ? `ПІДСВІТИТИ ${current.acronym} В 3D МОДЕЛІ` : `HIGHLIGHT ${current.acronym} IN 3D`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom 4-Column Flagship Scientific Payloads Strip (Matching Euclid & SOHO) */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--swift-accent, #F43F5E)", textTransform: "uppercase" }}>
            {isUk ? "ФЛАГМАНСЬКИЙ НАУКОВИЙ КОМПЛЕКС SWIFT" : "FLAGSHIP SCIENTIFIC PAYLOAD SUITE"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "Гамма, рентгенівський та УФ/оптичний стек NASA, ASI та UKSA" : "Tri-Band Gamma, X-Ray & UV/Optical Stack by NASA, ASI & UKSA"}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {SWIFT_PAYLOAD_DATA.map((item) => (
            <div
              key={item.key}
              className="swift-glass-panel soho-glass-panel"
              style={{
                padding: 16,
                background: "rgba(10, 14, 26, 0.7)",
                borderRadius: 12,
                border: item.key === activeKey ? "1.5px solid var(--swift-accent, #F43F5E)" : "1px solid rgba(255, 255, 255, 0.08)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onClick={() => setActiveKey(item.key)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? item.spec4VUk : item.spec4VEn}
                </span>
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
                {isUk ? item.titleUk.split(": ")[1] || item.titleUk : item.titleEn.split(": ")[1] || item.titleEn}
              </h4>
              <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "0 0 10px", lineHeight: 1.45 }}>
                {isUk ? item.descUk.slice(0, 110) + "…" : item.descEn.slice(0, 110) + "…"}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: 8 }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? "Діапазон:" : "Band:"}</span>
                <span style={{ color: "#FDA4AF" }}>{isUk ? item.rangeInfoUk : item.rangeInfoEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
