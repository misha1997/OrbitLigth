import { missionText } from "../../lib/missionText";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const TOUCHDOWN_PRESETS = [
  {
    id: "sci_crater",
    num: "01",
    nameUk: "Вибуховий ударник SCI (Штучний кратер Ø 14.5 м)",
    nameEn: "SCI Kinetic Impactor (Ø 14.5 m Artificial Crater)",
    dateUk: "5 квітня 2019",
    dateEn: "5 Apr 2019",
    site: "Crater Omusubi-Kororin (C01)",
    projectileUk: "2.5 кг Cu ядро @ 2 000 м/с",
    projectileEn: "2.5 kg Cu liner @ 2,000 m/s",
    yieldUk: "Оголено глибинні породи > 2 м",
    yieldEn: "Excavated > 2 m subsurface strata",
    chamberUk: "Кратер Ø 14.5 м (глибина 2.3 м)",
    chamberEn: "Crater Ø 14.5 m (2.3 m depth)",
    vzProfileUk: "SCI: 2 000 м/с (Мах 6)",
    vzProfileEn: "SCI: 2,000 m/s (Mach 6)",
    descUk:
      "Відокремлений на висоті 500 м модуль SCI через 40 хвилин підриває 4.5 кг HMX і вистрілює 2.5-кг розжареним мідним ядром (EFP) у поверхню Рюґу зі швидкістю 2 км/с, поки зонд ховається за горизонт, а автономна камера DCAM3 знімає завісу викиду з 1 км.",
    descEn:
      "Detached at 500 m altitude, the SCI cylinder detonates 4.5 kg of HMX after a 40-minute delay to fire a 2.5 kg copper EFP liner at 2 km/s while Hayabusa2 hides behind Ryugu and deployable camera DCAM3 films the ejecta curtain from 1 km."
  },
  {
    id: "td1_surface",
    num: "02",
    nameUk: "Перше торкання TD1 (Забір поверхневого реголіту)",
    nameEn: "First Touchdown TD1 (Surface Regolith Collection)",
    dateUk: "21 лютого 2019",
    dateEn: "21 Feb 2019",
    site: "Site L08-E1 (Width 6 m)",
    projectileUk: "5 г Тантал (Ta) @ 300 м/с",
    projectileEn: "5 g Tantalum (Ta) @ 300 m/s",
    yieldUk: "Камера A: 3.237 г реголіту",
    yieldEn: "Chamber A: 3.237 g surface grains",
    chamberUk: "Камера A (3.237 г зерен)",
    chamberEn: "Chamber A (3.237 g grains)",
    vzProfileUk: "Спуск: 90 → 7 см/с • Відхід: +85 см/с",
    vzProfileEn: "Descent: 90 → 7 cm/s • Ascent: +85 cm/s",
    descUk:
      "Автономний спуск із 20 км за лазерним далекоміром LIDAR та світловідбивним маркером Target Marker B у вузький 6-метровий коридор між гострими валунами. При торканні рога SAM вистрілює 5-г танталова куля (300 м/с), піднімаючи 3.237 г ґрунту в Камеру А.",
    descEn:
      "Autonomous descent from 20 km locked to LIDAR and reflective Target Marker B into a 6-meter corridor between jagged boulders. Upon SAM horn contact, a 5 g tantalum bullet fires at 300 m/s, channeling 3.237 g of surface regolith into Chamber A."
  },
  {
    id: "pptd_subsurface",
    num: "03",
    nameUk: "Друге торкання PPTD (Глибинні породи біля кратера SCI)",
    nameEn: "Second Touchdown PPTD (Subsurface Ejecta Collection)",
    dateUk: "11 липня 2019",
    dateEn: "11 Jul 2019",
    site: "Site C01-Cb (20 m from SCI crater)",
    projectileUk: "5 г Тантал (Ta) @ 300 м/с",
    projectileEn: "5 g Tantalum (Ta) @ 300 m/s",
    yieldUk: "Камера C: 2.025 г глибинних зерен",
    yieldEn: "Chamber C: 2.025 g pristine pebbles",
    chamberUk: "Камера C (2.025 г до 1 см)",
    chamberEn: "Chamber C (2.025 g up to 1 cm)",
    vzProfileUk: "Точність: ±60 см від маркера TM-E",
    vzProfileEn: "Precision: ±60 cm from TM-E marker",
    descUk:
      "Надточна посадка з похибкою лише 60 см у зону викиду штучного кратера SCI. Камера CAM-H у прямому ефірі зняла удар танталової кулі та потік первинних підповерхневих уламків (до 1 см), не змінених космічним вивітрюванням, у Камеру С.",
    descEn:
      "Pinpoint landing with 60 cm accuracy inside the SCI ejecta blanket. The onboard CAM-H camera filmed the tantalum shot and fountain of centimeter-scale pristine subsurface fragments entering Chamber C."
  }
];

const FLIGHT_PHASES = [
  {
    id: "hold500",
    pct: 0,
    code: "01 // 500M LIDAR",
    labelUk: "500 м: Захоплення LIDAR",
    labelEn: "500 m: LIDAR Lock"
  },
  {
    id: "tm45",
    pct: 42,
    code: "02 // 45M TM-LOCK",
    labelUk: "45 м: Захоплення маяка TM",
    labelEn: "45 m: Target Marker Lock"
  },
  {
    id: "lrf30",
    pct: 74,
    code: "03 // 30M LRF-S1",
    labelUk: "30 м: 4 промені LRF-S1",
    labelEn: "30 m: 4-Beam LRF-S1 Tilt"
  },
  {
    id: "contact0",
    pct: 100,
    code: "04 // 0M IMPACT / SAM",
    labelUk: "0 м: Постріл та забір",
    labelEn: "0 m: Projectile & Capture"
  },
  {
    id: "ascent",
    pct: 125,
    code: "05 // 20N RCS ASCENT",
    labelUk: "+125 м: Відхід на RCS",
    labelEn: "+125 m: 20N RCS Ascent"
  }
];

