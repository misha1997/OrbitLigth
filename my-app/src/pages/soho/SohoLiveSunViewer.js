import { useEffect, useState } from "react";

export default function SohoLiveSunViewer({ isUk }) {
  const [data, setData] = useState(null);
  const [activeChannelId, setActiveChannelId] = useState("c2");
  const [loading, setLoading] = useState(true);
  const [imgKey, setImgKey] = useState(Date.now());

  useEffect(() => {
    let mounted = true;
    fetch("/api/missions/soho/live")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (mounted && payload) {
          setData(payload);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("SOHO live fetch failed:", err);
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const channels = data?.channels || [
    {
      id: "c2",
      name: "LASCO C2",
      fov: "1.5 – 6 R☉",
      color: "#E53E3E",
      desc_uk: "Внутрішній коронограф: фіксація швидких корональних викидів маси (CME) та навколосонячних комет родини Крейца.",
      desc_en: "Inner coronagraph: tracks coronal mass ejections (CMEs) and Kreutz-group sungrazing comets in real time.",
      url: "https://soho.nascom.nasa.gov/data/realtime/c2/1024/latest.jpg",
      status: "online",
    },
    {
      id: "c3",
      name: "LASCO C3",
      fov: "3.7 – 32 R☉",
      color: "#3182CE",
      desc_uk: "Ширококутний коронограф: глобальний рух міжпланетних хмар плазми до орбіти Меркурія (до 32 радіусів Сонця).",
      desc_en: "Outer coronagraph: large-scale interplanetary CME propagation across up to 32 solar radii.",
      url: "https://soho.nascom.nasa.gov/data/realtime/c3/1024/latest.jpg",
      status: "online",
    },
    {
      id: "eit_171",
      name: "EIT 171 Å",
      fov: "Full Solar Disk",
      temp: "1.0 × 10⁶ K",
      color: "#D69E2E",
      desc_uk: "Екстремальний УФ: спокійна сонячна корона та корональні петлі над магнітними полями.",
      desc_en: "Extreme UV: quiet solar corona and magnetic field coronal loops at 1 million Kelvin.",
      url: "https://soho.nascom.nasa.gov/data/realtime/eit_171/1024/latest.jpg",
      status: "online",
    },
    {
      id: "eit_195",
      name: "EIT 195 Å",
      fov: "Full Solar Disk",
      temp: "1.5 × 10⁶ K",
      color: "#38A169",
      desc_uk: "Активні зони корони: локалізація центрів спалахів та межі корональних дір.",
      desc_en: "Active coronal regions: solar flare origin sites and coronal hole boundary walls.",
      url: "https://soho.nascom.nasa.gov/data/realtime/eit_195/1024/latest.jpg",
      status: "online",
    },
    {
      id: "eit_284",
      name: "EIT 284 Å",
      fov: "Full Solar Disk",
      temp: "2.0 × 10⁶ K",
      color: "#DD6B20",
      desc_uk: "Гарячі активні ділянки: структура надгарячої плазми над великими групами сонячних плям.",
      desc_en: "Hot active regions: superheated plasma structures above major sunspot clusters.",
      url: "https://soho.nascom.nasa.gov/data/realtime/eit_284/1024/latest.jpg",
      status: "online",
    },
    {
      id: "eit_304",
      name: "EIT 304 Å",
      fov: "Full Solar Disk",
      temp: "60 000 – 80 000 K",
      color: "#E53E3E",
      desc_uk: "Хромосфера та перехідна зона: гігантські протуберанці, магнітні філаменти та відриви плазми.",
      desc_en: "Chromosphere & transition region: giant solar prominences, magnetic filaments, and plasma eruptions.",
      url: "https://soho.nascom.nasa.gov/data/realtime/eit_304/1024/latest.jpg",
      status: "online",
    },
  ];

  const currCh = channels.find((c) => c.id === activeChannelId) || channels[0];

  const handleRefresh = () => {
    setImgKey(Date.now());
  };

  return (
    <div className="soho-live-viewer-grid">
      {/* Sidebar Channel Switcher */}
      <div className="soho-channel-sidebar">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-dim)" }}>
            {isUk ? "КАНАЛИ СПОСТЕРЕЖЕННЯ" : "OBSERVATION CHANNELS"}
          </span>
          <button
            type="button"
            onClick={handleRefresh}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--soho-accent)",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
            }}
            title={isUk ? "Оновити зображення" : "Refresh stream"}
          >
            ↻ {isUk ? "Оновити" : "Refresh"}
          </button>
        </div>

        {channels.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className={`soho-ch-btn ${activeChannelId === ch.id ? "active" : ""}`}
            onClick={() => setActiveChannelId(ch.id)}
          >
            <span className="soho-ch-indicator" style={{ backgroundColor: ch.color || "var(--soho-accent)" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700 }}>
                {ch.name}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                {ch.fov || ch.temp}
              </div>
            </div>
            {ch.status === "online" && (
              <span className="soho-dot pulse" style={{ width: 6, height: 6 }} />
            )}
          </button>
        ))}

        {/* Real-time telemetry note */}
        <div style={{ marginTop: "auto", background: "rgba(18, 20, 39, 0.7)", border: "1px solid var(--soho-border)", borderRadius: 10, padding: 12 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "Джерело телеметрії" : "Telemetry Stream"}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--soho-accent)", marginTop: 4 }}>
            NASA GSFC / ESA SOHO L1
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>
            {isUk ? "Оновлення кожні 15-30 хв" : "Updated every 15-30 mins"}
          </div>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="soho-preview-stage">
        {loading ? (
          <div style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 12 }}>
            {isUk ? "Завантаження сонячного потоку…" : "Loading solar stream…"}
          </div>
        ) : (
          <>
            <img
              key={`${currCh.id}-${imgKey}`}
              src={`${currCh.url}?t=${imgKey}`}
              alt={currCh.name}
              className="soho-preview-img"
              loading="eager"
            />

            {/* Overlay Badge */}
            <div className="soho-overlay-badge">
              <div style={{ color: "var(--soho-accent)", fontWeight: 700 }}>
                {currCh.name}
              </div>
              <div style={{ color: "var(--text-dim)", fontSize: 10 }}>
                {currCh.last_modified
                  ? `${isUk ? "Оновлено:" : "Updated:"} ${currCh.last_modified}`
                  : (isUk ? "Живий потік" : "Live Feed")}
              </div>
            </div>
          </>
        )}

        {/* Scientific Interpretation Footer Bar */}
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            right: 16,
            background: "rgba(9, 10, 20, 0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--soho-border)",
            borderRadius: 12,
            padding: "12px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#fff" }}>
              {isUk ? "Наукове призначення каналу" : "Channel Science Profile"}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>
              {isUk ? currCh.desc_uk : currCh.desc_en}
            </div>
          </div>
          <a
            href={currCh.url}
            target="_blank"
            rel="noopener noreferrer"
            className="soho-btn-secondary"
            style={{ padding: "8px 14px", fontSize: 11, flexShrink: 0 }}
          >
            {isUk ? "Повний розмір (1024px) ↗" : "Full Resolution (1024px) ↗"}
          </a>
        </div>
      </div>
    </div>
  );
}
