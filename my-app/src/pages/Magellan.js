import MissionPageNav from "../components/missions/MissionPageNav";
import "../styles/mission-design.css";
import MissionFaq from "../components/missions/MissionFaq";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import MagellanRadarVault from "./magellan/MagellanRadarVault";
import MagellanAerobrakingSimulator from "./magellan/MagellanAerobrakingSimulator";
import MagellanTrajectorySimulator from "./magellan/MagellanTrajectorySimulator";
import MagellanInstrumentsPayload from "./magellan/MagellanInstrumentsPayload";

import MagellanPhotoGallery from "./magellan/MagellanPhotoGallery";
import MagellanDsnBay from "./magellan/MagellanDsnBay";
import MissionNews from "../components/missions/MissionNews";
import { MissionDataArchive, MissionJourney, MissionVideo } from "../components/missions/MissionResearch";
import { VenusEvidence } from "../components/missions/MissionSurfaceEvidence";
import MagellanSourcesVault from "./magellan/MagellanSourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/magellan.css";

const MagellanFullscreen3D = lazy(() => import("./magellan/MagellanFullscreen3D"));

export default function Magellan() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("magellan");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("hga");

  const handleOpen3DWithInst = (instKey) => {
    setTarget3DInst(instKey || "hga");
    setShow3D(true);
  };

  const stats = [
    { label: isUk ? "Запуск" : "Launch", value: "4 May 1989 (STS-30)" },
    { label: isUk ? "Покриття Венери" : "Venus Coverage", value: "98% поверхні у SAR" },
    { label: isUk ? "Роздільність SAR" : "SAR Resolution", value: "75–120 м/піксель" },
    { label: isUk ? "Аерогальмування" : "Aerobraking", value: "1-е в історії (730 витків)" },
  ];

  const modelUi = {
    open: isUk ? "3D" : "3D",
    loading: isUk ? "Завантаження 3D-моделі Magellan…" : "Loading Magellan 3D model…",
    subtitle: isUk ? "Інтерактивна 3D-модель апарата Magellan" : "Interactive Magellan Spacecraft 3D Model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
  };

  const faqItems = [
    {
      qUk: "Чому для вивчення Венери був потрібен саме радар із синтезованою апертурою (SAR)?",
      qEn: "Why was a Synthetic Aperture Radar (SAR) indispensable for exploring Venus?",
      aUk:
        "Атмосфера Венери складається з вуглекислого газу під тиском 92 атмосфери та вкрита вічним шаром непрозорих хмар концентрованої сірчаної кислоти завтовшки 20 км. Звичайні оптичні камери бачать лише жовту імлу. Радарні мікрохвилі S-діапазону (12.6 см) проходять крізь хмари як крізь скло, вимірюючи шорсткість та висоту поверхні з точністю до десятків метрів.",
      aEn:
        "Venus is shrouded by a 20-km thick ceiling of concentrated sulfuric acid clouds immersed in a 92-bar carbon dioxide atmosphere, rendering optical cameras useless. Microwave radar waves at 12.6 cm penetrate acid clouds completely unattenuated, mapping surface elevation, basalt roughness, and tectonic scarps down to tens of meters.",
    },
    {
      qUk: "Як Magellan здійснив перше в історії міжпланетне аерогальмування?",
      qEn: "How did Magellan pull off the world's first planetary aerobraking?",
      aUk:
        "Після завершення трьох циклів радарної зйомки вчені хотіли отримати низьку кругову орбіту для вимірювання гравітаційного поля, проте ракетного палива майже не залишилося. У 1993 році апарат розвернули великою 3.7-метровою антеною вперед і занурили у верхню мезосферу на висоті 140 км. Опір повітря за 730 витків безпечно загальмував зонд і скоротив орбітальний період з 3.25 годин до 94 хвилин без жодного грама палива.",
      aEn:
        "After three radar mapping cycles, engineers sought a circular orbit for gravity mapping but lacked hydrazine. In 1993, they flew the 3.7-meter dish blunt-forward into the upper mesosphere at 140 km altitude. Over 730 successive sweeps, atmospheric friction safely trimmed the apoapsis from 8,500 km down to 540 km, proving propellantless circularization for future spaceflight.",
    },
    {
      qUk: "Чому на Венері так мало ударних кратерів і де тектоніка плит?",
      qEn: "Why does Venus have so few impact craters and no plate tectonics?",
      aUk:
        "Magellan виявив на всій планеті лише близько 900 ударних кратерів, причому вони випадково розкидані по всій кулі. Це доводить, що 300–500 мільйонів років тому вся кора Венери була глобально залита лавою внаслідок катастрофічного теплового вибуху мантії («catastrophic resurfacing event»). Через відсутність води базальтова кора занадто жорстка для розколювання на літосферні плити, і тепло накопичується всередині до періодичних глобальних катастроф.",
      aEn:
        "Magellan counted fewer than 1,000 impact craters globally, randomly distributed across the globe. This proves the entire planetary crust was repaved 300–500 million years ago in a global volcanic resurfacing event. Lacking water to lubricate subduction zones, the thick lithosphere cannot sustain plate tectonics, leading to episodic cataclysmic magma purges.",
    },
    {
      qUk: "Що таке «металевий сніг» на вершинах венеріанських гір?",
      qEn: "What is the 'metallic heavy-metal snow' capping Venusian mountains?",
      aUk:
        "Радіометричні та радарні вимірювання показали, що на висотах понад 2.5–3 км (наприклад, на схилах Маат Монс та гір Максвелла) радіовипромінювальна здатність поверхні різко падає, а радіолокаційне відбиття стає дзеркально яскравим. Вчені встановили, що в пекельній спеці низовин (+465 °C) випаровуються важкі метали (телур, бісмут, сульфід свинцю), які потім конденсуються на холодніших гірських вершинах у вигляді тонкого блискучого металевого шару «інею».",
      aEn:
        "Radiometer measurements revealed that above 2.5 km elevation on peaks like Maat Mons, microwave emissivity drops precipitously while radar reflectivity turns brilliant. Under scorching lowland heat (+465 °C), heavy volatile metals like bismuth, tellurium, and lead sulfide vaporize, condensing onto cooler high-altitude summits as a lustrous semiconductor frost.",
    },
  ];

  return (
    <div className="mgn-page mission-page">
      {/* 1. HERO STAGE */}
      <section className="hero mission-hero" id="hero" >
        <div className="mgn-wrap">
          <div className="mgn-hero-grid mission-hero-grid">
            {/* Left: Overview, Lead & Telemetry Stats */}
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
                {missionText(isUk ? "СИНТЕТИЧНИЙ АПЕРТУРНИЙ РАДАР ТА АЕРОГАЛЬМУВАННЯ" : "SYNTHETIC APERTURE RADAR & AEROBRAKING", isUk)}
              </p>

              <h1 className="mgn-hero-title mission-hero-title">
                Magellan: <br />
                <span style={{ color: "var(--mgn-accent)" }}>
                  {missionText(isUk ? "ПІД КРИЛОМ ВЕНЕРИ" : "PIERCING VENUS", isUk)}
                </span>
              </h1>

              <p className="mgn-hero-sub mission-hero-description">
                {missionText(isUk
                  ? "Легендарний венеріанський картограф NASA. Оснащений 12.6-см синтезованим радаром SAR та 3.7-метровою антеною, Magellan вперше в історії пронизав непрозору ковдру сірчаних хмар, картографував 98% поверхні та провів перше у світі міжпланетне аерогальмування."
                  : "NASA's premier radar explorer of Venus. Armed with a 12.6 cm synthetic aperture radar and a 3.7-meter dish, Magellan pierced the planet's suffocating sulfuric acid veil, mapped 98% of the surface, and executed humanity's first interplanetary aerobraking.", isUk)}
              </p>

              {/* Telemetry Cluster */}
              <div className="mgn-telemetry-cluster mission-hero-facts">
                <div className="mgn-telemetry-item mission-hero-fact">
                  <span className="mgn-telemetry-k mission-fact-label">{missionText(isUk ? "ПОКРИТТЯ ПОВЕРХНІ" : "SURFACE MAPPED", isUk)}</span>
                  <span className="mgn-telemetry-v mission-fact-value">
                    98% <span>{missionText(isUk ? "кулі" : "globe", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", marginTop: 4 }}>{missionText("1 789 смуг (Swaths)", isUk)}</span>
                </div>

                <div className="mgn-telemetry-item mission-hero-fact">
                  <span className="mgn-telemetry-k mission-fact-label">{missionText(isUk ? "РОЗДІЛЬНІСТЬ SAR" : "SAR RESOLUTION", isUk)}</span>
                  <span className="mgn-telemetry-v mission-fact-value" style={{ color: "var(--mgn-radar)" }}>
                    75 <span>{missionText(isUk ? "м/пікс" : "m/px", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--teal)", marginTop: 4 }}>
                    {missionText(isUk ? "S-діапазон 2.385 ГГц" : "2.385 GHz S-band", isUk)}
                  </span>
                </div>

                <div className="mgn-telemetry-item mission-hero-fact">
                  <span className="mgn-telemetry-k mission-fact-label">{missionText(isUk ? "ПЕРЕДАНО ДАНИХ" : "DATA RETURNED", isUk)}</span>
                  <span className="mgn-telemetry-v mission-fact-value" style={{ color: "var(--mgn-accent)" }}>
                    1,200+ <span>{missionText("Гбіт", isUk)}</span>
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
                    {missionText(isUk ? "Рекорд XX століття" : "All prior missions combined", isUk)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mgn-hero-actions mission-hero-actions">
                <a href="#radar-vault" className="mgn-btn-primary mission-btn-primary">
                  <span>{missionText(isUk ? "Дослідити Радар SAR (75 м) →" : "Inspect SAR Radar (75 m) →", isUk)}</span>
                </a>
                <a href="#aerobraking" className="mgn-btn-secondary mission-btn-secondary">
                  {missionText(isUk ? "Аерогальмування 1993" : "1993 Aerobraking", isUk)}
                </a>
                <button
                  type="button"
                  className="mgn-btn-secondary mission-btn-secondary"
                  onClick={() => handleOpen3DWithInst("hga")}
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{missionText(isUk ? "3D Лабораторія" : "3D Model Lab", isUk)}</span>
                </button>
              </div>
            </div>

            {/* 3D Model Viewer */}
            <div className="mission-hero-model">
              <MissionModelViewer
                key="magellan"
                model={{ url: "/magellan/models/magellan.glb", direction: [1, 0.7, 1.2] }}
                name="Magellan"
                stats={stats}
                ui={modelUi}
                onOpenFullscreen={() => handleOpen3DWithInst("hga")}
              />
            </div>
          </div>

          {/* Milestones Strip */}
          <div className="mgn-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="mgn-dot pulse accent" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--gold)" }}>
                  {missionText(isUk ? "КЛЮЧОВІ ЕТАПИ МІСІЇ // ХРОНОЛОГІЯ 1989–1994" : "KEY MISSION MILESTONES // 1989–1994", isUk)}
                </span>
              </div>
            </div>

            <div className="mgn-milestone-grid">
              <div className="mgn-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>04.05.1989</span>
                  <span>🚀</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Старт Space Shuttle Atlantis" : "Space Shuttle Atlantis STS-30", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Перший міжпланетний зонд, запущений із шаттла" : "First planetary probe launched from Shuttle cargo bay", isUk)}
                </p>
              </div>

              <div className="mgn-milestone-card active">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-radar)" }}>
                  <span style={{ fontWeight: 700 }}>10.08.1990</span>
                  <span style={{ color: "var(--gold)" }}>{missionText(isUk ? "ОРБІТА" : "ORBIT", isUk)}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Вихід на орбіту Венери" : "Venus Orbit Insertion (VOI)", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Імпульс двигуна Star 48B, початок Циклу 1 SAR" : "Star 48B motor burn, commencing Cycle 1 mapping", isUk)}
                </p>
              </div>

              <div className="mgn-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-lava)" }}>
                  <span>03.08.1993</span>
                  <span>💨</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "Перше Аерогальмування" : "World's First Aerobraking", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "730 занурень у мезосферу для кругової орбіти" : "730 mesospheric dips circularized the orbit to 94 min", isUk)}
                </p>
              </div>

              <div className="mgn-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)" }}>
                  <span>12.10.1994</span>
                  <span>🔥</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {missionText(isUk ? "«Вітряк» та Занурення" : "Windmill Dive Finale", isUk)}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {missionText(isUk ? "Фінальний експеримент і згоряння в атмосфері" : "Dynamic torque experiment and atmospheric disintegration", isUk)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MissionPageNav mission="magellan" />

      <MissionJourney mission="magellan" isUk={isUk} />

      {/* 2. SECTION: RADAR CLOUD PENETRATION & SAR VAULT */}
      <section className="section mission-section" id="radar-vault" >
        <MagellanRadarVault />
      </section>

      {/* 3. SECTION: 1993 AEROBRAKING MILESTONE */}
      <section className="section mission-section" id="aerobraking" >
        <MagellanAerobrakingSimulator />
      </section>

      {/* 4. SECTION: ORBITAL CYCLES 1–5 MAPPING SIMULATOR */}
      <section className="section mission-section" id="trajectory" >
        <MagellanTrajectorySimulator />
      </section>

      {/* 5. SECTION: SPACECRAFT ARCHITECTURE & SENSORS */}
      <section className="section mission-section" id="instruments" >
        <MagellanInstrumentsPayload onOpen3D={handleOpen3DWithInst} />
      </section>

      {/* 6. SECTION: ACOUSTIC SONIFICATION & RADAR CHIRP SYNTHESIZER */}


      <VenusEvidence isUk={isUk} />
      <MissionDataArchive mission="magellan" isUk={isUk} />

      {/* 7. SECTION: 8K RADAR MOSAIC ARCHIVE & GALLERY */}
      <section className="section mission-section" id="gallery" >
        <MagellanPhotoGallery />
        <MissionVideo mission="magellan" isUk={isUk} />
      </section>

      {/* 8. SECTION: DEEP SPACE NETWORK TRACKING BAY */}
      <section className="section mission-section" id="dsn" >
        <details className="mission-research mission-research-details">
          <summary>{isUk ? "Зв’язок із Землею" : "Communications with Earth"}</summary>
          <MagellanDsnBay />
        </details>
      </section>

      {/* 9. SECTION: HISTORIC SCIENTIFIC HIGHLIGHTS */}
      <section className="section mission-section" id="news" >
        <MissionNews mission="magellan" language={isUk ? "uk" : "en"} embedded title={isUk ? "Новини місії" : "Mission news"} />
      </section>

      {/* 10. QUESTIONS & SCIENTIFIC FAQ ACCORDION */}
      <MissionFaq
        title={isUk ? "Що Magellan відкрив на Венері" : "What Magellan Discovered at Venus"}
        description={isUk ? "Як радар картографував Венеру крізь хмари, як апарат застосував аерогальмування й що показали його карти." : "How radar mapped Venus through the clouds, how the spacecraft used aerobraking and what its maps revealed."}
        questions={faqItems.map((item) => ({
          question: missionText(isUk ? item.qUk : item.qEn, isUk),
          answer: missionText(isUk ? item.aUk : item.aEn, isUk),
        }))}
        source="https://science.nasa.gov/mission/magellan/"
        sourceLabel="NASA Science · Magellan"
      />

      {/* 11. SECTION: SCIENTIFIC SOURCES & ACADEMIC REGISTRY */}
      <section className="section mission-section" id="sources" >
        <MagellanSourcesVault />
      </section>

      {/* FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense fallback={<div className="mission-dialog-loading" role="status">{modelUi.loading}</div>}>
          <MagellanFullscreen3D
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
