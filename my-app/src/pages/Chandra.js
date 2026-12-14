import MissionFaq from "../components/missions/MissionFaq";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionChronology } from "../components/missions/MissionFieldGuide";
import "../styles/mission-design.css";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { MISSION_DETAILS } from "../lib/missionDetails";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import ChandraWolterOptics from "./chandra/ChandraWolterOptics";
import ChandraInstrumentsPayload from "./chandra/ChandraInstrumentsPayload";
import ChandraPhotoGallery from "./chandra/ChandraPhotoGallery";

import ChandraDsnBay from "./chandra/ChandraDsnBay";
import ChandraNews from "./chandra/ChandraNews";
import ChandraSourcesVault from "./chandra/ChandraSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/chandra.css";

const ChandraFullscreen3D = lazy(() => import("./chandra/ChandraFullscreen3D"));

export default function Chandra() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("chandra");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("acis");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "acis");
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "23 Jul 1999 (STS-93)" },
    { label: isUk ? "Фокусна відстань" : "Focal length", value: "10.05 м (Вольтер-I)" },
    { label: isUk ? "Роздільність" : "Angular resolution", value: "0.492″ (Субарксекундна)" },
    { label: isUk ? "Орбіта" : "Orbit", value: "HEO 64.2 год (139 000 км)" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі Chandra…" : "Loading Chandra 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель обсерваторії Chandra" : "Interactive Chandra Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Чому рентгенівські промені не можна відбити звичайними дзеркалами?",
      qEn: "Why can't standard normal-incidence mirrors focus X-rays?",
      aUk:
        "Рентгенівські фотони мають надзвичайно високу енергію та ультракоротку довжину хвилі (менше 1 нанометра). При падінні під прямим кутом вони не відбиваються від матеріалу, а проникають у його кристалічну ґратку й поглинаються або розсіюються. Щоб змусити їх змінити траєкторію, Chandra використовує геометрію Вольтера-I: фотони падають під надзвичайно малим кутом ковзання (менше 1°), немов плоский камінець, що відскакує від водної гладі.",
      aEn:
        "X-ray photons possess tremendous quantum energy and sub-nanometer wavelengths. When striking a mirror near normal incidence, they simply penetrate atomic lattices and undergo absorption. Chandra solves this using Wolter Type-I geometry: rays graze iridium-coated cylindrical mirrors at angles under 1°, skipping off electron clouds much like a flat stone skimming across water.",
    },
    {
      qUk: "Чому Chandra обертається на орбіті 140 000 км, а не як Hubble на 550 км?",
      qEn: "Why does Chandra orbit at 140,000 km instead of low Earth orbit like Hubble?",
      aUk:
        "Низька навколоземна орбіта перетинається із щільними ділянками радіаційних поясів Землі кожні 90 хвилин, а половину часу спостереження затуляє сама Земля. Chandra виведена на еліптичну 64-годинну орбіту з апогеєм 139 000 км (понад третина відстані до Місяця). Це дозволяє обсерваторії проводити 85% часу (>55 годин безперервно) у чистому відкритому космосі поза радіаційними поясами для надглибоких експозицій слабких джерел.",
      aEn:
        "Low Earth orbit telescopes are occulted by Earth every 90 minutes and suffer heavy particle background interference. Chandra's 64-hour high-eccentricity orbit carries it out to ~139,000 km (over one-third the distance to the Moon). This enables uninterrupted single-target dwell times exceeding 55 continuous hours in pristine radiation-free deep space.",
    },
    {
      qUk: "Як Chandra довела реальність темної матерії у Скупченні Куля?",
      qEn: "How did Chandra definitively prove the existence of Dark Matter in the Bullet Cluster?",
      aUk:
        "Під час зіткнення двох велетенських скупчень галактик зі швидкістю 4 500 км/с рентгенівські детектори ACIS зафіксували, що звичайний баріонний міжгалактичний газ (рожевий) загальмувався електромагнітною взаємодією і скупчився в центрі. Проте гравітаційне лінзування показало, що 85% усієї маси (темна матерія, блакитна) пройшло крізь зіткнення без жодного опору. Це стало прямим емпіричним доказом фізичного існування темної матерії.",
      aEn:
        "In the colossal collision of galaxy clusters 1E 0657-56, Chandra's ACIS detector mapped the superheated baryonic gas (pink), which collided and was slowed down by ram pressure. Meanwhile, gravitational lensing revealed that the majority of gravitational mass (dark matter, blue) passed straight through without friction, establishing direct empirical confirmation of collisionless dark matter.",
    },
    {
      qUk: "Як телескоп працює вже понад 25 років без ремонту в космосі?",
      qEn: "How has Chandra survived and performed for over 25 years without servicing?",
      aUk:
        "Через високу апогейну орбіту жоден пілотований космічний корабель (включно з Space Shuttle) не міг досягти Chandra для ремонту. Апарат було спроектовано з винятковою надійністю: дзеркала Zerodur відполіровані з атомною гладкістю, вкладені дублюючі комплекти гіроскопів, пасивне радіаційне охолодження ПЗЗ-матриць ACIS до -120°C та регулярне програмне перекалібрування з Землі вченими CXC у Кембриджі.",
      aEn:
        "Because of its 140,000 km apogee, astronaut servicing was physically impossible. Engineers built Chandra with extraordinary conservatism: ultra-stable Zerodur mirrors polished to atomic tolerances, redundant reaction wheels and gyros, passive radiative cooling of ACIS CCDs to -120°C, and adaptive flight software updates continually managed by CXC in Cambridge, MA.",
    },
  ];

  return (
    <div className="chandra-page mission-page">
      {/* 1. HERO SECTION */}
      <section className="hero mission-hero" id="hero" >
        <div className="chandra-wrap">
          <div className="chandra-hero-grid mission-hero-grid">
            {/* Left: Mission Overview, Lead & Telemetry Stats */}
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
                {missionText(isUk ? "ГЛИБОКИЙ КОСМОС ТА ВИСОКОЕНЕРГЕТИЧНИЙ ВСЕСВІТ" : "DEEP SPACE & HIGH-ENERGY UNIVERSE", isUk)}
              </p>

              <h1 className="chandra-hero-title mission-hero-title">
                Chandra: <br />
                <span style={{ color: "var(--chandra-accent)" }}>
                  {missionText(isUk ? "РЕНТГЕНІВСЬКИЙ ЗІР ВСЕСВІТУ" : "THE X-RAY UNIVERSE", isUk)}
                </span>
              </h1>

              <p className="chandra-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Найпотужніша у світі космічна рентгенівська обсерваторія, виведена на 64-годинну орбіту шатлом Columbia. З унікальною субарксекундною оптикою Вольтера-I та 10-метровою фокусною відстанню Chandra розкриває чорні діри, залишки наднових і надала перший прямий доказ існування темної матерії."
                  : "Humanity's premier high-energy astrophysics flagship, deployed to a 64-hour high Earth orbit by Space Shuttle Columbia. Equipped with sub-arcsecond Wolter Type-I mirrors and a 10.05 m focal length, Chandra peers into event horizons, stellar explosions, and supplied the definitive direct proof of dark matter.", isUk)}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="chandra-telemetry-cluster mission-hero-facts">
                <div className="chandra-telemetry-item mission-hero-fact">
                  <span className="chandra-telemetry-k mission-fact-label">{missionText(isUk ? "АПОГЕЙ ОРБІТИ" : "APOGEE ALTITUDE", isUk)}</span>
                  <span className="chandra-telemetry-v mission-fact-value">
                    139,000 <span>{missionText(isUk ? "км" : "km", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>
                    {missionText(isUk ? "64.2 год період (0.36 Місяця)" : "64.2h period (0.36 to Moon)", isUk)}
                  </span>
                </div>
                <div className="chandra-telemetry-item mission-hero-fact">
                  <span className="chandra-telemetry-k mission-fact-label">{missionText(isUk ? "КУТОВА РОЗДІЛЬНІСТЬ" : "ANGULAR RESOLUTION", isUk)}</span>
                  <span className="chandra-telemetry-v mission-fact-value" style={{ color: "var(--chandra-accent)" }}>
                    0.492 <span>{missionText(isUk ? "кут. сек" : "arcsec", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--chandra-teal)", marginTop: 4 }}>
                    {missionText(isUk ? "Фокусна відстань 10.05 м" : "10.05 m focal length", isUk)}
                  </span>
                </div>
                <div className="chandra-telemetry-item mission-hero-fact">
                  <span className="chandra-telemetry-k mission-fact-label">{missionText(isUk ? "ДЗЕРКАЛА ВОЛЬТЕРА" : "GRAZING MIRRORS", isUk)}</span>
                  <span className="chandra-telemetry-v mission-fact-value" style={{ color: "var(--gold)" }}>
                    4 <span>{missionText(isUk ? "пари" : "pairs", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "Іридієве покриття, Zerodur" : "Iridium coated Zerodur", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="chandra-hero-actions mission-hero-actions">
                <a href="#optics" className="chandra-btn-primary mission-btn-primary">
                  <span>{missionText(isUk ? "Дослідити оптику Вольтера-I →" : "Inspect Wolter-I Optics →", isUk)}</span>
                </a>
                <a href="#instruments" className="chandra-btn-secondary mission-btn-secondary">
                  {missionText(isUk ? "Наукові прилади" : "Payload Suite", isUk)}
                </a>
                <button
                  type="button"
                  className="chandra-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("acis")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="chandra"
                model={MISSION_DETAILS.chandra.model}
                name="Chandra X-ray Observatory"
                stats={stats}
                ui={modelUi}
                preview
                previewActive={!show3D}
                fallbackImage="/chandra/images/chandra_probe.jpg"
                fallbackAlt={isUk ? "Обсерваторія Chandra" : "Chandra X-ray Observatory"}
                onOpenFullscreen={() => handleOpen3DWithInst("acis")}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip (Matching Parker & New Horizons) */}
          <div className="chandra-milestones-bar">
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
                <span className="chandra-dot pulse accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {missionText(isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 1999–2026+" : "KEY MISSION MILESTONES // 1999–2026+", isUk)}
                </span>
              </div>
              <a
                href="#orbit"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--chandra-cyan)",
                  textDecoration: "none",
                }}
              >
                {missionText(isUk ? "Орбітальна динаміка →" : "Orbital Dynamics →", isUk)}
              </a>
            </div>

            <div className="chandra-milestone-grid">
              <a href="#orbit" className="chandra-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-dim)",
                  }}
                >
                  <span>23.07.1999</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт Columbia STS-93" : "Columbia STS-93 Launch", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Командир Айлін Коллінз, виведення на HEO через IUS" : "Cmdr Eileen Collins, IUS boost to 140,000 km HEO", isUk)}
                </p>
              </a>

              <a href="#gallery" className="chandra-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--chandra-cyan)",
                  }}
                >
                  <span>19.08.1999</span>
                  <span>★</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Перше світло: Кассіопея А" : "First Light: Cassiopeia A", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Відкриття центральної нейтронної зорі" : "Discovered the central compact neutron star", isUk)}
                </p>
              </a>

              <a href="#gallery" className="chandra-milestone-card active">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--chandra-accent)",
                  }}
                >
                  <span style={{ fontWeight: 700 }}>21.08.2006</span>
                  <span style={{ color: "var(--gold)" }}>{missionText(isUk ? "ПРОРИВ" : "HISTORIC", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Скупчення Куля (Темна матерія)" : "Bullet Cluster (Dark Matter)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Пряме емпіричне доведення темної матерії" : "Direct empirical proof of collisionless dark matter", isUk)}
                </p>
              </a>

              <a href="#sources" className="chandra-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--gold)",
                  }}
                >
                  <span>1999–2026+</span>
                  <span>{missionText(isUk ? "АКТИВНО" : "ACTIVE", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "25+ Років Відкриттів" : "25+ Years of Discoveries", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Понад 25 000 сесій спостережень, >10 000 статей" : "25,000+ deep observations, 10,000+ publications", isUk)}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="chandra" />
      <MissionFlight mission="chandra" aliases={["orbit"]} />

      {/* 3. SECTION: WOLTER TYPE-I GRAZING OPTICS */}
      <section className="section mission-section" id="optics" >
        <ChandraWolterOptics />
      </section>

      {/* 4. SECTION: SCIENCE INSTRUMENT MODULE (SIM) */}
      <section className="section mission-section" id="instruments" >
        <ChandraInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 5. SECTION: 8K MULTI-WAVELENGTH VAULT */}
      <section className="section mission-section" id="gallery" >
        <ChandraPhotoGallery />
      </section>

      {/* 6. SECTION: DATA SONIFICATION SYNTHESIZER */}


      {/* 7. SECTION: DEEP SPACE NETWORK & CXC GROUND LINK */}
      <section className="section mission-section" id="dsn" >
        <ChandraDsnBay />
      </section>

      {/* 8. SECTION: MISSION NEWS */}
      <section className="section mission-section" id="news" >
        <ChandraNews />
      </section>

      {/* 9. SECTION: TECHNICAL FAQ ACCORDION */}
      <MissionFaq title={missionText(isUk ? "Поширені Запитання про Обсерваторію Chandra" : "Frequently Asked Questions About Chandra", isUk)}
        description={missionText(isUk
                ? "Відповіді на фундаментальні фізичні та інженерні запитання про оптику ковзного падіння, витягнуту орбіту та феномен темної матерії."
                : "Fundamental explanations regarding grazing incidence optics, 64-hour orbital physics, and empirical dark matter validation.", isUk)}
        questions={faqItems.map(item => ({ question: missionText(isUk ? item.qUk : item.qEn, isUk), answer: missionText(isUk ? item.aUk : item.aEn, isUk) }))} source="https://science.nasa.gov/mission/chandra/"
        sourceLabel="NASA · Chandra" />

      {/* 10. SECTION: SOURCES & CITATIONS */}
      <MissionChronology mission="chandra" />
      <section className="section mission-section" id="sources" >
        <ChandraSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <ChandraFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
