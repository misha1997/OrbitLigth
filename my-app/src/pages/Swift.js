import MissionPageNav from "../components/missions/MissionPageNav";
import "../styles/mission-design.css";
import MissionFaq from "../components/missions/MissionFaq";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import SwiftTrajectory from "./swift/SwiftTrajectory";
import SwiftBurstSlewSimulator from "./swift/SwiftBurstSlewSimulator";
import SwiftCodedApertureLab from "./swift/SwiftCodedApertureLab";
import SwiftMultiWavelengthVault from "./swift/SwiftMultiWavelengthVault";
import SwiftInstrumentsPayload from "./swift/SwiftInstrumentsPayload";
import SwiftPhotoGallery from "./swift/SwiftPhotoGallery";
import SwiftDsnBay from "./swift/SwiftDsnBay";
import SwiftNews from "./swift/SwiftNews";
import SwiftTimeline from "./swift/SwiftTimeline";
import SwiftSourcesVault from "./swift/SwiftSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/soho.css";
import "../styles/swift.css";

const SwiftFullscreen3D = lazy(() => import("./swift/SwiftFullscreen3D"));

export default function Swift() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("swift");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("bat");

  const handleOpen3DWithInst = (instKey = "bat") => {
    setTarget3DInst(instKey || "bat");
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "20 Nov 2004 (Delta II 7320)" },
    { label: isUk ? "Початкова орбіта" : "Initial orbit", value: "570 km circular (LEO, 20.6°)" },
    { label: isUk ? "Зареєстровано GRB" : "GRBs Detected", value: isUk ? "1,650+ спалахів" : "1,650+ bursts" },
    { label: isUk ? "Швидкість повороту" : "Slew Agility", value: isUk ? "50° за < 50 секунд" : "50° in < 50 sec" },
  ];

  const modelUi = {
    open: "3D",
    loading: isUk ? "Завантаження 3D-моделі Swift…" : "Loading Swift 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель обсерваторії Swift" : "Interactive Swift Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Чому Swift здатний повертатися набагато швидше за Hubble чи JWST?",
      qEn: "Why can Swift slew dramatically faster than Hubble or JWST?",
      aUk:
        "Більшість космічних телескопів розраховані на надповільне, делікатне перенаведення, щоб не створювати згинальних напруг у великих дзеркалах. Swift був спеціально спроектований як високоманеврений супутник з 4 потужними маховиками надвисокого кутового моменту. Це дозволяє повернути 1.5-тонний апарат на кут до 50° за менш ніж 50 секунд без пошкодження оптичного тракту.",
      aEn:
        "Unlike large observatories designed for ultra-delicate pointing, Swift was purpose-built as an agile rapid-response platform. Equipped with four high-momentum reaction wheels and a rigid optical bench, it slews its entire 1.5-tonne body across 50 degrees in under 50 seconds without optical disturbance.",
    },
    {
      qUk: "Як обсерваторія дізнається про спалах автономно без команд із Землі?",
      qEn: "How does the observatory detect bursts autonomously without ground control?",
      aUk:
        "Ширококутний гамма-телескоп BAT безперервно аналізує потік фотонів від 1/6 частини всього неба (1.4 стерадіана). Коли бортовий комп'ютер фіксує статистично значущий сплеск, процесор RAD6000 за 5 секунд виконує швидке перетворення Фур'є над тіньограмою свинцевої маски, знаходить координати джерела й автономно віддає команду системі орієнтації на негайний розворот.",
      aEn:
        "BAT continuously monitors ~1.4 steradians of the sky. When onboard firmware registers a statistically significant photon spike, dedicated flight processors perform an FFT deconvolution on the mask shadowgram in under five seconds, computing celestial coordinates and issuing an autonomous slew trigger directly to the attitude control system.",
    },
    {
      qUk: "Як працює кодована апертура BAT, якщо гамма-промені пробивають будь-які дзеркала?",
      qEn: "How does BAT's coded aperture image gamma rays if photons pierce through mirrors?",
      aUk:
        "Кванти енергією 15–150 кеВ неможливо заломити скляною лінзою чи відбити звичайним дзеркалом. Тому BAT використовує D-подібну маску площею 2.7 м² із 52 000 свинцевих плиток (товщиною 1 мм), розташованих у математично оптимізованому візерунку. Свинець блокує гамма-промені, відкидаючи унікальну тінь на 32 768 пікселів телуриду кадмію-цинку (CdZnTe). За зсувом цієї тіні комп'ютер однозначно відновлює координати джерела на небі.",
      aEn:
        "Hard X-rays and gamma photons (15–150 keV) pass straight through conventional lenses and normal-incidence mirrors. BAT employs a 2.7 m² D-shaped mask of 52,000 lead tiles arranged in a pseudo-random pattern 1 meter above 32,768 CdZnTe semiconductor detectors. By mathematically correlating the cast shadowgram against the known mask pattern via Fast Fourier Transform, onboard software reconstructs the sky image.",
    },
    {
      qUk: "Як виникли 20 концентричних рентгенівських кілець після рекордного спалаху «The BOAT»?",
      qEn: "How did 20 concentric X-ray rings form after the record GRB 221009A ('The BOAT')?",
      aUk:
        "Коли найяскравіший за 10 000 років спалах GRB 221009A пройшов крізь рукави нашого Чумацького Шляху, частина рентгенівських фотонів розсіялася під малими кутами на мікроскопічних порошинах у дискретних міжзоряних хмарах (на відстанях від 700 до 61 000 світлових років від Землі). Через різницю геометричного шляху розсіяні фотони прибували із запізненням, утворюючи в полі зору телескопа XRT понад 20 концентричних кілець «світлової луни», що розширювалися.",
      aEn:
        "As the extreme X-ray wavefront from GRB 221009A traversed our Milky Way galaxy, photons scattered at small angles off microscopic dust grains concentrated in discrete interstellar clouds located 700 to 61,000 light-years from Earth. The extra geometric path length delayed the scattered photons, forming over 20 expanding concentric X-ray 'light echo' rings imaged by Swift's XRT.",
    },
    {
      qUk: "Чому місію офіційно перейменували на честь Ніла Герельса?",
      qEn: "Why was the mission officially renamed in honor of Neil Gehrels?",
      aUk:
        "Доктор Ніл Герельс (1952–2017) з Центру космічних польотів імені Ґоддарда NASA був головним науковим керівником (Principal Investigator) місії Swift від її концептуального зародження в кінці 1990-х років до своєї смерті. На знак визнання його видатного внеску в дослідження гамма-спалахів і становлення багатоканальної астрофізики NASA у січні 2018 року офіційно перейменувало обсерваторію на 'Neil Gehrels Swift Observatory'.",
      aEn:
        "Dr. Neil Gehrels (1952–2017) of NASA Goddard Space Flight Center served as Swift's Principal Investigator from its inception in the late 1990s until his passing. In January 2018, NASA officially renamed the mission the Neil Gehrels Swift Observatory to honor his pioneering leadership in time-domain and high-energy transient astrophysics.",
    },
    {
      qUk: "Як Swift захищає свої надчутливі детектори під час прольоту Південно-Атлантичної Аномалії (SAA)?",
      qEn: "How does Swift protect sensitive instrumentation when transiting the South Atlantic Anomaly (SAA)?",
      aUk:
        "Низька навколоземна орбіта (570 км, нахил 20.6°) періодично перетинає SAA — область найслабшого геомагнітного поля Землі над Південною Америкою та Атлантикою, де внутрішній радіаційний пояс Ван Аллена опускається найнижче. Під час кожного прольоту бортова автоматика тимчасово знижує або вимикає високу напругу на CZT-матриці BAT, ЕОП телескопа UVOT та ПЗЗ-матриці XRT, захищаючи сенсори від протонної деградації.",
      aEn:
        "Swift's 570 km orbit routinely traverses the South Atlantic Anomaly where Earth's geomagnetic field dips lowest and trapped radiation belts plunge into LEO. During each passage (~5–6 times daily), onboard autonomy safes high voltage across BAT's CdZnTe grid, UVOT's microchannel plate intensifier, and XRT's cryogenic CCD, safeguarding sensors against proton degradation.",
    },
  ];

  return (
    <div className="swift-page psp-page soho-page ecl-page mission-page">
      {/* 1. HERO SECTION (Aligned to Euclid, SOHO & SDO 1240px Standard) */}
      <section className="hero mission-hero swift-hero soho-hero" id="hero">
        <div className="swift-wrap psp-wrap">
          <div className="swift-hero-grid psp-hero-grid mission-hero-grid soho-hero-grid">
            {/* Left Content Column */}
            <div className="mission-hero-copy">
              {/* Top HUD Badge Row */}
              <div className="swift-badge-row psp-badge-row soho-badge-row" style={{ marginBottom: 12 }}>
                <span className="swift-pill psp-pill soho-pill">
                  <span className="swift-dot pulse soho-dot" style={{ background: "var(--swift-accent, #F43F5E)" }} />
                  {missionText(isUk ? "NASA GODDARD · PENN STATE · ASI · UKSA" : "NASA GODDARD · PENN STATE · ASI · UKSA", isUk)}
                </span>
                <span className="swift-pill psp-pill soho-pill">
                  ⚡ {missionText(isUk ? "ГАММА 15–150 КЕВ · РЕНТГЕН 0.2–10 КЕВ · УФ/ОПТИКА" : "GAMMA 15–150 KEV · X-RAY 0.2–10 KEV · UV/OPTICAL", isUk)}
                </span>
              </div>

              <h1 className="swift-hero-title psp-hero-title mission-hero-title soho-hero-title">
                {missionText(isUk ? "Neil Gehrels Swift:" : "Neil Gehrels Swift:", isUk)} <br />
                <span className="swift-hero-title-gradient">
                  {missionText(isUk ? "МИСЛИВЕЦЬ ЗА ГАММА-СПАЛАХАМИ ВСЕСВІТУ" : "RELATIVISTIC GAMMA-RAY BURST HUNTER", isUk)}
                </span>
              </h1>

              <p className="swift-hero-desc psp-hero-sub mission-hero-description soho-hero-sub">
                {missionText(
                  isUk
                    ? "Високоманеврена обсерваторія NASA для дослідження гамма-спалахів, рентгенівського та оптичного післясвітіння. Оснащена 2.7 м² гамма-телескопом BAT з кодованою апертурою та фокусуючими телескопами XRT і UVOT, працювала на низькій орбіті (570 км) з 2004 до жовтня 2026 року, автономно перенаводячи три прилади на короткотривалі космічні події за десятки секунд. Ця сторінка зберігає історію місії та пояснює її роботу."
                    : "NASA’s observatory for gamma-ray bursts and their X-ray and optical afterglows operated from 2004 until October 2026. Armed with the 2.7 m² coded-aperture Burst Alert Telescope (BAT) and co-aligned XRT and UVOT telescopes, its three instruments autonomously followed transient cosmic events. This archive explains the mission and its scientific legacy.",
                  isUk
                )}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards matching Euclid, SOHO & SDO Standard) */}
              <div className="psp-telemetry-cluster mission-hero-facts swift-hero-metrics soho-metric-grid" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item mission-hero-fact swift-hero-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label swift-metric-label soho-metric-label">
                    {isUk ? "Спостережені гамма-сплески" : "Gamma-ray bursts observed"}
                  </span>
                  <span className="psp-telemetry-v mission-fact-value swift-metric-val soho-metric-val">
                    {isUk ? "1 650+" : "1,650+"}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "Понад 300 000 автономних поворотів" : "Over 300,000 autonomous slews", isUk)}
                  </span>
                </div>

                <div className="psp-telemetry-item mission-hero-fact swift-hero-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label swift-metric-label soho-metric-label">
                    {missionText(isUk ? "Швидкість реакції" : "Autonomous Slew Time", isUk)}
                  </span>
                  <span className="psp-telemetry-v mission-fact-value swift-metric-val soho-metric-val" style={{ color: "var(--swift-accent, #F43F5E)" }}>
                    {isUk ? "< 50 сек" : "< 50 sec"}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-accent)", marginTop: 4 }}>
                    {missionText(isUk ? "Автономно без команд із Землі" : "Zero ground human intervention", isUk)}
                  </span>
                </div>

                <div className="psp-telemetry-item mission-hero-fact swift-hero-metric-card soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label swift-metric-label soho-metric-label">
                    {missionText(isUk ? "Глобальний алярм GCN" : "Worldwide GCN Alert", isUk)}
                  </span>
                  <span className="psp-telemetry-v mission-fact-value swift-metric-val soho-metric-val" style={{ color: "var(--swift-cyan, #38BDF8)" }}>
                    {isUk ? "< 15 сек" : "< 15 sec"}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", marginTop: 4 }}>
                    {missionText(isUk ? "Через супутники NASA TDRSS" : "Broadcast via TDRSS space network", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions mission-hero-actions swift-hero-actions soho-hero-actions">
                <a href="#trajectory" className="psp-btn-primary mission-btn-primary swift-btn-primary soho-btn-primary">
                  <span>{missionText(isUk ? "3D-Орбіта LEO →" : "3D LEO Orbit Simulator →", isUk)}</span>
                </a>
                <a href="#simulator" className="psp-btn-secondary mission-btn-secondary swift-btn-secondary soho-btn-secondary">
                  <span>{missionText(isUk ? "Симулятор перенаведення" : "Autonomous Slew Sim", isUk)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpen3DWithInst("bat")}
                  className="psp-btn-secondary mission-btn-secondary swift-btn-secondary soho-btn-secondary"
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* Right 3D Model Showcase in Hero (Matching Euclid, SOHO & SDO) */}
            <div className="mission-hero-model">
              <Suspense
                fallback={
                  <div className="tele3d-hero-placeholder" role="status" aria-label={modelUi.loading}>
                    <span className="tele3d-spinner" />
                  </div>
                }
              >
                <MissionModelViewer
                  key="swift"
                  model={{ url: "/swift/models/swift.glb", direction: [1, 0.7, 1.2] }}
                  name="Swift"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  fallbackImage="/swift/images/preview.jpg"
                  fallbackAlt={isUk ? "Космічна обсерваторія Swift" : "Neil Gehrels Swift space observatory"}
                  onOpenFullscreen={() => handleOpen3DWithInst("bat")}
                />
              </Suspense>
            </div>
          </div>

          {/* Key Milestones Bar Strip (Matching Euclid, SOHO & SDO standard) */}
          <div className="swift-glass-panel swift-milestones-bar psp-milestones-bar soho-glass-panel ecl-glass-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="swift-dot pulse soho-dot" style={{ background: "var(--swift-accent, #F43F5E)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--swift-accent, #F43F5E)" }}>
                  {isUk ? "КЛЮЧОВІ ВІХИ 22 РОКІВ МІСІЇ SWIFT" : "KEY SWIFT MISSION MILESTONES // 2004–2026"}
                </span>
              </div>
              <a
                href="#chronology"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--swift-cyan, #38BDF8)",
                  textDecoration: "none",
                }}
              >
                {isUk ? "Повна хронологія →" : "Full Timeline →"}
              </a>
            </div>

            <div className="swift-milestone-grid soho-milestone-grid ecl-milestone-grid">
              <a href="#chronology" className="swift-milestone-card soho-milestone-card ecl-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2004</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт Delta II (7320)" : "Delta II 7320 Liftoff"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Виведення на кругову орбіту LEO 570 км з нахилом 20.6°" : "Direct orbital insertion into 570 km circular LEO"}
                </p>
              </a>

              <a href="#chronology" className="swift-milestone-card soho-milestone-card ecl-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--swift-cyan)" }}>2008</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Спалах GRB 080319B" : "Naked-Eye Burst"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "«Naked-Eye Burst» (5.3 mag), видимий оком за 7.5 млрд св. р." : "5.3 mag flash visible to naked eye from 7.5 billion ly"}
                </p>
              </a>

              <a href="#chronology" className="swift-milestone-card soho-milestone-card ecl-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--swift-violet)" }}>2017</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Кілонова GW170817" : "Kilonova GW170817"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Перше спостереження УФ-світла від злиття нейтронних зір" : "First rapid multi-messenger UV/X-ray follow-up of neutron merger"}
                </p>
              </a>

              <a href="#chronology" className="swift-milestone-card soho-milestone-card ecl-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--swift-accent)" }}>2022–2026</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "«The BOAT» & Архив Місії" : "\"The BOAT\" & Archival Legacy"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "20 кілець рентгенівської луни та 1 650+ відкритих GRB" : "20 X-ray dust echo rings and 1,650+ registered GRBs"}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="swift" />

      {/* 2. 3D TRAJECTORY & LEO 570 KM ORBIT SIMULATOR (SAA & TDRSS RELAY) */}
      <SwiftTrajectory isUk={isUk} />

      {/* 3. AUTONOMOUS RAPID SLEW & MULTI-WAVELENGTH FOLLOW-UP SIMULATOR */}
      <section className="section mission-section swift-section soho-section" id="simulator">
        <div className="swift-wrap psp-wrap">
          <SwiftBurstSlewSimulator />
        </div>
      </section>

      {/* 4. CODED APERTURE MASK & FFT RECONSTRUCTION LAB */}
      <section className="section mission-section swift-section soho-section" id="coded-mask">
        <div className="swift-wrap psp-wrap">
          <SwiftCodedApertureLab />
        </div>
      </section>

      {/* 5. SPACECRAFT ANATOMY & SCIENTIFIC PAYLOAD (BAT, XRT, UVOT, BUS) */}
      <section className="section mission-section swift-section soho-section" id="instruments">
        <div className="swift-wrap psp-wrap">
          <SwiftInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
        </div>
      </section>

      {/* 6. LANDMARK DISCOVERIES VAULT (THE BOAT, NAKED-EYE, TDE, KILONOVA) */}
      <section className="section mission-section swift-section soho-section" id="discoveries">
        <div className="swift-wrap psp-wrap">
          <SwiftMultiWavelengthVault />
        </div>
      </section>

      {/* 7. HIGH-RESOLUTION PHOTO GALLERY & TARGET DOSSIER */}
      <section className="section mission-section swift-section soho-section" id="gallery">
        <div className="swift-wrap psp-wrap">
          <SwiftPhotoGallery isUk={isUk} />
        </div>
      </section>

      {/* 8. SPACE COMMUNICATIONS, TDRSS ALERT RELAY & HEASARC DATA VAULT */}
      <section className="section mission-section swift-section soho-section" id="dsn">
        <div className="swift-wrap psp-wrap">
          <SwiftDsnBay isUk={isUk} />
        </div>
      </section>

      {/* 9. MISSION NEWS & SCIENTIFIC DISPATCHES */}
      <section className="section mission-section swift-section soho-section" id="news">
        <div className="swift-wrap psp-wrap">
          <SwiftNews />
        </div>
      </section>

      {/* 10. MISSION CHRONOLOGY TIMELINE */}
      <section className="section mission-section swift-section soho-section" id="chronology">
        <SwiftTimeline isUk={isUk} />
      </section>

      {/* 11. SCIENTIFIC FAQ ACCORDION (Matching SOHO, SDO & Euclid FAQ Standard) */}
      <MissionFaq
        title={isUk ? "Що досліджувала та вимірювала обсерваторія Swift" : "What the Swift Observatory Measured and Discovered"}
        description={
          isUk
            ? "Фундаментальні відповіді щодо фізики швидкого перенаведення 4 маховиками, кодованої маски з 52 000 свинцевих плиток, рентгенівських кілець пилової луни та захисту від радіації в аномалії SAA."
            : "Fundamental answers regarding four-wheel rapid slew agility, 52,000-tile coded-aperture gamma optics, X-ray dust-scattering rings, and South Atlantic Anomaly radiation safing."
        }
        questions={faqItems.map((item) => ({
          question: missionText(isUk ? item.qUk : item.qEn, isUk),
          answer: missionText(isUk ? item.aUk : item.aEn, isUk),
        }))}
        source="https://swift.gsfc.nasa.gov/"
        sourceLabel="NASA Goddard Space Flight Center · Neil Gehrels Swift Observatory"
      />

      {/* 12. PRIMARY SOURCES & ACADEMIC REGISTRY */}
      <section className="section mission-section swift-section soho-section" id="sources">
        <SwiftSourcesVault />
      </section>

      {/* 13. FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <SwiftFullscreen3D
            initialFocus={target3DInst}
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
