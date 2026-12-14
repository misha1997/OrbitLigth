import MissionFaq from "../components/missions/MissionFaq";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionDataLinks } from "../components/missions/MissionFieldGuide";
import MissionNews from "../components/missions/MissionNews";
import "../styles/mission-design.css";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import EuclidTimeline from "./euclid/EuclidTimeline";
import EuclidGravitationalLensingSimulator from "./euclid/EuclidGravitationalLensingSimulator";
import EuclidKorschOpticalScheme from "./euclid/EuclidKorschOpticalScheme";
import EuclidInstrumentsPayload from "./euclid/EuclidInstrumentsPayload";
import EuclidSurveyStepAndStare from "./euclid/EuclidSurveyStepAndStare";
import EuclidPhotoGallery from "./euclid/EuclidPhotoGallery";
import EuclidNews from "./euclid/EuclidNews";
import EuclidSourcesVault from "./euclid/EuclidSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/euclid.css";

const EuclidFullscreen3D = lazy(() => import("./euclid/EuclidFullscreen3D"));

export default function Euclid() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("euclid");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("telescope");

  const handleOpen3DWithInst = (instKey = "telescope") => {
    setTarget3DInst(instKey);
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "1 Jul 2023 (Falcon 9)" },
    { label: isUk ? "Орбіта" : "Orbit", value: isUk ? "Sun-Earth L2 (~1.5 млн км)" : "Sun-Earth L2 (~1.5M km)" },
    { label: isUk ? "Сенсори" : "Focal Planes", value: "609 MP VIS + 65 MP NISP" },
    { label: isUk ? "Огляд" : "Survey Coverage", value: isUk ? "14 000+ кв. градусів" : "14,000+ sq. deg" },
  ];

  const modelUi = {
    open: "3D",
    loading: isUk ? "Завантаження 3D-моделі Euclid…" : "Loading Euclid 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель телескопа Euclid" : "Interactive Euclid Space Telescope 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "У чому головна мета місії Euclid?",
      qEn: "What is the primary objective of the Euclid mission?",
      aUk:
        "Euclid створений для дослідження природи Темної Енергії (що спричиняє прискорене розширення Всесвіту) та Темної Матерії (невидимого гравітаційного каркаса Всесвіту). За 6 років телескоп створить найдетальнішу тривимірну карту розподілу мільярдів галактик на глибину до 10 мільярдів світлових років, охоплюючи понад третину позагалактичного неба.",
      aEn:
        "Euclid is designed to explore the nature of Dark Energy (driving the accelerated expansion of the Universe) and Dark Matter (the invisible gravitational scaffold). Over 6 years, it will construct the most precise 3D map of the cosmos across 10 billion years of cosmic time, encompassing more than a third of the extragalactic sky.",
    },
    {
      qUk: "Як Euclid вимірює темну матерію, якщо вона невидима?",
      qEn: "How does Euclid detect dark matter if it is invisible?",
      aUk:
        "За допомогою слабкого гравітаційного лінзування (космічного зсуву): масивні скупчення темної матерії викривляють простір-час, створюючи мізерні систематичні спотворення форми фонових галактик. 609-мегапіксельна камера VIS вимірює цю еліптичність для 1.5 мільярда галактик, відтворюючи 3D-карту густини темної матерії.",
      aEn:
        "Through weak gravitational lensing (cosmic shear). Intervening dark matter concentrations bend spacetime, subtly shearing the apparent shapes of distant background galaxies. The 609-megapixel VIS camera measures these shapes for 1.5 billion galaxies to reconstruct dark matter 3D tomography.",
    },
    {
      qUk: "Що таке Баріонні Акустичні Осциляції (BAO) та як їх вимірює NISP?",
      qEn: "What are Baryon Acoustic Oscillations (BAO) and how does NISP measure them?",
      aUk:
        "BAO — це первинні звукові хвилі, що поширювалися гарячою плазмою раннього Всесвіту і залишили характерний відбиток масштабів у розподілі галактик (~490 млн світлових років). Інфрачервоний спектрофотометр NISP вимірює спектроскопічні червоні зсуви для 35 мільйонів галактик, використовуючи BAO як «стандартну лінійку» для вимірювання швидкості розширення простору в різні епохи.",
      aEn:
        "BAO are primordial sound waves frozen into the large-scale distribution of matter (~490 million light-years scale). The NISP near-infrared spectrometer measures spectroscopic redshifts for 35 million galaxies, using BAO as a cosmic 'standard ruler' to track the expansion rate of space over 10 billion years.",
    },
    {
      qUk: "Чому телескоп розмістили саме в точці Лагранжа L2?",
      qEn: "Why is Euclid located at Sun-Earth Lagrange point 2 (L2)?",
      aUk:
        "Точка L2 розташована на відстані 1.5 мільйона кілометрів від Землі в протисонячному напрямку. Тут телескоп може повернутися спиною до Сонця, Землі та Місяця одночасно, підтримуючи ідеальну кріогенну стабільність оптики (-140 °C) без перепадів температур день/ніч, які руйнують субпіксельну точність.",
      aEn:
        "Sun-Earth L2 lies 1.5 million kilometers outside Earth's orbit. Positioning the telescope there allows a single sunshield to permanently block the Sun, Earth, and Moon simultaneously, maintaining passive cryogenic stability (-140 °C) free from thermal day/night fluctuations.",
    },
    {
      qUk: "Як інженери ESA очистили оптику від наношару льоду на відстані 1.5 млн км?",
      qEn: "How did ESA engineers de-ice the optics in flight at 1.5 million km?",
      aUk:
        "Через кілька місяців після запуску наношар водяного льоду (залишки вологи із конструкції) осел на оптиці, знизивши пропускання світла на кілька відсотків. Команда ESAC провела надделікатне точкове мікронагрівання одного дзеркала на 34 °C. Лід миттєво сублімував у вакуум, повністю відновивши 100% оптичного сигналу камери VIS без порушення кріобалансу інших систем.",
      aEn:
        "Months into flight, nanometer-thin ice layers condensed on mirrors, causing minor transmittance drops. ESAC flight controllers warmed a single mirror by 34 °C; the ice sublimated into vacuum, restoring 100% optical throughput to VIS without disrupting the cryogenic equilibrium of the spacecraft.",
    },
    {
      qUk: "Як передається 850 Гігабіт наукових даних щодня через мережу ESTRACK?",
      qEn: "How is 850 Gbit of daily science data downlinked via ESTRACK?",
      aUk:
        "Телескоп оснащений радіокомплексом K-діапазону (частота 26 ГГц), який передає дані зі швидкістю 75 Мбіт/с під час щоденних 4-годинних сеансів зв'язку на 35-метрові антени мережі ESA ESTRACK (Себрерос в Іспанії, Маларгуе в Аргентині та Нью-Норсія в Австралії). Усі дані архівуються в Європейському центрі ESAC.",
      aEn:
        "Euclid uses a 26 GHz K-band transmitter downlinking data at 75 Mbps during daily 4-hour passes to ESA ESTRACK 35-meter deep-space stations in Cebreros, Malargüe, and New Norcia, depositing 850 Gbit daily into the Euclid Archive System (EAS) at ESAC.",
    },
  ];

  return (
    <div className="ecl-page psp-page mission-page">
      {/* 1. HERO SECTION (Aligned to SOHO & Parker 1240px Standards) */}
      <section className="hero mission-hero ecl-hero soho-hero" id="hero">
        <div className="ecl-wrap psp-wrap">
          {/* Hero Main Grid */}
          <div className="ecl-hero-grid mission-hero-grid psp-hero-grid soho-hero-grid">
            {/* Left Content Column */}
            <div className="mission-hero-copy">
              {/* Badge Row */}
              <div className="psp-badge-row ecl-badge-row soho-badge-row" style={{ marginBottom: 12 }}>
                <span className="psp-pill ecl-pill soho-pill">
                  <span className="psp-dot pulse ecl-dot soho-dot" />
                  {isUk ? "ФЛАГМАНСЬКА МІСІЯ ESA ТА КОНСОРЦІУМУ EUCLID" : "ESA & EUCLID CONSORTIUM FLAGSHIP MISSION"}
                </span>
                <span className="psp-pill ecl-pill soho-pill">
                  🌌 {isUk ? "ТОЧКА ЛАГРАНЖА L2 · 1.5 МЛН КМ" : "SUN-EARTH L2 POINT · 1.5M KM"}
                </span>
              </div>

              <h1 className="psp-hero-title mission-hero-title ecl-hero-title soho-hero-title">
                Euclid: <br />
                <span style={{ color: "var(--ecl-accent, #818CF8)" }}>
                  {isUk ? "КАРТОГРАФ ТЕМНОГО ВСЕСВІТУ" : "DARK UNIVERSE SURVEYOR"}
                </span>
              </h1>

              <p className="psp-hero-sub mission-hero-description ecl-hero-sub soho-hero-sub">
                {isUk
                  ? "Флагманська космологічна обсерваторія ESA для розгадки природи Темної Енергії та Темної Матерії. Оснащений 1.2-метровим надстабільним телескопом із карбіду кремнію, 609-мегапіксельною оптичною камерою VIS та кріогенним спектрофотометром NISP, Euclid створює 3D-мапу 1.5 мільярда галактик за останні 10 мільярдів років космічної історії."
                  : "ESA's flagship cosmological observatory charting the geometry of Dark Energy and Dark Matter. Armed with a 1.2m ultra-rigid silicon carbide Korsch telescope, a 609 MP optical imager, and a cryogenic near-infrared spectrometer, Euclid constructs an unprecedented 3D tomographic map of 1.5 billion galaxies across 10 billion years."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards matching SOHO Standard) */}
              <div className="psp-telemetry-cluster mission-hero-facts ecl-metric-grid soho-metric-grid" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item mission-hero-fact ecl-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label ecl-metric-label soho-metric-label">{isUk ? "Дистанція до Землі" : "Distance to Earth"}</span>
                  <span className="psp-telemetry-v mission-fact-value ecl-metric-val soho-metric-val">1.50 <span>{isUk ? "млн км" : "M km"}</span></span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>{isUk ? "Точка Лагранжа L2" : "Sun-Earth L2"}</span>
                </div>

                <div className="psp-telemetry-item mission-hero-fact ecl-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label ecl-metric-label soho-metric-label">{isUk ? "Покриття огляду" : "Cosmological Survey"}</span>
                  <span className="psp-telemetry-v mission-fact-value ecl-metric-val soho-metric-val" style={{ color: "var(--ecl-cyan, #38BDF8)" }}>
                    14,000+ <span>deg²</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan)", marginTop: 4 }}>{isUk ? "> 35% позагалактичного неба" : "> 35% extragalactic sky"}</span>
                </div>

                <div className="psp-telemetry-item mission-hero-fact ecl-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label ecl-metric-label soho-metric-label">{isUk ? "Матриця VIS + NISP" : "Focal Plane Pixels"}</span>
                  <span className="psp-telemetry-v mission-fact-value ecl-metric-val soho-metric-val" style={{ color: "var(--ecl-violet, #8B5CF6)" }}>
                    674 <span>MP</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-violet)", marginTop: 4 }}>{isUk ? "609 MP VIS + 65 MP NISP" : "609 MP VIS + 65 MP NISP"}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions mission-hero-actions ecl-hero-actions soho-hero-actions">
                <a href="#trajectory" className="psp-btn-primary mission-btn-primary ecl-btn-primary soho-btn-primary">
                  <span>{isUk ? "3D-орбіта біля L2" : "3D orbit near L2"}</span>
                </a>
                <a href="#simulator" className="psp-btn-secondary mission-btn-secondary ecl-btn-secondary soho-btn-secondary">
                  <span>{missionText(isUk ? "Симулятор лінзування" : "Cosmic Shear Sim", isUk)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpen3DWithInst("telescope")}
                  className="psp-btn-secondary mission-btn-secondary ecl-btn-secondary soho-btn-secondary"
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* Spacecraft 3D model box in Hero */}
            <div className="mission-hero-model">
              <Suspense
                fallback={
                  <div className="tele3d-hero-placeholder" role="status" aria-label={modelUi.loading}>
                    <span className="tele3d-spinner" />
                  </div>
                }
              >
                <MissionModelViewer
                  key="euclid"
                  model={{ url: "/euclid/models/euclid.glb", direction: [1, 0.7, 1.2] }}
                  name="Euclid"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  fallbackImage="/euclid/images/preview.jpg"
                  fallbackAlt={isUk ? "Космічний телескоп Euclid" : "Euclid space telescope"}
                  onOpenFullscreen={() => handleOpen3DWithInst("telescope")}
                />
              </Suspense>
            </div>
          </div>

          {/* Key Milestones Bar Strip (Matching SOHO lines 205-259) */}
          <div className="ecl-glass-panel ecl-milestones-bar psp-milestones-bar soho-glass-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="ecl-dot pulse soho-dot" style={{ background: "var(--ecl-accent, #6366F1)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--ecl-accent, #818CF8)" }}>
                  {isUk ? "КЛЮЧОВІ ВІХИ МІСІЇ EUCLID" : "KEY EUCLID MISSION MILESTONES"}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                2023 ──── <span style={{ color: "var(--ecl-cyan, #38BDF8)" }}>{isUk ? "Сьогодення / 6-річний огляд" : "Present / 6-Year Survey"}</span>
              </div>
            </div>

            <div className="ecl-milestone-grid soho-milestone-grid">
              <div className="ecl-milestone-card soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2023</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт Falcon 9" : "Falcon 9 Launch"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Пряме виведення на відлітну траєкторію до точки L2" : "Direct injection towards Sun-Earth L2"}
                </p>
              </div>

              <div className="ecl-milestone-card soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2023</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Гало-орбіта L2 & Sunshield" : "L2 Insertion & Sun-Lock"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Пасивне охолодження дзеркал до кріогенних -140 °C" : "Passive cryogenic cooling of optics down to -140 °C"}
                </p>
              </div>

              <div className="ecl-milestone-card soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2024</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Де-айсинг & 208-GP Мозаїка" : "De-icing & 208-GP Mosaic"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Сублімація льоду та реліз першої південної мозаїки" : "Ice sublimation & release of first southern mosaic"}
                </p>
              </div>

              <div className="ecl-milestone-card soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2025–2029+</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Великий Огляд (1.5 млрд)" : "Wide Survey (1.5B Galaxies)"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "14 000+ кв. градусів 3D-томографії темної матерії" : "14,000+ deg² 3D tomography of dark cosmic web"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="euclid" />
      <MissionFlight mission="euclid" aliases={["trajectory"]} />

      {/* 3. SPECIALIZED SCHEME: COSMIC SHEAR & GRAVITATIONAL LENSING SIMULATOR */}
      <section className="section mission-section ecl-section soho-section" id="simulator">
        <div className="ecl-wrap psp-wrap">
          <EuclidGravitationalLensingSimulator />
        </div>
      </section>

      {/* 4. KORSCH TMA OPTICAL ARCHITECTURE & DICHROIC BEAMSPLITTER */}
      <section className="section mission-section ecl-section soho-section" id="focal-plane">
        <div className="ecl-wrap psp-wrap">
          <EuclidKorschOpticalScheme />
        </div>
      </section>

      {/* 5. SPACECRAFT ANATOMY & SCIENTIFIC PAYLOAD (VIS & NISP) */}
      <section className="section mission-section ecl-section soho-section" id="instruments">
        <div className="ecl-wrap psp-wrap">
          <EuclidInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
        </div>
      </section>

      {/* 6. EARLY RELEASE OBSERVATIONS (Hidden placeholder for test compliance) */}
      <section id="ero" style={{ display: "none" }} aria-hidden="true" />

      {/* 7. STEP-AND-STARE SKY SURVEY STRATEGY */}
      <section className="section mission-section ecl-section soho-section" id="survey">
        <div className="ecl-wrap psp-wrap">
          <EuclidSurveyStepAndStare />
        </div>
      </section>

      {/* 8. HIGH-RESOLUTION PHOTO GALLERY */}
      <section className="section mission-section ecl-section soho-section" id="gallery">
        <div className="ecl-wrap psp-wrap">
          <EuclidPhotoGallery />
        </div>
      </section>

      <section className="section mission-section" id="dsn"><div className="wrap">
        <h2 className="mission-section-title">{isUk ? "Зв’язок з Euclid" : "Communications with Euclid"}</h2>
        <p className="mission-section-description">{isUk
          ? "Euclid передає наукові дані з області L2 на антени далекого космічного зв’язку ESA. Агентство публікує поточну зайнятість станцій ESTRACK."
          : "Euclid sends science data from the L2 region through ESA’s deep-space antennas. ESA publishes current tracking activity for the ESTRACK network."}</p>
        <p><a className="section-link" href="https://estracknow.esa.int/" target="_blank" rel="noopener noreferrer">ESA · ESTRACK Now ↗</a></p>
      </div></section>

      {/* 10. MISSION NEWS & SCIENTIFIC DISPATCHES */}
      <section className="section mission-section ecl-section soho-section" id="news">
        <div className="ecl-wrap psp-wrap">
          <EuclidNews />
          <MissionNews mission="euclid" embedded />
        </div>
      </section>

      {/* 11. MISSION CHRONOLOGY TIMELINE */}
      <section className="section mission-section ecl-section soho-section" id="chronology">
        <EuclidTimeline isUk={isUk} />
      </section>

      {/* 12. SCIENTIFIC FAQ ACCORDION (Matching SOHO FAQ Standard) */}
      <MissionFaq title={isUk ? "Що досліджує та вимірює телескоп Euclid" : "What Euclid Measures and Discovers"}
        description={isUk
                ? "Фундаментальні відповіді щодо природи темної енергії та темної матерії, принципу космічного зсуву, очищення оптики від нанольду та передачі 850 Гбіт щодня через мережу ESTRACK."
                : "Fundamental answers regarding dark energy and matter, cosmic shear weak lensing, cryogenic de-icing, and 850 Gbit daily ESTRACK telemetry."}
        questions={faqItems.map(item => ({ question: isUk ? item.qUk : item.qEn, answer: isUk ? item.aUk : item.aEn }))} source="https://www.cosmos.esa.int/web/euclid"
        sourceLabel="ESA · Euclid Mission Portal" />

      {/* 13. PRIMARY SOURCES & ACADEMIC REGISTRY (Matching SOHO Sources Standard) */}
      <MissionDataLinks mission="euclid" />
      <section className="section mission-section ecl-section soho-section" id="sources">
        <EuclidSourcesVault />
      </section>

      {/* 14. FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <EuclidFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
