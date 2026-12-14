import { useState } from "react";
import { useTranslation } from "react-i18next";

export const EUCLID_PAYLOAD_DATA = [
  {
    key: "telescope",
    num: "01",
    acronym: "TELESCOPE",
    pinLeft: "52%",
    pinTop: "30%",
    badgeOrg: "EUCLID // AIRBUS DEFENCE AND SPACE",
    badgeTypeUk: "1.2-М КОРШ ТМА З КАРБІДУ КРЕМНІЮ",
    badgeTypeEn: "1.2M KORSCH TMA SILICON CARBIDE",
    titleUk: "1.2-м Телескоп Корша з Карбіду Кремнію (SiC)",
    titleEn: "1.2m Korsch Silicon Carbide (SiC) Telescope",
    descUk:
      "Оптична тридзеркальна анастигматична система (TMA) Корша, де всі дзеркала та оптична лава виготовлені із суцільного спеченого карбіду кремнію (SiC). Забезпечує практично нульове теплове розширення при кріогенних температурах (-140 °C), дифракційну якість зображення та колосальне поле зору 0.53 кв. градуса.",
    descEn:
      "A three-mirror anastigmat (TMA) Korsch telescope engineered entirely from sintered silicon carbide (SiC). Delivers near-zero thermal expansion at -140 °C cryogenic temperatures, diffraction-limited optics, and a massive 0.53 deg² field of view.",
    spec1KUk: "ДІАМЕТР ДЗЕРКАЛА (M1):",
    spec1KEn: "PRIMARY APERTURE (M1):",
    spec1V: "1.20 m (f/20.4)",
    spec1SubUk: "Увігнуте параболічне дзеркало",
    spec1SubEn: "Concave parabolic SiC mirror",
    spec2KUk: "МАТЕРІАЛ КОНСТРУКЦІЇ:",
    spec2KEn: "STRUCTURAL MATERIAL:",
    spec2V: "Sintered SiC",
    spec2SubUk: "Спечений карбід кремнію",
    spec2SubEn: "Sintered silicon carbide",
    spec3KUk: "ФОКУСНА ВІДСТАНЬ:",
    spec3KEn: "EFFECTIVE FOCAL LENGTH:",
    spec3V: "24.5 m",
    spec3SubUk: "Тридзеркальна система TMA",
    spec3SubEn: "Three-mirror anastigmat train",
    spec4KUk: "ПОЛЕ ЗОРУ (FOV):",
    spec4KEn: "FIELD OF VIEW (FOV):",
    spec4V: "0.53 deg²",
    spec4SubUk: "0.787° × 0.709° (~2.5 Місяця)",
    spec4SubEn: "0.787° × 0.709° (~2.5 Full Moons)",
    breakthroughUk:
      "Створення надстабільної монолітної оптичної системи із суцільного карбіду кремнію, що утримує субпіксельне фокусування без механічних деформацій при зміні положення відносно Сонця на 1.5 млн км.",
    breakthroughEn:
      "Engineering an ultra-rigid monolithic silicon carbide optical bench maintaining sub-pixel wavefront stability free from thermal distortion at 1.5M km from Earth.",
    statusUk: "СТАТУС: ФОКУСУВАННЯ НОМІНАЛЬНЕ / ДЕ-АЙСИНГ ЗАВЕРШЕНО",
    statusEn: "STATUS: FOCUS NOMINAL / DE-ICING COMPLETE",
    contractor: "Airbus Defence & Space (Toulouse)",
    rangeInfo: "550 — 2000 nm • 1.2m SiC",
  },
  {
    key: "vis",
    num: "02",
    acronym: "VIS",
    pinLeft: "42%",
    pinTop: "48%",
    badgeOrg: "VIS // MSSL & CEA SACLAY & CONSORTIUM",
    badgeTypeUk: "ОПТИЧНА КАМЕРА 609 МЕГАПІКСЕЛІВ",
    badgeTypeEn: "609-MEGAPIXEL OPTICAL IMAGER",
    titleUk: "VIS: 609-Мегапіксельна Оптична Камера",
    titleEn: "VIS: 609-Megapixel Visible Optical Imager",
    descUk:
      "Одна з найбільших цифрових камер, коли-небудь відправлених у відкритий космос. Матриця із 36 прецизійних ПЗЗ-сенсорів e2v (4096×4132 пікселів кожен) формує панорамні зображення на довжинах хвиль 550–900 нм із роздільною здатністю 0.1 кутової секунди для вимірювання форми 1.5 мільярда далеких галактик.",
    descEn:
      "One of the largest digital imaging arrays ever launched into deep space. A mosaic of 36 high-purity e2v CCDs (4096×4132 pixels each) captures razor-sharp wide-field frames at 550–900 nm with 0.1 arcsec resolution to measure shapes of 1.5 billion galaxies.",
    spec1KUk: "КІЛЬКІСТЬ ДЕТЕКТОРІВ:",
    spec1KEn: "CCD DETECTOR ARRAY:",
    spec1V: "36 e2v CCD273-84",
    spec1SubUk: "Сітка 6 × 6, 12 мкм піксель",
    spec1SubEn: "6 × 6 matrix, 12 µm pitch",
    spec2KUk: "ПІКСЕЛЬНА РОЗДІЛЬНІСТЬ:",
    spec2KEn: "TOTAL PIXELS & SCALE:",
    spec2V: "609 MP • 0.10″/px",
    spec2SubUk: "Дифракційна роздільність",
    spec2SubEn: "Diffraction-limited optical shear",
    spec3KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec3KEn: "SPECTRAL BANDPASS:",
    spec3V: "550 — 900 nm",
    spec3SubUk: "Широкосмуговий видимий канал",
    spec3SubEn: "Single broad visible passband",
    spec4KUk: "РОБОЧА ТЕМПЕРАТУРА:",
    spec4KEn: "OPERATING TEMPERATURE:",
    spec4V: "-120 °C (153 K)",
    spec4SubUk: "Пасивний радіатор у космос",
    spec4SubEn: "Passive cryogenic space radiator",
    breakthroughUk:
      "Вимірювання субпіксельної еліптичності (космічного зсуву) 1.5 мільярда галактик із систематичною похибкою менше ніж 10⁻⁴ для побудови 3D-томографії темної матерії.",
    breakthroughEn:
      "Measuring sub-pixel cosmic shear distortions of 1.5 billion distant galaxies with systematic error under 10⁻⁴ to reconstruct the 3D tomographic web of dark matter.",
    statusUk: "СТАТУС: ПОТОКОВИЙ НАУКОВИЙ ОГЛЯД / 100% ЧУТЛИВІСТЬ",
    statusEn: "STATUS: SCIENCE SURVEY STREAMING / 100% NOMINAL",
    contractor: "Mullard Space Science Lab & INAF",
    rangeInfo: "550 — 900 nm • 609 MP",
  },
  {
    key: "nisp",
    num: "03",
    acronym: "NISP",
    pinLeft: "58%",
    pinTop: "52%",
    badgeOrg: "NISP // LAM MARSEILLE & MAX PLANCK MPE",
    badgeTypeUk: "КРІОГЕННИЙ ІЧ СПЕКТРОФОТОМЕТР",
    badgeTypeEn: "CRYOGENIC NIR SPECTRO-PHOTOMETER",
    titleUk: "NISP: Ближній Інфрачервоний Спектрофотометр",
    titleEn: "NISP: Near-Infrared Spectrometer & Photometer",
    descUk:
      "Кріогенний спектрофотометр на основі 16 надчутливих матриць Teledyne H2RG (65 Мегапікселів). Оснащений фільтрами Y, J, H для прецизійної фотометрії та 4 безщілинними дифракційними ґратками (грізмами) для вимірювання спектральних червоних зсувів 35 мільйонів галактик на глибину до 10 мільярдів світлових років.",
    descEn:
      "Cryogenic instrument housing 16 Teledyne HAWAII-2RG arrays (65 Megapixels) cooled to 93 K. Features Y, J, H broadband filters and 4 slitless grisms to determine spectroscopic redshifts of 35 million galaxies across 10 billion light-years for BAO cosmology.",
    spec1KUk: "МАТРИЦЯ ДЕТЕКТОРІВ:",
    spec1KEn: "DETECTOR ARCHITECTURE:",
    spec1V: "16 Teledyne H2RG",
    spec1SubUk: "HgCdTe, 2048×2048, 18 мкм",
    spec1SubEn: "HgCdTe, 2048×2048, 18 µm",
    spec2KUk: "ФОТОМЕТРИЧНІ СМУГИ:",
    spec2KEn: "PHOTOMETRIC PASSBANDS:",
    spec2V: "Y, J, H (920–2000 nm)",
    spec2SubUk: "Роздільність 0.30 кут. с/піксель",
    spec2SubEn: "0.30 arcsec/pixel pixel scale",
    spec3KUk: "БЕЗЩІЛИННІ ГРІЗМИ:",
    spec3KEn: "SLITLESS DISPERSERS:",
    spec3V: "4 Grisms (R ~ 250)",
    spec3SubUk: "1250–1850 нм спектроскопія",
    spec3SubEn: "1250–1850 nm BAO spectroscopy",
    spec4KUk: "КРІОГЕННИЙ ХОЛОД:",
    spec4KEn: "CRYOGENIC CHILL:",
    spec4V: "-180 °C (93 K)",
    spec4SubUk: "Глибоке пасивне охолодження",
    spec4SubEn: "Deep space cold radiator plate",
    breakthroughUk:
      "Визначення спектральних червоних зсувів для 35 мільйонів галактик і точне вимірювання масштабу Баріонних Акустичних Осциляцій (BAO) для розкриття темної енергії.",
    breakthroughEn:
      "Measuring spectroscopic redshifts for 35 million galaxies, calibrating Baryon Acoustic Oscillations (BAO) standard rulers to unlock the expansion physics of Dark Energy.",
    statusUk: "СТАТУС: ТЕМПЕРАТУРА 93 K СТАБІЛЬНА / ГРІЗМИ АКТИВНІ",
    statusEn: "STATUS: 93 K STABLE / GRISM CALIBRATION LOCKED",
    contractor: "Laboratoire d'Astrophysique de Marseille & NASA JPL",
    rangeInfo: "920 — 2000 nm • 65 MP",
  },
  {
    key: "svm",
    num: "04",
    acronym: "SVM",
    pinLeft: "50%",
    pinTop: "72%",
    badgeOrg: "SVM // THALES ALENIA SPACE",
    badgeTypeUk: "СЕРВІСНИЙ МОДУЛЬ ТА СОНЦЕЗАХИСНИЙ ЕКРАН",
    badgeTypeEn: "SERVICE MODULE & SUNSHIELD BUS",
    titleUk: "Сервісний Модуль (SVM) та Сонцезахисний Екран",
    titleEn: "Service Module (SVM) & Thermal Sunshield",
    descUk:
      "Платформа космічного апарата розробки Thales Alenia Space. Включає масивний багатошаровий сонцезахисний екран із фотоелектричними батареями GaAs потужністю 2430 Вт, мікрорушії на холодному азоті для прецизійного безвібраційного наведення (<25 mas) та антену K-діапазону зі швидкістю скидання даних 75 Мбіт/с.",
    descEn:
      "Spacecraft platform engineered by Thales Alenia Space. Features a multi-layer sunshield with 2,430 W GaAs solar panels, cold nitrogen micro-thrusters delivering jitter-free pointing (<25 mas), and a high-rate 26 GHz K-band transmitter downlinking 75 Mbps.",
    spec1KUk: "СУХА ТА СТАРТОВА МАСА:",
    spec1KEn: "DRY & LAUNCH MASS:",
    spec1V: "850 kg / 2,160 kg",
    spec1SubUk: "Корисне навантаження 800 кг",
    spec1SubEn: "Payload package ~800 kg",
    spec2KUk: "СОНЯЧНІ БАТАРЕЇ:",
    spec2KEn: "SOLAR ARRAY OUTPUT:",
    spec2V: "2,430 W (GaAs)",
    spec2SubUk: "Трикаскадні фотоелементи",
    spec2SubEn: "Triple-junction photovoltaic",
    spec3KUk: "СТАБІЛЬНІСТЬ НАВЕДЕННЯ:",
    spec3KEn: "POINTING STABILITY:",
    spec3V: "< 25 mas (Cold Gas N₂)",
    spec3SubUk: "Мікрорушії без гіро-вібрацій",
    spec3SubEn: "Jitter-free cold gas propulsion",
    spec4KUk: "ЗВ'ЯЗОК K-ДІАПАЗОНУ:",
    spec4KEn: "K-BAND DOWNLINK:",
    spec4V: "75 Mbps • 850 Gbit/d",
    spec4SubUk: "26 ГГц на 35-м ESTRACK станції",
    spec4SubEn: "26 GHz to 35m ESTRACK dishes",
    breakthroughUk:
      "Забезпечення надстабільного теплового захисту (-140 °C) для карбідокремнієвої оптики та щоденне скидання до 850 Гігабіт сирих наукових даних на Землю за 4-годинний сеанс.",
    breakthroughEn:
      "Delivering absolute thermal shielding (-140 °C) for SiC optics and relaying 850 Gbit of raw cosmological data daily during 4-hour ESTRACK passes.",
    statusUk: "СТАТУС: ТЕРМОЗАХИСТ L2 АКТИВНИЙ / КАНАЛ 75 МБІТ/С",
    statusEn: "STATUS: L2 SUNSHIELD NOMINAL / 75 MBPS DOWNLINK ACTIVE",
    contractor: "Thales Alenia Space (Turin)",
    rangeInfo: "2430 W • 75 Mbps K-Band",
  },
];

