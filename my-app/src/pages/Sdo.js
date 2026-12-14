import MissionGallery from "../components/missions/MissionGallery";
import MissionFaq from "../components/missions/MissionFaq";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import MissionNews from "../components/missions/MissionNews";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import SdoSolarSlicer from "./sdo/SdoSolarSlicer";
import SdoTimeline from "./sdo/SdoTimeline";
import SdoInstrumentsPayload from "./sdo/SdoInstrumentsPayload";
import SdoDataVault from "./sdo/SdoDataVault";
import SdoSourcesVault from "./sdo/SdoSourcesVault";
import { MISSION_DETAILS } from "../lib/missionDetails";
import "../styles/mission-design.css";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/sdo.css";

const MissionModelViewer = lazy(() => import("../components/missions/MissionModelViewer"));
const SdoFullscreen3D = lazy(() => import("./sdo/SdoFullscreen3D"));

const getFaqs = (isUk) => [
  {
    question: isUk
      ? "Чому SDO знаходиться на геосинхронній орбіті GEO, а не біля Землі або в точці Лагранжа L1?"
      : "Why is SDO stationed in geosynchronous orbit rather than LEO or Lagrange Point L1?",
    answer: isUk
      ? "SDO генерує колосальний потік даних — 1.5 терабайта щодня (кадри 4K кожні 12 секунд). З точки L1 (де знаходиться SOHO за 1.5 млн км) передавати такий обсяг радіосигналу неможливо без гігантських тарілок і високої затримки. А на низькій навколоземній орбіті (LEO) Земля кожні 45 хвилин закривала б Сонце. Похила геосинхронна орбіта (35 789 км, нахил 28.5°) забезпечує майже безперервну видимість Сонця і водночас прямий безперервний радіозв'язок 130 Мбіт/с на виділену наземну станцію White Sands у Нью-Мексико."
      : "SDO transmits a relentless 1.5 terabytes daily stream of uncompressed 4K science frames. At Sun-Earth L1 (where SOHO sits 1.5M km away), radio link budgets cannot support 130 Mbps continuously. In LEO, Earth would occult the Sun every 45 minutes. SDO's inclined circular geosynchronous orbit (35,789 km, 28.5° tilt) delivers 24/7 unobstructed solar sightlines coupled with unbroken microwave connectivity to the dedicated White Sands ground terminal.",
  },
  {
    question: isUk
      ? "Як SDO вдається робити настільки різкі 4K-знімки спалахів без дрижання від бортових механізмів?"
      : "How does SDO achieve jitter-free 4K exposures without mechanical spacecraft blur?",
    answer: isUk
      ? "На SDO встановлена оптична система суб-кутового наведення: датчики сонячного лімба (Guide Telescopes) відстежують положення краю Сонця з частотою 100 Гц. Якщо вмикаються маневрові двигуни або повертаються сонячні батареї, надшвидкі п'єзоелектричні актуатори вторинних дзеркал телескопів миттєво компенсують тремтіння, утримуючи стабільність зображення на рівні менше 0.1 кутової секунди (менше одного пікселя CCD)."
      : "SDO features an active Guide Telescope servo loop sampling the solar limb at 100 Hz. Whenever solar array gimbals or reaction wheels induce structural micro-vibrations, high-speed piezoelectric actuators dynamically tilt the secondary mirrors in real time, locking image jitter below 0.1 arcsecond (sub-pixel precision).",
  },
  {
    question: isUk
      ? "Що таке геліосейсмологія і як інструмент HMI «чує» зворотний бік Сонця?"
      : "What is helioseismology and how does HMI image the far side of the Sun?",
    answer: isUk
      ? "Подібно до того, як геологи використовують сейсмічні хвилі землетрусів для дослідження надр Землі, телескоп HMI вимірює акустичні звукові хвилі, що генеруються турбулентною конвекцією всередині Сонця. Вимірюючи швидкість Доплера поверхні, алгоритми сейсмічної голографії розраховують затримку відлуння хвиль і формують точну карту сонячних плям на невидимому зворотному боці Сонця за 1–2 тижні до того, як обертання зорі покаже їх Землі."
      : "Much like geophysicists employ seismic waves to map Earth's mantle, HMI measures acoustic pressure waves resonating within the convective envelope. By analyzing Doppler shifts in photospheric absorption lines, seismic holography computes wavefront phase delays to reconstruct sunspot structures actively growing on the far side of the Sun up to two weeks before they rotate toward Earth.",
  },
  {
    question: isUk
      ? "Чому Сонце на знімках SDO показують у різних неприродних кольорах (золотому, бірюзовому, фіолетовому)?"
      : "Why are SDO images displayed in distinct colors like gold, teal, and purple?",
    answer: isUk
      ? "Корона Сонця випромінює в екстремальному ультрафіолеті (EUV), який невидимий для людського ока. Кожен із 10 фільтрів телескопа AIA налаштований на спектральну лінію певного багатократно іонізованого елемента (заліза Fe IX, Fe XIV, Fe XXI або гелію He II), що виникає за строго певної температури. Для наочності вчені призначають кожній лінії свій умовний колір: 171 Å (1 млн K) — золотий, 304 Å (50 тис. K) — червоний, 131 Å (10 млн K) — бірюзовий."
      : "Coronal plasma radiates heavily in extreme ultraviolet (EUV) light, which is invisible to the human eye. Each of AIA's 10 optical filters isolates narrow emission lines from heavily ionized iron and helium corresponding to discrete plasma kinetic temperatures. Scientists assign standard false colors: 171 Å (1M K) is gold, 304 Å (50,000 K) is crimson, and 131 Å (10M K flaring plasma) is vibrant cyan.",
  },
  {
    question: isUk
      ? "Як SDO рятує супутники GPS, Starlink та земні електромережі від сонячних штормів?"
      : "How does SDO protect satellites, GPS constellations, and power grids from solar storms?",
    answer: isUk
      ? "SDO безперервно передає дані до центру NOAA Space Weather Prediction Center. Коли на Сонці стається потужний спалах класу X або спалахове перез'єднання петель, SDO фіксує його за 8 хвилин (зі швидкістю світла). Це дає наземним службам від 15 до 60 хвилин попередження до прибуття рентгенівських та протонних штормів і від 1 до 3 днів до удару коронального викиду маси (CME), дозволяючи безпечно вимкнути чутливі сенсори апаратів та збалансувати електромережі."
      : "SDO streams unbroken telemetry directly to NOAA's Space Weather Prediction Center. High-cadence imagery detects X-class flare reconnection events at the speed of light (8 minutes after occurrence). This yields 15 to 60 minutes of advance tactical notice before relativistic proton blizzards blind space sensors and 24 to 72 hours before massive CME shockfronts collide with Earth's magnetosphere.",
  },
  {
    question: isUk
      ? "Як SDO працює синхронно з зондами Parker Solar Probe та SOHO?"
      : "How does SDO coordinate in synergy with Parker Solar Probe and SOHO?",
    answer: isUk
      ? "SDO є глобальним контекстним оком: він показує 4K-картину всього диска Сонця та конфігурацію магнітних полів у короні. У цей самий час сонячний зонд Parker пірнає безпосередньо у сонячну корону на відстань менше 6 млн км, вимірюючи плазму та магнітні перемикання (switchbacks) на місці (in-situ), а SOHO забезпечує широкий огляд коронографом LASCO. Зіставляючи знімки SDO з контактними замірами Parker, вчені нарешті розв'язали 80-річну загадку нагріву корони Сонця."
      : "SDO provides the macro-scale global 4K context: recording full-disk coronal topology and photospheric magnetic boundaries. Concurrently, Parker Solar Probe dives directly into the corona below 6 million km to sample switchbacks and particle acceleration in situ, while SOHO anchors wide-field coronagraphy. Cross-correlating SDO's remote multi-wavelength maps with Parker's direct in-situ sampling has resolved long-standing mysteries of coronal heating and solar wind genesis.",
  },
];

