import { missionText } from "../../lib/missionText";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const CURATED_TESS_WORLDS = [
  {
    name: "TOI-700 d",
    category: "habitable",
    typeUk: "Землеподібна планета (Зона життя)",
    typeEn: "Earth-sized (Habitable Zone)",
    radius: 1.14,
    period: 37.42,
    tempK: 269,
    distLy: 101.4,
    star: "TOI-700 (Червоний карлик M2V)",
    starEn: "TOI-700 (M2V Red Dwarf)",
    year: 2020,
    descUk: "Перша відкрита TESS землеподібна планета у зоні придатності до життя своєї зорі. Отримує 86% сонячного тепла, яке Земля отримує від Сонця, що уможливлює наявність рідкої води.",
    descEn: "TESS's first Earth-sized planet discovered inside the circumstellar habitable zone. Receives 86% of the energy that Earth receives from the Sun, making liquid water possible.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-700%20d",
  },
  {
    name: "TOI-700 e",
    category: "habitable",
    typeUk: "Землеподібна планета (Оптимістична зона життя)",
    typeEn: "Earth-sized (Optimistic Habitable Zone)",
    radius: 0.95,
    period: 27.81,
    tempK: 273,
    distLy: 101.4,
    star: "TOI-700 (Червоний карлик M2V)",
    starEn: "TOI-700 (M2V Red Dwarf)",
    year: 2023,
    descUk: "Скеляста сестра TOI-700 d розміром у 95% Землі. Розташована на внутрішньому краї зони життя тієї ж зоряної системи, підтверджуючи компактність планетних сімейств біля червоних карликів.",
    descEn: "95% the size of Earth, orbiting in the optimistic habitable zone of the same star. Discovered during TESS's extended mission.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-700%20e",
  },
  {
    name: "TOI-1338 b",
    category: "exotic",
    typeUk: "Циркумбінарна планета (Татуїн)",
    typeEn: "Circumbinary Planet (Tatooine)",
    radius: 6.85,
    period: 95.20,
    tempK: 480,
    distLy: 1300.0,
    star: "TOI-1338 (Подвійна зоря G + M)",
    starEn: "TOI-1338 (Binary Star G + M)",
    year: 2020,
    descUk: "Перша циркумбінарна планета TESS, що обертається навколо пари зір (жовтого карлика масою 1.1 Сонця та тьмяного червоного карлика). Відкрита 17-річним стажером NASA Годдарда.",
    descEn: "TESS's first circumbinary world orbiting two stars simultaneously. Discovered by 17-year-old NASA Goddard high-school intern Wolf Cukier.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-1338%20b",
  },
  {
    name: "LHS 3844 b",
    category: "exotic",
    typeUk: "Ультракороткоперіодична лавова суперземля",
    typeEn: "Ultra-Short-Period Lava Super-Earth",
    radius: 1.30,
    period: 0.46,
    tempK: 1040,
    distLy: 48.6,
    star: "LHS 3844 (Червоний карлик)",
    starEn: "LHS 3844 (M-Dwarf)",
    year: 2018,
    descUk: "Обертається навколо зірки лише за 11 годин. Спостереження телескопа Spitzer підтвердили повну відсутність атмосфери: денний бік вкритий розплавленою лавою при температурі понад 770 °C.",
    descEn: "Orbits its host in just 11 hours. Infrared Spitzer follow-up confirmed zero thick atmosphere, leaving a bare basaltic dayside baked to over 770 °C.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/LHS%203844%20b",
  },
  {
    name: "LP 791-18 d",
    category: "habitable",
    typeUk: "Вулканічна суперземля (Приливний нагрів)",
    typeEn: "Volcanic Super-Earth (Tidal Heating)",
    radius: 1.03,
    period: 2.77,
    tempK: 300,
    distLy: 86.4,
    star: "LP 791-18 (Червоний карлик M6V)",
    starEn: "LP 791-18 (M6V Red Dwarf)",
    year: 2023,
    descUk: "Планета розміром із Землю, що зазнає колосального приливного гравітаційного стиснення від сусіднього субнептуна. Це спричиняє постійні глобальні вулканічні виверження, подібно до супутника Іо.",
    descEn: "Earth-sized world subject to immense gravitational tides from neighboring sub-Neptune LP 791-18 c, fueling intense worldwide volcanism.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/LP%20791-18%20d",
  },
  {
    name: "TOI-849 b",
    category: "exotic",
    typeUk: "Хтонічна планета (Оголене ядро гіганта)",
    typeEn: "Chthonian Planet (Stripped Gas Giant Core)",
    radius: 3.44,
    period: 0.77,
    tempK: 1800,
    distLy: 730.0,
    star: "TOI-849 (Сонцеподібна зоря G)",
    starEn: "TOI-849 (G-type Sun-like)",
    year: 2020,
    descUk: "Найщільніша планета свого класу: маса становить понад 40 мас Землі (як у Нептуна), проте радіус лише у 3.4 рази більший за Землю. Це залишкове скелясто-металічне ядро газового гіганта.",
    descEn: "The densest planet of its size ever detected: 40 Earth masses packed into a radius of just 3.4 Earths, representing an exposed planetary core.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-849%20b",
  },
  {
    name: "TOI-1452 b",
    category: "superearth",
    typeUk: "Планета-океан / Водний світ",
    typeEn: "Ocean World / Water Planet Candidate",
    radius: 1.67,
    period: 11.06,
    tempK: 326,
    distLy: 99.5,
    star: "TOI-1452 (Подвійна система карликів M)",
    starEn: "TOI-1452 (M-Dwarf Binary)",
    year: 2022,
    descUk: "Суперземля, моделі внутрішньої будови якої вказують, що до 30% її маси може складати вода (для порівняння, на Землі вода становить менше 0.1% маси). Головна ціль для спектроскопії JWST.",
    descEn: "Super-Earth density measurements suggest up to 30% of its mass could be water (compared to <0.1% on Earth), making it a prime oceanic candidate.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/TOI-1452%20b",
  },
  {
    name: "Pi Mensae c",
    category: "superearth",
    typeUk: "Перша відкрита екзопланета TESS (Субнептун)",
    typeEn: "First TESS Discovery (Sub-Neptune)",
    radius: 2.04,
    period: 6.27,
    tempK: 1150,
    distLy: 59.6,
    star: "Pi Mensae (Жовтий карлик G0V)",
    starEn: "Pi Mensae (G0V Yellow Dwarf)",
    year: 2018,
    descUk: "Історична перша відкрита TESS екзопланета у вересні 2018 року. Обертається навколо яскравої зорі, видимої неозброєним оком у сузір'ї Столова Гора.",
    descEn: "Historic first exoplanet confirmed from TESS observations in September 2018, orbiting a bright naked-eye star in Mensa.",
    archiveUrl: "https://exoplanetarchive.ipac.caltech.edu/overview/Pi%20Men%20c",
  },
];

