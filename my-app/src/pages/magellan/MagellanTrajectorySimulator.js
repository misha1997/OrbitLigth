import { missionText } from "../../lib/missionText";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const CYCLES = {
  cycle1: {
    id: "cycle1",
    titleUk: "Цикл 1: Лівобічне Радарне Картографування (1990–1991)",
    titleEn: "Cycle 1: Left-Looking Global SAR Mapping (1990–1991)",
    periodUk: "3.26 год (еліпс 297 × 8 500 км)",
    periodEn: "3.26 hrs (ellipse 297 × 8,500 km)",
    coverageUk: "84% поверхні за 243 доби",
    coverageEn: "84% planet coverage across 243 days",
    lookAngleUk: "Кут огляду: від 15° (полюс) до 45° (екватор)",
    lookAngleEn: "Look-angle: 15° at pole to 45° at equator",
    descUk:
      "За один повний оберт Венери навколо своєї осі (243 земні доби) Magellan здійснив 1 789 орбітальних смуг сканування (сватів). Кожна 25-кілометрова смуга радара передавалася на Землю зі швидкістю 268.8 кбіт/с під час віддалення до апоцентру.",
    descEn:
      "Over one full sidereal rotation of Venus (243 Earth days), Magellan laid down 1,789 contiguous overlapping radar swaths. Each 25-km-wide radar strip was recorded to digital tape and played back to DSN antennas at 268.8 kbps near apoapsis.",
  },
  cycle2: {
    id: "cycle2",
    titleUk: "Цикл 2: Правобічне Картографування Південного Полюса (1991–1992)",
    titleEn: "Cycle 2: Right-Looking South Polar Survey (1991–1992)",
    periodUk: "3.26 год (компенсація сліпих зон)",
    periodEn: "3.26 hrs (gap filling & south pole)",
    coverageUk: "Покриття зросло до 96%",
    coverageEn: "Cumulative coverage reached 96%",
    lookAngleUk: "Кут огляду: протилежний бік (Right-look)",
    lookAngleEn: "Look-angle: opposite look direction",
    descUk:
      "Щоб заповнити пропущені ділянки та детально дослідити південний полюс, зонд розвернули на 180° для зйомки вправо. Це дозволило розрізнити тіні від крутих вулканічних схилів під протилежним освітленням.",
    descEn:
      "To fill gaps missed during Cycle 1 and map the uncharted South Pole, Magellan pivoted 180° to look toward the right. Comparing left- and right-looking returns eliminated illumination ambiguities across rugged scarps.",
  },
  cycle3: {
    id: "cycle3",
    titleUk: "Цикл 3: Стереоскопічна 3D-Топографія (1992)",
    titleEn: "Cycle 3: Stereoscopic 3D Surface Topography (1992)",
    periodUk: "3.26 год (стереопари SAR)",
    periodEn: "3.26 hrs (stereo SAR image pairs)",
    coverageUk: "21.3% поверхні у стерео-3D",
    coverageEn: "21.3% surface profiled in stereo 3D",
    lookAngleUk: "Зсув кута на 5°–8° для паралаксу",
    lookAngleEn: "Angle offset 5°–8° to induce stereo parallax",
    descUk:
      "Зйомка тих самих ділянок із дещо іншого кута огляду створила стереоскопічний паралакс. Об'єднання кадрів дозволило вченим побудувати тривимірні комп'ютерні моделі вулканів Маат Монс, Гула Монс та каньйонів Діани.",
    descEn:
      "Imaging the terrain at differing incidence angles produced stereoscopic parallax. Pairing Cycle 3 strips with Cycle 1 data allowed computer generation of true 3D perspective flights over volcanoes Maat Mons, Gula Mons, and Diana Chasma.",
  },
  cycle4_5: {
    id: "cycle4_5",
    titleUk: "Цикли 4–5: Гравітація та Фінальний «Вітряк» (1992–1994)",
    titleEn: "Cycles 4–5: Circular Gravity & 'Windmill' Finale (1992–1994)",
    periodUk: "94 хвилини (кругова орбіта 197 × 540 км)",
    periodEn: "94 minutes (circularized 197 × 540 km)",
    coverageUk: "Глобальне гравітаційне поле 360°",
    coverageEn: "High-resolution global gravity map",
    lookAngleUk: "Надирне радіодопплерівське відстеження",
    lookAngleEn: "Nadir Doppler radio carrier tracking",
    descUk:
      "Після успішного аерогальмування зонд обертався на низькій круговій орбіті, вимірюючи маскони та мантійні плюми. 11 жовтня 1994 року сонячні батареї повернули як лопаті вітряка («Windmill experiment»), і апарат згорів в атмосфері.",
    descEn:
      "Following aerobraking, Magellan circled in a low 94-minute orbit, measuring crustal mass concentrations and deep mantle upwellings. On Oct 11, 1994, arrays were angled into a 'windmill' to sample torque before atmospheric disintegration on Oct 12.",
  },
};

