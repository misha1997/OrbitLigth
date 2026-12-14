import MissionPageNav from "../components/missions/MissionPageNav";
import MissionNews from "../components/missions/MissionNews";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import MissionGallery from "../components/missions/MissionGallery";
import MissionFaq from "../components/missions/MissionFaq";
import MissionFlight from "../components/missions/MissionFlight";
import FermiSkyMap from "./fermi/FermiSkyMap";
import FermiInstrumentsPayload from "./fermi/FermiInstrumentsPayload";
import FermiDataVault from "./fermi/FermiDataVault";
import FermiTimeline from "./fermi/FermiTimeline";
import FermiSourcesVault from "./fermi/FermiSourcesVault";
import { MISSION_DETAILS } from "../lib/missionDetails";
import "../styles/mission-design.css";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/fermi.css";

const MissionModelViewer = lazy(() => import("../components/missions/MissionModelViewer"));
const FermiFullscreen3D = lazy(() => import("./fermi/FermiFullscreen3D"));

const galleryTitles = [
  ["The Fermi Bubbles", "Бульбашки Фермі"],
  ["The gamma-ray sky", "Небо в гамма-променях"],
  ["High-energy flares from the Crab Nebula", "Високоенергетичні спалахи Крабоподібної туманності"],
  ["A neutron-star merger and GRB 170817A", "Злиття нейтронних зір і GRB 170817A"],
  ["Fermi around Earth · illustration", "Fermi на орбіті Землі · ілюстрація"],
];

const getFaqs = (isUk) => [
  [
    "Why observe gamma rays from orbit?",
    "Чому гамма-промені спостерігають з орбіти?",
    "Earth’s atmosphere absorbs most incoming gamma rays. Fermi detects individual photons above the atmosphere. At very high energies, ground instruments can also infer properties of gamma rays from the particle showers they create in air.",
    "Атмосфера Землі поглинає більшість гамма-променів. Fermi реєструє окремі фотони над атмосферою. За дуже високих енергій наземні прилади також можуть визначати властивості гамма-променів за зливами частинок, які ті породжують у повітрі.",
  ],
  [
    "How does the Large Area Telescope reconstruct a photon?",
    "Як LAT відновлює напрямок гамма-кванта?",
    "A photon can convert into an electron and positron in a tungsten layer. Silicon strips track the particles while a calorimeter measures deposited energy. The measurements together constrain the photon’s direction and energy.",
    "У шарі вольфраму фотон може перетворитися на електрон і позитрон. Кремнієві смужки відстежують частинки, а калориметр вимірює поглинуту енергію. Разом ці вимірювання дають змогу оцінити напрямок і енергію фотона.",
  ],
  [
    "Where did the Fermi Bubbles come from?",
    "Звідки взялися Бульбашки Фермі?",
    "Two giant regions of gamma-ray emission extend above and below the Milky Way’s centre. Past activity of the central black hole and a period of intense star formation are both possible sources of their energy. Their origin remains under study.",
    "Дві великі області гамма-випромінювання простягаються над і під центром Чумацького Шляху. Джерелом енергії могли бути минула активність центральної чорної діри або період інтенсивного зореутворення. Походження бульбашок досі досліджують.",
  ],
  [
    "How does the Gamma-ray Burst Monitor alert other telescopes?",
    "Як GBM сповіщає інші телескопи про гамма-спалахи?",
    "GBM searches for rapid increases in counts across multiple scintillation detectors. Comparing detector rates gives an initial sky position. The General Coordinates Network distributes notices so other observatories can follow up.",
    "GBM шукає швидке зростання кількості відліків у кількох сцинтиляційних детекторах. Порівняння сигналів дає початкову оцінку положення на небі. Мережа General Coordinates Network розсилає сповіщення для подальших спостережень.",
  ],
  [
    "What made GRB 170817A different?",
    "Чим особливий GRB 170817A?",
    "GBM saw the burst about 1.7 seconds after gravitational-wave observatories recorded a neutron-star merger. Combining the gamma rays, gravitational waves and later observations of the kilonova linked short bursts to at least some neutron-star mergers.",
    "GBM зафіксував спалах приблизно через 1,7 секунди після того, як гравітаційно-хвильові обсерваторії зареєстрували злиття нейтронних зір. Гамма-промені, гравітаційні хвилі й подальші спостереження кілонової пов’язали короткі спалахи принаймні з частиною таких злиттів.",
  ],
  [
    "What can Fermi say about dark matter?",
    "Що Fermi може сказати про темну матерію?",
    "Some models predict gamma rays from dark matter annihilation. Observations of the Galactic centre and dwarf galaxies constrain that possibility. Limits depend on the assumed particle model, the distribution of dark matter and ordinary gamma-ray backgrounds.",
    "Деякі моделі передбачають гамма-промені від анігіляції частинок темної матерії. Спостереження центру Галактики й карликових галактик дають змогу обмежити цю можливість. Межі залежать від моделі частинок, розподілу темної матерії та звичайного гамма-фону.",
  ],
].map(([en, uk, answerEn, answerUk]) => ({ question: isUk ? uk : en, answer: isUk ? answerUk : answerEn }));