export default function Sdo() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("sdo");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("aia");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "aia");
    setShow3D(true);
  };

  const missionUi = t("missionDetail.ui", { returnObjects: true }) || {};

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "11 Feb 2010" },
    { label: isUk ? "Орбіта" : "Orbit", value: isUk ? "GEO (35 789 км)" : "GEO (35,789 km)" },
    { label: isUk ? "Стартова маса" : "Launch mass", value: "3,100 kg" },
    { label: isUk ? "Знімків 4K" : "4K Images", value: "> 450 млн" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі SDO…" : "Loading SDO 3D model…",
    subtitle: isUk ? "Інтерактивна модель обсерваторії SDO" : "Interactive SDO Spacecraft Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про SDO" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель SDO." : "The 3D model could not be displayed.",
    ...(missionUi.model || {}),
  };

  const faqs = getFaqs(isUk);
  const sdoDetail = MISSION_DETAILS.sdo || {};

  return (
    <div className="sdo-page psp-page mission-page">
      {/* 1. HERO SECTION (Aligned to Parker & SOHO 1240px Standard) */}
      <section className="hero mission-hero sdo-hero" id="hero">
        <div className="psp-wrap">
          <div className="psp-hero-grid mission-hero-grid sdo-hero-grid">
            {/* Left Content Column */}
            <div className="mission-hero-copy">
              <div className="psp-badge-row sdo-badge-row" style={{ marginBottom: 12 }}>
                <span className="psp-pill sdo-pill">
                  <span className="psp-dot pulse sdo-dot" />
                  {isUk ? "МІСІЯ NASA LIVING WITH A STAR · 15 РОКІВ НА ОРБІТІ" : "NASA LIVING WITH A STAR · 15 YEARS IN FLIGHT"}
                </span>
                <span className="psp-pill sdo-pill">
                  ☀️ {isUk ? "ГЕОСИНХРОННА ОРБІТА GEO" : "INCLINED GEOSTATIONARY ORBIT"}
                </span>
              </div>

              <h1 className="psp-hero-title mission-hero-title sdo-hero-title">
                SDO: <br />
                <span style={{ color: "var(--sdo-accent, #F59E0B)" }}>
                  {isUk ? "4K-ОКО ЛЮДСТВА ЗА СОНЦЕМ" : "HUMANITY'S 4K SOLAR EYE"}
                </span>
              </h1>

              <p className="psp-hero-sub mission-hero-description sdo-hero-sub">
                {isUk
                  ? "Флагманська сонячна обсерваторія NASA на геосинхронній орбіті. Цілодобово транслює 1.5 терабайта надчітких 16-мегапіксельних зображень сонячної корони та векторних магнітограм кожні 12 секунд для захисту Землі від сонячних штормів."
                  : "NASA's premier Living with a Star observatory in inclined geosynchronous orbit, streaming 1.5 terabytes of uncompressed 16-megapixel multi-wavelength imagery and vector magnetograms every 12 seconds to safeguard Earth from space weather."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) - Above Action Buttons */}
              <div className="psp-telemetry-cluster mission-hero-facts sdo-metric-grid" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item mission-hero-fact sdo-metric-card">
                  <span className="psp-telemetry-k mission-fact-label sdo-metric-label">{isUk ? "Висота орбіти" : "Orbital Altitude"}</span>
                  <span className="psp-telemetry-v mission-fact-value sdo-metric-val">35,789 <span>{isUk ? "км" : "km"}</span></span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>{isUk ? "Похила GEO (28.5°)" : "Inclined GEO (28.5°)"}</span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact sdo-metric-card">
                  <span className="psp-telemetry-k mission-fact-label sdo-metric-label">{isUk ? "Потік даних" : "Data Downlink"}</span>
                  <span className="psp-telemetry-v mission-fact-value sdo-metric-val" style={{ color: "var(--sdo-accent, #F59E0B)" }}>
                    1.5 <span>{isUk ? "ТБ/добу" : "TB/day"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>{isUk ? "130 Мбіт/с Ka-діапазон" : "130 Mbps Ka-band"}</span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact sdo-metric-card">
                  <span className="psp-telemetry-k mission-fact-label sdo-metric-label">{isUk ? "Знімків 4K" : "4K Images"}</span>
                  <span className="psp-telemetry-v mission-fact-value sdo-metric-val" style={{ color: "var(--teal)" }}>
                    450+ <span>{isUk ? "млн" : "M"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>{isUk ? "Кадр кожні 12 сек" : "Cadence: 12 sec"}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions mission-hero-actions sdo-hero-actions">
                <a href="#solar-slicer" className="psp-btn-primary mission-btn-primary sdo-btn-primary">
                  <span>{isUk ? "Multi-Wavelength Slicer →" : "Multi-Wavelength Slicer →"}</span>
                </a>
                <a href="#trajectory" className="psp-btn-secondary mission-btn-secondary sdo-btn-secondary">
                  {isUk ? "3D-орбіта GEO" : "3D GEO Trajectory"}
                </a>
                <button
                  type="button"
                  className="psp-btn-secondary mission-btn-secondary sdo-btn-secondary"
                  onClick={() => handleOpen3DWithInst("aia")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{isUk ? "3D Лабораторія" : "3D Model Lab"}</span>
                </button>
              </div>
            </div>

            {/* Right 3D Model Showcase (Strictly preloader spinner during load, no image preview) */}
            <div className="mission-hero-model">
              <Suspense
                fallback={
                  <div className="tele3d-hero-placeholder" role="status" aria-label={modelUi.loading}>
                    <span className="tele3d-spinner" />
                  </div>
                }
              >
                <MissionModelViewer
                  key="sdo"
                  model={sdoDetail.model}
                  name="SDO"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  onOpenFullscreen={() => handleOpen3DWithInst("aia")}
                />
              </Suspense>
            </div>
          </div>

          {/* Key Milestones Bar */}
          <div className="sdo-glass-panel soho-glass-panel soho-milestones-bar psp-milestones-bar sdo-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="sdo-dot pulse" style={{ background: "var(--sdo-accent, #F59E0B)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--sdo-accent, #F59E0B)" }}>
                  {isUk ? "КЛЮЧОВІ ВІХИ 15 РОКІВ МІСІЇ // ХРОНОЛОГІЯ 2010–2026+" : "15 YEARS OF MISSION MILESTONES // 2010–2026+"}
                </span>
              </div>
              <a
                href="#chronology"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--sdo-accent, #F59E0B)",
                  textDecoration: "none",
                }}
              >
                {isUk ? "Повна хронологія →" : "Full Timeline →"}
              </a>
            </div>

            <div className="soho-milestone-grid sdo-milestone-grid">
              <a href="#chronology" className="soho-milestone-card sdo-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2010</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт Atlas V 401" : "Atlas V 401 Liftoff"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Виведення на похилу GEO орбіту 28.5°" : "Direct injection into inclined GEO orbit"}
                </p>
              </a>

              <a href="#chronology" className="soho-milestone-card sdo-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--teal)" }}>2012</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Транзит Венери" : "Venus Transit"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Історичний транзит у 10 лініях УФ" : "Historic transit captured in 10 EUV bands"}
                </p>
              </a>

              <a href="#chronology" className="soho-milestone-card sdo-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--sdo-accent, #F59E0B)" }}>2014</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Монстр AR 12192" : "Monster AR 12192"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Гігантська пляма розміром з Юпітер та X-спалахи" : "Jupiter-sized sunspot & extreme X-flares"}
                </p>
              </a>

              <a href="#chronology" className="soho-milestone-card sdo-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)" }}>2024–2026+</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Пік 25-го сонячного циклу" : "Solar Cycle 25 Peak"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Рекордні полярні сяйва та спалахи X8.7+" : "Record aurora storms and X8.7+ flares"}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="sdo" />
      <MissionFlight mission="sdo" aliases={["trajectory"]} />

      {/* 2. MULTI-WAVELENGTH SOLAR SLICER (Unique Scientific Instrument) */}
      <section className="section mission-section sdo-section" id="solar-slicer">
        <div className="psp-wrap">
          <div className="psp-section-head mission-section-head sdo-section-header">
            <div className="psp-badge psp-badge-gold mission-badge" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse gold" />
              <span>{isUk ? "ІНТЕРАКТИВНИЙ СПЕКТРАЛЬНИЙ МІКШЕР // УЛЬТРАФІОЛЕТ" : "INTERACTIVE MULTI-WAVELENGTH SPECTRAL SLICER"}</span>
            </div>
            <h2 className="psp-section-title mission-section-title sdo-section-title">
              {isUk ? "Multi-Wavelength Solar Slicer: 10 каналів AIA та HMI" : "Multi-Wavelength Solar Slicer: 10 AIA & HMI Channels"}
            </h2>
            <p className="psp-section-sub mission-section-description sdo-section-desc">
              {isUk
                ? "Пошарове зондування сонячної атмосфери від фотосфери (6 000 K) до надгарячої спалахової корони (10 000 000 K) з живим потоком Near-Real-Time із серверів NASA Goddard."
                : "Layer-by-layer exploration of the solar atmosphere from the 6,000 K photosphere to 10M K flaring corona with live NRT feed from NASA Goddard."}
            </p>
          </div>

          <SdoSolarSlicer isUk={isUk} />
        </div>
      </section>

      {/* 4. MISSION CHRONOLOGY TIMELINE */}
      <section className="section mission-section sdo-section" id="chronology">
        <div className="psp-wrap">
          <SdoTimeline isUk={isUk} />
        </div>
      </section>

      {/* 5. SPACECRAFT ANATOMY & INSTRUMENTS */}
      <section className="section mission-section sdo-section" id="instruments">
        <SdoInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SIGNALS & RAW DATA VAULT */}
      <section className="section mission-section sdo-section" id="data-vault">
        <SdoDataVault isUk={isUk} />
      </section>

      {/* 7. HIGH-RESOLUTION PHOTO GALLERY */}
      <section className="section mission-section" id="gallery">
        <div className="psp-wrap">
          <MissionGallery title={isUk ? "Сонячні спалахи, корональні петлі й плями" : "Solar Flares, Coronal Loops and Sunspots"}
            description={isUk ? "Вибрані знімки сонячних явищ, які зафіксувала SDO." : "Selected images of solar events observed by SDO."} items={MISSION_DETAILS.sdo.gallery.map((photo, index) => ({
              ...photo, title: (isUk ? ["Корональні петлі в каналі AIA 171 Å","Велика група сонячних плям","Корональний викид маси","Сонячний спалах класу X"] : ["Coronal Loops in the AIA 171 Å Channel","A Large Sunspot Group","Coronal Mass Ejection","X-Class Solar Flare"])[index],
            }))} />
        </div>
      </section>

      {/* 8. QUESTIONS & SCIENTIFIC FAQ ACCORDION (Placed BEFORE Sources) */}
      <MissionFaq title={isUk ? "Що вимірює та досліджує SDO" : "What SDO Measures and Discovers"}
        description={isUk
                ? "Фундаментальні відповіді про похилу орбіту GEO, прямий канал 130 Мбіт/с на White Sands, акустичну геліосейсмологію та захист Землі від космічної погоди."
                : "Fundamental answers regarding inclined geosynchronous orbits, 130 Mbps microwave links, acoustic helioseismology, and space weather mitigation."}
        questions={faqs} source="https://sdo.gsfc.nasa.gov/"
        sourceLabel="NASA Goddard · SDO Project Office" />

      {/* 9. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY (With Back Button at the Very End) */}
      <MissionNews mission="sdo" />
      <section className="section mission-section sdo-section" id="sources">
        <div className="psp-wrap">
          <div className="psp-section-head mission-section-head sdo-section-header">
            <div className="psp-badge psp-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? "ОФІЦІЙНІ НАУКОВІ ДЖЕРЕЛА // АРХІВИ ТА ПУБЛІКАЦІЇ" : "AUTHORITATIVE SCIENCE SOURCES // PEER-REVIEWED"}</span>
            </div>
            <h2 className="psp-section-title mission-section-title sdo-section-title">
              {isUk ? "Наукові джерела та академічний реєстр SDO" : "Scientific Sources & Academic Registry"}
            </h2>
            <p className="psp-section-sub mission-section-description sdo-section-desc">
              {isUk
                ? "Усі матеріали, метрики та схеми на цій сторінці верифіковані за офіційною технічною документацією NASA Goddard Space Flight Center та рецензованими статтями у наукових журналах з прямими DOI. Вікіпедія не використовується як джерело."
                : "All specifications, orbital mechanics, and telemetry metrics on this portal are strictly cross-verified with official NASA Goddard technical papers and peer-reviewed journals with permanent DOIs. Wikipedia is excluded."}
            </p>
          </div>

          <SdoSourcesVault isUk={isUk} />
        </div>
      </section>

      {/* 10. FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <SdoFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
