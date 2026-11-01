import { useState } from "react";
import { useTranslation } from "react-i18next";

const EVENTS = [
  {
    key: "t1",
    category: "launch",
    typeUk: "СТАРТ ТА ВІДЛІТ",
    typeEn: "LAUNCH & DEPARTURE",
    speedUk: "342 000 км/год",
    speedEn: "342,000 km/h",
    badgeColor: "var(--gold)",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", val: "Delta IV Heavy" },
      { labelUk: "Майданчик", labelEn: "Site", val: "CCAFS SLC-37B" },
      { labelUk: "Енергія C3", labelEn: "Escape Energy", val: "154 km²/s²" },
    ],
  },
  {
    key: "t2",
    category: "flybys",
    typeUk: "ГРАВІТАЦІЙНИЙ МАНЕВР 1",
    typeEn: "GRAVITY ASSIST 1",
    speedUk: "468 000 км/год",
    speedEn: "468,000 km/h",
    badgeColor: "var(--psp-cyan)",
    metrics: [
      { labelUk: "Висота над Венерою", labelEn: "Venus Altitude", val: "2,548 km" },
      { labelUk: "Зрізання енергії", labelEn: "Speed Reduction", val: "-1.2 km/s" },
      { labelUk: "Перигелій 2", labelEn: "Next Perihelion", val: "24.8M km (0.166 AU)" },
    ],
  },
  {
    key: "t3",
    category: "records",
    typeUk: "ПЕРШИЙ ПЕРИГЕЛІЙ",
    typeEn: "FIRST PERIHELION",
    speedUk: "343 180 км/год",
    speedEn: "343,180 km/h",
    badgeColor: "var(--psp-flare)",
    metrics: [
      { labelUk: "Дистанція до Сонця", labelEn: "Solar Distance", val: "24.8M km (35.7 Rs)" },
      { labelUk: "Попередній рекорд", labelEn: "Previous Record", val: "Helios 2 (1976)" },
      { labelUk: "Температура щита", labelEn: "Front TPS", val: "437 °C" },
    ],
  },
  {
    key: "t4",
    category: "records",
    typeUk: "ІСТОРИЧНИЙ ПРОРИВ // ДОТИК ДО СОНЦЯ",
    typeEn: "HISTORIC BREAKTHROUGH // TOUCHING THE SUN",
    speedUk: "532 000 км/год",
    speedEn: "532,000 km/h",
    badgeColor: "var(--psp-flare)",
    metrics: [
      { labelUk: "Критична межа", labelEn: "Critical Surface", val: "Alfvén Point (18.8 Rs)" },
      { labelUk: "Середовище", labelEn: "Environment", val: "Sub-Alfvénic Corona" },
      { labelUk: "Відкриття", labelEn: "Key Discovery", val: "Magnetic Switchbacks" },
    ],
  },
  {
    key: "t5",
    category: "flybys",
    typeUk: "ФІНАЛЬНИЙ МАНЕВР ВЕНЕРИ 7",
    typeEn: "FINAL VENUS FLYBY 7",
    speedUk: "635 000 км/год",
    speedEn: "635,000 km/h",
    badgeColor: "var(--psp-cyan)",
    metrics: [
      { labelUk: "Орбітальний період", labelEn: "Orbital Period", val: "88 діб / days" },
      { labelUk: "Резонанс", labelEn: "Resonance", val: "Venus 5:1 Lock" },
      { labelUk: "Ціль", labelEn: "Target", val: "0.04 AU Final Orbit" },
    ],
  },
  {
    key: "t6",
    category: "records",
    typeUk: "РЕКОРДНЕ ЗБЛИЖЕННЯ // РЕКОРД ЛЮДСТВА",
    typeEn: "RECORD CLOSEST APPROACH // HUMANITY RECORD",
    speedUk: "692 000 км/год (192.2 км/с)",
    speedEn: "692,000 km/h (192.2 km/s)",
    badgeColor: "var(--gold)",
    metrics: [
      { labelUk: "Перигелій", labelEn: "Perihelion", val: "6.16M km (0.041 AU / 9.86 Rs)" },
      { labelUk: "Температура щита", labelEn: "Shield Temp", val: "1,370 °C" },
      { labelUk: "Статус систем", labelEn: "Systems Status", val: "100% Номінальний (+30 °C)" },
    ],
  },
];

