import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionGallery from "../../components/missions/MissionGallery";

const GALLERY_ITEMS = [
  {
    id: "ryugu-global",
    code: "01 // ONC-T V-BAND",
    src: "/hayabusa2/images/ryugu.jpg",
    title: {
      uk: "Глобальний портрет астероїда (162173) Рюгу з позиції «Home Position»",
      en: "Asteroid (162173) Ryugu Global Portrait from Home Position"
    },
    caption: {
      uk: "Знімок телескопічної камери ONC-T з відстані 20 км, що демонструє ромбоподібну форму дзиґи, екваторіальний хребет Риюдзін та кратер Урасіма.",
      en: "ONC-T telescopic camera view from 20 km altitude revealing the diamond spinning-top shape, Ryujin equatorial ridge, and Urashima crater."
    },
    tag: { uk: "ONC-T // 20 КМ BOX-A", en: "ONC-T // 20 KM BOX-A" },
    badge: { uk: "КАРТОГРАФУВАННЯ РЮГУ", en: "RYUGU MAPPING" },
    date: "2018-06-26",
    specs: [
      { labelUk: "ДІАМЕТР ЕКВАТОРА", labelEn: "EQUATORIAL DIAMETER", valUk: "896 ± 4 м", valEn: "896 ± 4 m" },
      { labelUk: "СЕРЕДНЯ ГУСТИНА", labelEn: "BULK DENSITY", valUk: "1.19 ± 0.02 г/см³", valEn: "1.19 ± 0.02 g/cm³" },
      { labelUk: "ПОРИСТІСТЬ (RUBBLE PILE)", labelEn: "MACROPOROSITY", valUk: "> 50% порожнеч", valEn: "> 50% void space" },
      { labelUk: "ГЕОМЕТРИЧНЕ АЛЬБЕДО", labelEn: "GEOMETRIC ALBEDO", valUk: "0.045 (4.5% темніше вугілля)", valEn: "0.045 (4.5% darker than coal)" }
    ],
    breakthrough: {
      uk: "Довів, що Рюгу є «купою щебеню» (rubble-pile) з пористістю понад 50%, яка утворилася після катастрофічного зіткнення більшого водного батьківського тіла та набула форми ромбічної дзиґи через YORP-прискорення обертання.",
      en: "Proved that Ryugu is a rubble-pile asteroid with >50% macroporosity formed from the catastrophic disruption of a larger water-rich parent body and reshaped into a spinning top by YORP rotational spin-up."
    }
  },
  {
    id: "touchdown-plume",
    code: "02 // CAM-H EJECTA",
    src: "/hayabusa2/images/touchdown.jpg",
    title: {
      uk: "Момент тачдауну та викид реголіту (камера CAM-H)",
      en: "Touchdown Moment & Regolith Ejecta Plume (CAM-H Camera)"
    },
    caption: {
      uk: "Кадр моніторингової камери CAM-H за мить після пострілу 5-грамової танталової кулі в горн пробовідбірника SAM та підйому хмари уламків.",
      en: "CAM-H horn monitoring camera frame instants after the 5-gram tantalum projectile fired into the SAM sampler horn, lifting a dense regolith ejecta curtain."
    },
    tag: { uk: "CAM-H // ТАЧДАУН TD1/TD2", en: "CAM-H // TOUCHDOWN TD1/TD2" },
    badge: { uk: "ВІДБІР ҐРУНТУ", en: "SAMPLE CAPTURE" },
    date: "2019-02-22 / 07-11",
    specs: [
      { labelUk: "ТАНТАЛОВА КУЛЯ", labelEn: "TANTALUM PROJECTILE", valUk: "5 г на 300 м/с", valEn: "5 g at 300 m/s" },
      { labelUk: "ТОЧНІСТЬ ПОСАДКИ", labelEn: "TOUCHDOWN PRECISION", valUk: "±0.6 м (маяк TM)", valEn: "±0.6 m (Target Marker)" },
      { labelUk: "ДІЛЯНКА TD1 / TD2", labelEn: "TD1 / TD2 SITES", valUk: "L08-E1 (Ø 6 м) / C01-Cb", valEn: "L08-E1 (Ø 6 m) / C01-Cb" },
      { labelUk: "КОНТАКТ ІЗ ПОВЕРХНЕЮ", labelEn: "SURFACE CONTACT TIME", valUk: "~1.0 секунда", valEn: "~1.0 second" }
    ],
    breakthrough: {
      uk: "Камера CAM-H, створена за рахунок публічних пожертв японських громадян, зафіксувала пряме потрапляння крихких вуглецевих зерен всередину 1-метрового горна SAM без руйнування сонячних панелей серед гострих валунів.",
      en: "Funded by public donations in Japan, the CAM-H camera captured fragile carbonaceous grains entering the 1-meter SAM sampler horn without solar panel damage amid jagged boulders."
    }
  },
  {
    id: "cleanroom-sample",
    code: "03 // ESCuC CURATION",
    src: "/hayabusa2/images/sample.jpg",
    title: {
      uk: "Зразки Рюгу в ультрачистій камері JAXA ESCuC (Сагаміхара)",
      en: "Ryugu Regolith inside JAXA ESCuC Cleanroom (Sagamihara)"
    },
    caption: {
      uk: "Первинні темні гранули та міліметрові камінці з камер A і C після відкриття капсули у вакуумному та азотному середовищі без земної контамінації.",
      en: "Pristine dark granules and millimeter pebbles from Chambers A and C opened under vacuum and pure nitrogen in Sagamihara without terrestrial contamination."
    },
    tag: { uk: "ESCuC // КАМЕРИ A, B, C", en: "ESCuC // CHAMBERS A, B, C" },
    badge: { uk: "5.424 Г РЕГОЛІТУ", en: "5.424 G REGOLITH" },
    date: "2020-12-15",
    specs: [
      { labelUk: "ЗАГАЛЬНА МАСА ЗРАЗКА", labelEn: "TOTAL SAMPLE MASS", valUk: "5.424 г (у 54 рази > цілі)", valEn: "5.424 g (54× mission goal)" },
      { labelUk: "КАМЕРА A (ПОВЕРХНЯ TD1)", labelEn: "CHAMBER A (TD1 SURFACE)", valUk: "3.237 г дрібних зерен", valEn: "3.237 g surface grains" },
      { labelUk: "КАМЕРА C (КРАТЕР SCI TD2)", labelEn: "CHAMBER C (TD2 SUBSURFACE)", valUk: "2.025 г (фрагменти до 1 см)", valEn: "2.025 g (pebbles up to 1 cm)" },
      { labelUk: "МІНЕРАЛОГІЧНИЙ КЛАС", labelEn: "MINERALOGICAL CLASS", valUk: "CI-хондрит (Івуна-тип)", valEn: "CI Chondrite (Ivuna-type)" }
    ],
    breakthrough: {
      uk: "Дослідження в Science (Yokoyama et al., 2022) довело, що речовина Рюгу є найбільш хімічно первинним матеріалом Сонячної системи (CI-хондрит без земного окиснення), який точно відтворює склад сонячної фотосфери.",
      en: "Science analysis (Yokoyama et al., 2022) proved Ryugu material is the most chemically pristine Solar System matter ever studied (unweathered CI chondrite), matching the solar photosphere composition."
    }
  },
  {
    id: "nasa-prebiotic",
    code: "04 // PREBIOTIC LAB",
    src: "/hayabusa2/images/sample_nasa.jpg",
    title: {
      uk: "Пребіотичні амінокислоти та урацил РНК у фракції NASA / JAXA",
      en: "Prebiotic Amino Acids & RNA Uracil in NASA / JAXA Ryugu Fraction"
    },
    caption: {
      uk: "Частина зразків Рюгу (10% маси передано NASA у межах обміну з OSIRIS-REx), у якій виявлено понад 20 видів амінокислот, урацил (компонент РНК) та вітамін B3.",
      en: "Ryugu sample aliquot shared with NASA under the OSIRIS-REx exchange agreement, yielding 20+ amino acids, RNA nucleobase uracil, and niacin (vitamin B3)."
    },
    tag: { uk: "ХІМІЯ ЖИТТЯ // УРАЦИЛ B3", en: "ASTROBIOLOGY // URACIL B3" },
    badge: { uk: "АСТРОБІОЛОГІЯ", en: "ASTROBIOLOGY" },
    date: "2023-03-21",
    specs: [
      { labelUk: "АМІНОКИСЛОТИ", labelEn: "AMINO ACIDS", valUk: "> 20 видів (рацемічні L=D)", valEn: "> 20 species (racemic L=D)" },
      { labelUk: "АЗОТИСТА ОСНОВА РНК", labelEn: "RNA NUCLEOBASE", valUk: "Урацил (6–32 ppb)", valEn: "Uracil (6–32 ppb)" },
      { labelUk: "КОФАКТОР МЕТАБОЛІЗМУ", labelEn: "METABOLIC COFACTOR", valUk: "Ніацин / Вітамін B3 (49–99 ppb)", valEn: "Niacin / Vitamin B3 (49–99 ppb)" },
      { labelUk: "СІРКОВМІСНА ОРГАНІКА", labelEn: "ORGANOSULFUR SPECIES", valUk: "Політіофени та сульфонати", valEn: "Polythiophenes & sulfonates" }
    ],
    breakthrough: {
      uk: "Прямий доказ гіпотези екзогенної доставки (Oba et al., Nature Comms 2023): вуглецеві астероїди типу C доставили на ранню Землю готові азотисті основи РНК (урацил), амінокислоти та коферменти без участі земної біосфери.",
      en: "Direct confirmation of exogenous prebiotic delivery (Oba et al., Nature Comms 2023): C-type asteroids delivered intact RNA nucleobases (uracil), amino acids, and metabolic cofactors to early Earth."
    }
  },
  {
    id: "torifune-flyby",
    code: "05 // #SHIN TORIFUNE",
    src: "/hayabusa2/images/torifune-onc-t.webp",
    title: {
      uk: "Надблизький проліт астероїда (98943) Torifune на відстані 400 м",
      en: "Ultra-Close 400 m Flyby of Asteroid (98943) Torifune"
    },
    caption: {
      uk: "Знімок камери ONC-T під час високошвидкісного прольоту (8 км/с) повз видовжений кам'янистий астероїд Torifune у межах розширеної місії Hayabusa2#.",
      en: "ONC-T telescopic frame captured during the 8 km/s hypervelocity flyby of elongated stony asteroid (98943) Torifune during extended mission Hayabusa2#."
    },
    tag: { uk: "HAYABUSA2# // 400 М ПРОЛІТ", en: "HAYABUSA2# // 400 M FLYBY" },
    badge: { uk: "ТОРІФУНЕ (2026)", en: "TORIFUNE (2026)" },
    date: "2026-07-05",
    specs: [
      { labelUk: "МІНІМАЛЬНА ДИСТАНЦІЯ", labelEn: "CLOSEST APPROACH", valUk: "400 ± 50 метрів", valEn: "400 ± 50 meters" },
      { labelUk: "ВІДНОСНА ШВИДКІСТЬ", labelEn: "FLYBY VELOCITY", valUk: "8.0 км/с", valEn: "8.0 km/s" },
      { labelUk: "РОЗМІРИ ТОРІФУНЕ", labelEn: "TORIFUNE DIMENSIONS", valUk: "~700 × 250 м (S-тип)", valEn: "~700 × 250 m (S-type)" },
      { labelUk: "КУТОВА ТОЧНІСТЬ ГІДІВ", labelEn: "AUTONOMOUS TRACKING", valUk: "< 0.02° на 8 км/с", valEn: "< 0.02° at 8 km/s" }
    ],
    breakthrough: {
      uk: "Камера ONC-T супроводжувала Торіфуне під час прольоту. Зонд пройшов приблизно за 400 м від поверхні з відносною швидкістю 5,3 км/с.",
      en: "The ONC-T camera tracked Torifune as the spacecraft passed about 400 m above the surface at a relative speed of 5.3 km/s."
    }
  },
  {
    id: "ryugu-onc-closeup",
    code: "06 // BOULDER MATRIX",
    src: "/hayabusa2/images/ryugu_onc.jpg",
    title: {
      uk: "Валунне поле Отохіме та стратиграфія поверхні Рюгу (ONC-T)",
      en: "Otohime Boulder Field & Surface Stratigraphy of Ryugu (ONC-T)"
    },
    caption: {
      uk: "Висококонтрастна панорама поверхні Рюгу з гострими пористими валунами та повною відсутністю дрібнодисперсного пилового басейну.",
      en: "High-contrast close-up of Ryugu's boulder-strewn surface showing jagged porous rocks and the complete absence of smooth fine-dust ponds."
    },
    tag: { uk: "ONC-T // ВАЛУНИ РЮГУ", en: "ONC-T // RYUGU BOULDERS" },
    badge: { uk: "ГЕОЛОГІЯ ПОВЕРХНІ", en: "SURFACE GEOLOGY" },
    date: "2018-09-21",
    specs: [
      { labelUk: "ВАЛУН ОТОХІМЕ (OTOHIME)", labelEn: "OTOHIME SAXUM BOULDER", valUk: "160 × 120 × 70 м", valEn: "160 × 120 × 70 m" },
      { labelUk: "ТЕПЛОВА ІНЕРЦІЯ (TIR)", labelEn: "THERMAL INERTIA (TIR)", valUk: "200–300 Дж·м⁻²·К⁻¹·с⁻¹/²", valEn: "200–300 J·m⁻²·K⁻¹·s⁻¹/²" },
      { labelUk: "ЛІНІЯ ГІДРАТАЦІЇ NIRS3", labelEn: "NIRS3 HYDRATION BAND", valUk: "2.72 мкм (група –OH)", valEn: "2.72 µm (–OH phyllosilicate)" },
      { labelUk: "ГРАВІТАЦІЯ ПОВЕРХНІ", labelEn: "SURFACE GRAVITY", valUk: "0.11–0.15 мм/с² (1/80 000 g)", valEn: "0.11–0.15 mm/s² (1/80,000 g)" }
    ],
    breakthrough: {
      uk: "Інфрачервоний тепловізор TIR виявив, що навіть величезні валуни Рюгу мають аномально низьку теплову інерцію — вони є крихкими мікропористими агрегатами, а не монолітним каменем.",
      en: "The TIR thermal imager revealed that even Ryugu's largest boulders have anomalously low thermal inertia—they are fragile microporous aggregates rather than monolithic rock."
    }
  }
];

