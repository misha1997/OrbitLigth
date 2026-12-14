import MissionFaq from "../components/missions/MissionFaq";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import "../styles/mission-design.css";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import ParkerTimeline from "./parker/ParkerTimeline";
import ParkerSolarVault from "./parker/ParkerSolarVault";
import ParkerInstrumentsPayload from "./parker/ParkerInstrumentsPayload";
import ParkerCoolingLoop from "./parker/ParkerCoolingLoop";
import ParkerTpsThermal from "./parker/ParkerTpsThermal";
import MissionSectionHeader from "../components/missions/MissionSectionHeader";
import MissionCommunications from "../components/missions/MissionCommunications";
import ParkerSourcesVault from "./parker/ParkerSourcesVault";
import ParkerPhotoGallery from "./parker/ParkerPhotoGallery";
import ParkerNews from "./parker/ParkerNews";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";

const ParkerFullscreen3D = lazy(() => import("./parker/ParkerFullscreen3D"));

export default function Parker() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("parker");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("tps");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "tps");
    setShow3D(true);
  };

  const guide = t("parker.reading", { returnObjects: true }) || {};
  const { communication, science } = t("missionDetail.parker", { returnObjects: true });

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "12 Aug 2018" },
    { label: isUk ? "Перигелій" : "Closest approach", value: "6.16 млн км (0.04 AU)" },
    { label: isUk ? "Рекордна швидкість" : "Top speed", value: "692 000 км/год" },
    { label: isUk ? "Тепловий щит" : "Heat shield", value: "11.4 см C-C (1370°C)" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі…" : "Loading 3D model…",
    subtitle: isUk ? "Інтерактивна модель Parker Solar Probe" : "Interactive Parker Solar Probe model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  return (
    <div className="psp-page mission-page">
      {/* 1. HERO SECTION */}
      <section className="hero mission-hero" id="hero" >
        <div className="psp-wrap">
          <div className="psp-hero-grid mission-hero-grid" style={{ alignItems: "center" }}>
            {/* Left: Mission Description & Telemetry Stats */}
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
                {isUk ? "ДОСЛІДЖЕННЯ СОНЯЧНОЇ КОРОНИ ТА ВІТРУ" : "SOLAR CORONA & WIND EXPLORATION"}
              </p>

              <h1 className="psp-hero-title mission-hero-title">
                Parker Solar Probe: <br />
                <span style={{ color: "var(--psp-accent)" }}>
                  {isUk ? "ДОТИК ДО СОНЦЯ" : "TOUCHING THE SUN"}
                </span>
              </h1>

              <p className="psp-hero-sub mission-hero-description">
                {isUk
                  ? "Перший в історії космічний апарат людства, що прорвав критичну межу Альфвена та занурився у плазму сонячної корони з температурою понад 1 000 000 °C. Захищений лише 11.4-сантиметровим щитом із вуглецевої піни, Parker відкриває секрети сонячного вітру на екстремальних швидкостях."
                  : "Humanity's first spacecraft to pierce the Alfvén critical surface and plunge directly into million-degree coronal plasma. Shielded by an 11.4 cm carbon-foam shield, Parker unlocks solar wind secrets at record speeds."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) - Above Action Buttons (Matching New Horizons) */}
              <div className="psp-telemetry-cluster mission-hero-facts" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item mission-hero-fact">
                  <span className="psp-telemetry-k mission-fact-label">{isUk ? "ВІДСТАНЬ ДО СОНЦЯ" : "CLOSEST APPROACH"}</span>
                  <span className="psp-telemetry-v mission-fact-value">
                    6.16 <span>{isUk ? "млн км" : "M km"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>
                    {isUk ? "0.041 AU (Рекорд)" : "0.041 AU (Record)"}
                  </span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact">
                  <span className="psp-telemetry-k mission-fact-label">{isUk ? "ШВИДКІСТЬ" : "TOP VELOCITY"}</span>
                  <span className="psp-telemetry-v mission-fact-value" style={{ color: "var(--psp-accent)" }}>
                    692,000 <span>{isUk ? "км/год" : "km/h"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {isUk ? "192.2 км/с (Перигелій)" : "192.2 km/s (Perihelion)"}
                  </span>
                </div>
                <div className="psp-telemetry-item mission-hero-fact">
                  <span className="psp-telemetry-k mission-fact-label">{isUk ? "ТЕМПЕРАТУРА ЩИТА" : "SHIELD TEMPERATURE"}</span>
                  <span className="psp-telemetry-v mission-fact-value" style={{ color: "var(--gold)" }}>
                    1,370 <span>°C</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>
                    {isUk ? "Системи: +30 °C" : "Avionics: +30 °C"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions mission-hero-actions">
                <a
                  href="#tps-thermal"
                  className="psp-btn-primary mission-btn-primary"
                >
                  <span>{isUk ? "Дослідити Щит TPS (11.4 см) →" : "Inspect TPS Shield (11.4 cm) →"}</span>
                </a>
                <a
                  href="#trajectory"
                  className="psp-btn-secondary mission-btn-secondary"
                >
                  {isUk ? "3D-траєкторія" : "3D Orbit Trajectory"}
                </a>
                <button
                  type="button"
                  className="psp-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("tps")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{isUk ? "3D Лабораторія" : "3D Model Lab"}</span>
                </button>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer (Matching New Horizons) */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="parker"
                model={{ url: "/parker/models/parker.glb", direction: [1, 0.7, 1.2] }}
                name="Parker Solar Probe"
                stats={stats}
                ui={modelUi}
                preview
                previewActive={!show3D}
                fallbackImage="/parker/images/parker_corona_hd.jpg"
                fallbackAlt={isUk ? "Ілюстрація Parker Solar Probe біля Сонця" : "Illustration of Parker Solar Probe near the Sun"}
                onOpenFullscreen={() => handleOpen3DWithInst("tps")}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip (Matching New Horizons) */}
          <div className="psp-milestones-bar">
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
                <span className="psp-dot pulse accent" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 2018–2026+" : "KEY MISSION MILESTONES // 2018–2026+"}
                </span>
              </div>
              <a
                href="#timeline"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--psp-cyan)",
                  textDecoration: "none",
                }}
              >
                {isUk ? "Повна хронологія →" : "Full Timeline →"}
              </a>
            </div>

            <div className="psp-milestone-grid">
              <a href="#timeline" className="psp-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--text-dim)",
                  }}
                >
                  <span>12.08.2018</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт Delta IV Heavy" : "Delta IV Heavy Liftoff"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Енергія C3 = 154 км²/с², курс до Венери" : "C3 = 154 km²/s², direct injection to Venus"}
                </p>
              </a>

              <a href="#timeline" className="psp-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--psp-cyan)",
                  }}
                >
                  <span>03.10.2018</span>
                  <span>♀</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Проліт Венери 1 з 7" : "Venus Flyby 1 of 7"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Перше гравітаційне зрізання швидкості" : "First gravitational deceleration maneuver"}
                </p>
              </a>

              <a href="#timeline" className="psp-milestone-card active">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--psp-flare)",
                  }}
                >
                  <span style={{ fontWeight: 700 }}>28.04.2021</span>
                  <span style={{ color: "var(--gold)" }}>{isUk ? "ПРОРИВ" : "HISTORIC"}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Дотик до Сонця (Альфвен)" : "Touching the Sun (Alfvén)"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Перетин критичної поверхні на 18.8 Rs" : "Crossed Alfvén surface into the corona"}
                </p>
              </a>

              <a href="#timeline" className="psp-milestone-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--gold)",
                  }}
                >
                  <span>24.12.2024</span>
                  <span>{isUk ? "РЕКОРД" : "RECORD"}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Перигелій 6.16 млн км" : "6.16M km Perihelion"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "692 000 км/год, щит нагрівся до 1 370 °C" : "692,000 km/h, shield reached 1,370 °C"}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="parker" />
      <MissionFlight mission="parker" aliases={["trajectory"]} />

      {/* 3. SECTION: MISSION CHRONOLOGY & TIMELINE */}
      <section className="section mission-section" id="timeline" >
        <ParkerTimeline />
      </section>

      {/* 4. SECTION: 8K SOLAR DISCOVERIES VAULT & SPECTRAL ANALYSIS */}
      <section className="section mission-section" id="science" >
        <ParkerSolarVault />
      </section>

      {/* 4B. SECTION: MISSION PHOTO GALLERY & HISTORIC PHOTOGRAPHY */}
      <section className="section mission-section" id="gallery" >
        <ParkerPhotoGallery />
      </section>

      {/* 5. SECTION: SPACECRAFT ANATOMY & SCIENTIFIC PAYLOAD SUITE */}
      <section className="section mission-section" id="instruments" >
        <ParkerInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: CLOSED-LOOP HYDRAULIC COOLING SUBSYSTEM */}
      <section className="section mission-section" id="cooling-loop" >
        <ParkerCoolingLoop />
      </section>

      {/* 7. SECTION: TPS THERMAL GRADIENT (11.4 CM SHIELD) */}
      <section className="section mission-section" id="tps-thermal" >
        <ParkerTpsThermal />
      </section>

      {/* 8. SECTION: SOLAR AUDIOSPHERE & PLASMA WAVE SYNTHESIZER */}
      <section className="section mission-section" id="signals">
        <div className="psp-wrap">
          <MissionSectionHeader title={isUk ? "Архів сигналів Parker" : "Parker signal archive"} description={communication.body} />
          <ul className="mission-source-list">
            {[{ title: communication.title, source: communication.source }, ...science.slice(0, 2)].map(({ title, source }) => (
              <li key={source}><a href={source} target="_blank" rel="noopener noreferrer">NASA · {title} ↗</a></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. SECTION: DEEP SPACE NETWORK TRACKING BAY */}
      <section className="section mission-section" id="dsn" >
        <div className="psp-wrap"><MissionCommunications mission="parker" /></div>
      </section>

      {/* 9B. SECTION: MISSION NEWS & BREAKTHROUGH DISPATCHES */}
      <section className="section mission-section" id="news" >
        <ParkerNews />
      </section>

      {/* 10. QUESTIONS & SCIENTIFIC FAQ ACCORDION (Matching New Horizons) */}
      <MissionFaq title={guide.title || (isUk ? "Що вимірює Parker Solar Probe" : "What Parker Measures")}
        description={isUk
                ? "Відповіді на фундаментальні запитання про екстремальну термодинаміку, захист корисного навантаження та фізику сонячного вітру."
                : "Fundamental answers regarding extreme coronal thermodynamics, payload thermal preservation, and solar wind physics."}
        questions={guide.items || []} source={guide.source}
        sourceLabel={guide.sourceLabel || "NASA · Parker Solar Probe"} />

      {/* 11. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY (With Back Actions at the Very End) */}
      <section className="section mission-section" id="sources" >
        <ParkerSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <ParkerFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
