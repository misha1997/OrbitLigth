import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../context/LanguageContext";
import { useApi } from "../../hooks/useApi";
import { getNews } from "../../lib/api";
import { pathFor } from "../../lib/seo";
import LocalizedLink from "../../components/primitives/LocalizedLink";
import NewsCard from "../../components/NewsCard";

const getCuratedDispatches = (isUk) => [
  {
    id: "perihelion-24",
    title: isUk
      ? "24-й історичний перигелій: Parker Solar Probe промчав повз Сонце на швидкості 692 000 км/год"
      : "24th Historic Perihelion: Parker Solar Probe Speeds Past the Sun at 692,000 km/h",
    source: isUk ? "NASA SMD / Центр керування JHU-APL" : "NASA SMD / JHU-APL Mission Operations",
    date: isUk ? "24 грудня 2024" : "December 24, 2024",
    tag: isUk ? "АБСОЛЮТНИЙ РЕКОРД" : "ALL-TIME RECORD",
    tagColor: "var(--psp-accent)",
    desc: isUk
      ? "Під час максимального зближення на дистанцію лише 6.16 млн км від фотосфери Сонця апарат витримав колосальний тепловий потік. Щит TPS розжарився до 1370 °C, тоді як температура внутрішніх систем зонда залишалася комфортною (+28.4 °C)."
      : "During its closest approach just 6.16 million km above the solar photosphere, Parker endured extreme radiant flux. The TPS heat shield climbed to 1,370 °C while internal subsystems remained at an optimal +28.4 °C.",
    stats: [
      { label: isUk ? "Швидкість" : "Velocity", value: "692,000 km/h" },
      { label: isUk ? "Дистанція" : "Distance", value: "6.16M km (0.041 AU)" },
      { label: isUk ? "Статус зв'язку" : "DSN Carrier", value: "AOS NOMINAL" },
    ],
  },
  {
    id: "cme-transit",
    title: isUk
      ? "Пряме занурення в корональний викид маси: WISPR вперше зафіксував вихори всередині сонячної бурі"
      : "Direct Plunge into a Coronal Mass Ejection: WISPR Records Turbulence Inside a Solar Storm",
    source: isUk ? "The Astrophysical Journal / APL" : "The Astrophysical Journal / APL",
    date: isUk ? "18 вересня 2023" : "September 18, 2023",
    tag: isUk ? "ФІЗИКА ПЛАЗМИ" : "PLASMA TURBULENCE",
    tagColor: "var(--teal)",
    desc: isUk
      ? "Parker здійснив проліт крізь один із найпотужніших корональних викидів маси (CME). Камери білого світла WISPR зняли турбулентні вихори Кельвіна-Гельмгольца, які вчені десятиліттями передбачали у теоретичних моделях космічної погоди."
      : "Parker flew straight through one of the most powerful coronal mass ejections ever recorded. The WISPR camera array filmed Kelvin-Helmholtz plasma instability vortex eddies, confirming decades of space weather magnetohydrodynamic theories.",
    stats: [
      { label: isUk ? "Швидкість CME" : "CME Speed", value: "1,350 km/s" },
      { label: isUk ? "Густина плазми" : "Plasma Flux", value: "10⁸ ions/cm³" },
      { label: isUk ? "Інструмент" : "Imager", value: "WISPR Wide" },
    ],
  },
  {
    id: "switchbacks-nature",
    title: isUk
      ? "Журнал Nature: розкрито таємницю походження сонячного вітру та магнітних світчбеків"
      : "Nature Journal: Origin of Solar Wind & Magnetic Switchbacks Revealed",
    source: isUk ? "Nature, Vol. 576, Iss. 7786" : "Nature, Vol. 576, Iss. 7786",
    date: isUk ? "4 грудня 2019" : "December 4, 2019",
    tag: isUk ? "ВІДКРИТТЯ РОКУ" : "NATURE DISCOVERY",
    tagColor: "var(--gold)",
    desc: isUk
      ? "Аналіз даних магнітометрів FIELDS та аналізаторів SWEAP показав, що раптові 180-градусні розвороти магнітних ліній народжуються біля корональних дір внаслідок магнітного перез'єднання і діють як реактивні прискорювачі плазми."
      : "Data from FIELDS and SWEAP showed violent 180-degree kinks in solar magnetic fields emerge from magnetic reconnection near coronal hole funnels, acting as slingshots that accelerate fast solar wind toward Earth.",
    stats: [
      { label: isUk ? "Публікація" : "Journal", value: "Nature 2019" },
      { label: isUk ? "Розворот поля" : "Field Deflection", value: "180° S-kink" },
      { label: isUk ? "Відкриття" : "Consortium", value: "FIELDS / SWEAP" },
    ],
  },
  {
    id: "venus-nightside",
    title: isUk
      ? "Нічний бік Венери: оптичні сенсори WISPR зафіксували теплове сяйво поверхні крізь атмосферу"
      : "Nightside of Venus: WISPR Sensors Capture Surface Thermal Emission Through Thick Clouds",
    source: isUk ? "Geophysical Research Letters / NASA" : "Geophysical Research Letters / NASA",
    date: isUk ? "9 лютого 2022" : "February 9, 2022",
    tag: isUk ? "ГЕОЛОГІЯ ВЕНЕРИ" : "VENUS OBSERVATION",
    tagColor: "var(--coral)",
    desc: isUk
      ? "Під час гравітаційного маневру камери WISPR зафіксували слабке теплове інфрачервоне світіння суходолу плато Афродіти (Aphrodite Terra). Це підтвердило здатність оптичних сенсорів досліджувати геологію Венери крізь щільний хмарний покрив."
      : "During a Venus gravity assist, WISPR detectors recorded faint infrared thermal glow from highland continents like Aphrodite Terra through dense sulfuric acid cloud decks, proving optical sensors can map planetary mineral geology from space.",
    stats: [
      { label: isUk ? "Цільовий регіон" : "Target Region", value: "Aphrodite Terra" },
      { label: isUk ? "Спектр" : "Wavelength", value: "470–750 nm" },
      { label: isUk ? "Температура" : "Ground Temp", value: "~465 °C" },
    ],
  },
];

