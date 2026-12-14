import { useTranslation } from "react-i18next";

const DSN_STATIONS = [
  {
    id: "canberra",
    name: "DSS-43 · Canberra, Australia",
    badgeUk: "АКТИВНИЙ ТРЕК",
    badgeEn: "ACTIVE TRACK",
    title: "X-Band Downlink",
    descUk: "Пряме скидання наукових телеметричних кадрів SWEAP/WISPR. Елевація антени 48.2°.",
    descEn: "Direct science downlink for SWEAP/WISPR telemetry frames. Antenna elevation 48.2°.",
    param1LabelUk: "Швидкість Downlink:",
    param1LabelEn: "Downlink Speed:",
    param1Val: "167 kbps",
    param2LabelUk: "Співвідношення SNR:",
    param2LabelEn: "Signal-to-Noise:",
    param2Val: "22.4 dB",
    badgeClass: "psp-badge-cyan",
  },
  {
    id: "goldstone",
    name: "DSS-14 · Goldstone, USA",
    badgeUk: "РАДІОМЕТРІЯ",
    badgeEn: "RADIOMETRY",
    title: "Doppler Tracking",
    descUk: "Прецизійне вимірювання гравітаційного доплерівського зміщення для розрахунку швидкості в перигелії.",
    descEn: "Precision relativistic Doppler shift tracking to calculate exact perihelion orbital velocity.",
    param1LabelUk: "Точність швидкості:",
    param1LabelEn: "Velocity Accuracy:",
    param1Val: "±0.03 мм/с",
    param2LabelUk: "Несуча частота:",
    param2LabelEn: "Carrier Frequency:",
    param2Val: "8.406 GHz",
    badgeClass: "psp-badge-accent",
  },
  {
    id: "madrid",
    name: "DSS-63 · Madrid, Spain",
    badgeUk: "ОЧІКУВАННЯ ВІКНА",
    badgeEn: "STANDBY WINDOW",
    title: "Standby Uplink",
    descUk: "Командний зв'язок 7.1 ГГц. Наступне вікно завантаження бортових ефемерид за розкладом.",
    descEn: "7.1 GHz command uplink. Next scheduled window for onboard ephemeris payload upload.",
    param1LabelUk: "Елевація антени:",
    param1LabelEn: "Antenna Elevation:",
    param1Val: "14.6°",
    param2LabelUk: "Потужність Uplink:",
    param2LabelEn: "Uplink Power:",
    param2Val: "18.5 kW",
    badgeClass: "psp-badge-gold",
  },
];

export default function ParkerDsnBay() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  return (
    <div className="psp-wrap" id="dsn">
      {/* Header */}
      <div className="psp-section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div className="psp-badge psp-badge-cyan" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse cyan" />
            <span>{isUk ? "DEEP SPACE NETWORK // ЗВ'ЯЗОК КРІЗЬ КОРОНУ" : "DEEP SPACE NETWORK // LIVE INTERCEPT"}</span>
          </div>
          <h2 className="psp-section-title">
            {isUk ? "Зв'язок крізь Корону: Мережа DSN" : "Communications Through Corona: DSN Network"}
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Три 70-метрові параболічні антени NASA в Канберрі, Мадриді та Голдстоуні підтримують радіолокаційне захоплення Parker Solar Probe крізь іонізований плазмовий шум сонячного вітру."
              : "Three 70-meter giant parabolic dishes in Canberra, Madrid, and Goldstone maintain carrier synchronization with Parker Solar Probe through blazing ionized solar wind plasma noise."}
          </p>
        </div>

        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-accent)" }}>
          {isUk ? "Частотний діапазон: 8.4 ГГц (X-діапазон)" : "Frequency Band: 8.4 GHz (X-band)"}
        </span>
      </div>

      {/* DSN Stations Grid */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {DSN_STATIONS.map((station) => (
          <div key={station.id} className="psp-glass-panel" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }}>
                  {station.name}
                </span>
                <span className={`psp-badge ${station.badgeClass}`} style={{ fontSize: 9, padding: "2px 8px" }}>
                  {isUk ? station.badgeUk : station.badgeEn}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", margin: "0 0 8px" }}>
                {station.title}
              </h3>

              <p style={{ fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.55, margin: "0 0 18px" }}>
                {isUk ? station.descUk : station.descEn}
              </p>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, display: "flex", flexDirection: "column", gap: 6, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? station.param1LabelUk : station.param1LabelEn}</span>
                <span style={{ color: "var(--psp-cyan)", fontWeight: 700 }}>{station.param1Val}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? station.param2LabelUk : station.param2LabelEn}</span>
                <span style={{ color: "var(--gold)", fontWeight: 700 }}>{station.param2Val}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
