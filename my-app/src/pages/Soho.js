import MissionGallery from "../components/missions/MissionGallery";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import MissionNews from "../components/missions/MissionNews";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import SohoLiveSunViewer from "./soho/SohoLiveSunViewer";
import SohoCometVault from "./soho/SohoCometVault";
import SohoTimeline from "./soho/SohoTimeline";
import SohoInstrumentsPayload from "./soho/SohoInstrumentsPayload";
import SohoCoronagraphScheme from "./soho/SohoCoronagraphScheme";
import MissionFaq from "../components/missions/MissionFaq";
import SohoSourcesVault from "./soho/SohoSourcesVault";
import { MISSION_DETAILS } from "../lib/missionDetails";
import "../styles/mission-design.css";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/soho.css";

const MissionModelViewer = lazy(() => import("../components/missions/MissionModelViewer"));
const SohoFullscreen3D = lazy(() => import("./soho/SohoFullscreen3D"));

const getFaqs = (isUk) => [
  {
    question: isUk
      ? "Як SOHO може спостерігати сонячну корону, яка в мільйони разів тьмяніша за саме Сонце?"
      : "How can SOHO observe the solar corona which is millions of times fainter than the Sun?",
    answer: isUk
      ? "SOHO використовує інструмент LASCO — коронограф із зовнішнім затінювальним диском. Цей диск штучно закриває сліпуче тіло Сонця (фотосферу), створюючи постійне штучне сонячне затемнення в космосі з пригніченням фонового світла на рівні 10⁻⁸. Це дає змогу виявляти найтонші петлі корони та корональні викиди маси (CME)."
      : "SOHO employs its LASCO coronagraph equipped with external occulting disks. These disks physically block the blinding solar photosphere, producing an ongoing artificial total solar eclipse in space that rejects stray light down to 10⁻⁸, allowing faint coronal plasma loops and coronal mass ejections to be imaged clearly.",
  },
  {
    question: isUk
      ? "Чому SOHO знаходиться в точці Лагранжа L1, а не на орбіті навколо Землі?"
      : "Why is SOHO stationed at Sun-Earth L1 rather than in Earth orbit?",
    answer: isUk
      ? "Точка Лагранжа L1 розташована приблизно за 1.5 млн км від Землі у напрямку Сонця. На цій гало-орбіті Земля ніколи не закриває Сонце, немає дня і ночі, і немає впливу земної атмосфери чи радіаційних поясів Ван Аллена. Це забезпечує 100% безперервний цілодобовий моніторинг Сонця 365 днів на рік."
      : "Sun-Earth Lagrange point 1 lies 1.5 million kilometers sunward from Earth. Here, the Earth never eclipses the Sun, eliminating day-night cycles and avoiding Earth's atmospheric distortion and Van Allen radiation belts for 24/7 continuous solar monitoring.",
  },
  {
    question: isUk
      ? "Як сонячний телескоп став найрезультативнішим мисливцем за кометами в історії науки?"
      : "How did a solar telescope become the most prolific comet discoverer in history?",
    answer: isUk
      ? "Навколосонячні комети (особливо родини Крейца) під час наближення до Сонця розігріваються до тисяч градусів і випаровуються, утворюючи велетенські сяючі пилові хвости. Вони потрапляють безпосередньо в поле зору коронографів LASCO C2 та C3, де їх легко відкривають алгоритми та астрономи-аматори за проєктом NASA Sungrazer. SOHO виявив понад 5100 комет — більше половини всіх комет людства."
      : "Sungrazing comets approaching the Sun heat up dramatically, outgassing volatile vapors that form brilliant reflective dust tails right within the field of view of the LASCO C2 and C3 coronagraphs. Through NASA's Sungrazer project, citizen scientists and automated filters have discovered over 5,100 comets — representing more than half of all officially recognized comets.",
  },
  {
    question: isUk
      ? "Як SOHO продовжує функціонувати понад чверть століття без гіроскопів після аварії 1999 року?"
      : "How has SOHO operated without gyroscopes for over two decades since 1999?",
    answer: isUk
      ? "У 1999 році на SOHO відмовили всі три бортові механічні гіроскопи. Інженери ESA та NASA розробили унікальне революційне польотне програмне забезпечення «Gyroless mode», яке використовує сенсори зоряної орієнтації (star trackers) та датчики точного положення сонячного диска для визначення просторового кута, що врятувало місію та подовжило її життя на 25+ років."
      : "In 1999, all three gyroscopes failed. Engineers created a pioneering 'Gyroless mode' flight software patch that derives 3-axis stabilization entirely from star trackers and fine Sun sensors, keeping the spacecraft fully operational for over two additional decades.",
  },
  {
    question: isUk
      ? "Що таке геліосейсмологія і як SOHO зазирнув углиб сонячного ядра?"
      : "What is helioseismology and how did SOHO probe the deep solar interior?",
    answer: isUk
      ? "Геліосейсмологія вивчає звукові та гравітаційні хвилі, які резонують усередині Сонця, подібно до того, як сейсмографи вивчають землетруси на Землі. Інструменти MDI та GOLF вимірювали мікроскопічні коливання фотосфери через ефект Доплера з субміліметровою точністю. Це дозволило вченим вперше картографувати сонячний тахоклин — границю між зоною променистого переносу та конвективною зоною, де зароджується магнітне динамо Сонця."
      : "Helioseismology analyzes acoustic pressure waves reverberating throughout the Sun's interior. SOHO's MDI and GOLF instruments recorded Doppler velocities of photospheric oscillations with sub-mm/s sensitivity, allowing scientists to map the solar tachocline — the crucial shear boundary layer where the solar magnetic dynamo is generated.",
  },
  {
    question: isUk
      ? "Як SOHO рятує космічні апарати та енергомережі Землі від сонячних спалахів і CME?"
      : "How does SOHO protect Earth's power grids and satellites from coronal mass ejections?",
    answer: isUk
      ? "SOHO передає зображення коронографа LASCO безпосередньо в центри прогнозу космічної погоди NOAA Space Weather Prediction Center. Коли корональний викид маси спрямований прямо на Землю, він виглядає як повне кільцеве гало («halo CME»). Оскільки SOHO знаходиться в точці L1 (1.5 млн км попереду Землі), він дає наземним диспетчерам від 1 до 3 днів попередження для переводу супутників у захисний режим і стабілізації високовольтних трансформаторів енергосистем."
      : "SOHO streams raw LASCO coronagraph frames directly to NOAA's Space Weather Prediction Center. When a coronal mass ejection heads toward Earth, it forms an expanding full-halo structure around the occulting disk. Positioned 1.5M km sunward at L1, SOHO provides Earth operators 24 to 72 hours of vital warning to safe orbital spacecraft and mitigate power grid geomagnetic disturbances.",
  },
];