export default function EuclidInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeKey, setActiveKey] = useState("telescope");

  const current = EUCLID_PAYLOAD_DATA.find((p) => p.key === activeKey) || EUCLID_PAYLOAD_DATA[0];

  return (
    <div className="mission-module ecl-module soho-module">
      {/* 1. Header */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="psp-badge ecl-badge ecl-badge-accent soho-badge-gold">
            <span className="psp-dot pulse ecl-dot cyan" />
            <span>{isUk ? "НАУКОВЕ ОСНАЩЕННЯ // КАРБІД КРЕМНІЮ ТА КРІОГЕНІКА" : "SCIENTIFIC PAYLOAD // SILICON CARBIDE & CRYOGENICS"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
            DUAL OPTICAL / NIR CHANNEL
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Науковий Комплекс Телескопа Euclid" : "Euclid Space Telescope Scientific Suite"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Поєднання 1.2-метрового надстабільного дзеркала із карбіду кремнію з гігапіксельними сенсорами видимого (VIS) та інфрачервоного (NISP) діапазонів для картографування 1.5 млрд галактик."
            : "Synergy of a 1.2m ultra-rigid silicon carbide telescope with gigapixel visible (VIS) and near-infrared (NISP) detectors charting 1.5 billion galaxies."}
        </p>
      </div>

      {/* 2. Spacecraft Top Metrics Strip (Matching SOHO Standard) */}
      <div
        className="ecl-glass-panel psp-glass-panel soho-glass-panel"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          padding: "14px 20px",
          marginBottom: 20,
          background: "rgba(10, 14, 26, 0.75)",
          borderColor: "rgba(99, 102, 241, 0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="ecl-dot pulse indigo" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "СТАРТОВА / СУХА МАСА:" : "LAUNCH / DRY MASS:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FFFFFF" }}>2,160 / 850 kg</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="ecl-dot pulse cyan" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ПОТУЖНІСТЬ СБ:" : "SOLAR ARRAY OUTPUT:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ecl-cyan, #38BDF8)" }}>2,430 W (GaAs)</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="ecl-dot pulse violet" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ОРБІТАЛЬНА ТОЧКА:" : "ORBITAL STATION:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ecl-violet, #8B5CF6)" }}>Sun-Earth L2 (1.5M km)</strong>
        </div>
      </div>

      {/* 3. Instrument Selection Button Grid */}
      <div
        className="soho-tabs-nav ecl-tabs-nav"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {EUCLID_PAYLOAD_DATA.map((item) => {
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
                background: isActive ? "rgba(99, 102, 241, 0.22)" : "rgba(10, 14, 26, 0.6)",
                border: isActive ? "1.5px solid var(--ecl-accent, #6366F1)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isActive ? "0 0 20px rgba(99, 102, 241, 0.25)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isActive ? "var(--ecl-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                {isActive && <span className="ecl-dot pulse indigo" />}
              </div>
              <strong style={{ fontSize: 13, color: isActive ? "#FFFFFF" : "var(--text)", fontFamily: "var(--font-display)" }}>
                {isUk ? item.titleUk.split(" (")[0].split(" — ")[0] : item.titleEn.split(" (")[0].split(" — ")[0]}
              </strong>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {item.rangeInfo}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Main 2-Column HUD Cockpit Display (Matching SOHO lines 669-936) */}
      <div
        className="ecl-instrument-cockpit soho-instrument-cockpit"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Left: Spacecraft Schematic Viewport Stage */}
        <div
          className="ecl-glass-panel psp-glass-panel psp-instrument-stage soho-glass-panel"
          style={{
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-cyan, #38BDF8)", textTransform: "uppercase" }}>
                {isUk ? "СХЕМА АПАРАТА // 2D ТОПОЛОГІЯ EUCLID" : "SPACECRAFT SCHEMATIC // 2D TOPOLOGY VIEW"}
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
                border: "1px solid rgba(99, 102, 241, 0.25)",
                background: "radial-gradient(circle at center, #0B0E23 0%, #030712 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Central Spacecraft Graphic */}
              <img
                src="/euclid/images/preview.jpg"
                alt={isUk ? "Схема телескопа Euclid" : "Euclid spacecraft schematic"}
                style={{
                  position: "absolute",
                  maxWidth: "88%",
                  maxHeight: "88%",
                  objectFit: "contain",
                  opacity: 0.88,
                  filter: "drop-shadow(0 0 35px rgba(99, 102, 241, 0.3))",
                  pointerEvents: "none",
                }}
              />

              {/* High-Tech HUD Reticles & Distance Rings */}
              <svg
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.28 }}
                viewBox="0 0 600 380"
              >
                <circle cx="300" cy="190" r="140" fill="none" stroke="var(--ecl-accent, #6366F1)" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="300" cy="190" r="80" fill="none" stroke="var(--ecl-cyan, #38BDF8)" strokeWidth="0.8" />
                <circle cx="300" cy="190" r="220" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" strokeDasharray="2 4" />
                <line x1="300" y1="20" x2="300" y2="360" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="0.8" />
                <line x1="20" y1="190" x2="580" y2="190" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="0.8" />
              </svg>

              {/* Interactive Glowing Pins */}
              {EUCLID_PAYLOAD_DATA.map((inst) => {
                const isActive = inst.key === activeKey;
                return (
                  <button
                    key={inst.key}
                    type="button"
                    className="soho-pin-target ecl-pin-target"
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
                      <div
                        className="soho-active-badge ecl-active-badge"
                        style={{
                          background: "var(--ecl-accent, #6366F1)",
                          color: "#FFFFFF",
                          borderColor: "var(--ecl-cyan, #38BDF8)",
                        }}
                      >
                        <span className="soho-badge-dot pulse" style={{ background: "#FFFFFF" }} />
                        <span>{inst.num}</span>
                        <span>{inst.acronym}</span>
                      </div>
                    ) : (
                      <div
                        className="soho-mini-target ecl-mini-target"
                        style={{
                          borderColor: "rgba(99, 102, 241, 0.7)",
                          color: "#A5B4FC",
                        }}
                      >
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
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
              >
                <div style={{ color: "var(--ecl-cyan, #38BDF8)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="psp-dot pulse cyan" />
                  <span style={{ fontWeight: 700 }}>LOCK:</span>
                  <span>{`${current.acronym} • ${current.contractor}`}</span>
                </div>
                <div style={{ color: "#A5B4FC", display: "flex", gap: 12 }}>
                  <span>POINTING: N₂ JITTER &lt; 25 mas</span>
                  <span style={{ color: "var(--text-dim)" }}>|</span>
                  <span>DIST: 1.50M KM (L2)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry HUD Bar (3 Cells matching SOHO) */}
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
              <span style={{ color: "var(--text-dim)", display: "block" }}>PRIMARY OPTICS:</span>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>1.2m SiC TMA Korsch</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>POINTING MODE:</span>
              <span style={{ color: "var(--ecl-cyan, #38BDF8)", fontWeight: 700 }}>Fine Guidance Sensor Lock</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>DOWNLINK ESTRACK:</span>
              <span style={{ color: "var(--ecl-violet, #8B5CF6)", fontWeight: 700 }}>75 Mbps K-Band Link</span>
            </div>
          </div>
        </div>

        {/* Right: Deep Technical Dossier for Active Instrument */}
        <div
          className="ecl-glass-panel psp-glass-panel psp-instrument-panel soho-glass-panel"
          style={{
            padding: 22,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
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
                  color: "#A5B4FC",
                  background: "rgba(99, 102, 241, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  lineHeight: 1.3,
                }}
              >
                {current.badgeOrg}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ecl-cyan, #38BDF8)",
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
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-cyan, #38BDF8)", marginTop: 2 }}>
                  {current.spec1V}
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
                  {current.spec2V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec2SubUk : current.spec2SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec3KUk : current.spec3KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-violet, #8B5CF6)", marginTop: 2 }}>
                  {current.spec3V}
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
                  {current.spec4V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec4SubUk : current.spec4SubEn}
                </div>
              </div>
            </div>

            {/* Scientific Breakthrough Callout */}
            <div
              style={{
                background: "rgba(99, 102, 241, 0.1)",
                padding: 12,
                borderRadius: 12,
                border: "1px solid rgba(99, 102, 241, 0.3)",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700, color: "#A5B4FC", textTransform: "uppercase", marginBottom: 4 }}>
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
              <span style={{ color: "var(--text-dim)" }}>Telemetry Pkt: 0x4555</span>
            </div>

            <button
              type="button"
              className="psp-btn-primary ecl-btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 20px",
                fontSize: 12,
                cursor: "pointer",
                background: "linear-gradient(135deg, #6366F1, #4F46E5)",
                color: "#FFFFFF",
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.35)",
              }}
              onClick={() => onOpen3D && onOpen3D(current.key)}
            >
              <span>⛶</span>
              <span>{isUk ? `ПІДСВІТИТИ ${current.acronym} В 3D МОДЕЛІ` : `HIGHLIGHT ${current.acronym} IN 3D`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom 4-Column Flagship Scientific Payloads Strip (Matching SOHO lines 938-1036) */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-accent, #818CF8)", textTransform: "uppercase" }}>
            {isUk ? "ФЛАГМАНСЬКИЙ НАУКОВИЙ КОМПЛЕКС EUCLID" : "FLAGSHIP SCIENTIFIC PAYLOAD SUITE"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "Оптичний та інфрачервоний стек ESA & NASA" : "Dual Optical & NIR Stack by ESA & NASA"}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {EUCLID_PAYLOAD_DATA.map((item) => (
            <div
              key={item.key}
              className="ecl-glass-panel soho-glass-panel"
              style={{
                padding: 16,
                background: "rgba(10, 14, 26, 0.7)",
                borderRadius: 12,
                border: item.key === activeKey ? "1.5px solid var(--ecl-accent, #6366F1)" : "1px solid rgba(255, 255, 255, 0.08)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onClick={() => setActiveKey(item.key)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {item.spec4V.split(" • ")[0]}
                </span>
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
                {isUk ? item.titleUk.split(" (")[0] : item.titleEn.split(" (")[0]}
              </h4>
              <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "0 0 10px", lineHeight: 1.45 }}>
                {isUk ? item.descUk.slice(0, 110) + "…" : item.descEn.slice(0, 110) + "…"}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: 8 }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? "Діапазон:" : "Band:"}</span>
                <span style={{ color: "#A5B4FC" }}>{item.rangeInfo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
