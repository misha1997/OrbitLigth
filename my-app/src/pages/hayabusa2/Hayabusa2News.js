import React from "react";
import { useTranslation } from "react-i18next";

const NEWS_ITEMS = [
  {
    id: "torifune-flyby-2026",
    date: "2026-07-05",
    category: {
      uk: "РОЗШИРЕНА МІСІЯ HAYABUSA2#",
      en: "EXTENDED MISSION HAYABUSA2#"
    },
    title: {
      uk: "Надблизький проліт астероїда (98943) Torifune на відстані 400 м і швидкості 8 км/с",
      en: "Ultra-Close 400 m Flyby of Asteroid (98943) Torifune at 8 km/s"
    },
    summary: {
      uk: "Зонд Hayabusa2 успішно виконав високошвидкісний проліт повз кам'янистий астероїд (98943) Torifune (2001 CC21). Автономна система оптичного супроводу ONC-T втримала видовжене 700-метрове тіло в центрі кадру на дистанції лише 400 метрів — це випробування автономного наведення під час швидкісного прольоту.",
      en: "Hayabusa2 successfully executed a hypervelocity flyby of stony asteroid (98943) Torifune (2001 CC21). Autonomous ONC-T optical tracking locked onto the elongated 700 m body from just 400 meters away, testing autonomous navigation for a high-speed flyby."
    },
    metric: {
      uk: "400 М // 8.0 КМ/С АВТОНОМНИЙ ГІД",
      en: "400 M // 8.0 KM/S AUTONOMOUS TRACKING"
    },
    image: "/hayabusa2/images/torifune-onc-t.webp",
    link: "https://www.hayabusa2.jaxa.jp/en/",
    linkLabel: { uk: "Реліз JAXA ISAS ↗", en: "JAXA ISAS Release ↗" }
  },
  {
    id: "uracil-niacin-nature-2023",
    date: "2023-03-21",
    category: {
      uk: "ПРЕБІОТИЧНА ХІМІЯ // NATURE COMMS",
      en: "PREBIOTIC CHEMISTRY // NATURE COMMS"
    },
    title: {
      uk: "У зразках Рюгу відкрито урацил (основу РНК), ніацин (вітамін B3) та 20+ амінокислот",
      en: "RNA Nucleobase Uracil, Niacin (Vitamin B3) & 20+ Amino Acids Discovered in Ryugu"
    },
    summary: {
      uk: "Команда проф. Ясухіро Оба (Університет Хоккайдо) виявила у первинних зразках з камер A і C азотисту основу РНК урацил (6–32 ppb) і кофермент метаболізму вітамін B3 (49–99 ppb). Відсутність земної контамінації остаточно довела космічне походження будівельних блоків РНК.",
      en: "Prof. Yasuhiro Oba's team (Hokkaido University) identified RNA nucleobase uracil (6–32 ppb) and metabolic cofactor vitamin B3 (49–99 ppb) in pristine Chambers A & C samples. Zero terrestrial contamination confirmed the extraterrestrial origin of RNA building blocks."
    },
    metric: {
      uk: "УРАЦИЛ 6–32 PPB // ВІТАМІН B3 49–99 PPB",
      en: "URACIL 6–32 PPB // VITAMIN B3 49–99 PPB"
    },
    image: "/hayabusa2/images/sample_nasa.jpg",
    link: "https://doi.org/10.1038/s41467-023-36904-3",
    linkLabel: { uk: "Стаття Nature Comms ↗", en: "Nature Comms Paper ↗" }
  },
  {
    id: "ci-chondrite-science-2022",
    date: "2022-06-09",
    category: {
      uk: "КОСМОХІМІЯ // SCIENCE",
      en: "COSMOCHEMISTRY // SCIENCE"
    },
    title: {
      uk: "Рюгу визнано найбільш хімічно первинним матеріалом Сонячної системи (CI-хондрит)",
      en: "Ryugu Confirmed as the Most Chemically Pristine Solar System Material (CI Chondrite)"
    },
    summary: {
      uk: "Ізотопний та мінералогічний аналіз 5.424 г доставленого реголіту (Yokoyama et al., Science) показав повну відповідність елементного складу Рюгу сонячній фотосфері. Водна зміна мінералів відбулася за температури ~37 °C лише через 5.2 млн років після народження перших твердих тіл CAI.",
      en: "Isotopic and mineralogical analysis of the 5.424 g returned regolith (Yokoyama et al., Science) showed Ryugu matches the solar photosphere elemental abundance. Aqueous alteration occurred at ~37 °C just 5.2 Myr after the first Solar System solids (CAIs)."
    },
    metric: {
      uk: "5.424 Г CI-ХОНДРИТУ // +5.2 МЛН РОКІВ CAI",
      en: "5.424 G CI CHONDRITE // +5.2 MYR POST-CAI"
    },
    image: "/hayabusa2/images/sample.jpg",
    link: "https://doi.org/10.1126/science.abn7850",
    linkLabel: { uk: "Публікація Science ↗", en: "Science Publication ↗" }
  }
];

export default function Hayabusa2News() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 310px), 1fr))",
        gap: 18
      }}
    >
      {NEWS_ITEMS.map((item) => (
        <article
          key={item.id}
          className="hyb2-card"
          style={{
            padding: 0,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <div>
            {/* 180px Photo Header */}
            <div
              style={{
                position: "relative",
                height: 185,
                overflow: "hidden",
                borderBottom: "1px solid rgba(245, 158, 11, 0.25)"
              }}
            >
              <img
                src={item.image}
                alt={isUk ? item.title.uk : item.title.en}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(6,10,18,0.18) 0%, rgba(6,10,18,0.88) 100%)"
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  right: 12,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "rgba(7, 10, 18, 0.85)",
                    border: "1px solid rgba(251, 191, 36, 0.55)",
                    color: "#fbbf24",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.08em"
                  }}
                >
                  {isUk ? item.category.uk : item.category.en}
                </span>
                <span
                  style={{
                    padding: "4px 9px",
                    borderRadius: 999,
                    background: "rgba(7, 10, 18, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.4)",
                    color: "#7dd3fc",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "0.68rem"
                  }}
                >
                  {item.date}
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 12,
                  right: 12
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "3px 9px",
                    borderRadius: 6,
                    background: "rgba(245, 158, 11, 0.22)",
                    border: "1px solid rgba(251, 191, 36, 0.5)",
                    color: "#fef3c7",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "0.68rem",
                    fontWeight: 700
                  }}
                >
                  {isUk ? item.metric.uk : item.metric.en}
                </span>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "16px 18px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "1.08rem", color: "#f8fafc", lineHeight: 1.4 }}>
                {isUk ? item.title.uk : item.title.en}
              </h3>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.6 }}>
                {isUk ? item.summary.uk : item.summary.en}
              </p>
            </div>
          </div>

          {/* Footer link */}
          <div
            style={{
              padding: "12px 18px 16px",
              borderTop: "1px solid rgba(245, 158, 11, 0.14)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
                color: "#94a3b8"
              }}
            >
              JAXA // ISAS ARCHIVE
            </span>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#fbbf24",
                fontWeight: 700,
                fontSize: "0.82rem",
                textDecoration: "none"
              }}
            >
              {isUk ? item.linkLabel.uk : item.linkLabel.en}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
