import { useState } from "react";
import { useTranslation } from "react-i18next";
import { missionText } from "../../lib/missionText";
import MissionDialog from "../../components/missions/MissionDialog";

export const SWIFT_DISCOVERIES = [
  {
    id: "boat",
    num: "01",
    subUk: "01 // Рекордний спалах 2022",
    subEn: "01 // Record Phenomenon 2022",
    nameUk: "GRB 221009A — 'The BOAT' (Найяскравіший за всю історію)",
    nameEn: "GRB 221009A — 'The BOAT' (Brightest Of All Time)",
    imageSrc: "/swift/images/grb.jpg",
    photoLabelUk: "РЕНТГЕНІВСЬКІ КІЛЬЦЯ // 20+ КІЛЕЦЬ ПИЛОВОЇ ЛУНИ",
    photoLabelEn: "X-RAY DUST ECHOES // 20+ CONCENTRIC RINGS",
    dateUk: "9 Жовтня 2022",
    dateEn: "9 Oct 2022",
    redshiftUk: "z = 0.151 (~2.4 млрд св. р.)",
    redshiftEn: "z = 0.151 (~2.4 billion ly)",
    instrumentsUk: "BAT (насичення) + XRT (кільця) + UVOT",
    instrumentsEn: "BAT (saturated) + XRT (rings) + UVOT",
    highlightUk: "Подія, що трапляється раз на 10 000 років. Енергія спалаху іонізувала верхні шари іоносфери Землі.",
    highlightEn: "Once-in-10,000-year phenomenon whose intense gamma flux measurably disturbed Earth's upper ionosphere.",
    descUk:
      "Спалах виник внаслідок колапсу масивної зірки у наднову SN 2022xiw та народження чорної діри. Інтенсивність гамма-випромінювання настільки перевершила проектні межі BAT, що детектори тимчасово увійшли в насичення. XRT виявив безпрецедентну структуру з 20+ концентричних кілець розсіювання на порошинах нашої Галактики.",
    descEn:
      "Resulting from the core collapse of an ultraluminous massive star into a black hole (SN 2022xiw). Gamma-ray flux was so extreme that it saturated BAT detectors. XRT captured over 20 concentric dust-scattering rings as X-rays echoed through interstellar dust sheets in the Milky Way.",
    stat1KUk: "ЕНЕРГІЯ / ФЛЮЕНС:",
    stat1KEn: "FLUENCE / ENERGY:",
    stat1V: "2.1 × 10⁻¹ erg/cm²",
    stat2KUk: "ЧЕРВОНИЙ ЗСУВ:",
    stat2KEn: "REDSHIFT REACH:",
    stat2V: "z = 0.151 (2.4 Gly)",
    stat3KUk: "ТРИВАЛІСТЬ Т90:",
    stat3KEn: "T90 DURATION:",
    stat3V: "~300 Seconds",
    stat4KUk: "ПЕРІОДИЧНІСТЬ:",
    stat4KEn: "EVENT RATE:",
    stat4V: "1 in 10,000 Years",
  },
  {
    id: "naked_eye",
    num: "02",
    subUk: "02 // Оптичний рекорд 2008",
    subEn: "02 // Optical Record 2008",
    nameUk: "GRB 080319B — 'Спалах, видимий неозброєним оком'",
    nameEn: "GRB 080319B — 'The Naked-Eye Burst'",
    imageSrc: "/swift/images/afterglow.jpg",
    photoLabelUk: "СИНТЕЗ XRT + UVOT // 5.3 MAG У ВИДИМОМУ СВІТЛІ",
    photoLabelEn: "XRT + UVOT FUSION // 5.3 MAG VISUAL OPTICAL",
    dateUk: "19 Березня 2008",
    dateEn: "19 Mar 2008",
    redshiftUk: "z = 0.937 (~7.5 млрд св. р.)",
    redshiftEn: "z = 0.937 (~7.5 billion ly)",
    instrumentsUk: "BAT (тригер 06:12:49 UTC) + XRT + UVOT",
    instrumentsEn: "BAT (trigger 06:12:49 UTC) + XRT + UVOT",
    highlightUk: "Найвіддаленіший об'єкт у Всесвіті, який людина могла побачити неозброєним оком без бінокля чи телескопа.",
    highlightEn: "Most distant object ever seen by the naked human eye without binoculars or telescopes.",
    descUk:
      "Оптичне післясвітіння досягло пікової видимої зоряної величини 5.3 mag і тривало близько 30 секунд. Якби будь-яка людина в цей момент дивилася в сузір'я Волопаса, вона побачила б світло від катаклізму, що стався 7.5 мільярдів років тому — задовго до утворення Землі та Сонця. Це пояснюється ультрарелятивістським вузьким джетом (кут розкриття лише 0.4°), спрямованим точно на Землю.",
    descEn:
      "The optical afterglow peaked at magnitude 5.3 and remained visible to the naked human eye for approximately 30 seconds. Photons emitted 7.5 billion years ago reached Earth focused inside an extremely narrow, Lorentz-boosted relativistic jet (opening angle ~0.4°) pointed right at our planet.",
    stat1KUk: "ПІКОВА ЯСКРАВІСТЬ:",
    stat1KEn: "PEAK MAGNITUDE:",
    stat1V: "5.3 mag (Naked Eye)",
    stat2KUk: "ЧЕРВОНИЙ ЗСУВ:",
    stat2KEn: "REDSHIFT REACH:",
    stat2V: "z = 0.937 (7.5 Gly)",
    stat3KUk: "КУТ ДЖЕТА:",
    stat3KEn: "JET OPENING:",
    stat3V: "θ_j ≈ 0.4° (Ultra-narrow)",
    stat4KUk: "ФАКТОР ЛОРЕНЦА:",
    stat4KEn: "LORENTZ FACTOR:",
    stat4V: "Γ ≈ 300 (0.999995c)",
  },
  {
    id: "tde",
    num: "03",
    subUk: "03 // Релятивістський джет 2011",
    subEn: "03 // Relativistic Jet 2011",
    nameUk: "Swift J1644+57 — Припливний розрив зорі чорною дірою",
    nameEn: "Swift J1644+57 — Relativistic Tidal Disruption Event",
    imageSrc: "/swift/images/tde.jpg",
    photoLabelUk: "РЕКОРДНИЙ РЕЛЯТИВІСТСЬКИЙ ДЖЕТ // 0.995c",
    photoLabelEn: "RELATIVISTIC TDE JET // 0.995c BEAM",
    dateUk: "28 Березня 2011",
    dateEn: "28 Mar 2011",
    redshiftUk: "z = 0.354 (~3.8 млрд св. р.)",
    redshiftEn: "z = 0.354 (~3.8 billion ly)",
    instrumentsUk: "BAT (тривожне сповіщення) + XRT (моніторинг)",
    instrumentsEn: "BAT (burst alert) + XRT (monitoring)",
    highlightUk: "Перше в історії пряме спостереження народження релятивістського джета під час пожирання зорі чорною дірою.",
    highlightEn: "First-ever direct observation of a relativistic jet launched during tidal stellar destruction.",
    descUk:
      "Зірка сонячного типу підійшла занадто близько до сплячої надмасивної чорної діри (масою ~10⁶ мас Сонця) в центрі далекої галактики. Припливні сили розірвали зірку на спагетіподібний газовий потік, а акреція речовини запустила потужний релятивістський струмінь (джет), що світився у рентгені сотні діб поспіль.",
    descEn:
      "A solar-mass star wandered too close to a dormant supermassive black hole in a distant galaxy. Tidal gravitational shear tore the star apart, and sudden accretion ignited a newly formed relativistic jet pointing directly toward Swift, glowing brightly in X-rays for hundreds of days.",
    stat1KUk: "ТИП КАТАКЛІЗМУ:",
    stat1KEn: "PHENOMENON TYPE:",
    stat1V: "Relativistic TDE",
    stat2KUk: "МАСА ЧОРНОЇ ДІРИ:",
    stat2KEn: "SMBH MASS:",
    stat2V: "~10⁶ M☉ (Dormant)",
    stat3KUk: "ТРИВАЛІСТЬ ЕМІСІЇ:",
    stat3KEn: "X-RAY DURATION:",
    stat3V: "> 300 Days",
    stat4KUk: "ШВИДКІСТЬ ДЖЕТА:",
    stat4KEn: "JET VELOCITY:",
    stat4V: "0.995c (Relativistic)",
  },
  {
    id: "kilonova",
    num: "04",
    subUk: "04 // Кілонова GW170817",
    subEn: "04 // Kilonova GW170817",
    nameUk: "GW170817 / AT2017gfo — Перша спостережувана кілонова",
    nameEn: "GW170817 / AT2017gfo — Binary Neutron Star Kilonova",
    imageSrc: "/swift/images/kilonova.jpg",
    photoLabelUk: "ЗЛИТТЯ НЕЙТРОННИХ ЗІР // ГРАВІТАЦІЙНІ ХВИЛІ",
    photoLabelEn: "NEUTRON STAR MERGER // GRAVITATIONAL WAVES",
    dateUk: "17 Серпня 2017",
    dateEn: "17 Aug 2017",
    redshiftUk: "d = 40 Мпк (~130 млн св. р.)",
    redshiftEn: "d = 40 Mpc (~130 million ly)",
    instrumentsUk: "XRT & UVOT швидке сканування локалізації LIGO/Virgo",
    instrumentsEn: "XRT & UVOT rapid tiling of LIGO/Virgo error box",
    highlightUk: "Початок епохи багатоканальної астрономії: спільна реєстрація гравітаційних хвиль, гамма-променів і світла кілонової.",
    highlightEn: "Dawn of multi-messenger astronomy: joint detection of gravitational waves and radioactive r-process kilonova.",
    descUk:
      "Злиття двох нейтронних зір зафіксовано детекторами LIGO та Virgo. Завдяки високій швидкості наведення UVOT зміг одним із перших зареєструвати яскраве ультрафіолетове світло від радіоактивного розпаду новоутворених важких елементів (золота, платини та урану) в оболонці кілонової.",
    descEn:
      "Gravitational-wave signal GW170817 triggered global observatories. Swift UVOT was among the first instruments to capture rapid ultraviolet emission from radioactive debris, confirming the cosmic forge where heavy r-process elements like gold and platinum are forged.",
    stat1KUk: "СИГНАЛ LIGO/VIRGO:",
    stat1KEn: "GW TRIGGER:",
    stat1V: "GW170817",
    stat2KUk: "ВІДСТАНЬ:",
    stat2KEn: "DISTANCE:",
    stat2V: "40 Mpc (~130 Mly)",
    stat3KUk: "ПОЛІВ СКАНУВАННЯ:",
    stat3KEn: "UVOT/XRT TILINGS:",
    stat3V: "750+ Pointings",
    stat4KUk: "НУКЛЕОСИНТЕЗ:",
    stat4KEn: "NUCLEOSYNTHESIS:",
    stat4V: "r-process (Gold & Pt)",
  },
];

export default function SwiftMultiWavelengthVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedId, setSelectedId] = useState("boat");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const burst = SWIFT_DISCOVERIES.find((b) => b.id === selectedId) || SWIFT_DISCOVERIES[0];

  return (
    <div className="mission-module swift-module soho-module ecl-module">
      {/* 1. Section Header */}
      <div className="psp-section-header swift-section-header soho-section-header" style={{ marginBottom: 20 }}>
        <div className="psp-badge-row swift-badge-row" style={{ marginBottom: 12 }}>
          <span className="psp-pill swift-pill">
            <span className="psp-dot pulse" style={{ background: "var(--swift-accent, #F43F5E)" }} />
            {missionText(
              isUk
                ? "ЕПОХАЛЬНІ АСТРОФІЗИЧНІ ВІДКРИТТЯ // 22 РОКИ НА LEO"
                : "LANDMARK ASTROPHYSICAL DISCOVERIES // 22-YEAR LEO ARCHIVE",
              isUk
            )}
          </span>
          <span className="psp-pill swift-pill">
            ⚡ {missionText(isUk ? "МУЛЬТИХВИЛЬОВА ТЕЛЕМЕТРІЯ" : "MULTI-WAVELENGTH TELEMETRY", isUk)}
          </span>
        </div>

        <h2 className="psp-section-title swift-section-title">
          {missionText(
            isUk ? "Каталог Легендарних Космічних Катаклізмів" : "Observational Milestones of the Swift Era",
            isUk
          )}
        </h2>
        <p className="psp-section-desc swift-section-desc">
          {missionText(
            isUk
              ? "Понад 1 650 зареєстрованих гамма-спалахів, відкриття надсвітлових джетів та перші в історії синхронізовані спостереження гравітаційних хвиль і кілонових."
              : "Over 1,650 detected gamma-ray bursts, discovery of relativistic tidal disruption jets, and rapid-response UV/X-ray follow-up of gravitational waves and kilonovae.",
            isUk
          )}
        </p>
      </div>

      {/* 2. Top Interactive Discovery Selector Cards Strip (Matching Euclid / SOHO standard) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {SWIFT_DISCOVERIES.map((b) => {
          const isSel = b.id === selectedId;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "12px 16px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isSel ? "rgba(244, 63, 94, 0.22)" : "rgba(10, 14, 26, 0.7)",
                border: isSel
                  ? "1.5px solid var(--swift-accent, #F43F5E)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSel ? "0 0 18px rgba(244, 63, 94, 0.3)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <span
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: isSel ? "var(--swift-cyan, #38BDF8)" : "var(--text-dim)",
                    fontWeight: 700,
                  }}
                >
                  {isUk ? b.subUk : b.subEn}
                </span>
                {isSel && (
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "var(--swift-accent, #F43F5E)",
                      boxShadow: "0 0 8px var(--swift-accent, #F43F5E)",
                    }}
                  />
                )}
              </div>
              <strong
                style={{
                  fontSize: 13,
                  fontFamily: "var(--font-display)",
                  color: isSel ? "#FFFFFF" : "var(--text)",
                  marginTop: 2,
                  lineHeight: 1.35,
                }}
              >
                {missionText(isUk ? b.nameUk.split(" — ")[0] : b.nameEn.split(" — ")[0], isUk)}
              </strong>
              <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
                {isUk ? b.dateUk : b.dateEn} · {isUk ? b.redshiftUk.split(" ")[0] : b.redshiftEn.split(" ")[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Discovery Showcase Stage (Matching Euclid Screenshots 3 & 4) */}
      <div
        className="ecl-gallery-stage"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 22,
          alignItems: "stretch",
        }}
      >
        {/* Left Column: Large Interactive High-Resolution Image Viewport */}
        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: 14,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 480,
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid rgba(244, 63, 94, 0.25)",
              background: "#030712",
              cursor: "zoom-in",
            }}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setLightboxOpen(true)}
            aria-label={isUk ? `Відкрити у повному розмірі: ${burst.nameUk}` : `Open full size: ${burst.nameEn}`}
          >
            <img
              key={burst.id}
              src={burst.imageSrc}
              alt={isUk ? burst.nameUk : burst.nameEn}
              loading="eager"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.4s ease",
              }}
            />

            {/* Top-Left Spectral Pill Badge */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                background: "rgba(10, 14, 26, 0.88)",
                backdropFilter: "blur(8px)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(56, 189, 248, 0.35)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: "var(--swift-cyan, #38BDF8)",
                pointerEvents: "none",
              }}
            >
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? burst.photoLabelUk : burst.photoLabelEn}</span>
            </div>

            {/* Bottom Floating Caption Overlay */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "linear-gradient(to top, rgba(10, 14, 26, 0.95) 0%, rgba(10, 14, 26, 0.7) 65%, transparent 100%)",
                padding: "24px 16px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 12,
              }}
            >
              <div>
                <h4 style={{ margin: "0 0 4px", fontSize: 15, fontFamily: "var(--font-display)", color: "#FFFFFF" }}>
                  {missionText(isUk ? burst.nameUk : burst.nameEn, isUk)}
                </h4>
                <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? burst.redshiftUk : burst.redshiftEn} · {isUk ? burst.dateUk : burst.dateEn}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 8,
                  background: "rgba(244, 63, 94, 0.25)",
                  border: "1px solid var(--swift-accent, #F43F5E)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <span>⛶</span>
                <span>{isUk ? "Повний розмір ↗" : "Full Resolution ↗"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Astrophysical Dossier & 4 Stat Cards */}
        <div
          className="swift-glass-panel soho-glass-panel ecl-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: 14,
          }}
        >
          <div>
            {/* Top Eyebrow Badges */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span
                style={{
                  background: "rgba(244, 63, 94, 0.16)",
                  border: "1px solid var(--swift-accent, #F43F5E)",
                  color: "var(--swift-accent, #F43F5E)",
                  padding: "3px 9px",
                  borderRadius: 6,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                }}
              >
                {`DISCOVERY PROFILE ${burst.num} // ${burst.id.toUpperCase()}`}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                NASA HEASARC & SWIFT SCIENCE ARCHIVE
              </span>
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 20,
                fontWeight: 800,
                color: "#FFFFFF",
                margin: "0 0 12px",
                lineHeight: 1.3,
              }}
            >
              {missionText(isUk ? burst.nameUk : burst.nameEn, isUk)}
            </h3>

            <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(226, 232, 240, 0.9)", margin: "0 0 16px" }}>
              {missionText(isUk ? burst.descUk : burst.descEn, isUk)}
            </p>

            {/* Scientific Breakthrough Quote Card */}
            <div
              style={{
                background: "rgba(244, 63, 94, 0.08)",
                borderLeft: "3px solid var(--swift-accent, #F43F5E)",
                padding: "12px 16px",
                borderRadius: "0 8px 8px 0",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--swift-accent, #F43F5E)", fontWeight: 700, marginBottom: 3 }}>
                ★ {missionText(isUk ? "НАУКОВИЙ ПРОРИВ" : "ASTROPHYSICAL BREAKTHROUGH", isUk)}
              </div>
              <div style={{ fontSize: 12, color: "#FFFFFF", fontStyle: "italic", lineHeight: 1.45 }}>
                "{missionText(isUk ? burst.highlightUk : burst.highlightEn, isUk)}"
              </div>
            </div>

            {/* 4 Metric Cards in 2x2 Grid (Matching Euclid/SOHO standard) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <div className="soho-metric-card" style={{ padding: "10px 14px", background: "rgba(15, 23, 42, 0.7)", borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <span className="soho-metric-label" style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                  {isUk ? burst.stat1KUk : burst.stat1KEn}
                </span>
                <span className="soho-metric-val" style={{ fontSize: 14, color: "var(--swift-cyan, #38BDF8)", fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 2, display: "block" }}>
                  {burst.stat1V}
                </span>
              </div>

              <div className="soho-metric-card" style={{ padding: "10px 14px", background: "rgba(15, 23, 42, 0.7)", borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <span className="soho-metric-label" style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                  {isUk ? burst.stat2KUk : burst.stat2KEn}
                </span>
                <span className="soho-metric-val" style={{ fontSize: 14, color: "#FFFFFF", fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 2, display: "block" }}>
                  {burst.stat2V}
                </span>
              </div>

              <div className="soho-metric-card" style={{ padding: "10px 14px", background: "rgba(15, 23, 42, 0.7)", borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <span className="soho-metric-label" style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                  {isUk ? burst.stat3KUk : burst.stat3KEn}
                </span>
                <span className="soho-metric-val" style={{ fontSize: 14, color: "var(--swift-accent, #F43F5E)", fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 2, display: "block" }}>
                  {burst.stat3V}
                </span>
              </div>

              <div className="soho-metric-card" style={{ padding: "10px 14px", background: "rgba(15, 23, 42, 0.7)", borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <span className="soho-metric-label" style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                  {isUk ? burst.stat4KUk : burst.stat4KEn}
                </span>
                <span className="soho-metric-val" style={{ fontSize: 14, color: "#34D399", fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 2, display: "block" }}>
                  {burst.stat4V}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Line */}
          <div
            style={{
              marginTop: 18,
              paddingTop: 12,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)",
            }}
          >
            <span>NASA GODDARD SPACE FLIGHT CENTER</span>
            <span>SWIFT MOC PENN STATE</span>
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      {lightboxOpen && (
        <MissionDialog
          className="mission-lightbox"
          aria-label={isUk ? burst.nameUk : burst.nameEn}
          onClose={() => setLightboxOpen(false)}
        >
          <div className="mission-lightbox-header">
            <h3>{isUk ? burst.nameUk : burst.nameEn}</h3>
            <button type="button" onClick={() => setLightboxOpen(false)}>
              {isUk ? "Закрити" : "Close"} ✕
            </button>
          </div>
          <div style={{ textAlign: "center", background: "#02040A", borderRadius: 8, overflow: "hidden", margin: "14px 0" }}>
            <img
              src={burst.imageSrc}
              alt={isUk ? burst.nameUk : burst.nameEn}
              style={{ maxWidth: "100%", maxHeight: "75vh", objectFit: "contain" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, fontSize: 12, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--swift-cyan)" }}>{isUk ? burst.photoLabelUk : burst.photoLabelEn}</span>
            <span style={{ color: "var(--text-dim)" }}>{isUk ? burst.dateUk : burst.dateEn} · {isUk ? burst.redshiftUk : burst.redshiftEn}</span>
          </div>
        </MissionDialog>
      )}
    </div>
  );
}
