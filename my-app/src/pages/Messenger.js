import MissionPageNav from "../components/missions/MissionPageNav";
import "../styles/mission-design.css";
import MissionFaq from "../components/missions/MissionFaq";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import MessengerTrajectorySimulator from "./messenger/MessengerTrajectorySimulator";
import MessengerThermalShield from "./messenger/MessengerThermalShield";
import MessengerPolarIceVault from "./messenger/MessengerPolarIceVault";
import MessengerInstrumentsPayload from "./messenger/MessengerInstrumentsPayload";

import MessengerPhotoGallery from "./messenger/MessengerPhotoGallery";
import MessengerDsnBay from "./messenger/MessengerDsnBay";
import MissionNews from "../components/missions/MissionNews";
import { MissionDataArchive, MissionJourney, MissionVideo } from "../components/missions/MissionResearch";
import { MercuryEvidence } from "../components/missions/MissionSurfaceEvidence";
import MessengerSourcesVault from "./messenger/MessengerSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/messenger.css";

const MessengerFullscreen3D = lazy(() => import("./messenger/MessengerFullscreen3D"));

export default function Messenger() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("messenger");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("sunshade");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "sunshade");
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "3 Aug 2004 (Delta II)" },
    { label: isUk ? "Вихід на орбіту" : "Orbit Insertion", value: "18 Mar 2011 (MOI)" },
    { label: isUk ? "Кількість витків" : "Orbits Completed", value: "4 105 витків" },
    { label: isUk ? "Тепловий щит" : "Heat Shield", value: "Nextel Кераміка (+450°C)" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі MESSENGER…" : "Loading MESSENGER 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель зонда MESSENGER" : "Interactive MESSENGER Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Як MESSENGER вижив біля Сонця без важкої активної системи охолодження?",
      qEn: "How did MESSENGER survive near the Sun without heavy active cooling?",
      aUk:
        "Апарат захищав напівциліндричний вигнутий щит із високотемпературної керамічної тканини Nextel, закріплений на титанових термоізоляційних фермах. Він відбивав понад 85% падучого сонячного світла і нагрівався до +450 °C, тоді як уся бортова електроніка та інструменти знаходилися в глибокій тіні позаду щита при кімнатній температурі +20 °C.",
      aEn:
        "The spacecraft was protected by a curved sunshade woven from high-temperature Nextel ceramic cloth mounted on titanium standoffs. It reflected >85% of solar radiation, absorbing heat up to +450 °C while keeping sensitive avionics and science instruments safely shaded at +20 °C.",
    },
    {
      qUk: "Чому на Меркурії є водяний лід, якщо вдень там плавиться свинець?",
      qEn: "Why does Mercury possess water ice if lead melts on its dayside?",
      aUk:
        "Вісь обертання Меркурія практично перпендикулярна до площини орбіти (нахил лише 0.03°). Через це сонячні промені ковзають уздовж горизонту біля полюсів, і дно глибоких ударних кратерів (Прокоф'єв, Кандінський) ніколи не бачить сонця. У цих вічних «холодних пастках» температура тримається нижче -173 °C (100 K), що дозволяє льоду з кометних ударів зберігатися мільярди років.",
      aEn:
        "Mercury's rotational axis has virtually zero tilt (0.03°). Solar rays graze the poles tangentially, meaning the deep floors of polar craters (Prokofiev, Kandinsky) remain in perpetual shadow. In these cryogenic cold traps under -173 °C (100 K), cometary water ice remains thermodynamically stable indefinitely.",
    },
    {
      qUk: "Що таке «hollows» і чому вони здивували геологів?",
      qEn: "What are 'hollows' and why did they surprise planetary geologists?",
      aUk:
        "«Hollows» (порожнечі) — це мілкі безкратерні западини неправильної форми з надяскравими світлими обідками на дні свіжих кратерів. Їхня незайманість свідчить про те, що невідомі леткі мінерали (ймовірно, сполуки сірки чи хлоридів) випаровуються просто зараз у сучасну геологічну епоху під дією сонячного вітру та вакууму.",
      aEn:
        "Hollows are fresh, shallow rimless depressions with high-albedo halos carpeting crater floors and central peaks. Completely lacking superposed microcraters, they prove volatile minerals (sulfides or chlorides) are actively sublimating into the vacuum in the modern geological epoch.",
    },
    {
      qUk: "Чому в ядра Меркурія така аномальна маса порівняно з іншими планетами?",
      qEn: "Why is Mercury's iron core anomalously massive compared to Earth?",
      aUk:
        "Гравітаційні та магнітні вимірювання MESSENGER підтвердили, що залізне ядро має радіус понад 2 000 км і становить 85% від усього радіуса планети (для порівняння, ядро Землі — лише 55%). Це свідчить про те, що прото-Меркурій пережив грандіозне лобове зіткнення з протопланетою, яке здерло більшу частину його скелястої силікатної мантії.",
      aEn:
        "Radio Doppler gravity science confirmed Mercury's iron-rich core spans over 2,000 km radius, accounting for roughly 85% of planetary radius (compared to 55% for Earth). This confirms an ancient catastrophic collision that stripped away most of the original silicate mantle.",
    },
  ];

  return (
    <div className="msgr-page mission-page">
      {/* 1. HERO SECTION */}
      <section className="hero mission-hero" id="hero" >
        <div className="msgr-wrap">
          <div className="msgr-hero-grid mission-hero-grid">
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
                {missionText(isUk ? "ПЛАНЕТАРНА ГЕОХІМІЯ ТА ПОЛЯРНИЙ ЛІД" : "PLANETARY GEOCHEMISTRY & POLAR VOLATILES", isUk)}
              </p>

              <h1 className="msgr-hero-title mission-hero-title">
                MESSENGER: <br />
                <span style={{ color: "var(--msgr-accent)" }}>
                  {missionText(isUk ? "ПІДКОРЕННЯ МЕРКУРІЯ" : "UNVEILING MERCURY", isUk)}
                </span>
              </h1>

              <p className="msgr-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Перший в історії штучний супутник Меркурія. Подолавши 7.9 мільярдів кілометрів через 6 гравітаційних маневрів, зонд вперше повністю картографував поверхню, підтвердив наявність водяного льоду в полярних кратерах та розкрив велетенське рідке залізне ядро планети."
                  : "Humanity's first orbital explorer of Mercury. Traversing 7.9 billion km via 6 planetary gravity assists, MESSENGER mapped 100% of the surface, confirmed water ice in polar cold traps, and probed an immense molten iron core.", isUk)}
              </p>

              {/* Real-time Telemetry Cluster (3 Cards) */}
              <div className="msgr-telemetry-cluster mission-hero-facts">
                <div className="msgr-telemetry-item mission-hero-fact">
                  <span className="msgr-telemetry-k mission-fact-label">{missionText(isUk ? "ВІДСТАНЬ ДО СОНЦЯ" : "SOLAR DISTANCE", isUk)}</span>
                  <span className="msgr-telemetry-v mission-fact-value">
                    46.0 <span>{missionText(isUk ? "млн км" : "M km", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>{missionText("0.31 AU (Перигелій)", isUk)}</span>
                </div>

                <div className="msgr-telemetry-item mission-hero-fact">
                  <span className="msgr-telemetry-k mission-fact-label">{missionText(isUk ? "ТЕМПЕРАТУРА ЩИТА" : "SHIELD HEAT", isUk)}</span>
                  <span className="msgr-telemetry-v mission-fact-value" style={{ color: "var(--msgr-heat)" }}>
                    +450 <span>°C</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>
                    {missionText(isUk ? "Авіоніка: +20 °C" : "Cold deck: +20 °C", isUk)}
                  </span>
                </div>

                <div className="msgr-telemetry-item mission-hero-fact">
                  <span className="msgr-telemetry-k mission-fact-label">{missionText(isUk ? "ОТРИМАНО ЗНІМКІВ" : "IMAGES RETURNED", isUk)}</span>
                  <span className="msgr-telemetry-v mission-fact-value" style={{ color: "var(--msgr-accent)" }}>
                    289,000+
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "100% поверхні планети" : "100% surface mapped", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="msgr-hero-actions mission-hero-actions">
                <a href="#thermal-shield" className="msgr-btn-primary mission-btn-primary">
                  <span>{missionText(isUk ? "Дослідити Щит Nextel (+450°C) →" : "Inspect Nextel Shield (+450°C) →", isUk)}</span>
                </a>
                <a href="#trajectory" className="msgr-btn-secondary mission-btn-secondary">
                  {missionText(isUk ? "3D-Орбіта" : "3D Orbit Trajectory", isUk)}
                </a>
                <button
                  type="button"
                  className="msgr-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("sunshade")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="messenger"
                model={{ url: "/messenger/models/messenger.glb", direction: [1, 0.7, 1.2] }}
                name="MESSENGER"
                stats={stats}
                ui={modelUi}
                onOpenFullscreen={() => handleOpen3DWithInst("sunshade")}
              />
            </div>
          </div>

          {/* Bottom Milestone Preview Strip */}
          <div className="msgr-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="msgr-dot pulse accent" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--gold)" }}>
                  {missionText(isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 2004–2015" : "KEY MISSION MILESTONES // 2004–2015", isUk)}
                </span>
              </div>
            </div>

            <div className="msgr-milestone-grid">
              <div className="msgr-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>03.08.2004</span>
                  <span>🚀</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт Delta II 7925H" : "Delta II 7925H Liftoff", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Запуск із мису Канаверал, початок 7.9 млрд км подорожі" : "Launch from Cape Canaveral, beginning 7.9B km journey", isUk)}
                </p>
              </div>

              <div className="msgr-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-cyan)" }}>
                  <span>2005–2009</span>
                  <span>☿</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "6 Гравітаційних Маневрів" : "6 Planetary Flybys", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "1 проліт Землі, 2 прольоти Венери, 3 прольоти Меркурія" : "1 Earth, 2 Venus, 3 Mercury gravity assists", isUk)}
                </p>
              </div>

              <div className="msgr-milestone-card active">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-heat)" }}>
                  <span style={{ fontWeight: 700 }}>18.03.2011</span>
                  <span style={{ color: "var(--gold)" }}>{missionText(isUk ? "ІСТОРИЧНО" : "HISTORIC", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Вихід на орбіту (MOI)" : "Mercury Orbit Insertion", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Перший штучний супутник на орбіті Меркурія" : "First artificial satellite to orbit Mercury", isUk)}
                </p>
              </div>

              <div className="msgr-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)" }}>
                  <span>30.04.2015</span>
                  <span>💥</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Фінальний Удар (Impact)" : "Final Surface Impact", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Удар на швидкості 3.91 км/с після 4 105 витків" : "Impact at 3.91 km/s completing 4,105 orbits", isUk)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="messenger" />

      <MissionJourney mission="messenger" isUk={isUk} />

      {/* 2. SECTION: KEPLERIAN TRAJECTORY & FLYBYS */}
      <section className="section mission-section" id="trajectory" >
        <MessengerTrajectorySimulator />
      </section>

      {/* 3. SECTION: THERMODYNAMIC NEXTEL SUNSHIELD */}
      <section className="section mission-section" id="thermal-shield" >
        <MessengerThermalShield />
      </section>

      {/* 4. SECTION: POLAR WATER ICE & CRATER COLD TRAPS */}
      <section className="section mission-section" id="polar-ice" >
        <MessengerPolarIceVault />
      </section>

      {/* 5. SECTION: SPACECRAFT ANATOMY & PAYLOAD SUITE */}
      <section className="section mission-section" id="instruments" >
        <MessengerInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: ACOUSTIC SONIFICATION & RADIO WAVE SYNTHESIZER */}


      <MercuryEvidence isUk={isUk} />
      <MissionDataArchive mission="messenger" isUk={isUk} />

      {/* 7. SECTION: 8K PHOTOMETRIC VAULT & HISTORIC GALLERY */}
      <section className="section mission-section" id="gallery" >
        <MessengerPhotoGallery />
        <MissionVideo mission="messenger" isUk={isUk} />
      </section>

      {/* 8. SECTION: DEEP SPACE NETWORK TRACKING BAY */}
      <section className="section mission-section" id="dsn" >
        <details className="mission-research mission-research-details">
          <summary>{isUk ? "Зв’язок із Землею" : "Communications with Earth"}</summary>
          <MessengerDsnBay />
        </details>
      </section>

      {/* 9. SECTION: HISTORIC SCIENTIFIC HIGHLIGHTS */}
      <section className="section mission-section" id="news" >
        <MissionNews mission="messenger" language={isUk ? "uk" : "en"} embedded title={isUk ? "Новини місії" : "Mission news"} />
      </section>

      {/* 10. QUESTIONS & SCIENTIFIC FAQ ACCORDION */}
      <MissionFaq
        title={isUk ? "Що MESSENGER відкрив на Меркурії" : "What MESSENGER Discovered at Mercury"}
        description={isUk ? "Як MESSENGER досліджував полярний лід, магнітне поле й ядро Меркурія та як його захищали від Сонця." : "How MESSENGER studied Mercury’s polar ice, magnetic field and core, and how it was shielded from the Sun."}
        questions={faqItems.map((item) => ({
          question: missionText(isUk ? item.qUk : item.qEn, isUk),
          answer: missionText(isUk ? item.aUk : item.aEn, isUk),
        }))}
        source="https://science.nasa.gov/mission/messenger/"
        sourceLabel="NASA Science · MESSENGER"
      />

      {/* 11. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY */}
      <section className="section mission-section" id="sources" >
        <MessengerSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <MessengerFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
