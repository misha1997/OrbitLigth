import { useState } from "react";
import { useTranslation } from "react-i18next";

const SURVEY_MODES = [
  {
    id: "wide",
    num: "01",
    nameUk: "Широкий Огляд (Euclid Wide Survey)",
    nameEn: "Euclid Wide Survey",
    imageSrc: "/euclid/images/mosaic.jpg",
    photoLabelUk: "МОЗАЇКА ПІВДЕННОГО НЕБА // 208 ГІГАПІКСЕЛІВ",
    photoLabelEn: "SOUTHERN SKY MOSAIC // 208 GIGAPIXELS",
    coverageUk: "14 000+ кв. градусів (~35% усього неба)",
    coverageEn: "14,000+ sq. deg (~35% of total sky)",
    depthUk: "24.5 mag (видимий діапазон VIS)",
    depthEn: "24.5 mag (VIS optical depth)",
    timeUk: "6 років безперервного сканування",
    timeEn: "6 years continuous survey",
    descUk:
      "Головна космологічна програма телескопа: Euclid систематично сканує понад третину позагалактичного неба, ретельно уникаючи запиленої площини Чумацького Шляху та яскравого зодіакального світла Сонячної системи. Кожен тайл оглядається одночасно камерою VIS та спектрофотометром NISP для побудови 3D-карти 1.5 млрд галактик.",
    descEn:
      "The primary cosmological undertaking: Euclid systematically maps over a third of the extragalactic sky, steering clear of the dusty Milky Way plane and solar zodiacal light. Each pointing is observed concurrently by VIS and NISP to construct a 3D tomographic map of 1.5 billion galaxies.",
    stat1KUk: "ПЛОЩА ПОКРИТТЯ:",
    stat1KEn: "SKY COVERAGE:",
    stat1V: "14,000+ deg²",
    stat2KUk: "КІЛЬКІСТЬ ГАЛАКТИК:",
    stat2KEn: "RESOLVED GALAXIES:",
    stat2V: "1.5 Billion",
    stat3KUk: "ГЛИБИНА ЧАСУ:",
    stat3KEn: "LOOKBACK TIME:",
    stat3V: "10 Billion Years",
    stat4KUk: "ТОЧНІСТЬ ЗСУВУ:",
    stat4KEn: "SHEAR SYSTEMATICS:",
    stat4V: "< 10⁻⁴",
  },
  {
    id: "deep",
    num: "02",
    nameUk: "Глибокі Поля (Euclid Deep Fields)",
    nameEn: "Euclid Deep Fields (North, South, Fornax)",
    imageSrc: "/euclid/images/deepfield.jpg",
    photoLabelUk: "НАДГЛИБОКЕ ПОЛЕ // 26.5 MAG ЧУТЛИВІСТЬ",
    photoLabelEn: "ULTRA-DEEP FIELD // 26.5 MAG SENSITIVITY",
    coverageUk: "53 кв. градуси (3 виділені зони)",
    coverageEn: "53 sq. deg (3 dedicated zones)",
    depthUk: "26.5 mag (на 2 величини глибше за широкий огляд)",
    depthEn: "26.5 mag (2 magnitudes deeper than wide)",
    timeUk: "10% загального часу місії (~7 місяців)",
    timeEn: "10% total mission time (~7 months)",
    descUk:
      "Три надглибокі дослідницькі ділянки: Північне поле (EDF-North, 20 кв. град у Драконі), Південне поле (EDF-South, 23 кв. град у Золотій Рибі) та поле Печі (EDF-Fornax, 10 кв. град). Багаторазові повторні експозиції дозволяють зазирнути в епоху космічного світанку (перші галактики) та еталонно калібрувати фотометричні червоні зсуви.",
    descEn:
      "Three ultra-deep calibration fields: Euclid Deep Field North (20 deg² in Draco), Deep Field South (23 deg² in Dorado), and Deep Field Fornax (10 deg²). Repetitive pointings reach the cosmic dawn epoch, observing primordial proto-galaxies and calibrating photometric redshift templates.",
    stat1KUk: "СУМАРНЕ ПОЛЕ:",
    stat1KEn: "TOTAL DEEP AREA:",
    stat1V: "53 deg²",
    stat2KUk: "ГРАНИЧНА ВЕЛИЧИНА:",
    stat2KEn: "LIMITING MAGNITUDE:",
    stat2V: "26.5 mag (10σ)",
    stat3KUk: "ЧЕРВОНИЙ ЗСУВ:",
    stat3KEn: "REDSHIFT REACH:",
    stat3V: "z > 7 (Dawn)",
    stat4KUk: "ДОСЛІДЖЕННЯ:",
    stat4KEn: "PRIMARY SCIENCE:",
    stat4V: "Primordial IMF",
  },
  {
    id: "step_stare",
    num: "03",
    nameUk: "Метод 'Крок і Погляд' (Step-and-Stare)",
    nameEn: "Step-and-Stare Tiling Strategy",
    imageSrc: "/euclid/images/step_stare.jpg",
    photoLabelUk: "ТАЙЛІНГ НЕБА // 4 ДИЗЕРИ НА ПОЛЕ",
    photoLabelEn: "SKY TILING // 4 DITHERS PER POINTING",
    coverageUk: "0.53 кв. градуса за одне наведення",
    coverageEn: "0.53 sq. deg per single tile",
    depthUk: "4 субпіксельні зміщені експозиції (~70 хв)",
    depthEn: "4 sub-pixel dithered exposures (~70 min)",
    timeUk: "~4 хвилини на перехід до наступного тайлу",
    timeEn: "~4 min slew to adjacent tile",
    descUk:
      "Високоточний конвеєр спостережень: телескоп фіксує поле 0.53 кв. градуса протягом 70 хвилин, виконуючи 4 дизери (мікрозміщення на 100 кутових секунд). Це дозволяє перекрити проміжки між 36 CCD-матрицями камери VIS та усунути сліди космічних променів. Після цього мікрорушії холодного газу за 4 хвилини повертають телескоп до наступного поля без жодних залишкових вібрацій.",
    descEn:
      "Precision step-and-stare pipeline: Euclid settles on a 0.53 deg² tile for ~70 minutes, executing four 100-arcsec dithers to cover detector gaps between the 36 CCDs and reject cosmic rays. Cold gas micro-thrusters then slew the spacecraft to the adjacent tile in just 4 minutes without residual vibration.",
    stat1KUk: "РОЗМІР ПОЛЯ (FOV):",
    stat1KEn: "FIELD OF VIEW:",
    stat1V: "0.787° × 0.709°",
    stat2KUk: "ДИЗЕРНІ ЗМІЩЕННЯ:",
    stat2KEn: "DITHER PATTERN:",
    stat2V: "4 Exposures",
    stat3KUk: "ЧАС НАВЕДЕННЯ:",
    stat3KEn: "SLEW & SETTLE:",
    stat3V: "~240 Seconds",
    stat4KUk: "ПЕРЕДАЧА ДАНИХ:",
    stat4KEn: "DAILY DOWNLINK:",
    stat4V: "850 Gbit / Day",
  },
];

