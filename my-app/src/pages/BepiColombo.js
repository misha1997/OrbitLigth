import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import "../styles/mission-design.css";
import MissionFaq from "../components/missions/MissionFaq";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import BepiColomboDualOrbiter from "./bepicolombo/BepiColomboDualOrbiter";
import BepiColomboThermalShield from "./bepicolombo/BepiColomboThermalShield";
import BepiColomboInstrumentsPayload from "./bepicolombo/BepiColomboInstrumentsPayload";

import BepiColomboPhotoGallery from "./bepicolombo/BepiColomboPhotoGallery";
import BepiColomboDsnBay from "./bepicolombo/BepiColomboDsnBay";
import MissionNews from "../components/missions/MissionNews";
import { MissionDataArchive, MissionJourney, MissionVideo } from "../components/missions/MissionResearch";
import BepiColomboSourcesVault from "./bepicolombo/BepiColomboSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/bepicolombo.css";

const BepiColomboFullscreen3D = lazy(() => import("./bepicolombo/BepiColomboFullscreen3D"));

export default function BepiColombo() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("bepicolombo");

  const [show3D, setShow3D] = useState(false);
  const [target3DPart, setTarget3DPart] = useState("mtm");

  const handleOpen3DWithInst = (part = "mtm") => {
    setTarget3DPart(part);
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "20 Oct 2018 (Ariane 5)" },
    { label: isUk ? "Прольоти" : "Flybys", value: "9 Gravity Assists" },
    { label: isUk ? "Стек апаратів" : "Stack", value: "MTM + MPO + Mio" },
    { label: isUk ? "Вихід на орбіту Меркурія" : "Mercury orbit insertion", value: isUk ? "21 листопада 2026" : "21 November 2026" },
  ];

  const modelUi = {
    open: "3D",
    loading: isUk ? "Завантаження 3D-моделі BepiColombo…" : "Loading BepiColombo 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель BepiColombo" : "Interactive BepiColombo Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Чому політ до Меркурія триває близько 8 років, якщо він ближче за Марс?",
      qEn: "Why does BepiColombo require about 8 years to reach Mercury?",
      aUk:
        "Меркурій рухається по орбіті з колосальною швидкістю (до 59 км/с) у найглибшій гравітаційній ямі Сонця. Прямий політ вимагав би непідйомної маси палива для гальмування. BepiColombo використовує 9 гравітаційних маневрів і безперервну тягу іонних двигунів, щоб плавно 'зісковзнути' по орбітах без перевитрат палива.",
      aEn:
        "Mercury orbits deep within the Sun's gravity well at up to 59 km/s. Entering orbit directly requires massive deceleration delta-v. BepiColombo leverages 9 gravity-assist flybys and continuous low-thrust ion propulsion to gradually shed energy without exceeding launcher payload limits.",
    },
    {
      qUk: "Як зонд витримує температуру +450 °C і 10-кратний сонячний потік?",
      qEn: "How does the spacecraft survive +450 °C temperatures?",
      aUk:
        "Корпус захищений багатошаровою білою керамічною ізоляцією, радіаторними жалюзі з титану, які дивляться у темний холодний космос, а сонячні батареї нахилені під кутом до 75° до сонячних променів, щоб уникнути фатального перегріву фотоелементів.",
      aEn:
        "High-temperature multi-layer ceramic blankets reflect solar radiation, titanium radiator louvers reject heat into cold space, and solar arrays are tilted up to 75° to reduce incident sunlight by three quarters.",
    },
    {
      qUk: "Чому місія використовує два окремі орбітальні апарати?",
      qEn: "Why separate into two distinct orbiters?",
      aUk:
        "Вивчення твердої поверхні та плазмового оточення вимагають несумісних умов: європейський MPO повинен постійно спрямовувати камери на планету (3-осьова орієнтація), тоді як японський Mio має швидко обертатися навколо осі (15 об/хв), щоб датчики плазми сканували космічний простір на 360°.",
      aEn:
        "Surface imaging requires stable 3-axis pointing toward the ground (MPO), whereas plasma and field physics requires a spinning body (Mio at 15 rpm) to sweep magnetic and particle sensors across 360 degrees constantly.",
    },
  ];

  return (
    <div className="bepi-page mission-page">
      {/* 1. HERO SECTION */}
      <section className="hero mission-hero" id="hero" >
        <div className="bepi-wrap">
          <div className="bepi-hero-grid mission-hero-grid">
            {/* Left Column: Mission Description & Telemetry Stats */}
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
                {missionText(isUk ? "ДОСЛІДЖЕННЯ НАЙБЛИЖЧОЇ ДО СОНЦЯ ПЛАНЕТИ" : "EXPLORING THE INNERMOST PLANET", isUk)}
              </p>

              <h1 className="bepi-hero-title mission-hero-title">
                BepiColombo: <br />
                <span style={{ color: "var(--bepi-accent)" }}>
                  {missionText(isUk ? "ПОДВІЙНИЙ ЗОНД ДО МЕРКУРІЯ" : "DUAL ORBITER TO MERCURY", isUk)}
                </span>
              </h1>

              <p className="bepi-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Спільна місія ESA і JAXA дослідить Меркурій з двох орбіт. Після відділення перелітного модуля MTM зв’язка MPO і Mio вийшла на орбіту 21 листопада 2026 року. Розділення орбітерів заплановане на 9–10 грудня."
                  : "ESA and JAXA will study Mercury from two orbits. Following the transfer module’s separation, the joined MPO and Mio entered orbit on 21 November 2026. The orbiters are scheduled to separate on 9–10 December.", isUk)}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="bepi-telemetry-cluster mission-hero-facts" style={{ marginBottom: 24 }}>
                <div className="bepi-telemetry-item mission-hero-fact">
                  <span className="bepi-telemetry-k mission-fact-label">{missionText(isUk ? "ГРАВІТАЦІЙНІ МАНЕВРИ" : "GRAVITY ASSISTS", isUk)}</span>
                  <span className="bepi-telemetry-v mission-fact-value">
                    9 <span>{missionText(isUk ? "прольотів" : "flybys", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--bepi-gold)", marginTop: 4 }}>
                    {missionText(isUk ? "1 Земля, 2 Венера, 6 Меркурій" : "1 Earth, 2 Venus, 6 Mercury", isUk)}
                  </span>
                </div>
                <div className="bepi-telemetry-item mission-hero-fact">
                  <span className="bepi-telemetry-k mission-fact-label">{missionText(isUk ? "ПИТОМИЙ ІМПУЛЬС T6" : "T6 SPECIFIC IMPULSE", isUk)}</span>
                  <span className="bepi-telemetry-v mission-fact-value" style={{ color: "var(--bepi-accent)" }}>
                    4,300 <span>{missionText(isUk ? "секунд" : "seconds", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "4 × Ксенонові іонні сопла" : "4 × Xenon Ion Thrusters", isUk)}
                  </span>
                </div>
                <div className="bepi-telemetry-item mission-hero-fact">
                  <span className="bepi-telemetry-k mission-fact-label">{missionText(isUk ? "ТЕПЛОВИЙ ЗАХИСТ" : "THERMAL SHIELD", isUk)}</span>
                  <span className="bepi-telemetry-v mission-fact-value" style={{ color: "var(--bepi-gold)" }}>
                    +450 <span>°C</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>
                    {missionText(isUk ? "10× сонячний потік" : "10× Solar Irradiance", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bepi-hero-actions mission-hero-actions">
                <a href="#trajectory" className="bepi-btn-primary mission-btn-primary">
                  <span>{isUk ? "Траєкторія біля Меркурія" : "Trajectory near Mercury"}</span>
                </a>
                <a href="#modules" className="bepi-btn-secondary mission-btn-secondary">
                  {missionText(isUk ? "Модулі MPO & Mio" : "MPO & Mio Modules", isUk)}
                </a>
                <button
                  type="button"
                  className="bepi-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("mpo")}
                >
                  <span>⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Spacecraft Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* Right: 3D Model Viewer */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="bepicolombo"
                model={{ url: "/bepicolombo/models/bepicolombo.glb", direction: [1, 0.7, 1.3] }}
                name="BepiColombo"
                stats={stats}
                ui={modelUi}
                onOpenFullscreen={() => handleOpen3DWithInst("mpo")}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip */}
          <div className="bepi-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="bepi-dot pulse accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {missionText(isUk ? "КЛЮЧОВІ ВІХИ МІСІЇ // ХРОНОЛОГІЯ 2018–2026+" : "MISSION MILESTONES // 2018–2026+", isUk)}
                </span>
              </div>
              <a href="#mission-history" style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--bepi-cyan)", textDecoration: "none" }}>
                {isUk ? "Хронологія місії" : "Mission timeline"}
              </a>
            </div>

            <div className="bepi-milestone-grid">
              <div className="bepi-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>20.10.2018</span>
                  <span>🚀</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт Ariane 5" : "Ariane 5 Liftoff", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Успішний запуск із Куру, Гвіана" : "Direct interplanetary launch from Kourou", isUk)}
                </p>
              </div>

              <div className="bepi-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--bepi-gold)" }}>
                  <span>10.08.2021</span>
                  <span>♀</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Проліт Венери 552 км" : "Venus Flyby (552 km)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Замір витоку іонів із атмосфери" : "Sampled escaping atmospheric ions", isUk)}
                </p>
              </div>

              <div className="bepi-milestone-card active">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--bepi-accent)" }}>
                  <span style={{ fontWeight: 700 }}>04.09.2024</span>
                  <span style={{ color: "var(--bepi-gold)" }}>165 KM</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Проліт Меркурія 4 з 6" : "Mercury Flyby 4 of 6", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Рекордно низьке зближення 165 км" : "Skimmed at 165 km altitude", isUk)}
                </p>
              </div>

              <div className="bepi-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--bepi-gold)" }}>
                  <time dateTime="2026-11-21">21.11.2026</time>
                  <span>{isUk ? "ПІДТВЕРДЖЕНО ESA" : "CONFIRMED BY ESA"}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Орбіта Меркурія (MOI)" : "Mercury Orbit (MOI)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Зв’язка вийшла на 75-годинну орбіту. ESA скоригувала подальші маневри." : "The joined spacecraft entered a 75-hour orbit. ESA adjusted the subsequent maneuvers."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MissionPageNav mission="bepicolombo" />
      <MissionFlight mission="bepicolombo" aliases={["trajectory"]} />
      <MissionJourney mission="bepicolombo" isUk={isUk} />

      {/* 3. SECTION: DUAL ORBITER ARCHITECTURE & 3-MODULE ANATOMY */}
      <section className="section mission-section" id="modules" >
        <BepiColomboDualOrbiter />
      </section>

      {/* 4. SECTION: THERMAL SHIELD & SOLAR WING ARTICULATION */}
      <section className="section mission-section" id="thermal" >
        <BepiColomboThermalShield />
      </section>

      {/* 5. SECTION: SCIENTIFIC INSTRUMENT PAYLOAD */}
      <section className="section mission-section" id="instruments" >
        <BepiColomboInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: MAGNETOSPHERE SONIFICATION SYNTHESIZER */}


      <MissionDataArchive mission="bepicolombo" isUk={isUk} />

      {/* 7. SECTION: CURATED PHOTO ARCHIVE */}
      <section className="section mission-section" id="gallery" >
        <BepiColomboPhotoGallery />
        <MissionVideo mission="bepicolombo" isUk={isUk} />
      </section>

      {/* 8. SECTION: ESTRACK & DSN TRACKING BAY */}
      <section className="section mission-section" id="dsn" >
        <details className="mission-research mission-research-details">
          <summary>{isUk ? "Зв’язок із Землею" : "Communications with Earth"}</summary>
          <BepiColomboDsnBay />
        </details>
      </section>

      {/* 9. SECTION: MISSION NEWS & DISPATCHES */}
      <section className="section mission-section" id="news" >
        <MissionNews mission="bepicolombo" language={isUk ? "uk" : "en"} embedded title={isUk ? "Новини місії" : "Mission news"} />
      </section>

      {/* 10. SECTION: SCIENTIFIC FAQ */}
      <MissionFaq
        title={isUk ? "Що вивчає BepiColombo" : "What BepiColombo Investigates"}
        description={isUk ? "Чому політ до Меркурія потребує гравітаційних маневрів, як працює термозахист і що вимірюють два орбітери." : "Why a flight to Mercury needs gravity assists, how the thermal shielding works and what the two orbiters measure."}
        questions={faqItems.map((item) => ({
          question: missionText(isUk ? item.qUk : item.qEn, isUk),
          answer: missionText(isUk ? item.aUk : item.aEn, isUk),
        }))}
        source="https://www.esa.int/Science_Exploration/Space_Science/BepiColombo"
        sourceLabel="ESA · BepiColombo"
      />

      {/* 11. SECTION: SOURCES & ACADEMIC VAULT */}
      <section className="section mission-section" id="sources" >
        <BepiColomboSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <BepiColomboFullscreen3D
            initialPart={target3DPart}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