export default function TessExoplanetArchive() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [liveCount, setLiveCount] = useState({ toi: 7420, confirmed: 585 });
  const [isLiveConnected, setIsLiveConnected] = useState(false);

  // Attempt non-blocking fetch from NASA Exoplanet Archive TAP API
  useEffect(() => {
    if (typeof fetch !== "function") return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    try {
      const p = fetch(
        "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+count(*)+as+cnt+from+ps+where+disc_facility+like+'%25TESS%25'+and+default_flag=1&format=json",
        { signal: controller.signal }
      );
      if (p && typeof p.then === "function") {
        p.then((res) => (res && res.ok ? res.json() : null))
          .then((data) => {
            if (data && data[0] && data[0].cnt) {
              const cnt = parseInt(data[0].cnt, 10);
              if (cnt > 500) {
                setLiveCount((prev) => ({ ...prev, confirmed: cnt }));
                setIsLiveConnected(true);
              }
            }
          })
          .catch(() => {
            // Graceful fallback to verified telemetry
          })
          .finally(() => clearTimeout(timeout));
      }
    } catch {
      // Ignore fetch setup errors
    }

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const filteredWorlds = CURATED_TESS_WORLDS.filter((w) => {
    if (filter !== "all" && w.category !== filter) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      return (
        w.name.toLowerCase().includes(q) ||
        (isUk ? w.typeUk : w.typeEn).toLowerCase().includes(q) ||
        (isUk ? w.star : w.starEn).toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="tess-wrap">
      {/* Header */}
      <div className="tess-section-head mission-section-head">
        <div className="tess-badge tess-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
          <span className="tess-dot pulse cyan" />
          <span>{missionText(isUk ? "ВІДКРИТІ ДАНІ NASA // АРХІВ ЕКЗОПЛАНЕТ // РОЗДІЛ 03" : "NASA OPEN DATA // EXOPLANET ARCHIVE // SECTION 03", isUk)}</span>
        </div>
        <h2 className="tess-section-title mission-section-title">
          {missionText(isUk ? "Реєстр Відкритих Світів: Від Зон Життя до Подвійних Зір" : "Confirmed Exoplanetary Registry: Habitable Worlds & Exotic Systems", isUk)}
        </h2>
        <p className="tess-section-sub mission-section-description">
          {missionText(isUk
            ? "Пряма інтеграція з базою даних NASA Exoplanet Archive (IPAC / Caltech). TESS перевершив усі початкові цілі місії, виявивши понад 7 400 кандидатів (TOI) та сотні підтверджених світів для спектроскопічного аналізу атмосфери телескопом James Webb."
            : "Direct integration with the NASA Exoplanet Archive (IPAC / Caltech). TESS has discovered over 7,400 candidates (TOIs) and hundreds of confirmed worlds earmarked for atmospheric characterization by the James Webb Space Telescope.", isUk)}
        </p>
      </div>

      {/* Control Bar: Filters, Live Badge, Search */}
      <div
        className="tess-glass-panel mission-panel"
        style={{
          padding: 20,
          marginBottom: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 14,
        }}
      >
        {/* Category Filter Pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className={`tess-preset-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            {missionText(isUk ? "Всі відкриття" : "All Worlds", isUk)} ({missionText(CURATED_TESS_WORLDS.length, isUk)})
          </button>
          <button
            type="button"
            className={`tess-preset-btn ${filter === "habitable" ? "active" : ""}`}
            onClick={() => setFilter("habitable")}
          >
            {missionText(isUk ? "Землеподібні (Зона життя)" : "Habitable Zone Earths", isUk)}
          </button>
          <button
            type="button"
            className={`tess-preset-btn ${filter === "superearth" ? "active" : ""}`}
            onClick={() => setFilter("superearth")}
          >
            {missionText(isUk ? "Суперземлі" : "Super-Earths", isUk)}
          </button>
          <button
            type="button"
            className={`tess-preset-btn ${filter === "exotic" ? "active" : ""}`}
            onClick={() => setFilter("exotic")}
          >
            {missionText(isUk ? "Екзотичні світи (Татуїн/Лава)" : "Exotic Worlds", isUk)}
          </button>
        </div>

        {/* Search Input & Live Status Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <input
            type="text"
            placeholder={isUk ? "Пошук екзопланети…" : "Search world…"}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "7px 14px",
              color: "var(--text)",
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              outline: "none",
              width: 170,
            }}
          />

          <span
            style={{
              padding: "4px 10px",
              borderRadius: 8,
              background: isLiveConnected ? "rgba(16, 185, 129, 0.15)" : "rgba(6, 182, 212, 0.1)",
              border: `1px solid ${isLiveConnected ? "rgba(16, 185, 129, 0.35)" : "rgba(6, 182, 212, 0.3)"}`,
              color: isLiveConnected ? "var(--tess-accent)" : "var(--tess-cyan)",
              fontSize: 10.5,
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
            }}
          >
            {missionText(isLiveConnected ? "● NASA IPAC TAP LIVE" : "NASA EXOPLANET ARCHIVE", isUk)}
          </span>
        </div>
      </div>

      {/* Live Discovery Counters Grid */}
      <div className="mission-grid"
        style={{
          display: "grid",
          "--mission-columns": "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Кандидати в екзопланети (TOI)" : "TESS Objects of Interest (TOIs)", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "var(--tess-accent)", marginTop: 4 }}>
            &gt; {missionText(liveCount.toi.toLocaleString(), isUk)}
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-gold)", marginTop: 4 }}>
            {missionText(isUk ? "Охоплено 85% небесної сфери" : "85% celestial sphere mapped", isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Підтверджені планети TESS" : "Confirmed TESS Exoplanets", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "var(--tess-cyan)", marginTop: 4 }}>
            {missionText(liveCount.confirmed.toLocaleString(), isUk)} <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>{missionText("світів", isUk)}</span>
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-accent)", marginTop: 4 }}>
            {missionText(isUk ? "Верифіковано наземними телескопами" : "Ground radial-velocity verified", isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Зірки під фотометричним моніторингом" : "Monitored Bright Target Stars", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "var(--text)", marginTop: 4 }}>
            200,000+
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
            {missionText(isUk ? "20-секундний та 2-хвилинний каденс" : "20-second & 2-minute cadence", isUk)}
          </div>
        </div>

        <div className="tess-glass-panel mission-panel" style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {missionText(isUk ? "Цільові світи для James Webb" : "Priority Targets for JWST", isUk)}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, color: "var(--tess-violet)", marginTop: 4 }}>
            150+
          </div>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--tess-gold)", marginTop: 4 }}>
            {missionText(isUk ? "Спектроскопія атмосфери та біомаркери" : "Atmospheric biosignature search", isUk)}
          </div>
        </div>
      </div>

      {/* Grid of Exoplanet Dossier Cards */}
      <div className="mission-grid"
        style={{
          display: "grid",
          "--mission-columns": "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 16,
        }}
      >
        {filteredWorlds.map((world) => (
          <div
            key={world.name}
            style={{
              background: "rgba(18, 20, 42, 0.75)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              transition: "transform 0.2s ease, border-color 0.2s ease",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span className="tess-badge tess-badge-accent mission-badge">
                  {missionText(isUk ? world.typeUk : world.typeEn, isUk)}
                </span>
                <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--tess-gold)", fontWeight: 700 }}>
                  {missionText(world.year, isUk)}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700, margin: "0 0 6px", color: "var(--text)" }}>
                {missionText(world.name, isUk)}
              </h3>
              <div style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 12 }}>
                {missionText(isUk ? world.star : world.starEn, isUk)} · <span style={{ color: "var(--tess-cyan)" }}>{missionText(world.distLy, isUk)} {missionText(isUk ? "св. р." : "ly", isUk)}</span>
              </div>

              <p style={{ fontSize: 12.5, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
                {missionText(isUk ? world.descUk : world.descEn, isUk)}
              </p>
            </div>

            {/* Planet Specs Grid */}
            <div className="mission-grid"
              style={{
                display: "grid",
                "--mission-columns": "repeat(3, 1fr)",
                gap: 8,
                borderTop: "1px solid var(--border)",
                borderBottom: "1px solid var(--border)",
                padding: "10px 0",
                fontSize: 10.5,
                fontFamily: "var(--font-mono)",
              }}
            >
              <div>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{missionText(isUk ? "РАДІУС" : "RADIUS", isUk)}</span>
                <strong style={{ color: "var(--tess-accent)", fontSize: 13 }}>{missionText(world.radius, isUk)} R⊕</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{missionText(isUk ? "ПЕРІОД" : "PERIOD", isUk)}</span>
                <strong style={{ color: "var(--tess-gold)", fontSize: 13 }}>{missionText(world.period, isUk)} d</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{missionText(isUk ? "ТЕМПЕРАТУРА" : "EQ TEMP", isUk)}</span>
                <strong style={{ color: world.tempK < 320 && world.tempK > 240 ? "var(--tess-accent)" : "var(--coral)", fontSize: 13 }}>
                  {missionText(world.tempK, isUk)} K
                </strong>
              </div>
            </div>

            {/* Action Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {missionText(isUk ? "Архів NASA IPAC:" : "NASA Archive:", isUk)}
              </span>
              <a
                href={world.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--tess-accent)",
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {missionText(isUk ? "Відкрити формуляр ↗" : "View Record ↗", isUk)}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