export default function Fermi() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("fermi");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("lat");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "lat");
    setShow3D(true);
  };

  const missionUi = t("missionDetail.ui", { returnObjects: true }) || {};

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "11 Jun 2008" },
    { label: isUk ? "Орбіта" : "Orbit", value: isUk ? "Низька навколоземна" : "Low Earth orbit" },
    { label: isUk ? "Стартова маса" : "Launch mass", value: "4,303 kg" },
    { label: isUk ? "Джерел 4FGL" : "4FGL Sources", value: "> 7,000" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі Fermi…" : "Loading Fermi 3D model…",
    subtitle: isUk ? "Інтерактивна модель телескопа Fermi" : "Interactive Fermi Spacecraft Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про Fermi" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель Fermi." : "The 3D model could not be displayed.",
    ...(missionUi.model || {}),
  };

  const faqs = getFaqs(isUk);
  const fermiDetail = MISSION_DETAILS.fermi || {};

  return (
    <div className="fermi-page psp-page mission-page">
      {/* 1. HERO & TELEMETRY HUB (Strict 1240px Alignment) */}
      <section className="hero mission-hero fermi-hero" id="hero">
        <div className="psp-wrap">
          <div className="psp-hero-grid mission-hero-grid">
            {/* Left Content Column */}
            <div className="mission-hero-copy">
              <div className="fermi-badge-row">
                <span className="fermi-pill">
                  <span className="fermi-dot pulse" />
                  {isUk ? "NASA ASTROPHYSICS DIVISION · 16+ РОКІВ НА ОРБІТІ LEO" : "NASA ASTROPHYSICS DIVISION · 16+ YEARS IN LEO"}
                </span>
                <span className="fermi-pill">
                  ⚡ {isUk ? "ГАММА-ЕНЕРГІЇ 8 КЕВ – >300 ГЕВ" : "GAMMA ENERGIES 8 KEV – >300 GEV"}
                </span>
              </div>

              <h1 className="fermi-hero-title mission-hero-title">
                FERMI: <br />
                <span style={{ color: "var(--fermi-accent, #C084FC)" }}>
                  {isUk ? "ДОСЛІДНИК НАЙВИЩИХ ЕНЕРГІЙ ВСЕСВІТУ" : "EXPLORER OF THE EXTREME UNIVERSE"}
                </span>
              </h1>

              <p className="fermi-hero-sub mission-hero-description">
                {isUk
                  ? "Флагманська космічна гамма-обсерваторія NASA на низькій навколоземній орбіті 550 км. Відкривач велетенських Бульбашок Фермі, мисливець за спалахами кілонових і пульсарами та світовий еталон у пошуках частинок темної матерії."
                  : "NASA's premier gamma-ray space observatory in 550 km low Earth orbit. Discoverer of the 25,000 ly Fermi Bubbles, pioneer of gravitational wave multi-messenger astrophysics, and world benchmark in constraining dark matter."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="fermi-metric-grid mission-hero-facts">
                <div className="fermi-metric-card mission-hero-fact">
                  <span className="fermi-metric-label">{isUk ? "Висота орбіти" : "Orbital Altitude"}</span>
                  <span className="fermi-metric-val">550 <span>{isUk ? "км" : "km"}</span></span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {isUk ? "LEO (нахил 25.6°)" : "LEO (inclination 25.6°)"}
                  </span>
                </div>

                <div className="fermi-metric-card mission-hero-fact">
                  <span className="fermi-metric-label">{isUk ? "Огляд неба" : "All-Sky Survey"}</span>
                  <span className="fermi-metric-val" style={{ color: "var(--fermi-accent, #C084FC)" }}>
                    100% <span>{isUk ? "кожні 3 год" : "every 3h"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#c084fc", marginTop: 4 }}>
                    {isUk ? "Режим Rocking ±50°" : "Rocking profile ±50°"}
                  </span>
                </div>

                <div className="fermi-metric-card mission-hero-fact">
                  <span className="fermi-metric-label">{isUk ? "Каталог 4FGL" : "4FGL Catalog"}</span>
                  <span className="fermi-metric-val" style={{ color: "var(--teal, #06B6D4)" }}>
                    7,000+ <span>{isUk ? "джерел" : "sources"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal, #06B6D4)", marginTop: 4 }}>
                    {isUk ? "Блазари, пульсари, GRB" : "Blazars, pulsars, GRBs"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="fermi-hero-actions mission-hero-actions">
                <a href="#skymap" className="fermi-btn-primary mission-btn-primary">
                  <span>{isUk ? "Карта гамма-неба →" : "All-sky gamma map →"}</span>
                </a>
                <a href="#trajectory" className="fermi-btn-secondary mission-btn-secondary">
                  {isUk ? "Траєкторія польоту" : "3D LEO Orbit"}
                </a>
                <button
                  type="button"
                  className="fermi-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("lat")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{isUk ? "3D Лабораторія" : "3D Spacecraft Lab"}</span>
                </button>
              </div>
            </div>

            {/* Right 3D Model Showcase */}
            <div className="mission-hero-model">
              <Suspense
                fallback={
                  <div className="tele3d-hero-placeholder" role="status" aria-label={modelUi.loading}>
                    <span className="tele3d-spinner" />
                  </div>
                }
              >
                <MissionModelViewer
                  key="fermi"
                  model={fermiDetail.model}
                  name="Fermi"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  onOpenFullscreen={() => handleOpen3DWithInst("lat")}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="fermi" />

      {/* Fullscreen 3D Spacecraft Inspection Modal */}
      {show3D && (
        <Suspense fallback={null}>
          <FermiFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}

      {/* 2. 3D TRAJECTORY & ORBIT TRACKER */}
      <MissionFlight mission="fermi" id="trajectory" />

      {/* 3. DOMAIN-SPECIFIC INTERACTIVE EXPERIMENT: ALL-SKY GAMMA SKY MAP (Mollweide Projection) */}
      <FermiSkyMap isUk={isUk} />

      {/* 4. SPACECRAFT ANATOMY & PAYLOAD INSTRUMENTS */}
      <FermiInstrumentsPayload
        isUk={isUk}
        onOpen3D={handleOpen3DWithInst}
      />

      <section className="section mission-section" id="gallery">
        <div className="wrap">
          <MissionGallery items={fermiDetail.gallery.map((item, index) => ({
            ...item, title: galleryTitles[index], credit: item.credit.split(" · ")[0],
          }))} title={isUk ? "Галерея Fermi" : "Fermi gallery"} />
        </div>
      </section>

      {/* 6. SIGNALS & RAW DATA VAULT */}
      <FermiDataVault isUk={isUk} />

      {/* 7. MISSION TIMELINE */}
      <FermiTimeline isUk={isUk} />

      <MissionFaq
        title={isUk ? "Що вимірює та досліджує Fermi" : "What Fermi measures and discovers"}
        questions={faqs}
        source="https://fermi.gsfc.nasa.gov/"
        sourceLabel="NASA · Fermi"
      />

      {/* 9. AUTHORITATIVE SOURCES VAULT (ZERO WIKIPEDIA) */}
      <MissionNews mission="fermi" />
      <FermiSourcesVault isUk={isUk} />
    </div>
  );
}
