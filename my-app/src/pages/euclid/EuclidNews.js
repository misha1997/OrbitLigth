import { useState } from "react";
import { useTranslation } from "react-i18next";

const NEWS = [
  {
    id: "sky_mosaic",
    dateUk: "15 Жовтня 2024",
    dateEn: "15 October 2024",
    image: "/euclid/images/mosaic.jpg",
    titleUk: "Перша мозаїка Всесвіту: оприлюднено шматочок карти на 208 гігапікселів",
    titleEn: "First Piece of Euclid's Map Revealed: 208-Gigapixel Southern Sky Mosaic",
    tagUk: "КАРТА ВСЕСВІТУ",
    tagEn: "COSMIC ATLAS",
    metricUk: "132 кв. град • 14 млн галактик",
    metricEn: "132 deg² • 14M galaxies",
    summaryUk:
      "ESA та Консорціум Euclid опублікували гігантський фрагмент майбутньої 3D-карти площею 132 кв. градуси (у 500 разів більше за площу повного Місяця). За 2 тижні огляду зафіксовано 14 мільйонів далеких галактик та 100 мільйонів зірок Чумацького Шляху з надзвичайною субпіксельною чіткістю.",
    summaryEn:
      "ESA released an extraordinary 132 deg² mosaic of the southern extragalactic sky (over 500 times the area of the full Moon). Captured in just two weeks, it resolves 14 million galaxies and 100 million Milky Way stars with pristine clarity.",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
  },
  {
    id: "rogue_planets",
    dateUk: "23 Травня 2024",
    dateEn: "23 May 2024",
    image: "/euclid/images/horsehead.jpg",
    titleUk: "Відкриття вільно плаваючих планет-вигнанців у зоряних колисках",
    titleEn: "Free-Floating Rogue Planets Discovered in Stellar Nurseries",
    tagUk: "ЕКЗОПЛАНЕТИ",
    tagEn: "EXOPLANETS",
    metricUk: "NISP ІЧ-діапазон • Маса ~ M_Jup",
    metricEn: "NISP Near-IR • Mass ~ M_Jup",
    summaryUk:
      "Інфрачервоний спектрофотометр NISP виявив десятки ізольованих об'єктів планетного масштабу (планет-вигнанців масою від кількох Юпітерів), що вільно блукають у глибокому космосі міжзоряних хмар Оріона без жодної батьківської зорі, проливаючи світло на гравітаційні механізми викиду планет.",
    summaryEn:
      "NISP's deep infrared sensitivity discovered dozens of isolated planetary-mass rogue worlds floating unbound through Orion's molecular nurseries, offering vital insights into planet-formation dynamics and ejection physics.",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
  },
  {
    id: "deicing",
    dateUk: "19 Березня 2024",
    dateEn: "19 March 2024",
    image: "/euclid/images/preview.jpg",
    titleUk: "Успішне мікронагрівання: оптика очищена від наношару льоду на 1.5 млн км",
    titleEn: "Successful In-Flight De-Icing: Optical Transmittance Fully Restored",
    tagUk: "ІНЖЕНЕРНИЙ ТРІУМФ",
    tagEn: "OPERATIONS",
    metricUk: "+34 °C сублімація • 100% сигнал",
    metricEn: "+34 °C sublimation • 100% signal",
    summaryUk:
      "Інженери центру ESOC провели ювелірну процедуру точкового мікронагрівання одного дзеркала на 34 градуси. Наношар водяного льоду, який сконденсувався з конструкційних матеріалів, миттєво сублімував у відкритий вакуум, повністю відновивши 100% оптичного сигналу камери VIS без порушення кріобалансу інших систем.",
    summaryEn:
      "ESOC flight controllers warmed a single mirror by 34 °C in an intricate procedure, sublimating nanometer-thin ice layers into vacuum and restoring 100% optical transmission to the VIS imager without compromising the telescope's cryogenic equilibrium.",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
  },
];

