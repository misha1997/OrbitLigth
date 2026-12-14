import MissionFaq from "../components/missions/MissionFaq";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionChronology } from "../components/missions/MissionFieldGuide";
import "../styles/mission-design.css";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import TessTransitLightCurve from "./tess/TessTransitLightCurve";
import TessExoplanetArchive from "./tess/TessExoplanetArchive";
import TessCamerasPayload from "./tess/TessCamerasPayload";
import TessPhotoGallery from "./tess/TessPhotoGallery";
import TessDsnBay from "./tess/TessDsnBay";
import TessNews from "./tess/TessNews";
import TessSourcesVault from "./tess/TessSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/tess.css";

const TessFullscreen3D = lazy(() => import("./tess/TessFullscreen3D"));

export default function Tess() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("tess");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("cam1");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "cam1");
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "18 Apr 2018 (Falcon 9)" },
    { label: isUk ? "Поле зору" : "Field of view", value: "24° × 96° (4 камери)" },
    { label: isUk ? "Орбіта P/2" : "P/2 Orbit", value: "13.7 доби (2:1 Місяць)" },
    { label: isUk ? "Кандидати TOI" : "TOI Candidates", value: ">7 400+ екзопланет" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі TESS…" : "Loading TESS 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель телескопа TESS" : "Interactive TESS Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Як TESS відкриває екзопланети за допомогою транзитного методу?",
      qEn: "How does TESS discover exoplanets using the transit method?",
      aUk:
        "Коли планета проходить перед диском своєї зорі відносно лінії зору телескопа, вона затуляє крихітну частку зоряного світла (від 0.01% до 1%). TESS фіксує цей короткочасний періодичний спад світності (транзит) кожні 20 секунд або 2 хвилини. Глибина спаду дозволяє обчислити розмір планети відносно зорі, а інтервал між транзитами визначає період її обертання.",
      aEn:
        "When an exoplanet crosses between its host star and the telescope along our line of sight, it blocks a minuscule fraction of starlight (0.01% to 1%). TESS measures this periodic flux dip every 20 seconds or 2 minutes. The transit depth reveals the planet's radius relative to the star, while the transit interval defines its orbital year.",
    },
    {
      qUk: "Чому для TESS було обрано унікальну орбіту P/2 у резонансі 2:1 із Місяцем?",
      qEn: "Why does TESS use the unique 2:1 P/2 lunar resonant orbit?",
      aUk:
        "Це перша в історії космічна місія на такій орбіті. Період обертання TESS складає рівно 13.7 доби — половину місячного місяця. Апогей орбіти (373 000 км) знаходиться під кутом 90° до позиції Місяця. Завдяки такій геометрії гравітаційний вплив Місяця взаємно компенсується, забезпечуючи стабільну орбіту протягом десятиліть без витрат ракетного палива.",
      aEn:
        "TESS is the first spacecraft to operate in a P/2 orbit. Taking exactly 13.7 days (half a lunar month), its apogee is locked at 90° relative to the Moon's orbital position. This mutually cancels lunar gravitational perturbations, providing decades of orbital stability with zero fuel needed for station-keeping.",
    },
    {
      qUk: "У чому головна відмінність TESS від попереднього телескопа Kepler?",
      qEn: "How does TESS differ from the pioneering Kepler mission?",
      aUk:
        "Kepler вдивлявся в одну вузьку ділянку неба у сузір'ї Лебедя, вивчаючи далекі й тьмяні зорі (500–3000 світлових років) для статистичної оцінки поширеності планет. Натомість TESS здійснює повний огляд 85% усього неба, шукаючи планети навколо найближчих і найяскравіших зір (у 30–100 разів яскравіших за зорі Кеплера), атмосфери яких ідеально підходять для детальних досліджень телескопом James Webb.",
      aEn:
        "Kepler stared at a single narrow field in Cygnus targeting distant faint stars (500–3,000 light-years) to conduct a demographic census. TESS scans 85% of the entire celestial sphere around nearby, bright stars (30 to 100 times brighter than Kepler's), delivering prime targets for atmospheric characterization by the James Webb Space Telescope.",
    },
    {
      qUk: "Як TESS скидає величезні обсяги даних на Землю під час перигею?",
      qEn: "How does TESS downlink its massive science data at perigee?",
      aUk:
        "Щоб уникнути мікровібрацій і розмиття зір, TESS не передає дані під час спостережень. Раз на 13.7 доби, під час проходження перигею (108 000 км від Землі), телескоп тимчасово призупиняє зйомку на 16 годин і передає накопичені 1.3 Терабайти сирих знімків через 100-мегабітний передавач Ka-діапазону на антени Deep Space Network.",
      aEn:
        "To avoid micro-vibrations corrupting sub-millimag photometry, TESS remains radio-silent during observations. Once every 13.7 days at perigee (108,000 km), it pauses science for 16 hours, orienting its 0.7-meter Ka-band dish to transmit 1.3 Terabytes of compressed full-frame images at 100 Mbps to NASA DSN dishes.",
    },
  ];

  return (
    <div className="tess-page mission-page">
      {/* 1. HERO SECTION */}
      <section className="hero mission-hero" id="hero" >
        <div className="tess-wrap">
          <div className="tess-hero-grid mission-hero-grid">
            {/* Left: Mission Overview & Lead Text */}
            <div className="mission-hero-copy">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--text-dim)",
                  margin: "0 0 8px",
                }}
              >
                {missionText(isUk ? "ПОШУК НОВИХ СВІТІВ ТА ПРИДАТНИХ ДО ЖИТТЯ ПЛАНЕТ" : "DISCOVERING HABITABLE WORLDS & ALIEN SOLAR SYSTEMS", isUk)}
              </p>

              <h1 className="tess-hero-title mission-hero-title">
                TESS: <br />
                <span style={{ color: "var(--tess-accent)" }}>
                  {missionText(isUk ? "МИСЛИВЕЦЬ ЗА ЕКЗОПЛАНЕТАМИ" : "THE EXOPLANET HUNTER", isUk)}
                </span>
              </h1>

              <p className="tess-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Флагманський космічний телескоп NASA для транзитного картографування 85% зоряного неба. Обертаючись унікальною 13.7-добовою орбітою P/2 у резонансі з Місяцем, TESS використовує чотири ширококутні камери для відкриття тисяч нових планет навколо найближчих яскравих зір."
                  : "NASA's premier all-sky transit surveyor mapping 85% of the celestial sphere. Flying an unprecedented 13.7-day P/2 lunar resonant orbit, TESS deploys four wide-field CCD cameras monitoring 200,000 bright stars to discover thousands of nearby exoplanets.", isUk)}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="tess-telemetry-cluster mission-hero-facts">
                <div className="tess-telemetry-item mission-hero-fact">
                  <span className="tess-telemetry-k mission-fact-label">{missionText(isUk ? "ОРБІТАЛЬНИЙ РЕЗОНАНС" : "P/2 LUNAR RESONANCE", isUk)}</span>
                  <span className="tess-telemetry-v mission-fact-value">
                    13.7 <span>{missionText(isUk ? "діб" : "days", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>
                    {missionText(isUk ? "2:1 з Місяцем (0 кг палива)" : "2:1 with Moon (0 fuel drift)", isUk)}
                  </span>
                </div>
                <div className="tess-telemetry-item mission-hero-fact">
                  <span className="tess-telemetry-k mission-fact-label">{missionText(isUk ? "ОХОПЛЕННЯ НЕБА" : "ALL-SKY FIELD OF VIEW", isUk)}</span>
                  <span className="tess-telemetry-v mission-fact-value" style={{ color: "var(--tess-cyan)" }}>
                    24° × 96°
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-teal)", marginTop: 4 }}>
                    {missionText(isUk ? "4 камери, 67.1 Мп CCD" : "4 cameras, 67.1 Mpix CCD", isUk)}
                  </span>
                </div>
                <div className="tess-telemetry-item mission-hero-fact">
                  <span className="tess-telemetry-k mission-fact-label">{missionText(isUk ? "ВІДКРИТІ КАНДИДАТИ" : "TOI EXOPLANETS", isUk)}</span>
                  <span className="tess-telemetry-v mission-fact-value" style={{ color: "var(--tess-accent)" }}>
                    7,400+ <span>TOI</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? ">580+ підтверджених світів" : ">580+ confirmed worlds", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="tess-hero-actions mission-hero-actions">
                <a href="#lightcurve" className="tess-btn-primary mission-btn-primary">
                  <span>{missionText(isUk ? "Аналізатор кривих блиску →" : "Inspect Light Curves →", isUk)}</span>
                </a>
                <a href="#archive" className="tess-btn-secondary mission-btn-secondary">
                  {missionText(isUk ? "Реєстр екзопланет NASA" : "NASA Exoplanet Registry", isUk)}
                </a>
                <button
                  type="button"
                  className="tess-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("cam1")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="tess"
                model={{ url: "/tess/models/tess.glb", direction: [1, 0.7, 1.2] }}
                name="TESS (Transiting Exoplanet Survey Satellite)"
                stats={stats}
                ui={modelUi}
                preview
                previewActive={!show3D}
                fallbackImage="/tess/images/tess_probe.jpg"
                fallbackAlt={isUk ? "Супутник TESS" : "TESS spacecraft"}
                onOpenFullscreen={() => handleOpen3DWithInst("cam1")}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip */}
          <div className="tess-milestones-bar">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="tess-dot pulse accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {missionText(isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 2018–2026+" : "KEY MISSION MILESTONES // 2018–2026+", isUk)}
                </span>
              </div>
              <a
                href="#orbit"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--tess-cyan)",
                  textDecoration: "none",
                }}
              >
                {missionText(isUk ? "Орбітальна динаміка →" : "Orbital Dynamics →", isUk)}
              </a>
            </div>

            <div className="tess-milestone-grid">
              <a href="#orbit" className="tess-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-dim)",
                  }}
                >
                  <span>18.04.2018</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт SpaceX Falcon 9" : "SpaceX Falcon 9 Launch", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Мис Канаверал SLC-40, пряме виведення на HEO" : "Cape Canaveral SLC-40, direct injection to HEO", isUk)}
                </p>
              </a>

              <a href="#orbit" className="tess-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--tess-cyan)",
                  }}
                >
                  <span>17.05.2018</span>
                  <span>☾</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Місячний гравітаційний маневр" : "Lunar Gravity Assist", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Вихід на орбіту 2:1 P/2 (перигей 108 000 км)" : "Injection into stable 2:1 P/2 resonant orbit", isUk)}
                </p>
              </a>

              <a href="#gallery" className="tess-milestone-card active">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--tess-accent)",
                  }}
                >
                  <span style={{ fontWeight: 700 }}>06.01.2020</span>
                  <span style={{ color: "var(--gold)" }}>{missionText(isUk ? "ПРОРИВ" : "HISTORIC", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "TOI-700 d: Зона Життя" : "TOI-700 d: Habitable World", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Перша відкрита TESS землеподібна планета з водою" : "First Earth-sized habitable zone planet confirmed", isUk)}
                </p>
              </a>

              <a href="#archive" className="tess-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--gold)",
                  }}
                >
                  <span>2024–2026+</span>
                  <span>{missionText(isUk ? "АКТИВНО" : "ACTIVE", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Розширена місія (Сектор 85+)" : "Extended Mission (Sector 85+)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? ">7 400 кандидатів (TOI), >580 підтверджених світів" : ">7,400 TOIs, >580 confirmed worlds cataloged", isUk)}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="tess" />
      <MissionFlight mission="tess" aliases={["orbit"]} />

      {/* 2. SECTION: TRANSIT METHOD LIGHT CURVE SIMULATOR */}
      <section className="section mission-section" id="lightcurve" >
        <TessTransitLightCurve />
      </section>

      {/* 3. SECTION: LIVE NASA EXOPLANET ARCHIVE EXPLORER */}
      <section className="section mission-section" id="archive" >
        <TessExoplanetArchive />
      </section>

      {/* 5. SECTION: 4-CAMERA OPTICAL ARRAY & BLUEPRINT */}
      <section className="section mission-section" id="cameras" >
        <TessCamerasPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: 8K DISCOVERY VAULT */}
      <section className="section mission-section" id="gallery" >
        <TessPhotoGallery />
      </section>

      {/* 7. SECTION: DEEP SPACE NETWORK & KA-BAND PERIGEE BAY */}
      <section className="section mission-section" id="dsn" >
        <TessDsnBay />
      </section>

      {/* 8. SECTION: MISSION NEWS */}
      <section className="section mission-section" id="news" >
        <TessNews />
      </section>

      {/* 9. SECTION: TECHNICAL FAQ ACCORDION */}
      <MissionFaq title={missionText(isUk ? "Поширені Запитання про Місію TESS" : "Frequently Asked Questions About TESS", isUk)}
        description={missionText(isUk
                ? "Відповіді на фундаментальні фізичні та інженерні запитання про транзитний пошук, орбіту P/2 та взаємодію з телескопом James Webb."
                : "Fundamental explanations regarding photometric transit techniques, P/2 lunar resonance, and complementary JWST follow-up.", isUk)}
        questions={faqItems.map(item => ({ question: missionText(isUk ? item.qUk : item.qEn, isUk), answer: missionText(isUk ? item.aUk : item.aEn, isUk) }))} source="https://science.nasa.gov/mission/tess/"
        sourceLabel="NASA · TESS" />

      {/* 10. SECTION: SOURCES & CITATIONS */}
      <MissionChronology mission="tess" />
      <section className="section mission-section" id="sources" >
        <TessSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <TessFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