const ARCHIVAL_VIDEOS = [
  {
    id: "camh_pptd",
    code: "CAM-H // 2019-07-11 01:06 UTC",
    titleUk: "Другий тачдаун (PPTD) очима бортової камери CAM-H (Оригінальне відео JAXA)",
    titleEn: "Second Touchdown (PPTD) Filmed by Onboard CAM-H Horn Camera (Official JAXA Footage)",
    media: "https://www.hayabusa2.jaxa.jp/en/topics/20190726e_TD2_images/img/CAMH_PPTD_Timelapse_full_x10.mp4",
    poster: "/hayabusa2/images/touchdown.display.webp",
    sourceUrl: "https://www.hayabusa2.jaxa.jp/en/topics/20190726e_TD2_images/",
    credit: "JAXA / ISAS (Public Donation Camera CAM-H, 10× Timelapse)",
    descUk:
      "Камера CAM-H, встановлена на нижній грані зонда й спрямована прямо на наконечник 1-метрового забірного рога SAM, зафіксувала фінальні метри спуску до ділянки C01-Cb біля кратера SCI, момент торкання поверхні Рюґу, постріл 5-грамової танталової кулі (300 м/с) та потужний фонтан прадавніх вуглецевих уламків під час зльоту на двигунах RCS.",
    descEn:
      "Mounted on the lower spacecraft deck looking straight down the 1-meter SAM sampler horn, the crowd-funded CAM-H camera captured the final meters of descent to site C01-Cb beside the SCI crater, horn compression, the 300 m/s tantalum shot, and the dramatic fountain of subsurface boulders during RCS ascent.",
    timestamps: [
      { t: "00:02", labelUk: "Зближення рога SAM з валунами C01-Cb", labelEn: "SAM horn approaches C01-Cb boulders" },
      { t: "00:05", labelUk: "Контакт і стиснення рога + постріл 300 м/с", labelEn: "Horn contact, compression & 300 m/s Ta shot" },
      { t: "00:07", labelUk: "Викид глибинних зерен Рюґу в Камеру C", labelEn: "Subsurface regolith fountain into Chamber C" },
      { t: "00:11", labelUk: "Форсований відхід на 12 рушіях RCS (20 Н)", labelEn: "Rapid ascent on 12× 20 N RCS thrusters" }
    ]
  }
];

