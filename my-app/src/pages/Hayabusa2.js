import MissionNews from "../components/missions/MissionNews";
import { MissionDataArchive } from "../components/missions/MissionResearch";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import "../styles/mission-design.css";
import MissionFaq from "../components/missions/MissionFaq";
import MissionModelViewer from "../components/missions/MissionModelViewer";
import { missionText } from "../lib/missionText";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import Hayabusa2TouchdownSimulator from "./hayabusa2/Hayabusa2TouchdownSimulator";
import Hayabusa2RoversPayload from "./hayabusa2/Hayabusa2RoversPayload";
import Hayabusa2SampleVault from "./hayabusa2/Hayabusa2SampleVault";
import Hayabusa2ExtendedMission from "./hayabusa2/Hayabusa2ExtendedMission";
import Hayabusa2InstrumentsPayload from "./hayabusa2/Hayabusa2InstrumentsPayload";
import Hayabusa2PhotoGallery from "./hayabusa2/Hayabusa2PhotoGallery";
import Hayabusa2DsnBay from "./hayabusa2/Hayabusa2DsnBay";
import Hayabusa2News from "./hayabusa2/Hayabusa2News";
import Hayabusa2Timeline from "./hayabusa2/Hayabusa2Timeline";
import Hayabusa2SourcesVault from "./hayabusa2/Hayabusa2SourcesVault";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";
import "../styles/parker.css";
import "../styles/soho.css";
import "../styles/hayabusa2.css";

const Hayabusa2Fullscreen3D = lazy(() => import("./hayabusa2/Hayabusa2Fullscreen3D"));

