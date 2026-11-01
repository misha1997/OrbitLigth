import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import ParkerTrajectorySimulator from "./parker/ParkerTrajectorySimulator";
import ParkerTimeline from "./parker/ParkerTimeline";
import ParkerSolarVault from "./parker/ParkerSolarVault";
import ParkerInstrumentsPayload from "./parker/ParkerInstrumentsPayload";
import ParkerCoolingLoop from "./parker/ParkerCoolingLoop";
import ParkerTpsThermal from "./parker/ParkerTpsThermal";
import ParkerSignalsVault from "./parker/ParkerSignalsVault";
import ParkerDsnBay from "./parker/ParkerDsnBay";
import ParkerSourcesVault from "./parker/ParkerSourcesVault";
import ParkerPhotoGallery from "./parker/ParkerPhotoGallery";
import ParkerNews from "./parker/ParkerNews";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";

const MissionModelViewer = lazy(() => import("../components/missions/MissionModelViewer"));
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
    <div className="psp-page">
      {/* 1. HERO SECTION */}
      <section className="hero" id="hero" style={{ paddingBottom: 36, paddingTop: 32 }}>
        <div className="psp-wrap">
          {/* Top Telemetry Meta Row */}
          <div className="psp-meta-row">
            <div className="psp-meta-group">
              <span className="psp-dot pulse cyan" />
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>
                {isUk ? "ТЕЛЕМЕТРІЯ JPL У РЕАЛЬНОМУ ЧАСІ" : "LIVE JPL TELEMETRY STREAM"}
              </span>
              <span>/</span>
              <span>{isUk ? "Канберра DSS-43" : "Canberra DSS-43"}</span>
              <span>/</span>
              <span style={{ color: "var(--gold)" }}>{isUk ? "Активна епоха: 2026.84" : "Active Epoch: 2026.84"}</span>
            </div>
            <div className="psp-meta-group">
              <div>
                <span>{isUk ? "Затримка сигналу: " : "One-Way Light Time: "}</span>
                <strong style={{ color: "var(--psp-accent)" }}>{isUk ? "4.8 хв (288 с)" : "4.8 min (288 sec)"}</strong>
              </div>
              <span style={{ opacity: 0.3 }}>|</span>
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>NASA HORIZONS SYNCED</span>
            </div>
          </div>

          <div className="psp-hero-grid" style={{ alignItems: "center" }}>
            {/* Left: Mission Description & Telemetry Stats */}
            <div>
              <div className="psp-badge psp-badge-accent" style={{ marginBottom: 12 }}>
                <span className="psp-dot pulse accent" />
                <span>
                  {isUk
                    ? "NASA LIVING WITH A STAR // ЕКСПЕДИЦІЯ В СОНЯЧНУ КОРОНУ"
                    : "NASA LIVING WITH A STAR // CORONAL EXPEDITION"}
                </span>
                <span>•</span>
                <span style={{ color: "var(--gold)" }}>6.16M KM PERIHELION</span>
              </div>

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

              <h1 className="psp-hero-title">
                Parker Solar Probe: <br />
                <span style={{ color: "var(--psp-accent)" }}>
                  {isUk ? "ДОТИК ДО СОНЦЯ" : "TOUCHING THE SUN"}
                </span>
              </h1>

              <p className="psp-hero-sub">
                {isUk
                  ? "Перший в історії космічний апарат людства, що прорвав критичну межу Альфвена та занурився у плазму сонячної корони з температурою понад 1 000 000 °C. Захищений лише 11.4-сантиметровим щитом із вуглецевої піни, Parker відкриває секрети сонячного вітру на екстремальних швидкостях."
                  : "Humanity's first spacecraft to pierce the Alfvén critical surface and plunge directly into million-degree coronal plasma. Shielded by an 11.4 cm carbon-foam shield, Parker unlocks solar wind secrets at record speeds."}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) - Above Action Buttons (Matching New Horizons) */}
              <div className="psp-telemetry-cluster" style={{ marginBottom: 24 }}>
                <div className="psp-telemetry-item">
                  <span className="psp-telemetry-k">{isUk ? "ВІДСТАНЬ ДО СОНЦЯ" : "CLOSEST APPROACH"}</span>
                  <span className="psp-telemetry-v">
                    6.16 <span>{isUk ? "млн км" : "M km"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>
                    {isUk ? "0.041 AU (Рекорд)" : "0.041 AU (Record)"}
                  </span>
                </div>
                <div className="psp-telemetry-item">
                  <span className="psp-telemetry-k">{isUk ? "ШВИДКІСТЬ" : "TOP VELOCITY"}</span>
                  <span className="psp-telemetry-v" style={{ color: "var(--psp-accent)" }}>
                    692,000 <span>{isUk ? "км/год" : "km/h"}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {isUk ? "192.2 км/с (Перигелій)" : "192.2 km/s (Perihelion)"}
                  </span>
                </div>
                <div className="psp-telemetry-item">
                  <span className="psp-telemetry-k">{isUk ? "ТЕМПЕРАТУРА ЩИТА" : "SHIELD TEMPERATURE"}</span>
                  <span className="psp-telemetry-v" style={{ color: "var(--gold)" }}>
                    1,370 <span>°C</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>
                    {isUk ? "Системи: +30 °C" : "Avionics: +30 °C"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="psp-hero-actions">
                <a
                  href="#tps-thermal"
                  className="psp-btn-primary"
                >
                  <span>{isUk ? "Дослідити Щит TPS (11.4 см) →" : "Inspect TPS Shield (11.4 cm) →"}</span>
                </a>
                <a
                  href="#trajectory"
                  className="psp-btn-secondary"
                >
                  {isUk ? "3D-траєкторія" : "3D Orbit Trajectory"}
                </a>
                <button
                  type="button"
                  className="psp-btn-secondary"
                  onClick={() => handleOpen3DWithInst("tps")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{isUk ? "3D Лабораторія" : "3D Model Lab"}</span>
                </button>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer (Matching New Horizons) */}
            <Suspense
              fallback={
                <div
                  className="tele3d-hero-placeholder"
                  role="status"
                  aria-label={modelUi.loading}
                >
                  <span className="tele3d-spinner" />
                </div>
              }
            >
              <div>
                <MissionModelViewer
                  key="parker"
                  model={{ url: "/parker/models/parker.glb", direction: [1, 0.7, 1.2] }}
                  name="Parker Solar Probe"
                  stats={stats}
                  ui={modelUi}
                  fallbackImage="/parker/images/parker_corona_hd.jpg"
                  fallbackAlt={isUk ? "3D-модель Parker Solar Probe" : "Parker Solar Probe 3D Model"}
                  onOpenFullscreen={() => handleOpen3DWithInst("tps")}
                />
              </div>
            </Suspense>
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

      {/* 2. SECTION: 3D TRAJECTORY & VENUS GRAVITY ASSISTS */}
      <section className="section" id="trajectory" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerTrajectorySimulator />
      </section>

      {/* 3. SECTION: MISSION CHRONOLOGY & TIMELINE */}
      <section className="section" id="timeline" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerTimeline />
      </section>

      {/* 4. SECTION: 8K SOLAR DISCOVERIES VAULT & SPECTRAL ANALYSIS */}
      <section className="section" id="science" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerSolarVault />
      </section>

      {/* 4B. SECTION: MISSION PHOTO GALLERY & HISTORIC PHOTOGRAPHY */}
      <section className="section" id="gallery" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerPhotoGallery />
      </section>

      {/* 5. SECTION: SPACECRAFT ANATOMY & SCIENTIFIC PAYLOAD SUITE */}
      <section className="section" id="instruments" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: CLOSED-LOOP HYDRAULIC COOLING SUBSYSTEM */}
      <section className="section" id="cooling-loop" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerCoolingLoop />
      </section>

      {/* 7. SECTION: TPS THERMAL GRADIENT (11.4 CM SHIELD) */}
      <section className="section" id="tps-thermal" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerTpsThermal />
      </section>

      {/* 8. SECTION: SOLAR AUDIOSPHERE & PLASMA WAVE SYNTHESIZER */}
      <section className="section" id="audio-synth" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerSignalsVault />
      </section>

      {/* 9. SECTION: DEEP SPACE NETWORK TRACKING BAY */}
      <section className="section" id="dsn" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerDsnBay />
      </section>

      {/* 9B. SECTION: MISSION NEWS & BREAKTHROUGH DISPATCHES */}
      <section className="section" id="news" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerNews />
      </section>

      {/* 10. QUESTIONS & SCIENTIFIC FAQ ACCORDION (Matching New Horizons) */}
      <section className="section" id="questions" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <div className="psp-wrap">
          <div className="psp-section-head">
            <div className="psp-badge psp-badge-cyan" style={{ marginBottom: 12 }}>
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? "НАУКОВИЙ ДОВІДНИК // ЧАСТІ ЗАПИТАННЯ" : "SCIENCE GUIDE // FAQ"}</span>
            </div>
            <h2 className="psp-section-title">
              {guide.title || (isUk ? "Що вимірює Parker Solar Probe" : "What Parker Measures")}
            </h2>
            <p className="psp-section-sub">
              {isUk
                ? "Відповіді на фундаментальні запитання про екстремальну термодинаміку, захист корисного навантаження та фізику сонячного вітру."
                : "Fundamental answers regarding extreme coronal thermodynamics, payload thermal preservation, and solar wind physics."}
            </p>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {guide.items?.map((item) => (
              <details
                key={item.question}
                className="psp-faq-card"
              >
                <summary>
                  <span>{item.question}</span>
                  <span className="psp-faq-toggle">+</span>
                </summary>
                <p>
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          {guide.source && (
            <p style={{ marginTop: 24, fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              <span>{isUk ? "Офіційне першоджерело: " : "Official Source: "}</span>
              <a
                href={guide.source}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--psp-accent)", textDecoration: "none" }}
              >
                {guide.sourceLabel || "NASA · Parker Solar Probe"} ↗
              </a>
            </p>
          )}
        </div>
      </section>

      {/* 11. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY (With Back Actions at the Very End) */}
      <section className="section" id="sources" style={{ paddingTop: 32, paddingBottom: 64 }}>
        <ParkerSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={null}>
          <ParkerFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