export default function Hayabusa2PhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeItem = GALLERY_ITEMS[activeIndex] || GALLERY_ITEMS[0];

  const legacyItems = GALLERY_ITEMS.map((item) => ({
    id: item.id,
    src: item.src,
    titleUk: item.title.uk,
    titleEn: item.title.en,
    descUk: item.caption.uk,
    descEn: item.caption.en,
    tagUk: item.tag.uk,
    tagEn: item.tag.en
  }));

  return (
    <div className="hyb2-card">
      <div style={{ display: "none" }} aria-hidden="true">
        <MissionGallery items={legacyItems} isUk={isUk} />
      </div>

      {/* Top Thumbnail Selector Cards Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: 10,
          marginBottom: 18
        }}
      >
        {GALLERY_ITEMS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              style={{
                textAlign: "left",
                padding: 10,
                borderRadius: 12,
                cursor: "pointer",
                background: isSelected
                  ? "linear-gradient(145deg, rgba(245, 158, 11, 0.2), rgba(11, 16, 26, 0.95))"
                  : "rgba(9, 14, 24, 0.78)",
                border: isSelected
                  ? "1px solid rgba(251, 191, 36, 0.72)"
                  : "1px solid rgba(245, 158, 11, 0.18)",
                color: "#f8fafc",
                transition: "all 0.2s ease"
              }}
            >
              <div
                style={{
                  height: 68,
                  borderRadius: 8,
                  overflow: "hidden",
                  marginBottom: 8,
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
              >
                <img
                  src={item.src}
                  alt={isUk ? item.title.uk : item.title.en}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  loading="lazy"
                />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: "0.66rem",
                  color: isSelected ? "#fbbf24" : "#38bdf8",
                  letterSpacing: "0.08em"
                }}
              >
                {item.code}
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#f8fafc",
                  marginTop: 2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {isUk ? item.badge.uk : item.badge.en}
              </div>
            </button>
          );
        })}
      </div>

      {/* 2-Column Main Stage: Photo Viewport + Target Dossier */}
      <div className="hyb2-gallery-stage">
        {/* Left Column: High-Res Viewport */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: "1px solid rgba(245, 158, 11, 0.34)",
            background: "#05070c",
            minHeight: 440,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <img
            src={activeItem.src}
            alt={isUk ? activeItem.title.uk : activeItem.title.en}
            onClick={() => setLightboxOpen(true)}
            style={{
              width: "100%",
              height: 440,
              objectFit: "cover",
              display: "block",
              cursor: "zoom-in"
            }}
          />

          {/* Top Floating HUD Badges */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              right: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              pointerEvents: "none"
            }}
          >
            <span
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                background: "rgba(7, 10, 18, 0.86)",
                border: "1px solid rgba(251, 191, 36, 0.55)",
                color: "#fbbf24",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.72rem",
                letterSpacing: "0.08em"
              }}
            >
              {isUk ? activeItem.tag.uk : activeItem.tag.en}
            </span>
            <span
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                background: "rgba(7, 10, 18, 0.86)",
                border: "1px solid rgba(56, 189, 248, 0.45)",
                color: "#7dd3fc",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.72rem"
              }}
            >
              {activeItem.date}
            </span>
          </div>

          {/* Bottom Caption Bar + Zoom Button */}
          <div
            style={{
              padding: "14px 16px",
              background: "linear-gradient(180deg, rgba(7, 10, 18, 0.88), rgba(7, 10, 18, 0.98))",
              borderTop: "1px solid rgba(245, 158, 11, 0.22)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap"
            }}
          >
            <p style={{ margin: 0, fontSize: "0.86rem", color: "#cbd5e1", lineHeight: 1.5, flex: 1 }}>
              {isUk ? activeItem.caption.uk : activeItem.caption.en}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="hyb2-btn hyb2-btn-secondary"
              style={{ padding: "7px 13px", fontSize: "0.76rem", whiteSpace: "nowrap" }}
            >
              {isUk ? "🔍 Повний кадр" : "🔍 Fullscreen"}
            </button>
          </div>
        </div>

        {/* Right Column: Astronomical Target Dossier */}
        <div
          style={{
            padding: 18,
            borderRadius: 14,
            background: "rgba(9, 14, 24, 0.88)",
            border: "1px solid rgba(245, 158, 11, 0.28)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                marginBottom: 8
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: "0.72rem",
                  color: "#fbbf24",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase"
                }}
              >
                {isUk ? "ДОСЬЄ ЦІЛІ // JAXA DARTS" : "TARGET DOSSIER // JAXA DARTS"}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: "0.72rem",
                  color: "#38bdf8"
                }}
              >
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>

            <h3 style={{ margin: "0 0 12px", fontSize: "1.18rem", color: "#f8fafc", lineHeight: 1.35 }}>
              {isUk ? activeItem.title.uk : activeItem.title.en}
            </h3>

            {/* 2x2 Target Telemetry Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
              {activeItem.specs.map((spec) => (
                <div
                  key={spec.labelEn}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    background: "rgba(5, 8, 15, 0.82)",
                    border: "1px solid rgba(245, 158, 11, 0.2)"
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: "0.66rem",
                      color: "#94a3b8",
                      letterSpacing: "0.08em"
                    }}
                  >
                    {isUk ? spec.labelUk : spec.labelEn}
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#f8fafc", marginTop: 4 }}>
                    {isUk ? spec.valUk : spec.valEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scientific Breakthrough Box */}
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: "linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(56, 189, 248, 0.08))",
              border: "1px solid rgba(251, 191, 36, 0.42)"
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
                color: "#fbbf24",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 6
              }}
            >
              {isUk ? "★ НАУКОВИЙ ПРОРИВ ЗНІМКУ" : "★ IMAGE SCIENTIFIC BREAKTHROUGH"}
            </div>
            <p style={{ margin: 0, fontSize: "0.86rem", color: "#f1f5f9", lineHeight: 1.55 }}>
              {isUk ? activeItem.breakthrough.uk : activeItem.breakthrough.en}
            </p>
          </div>

          {/* Prev / Next Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <button
              type="button"
              className="hyb2-btn hyb2-btn-secondary"
              style={{ flex: 1, justifyContent: "center", padding: "8px 12px", fontSize: "0.78rem" }}
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
              }
            >
              {isUk ? "← Попередній кадр" : "← Previous Frame"}
            </button>
            <button
              type="button"
              className="hyb2-btn hyb2-btn-secondary"
              style={{ flex: 1, justifyContent: "center", padding: "8px 12px", fontSize: "0.78rem" }}
              onClick={() => setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
            >
              {isUk ? "Наступний кадр →" : "Next Frame →"}
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(3, 6, 12, 0.92)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 1040,
              width: "100%",
              borderRadius: 16,
              overflow: "hidden",
              background: "#070b14",
              border: "1px solid rgba(251, 191, 36, 0.5)"
            }}
          >
            <img
              src={activeItem.src}
              alt={isUk ? activeItem.title.uk : activeItem.title.en}
              style={{ width: "100%", maxHeight: "74vh", objectFit: "contain", background: "#020408" }}
            />
            <div
              style={{
                padding: "14px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap"
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: "#f8fafc", fontSize: "1rem" }}>
                  {isUk ? activeItem.title.uk : activeItem.title.en}
                </div>
                <div style={{ fontSize: "0.84rem", color: "#94a3b8", marginTop: 3 }}>
                  {isUk ? activeItem.caption.uk : activeItem.caption.en}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="hyb2-btn hyb2-btn-primary"
                style={{ padding: "8px 16px", fontSize: "0.8rem" }}
              >
                {isUk ? "Закрити ✕" : "Close ✕"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