export default function Hayabusa2() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo("hayabusa2");

  const [show3D, setShow3D] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("sam");

  const handleOpen3DWithInst = (instKey = "sam") => {
    setTarget3DInst(String(instKey).toLowerCase());
    setShow3D(true);
  };

  const modelUi = {
    interactive3d: isUk ? "ІНТЕРАКТИВНА 3D-МОДЕЛЬ" : "INTERACTIVE 3D MODEL",
    Hint: isUk ? "Обертайте та масштабуйте модель" : "Drag to rotate • Scroll to zoom",
    reset: isUk ? "Скинути камеру" : "Reset camera",
    fullscreen: isUk ? "3D Лабораторія" : "3D Model Lab",
    loading: isUk ? "Завантаження 3D-моделі Hayabusa2..." : "Loading Hayabusa2 3D model..."
  };

  const stats = [
    {
      label: isUk ? "ЗРАЗКИ РЮГУ" : "RYUGU SAMPLE",
      val: isUk ? "5.424 г" : "5.424 g"
    },
    {
      label: isUk ? "КРАТЕР SCI" : "SCI CRATER",
      val: isUk ? "Ø 14.5 м" : "Ø 14.5 m"
    },
    {
      label: isUk ? "ІОННА ТЯГА" : "ION THRUST",
      val: isUk ? "4× μ10 (28 мН)" : "4× μ10 (28 mN)"
    }
  ];

  const faqItems = [
    {
      qUk: "Чому вченим було критично важливо отримати зразок з-під поверхні Рюгу (другий тачдаун TD2)?",
      qEn: "Why was collecting a subsurface sample during the second touchdown (TD2) so scientifically critical?",
      aUk:
        "Відкритий поверхневий реголіт мільйони років зазнає космічного вивітрювання: бомбардування сонячним вітром, мікрометеоритами та теплового нагріву. Вистріливши 2-кілограмовий мідний ударник SCI зі швидкістю 2 км/с, Hayabusa2 утворив кратер Омусубі діаметром 14.5 м і відкрив незайману речовину з глибини ~2 м, яка зберегла первинні гідратовані філосилікати та пребіотичну органіку віком 4.6 млрд років.",
      aEn:
        "Exposed surface regolith undergoes millions of years of space weathering from solar wind ions, micrometeoroids, and thermal cycling. By firing the 2 kg copper SCI projectile at 2 km/s, Hayabusa2 excavated the 14.5 m Omusubi crater and exposed pristine material from ~2 m depth, preserving unaltered hydrated phyllosilicates and 4.6-billion-year-old prebiotic organics."
    },
    {
      qUk: "Як саме виявлення урацилу та вітаміну B3 у зразках Рюгу змінює теорію походження життя?",
      qEn: "How does the discovery of uracil and vitamin B3 in Ryugu samples impact origin-of-life theories?",
      aUk:
        "Урацил є однією з чотирьох канонічних азотистих основ РНК, а ніацин (вітамін B3) — ключовим прекурсором коферменту NAD+ для клітинного метаболізму. Оскільки капсула Hayabusa2 була відкрита у вакуумі та чистому азоті без жодного контакту із земною атмосферою, виявлення урацилу (6–32 ppb) і рацемічних амінокислот остаточно довело, що будівельні блоки світу РНК синтезувалися у відкритому космосі й доставлялися на ранню Землю вуглецевими астероїдами.",
      aEn:
        "Uracil is one of the four canonical nucleobases of RNA, while niacin (vitamin B3) is the precursor to the essential metabolic cofactor NAD+. Because the Hayabusa2 capsule was opened in vacuum and pure nitrogen without terrestrial exposure, detecting uracil (6–32 ppb) alongside racemic amino acids definitively proved that RNA-world building blocks formed in space and were delivered to early Earth by carbonaceous asteroids."
    },
    {
      qUk: "Чому ровери MINERVA-II1 та MASCOT пересувалися стрибками, а не на колесах?",
      qEn: "Why did the MINERVA-II1 and MASCOT rovers move by hopping instead of driving on wheels?",
      aUk:
        "Гравітація на поверхні 900-метрового Рюгу становить лише ~0.11–0.15 мм/с² (у 80 000 разів слабша за земну). За такого тяжіння будь-яке колесо при обертанні миттєво відштовхнуло б апарат у космос через відсутність сили тертя. Тому ровери використовували внутрішні маховики з ексцентриком (торсіонні двигуни): розкручування грузика всередині герметичного корпусу створювало реактивний момент, що змушував ровер плавно стрибати на 10–15 м.",
      aEn:
        "Surface gravity on the 900-meter asteroid Ryugu is only ~0.11–0.15 mm/s² (1/80,000 of Earth's gravity). At that microgravity level, spinning wheels would lack traction and immediately push the vehicle off the surface. Instead, the rovers used internal off-center flywheels (torquers) inside their sealed chassis: accelerating the internal mass generated a reaction torque that hopped the rovers 10–15 m across the boulders."
    },
    {
      qUk: "Як апарат зміг здійснити посадку з точністю 60 см за затримки радіосигналу понад 33 хвилини?",
      qEn: "How did Hayabusa2 achieve 60 cm touchdown accuracy despite a 33-minute radio delay?",
      aUk:
        "Під час фінального спуску зонд заздалегідь скинув на обраний майданчик світловідбивний маяк Target Marker (кульку діаметром 10 см, вкриту ретрорефлекторною плівкою). З висоти 45 м Hayabusa2 перейшов у 100% автономний режим: спалахи камери ONC-W1 підсвічували маяк, бортовий комп'ютер утримував його в центрі кадру з частотою 20 Гц, а чотирипроменевий лазер LRF автоматично вирівняв нахил корпусу відносно скель.",
      aEn:
        "Before final descent, Hayabusa2 dropped a 10 cm retroreflective Target Marker sphere onto the chosen landing strip. Below 45 m altitude, the spacecraft switched to 100% autonomous control: flash lamps illuminated the Target Marker for the ONC-W1 nadir camera at 20 Hz while the 4-beam LRF laser rangefinder automatically aligned spacecraft attitude parallel to the local boulder slope."
    },
    {
      qUk: "Чим речовина Рюгу відрізняється від метеоритів, знайдених на Землі?",
      qEn: "How do returned Ryugu samples differ from meteorites found on Earth?",
      aUk:
        "Крихкі вуглецеві метеорити класу CI-хондритів майже не переживають вогняний проліт крізь атмосферу Землі (у колекціях світу їх менше десяти, зокрема метеорит Івуна), а після падіння вони за лічені години вбирають земну вологу, кисень і бактерії. Зразки Рюгу доставлені в герметичній вакуумній капсулі SRC — це перший в історії еталон первинної речовини Сонячної системи без жодного земного окиснення.",
      aEn:
        "Fragile CI-chondrite carbonaceous meteorites rarely survive fiery atmospheric entry (fewer than ten exist in world collections, such as Ivuna), and once on the ground they rapidly absorb terrestrial moisture, oxygen, and microbes. Returned inside the hermetically sealed SRC vacuum capsule, Ryugu grains provide the first unweathered, unoxidized chemical baseline of the primordial Solar System."
    },
    {
      qUk: "Навіщо Hayabusa2 пролетить повз астероїд 2015 BM510?",
      qEn: "Why will Hayabusa2 fly by asteroid 2015 BM510?",
      aUk:
        "Після прольоту Торіфуне з’ясувалося, що ресурс двигунів обмежує подальші маневри. JAXA запланувала на квітень 2028 року проліт малого астероїда 2015 BM510. Знімки допоможуть визначити форму цього швидкообертового тіла й дослідити його поверхню.",
      aEn:
        "After the Torifune flyby, reduced engine performance limited the probe’s remaining maneuvers. JAXA plans to fly by 2015 BM510 in April 2028. Close images can help determine the shape of this small, fast-spinning asteroid and study its surface."
    }
  ];

  return (
    <div className="mission-page hyb2-page soho-page psp-page">
      {/* 1. HERO SECTION (Matching Euclid, SOHO, SDO & Swift 1240px Sci-Fi HUD) */}
      <section className="hyb2-hero soho-hero psp-hero mission-hero" id="hero">
        <div className="hyb2-hero-bg" />
        <div className="hyb2-wrap psp-wrap hyb2-hero-inner">
          <div className="hyb2-hero-grid mission-hero-grid">
            <div>
              <div className="hyb2-badge-row" style={{ marginBottom: 14 }}>
                <span className="hyb2-kicker">
                  <span className="hyb2-kicker-dot" />
                  {missionText(
                    isUk
                      ? "JAXA / ISAS • ПОВЕРНЕННЯ ЗРАЗКІВ РЮГУ ТА МІСІЯ HAYABUSA2#"
                      : "JAXA / ISAS • RYUGU SAMPLE RETURN & HAYABUSA2# EXTENDED MISSION",
                    isUk
                  )}
                </span>
                <span className="hyb2-pill">5.424 G CI-CHONDRITE</span>
                <span className="hyb2-pill">Ø 14.5 M SCI CRATER</span>
                <span className="hyb2-pill">#SHIN → 2015 BM510</span>
              </div>

              <h1 className="hyb2-title mission-hero-title">Hayabusa2</h1>
              <p className="hyb2-subtitle mission-hero-subtitle">
                {missionText(
                  isUk
                    ? "Зонд JAXA двічі торкнувся поверхні Рюґу, висадив малі апарати та доставив на Землю 5,424 г зразків. У 2026 році Hayabusa2 пролетів повз Торіфуне. Наступна запланована ціль — астероїд 2015 BM510."
                    : "JAXA’s probe touched down twice on Ryugu, deployed small surface explorers and returned 5.424 g of samples to Earth. It flew by Torifune in 2026. Its next planned target is asteroid 2015 BM510.",
                  isUk
                )}
              </p>

              {/* 3 Hero Telemetry Metric Cards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))",
                  gap: 10,
                  marginBottom: 20
                }}
              >
                {[
                  {
                    kUk: "ЗРАЗОК РЮГУ (КАМЕРИ A+C)",
                    kEn: "RYUGU SAMPLE (CHAMBERS A+C)",
                    vUk: "5.424 грама",
                    vEn: "5.424 grams",
                    sUk: "Урацил РНК, вітамін B3 та 20+ амінокислот",
                    sEn: "RNA uracil, vitamin B3 & 20+ amino acids"
                  },
                  {
                    kUk: "КІНЕТИЧНИЙ УДАРНИК SCI",
                    kEn: "SCI KINETIC IMPACTOR",
                    vUk: "Ø 14.5 м кратер",
                    vEn: "Ø 14.5 m crater",
                    sUk: "2 кг міді на 2 км/с (глибина ~2.3 м)",
                    sEn: "2 kg copper at 2 km/s (~2.3 m depth)"
                  },
                  {
                    kUk: "ІОННА ТЯГА 4× μ10",
                    kEn: "4× μ10 XENON ION",
                    vUk: "28 мН // 3000 с",
                    vEn: "28 mN // 3000 s",
                    sUk: "Крейсерська рухова установка",
                    sEn: "Cruise propulsion system"
                  }
                ].map((m) => (
                  <div
                    key={m.kEn}
                    style={{
                      padding: "11px 13px",
                      borderRadius: 12,
                      background: "rgba(9, 14, 24, 0.84)",
                      border: "1px solid rgba(245, 158, 11, 0.28)"
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "0.65rem",
                        color: "#fbbf24",
                        letterSpacing: "0.08em"
                      }}
                    >
                      {isUk ? m.kUk : m.kEn}
                    </div>
                    <div style={{ fontSize: "1.06rem", fontWeight: 800, color: "#f8fafc", marginTop: 3 }}>
                      {isUk ? m.vUk : m.vEn}
                    </div>
                    <div style={{ fontSize: "0.74rem", color: "#94a3b8", marginTop: 2 }}>
                      {isUk ? m.sUk : m.sEn}
                    </div>
                  </div>
                ))}
              </div>

              <div className="hyb2-cta-row mission-hero-actions">
                <a href="#trajectory" className="hyb2-btn hyb2-btn-primary">
                  <span>{isUk ? "3D-траєкторія польоту" : "3D flight trajectory"}</span>
                </a>
                <a href="#simulator" className="hyb2-btn hyb2-btn-secondary">
                  <span>{isUk ? "Симулятор Тачдауну та SCI" : "Touchdown & SCI Simulator"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpen3DWithInst("sam")}
                  className="hyb2-btn hyb2-btn-secondary"
                >
                  <span aria-hidden="true">⛶</span>
                  <span>{isUk ? "3D Лабораторія" : "3D Model Lab"}</span>
                </button>
              </div>
            </div>

            {/* Right 3D Model Showcase in Hero */}
            <div className="mission-hero-model">
              <Suspense
                fallback={
                  <div className="tele3d-hero-placeholder" role="status" aria-label={modelUi.loading}>
                    <span className="tele3d-spinner" />
                  </div>
                }
              >
                <MissionModelViewer
                  key="hayabusa2"
                  model={{ url: "/hayabusa2/models/hayabusa2.glb", direction: [1, 0.7, 1.2] }}
                  name="Hayabusa2"
                  stats={stats}
                  ui={modelUi}
                  preview
                  previewActive={!show3D}
                  fallbackImage="/hayabusa2/images/preview.jpg"
                  fallbackAlt={isUk ? "Міжпланетний зонд Hayabusa2" : "Hayabusa2 asteroid sample-return spacecraft"}
                  onOpenFullscreen={() => handleOpen3DWithInst("sam")}
                />
              </Suspense>
            </div>
          </div>

          {/* 4-Card Key Milestones Bar Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
              marginTop: 22
            }}
          >
            {[
              {
                href: "#chronology",
                date: "03.12.2014 // TANEGASHIMA",
                titleUk: "Запуск ракетою H-IIA F26 та гравітаційний маневр",
                titleEn: "H-IIA F26 Launch & Earth Gravity Assist",
                metaUk: "4 іонні рушії μ10 • 3.2 млрд км до Рюгу",
                metaEn: "4× μ10 ion engines • 3.2B km cruise to Ryugu"
              },
              {
                href: "#simulator",
                date: "2018–2019 // (162173) RYUGU",
                titleUk: "Висадка MINERVA-II1/MASCOT, ударник SCI та 2 тачдауни",
                titleEn: "MINERVA-II1/MASCOT Drop, SCI Crater & 2 Touchdowns",
                metaUk: "Кратер Ø 14.5 м • Точність посадки ±0.6 м",
                metaEn: "Ø 14.5 m crater • ±0.6 m touchdown precision"
              },
              {
                href: "#samples",
                date: "05.12.2020 // WOOMERA SRC",
                titleUk: "Повернення капсули SRC (12 км/с) із 5.424 г реголіту",
                titleEn: "12 km/s SRC Capsule Return with 5.424 g Regolith",
                metaUk: "Відкрито урацил РНК, вітамін B3 та 20+ амінокислот",
                metaEn: "RNA uracil, vitamin B3 & 20+ amino acids discovered"
              },
              {
                href: "#extended",
                date: "2026–2028 · Hayabusa2♯",
                titleUk: "Від прольоту Торіфуне до 2015 BM510",
                titleEn: "From Torifune to 2015 BM510",
                metaUk: "Планетарна оборона • Швидкий ротатор Ø ~30 м",
                metaEn: "Planetary defense • Fast rotator Ø ~30 m"
              }
            ].map((ms) => (
              <a
                key={ms.date}
                href={ms.href}
                style={{
                  padding: "12px 15px",
                  borderRadius: 12,
                  background: "rgba(8, 12, 22, 0.84)",
                  border: "1px solid rgba(245, 158, 11, 0.24)",
                  textDecoration: "none",
                  color: "inherit"
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "0.68rem",
                    color: "#fbbf24",
                    letterSpacing: "0.08em"
                  }}
                >
                  {ms.date}
                </div>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#f8fafc", marginTop: 4 }}>
                  {isUk ? ms.titleUk : ms.titleEn}
                </div>
                <div style={{ fontSize: "0.76rem", color: "#94a3b8", marginTop: 3 }}>
                  {isUk ? ms.metaUk : ms.metaEn}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <MissionPageNav mission="hayabusa2" />
      <MissionFlight mission="hayabusa2" aliases={["trajectory"]} />

      {/* 4. TOUCHDOWN & SCI KINETIC IMPACTOR SIMULATOR */}
      <section className="section mission-section hyb2-section soho-section" id="simulator">
        <div className="hyb2-wrap psp-wrap">
          <Hayabusa2TouchdownSimulator />
        </div>
      </section>

      {/* 5. DEPLOYED MICROGRAVITY ROVERS & LANDERS */}
      <section className="section mission-section hyb2-section soho-section" id="rovers">
        <Hayabusa2RoversPayload />
      </section>

      {/* 6. RYUGU SAMPLE VAULT & PREBIOTIC CHEMISTRY */}
      <section className="section mission-section hyb2-section soho-section" id="samples">
        <Hayabusa2SampleVault />
      </section>

      {/* Extended mission */}
      <section className="section mission-section hyb2-section soho-section" id="extended">
        <Hayabusa2ExtendedMission />
      </section>

      {/* 8. SPACECRAFT ANATOMY & INSTRUMENTS COCKPIT */}
      <section className="section mission-section hyb2-section soho-section" id="instruments">
        <div className="hyb2-wrap psp-wrap">
          <Hayabusa2InstrumentsPayload onOpen3D={handleOpen3DWithInst} />
        </div>
      </section>

      {/* 9. HIGH-RESOLUTION PHOTO GALLERY & TARGET DOSSIER */}
      <section className="section mission-section hyb2-section soho-section" id="gallery">
        <div className="hyb2-wrap psp-wrap">
          <div className="hyb2-section-header">
            <span className="hyb2-section-kicker">
              {isUk ? "Візуальний Архів та Досьє" : "Visual Archive & Target Dossier"}
            </span>
            <h2 className="hyb2-section-title">
              {isUk
                ? "Фотогалерея Рюгу, Тачдауну, Зразків ESCuC та Torifune"
                : "Ryugu, Touchdown, ESCuC Sample & Torifune Photo Archive"}
            </h2>
            <p className="hyb2-section-sub">
              {isUk
                ? "Оригінальні кадри камер ONC-T, CAM-H, чистої кімнати JAXA ESCuC у Сагаміхарі та прольоту астероїда (98943) Torifune."
                : "Original frames from ONC-T, CAM-H, the JAXA ESCuC cleanroom in Sagamihara, and the 400 m flyby of asteroid (98943) Torifune."}
            </p>
          </div>
          <Hayabusa2PhotoGallery />
        </div>
      </section>

      <MissionDataArchive mission="hayabusa2" isUk={isUk} />

      {/* 10. DEEP SPACE TELEMETRY, NIRS3 SPECTRA & DARTS ARCHIVE */}
      <section className="section mission-section hyb2-section soho-section" id="dsn">
        <div className="hyb2-wrap psp-wrap">
          <Hayabusa2DsnBay />
        </div>
      </section>

      {/* 11. SCIENTIFIC BREAKTHROUGHS & MISSION NEWS */}
      <section className="section mission-section hyb2-section soho-section" id="news">
        <div className="hyb2-wrap psp-wrap">
          <div className="hyb2-section-header">
            <span className="hyb2-section-kicker">
              {isUk ? "Наукові Відкриття та Новини" : "Scientific Breakthroughs & Updates"}
            </span>
            <h2 className="hyb2-section-title">
              {isUk
                ? "Ключові Публікації Science / Nature та Проліт Torifune"
                : "Headline Science / Nature Discoveries & Torifune Flyby"}
            </h2>
          </div>
          <Hayabusa2News />
          <MissionNews mission="hayabusa2" embedded />
        </div>
      </section>

      {/* 12. MISSION CHRONOLOGY TIMELINE */}
      <section className="section mission-section hyb2-section soho-section" id="chronology">
        <Hayabusa2Timeline isUk={isUk} />
      </section>

      {/* 13. SCIENTIFIC FAQ ACCORDION */}
      <MissionFaq
        title={
          isUk
            ? "Часті запитання про Hayabusa2 та зразки Рюгу"
            : "Frequently Asked Questions about Hayabusa2 & Ryugu Samples"
        }
        description={
          isUk
            ? "Як працювали ударник SCI й стрибучі ровери, що знайшли у зразках і куди зонд летить далі."
            : "How the impactor and hopping rovers worked, what the samples revealed and where the probe is headed."
        }
        questions={faqItems.map((item) => ({
          question: missionText(isUk ? item.qUk : item.qEn, isUk),
          answer: missionText(isUk ? item.aUk : item.aEn, isUk)
        }))}
        source="https://www.hayabusa2.jaxa.jp/en/"
        sourceLabel="JAXA ISAS · Hayabusa2 & Ryugu Sample Return Mission"
      />

      {/* 14. PEER-REVIEWED SOURCES VAULT */}
      <section className="section mission-section hyb2-section soho-section" id="sources">
        <Hayabusa2SourcesVault />
      </section>

      {/* 15. FULLSCREEN 3D LAB MODAL */}
      {show3D && (
        <Suspense
          fallback={
            <div className="mission-dialog-loading" role="status">
              {modelUi.loading}
            </div>
          }
        >
          <Hayabusa2Fullscreen3D
            initialFocus={target3DInst}
            initialInstrument={target3DInst}
            onClose={() => setShow3D(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