export default function Hayabusa2TouchdownSimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activePresetId, setActivePresetId] = useState("sci_crater");
  const [stage, setStage] = useState("ready"); // ready, descending, firing, completed
  const [progress, setProgress] = useState(35); // Default to 35% so the schematic and chart look alive immediately
  const [pulseTick, setPulseTick] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  const timerRef = useRef(null);
  const curveCanvasRef = useRef(null);
  const videoRef = useRef(null);

  const preset = TOUCHDOWN_PRESETS.find((p) => p.id === activePresetId) || TOUCHDOWN_PRESETS[0];
  const isSci = activePresetId === "sci_crater";
  const archivalVideo = ARCHIVAL_VIDEOS[0];

  const handleStart = () => {
    setStage("descending");
    setProgress(0);
  };

  const handleReset = () => {
    setStage("ready");
    setProgress(35);
  };

  const handleSelectPhase = (pctVal) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (pctVal < 100) {
      setStage("ready");
      setProgress(pctVal);
    } else if (pctVal === 100) {
      setStage("firing");
      setProgress(100);
    } else {
      setStage("completed");
      setProgress(100);
    }
  };

  const handleSpeedChange = (rate) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  // Continuous ambient HUD pulse for laser beams & particles
  useEffect(() => {
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent || "")) return undefined;
    const id = setInterval(() => {
      setPulseTick((t) => (t + 1) % 100);
    }, 80);
    return () => clearInterval(id);
  }, []);

  // Automated descent → firing → completed animation loop
  useEffect(() => {
    if (stage === "descending") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStage("firing");
            return 100;
          }
          return prev + 4;
        });
      }, 65);
      return () => clearInterval(interval);
    } else if (stage === "firing") {
      timerRef.current = setTimeout(() => {
        setStage("completed");
      }, 1800);
      return () => clearTimeout(timerRef.current);
    }
    return undefined;
  }, [stage]);

  // Calculate normalized timeline position (0.0 to 1.0) across the full maneuver
  // 0.0..0.68 = descent (500m -> 0m), 0.68..0.78 = contact/impact firing, 0.78..1.0 = RCS ascent
  const timelineNorm =
    stage === "firing"
      ? 0.72
      : stage === "completed"
      ? 0.96
      : (progress / 100) * 0.68;

  // Draw Real-Time Dual-Trace LIDAR Altitude & Vertical Velocity Canvas
  useEffect(() => {
    const canvas = curveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Deep space HUD background
    ctx.fillStyle = "#030712";
    ctx.fillRect(0, 0, w, h);

    const padL = 48;
    const padR = 22;
    const padT = 24;
    const padB = 32;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Horizontal altitude grid lines + labels
    const yLevels = [
      { frac: 0.0, label: "500m" },
      { frac: 0.35, label: "250m" },
      { frac: 0.68, label: "45m TM" },
      { frac: 0.96, label: "0m SAM" }
    ];
    ctx.font = "600 9px 'IBM Plex Mono', monospace";
    yLevels.forEach((lvl) => {
      const y = padT + lvl.frac * ph;
      ctx.strokeStyle = lvl.frac === 0.68 ? "rgba(56, 189, 248, 0.22)" : "rgba(148, 163, 184, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + pw, y);
      ctx.stroke();

      ctx.fillStyle = lvl.frac === 0.68 ? "#38BDF8" : "rgba(148, 163, 184, 0.75)";
      ctx.fillText(lvl.label, 6, y + 3);
    });

    // Vertical phase dividers
    const xPhases = [
      { t: 0.36, label: "45m TM-LOCK", color: "rgba(56, 189, 248, 0.28)" },
      { t: 0.54, label: "30m LRF-S1", color: "rgba(16, 185, 129, 0.28)" },
      { t: 0.68, label: isSci ? "2km/s SCI" : "300m/s Ta", color: "rgba(244, 63, 94, 0.4)" }
    ];
    xPhases.forEach((xp) => {
      const x = padL + xp.t * pw;
      ctx.save();
      ctx.strokeStyle = xp.color;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + ph);
      ctx.stroke();
      ctx.restore();
    });

    // Helper function for altitude fraction at normalized time t (0..1)
    const getAltFrac = (t) => {
      if (t < 0.68) {
        return Math.pow(1 - t / 0.68, 1.32) * 0.92 + 0.04;
      }
      if (t < 0.73) {
        return 0.04; // 1-second contact / impact dwell
      }
      return 0.04 + ((t - 0.73) / 0.27) * 0.76; // 20N RCS rapid ascent
    };

    // 1. Draw full predicted reference curve (dim dashed gold/cyan) so chart is never empty
    ctx.save();
    ctx.strokeStyle = "rgba(245, 158, 11, 0.26)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = padL + t * pw;
      const y = padT + (1 - getAltFrac(t)) * ph;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 2. Draw secondary Doppler velocity Vz profile (cyan curve)
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = padL + t * pw;
      const vFrac = t < 0.36 ? 0.28 : t < 0.68 ? 0.45 : t < 0.73 ? 0.52 : 0.82;
      const y = padT + (1 - vFrac) * ph;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 3. Draw active illuminated progress curve up to current timelineNorm
    const activeMaxX = padL + pw * Math.max(0.05, timelineNorm);
    ctx.save();
    const grad = ctx.createLinearGradient(padL, 0, padL + pw, 0);
    grad.addColorStop(0, "#F59E0B");
    grad.addColorStop(0.68, "#FCD34D");
    grad.addColorStop(0.73, "#F43F5E");
    grad.addColorStop(1, "#38BDF8");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = padL + t * pw;
      if (x > activeMaxX) break;
      const y = padT + (1 - getAltFrac(t)) * ph;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 4. Draw Contact / Firing Marker at t = 0.70
    const contactX = padL + 0.70 * pw;
    const contactY = padT + 0.96 * ph;
    ctx.fillStyle = timelineNorm >= 0.68 ? "#F43F5E" : "rgba(244, 63, 94, 0.45)";
    ctx.beginPath();
    ctx.arc(contactX, contactY, timelineNorm >= 0.68 ? 5.5 : 3.5, 0, Math.PI * 2);
    ctx.fill();

    // 5. Draw live playhead cursor on the altitude curve
    const curX = padL + timelineNorm * pw;
    const curY = padT + (1 - getAltFrac(timelineNorm)) * ph;
    ctx.fillStyle = "#FCD34D";
    ctx.beginPath();
    ctx.arc(curX, curY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(252, 211, 77, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(curX, curY, 9, 0, Math.PI * 2);
    ctx.stroke();

    // Bottom axis labels
    ctx.save();
    ctx.font = "600 9.5px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.fillText("500m LIDAR", padL, h - 9);
    ctx.fillStyle = "#38BDF8";
    ctx.fillText("45m TM Lock", padL + pw * 0.28, h - 9);
    ctx.fillStyle = "#F43F5E";
    ctx.fillText(isSci ? "0m SCI 2km/s" : "0m SAM 300m/s", padL + pw * 0.56, h - 9);
    ctx.fillStyle = "#10B981";
    ctx.fillText("RCS +85cm/s", padL + pw * 0.82, h - 9);
    ctx.restore();
  }, [stage, progress, activePresetId, timelineNorm, isSci]);

  const numericAlt =
    stage === "firing"
      ? 0.0
      : stage === "completed"
      ? 125.0
      : Math.max(0.0, Number((500 * Math.pow(1 - progress / 100, 1.35)).toFixed(1)));

  const currentAltitude =
    stage === "firing"
      ? "0.0 m (CONTACT)"
      : stage === "completed"
      ? "+125.0 m (RCS Ascent)"
      : `${numericAlt.toFixed(1)} m`;

  const currentVelocity =
    stage === "firing"
      ? isSci
        ? "2,000 m/s (Cu EFP)"
        : "0.0 cm/s (Ta 300 m/s)"
      : stage === "completed"
      ? "+85.0 cm/s (12× 20N RCS)"
      : progress < 50
      ? "-90.0 cm/s (Free Fall)"
      : "-7.0 cm/s (TM Hover Lock)";

  // Spacecraft SVG vertical & horizontal transform
  const probeY =
    stage === "firing"
      ? isSci
        ? 38
        : 178
      : stage === "completed"
      ? 52
      : isSci
      ? 48 - (progress / 100) * 14
      : 44 + (progress / 100) * 134;

  const probeX = isSci ? 290 + (progress / 100) * 155 : 310;
  const probeTilt = !isSci && progress > 70 && stage !== "completed" ? -2.5 : 0;
  const hornCompression = !isSci && stage === "firing" ? 10 : 0;
  const laserPulseY = ((pulseTick * 7) % 100) / 100;

  return (
    <div className="mission-module hyb2-module soho-module ecl-module">
      {/* 1. Header */}
      <div
        className="hyb2-section-head mission-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 20
        }}
      >
        <div>
          <div className="hyb2-badge-row" style={{ marginBottom: 10 }}>
            <span className="hyb2-badge hyb2-badge-accent mission-badge">
              <span className="hyb2-dot pulse accent" />
              <span>
                {missionText(
                  isUk
                    ? "КІНЕТИЧНИЙ УДАР ТА КОНТАКТ // SCI & TOUCHDOWN LAB"
                    : "KINETIC IMPACT & CONTACT // SCI & TOUCHDOWN LAB",
                  isUk
                )}
              </span>
            </span>
            <span className="hyb2-pill">
              🎯 {isUk ? "ТОЧНІСТЬ НАВЕДЕННЯ 60 СМ" : "60 CM PINPOINT ACCURACY"}
            </span>
            <span className="hyb2-pill">
              📹 {isUk ? "АРХІВНЕ ВІДЕО CAM-H" : "CAM-H ARCHIVAL FOOTAGE"}
            </span>
          </div>
          <h2 className="hyb2-section-title mission-section-title">
            {missionText(
              isUk
                ? "Симулятор Удару SCI та Забору Зразків"
                : "SCI Kinetic Impactor & Touchdown Lab",
              isUk
            )}
          </h2>
          <p className="hyb2-section-sub mission-section-description">
            {missionText(
              isUk
                ? "Hayabusa2 став першим в історії апаратом, що створив штучний кратер на астероїді. 2.5-кг мідний снаряд на швидкості 2 км/с оголив незаймані породи надр, після чого танталовими кулями (300 м/с) було відібрано 5.424 грама зразків."
                : "Hayabusa2 was the first spacecraft to create an artificial crater on an asteroid. A 2.5 kg copper projectile striking at 2 km/s excavated pristine subsurface material, followed by precision touchdowns firing 300 m/s tantalum bullets.",
              isUk
            )}
          </p>
        </div>

        {/* Action Button */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {stage !== "descending" ? (
            <button
              type="button"
              onClick={handleStart}
              className="hyb2-btn-primary mission-btn-primary"
            >
              <span>💥</span>
              <span>
                {missionText(
                  isSci
                    ? isUk
                      ? "Запустити снаряд SCI (2 км/с)"
                      : "Fire SCI Projectile (2 km/s)"
                    : isUk
                    ? "Виконати посадку та постріл Ta (300 м/с)"
                    : "Execute Touchdown & Ta Shot (300 m/s)",
                  isUk
                )}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="hyb2-btn-secondary mission-btn-secondary"
            >
              <span>↺</span>
              <span>{missionText(isUk ? "Зупинити / Скинути" : "Stop / Reset", isUk)}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Operation Preset Selector Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 12,
          marginBottom: 20
        }}
      >
        {TOUCHDOWN_PRESETS.map((p) => {
          const isSel = p.id === activePresetId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePresetId(p.id);
                setStage("ready");
                setProgress(35);
              }}
              style={{
                background: isSel ? "rgba(245, 158, 11, 0.2)" : "rgba(10, 14, 26, 0.7)",
                border: isSel
                  ? "1.5px solid var(--hyb2-accent, #F59E0B)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSel ? "0 0 18px rgba(245, 158, 11, 0.25)" : "none",
                borderRadius: 12,
                padding: "14px 16px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: isSel ? "var(--hyb2-gold)" : "var(--text-dim)",
                    fontWeight: 700
                  }}
                >
                  {`${p.num} // ${isUk ? p.dateUk : p.dateEn} • ${p.site}`}
                </span>
                {isSel && <span className="hyb2-dot pulse accent" />}
              </div>
              <strong
                style={{
                  display: "block",
                  fontSize: 13.5,
                  color: isSel ? "#FFFFFF" : "var(--text)",
                  fontFamily: "var(--font-display)",
                  marginBottom: 4
                }}
              >
                {isUk ? p.nameUk : p.nameEn}
              </strong>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--hyb2-cyan)",
                  marginBottom: 6
                }}
              >
                {isUk ? `${p.projectileUk} · ${p.yieldUk}` : `${p.projectileEn} · ${p.yieldEn}`}
              </div>
              <p style={{ margin: 0, fontSize: 12, color: "var(--text-dim)", lineHeight: 1.45 }}>
                {isUk ? p.descUk : p.descEn}
              </p>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Visual Stage: Detailed Animated Tactical Schematic on Left, Dual-Trace LIDAR Telemetry on Right */}
      <div
        className="hyb2-gallery-stage hyb2-simulator-stage"
        style={{
          display: "grid",
          gap: 20,
          marginBottom: 20
        }}
      >
        {/* Left: Detailed Multi-System Animated Tactical SVG */}
        <div
          className="hyb2-glass-panel soho-glass-panel"
          style={{
            padding: 18,
            background: "rgba(10, 14, 26, 0.9)",
            borderColor: "rgba(245, 158, 11, 0.32)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
              flexWrap: "wrap",
              gap: 8
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--hyb2-gold, #FCD34D)",
                fontWeight: 700
              }}
            >
              {isUk
                ? `ТАКТИЧНА КАМЕРА СПУСКУ // ${preset.site.toUpperCase()}`
                : `TACTICAL DESCENT VIEWPORT // ${preset.site.toUpperCase()}`}
            </span>
            <div style={{ display: "flex", gap: 12, fontFamily: "var(--font-mono)", fontSize: 10.5 }}>
              <span style={{ color: "var(--hyb2-cyan)" }}>
                {isUk ? `Висота LIDAR: ${currentAltitude}` : `LIDAR Alt: ${currentAltitude}`}
              </span>
              <span style={{ color: "#10B981" }}>{`Vz: ${currentVelocity}`}</span>
            </div>
          </div>

          <div
            style={{
              background: "radial-gradient(circle at 50% 35%, #0B1325 0%, #030712 100%)",
              borderRadius: 12,
              padding: 10,
              border: "1px solid rgba(245, 158, 11, 0.22)",
              position: "relative"
            }}
          >
            <svg viewBox="0 0 600 320" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <radialGradient id="hyb2BlastGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
                  <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.88" />
                  <stop offset="75%" stopColor="#dc2626" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hyb2SolarPanel" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e3a8a" />
                  <stop offset="50%" stopColor="#1d4ed8" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="hyb2GoldFoil" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="55%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#92400e" />
                </linearGradient>
                <linearGradient id="hyb2LrfCone" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.03" />
                </linearGradient>
              </defs>

              {/* Background Telemetry Altitude Grid & Scale Ladder */}
              {[
                { y: 45, label: "500 m // SEPARATION & HOLD" },
                { y: 115, label: "100 m // AUTONOMOUS GNC" },
                { y: 170, label: "45 m // TARGET MARKER LOCK" },
                { y: 215, label: "30 m // LRF-S1 4-BEAM ALIGN" }
              ].map((g) => (
                <g key={g.y}>
                  <line
                    x1="16"
                    y1={g.y}
                    x2="584"
                    y2={g.y}
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 5"
                  />
                  <text
                    x="22"
                    y={g.y - 4}
                    fill="rgba(148, 163, 184, 0.55)"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    {g.label}
                  </text>
                </g>
              ))}

              {/* Deep-Space Background Stars */}
              {[
                [72, 28],
                [145, 62],
                [480, 32],
                [535, 88],
                [112, 145],
                [515, 152],
                [415, 64]
              ].map(([sx, sy], idx) => (
                <circle
                  key={idx}
                  cx={sx}
                  cy={sy}
                  r={idx % 2 === 0 ? 1.3 : 0.9}
                  fill="#e2e8f0"
                  opacity={0.45 + ((pulseTick + idx * 17) % 50) / 100}
                />
              ))}

              {/* Subsurface Stratigraphy Layer (Pristine Bluish Hydrated Regolith below 1.5m) */}
              <path
                d="M 10,262 Q 110,254 220,260 T 410,256 T 590,262 L 590,312 L 10,312 Z"
                fill="#0b172a"
                stroke="#1e3a8a"
                strokeWidth="1"
              />
              <text x="26" y="302" fill="#38bdf8" fontSize="8.5" fontFamily="monospace" opacity="0.8">
                {isUk
                  ? "ШАР НАДР (>2 М): НЕЗАЙМАНИЙ БЛАКИТНИЙ CI-ХОНДРИТ (2.72 МКМ –OH + УРАЦИЛ РНК)"
                  : "SUBSURFACE STRATA (>2 M): PRISTINE BLUISH CI CHONDRITE (2.72 µM –OH + RNA URACIL)"}
              </text>

              {/* Upper Space-Weathered Regolith Crust */}
              <path
                d="M 10,245 Q 95,233 175,243 T 310,238 T 455,244 T 590,237 L 590,275 L 10,275 Z"
                fill="#1e293b"
                stroke="#64748b"
                strokeWidth="2"
              />

              {/* If PPTD (3rd preset), show the pre-existing 14.5m SCI Crater on the left */}
              {activePresetId === "pptd_subsurface" && (
                <g>
                  <path
                    d="M 85,241 Q 155,282 225,240"
                    fill="#091326"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <text x="155" y="274" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="monospace">
                    {isUk ? "КРАТЕР SCI (Ø 14.5 М)" : "SCI CRATER (Ø 14.5 M)"}
                  </text>
                  {/* Bluish ejecta blanket extending to touchdown site C01-Cb */}
                  <path
                    d="M 215,241 Q 265,235 345,241"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    opacity="0.7"
                  />
                </g>
              )}

              {/* Detailed Porous Boulders on Ryugu Surface */}
              <g>
                {/* Left Otohime-type jagged boulder */}
                <polygon
                  points="42,243 58,220 88,217 104,232 98,244"
                  fill="#0f172a"
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <polygon
                  points="220,242 232,228 250,230 258,241"
                  fill="#0f172a"
                  stroke="#475569"
                  strokeWidth="1.3"
                />
                {/* Right flank boulders */}
                <polygon
                  points="375,242 392,223 424,221 440,236 434,244"
                  fill="#0f172a"
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <polygon
                  points="488,242 512,216 552,220 568,239"
                  fill="#0f172a"
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              </g>

              {/* Retroreflective Target Marker (TM) on Surface with Optical Flash Lock Rings */}
              {!isSci && (
                <g transform="translate(334, 238)">
                  <circle
                    cx="0"
                    cy="0"
                    r={7 + (pulseTick % 12) * 0.6}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1"
                    opacity={0.75 - (pulseTick % 12) * 0.05}
                  />
                  <circle cx="0" cy="0" r="4.2" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
                  <text x="10" y="-4" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">
                    {activePresetId === "td1_surface" ? "TM-B LOCK (±0.6m)" : "TM-E LOCK (±0.6m)"}
                  </text>
                </g>
              )}

              {/* SCENARIO 01: Deployable DCAM3 Observer Camera (Left) & Detached SCI Impactor (Center) */}
              {isSci && (
                <g>
                  {/* DCAM3 Autonomous Camera at 1 km standoff on the left */}
                  <g transform="translate(88, 108)">
                    <polygon
                      points="0,0 185,95 155,142"
                      fill="rgba(56, 189, 248, 0.08)"
                      stroke="rgba(56, 189, 248, 0.35)"
                      strokeDasharray="3 3"
                    />
                    <rect
                      x="-12"
                      y="-8"
                      width="24"
                      height="16"
                      rx="3"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                    <circle cx="12" cy="0" r="3.5" fill="#38bdf8" />
                    <text x="-18" y="-14" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      DCAM3 CAMERA (1 KM)
                    </text>
                  </g>

                  {/* Safe Horizon Evasion Trajectory Arc for Hayabusa2 */}
                  <path
                    d="M 290,48 Q 375,32 455,28"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text x="395" y="20" fill="#10b981" fontSize="8.5" fontFamily="monospace">
                    {isUk ? "МАНЕВР УКРИТТЯ ЗОНДА →" : "SAFE HORIZON EVASION →"}
                  </text>

                  {/* Detached SCI Shaped-Charge Cylinder at X=275 */}
                  <g
                    transform={`translate(275, ${
                      stage === "ready"
                        ? 95
                        : stage === "descending"
                        ? 82 + (progress / 100) * 58
                        : 140
                    })`}
                  >
                    {/* Cone cylinder body (30 cm diameter, 4.5 kg HMX) */}
                    <polygon
                      points="-14,-16 14,-16 18,10 -18,10"
                      fill="#b45309"
                      stroke="#fcd34d"
                      strokeWidth="1.5"
                    />
                    {/* Copper liner cone inside */}
                    <polygon
                      points="-14,10 0,-4 14,10"
                      fill="#f97316"
                      stroke="#fed7aa"
                      strokeWidth="1.2"
                    />
                    <text x="24" y="-2" fill="#fcd34d" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      SCI (4.5 kg HMX)
                    </text>
                    <text x="24" y="10" fill="#f97316" fontSize="8.5" fontFamily="monospace">
                      2.5 kg Cu Liner
                    </text>
                  </g>

                  {/* High-Velocity 2,000 m/s Copper EFP Jet Stream during Firing */}
                  {(stage === "firing" || stage === "completed") && (
                    <g>
                      {/* HMX Detonation Flash at 140y */}
                      <circle cx="275" cy="146" r="22" fill="url(#hyb2BlastGlow)" />
                      {/* Mach 6 Copper Penetrator Streak */}
                      <line
                        x1="275"
                        y1="148"
                        x2="275"
                        y2="242"
                        stroke="#fef08a"
                        strokeWidth="5"
                      />
                      <line
                        x1="275"
                        y1="148"
                        x2="275"
                        y2="242"
                        stroke="#f97316"
                        strokeWidth="11"
                        opacity="0.45"
                      />
                      <polygon points="269,224 281,224 275,244" fill="#ffffff" />
                      <text
                        x="288"
                        y="196"
                        fill="#fef08a"
                        fontSize="9.5"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        2,000 m/s Cu EFP JET
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* HAYABUSA2 SPACECRAFT (Detailed Multi-Component Rig) */}
              <g transform={`translate(${probeX}, ${probeY}) rotate(${probeTilt})`}>
                {/* 1. LRF-S1 4-Beam Laser Cone & LIDAR 1064nm Pulsed Beam (when descending/hovering) */}
                {!isSci && stage !== "completed" && (
                  <g>
                    {/* Translucent 4-beam LRF-S1 attitude alignment fan */}
                    <polygon
                      points="-18,22 18,22 52,195 -52,195"
                      fill="url(#hyb2LrfCone)"
                    />
                    {/* 4 individual LRF-S1 laser beams */}
                    {[-44, -18, 18, 44].map((bx, i) => (
                      <line
                        key={i}
                        x1={bx * 0.35}
                        y1="22"
                        x2={bx}
                        y2={Math.max(48, 238 - probeY)}
                        stroke="#38bdf8"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                        opacity="0.65"
                      />
                    ))}
                    {/* Central LIDAR 1064 nm beam */}
                    <line
                      x1="14"
                      y1="22"
                      x2="14"
                      y2={Math.max(48, 238 - probeY)}
                      stroke="#10b981"
                      strokeWidth="1.8"
                      strokeDasharray="5 3"
                    />
                    {/* Animated laser photon packet traveling down the LIDAR beam */}
                    <circle
                      cx="14"
                      cy={24 + laserPulseY * Math.max(24, 210 - probeY)}
                      r="3"
                      fill="#34d399"
                    />
                    {/* ONC-W1 optical lock line to Target Marker (x=+24) */}
                    <line
                      x1="-12"
                      y1="22"
                      x2="24"
                      y2={Math.max(48, 238 - probeY)}
                      stroke="#38bdf8"
                      strokeWidth="1.4"
                    />
                    {/* CAM-H Camera sightline aimed directly at Sampler Horn tip */}
                    <polygon
                      points="24,22 0,56 10,60"
                      fill="rgba(251, 191, 36, 0.16)"
                      stroke="rgba(251, 191, 36, 0.5)"
                      strokeWidth="0.8"
                      strokeDasharray="2 2"
                    />
                  </g>
                )}

                {/* 2. Hydrazine 20N RCS Thruster Plumes (Active during braking & ascent) */}
                {(stage === "firing" || stage === "completed" || progress > 75) && (
                  <g>
                    {/* Bottom-left & bottom-right upward-firing RCS jets */}
                    <polygon
                      points="-28,22 -38,44 -22,42"
                      fill="#38bdf8"
                      opacity={0.6 + (pulseTick % 5) * 0.08}
                    />
                    <polygon
                      points="28,22 22,42 38,44"
                      fill="#38bdf8"
                      opacity={0.6 + (pulseTick % 5) * 0.08}
                    />
                  </g>
                )}

                {/* 3. Twin 3-Panel GaAs Solar Array Wings (6.0 m Span) */}
                <g>
                  {/* Left Solar Wing */}
                  <rect
                    x="-106"
                    y="-12"
                    width="74"
                    height="22"
                    rx="2"
                    fill="url(#hyb2SolarPanel)"
                    stroke="#38bdf8"
                    strokeWidth="1.3"
                  />
                  <line x1="-82" y1="-12" x2="-82" y2="10" stroke="#60a5fa" strokeWidth="1" />
                  <line x1="-57" y1="-12" x2="-57" y2="10" stroke="#60a5fa" strokeWidth="1" />
                  <line x1="-106" y1="-1" x2="-32" y2="-1" stroke="rgba(147, 197, 253, 0.45)" strokeWidth="0.8" />

                  {/* Right Solar Wing */}
                  <rect
                    x="32"
                    y="-12"
                    width="74"
                    height="22"
                    rx="2"
                    fill="url(#hyb2SolarPanel)"
                    stroke="#38bdf8"
                    strokeWidth="1.3"
                  />
                  <line x1="57" y1="-12" x2="57" y2="10" stroke="#60a5fa" strokeWidth="1" />
                  <line x1="82" y1="-12" x2="82" y2="10" stroke="#60a5fa" strokeWidth="1" />
                  <line x1="32" y1="-1" x2="106" y2="-1" stroke="rgba(147, 197, 253, 0.45)" strokeWidth="0.8" />
                </g>

                {/* 4. Top Dual Planar RLSA High-Gain Antennas (X-Band & Ka-Band) */}
                <ellipse
                  cx="-13"
                  cy="-24"
                  rx="15"
                  ry="4"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="13"
                  cy="-24"
                  rx="15"
                  ry="4"
                  fill="#fef3c7"
                  stroke="#f59e0b"
                  strokeWidth="1.2"
                />
                {/* Medium-gain horn mast */}
                <polygon points="-3,-24 3,-24 5,-33 -5,-33" fill="#fbbf24" />

                {/* 5. Main Spacecraft Bus (1.0 × 1.6 × 1.25 m Gold MLI Box) */}
                <rect
                  x="-32"
                  y="-20"
                  width="64"
                  height="42"
                  rx="4"
                  fill="url(#hyb2GoldFoil)"
                  stroke="#fde68a"
                  strokeWidth="1.6"
                />
                {/* Structural MLI seam lines */}
                <line x1="-32" y1="2" x2="32" y2="2" stroke="rgba(254, 243, 199, 0.35)" strokeWidth="1" />
                <line x1="-10" y1="-20" x2="-10" y2="22" stroke="rgba(254, 243, 199, 0.3)" strokeWidth="1" />

                {/* 4× μ10 Xenon Ion Thruster Array Plate on Bus Face */}
                <rect
                  x="2"
                  y="-14"
                  width="22"
                  height="18"
                  rx="2"
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
                {[
                  [8, -9],
                  [18, -9],
                  [8, -1],
                  [18, -1]
                ].map(([ix, iy], idx) => (
                  <circle key={idx} cx={ix} cy={iy} r="2.6" fill="#38bdf8" />
                ))}

                {/* Sample Return Capsule (SRC, Ø 40 cm) on Side Deck */}
                <path
                  d="M -28,6 C -20,6 -20,18 -28,18 Z"
                  fill="#f8fafc"
                  stroke="#fbbf24"
                  strokeWidth="1.2"
                />

                {/* Bottom Nadir Optical & Laser Deck (ONC-T, NIRS3, LIDAR, CAM-H) */}
                <rect x="-18" y="20" width="9" height="5" rx="1" fill="#38bdf8" />
                <rect x="11" y="20" width="9" height="5" rx="1" fill="#10b981" />
                <circle cx="25" cy="22" r="2.5" fill="#fbbf24" />

                {/* 6. 1-Meter Extendable Sampler Horn (SAM) + Tantalum Projectile Breech */}
                <g>
                  {/* Upper projector breech (5g Ta @ 300 m/s) */}
                  <rect x="-5" y="18" width="10" height="8" rx="1.5" fill="#64748b" stroke="#e2e8f0" />
                  {/* Collapsible cylinder tube */}
                  <rect
                    x="-3"
                    y="26"
                    width="6"
                    height={30 - hornCompression}
                    fill="rgba(203, 213, 225, 0.85)"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  {/* Flared Sampler Horn Bell Tip */}
                  <polygon
                    points={`-8,${56 - hornCompression} 8,${56 - hornCompression} 13,${
                      65 - hornCompression
                    } -13,${65 - hornCompression}`}
                    fill="#cbd5e1"
                    stroke="#f8fafc"
                    strokeWidth="1.2"
                  />

                  {/* Animated Upward Regolith Particle Flow inside Horn during Touchdown Shot */}
                  {!isSci && (stage === "firing" || stage === "completed") && (
                    <g>
                      {[0, 1, 2, 3].map((pIdx) => {
                        const py = 58 - ((pulseTick * 3 + pIdx * 11) % 36);
                        return (
                          <circle
                            key={pIdx}
                            cx={pIdx % 2 === 0 ? -1.2 : 1.2}
                            cy={py}
                            r="1.8"
                            fill="#fbbf24"
                          />
                        );
                      })}
                    </g>
                  )}
                </g>
              </g>

              {/* IMPACT / TOUCHDOWN EJECTA PLUME & CRATER EXCAVATION */}
              {(stage === "firing" || stage === "completed") && (
                <g transform={`translate(${isSci ? 275 : 310}, 240)`}>
                  {/* Excavated Crater Bowl */}
                  <path
                    d={
                      isSci
                        ? "M -68,0 Q 0,48 68,0 Z"
                        : "M -24,0 Q 0,16 24,0 Z"
                    }
                    fill="#030712"
                    stroke={isSci ? "#f59e0b" : "#38bdf8"}
                    strokeWidth="2.2"
                  />

                  {/* Blast Flash Glow */}
                  <circle
                    cx="0"
                    cy="-8"
                    r={isSci ? 46 : 26}
                    fill="url(#hyb2BlastGlow)"
                    opacity="0.82"
                  />

                  {/* V-Shaped Ejecta Curtain Rays */}
                  {(isSci
                    ? [-64, -46, -28, 28, 46, 64]
                    : [-34, -22, 22, 34]
                  ).map((ang, idx) => (
                    <line
                      key={idx}
                      x1="0"
                      y1="0"
                      x2={ang * 1.35}
                      y2={isSci ? -85 - (idx % 2) * 22 : -48 - (idx % 2) * 14}
                      stroke={idx % 2 === 0 ? "#fcd34d" : "#38bdf8"}
                      strokeWidth={isSci ? "2.2" : "1.6"}
                      strokeDasharray="4 3"
                    />
                  ))}

                  {/* Animated Ejected Regolith Grains & Pebbles */}
                  {[
                    [-48, -62, 3.6, "#fcd34d"],
                    [-26, -78, 3.0, "#f59e0b"],
                    [28, -74, 3.4, "#38bdf8"],
                    [52, -58, 3.2, "#fcd34d"],
                    [-14, -48, 2.6, "#38bdf8"],
                    [16, -52, 2.8, "#f59e0b"]
                  ].map(([ex, ey, er, ecol], idx) => (
                    <circle
                      key={idx}
                      cx={ex}
                      cy={ey - ((pulseTick + idx * 7) % 16)}
                      r={er}
                      fill={ecol}
                    />
                  ))}

                  <text
                    x="0"
                    y="38"
                    textAnchor="middle"
                    fill="#fcd34d"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {isSci
                      ? "Ø 14.5 M SCI ARTIFICIAL CRATER (2.3 M DEPTH)"
                      : "300 M/S TANTALUM SHOT → REGOLITH INTO SAM HORN"}
                  </text>
                </g>
              )}
            </svg>

            {/* Interactive 5-Stage Flight Phase Scrubber Pills + Manual Slider */}
            <div
              style={{
                marginTop: 10,
                paddingTop: 10,
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                flexDirection: "column",
                gap: 8
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--hyb2-gold)",
                    whiteSpace: "nowrap"
                  }}
                >
                  {isUk ? "ФАЗА СПУСКУ:" : "DESCENT SCRUBBER:"}
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  aria-label={isUk ? "Скрубер висоти спуску" : "Descent altitude scrubber"}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setProgress(val);
                    setStage(val >= 100 ? "firing" : "ready");
                  }}
                  style={{ flex: 1, accentColor: "#F59E0B", cursor: "pointer" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--hyb2-cyan)",
                    minWidth: 42,
                    textAlign: "right"
                  }}
                >
                  {`${progress}%`}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))",
                  gap: 6
                }}
              >
                {FLIGHT_PHASES.map((fp) => {
                  const isPhaseActive =
                    (fp.pct === 100 && stage === "firing") ||
                    (fp.pct === 125 && stage === "completed") ||
                    (stage !== "firing" &&
                      stage !== "completed" &&
                      Math.abs(progress - fp.pct) < 18);
                  return (
                    <button
                      key={fp.id}
                      type="button"
                      onClick={() => handleSelectPhase(fp.pct)}
                      style={{
                        padding: "5px 8px",
                        borderRadius: 7,
                        fontSize: 9.5,
                        fontFamily: "var(--font-mono)",
                        textAlign: "left",
                        cursor: "pointer",
                        background: isPhaseActive
                          ? "rgba(245, 158, 11, 0.22)"
                          : "rgba(15, 23, 42, 0.65)",
                        border: isPhaseActive
                          ? "1px solid var(--hyb2-accent, #F59E0B)"
                          : "1px solid rgba(255, 255, 255, 0.08)",
                        color: isPhaseActive ? "#fef3c7" : "#94a3b8"
                      }}
                    >
                      {isUk ? fp.labelUk : fp.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 10,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
              fontSize: 10.5,
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)"
            }}
          >
            <span>
              {isUk ? `Снаряд: ${preset.projectileUk}` : `Projectile: ${preset.projectileEn}`}
            </span>
            <span style={{ color: "#10B981" }}>{isUk ? preset.yieldUk : preset.yieldEn}</span>
          </div>
        </div>

        {/* Right: Dual-Trace LIDAR Descent & Doppler Velocity Telemetry Plot + Hardware Specs */}
        <div
          className="hyb2-glass-panel soho-glass-panel"
          style={{
            padding: 18,
            background: "rgba(10, 14, 26, 0.9)",
            borderColor: "rgba(56, 189, 248, 0.28)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
                flexWrap: "wrap",
                gap: 6
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--hyb2-cyan, #38BDF8)",
                  fontWeight: 700
                }}
              >
                {isUk
                  ? "ПРОФІЛЬ ЗНИЖЕННЯ LIDAR ТА ВІДСКОКУ RCS"
                  : "LIDAR DESCENT & RCS ASCENT TELEMETRY PROFILE"}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                LRF-S1/S2 + LIDAR 1064 NM
              </span>
            </div>

            <div
              style={{
                borderRadius: 10,
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                background: "#030712"
              }}
            >
              <canvas
                ref={curveCanvasRef}
                width={440}
                height={205}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>

            {/* Chart Legend Bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 8,
                fontSize: 9.5,
                fontFamily: "var(--font-mono)",
                color: "#94a3b8"
              }}
            >
              <span>
                <strong style={{ color: "#F59E0B" }}>● ALT(t)</strong>{" "}
                {isUk ? "Висота LIDAR (м)" : "LIDAR Altitude (m)"}
              </span>
              <span>
                <strong style={{ color: "#38BDF8" }}>● Vz(t)</strong>{" "}
                {isUk ? "Вертикальна швидкість" : "Vertical Velocity"}
              </span>
              <span>
                <strong style={{ color: "#F43F5E" }}>● T=0</strong>{" "}
                {isUk ? "Контакт / Постріл" : "Contact / Shot"}
              </span>
            </div>
          </div>

          {/* 2x2 Hardware & Telemetry Readout Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
            <div
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)"
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-dim)" }}>
                {missionText(isUk ? "МАСА МІДНОГО СНАРЯДА SCI" : "SCI PROJECTILE MASS", isUk)}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 14.5,
                  fontWeight: 700,
                  color: "var(--hyb2-gold)",
                  marginTop: 2
                }}
              >
                2.5 kg (Cu @ 2,000 m/s)
              </div>
            </div>

            <div
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)"
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-dim)" }}>
                {missionText(isUk ? "КУЛЯ ЗАБОРУ SAM" : "SAM TANTALUM BULLET", isUk)}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 14.5,
                  fontWeight: 700,
                  color: "var(--hyb2-cyan)",
                  marginTop: 2
                }}
              >
                5 g (Ta @ 300 m/s)
              </div>
            </div>

            <div
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)"
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-dim)" }}>
                {isUk ? "РЕЗУЛЬТАТ ОПЕРАЦІЇ" : "OPERATION YIELD"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#10B981",
                  marginTop: 2
                }}
              >
                {isUk ? preset.chamberUk : preset.chamberEn}
              </div>
            </div>

            <div
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                padding: "10px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)"
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--text-dim)" }}>
                {isUk ? "ПРОФІЛЬ ШВИДКОСТІ / ТОЧНІСТЬ" : "VELOCITY & GNC LOCK"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  marginTop: 2
                }}
              >
                {isUk ? preset.vzProfileUk : preset.vzProfileEn}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Archival Onboard CAM-H Video Showcase (Official JAXA PPTD Touchdown Video) */}
      <div
        className="hyb2-glass-panel soho-glass-panel"
        style={{
          padding: 20,
          background: "linear-gradient(145deg, rgba(10, 14, 26, 0.94), rgba(6, 9, 18, 0.98))",
          borderColor: "rgba(245, 158, 11, 0.35)"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
            marginBottom: 14
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span className="hyb2-pill">
                📹 {isUk ? "АРХІВНЕ БОРТОВЕ ВІДЕО JAXA" : "OFFICIAL JAXA ONBOARD ARCHIVAL VIDEO"}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10.5,
                  color: "var(--hyb2-cyan)"
                }}
              >
                {archivalVideo.code}
              </span>
            </div>
            <h3
              style={{
                margin: "6px 0 0",
                fontSize: "1.12rem",
                color: "#F8FAFC",
                fontFamily: "var(--font-display)"
              }}
            >
              {isUk ? archivalVideo.titleUk : archivalVideo.titleEn}
            </h3>
          </div>

          {/* Playback Speed Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#94a3b8" }}>
              {isUk ? "Швидкість:" : "Speed:"}
            </span>
            {[
              { rate: 1, label: "1.0×" },
              { rate: 0.5, label: "0.5×" },
              { rate: 0.25, label: "0.25×" }
            ].map((sp) => (
              <button
                key={sp.rate}
                type="button"
                onClick={() => handleSpeedChange(sp.rate)}
                style={{
                  padding: "4px 9px",
                  borderRadius: 6,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  cursor: "pointer",
                  background:
                    playbackRate === sp.rate
                      ? "rgba(245, 158, 11, 0.25)"
                      : "rgba(15, 23, 42, 0.8)",
                  border:
                    playbackRate === sp.rate
                      ? "1px solid #fbbf24"
                      : "1px solid rgba(255,255,255,0.12)",
                  color: playbackRate === sp.rate ? "#fef3c7" : "#cbd5e1"
                }}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 18,
            alignItems: "center"
          }}
        >
          {/* Left: Video Player Stage */}
          <div
            style={{
              position: "relative",
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid rgba(245, 158, 11, 0.35)",
              background: "#02040a",
              aspectRatio: "16 / 9"
            }}
          >
            {videoPlaying ? (
              <video
                ref={videoRef}
                src={archivalVideo.media}
                poster={archivalVideo.poster}
                controls
                autoPlay
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                aria-label={isUk ? archivalVideo.titleUk : archivalVideo.titleEn}
              />
            ) : (
              <button
                type="button"
                onClick={() => setVideoPlaying(true)}
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  padding: 0,
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  display: "block"
                }}
              >
                <img
                  src={archivalVideo.poster}
                  alt={isUk ? archivalVideo.titleUk : archivalVideo.titleEn}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.85)"
                  }}
                />
                {/* Top HUD Camera Stamp */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    padding: "4px 10px",
                    borderRadius: 6,
                    background: "rgba(3, 7, 18, 0.85)",
                    border: "1px solid rgba(251, 191, 36, 0.55)",
                    color: "#fbbf24",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10
                  }}
                >
                  REC ● CAM-H // SAM HORN NADIR VIEW
                </div>
                {/* Center Play Trigger Pill */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <span
                    style={{
                      padding: "11px 20px",
                      borderRadius: 999,
                      background: "rgba(245, 158, 11, 0.92)",
                      color: "#030712",
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: 13,
                      boxShadow: "0 0 28px rgba(245, 158, 11, 0.65)"
                    }}
                  >
                    {isUk ? "▶ Відтворити архівне відео CAM-H (MP4)" : "▶ Play Archival CAM-H Video (MP4)"}
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Right: Telemetry Frame Breakdown & Official JAXA Video Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p style={{ margin: 0, fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>
              {isUk ? archivalVideo.descUk : archivalVideo.descEn}
            </p>

            {/* Timestamp Keyframes */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {archivalVideo.timestamps.map((ts) => (
                <div
                  key={ts.t}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "rgba(15, 23, 42, 0.78)",
                    border: "1px solid rgba(56, 189, 248, 0.22)"
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "#38bdf8",
                      fontWeight: 700
                    }}
                  >
                    {`⏱ ${ts.t}`}
                  </div>
                  <div style={{ fontSize: 11.5, color: "#f1f5f9", marginTop: 2 }}>
                    {isUk ? ts.labelUk : ts.labelEn}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 10,
                paddingTop: 6,
                borderTop: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#94a3b8" }}>
                {archivalVideo.credit}
              </span>
              <a
                href={archivalVideo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#fbbf24",
                  fontSize: 12,
                  fontWeight: 700,
                  textDecoration: "none"
                }}
              >
                {isUk ? "Офіційний відеоархів JAXA ISAS ↗" : "Official JAXA ISAS Video Archive ↗"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