export default function MagellanTrajectorySimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeCycleKey, setActiveCycleKey] = useState("cycle1");
  const [isPlaying, setIsPlaying] = useState(true);
  const [showRadarBeam, setShowRadarBeam] = useState(true);
  const [showSwathTrack, setShowSwathTrack] = useState(true);
  const [orbitAngle, setOrbitAngle] = useState(0);

  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setOrbitAngle((prev) => (prev + 0.02) % (Math.PI * 2));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2 + 20;

    ctx.clearRect(0, 0, width, height);

    // Deep space backdrop grid
    ctx.strokeStyle = "rgba(245, 158, 11, 0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Venus Planet Body
    const rVenus = 70;

    // Outer Atmosphere Glow (Yellow Acid Layer)
    const atmoGlow = ctx.createRadialGradient(cx, cy, rVenus - 5, cx, cy, rVenus + 25);
    atmoGlow.addColorStop(0, "rgba(234, 179, 8, 0.45)");
    atmoGlow.addColorStop(0.5, "rgba(234, 179, 8, 0.15)");
    atmoGlow.addColorStop(1, "rgba(234, 179, 8, 0)");
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, rVenus + 25, 0, Math.PI * 2);
    ctx.fill();

    // Planet Surface (Basaltic radar orange)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rVenus, 0, Math.PI * 2);
    ctx.clip();

    const planetGrad = ctx.createRadialGradient(cx - 20, cy - 20, 10, cx + 25, cy + 25, rVenus + 10);
    planetGrad.addColorStop(0, "#fbbf24");
    planetGrad.addColorStop(0.6, "#d97706");
    planetGrad.addColorStop(0.9, "#78350f");
    planetGrad.addColorStop(1, "#1c1917");
    ctx.fillStyle = planetGrad;
    ctx.fillRect(cx - rVenus, cy - rVenus, rVenus * 2, rVenus * 2);

    // Swath tracks on planet surface
    if (showSwathTrack) {
      ctx.strokeStyle = "rgba(0, 240, 255, 0.28)";
      ctx.lineWidth = 3;
      for (let angle = -60; angle <= 60; angle += 20) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rVenus * 0.9, rVenus * Math.cos((angle * Math.PI) / 180), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Maat Mons volcano on surface
    ctx.fillStyle = "rgba(255, 107, 74, 0.9)";
    ctx.shadowColor = "#ff6b4a";
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(cx - 10, cy + 12, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();

    // Label for Maat Mons
    ctx.font = "9px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "var(--mgn-lava)";
    ctx.fillText(isUk ? "МААТ МОНС (8 км)" : "MAAT MONS (8 km)", cx - 75, cy + 16);

    // Orbit ellipse definition
    // Cycles 1–3: highly eccentric (periapsis 297 km, apoapsis 8500 km)
    // Cycle 4-5: circularized by aerobraking (197 x 540 km)
    let a, b, ellipseCenterY;
    if (activeCycleKey === "cycle4_5") {
      a = 95;  // circular low orbit
      b = 85;
      ellipseCenterY = cy;
    } else {
      a = 155; // high eccentric ellipse
      b = 80;
      ellipseCenterY = cy + 45; // periapsis near north equator
    }

    // Draw Orbit Line
    ctx.save();
    ctx.strokeStyle = activeCycleKey === "cycle4_5" ? "rgba(0, 240, 255, 0.6)" : "rgba(245, 158, 11, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, ellipseCenterY, b, a, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Periapsis & Apoapsis Markers
    const periY = ellipseCenterY - a;
    const apoY = ellipseCenterY + a;

    ctx.fillStyle = "#00f0ff";
    ctx.beginPath();
    ctx.arc(cx, periY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "9px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "var(--mgn-radar)";
    ctx.fillText(
      activeCycleKey === "cycle4_5"
        ? (isUk ? "ПЕРИЦЕНТР: 197 км (Кругова)" : "PERIAPSIS: 197 km (Circular)")
        : (isUk ? "ПЕРИЦЕНТР: 297 км (SAR Зйомка)" : "PERIAPSIS: 297 km (SAR Active)"),
      cx + 10,
      periY + 3
    );

    ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
    ctx.beginPath();
    ctx.arc(cx, apoY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(
      activeCycleKey === "cycle4_5"
        ? (isUk ? "АПОЦЕНТР: 540 км" : "APOAPSIS: 540 km")
        : (isUk ? "АПОЦЕНТР: 8 500 км (Скидання даних)" : "APOAPSIS: 8,500 km (DSN Dump)"),
      cx + 10,
      apoY - 2
    );

    // Spacecraft Position on Ellipse
    const probeX = cx + b * Math.sin(orbitAngle);
    const probeY = ellipseCenterY - a * Math.cos(orbitAngle);

    // Spacecraft body
    ctx.save();
    ctx.translate(probeX, probeY);

    // Glow halo
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 16);
    halo.addColorStop(0, "rgba(245, 158, 11, 0.8)");
    halo.addColorStop(1, "rgba(245, 158, 11, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    // 3.7m Parabolic Dish
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 8, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();

    // Bus body
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-6, -3, 8, 6);

    // Solar panels
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(-4, -10, 4, 6);
    ctx.fillRect(-4, 4, 4, 6);

    // Active SAR Radar Beam firing toward planet if near periapsis
    const distToCenter = Math.hypot(probeX - cx, probeY - cy);
    if (showRadarBeam && distToCenter < rVenus + 70 && probeY < cy) {
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00f0ff";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(cx - probeX, cy - probeY);
      ctx.stroke();
    }

    ctx.restore();

    // Callout
    ctx.font = "bold 10px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "#fff";
    ctx.fillText("MAGELLAN", probeX + 16, probeY - 6);

    // Calculate dynamic telemetry
    const currentAlt = Math.round(
      Math.max(197, ((distToCenter - rVenus) / a) * 8500)
    );
    const currentSpeed = (
      4.1 + (1 - Math.min(1, currentAlt / 8500)) * 4.5
    ).toFixed(2);

    ctx.font = "9px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "var(--mgn-radar)";
    ctx.fillText(`h: ${currentAlt.toLocaleString()} km · v: ${currentSpeed} km/s`, probeX + 16, probeY + 8);

  }, [orbitAngle, activeCycleKey, showRadarBeam, showSwathTrack, isUk]);

  const cycle = CYCLES[activeCycleKey];

  return (
    <div className="mgn-wrap">
      {/* Header */}
      <div className="mgn-section-head mission-section-head">
        <div className="mgn-badge mgn-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="mgn-dot pulse accent" />
          <span>{missionText(isUk ? "ОРБІТАЛЬНА КАРТОГРАФІЯ // РОЗДІЛ 04" : "ORBITAL CARTOGRAPHY // SECTION 04", isUk)}</span>
        </div>
        <h2 className="mgn-section-title mission-section-title">
          {missionText(isUk ? "Полярні Орбітальні Цикли 1–5: 98% Картографування Венери" : "Polar Orbit Cycles 1–5: Mapping 98% of Venus", isUk)}
        </h2>
        <p className="mgn-section-sub mission-section-description">
          {missionText(isUk
            ? "Синхронізація високоеліптичної полярної орбіти зі зворотним 243-добовим обертанням Венери дозволила Magellan зафіксувати 1 789 радіолокаційних смуг і створити першу глобальну карту планети."
            : "Synchronizing high-eccentricity polar sweeps with Venus's sluggish 243-day retrograde spin allowed Magellan to lay down 1,789 radar swaths, charting 98% of an alien world.", isUk)}
        </p>
      </div>

      {/* Cycle Buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {Object.keys(CYCLES).map((k) => {
          const active = activeCycleKey === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setActiveCycleKey(k)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                fontWeight: 600,
                padding: "8px 16px",
                borderRadius: 8,
                border: active ? "1px solid var(--mgn-accent)" : "1px solid var(--border)",
                background: active ? "rgba(245, 158, 11, 0.18)" : "rgba(18, 20, 42, 0.6)",
                color: active ? "#fff" : "var(--text-dim)",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {missionText(k === "cycle1" ? (isUk ? "Цикл 1 (Лівий)" : "Cycle 1 (Left)") : k === "cycle2" ? (isUk ? "Цикл 2 (Правий)" : "Cycle 2 (Right)") : k === "cycle3" ? (isUk ? "Цикл 3 (3D-Стерео)" : "Cycle 3 (Stereo)") : (isUk ? "Цикли 4–5 (Гравітація)" : "Cycles 4–5 (Gravity)"), isUk)}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Canvas Simulator + Specification Panel */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "start" }}>
        {/* Left: Canvas */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 16, position: "relative" }}>
          {/* Controls Overlay */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 12,
              paddingBottom: 10,
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="mgn-btn-secondary mission-btn-secondary"
                style={{ padding: "6px 12px", fontSize: 11 }}
              >
                {missionText(isPlaying ? (isUk ? "Пауза ⏸" : "Pause ⏸") : (isUk ? "Пуск ▶" : "Play ▶"), isUk)}
              </button>
              <button
                type="button"
                onClick={() => setShowRadarBeam(!showRadarBeam)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: showRadarBeam ? "rgba(0, 240, 255, 0.15)" : "transparent",
                  color: showRadarBeam ? "#00f0ff" : "var(--text-dim)",
                  cursor: "pointer",
                }}
              >
                {missionText(isUk ? "Промінь SAR" : "SAR Beam", isUk)}
              </button>
              <button
                type="button"
                onClick={() => setShowSwathTrack(!showSwathTrack)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: showSwathTrack ? "rgba(245, 158, 11, 0.15)" : "transparent",
                  color: showSwathTrack ? "#f59e0b" : "var(--text-dim)",
                  cursor: "pointer",
                }}
              >
                {missionText(isUk ? "Смуги сканування" : "Swath Tracks", isUk)}
              </button>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {missionText(isUk ? "МАСШТАБ: 1:16 000" : "SCALE: 1:16,000", isUk)}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            width={620}
            height={440}
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 8, background: "#050711" }}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
              {missionText(isUk ? "● Блакитний промінь — синтезований радар SAR S-діапазону" : "● Cyan ray indicates 12.6 cm S-band SAR radar beam", isUk)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-accent)" }}>
              NASA / JPL MAGELLAN ARCHIVE
            </span>
          </div>
        </div>

        {/* Right: Analytical Cycle Card */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="mgn-dot pulse accent" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--mgn-accent)", fontWeight: 700 }}>
              {missionText(isUk ? cycle.coverageUk : cycle.coverageEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#fff", margin: "0 0 14px" }}>
            {missionText(isUk ? cycle.titleUk : cycle.titleEn, isUk)}
          </h3>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 20px" }}>
            {missionText(isUk ? cycle.descUk : cycle.descEn, isUk)}
          </p>

          <div style={{ display: "grid", gap: 10 }}>
            {[
              [isUk ? "Параметри орбіти" : "Orbit Geometry", isUk ? cycle.periodUk : cycle.periodEn],
              [isUk ? "Покриття поверхні" : "Surface Coverage", isUk ? cycle.coverageUk : cycle.coverageEn],
              [isUk ? "Кутова геометрія" : "Incidence Geometry", isUk ? cycle.lookAngleUk : cycle.lookAngleEn],
              [isUk ? "Швидкість скидання" : "Downlink Bandwidth", "268.8 kbps (DSN X-band Dump)"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: 8,
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>{missionText(k, isUk)}</span>
                <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#fff" }}>{missionText(v, isUk)}</strong>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "12px 14px",
              background: "rgba(0, 240, 255, 0.05)",
              border: "1px solid rgba(0, 240, 255, 0.2)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--mgn-radar)" }}>{missionText(isUk ? "Планетарний резонанс: " : "Planetary Resonance: ", isUk)}</strong>
            {missionText(isUk
              ? "Венера має найповільніше і зворотне (ретроградне) обертання в Сонячній системі — Сонце сходить там на заході раз на 116.7 земних діб. Це повільне прокручування дозволило ідеально зшити 1 789 паралельних смуг картографування."
              : "Venus undergoes sluggish retrograde rotation — the Sun rises in the west every 116.7 Earth days. This slow planetary carousel allowed Magellan to smoothly knit 1,789 contiguous parallel radar strips into one global mosaic.", isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