export default function ParkerNews() {
  const { i18n } = useTranslation();
  const { lang } = useLang();
  const isUk = i18n.language === "uk";
  const dispatches = getCuratedDispatches(isUk);

  const [searchQuery, setSearchQuery] = useState("");

  const { data: liveNews } = useApi(
    () => getNews(lang, { page: 0, pageSize: 3, q: "Parker Solar Probe" }),
    { deps: [lang] }
  );

  const filteredDispatches = searchQuery.trim()
    ? dispatches.filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : dispatches;

  return (
    <div className="psp-wrap">
      {/* Section Header */}
      <div className="psp-section-head">
        <div className="psp-badge psp-badge-accent" style={{ marginBottom: 14 }}>
          <span className="psp-dot pulse accent" />
          <span>{isUk ? "АРХІВ ПРЕС-РЕЛІЗІВ // ХРОНІКА СОНЯЧНОГО ПРОРИВУ" : "MISSION NEWS & SCIENTIFIC DISPATCHES"}</span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "Новини та дослідження:" : "News & Discoveries:"} <br />
          <span style={{ color: "var(--psp-accent)" }}>
            {isUk ? "Офіційні депеші Parker Solar Probe" : "Parker Solar Probe Dispatches"}
          </span>
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "Хроніка рекордних зближень, відкриттів у журналах Nature та Science, занурень у корональні викиди маси та наукових публікацій лабораторії JHU-APL і NASA."
            : "Official accounts of record-shattering perihelions, publications in Nature and Science, direct passages through coronal mass ejections, and telemetry reports."}
        </p>

        {/* Search Bar & News Link */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14, marginTop: 22 }}>
          <div style={{ display: "flex", gap: 10, flex: "1 1 300px", maxWidth: 520 }}>
            <input
              type="text"
              placeholder={isUk ? "Пошук серед звітів та депеш..." : "Search mission reports & dispatches..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                background: "rgba(18, 20, 42, 0.8)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "10px 16px",
                color: "#fff",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
              }}
            />
            {searchQuery && (
              <button
                type="button"
                className="psp-btn-secondary"
                style={{ padding: "8px 14px", fontSize: 12 }}
                onClick={() => setSearchQuery("")}
              >
                ✕
              </button>
            )}
          </div>

          <LocalizedLink
            to={`news?q=${encodeURIComponent("Parker Solar Probe")}`}
            className="psp-btn-primary"
            style={{ padding: "10px 20px", fontSize: 12, textDecoration: "none" }}
          >
            <span>{isUk ? "Всі новини про Parker на сайті →" : "All Parker News in Archive →"}</span>
          </LocalizedLink>
        </div>
      </div>

      {/* Live Articles from NEOwatch Database (if available) */}
      {liveNews?.items?.length > 0 && (
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span className="psp-dot pulse cyan" />
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, margin: 0, color: "var(--teal)" }}>
              {isUk ? "Свіжі публікації у стрічці NEOwatch" : "Recent Headlines on NEOwatch"}
            </h3>
          </div>
          <div className="news-list view-cards mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
            {liveNews.items.map((item) => (
              <NewsCard key={item.id || item.url} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* Curated Mission Breakthrough Dispatches */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {filteredDispatches.map((dispatch) => (
          <article
            key={dispatch.id}
            className="psp-card"
            style={{
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 16,
              background: "var(--panel)",
              border: "1px solid var(--border)",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, fontSize: 11, fontFamily: "var(--font-mono)" }}>
                <span className="psp-badge" style={{ padding: "3px 8px", borderColor: dispatch.tagColor, color: dispatch.tagColor }}>
                  {dispatch.tag}
                </span>
                <span style={{ color: "var(--text-dim)" }}>{dispatch.date}</span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.4, color: "var(--text)" }}>
                {dispatch.title}
              </h3>

              <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 16px" }}>
                {dispatch.desc}
              </p>
            </div>

            <div>
              {/* Telemetry readout cluster for this dispatch */}
              <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(3, 1fr)", gap: 6, padding: "10px", background: "rgba(0,0,0,0.35)", borderRadius: 8, marginBottom: 14 }}>
                {dispatch.stats.map((s) => (
                  <div key={s.label}>
                    <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block" }}>{s.label}</span>
                    <strong style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-accent)" }}>{s.value}</strong>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                <span>{dispatch.source}</span>
                <a
                  href={`${pathFor("news", lang)}?q=${encodeURIComponent(dispatch.title)}`}
                  style={{ color: "var(--teal)", textDecoration: "none" }}
                >
                  {isUk ? "Читати →" : "Read →"}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