export default function Soho() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo();

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("lasco");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "lasco");
    setShow3D(true);
  };

  const missionUi = t("missionDetail.ui", { returnObjects: true }) || {};

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "2 Dec 1995" },
    { label: isUk ? "Орбіта" : "Orbit", value: isUk ? "Гало-орбіта L1" : "L1 Halo Orbit" },
    { label: isUk ? "Маса на старті" : "Launch mass", value: "1,850 kg" },
    { label: isUk ? "Відкрито комет" : "Comets found", value: "5,100+" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі SOHO…" : "Loading SOHO 3D model…",
    subtitle: isUk ? "Інтерактивна модель сонячної обсерваторії SOHO" : "Interactive SOHO Spacecraft Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про SOHO" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель SOHO." : "The 3D model could not be displayed.",
    ...(missionUi.model || {}),
  };

  const faqs = getFaqs(isUk);

  return (
    <div className="soho-page psp-page mission-page">
      {/* 1. HERO SECTION (Aligned to Parker 1240px Standard) */}
      <section className="hero mission-hero soho-hero" id="hero">
        <div className="psp-wrap">
          <div className="psp-hero-grid mission-hero-grid soho-hero-grid">
            {/* Left Content Column */}
            <div className="mission-hero-copy">
              <div className="psp-badge-row soho-badge-row" style={{ marginBottom: 12 }}>
                <span className="psp-pill soho-pill">
                  <span className="psp-dot pulse soho-dot" />
                  {isUk ? "СПІЛЬНА МІСІЯ ESA ТА NASA · 30 РОКІВ НАУКИ" : "ESA & NASA JOINT MISSION · 30 YEARS"}
                </span>
                <span className="psp-pill soho-pill">
                  ☀️ {isUk ? "ТОЧКА ЛАГРАНЖА L1" : "SUN-EARTH L1 POINT"}
                </span>
              </div>

              <h1 className="psp-hero-title mission-hero-title soho-hero-title">
                SOHO: <br />
                <span style={{ color: "var(--soho-accent, #FCD34D)" }}>
                  {isUk ? "ВАРТОВИЙ СОНЦЯ" : "SUN WATCHER"}
                </span>
              </h1>

              <p className="psp-hero-sub mission-hero-description soho-hero-sub">
                {isUk
                  ? "Легендарна обсерваторія на відстані 1.5 млн км від Землі, яка революціонізувала геліофізику. Від внутрішніх коливань сонячного ядра до велетенських вивержень корони та понад 5000 відкритих навколосонячних комет."
                  : "The groundbreaking observatory stationed 1.5 million km from Earth that revolutionized solar physics. From internal sound waves of the solar core to giant coronal mass ejections and over 5,000 discovered sungrazing comets."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="psp-telemetry-cluster mission-hero-facts soho-metric-grid" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item mission-hero-fact soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label soho-metric-label">{isUk ? "Дистанція до Землі" : "Distance to Earth"}</span>
                  <span className="psp-telemetry-v mission-fact-value soho-metric-val">1.50 <span>{isUk ? "млн км" : "M km"}</span></span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>{isUk ? "Точка Лагранжа L1" : "Sun-Earth L1"}</span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label soho-metric-label">{isUk ? "На орбіті" : "Time in Flight"}</span>
                  <span className="psp-telemetry-v mission-fact-value soho-metric-val" style={{ color: "var(--soho-solar, #FF8A00)" }}>
                    11,300+ <span>{isUk ? "діб" : "days"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>{isUk ? "3 повних цикли Сонця" : "3 Solar Cycles"}</span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact soho-metric-card">
                  <span className="psp-telemetry-k mission-fact-label soho-metric-label">{isUk ? "Відкрито комет" : "Comets Found"}</span>
                  <span className="psp-telemetry-v mission-fact-value soho-metric-val" style={{ color: "var(--gold)" }}>
                    5,100+
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>{isUk ? ">50% усіх в історії" : ">50% of all history"}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions mission-hero-actions soho-hero-actions">
                <a href="#live-sun" className="psp-btn-primary mission-btn-primary soho-btn-primary">
                  <span>{isUk ? "Живий потік LASCO C2/C3 →" : "View Live Solar Stream →"}</span>
                </a>
                <a href="#trajectory" className="psp-btn-secondary mission-btn-secondary soho-btn-secondary">
                  {isUk ? "3D-орбіта біля L1" : "3D orbit near L1"}
                </a>
                <button
                  type="button"
                  className="psp-btn-secondary mission-btn-secondary soho-btn-secondary"
                  onClick={() => handleOpen3DWithInst("lasco")}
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
                  key="soho"
                  model={MISSION_DETAILS.soho?.model}
                  name="SOHO"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  onOpenFullscreen={() => handleOpen3DWithInst("lasco")}
                />
              </Suspense>
            </div>
          </div>

          {/* Key Milestones Bar */}
          <div className="soho-glass-panel soho-milestones-bar psp-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="soho-dot pulse" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--soho-accent)" }}>
                  {isUk ? "КЛЮЧОВІ ВІХИ 30 РОКІВ МІСІЇ" : "30 YEARS OF MISSION MILESTONES"}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                1995 ──── <span style={{ color: "var(--gold)" }}>{isUk ? "Сьогодення / Цикл 25" : "Present / Cycle 25"}</span>
              </div>
            </div>

            <div className="soho-milestone-grid">
              <div className="soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>1995</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт Atlas IIAS" : "Atlas IIAS Launch"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Виведення на відлітну траєкторію до точки L1" : "Direct injection towards Sun-Earth L1"}
                </p>
              </div>

              <div className="soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>1998</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Порятунок SOHO" : "Historic Rescue"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Повернення орієнтації після аварії за допомогою Аресібо" : "Recovered from fatal spin via Arecibo radar"}
                </p>
              </div>

              <div className="soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2003</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Геловінські бурі" : "Halloween Storms"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Рекордний спалах класу ~X45 та гігантський викид CME" : "Recorded historic ~X45 flare and CME blast"}
                </p>
              </div>

              <div className="soho-milestone-card">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>2024–2026+</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "5000 комет і Цикл 25" : "5,000 Comets & Cycle 25"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "30 років безперервної служби на варті космічної погоди" : "30 years protecting Earth from space weather"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="soho" />
      <MissionFlight mission="soho" aliases={["trajectory"]} />

      {/* 2. LIVE SOLAR & CORONAGRAPH MONITOR */}
      <section className="section mission-section soho-section" id="live-sun">
        <div className="psp-wrap">
          <div className="psp-section-head mission-section-head soho-section-header">
            <div className="psp-badge psp-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? "ТЕЛЕМЕТРІЯ ТА ЗНІМКИ В РЕАЛЬНОМУ ЧАСІ" : "REAL-TIME TELEMETRY & IMAGERY"}</span>
            </div>
            <h2 className="psp-section-title mission-section-title soho-section-title">
              {isUk ? "Живий монітор Сонця: LASCO та EIT" : "Live Solar Monitor: LASCO & EIT"}
            </h2>
            <p className="psp-section-sub mission-section-description soho-section-desc">
              {isUk
                ? "Прямий потік найсвіжіших зображень сонячної корони та екстремального ультрафіолету безпосередньо з борту SOHO через Goddard Space Flight Center."
                : "Real-time near-live feed of solar corona coronagraphs and extreme ultraviolet frames transmitted directly from SOHO at Sun-Earth L1."}
            </p>
          </div>

          <SohoLiveSunViewer isUk={isUk} />
        </div>
      </section>

      {/* 4. MISSION CHRONOLOGY TIMELINE */}
      <section className="section mission-section soho-section" id="chronology">
        <SohoTimeline isUk={isUk} />
      </section>

      {/* 5. SPACECRAFT ANATOMY & 12 INSTRUMENTS (Matching Parker Solar Probe Standard) */}
      <section className="section mission-section soho-section" id="instruments">
        <SohoInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SPECIALIZED OPTICAL ARCHITECTURE SCHEME */}
      <section className="section mission-section soho-section" id="optics">
        <div className="psp-wrap">
          <div className="psp-section-head mission-section-head soho-section-header">
            <div className="psp-badge psp-badge-accent mission-badge" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse accent" />
              <span>{isUk ? "СПЕЦІАЛІЗОВАНА ОПТИЧНА СХЕМА" : "SPECIALIZED OPTICAL ARCHITECTURE"}</span>
            </div>
            <h2 className="psp-section-title mission-section-title soho-section-title">
              {isUk ? "Оптичний тракт коронографа LASCO" : "LASCO Coronagraph Optical Occulter & Light Path"}
            </h2>
            <p className="psp-section-sub mission-section-description soho-section-desc">
              {isUk
                ? "Інтерактивна схема внутрішньої оптичної системи та затінювальних дисків Ліо, які гасять сліпуче сонячне світло у мільйон разів для візуалізації корони та комет."
                : "Interactive cutaway of the multi-stage Lyot occulters, precision diaphragms, and filter carousel that reject photosphere glare by 10⁻⁸ to reveal delicate coronal ejections."}
            </p>
          </div>

          <SohoCoronagraphScheme isUk={isUk} />
        </div>
      </section>

      {/* 7. SUNGRAZER COMETS VAULT */}
      <section className="section mission-section soho-section" id="sungrazers">
        <div className="psp-wrap">
          <div className="psp-section-head mission-section-head soho-section-header">
            <div className="psp-badge psp-badge-gold mission-badge" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse gold" />
              <span>{isUk ? "ФЕНОМЕНАЛЬНЕ НАУКОВЕ ВІДКРИТТЯ" : "RECORD CITIZEN SCIENCE DISCOVERY"}</span>
            </div>
            <h2 className="psp-section-title mission-section-title soho-section-title">
              {isUk ? "5000+ навколосонячних комет SOHO" : "5,000+ SOHO Sungrazing Comets"}
            </h2>
            <p className="psp-section-sub mission-section-description soho-section-desc">
              {isUk
                ? "Як місія з дослідження Сонця несподівано перетворилася на найбільшого відкривача комет у всій історії людської астрономії."
                : "How a solar astrophysics spacecraft serendipitously became the greatest comet discoverer in the entire history of astronomy."}
            </p>
          </div>

          <SohoCometVault isUk={isUk} />
        </div>
      </section>

      {/* 8. HIGH-RES CURATED GALLERY */}
      <section className="section mission-section" id="gallery">
        <div className="psp-wrap">
          <MissionGallery title={isUk ? "Викиди, протуберанці й комети в кадрах SOHO" : "Solar Eruptions and Comets in SOHO Images"} items={MISSION_DETAILS.soho.gallery.map((photo, index) => ({
              ...photo, title: (isUk ? ["Гало коронального викиду маси","Виверження в ультрафіолетовому каналі 304 Å","Корональний викид у полі огляду LASCO"] : ["Halo Coronal Mass Ejection","Eruption in the 304 Å Ultraviolet Channel","Coronal Mass Ejection in the LASCO Field of View"])[index],
            }))} />
        </div>
      </section>

      {/* 9. QUESTIONS & SCIENTIFIC FAQ ACCORDION (Matching Parker Solar Probe Standard) */}
      <MissionFaq
        title={isUk ? "Що вимірює та досліджує SOHO" : "What SOHO Measures and Discovers"}
        description={isUk
          ? "Фундаментальні відповіді щодо фізики сонячного ядра, оптичної механіки штучного затемнення LASCO, походження сонячного вітру та виживання апарата без гіроскопів."
          : "Fundamental answers regarding solar interior helioseismology, artificial coronagraph eclipses, solar wind dynamics, and gyroless flight operations."}
        questions={faqs}
        source="https://soho.nascom.nasa.gov/"
        sourceLabel="NASA Goddard Space Flight Center · SOHO Project Office"
      />

      {/* 10. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY (Matching Parker Solar Probe Standard) */}
      <MissionNews mission="soho" />
      <section className="section mission-section soho-section" id="sources">
        <SohoSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL (Matching Parker Solar Probe Standard) */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <SohoFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