export default function EuclidSurveyStepAndStare() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedMode, setSelectedMode] = useState("wide");

  const mode = SURVEY_MODES.find((m) => m.id === selectedMode) || SURVEY_MODES[0];

  return (
    <div className="mission-module ecl-module soho-module">
      {/* 1. Header */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="psp-badge ecl-badge ecl-badge-accent soho-badge-gold">
            <span className="psp-dot pulse ecl-dot cyan" />
            <span>{isUk ? "СТРАТЕГІЯ СКАНУВАННЯ // ТОЧКА ЛАГРАНЖА L2" : "SURVEY STRATEGY // SUN-EARTH L2 HALO ORBIT"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
            14,000 SQ DEGREES EXTRAGALACTIC SKY
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Стратегія Огляду: Картування 3D-Геометрії Всесвіту" : "Euclid Cosmological Survey & Step-and-Stare Architecture"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Перебуваючи на гало-орбіті навколо точки Лагранжа L2 (1.5 млн км від Землі), Euclid захищений від тепла та світла Землі й Місяця, що дозволяє виконувати прецизійний огляд неба за методом 'Step-and-Stare'."
            : "Stationed in a halo orbit around Sun-Earth L2 (1.5 million km from Earth), Euclid enjoys a thermally pristine environment, tiling more than a third of the sky with uncompromised photometric precision."}
        </p>
      </div>

      {/* 2. Survey Mode Selector Buttons */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {SURVEY_MODES.map((m) => {
          const isSel = m.id === selectedMode;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMode(m.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "12px 16px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isSel ? "rgba(99, 102, 241, 0.22)" : "rgba(10, 14, 26, 0.6)",
                border: isSel ? "1.5px solid var(--ecl-accent, #6366F1)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSel ? "0 0 20px rgba(99, 102, 241, 0.25)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isSel ? "var(--ecl-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                  {m.num}{" // "}{isUk ? m.depthUk.split(" (")[0] : m.depthEn.split(" (")[0]}
                </span>
                {isSel && <span className="ecl-dot pulse indigo" />}
              </div>
              <strong style={{ fontSize: 13, color: isSel ? "#FFFFFF" : "var(--text)", fontFamily: "var(--font-display)" }}>
                {isUk ? m.nameUk.split(" (")[0] : m.nameEn.split(" (")[0]}
              </strong>
              <span style={{ fontSize: 10.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                {isUk ? m.timeUk : m.timeEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Display: Photo Viewport on Left, Deep Operational Parameters on Right */}
      <div
        className="ecl-instrument-cockpit"
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 20,
        }}
      >
        {/* Left: Authentic Photo Viewport with Real Survey Imagery */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ position: "relative", width: "100%", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(99, 102, 241, 0.25)" }}>
            <img
              src={mode.imageSrc}
              alt={isUk ? mode.nameUk : mode.nameEn}
              style={{
                width: "100%",
                height: 380,
                objectFit: "cover",
                display: "block",
                filter: "contrast(1.05) brightness(1.02)",
              }}
            />

            {/* Top-Left Mode Badge */}
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                background: "rgba(10, 14, 26, 0.88)",
                backdropFilter: "blur(8px)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(56, 189, 248, 0.35)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: "var(--ecl-cyan, #38BDF8)",
              }}
            >
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? mode.photoLabelUk : mode.photoLabelEn}</span>
            </div>

            {/* Bottom Caption Overlay */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "linear-gradient(to top, rgba(10, 14, 26, 0.95) 0%, rgba(10, 14, 26, 0.6) 70%, transparent 100%)",
                padding: "20px 16px 12px",
              }}
            >
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-accent, #818CF8)", marginBottom: 2 }}>
                {isUk ? mode.coverageUk : mode.coverageEn}
              </div>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(226, 232, 240, 0.9)", lineHeight: 1.45 }}>
                {isUk ? mode.descUk.slice(0, 130) + "…" : mode.descEn.slice(0, 130) + "…"}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Technical Dossier & Operational Grid */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 10,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ecl-cyan, #38BDF8)",
                  background: "rgba(56, 189, 248, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                SURVEY MODE {mode.num}{" // "}{mode.id.toUpperCase()}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                L2 HALO OPERATIONS
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px" }}>
              {isUk ? mode.nameUk : mode.nameEn}
            </h3>

            <p style={{ fontSize: "0.88rem", color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? mode.descUk : mode.descEn}
            </p>

            {/* 4-Item Data Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? mode.stat1KUk : mode.stat1KEn}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)", marginTop: 2, display: "block" }}>
                  {mode.stat1V}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? mode.stat2KUk : mode.stat2KEn}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#FFFFFF", marginTop: 2, display: "block" }}>
                  {mode.stat2V}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? mode.stat3KUk : mode.stat3KEn}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ecl-violet, #8B5CF6)", marginTop: 2, display: "block" }}>
                  {mode.stat3V}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? mode.stat4KUk : mode.stat4KEn}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#34D399", marginTop: 2, display: "block" }}>
                  {mode.stat4V}
                </strong>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(255, 255, 255, 0.08)", fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            ESA MISSION OPERATIONS CENTRE · ESOC DARMSTADT
          </div>
        </div>
      </div>
    </div>
  );
}