export default function ParkerTimeline() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredEvents = EVENTS.filter((ev) => {
    if (activeFilter === "all") return true;
    return ev.category === activeFilter;
  });

  return (
    <div className="psp-wrap" id="timeline">
      {/* Section Header */}
      <div
        className="psp-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div className="psp-badge psp-badge-accent" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse accent" />
            <span>
              {isUk
                ? "7 РОКІВ ЕКСПЕДИЦІЇ // 2018–2026+ · СЕКЦІЯ 03"
                : "7 YEARS IN FLIGHT // 2018–2026+ · SECTION 03"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk ? "Хронологія місії: Дотик до Сонця" : "Mission Timeline: Touching the Sun"}
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Від запуску надважкою ракетою Delta IV Heavy крізь 7 гравітаційних маневрів біля Венери до історичного перетину поверхні Альфвена та рекордного перигелію 6.16 млн км."
              : "From liftoff on the Delta IV Heavy through 7 Venus gravity assists to historically crossing the Alfvén surface and reaching the 6.16 million km perihelion."}
          </p>
        </div>

        {/* Filter Category Cluster */}
        <div className="psp-preset-cluster" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className={`psp-preset-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            {isUk ? "Всі етапи (6)" : "All Stages (6)"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${activeFilter === "flybys" ? "active" : ""}`}
            onClick={() => setActiveFilter("flybys")}
          >
            {isUk ? "Гравітаційні маневри" : "Venus Gravity Assists"}
          </button>
          <button
            type="button"
            className={`psp-preset-btn ${activeFilter === "records" ? "active" : ""}`}
            onClick={() => setActiveFilter("records")}
          >
            {isUk ? "Рекорди та занурення" : "Records & Coronal Dives"}
          </button>
        </div>
      </div>

      {/* Cyber-Cockpit Timeline Track */}
      <div className="psp-timeline-track">
        <div className="psp-timeline-bus" />

        {filteredEvents.map((ev, index) => {
          const dateTag = t(`parker.timeline.${ev.key}_tag`);
          const title = t(`parker.timeline.${ev.key}_title`);
          const numBadge = t(`parker.timeline.${ev.key}_num`);
          const body = t(`parker.timeline.${ev.key}_body`);

          return (
            <div key={ev.key} className="psp-timeline-item">
              {/* Left Date / Telemetry Timestamp */}
              <div className="psp-timeline-time">
                <div>{dateTag}</div>
                <div
                  style={{
                    fontSize: 10,
                    color: "var(--text-dim)",
                    marginTop: 4,
                    textTransform: "uppercase",
                  }}
                >
                  {isUk ? `Етап 0${index + 1}` : `Stage 0${index + 1}`}
                </div>
              </div>

              {/* Glowing Timeline Conduit Node */}
              <div className="psp-timeline-node" />

              {/* Main Glass Telemetry Card */}
              <div className="psp-timeline-content">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        fontWeight: 700,
                        color: ev.badgeColor,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        display: "inline-block",
                        marginBottom: 4,
                      }}
                    >
                      {isUk ? ev.typeUk : ev.typeEn}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        margin: 0,
                        color: "var(--text)",
                      }}
                    >
                      {title}
                    </h3>
                  </div>

                  {/* Top Badge: e.g. Delta IV Heavy, Alfvén Surface, etc. */}
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      fontWeight: 700,
                      color: ev.badgeColor,
                      background: "rgba(0, 0, 0, 0.45)",
                      border: `1px solid ${ev.badgeColor}`,
                      padding: "4px 10px",
                      borderRadius: 8,
                    }}
                  >
                    {numBadge}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: "0.98rem",
                    lineHeight: 1.65,
                    color: "var(--text-dim)",
                    margin: "0 0 16px 0",
                  }}
                >
                  {body}
                </p>

                {/* Telemetry Micro-Readout Bar */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                    gap: 10,
                    paddingTop: 12,
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  {ev.metrics.map((m, mi) => (
                    <div
                      key={mi}
                      style={{
                        background: "rgba(0, 0, 0, 0.35)",
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "1px solid rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 9.5,
                          color: "var(--text-dim)",
                          textTransform: "uppercase",
                          marginBottom: 3,
                        }}
                      >
                        {isUk ? m.labelUk : m.labelEn}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 12,
                          fontWeight: 700,
                          color: mi === 0 ? "var(--text)" : ev.badgeColor,
                        }}
                      >
                        {m.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
