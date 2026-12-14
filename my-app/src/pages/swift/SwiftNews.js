import { useState } from "react";
import { useTranslation } from "react-i18next";

const NEWS = [
  {
    id: "mission_legacy",
    dateUk: "20 Листопада 2024",
    dateEn: "20 November 2024",
    image: "/swift/images/orbit.jpg",
    titleUk: "Два десятиліття на варті Всесвіту: спадщина обсерваторії Neil Gehrels Swift",
    titleEn: "Two Decades of Relativistic Watch: Legacy of the Neil Gehrels Swift Observatory",
    tagUk: "ІСТОРІЯ МІСІЇ",
    tagEn: "MISSION MILESTONE",
    metricUk: "300 000+ поворотів • 1 650+ GRB",
    metricEn: "300,000+ slews • 1,650+ GRBs",
    summaryUk:
      "Створена для дворічної програми, обсерваторія Swift пропрацювала на низькій навколоземній орбіті понад два десятиліття, зареєструвавши понад 1 650 гамма-спалахів, 1 200 наднових зір і виконавши понад 300 000 автономних перенаведень без жодної відмови маховиків.",
    summaryEn:
      "Originally designed for a two-year baseline mission, Swift operated in low Earth orbit for over two decades, cataloging more than 1,650 gamma-ray bursts, 1,200 supernovae, and executing over 300,000 autonomous slews.",
    source: "https://science.nasa.gov/mission/swift/",
  },
  {
    id: "m82_flare",
    dateUk: "24 Квітня 2024",
    dateEn: "24 April 2024",
    image: "/swift/images/kilonova.jpg",
    titleUk: "Гігантський спалах магнетара у галактиці Сигара (M82) за 12 млн св. років",
    titleEn: "Giant Magnetar Flare Detected in Starburst Galaxy M82 at 12 Million Light-Years",
    tagUk: "МАГНЕТАРИ",
    tagEn: "EXTREME ASTROPHYSICS",
    metricUk: "BAT 15–150 кеВ • Галактика M82",
    metricEn: "BAT 15–150 keV • Starburst M82",
    summaryUk:
      "Телескоп BAT зафіксував короткий надпотужний гамма-імпульс GRB 231115A від позагалактичного магнетара в галактиці M82. Швидке перенаведення XRT та UVOT дозволило виключити післясвітіння злиття нейтронних зір і підтвердити гігантський зоретрус кори магнетара.",
    summaryEn:
      "BAT detected a fierce millisecond gamma burst from an extragalactic magnetar in starburst galaxy M82. Rapid autonomous XRT and UVOT follow-up ruled out a kilonova afterglow, confirming a catastrophic magnetar crustal starquake.",
    source: "https://swift.gsfc.nasa.gov/",
  },
  {
    id: "boat_insights",
    dateUk: "18 Січня 2024",
    dateEn: "18 January 2024",
    image: "/swift/images/grb-221009a-xrt.webp",
    titleUk: "3D-томографія Чумацького Шляху за 20 кільцями спалаху «The BOAT»",
    titleEn: "3D Milky Way Dust Tomography from 20 X-Ray Rings of 'The BOAT' (GRB 221009A)",
    tagUk: "РЕНТГЕНІВСЬКА ЛУНА",
    tagEn: "XRT DISCOVERY",
    metricUk: "20+ пилових кілець • 700–61 000 св. р.",
    metricEn: "20+ dust echo rings • 700–61,000 ly",
    summaryUk:
      "Аналіз розширення 20 концентричних рентгенівських кілець розсіювання, знятих телескопом Swift XRT після спалаху GRB 221009A, дозволив астрофізикам реконструювати тривимірний розподіл пилових хмар у нашій Галактиці та визначити структуру вузького джета.",
    summaryEn:
      "High-cadence XRT monitoring of over 20 expanding concentric dust-scattering rings from GRB 221009A mapped interstellar dust clouds across 60,000 light-years of the Milky Way and constrained the structured relativistic jet.",
    source: "https://svs.gsfc.nasa.gov/14227/",
  },
];

export default function SwiftNews() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeItem, setActiveItem] = useState(NEWS[0]);

  return (
    <div className="mission-module swift-module ecl-module soho-module">
      {/* 1. Header */}
      <div className="psp-section-head mission-section-head swift-section-header" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span className="psp-badge swift-badge swift-badge-accent soho-badge-gold">
            <span className="psp-dot pulse swift-dot crimson" />
            <span>{isUk ? "ХРОНІКА МІСІЇ // БЮЛЕТЕНІ З НИЗЬКОЇ ОРБІТИ" : "MISSION CHRONICLE // DISPATCHES FROM LEO"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan, #38BDF8)" }}>
            NASA GODDARD & PENN STATE MOC RELEASES
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title swift-section-title">
          {isUk ? "Вибрані Новини та Наукові Релізи Обсерваторії Swift" : "Selected Swift Discoveries & Science Releases"}
        </h2>
        <p className="psp-section-sub mission-section-description swift-section-desc">
          {isUk
            ? "Офіційні бюлетені NASA Goddard Space Flight Center та Центру керування польотами Penn State MOC: від 20-річного ювілею місії до позагалактичних магнетарів та 3D-томографії пилових кілець."
            : "Official bulletins from NASA Goddard Space Flight Center and the Penn State Mission Operations Center: from two decades of orbital watch to extragalactic magnetars and dust-ring tomography."}
        </p>
      </div>

      {/* 2. 3-Card Grid with Rich Photography & Clean HUD Design (Matching EuclidNews) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 20,
        }}
      >
        {NEWS.map((item) => (
          <article
            key={item.id}
            className="swift-glass-panel ecl-glass-panel soho-glass-panel"
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: item.id === activeItem.id ? "1.5px solid var(--swift-accent, #F43F5E)" : "1px solid rgba(255, 255, 255, 0.08)",
              background: "rgba(10, 14, 26, 0.82)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "all 0.25s ease",
              cursor: "pointer",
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
                    background: "linear-gradient(to top, rgba(10, 14, 26, 0.92) 0%, transparent 60%)",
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
                    border: "1px solid rgba(244, 63, 94, 0.35)",
                    fontSize: 9.5,
                    fontFamily: "var(--font-mono)",
                    color: "var(--swift-cyan, #38BDF8)",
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
                    color: "#FDA4AF",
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
                NASA / GSFC DISPATCH
              </span>

              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--swift-accent, #F43F5E)",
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