export default function EuclidNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeItem, setActiveItem] = useState(NEWS[0]);

  return (
    <div className="mission-module ecl-module soho-module">
      {/* 1. Header */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="psp-badge ecl-badge ecl-badge-accent soho-badge-gold">
            <span className="psp-dot pulse ecl-dot cyan" />
            <span>{isUk ? "ХРОНІКА МІСІЇ // ВІДОМОСТІ З ТОЧКИ L2" : "MISSION CHRONICLE // DISPATCHES FROM L2"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
            ESA & EUCLID CONSORTIUM RELEASES
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Вибрані Новини та Релізи Телескопа Euclid" : "Selected Euclid Discoveries & Science Releases"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Офіційні бюлетені Європейського космічного агентства та Наукового консорціуму Euclid: від публікації 208-гігапіксельних мозаїк до відкриття планет-вигнанців та порятунку оптики від нанольду."
            : "Official bulletins from ESA, the Euclid Consortium, and ESAC operations: from the 208-gigapixel southern mosaic to free-floating rogue worlds and optical de-icing triumphs."}
        </p>
      </div>

      {/* 2. Redesigned 3-Card Grid with Rich Photography & Clean HUD Design */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: 20,
        }}
      >
        {NEWS.map((item) => (
          <article
            key={item.id}
            className="ecl-glass-panel soho-glass-panel"
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: item.id === activeItem.id ? "1.5px solid var(--ecl-accent, #6366F1)" : "1px solid rgba(255, 255, 255, 0.08)",
              background: "rgba(10, 14, 26, 0.82)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "all 0.25s ease",
            }}
            onClick={() => setActiveItem(item)}
          >
            <div>
              {/* Photo Viewport */}
              <div style={{ position: "relative", width: "100%", height: 180, overflow: "hidden" }}>
                <img
                  src={item.image}
                  alt={isUk ? item.titleUk : item.titleEn}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.3s ease",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(10, 14, 26, 0.9) 0%, transparent 60%)",
                  }}
                />

                {/* Top-Left Category Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: "rgba(10, 14, 26, 0.85)",
                    backdropFilter: "blur(6px)",
                    padding: "4px 10px",
                    borderRadius: 6,
                    border: "1px solid rgba(99, 102, 241, 0.3)",
                    fontSize: 9.5,
                    fontFamily: "var(--font-mono)",
                    color: "var(--ecl-cyan, #38BDF8)",
                    fontWeight: 700,
                  }}
                >
                  {isUk ? item.tagUk : item.tagEn}
                </div>

                {/* Top-Right Date Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "rgba(10, 14, 26, 0.85)",
                    backdropFilter: "blur(6px)",
                    padding: "4px 10px",
                    borderRadius: 6,
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-dim)",
                  }}
                >
                  {isUk ? item.dateUk : item.dateEn}
                </div>

                {/* Bottom Metric Pill */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    left: 12,
                    fontSize: 10.5,
                    fontFamily: "var(--font-mono)",
                    color: "var(--ecl-accent, #818CF8)",
                    fontWeight: 700,
                  }}
                >
                  {isUk ? item.metricUk : item.metricEn}
                </div>
              </div>

              {/* Content Body */}
              <div style={{ padding: "16px 20px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 15.5,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    margin: "0 0 10px",
                    lineHeight: 1.4,
                  }}
                >
                  {isUk ? item.titleUk : item.titleEn}
                </h3>

                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "rgba(226, 232, 240, 0.85)" }}>
                  {isUk ? item.summaryUk : item.summaryEn}
                </p>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div
              style={{
                padding: "12px 20px",
                borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "rgba(15, 23, 42, 0.4)",
              }}
            >
              <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                ESA DISPATCH
              </span>

              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ecl-accent, #818CF8)",
                  textDecoration: "none",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span>{isUk ? "Читати реліз" : "Read release"}</span>
                <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
