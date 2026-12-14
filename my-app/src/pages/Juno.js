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
import JunoInstrumentsPayload from "./juno/JunoInstrumentsPayload";
import JunoRadiationVault from "./juno/JunoRadiationVault";
import JunoAtmosphereVault from "./juno/JunoAtmosphereVault";
import JunoPhotoGallery from "./juno/JunoPhotoGallery";

import JunoDsnBay from "./juno/JunoDsnBay";
import JunoSourcesVault from "./juno/JunoSourcesVault";
import JunoNews from "./juno/JunoNews";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/juno.css";

const JunoFullscreen3D = lazy(() => import("./juno/JunoFullscreen3D"));

export default function Juno() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("juno");

  const [show3D, setShow3D] = useState(false);

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі Juno…" : "Loading Juno 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель зонда Juno" : "Interactive Juno Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Чому Juno використовує сонячні батареї, а не ядерні генератори (РІТЕГ)?",
      qEn: "Why does Juno use solar arrays instead of RTGs at Jupiter?",
      aUk:
        "Juno став першим космічним апаратом в історії, відправленим до Юпітера на сонячній енергії. Завдяки трьом гігантським 9-метровим панелям загальною площею понад 60 м² та високоефективним трикаскадним сонячним елементам GaAs (>28% ККД), зонд виробляє близько 480–500 Вт електроенергії навіть в умовах, коли сонячний потік біля Юпітера в 25 разів слабший, ніж на Землі.",
      aEn:
        "Juno is the first spacecraft to navigate Jupiter using solar power. Its three massive 9-meter solar array wings spanning over 60 m² utilize triple-junction GaAs solar cells (>28% efficiency), generating 480–500 Watts even in Jovian orbit where sunlight is 25 times weaker than at Earth.",
    },
    {
      qUk: "Що таке «розмите ядро» (dilute/fuzzy core) Юпітера, відкрите Juno?",
      qEn: "What is Jupiter's 'dilute/fuzzy core' discovered by Juno?",
      aUk:
        "Дослідження гравітаційного поля за допомогою радіосигналу Ka-діапазону (Gravity Science) виявило, що Юпітер не має чітко окресленого компактного скелястого ядра. Натомість важкі елементи (масою від 10 до 30 мас Землі) розчинені у рідкому металічному водні, займаючи майже половину радіуса планети. Це свідчить про гігантське лобове зіткнення планети з протопланетою на світанку Сонячної системи.",
      aEn:
        "High-precision Ka-band Doppler tracking proved Jupiter lacks a compact solid rocky core. Instead, heavy elements representing 10 to 30 Earth masses are partially dissolved into liquid metallic hydrogen across nearly half the planet's radius — compelling evidence of an ancient collision with an embryonic protoplanet.",
    },
    {
      qUk: "Як працює титановий радіаційний бункер?",
      qEn: "How does the titanium radiation vault protect Juno?",
      aUk:
        "Центральний комп'ютер BAE RAD750, модулі живлення та ключова електроніка приладів сховані всередині суцільного куба зі стінками 10 мм із титану Grade-5 масою 180 кг. Саркофаг знижує високу дозу радіації Юпітера у понад 800 разів, дозволяючи системам безперебійно функціонувати вже понад 66 перийовіїв.",
      aEn:
        "Flight computers, power distribution units, and instrument electronics reside inside a 10 mm thick Grade-5 titanium cube weighing 180 kg. This vault attenuates Jupiter's radiation by over 800-fold, allowing standard radiation-hardened RAD750 electronics to survive 66+ perijove sweeps.",
    },
    {
      qUk: "Чому зонд постійно обертається зі швидкістю 2 оберти за хвилину?",
      qEn: "Why is Juno spin-stabilized at 2 RPM?",
      aUk:
        "Juno стабілізований обертанням навколо своєї осі (spin-stabilization). Це усуває потребу у важких та вразливих до зношування маховиках, робить апарат стійким у просторі та забезпечує безперервне кругове сканування магнітних полів, хвиль і хмар під час кожного прольоту над полюсами.",
      aEn:
        "Spin-stabilization at 2 RPM eliminates the need for heavy reaction wheels, enhances dynamic stability against gravitational perturbations, and sweeps sensors through 360° space on every rotation, optimizing instrument field-of-view coverage.",
    },
  ];

  return (
    <div className="juno-page mission-page">
      {/* 1. HERO STAGE */}
      <section className="hero mission-hero" id="hero" >
        <div className="juno-wrap">
          <div className="juno-hero-grid mission-hero-grid">
            {/* Left: Headline & Telemetry Summary */}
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
                {missionText(isUk ? "ДОСЛІДЖЕННЯ НАДР ТА ПОЛЮСІВ ЮПІТЕРА" : "JOVIAN INTERIOR & POLAR EXPLORATION", isUk)}
              </p>

              <h1 className="juno-hero-title mission-hero-title">
                Juno: <br />
                <span style={{ color: "var(--juno-accent)" }}>
                  {missionText(isUk ? "ДОСЛІДНИК НАДР ЮПІТЕРА" : "BENEATH JUPITER'S STORMS", isUk)}
                </span>
              </h1>

              <p className="juno-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Перший в історії космічний апарат на сонячних батареях біля планети-гіганта. Занурюючись під інтенсивні радіаційні пояси крізь полюси Юпітера на висоті лише 4 200 км, Juno розкриває таємниці розмитого ядра, глибинних аміачних штормів та вулканічних супутників."
                  : "Humanity's first solar-powered mission to a gas giant. Diving between lethal radiation belts just 4,200 km above the cloud tops, Juno unlocks the mysteries of Jupiter's dilute core, deep ammonia weather, and volcanic moons.", isUk)}
              </p>

              {/* Real-time Telemetry Cluster Cards */}
              <div className="juno-telemetry-cluster mission-hero-facts" style={{ marginBottom: 24 }}>
                <div className="juno-telemetry-item mission-hero-fact">
                  <span className="juno-telemetry-k mission-fact-label">{missionText(isUk ? "ВИСОТА ПЕРИЙОВІЮ" : "CLOSEST APPROACH", isUk)}</span>
                  <span className="juno-telemetry-v mission-fact-value">
                    4,200 <span>{missionText(isUk ? "км" : "km", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--juno-cyan)", marginTop: 4 }}>
                    {missionText(isUk ? "Над хмарами Юпітера" : "Above cloud deck", isUk)}
                  </span>
                </div>
                <div className="juno-telemetry-item mission-hero-fact">
                  <span className="juno-telemetry-k mission-fact-label">{missionText(isUk ? "ОРБІТАЛЬНА ШВИДКІСТЬ" : "TOP VELOCITY", isUk)}</span>
                  <span className="juno-telemetry-v mission-fact-value" style={{ color: "var(--juno-cyan)" }}>
                    209,000 <span>{missionText(isUk ? "км/год" : "km/h", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--juno-teal)", marginTop: 4 }}>
                    {missionText(isUk ? "58 км/с (Рекорд біля перийовію)" : "58 km/s (Perijove record)", isUk)}
                  </span>
                </div>
                <div className="juno-telemetry-item mission-hero-fact">
                  <span className="juno-telemetry-k mission-fact-label">{missionText(isUk ? "СОНЯЧНІ БАТАРЕЇ" : "SOLAR WINGS", isUk)}</span>
                  <span className="juno-telemetry-v mission-fact-value" style={{ color: "var(--juno-gold)" }}>
                    3 × 9 <span>{missionText(isUk ? "метрів" : "meters", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "480 Вт @ 5.2 AU" : "480 W @ 5.2 AU", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="juno-hero-actions mission-hero-actions">
                <a
                  href="#trajectory"
                  className="juno-btn-primary mission-btn-primary"
                >
                  <span>{missionText(isUk ? "Дослідити Орбіту Перийовію →" : "Explore Polar Orbit →", isUk)}</span>
                </a>
                <a
                  href="#instruments"
                  className="juno-btn-secondary mission-btn-secondary"
                >
                  {missionText(isUk ? "Наукові прилади" : "Instruments", isUk)}
                </a>
                <button
                  type="button"
                  className="juno-btn-secondary mission-btn-secondary"
                  onClick={() => setShow3D(true)}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* Spacecraft model and fullscreen button */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="juno"
                model={{ url: "/juno/models/juno.glb", direction: [0.6, 1.4, 1] }}
                name={isUk ? "Juno" : "Juno"}
                stats={[
                  { label: isUk ? "Запуск" : "Launch", value: "5 Aug 2011" },
                  { label: isUk ? "Прибуття" : "Jupiter Arrival", value: "4 Jul 2016" },
                  { label: isUk ? "Перийовій" : "Perijove altitude", value: "4 200 км" },
                  { label: isUk ? "Швидкість" : "Top speed", value: "209 000 км/год" },
                ]}
                ui={modelUi}
                preview
                previewActive={!show3D}
                fallbackImage="/juno/images/spacecraft.jpg"
                fallbackAlt={isUk ? "Космічний апарат Juno" : "Juno spacecraft"}
                onOpenFullscreen={() => setShow3D(true)}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip (Matching Parker & New Horizons) */}
          <div className="juno-milestones-bar">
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
                <span className="juno-dot pulse accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {missionText(isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 2011–2026+" : "KEY MISSION MILESTONES // 2011–2026+", isUk)}
                </span>
              </div>
              <a
                href="#trajectory"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--juno-cyan)",
                  textDecoration: "none",
                }}
              >
                {missionText(isUk ? "Орбітальна динаміка →" : "Orbital Dynamics →", isUk)}
              </a>
            </div>

            <div className="juno-milestone-grid">
              <a href="#trajectory" className="juno-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-dim)",
                  }}
                >
                  <span>05.08.2011</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт Atlas V 551" : "Atlas V 551 Launch", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Курс до Юпітера, C3 = 41.1 км²/с²" : "Direct injection to Jupiter, C3 = 41.1 km²/s²", isUk)}
                </p>
              </a>

              <a href="#trajectory" className="juno-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--juno-cyan)",
                  }}
                >
                  <span>09.10.2013</span>
                  <span>♁</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Гравітаційний маневр біля Землі" : "Earth Gravity Assist", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Проліт на висоті 559 км, розгін +7.3 км/с" : "559 km flyby, speed boosted by +7.3 km/s", isUk)}
                </p>
              </a>

              <a href="#trajectory" className="juno-milestone-card active">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--juno-accent)",
                  }}
                >
                  <span style={{ fontWeight: 700 }}>04.07.2016</span>
                  <span style={{ color: "var(--gold)" }}>{missionText(isUk ? "ПРОРИВ" : "HISTORIC", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Вихід на орбіту Юпітера (JOI)" : "Jupiter Orbit Insertion (JOI)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Гальмування двигуном Leros-1b на 542 м/с" : "Main engine burn slow-down by 542 m/s", isUk)}
                </p>
              </a>

              <a href="#trajectory" className="juno-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--gold)",
                  }}
                >
                  <span>2021–2026+</span>
                  <span>{missionText(isUk ? "АКТИВНО" : "ACTIVE", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Прольоти Ганімеда, Європи та Іо" : "Galilean Moons Encounters", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "PJ66+, дослідження вулканів та крижаних океанів" : "PJ66+, mapping active magma & ice crusts", isUk)}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="juno" />
      <MissionFlight mission="juno" aliases={["trajectory"]} />

      {/* 3. SECTION: ANATOMY & INSTRUMENTS */}
      <section className="section mission-section" id="instruments" >
        <JunoInstrumentsPayload onOpen3D={() => setShow3D(true)} />
      </section>

      {/* 4. SECTION: TITANIUM RADIATION VAULT */}
      <section className="section mission-section" id="radiation-vault" >
        <JunoRadiationVault />
      </section>

      {/* 5. SECTION: ATMOSPHERE & CYCLONES */}
      <section className="section mission-section" id="atmosphere" >
        <JunoAtmosphereVault />
      </section>

      {/* 6. SECTION: 8K GALLERY */}
      <section className="section mission-section" id="gallery" >
        <JunoPhotoGallery />
      </section>

      {/* 7. SECTION: AUDIO SYNTH */}


      {/* 8. SECTION: DEEP SPACE NETWORK */}
      <section className="section mission-section" id="dsn" >
        <JunoDsnBay />
      </section>

      {/* 9. SECTION: NEWS */}
      <section className="section mission-section" id="news" >
        <JunoNews />
      </section>

      {/* 10. SECTION: FAQ */}
      <MissionFaq title={missionText(isUk ? "Поширені Запитання про Місію Juno" : "Frequently Asked Questions About Juno", isUk)}
        description={missionText(isUk
                ? "Відповіді на фундаментальні інженерні та астрофізичні запитання про дослідження надр Юпітера."
                : "Key technical and astrophysical explanations regarding NASA's flagship Jovian exploration mission.", isUk)}
        questions={faqItems.map(item => ({ question: missionText(isUk ? item.qUk : item.qEn, isUk), answer: missionText(isUk ? item.aUk : item.aEn, isUk) }))} source="https://science.nasa.gov/mission/juno/"
        sourceLabel="NASA · Juno" />

      {/* 11. SECTION: SOURCES & CITATIONS */}
      <MissionChronology mission="juno" />
      <section className="section mission-section" id="sources" >
        <JunoSourcesVault />
      </section>

      {/* Fullscreen 3D CAD Modal */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <JunoFullscreen3D initialInstKey="mwr" onClose={() => setShow3D(false)} />
        </Suspense>
      )}
    </div>
  );
}
