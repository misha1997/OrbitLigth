import useMissionActivity from "../../hooks/useMissionActivity";
import { missionText } from "../../lib/missionText";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const STAR_PRESETS = [
  { id: "m_dwarf", nameUk: "Червоний карлик M (0.25 R☉)", nameEn: "M-Dwarf (0.25 R☉)", radiusRsun: 0.25, tempK: 3200, color: "#f87171" },
  { id: "k_dwarf", nameUk: "Помаранчевий карлик K (0.70 R☉)", nameEn: "K-Dwarf (0.70 R☉)", radiusRsun: 0.70, tempK: 4400, color: "#fbbf24" },
  { id: "g_dwarf", nameUk: "Жовтий карлик G (Сонце 1.0 R☉)", nameEn: "G-Dwarf Sun-like (1.0 R☉)", radiusRsun: 1.00, tempK: 5778, color: "#fef08a" },
];

const DISCOVERY_PRESETS = [
  {
    id: "toi700d",
    name: "TOI-700 d",
    tagUk: "ЗЕМЛЕПОДІБНА У ЗОНІ ЖИТТЯ",
    tagEn: "HABITABLE ZONE EARTH",
    planetRadiusEarth: 1.14,
    starPresetId: "m_dwarf",
    periodDays: 37.42,
    impactParam: 0.1,
    descUk: "Перша відкрита TESS землеподібна планета у зоні придатності до життя зірки TOI-700 на відстані 101 св. року.",
    descEn: "TESS's first Earth-sized planet residing in the circumstellar habitable zone of host star TOI-700.",
  },
  {
    id: "lhs3844b",
    name: "LHS 3844 b",
    tagUk: "ЛАВОВИЙ СВІТ (11 ГОД ОРБІТА)",
    tagEn: "ULTRA-SHORT-PERIOD LAVA WORLD",
    planetRadiusEarth: 1.30,
    starPresetId: "m_dwarf",
    periodDays: 0.46,
    impactParam: 0.2,
    descUk: "Кам'яна суперземля без атмосфери з періодом обертання всього 11 годин на відстані 48.6 св. років.",
    descEn: "Bare rock super-Earth orbiting so close its year is only 11 hours, featuring dayside magma temperatures of 1040 K.",
  },
  {
    id: "toi1338b",
    name: "TOI-1338 b",
    tagUk: "ЦИРКУМБІНАРНА ПЛАНЕТА (ТАТУЇН)",
    tagEn: "CIRCUMBINARY (TATOOINE)",
    planetRadiusEarth: 6.85,
    starPresetId: "g_dwarf",
    periodDays: 95.2,
    impactParam: 0.15,
    descUk: "Планета, що обертається навколо двох зір одразу. Відкрита старшокласником-стажером NASA Вольфом Кукером.",
    descEn: "First circumbinary planet discovered by TESS, orbiting two stars simultaneously like Star Wars' Tatooine.",
  },
  {
    id: "toi849b",
    name: "TOI-849 b",
    tagUk: "ОГОЛЕНЕ ЯДРО ГАЗОВОГО ГІГАНТА",
    tagEn: "CHTHONIAN STRIPPED CORE",
    planetRadiusEarth: 3.44,
    starPresetId: "g_dwarf",
    periodDays: 0.77,
    impactParam: 0.3,
    descUk: "Хтонічна планета масою 40 мас Землі. Газова оболонка була повністю здута зорею, оголивши надщільне ядро.",
    descEn: "A chthonian planet with 40 Earth masses whose gaseous envelope was completely evaporated, exposing a solid core.",
  },
];

export default function TessTransitLightCurve() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [planetRadius, setPlanetRadius] = useState(1.14); // in Earth radii
  const [selectedStarId, setSelectedStarId] = useState("m_dwarf");
  const [transitProgress, setTransitProgress] = useState(0.5); // 0 to 1
  const [isAnimating, setIsAnimating] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);
  const animFrameRef = useRef(null);
  const activityRef = useRef(null);
  const motionActive = useMissionActivity(activityRef, isAnimating);

  const star = STAR_PRESETS.find((s) => s.id === selectedStarId) || STAR_PRESETS[0];

  // Ratio Rp / Rstar:
  // 1 Rsun approx 109.2 Earth radii
  const starRadiusInEarth = star.radiusRsun * 109.2;
  const radiusRatio = planetRadius / starRadiusInEarth;
  // Transit depth delta F = (Rp / Rstar)^2
  const transitDepthFraction = radiusRatio * radiusRatio;
  const transitDepthPercent = (transitDepthFraction * 100).toFixed(3);
  const transitDepthPpm = Math.round(transitDepthFraction * 1000000);

  // Animation of transit progress
  useEffect(() => {
    if (!motionActive) return;
    let lastTime = performance.now();
    const loop = (time) => {
      const dt = (time - lastTime) / 1000;


      if (motionActive && time - lastTime >= 50) {
        setTransitProgress((prev) => (prev + Math.min(dt, 0.1) * 0.15) % 1.0);
        lastTime = time;
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [motionActive]);

  // Optional sonification of the educational model, never observation data.
  const startAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      audioCtxRef.current = ctx;
      oscRef.current = osc;
      gainRef.current = gain;
      setIsAudioPlaying(true);
    } catch {
      setIsAudioPlaying(false);
    }
  };

  const stopAudio = () => {
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsAudioPlaying(false);
  };

  // Modulate audio pitch based on current transit depth
  useEffect(() => {
    if (!isAudioPlaying || !oscRef.current || !gainRef.current || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;

    // Is planet in transit? Transit window between progress 0.35 and 0.65
    let currentDip = 0;
    if (transitProgress >= 0.35 && transitProgress <= 0.65) {
      // In transit
      const phase = (transitProgress - 0.35) / 0.3; // 0 to 1
      const bell = Math.sin(phase * Math.PI);
      currentDip = transitDepthFraction * bell * 8.0; // scale dip for audible effect
    }

    const freq = Math.max(180, 440 * (1 - currentDip));
    oscRef.current.frequency.setTargetAtTime(freq, ctx.currentTime, 0.05);
  }, [transitProgress, isAudioPlaying, transitDepthFraction]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const handleSelectPreset = (preset) => {
    setPlanetRadius(preset.planetRadiusEarth);
    setSelectedStarId(preset.starPresetId);
  };

  // Geometry for SVG diagram
  const planetR = Math.max(3, Math.min(22, (planetRadius / 10) * 12));

  return (
    <div className="tess-wrap" ref={activityRef}>
      <p className="mission-reference-note">{isUk ? "Навчальна модель: глибина транзиту ΔF ≈ (Rp/R⋆)². Не є спостереженням TESS. Необов’язковий звук ілюструє модельне затемнення зі штучно посиленим ефектом." : "Educational model: transit depth ΔF ≈ (Rp/R⋆)². This is not a TESS observation. Optional audio illustrates the modelled dimming with an artificially amplified effect."}</p>
      {/* Header */}
      <div className="tess-section-head mission-section-head">
        <div className="tess-badge tess-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="tess-dot pulse accent" />
          <span>{missionText(isUk ? "ТРАНЗИТНА ФОТОМЕТРІЯ // РОЗДІЛ 02" : "TRANSIT PHOTOMETRY // SECTION 02", isUk)}</span>
        </div>
        <h2 className="tess-section-title mission-section-title">
          {missionText(isUk ? "Аналізатор Кривих Блиску та Пошук Екзопланет" : "Light Curve Transit Simulator & Exoplanet Detection", isUk)}
        </h2>
        <p className="tess-section-sub mission-section-description">
          {missionText(isUk
            ? "Коли екзопланета проходить перед диском своєї зорі, вона затуляє мікроскопічну частку зоряного світла. TESS безперервно вимірює яскравість понад 200 000 зір кожні 20 секунд, реєструючи спад потоку світла з точністю до десятитисячних часток відсотка."
            : "As an exoplanet transits across the face of its host star, it blocks a minuscule fraction of starlight. TESS monitors over 200,000 bright stars every 20 seconds, detecting dips in photometric flux down to parts-per-million precision.", isUk)}
        </p>
      </div>

      {/* Main Interactive Light Curve Simulator Panel */}
      <div className="tess-glass-panel mission-panel" style={{ padding: 24, marginBottom: 20 }}>
        {/* Presets Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 20,
            borderBottom: "1px solid var(--border)",
            paddingBottom: 16,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", alignSelf: "center", marginRight: 4 }}>
              {missionText(isUk ? "Пресети TESS:" : "TESS Discoveries:", isUk)}
            </span>
            {DISCOVERY_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`tess-preset-btn ${planetRadius === p.planetRadiusEarth && selectedStarId === p.starPresetId ? "active" : ""}`}
                onClick={() => handleSelectPreset(p)}
              >
                <span>{missionText(p.name, isUk)}</span>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              className="tess-preset-btn"
              onClick={() => setIsAnimating(!isAnimating)}
            >
              {missionText(isAnimating ? (isUk ? "⏸ Пауза" : "⏸ Pause") : (isUk ? "▶ Пуск" : "▶ Resume"), isUk)}
            </button>
            <button
              type="button"
              className="tess-btn-secondary mission-btn-secondary"
              onClick={() => (isAudioPlaying ? stopAudio() : startAudio())}
              style={{ fontSize: 11.5, padding: "7px 14px" }}
            >
              <span>{missionText(isAudioPlaying ? (isUk ? "⏹ Вимкнути звук" : "⏹ Mute Audio") : (isUk ? "🔊 Соніфікація транзиту" : "🔊 Sound Transit"), isUk)}</span>
            </button>
          </div>
        </div>

        {/* Visualizer: Top Transit View + Bottom Light Curve */}
        <div
          style={{
            background: "#080914",
            borderRadius: 12,
            border: "1px solid rgba(255, 255, 255, 0.06)",
            padding: "20px 16px",
            marginBottom: 20,
          }}
        >
          <svg viewBox="0 0 940 380" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor={star.color} />
                <stop offset="100%" stopColor={star.color} stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lightCurveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* TOP HALF: STAR & TRANSITING PLANET VIEW */}
            <text x="40" y="30" fill="var(--text-dim)" fontSize="11" fontFamily="monospace">
              {missionText(isUk ? "// ОПТИЧНЕ ПОЛЕ TESS: ДИСК ЗОРІ ТА ПЛАНЕТАРНИЙ ТРАНЗИТ" : "// TESS OPTICAL FIELD: STELLAR DISC & PLANETARY TRANSIT", isUk)}
            </text>

            {/* Stellar Disc */}
            <circle cx="470" cy="110" r="100" fill="url(#starGlow)" opacity="0.3" />
            <circle cx="470" cy="110" r="75" fill={star.color} />
            <circle cx="470" cy="110" r="75" fill="url(#starGlow)" />

            {/* Orbit Trajectory Line */}
            <line x1="80" y1="110" x2="860" y2="110" stroke="rgba(255, 255, 255, 0.15)" strokeDasharray="5 5" strokeWidth="1" />

            {/* Planet Disc */}
            {(() => {
              const cx = 100 + transitProgress * 740;
              const isOverStar = cx >= 395 && cx <= 545;
              return (
                <g>
                  <circle
                    cx={cx}
                    cy="110"
                    r={planetR}
                    fill="#090a14"
                    stroke={isOverStar ? "var(--tess-accent)" : "rgba(255,255,255,0.4)"}
                    strokeWidth={isOverStar ? "2" : "1"}
                  />
                  {isOverStar && (
                    <circle cx={cx} cy="110" r={planetR + 4} fill="none" stroke="var(--tess-accent)" strokeWidth="1" opacity="0.6" />
                  )}
                  <text x={cx} y={110 - planetR - 8} fill={isOverStar ? "var(--tess-accent)" : "rgba(255,255,255,0.6)"} fontSize="10" fontFamily="monospace" textAnchor="middle">
                    {missionText(planetRadius, isUk)} R⊕
                  </text>
                </g>
              );
            })()}

            {/* DIVIDER */}
            <line x1="40" y1="210" x2="900" y2="210" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

            {/* BOTTOM HALF: PHOTOMETRIC LIGHT CURVE PLOT */}
            <text x="40" y="235" fill="var(--text-dim)" fontSize="11" fontFamily="monospace">
              {missionText(isUk ? "// ФОТОМЕТРИЧНА КРИВА БЛИСКУ (НОРМОВАНИЙ ПОТІК F / F0)" : "// PHOTOMETRIC LIGHT CURVE (NORMALIZED FLUX F / F0)", isUk)}
            </text>

            {/* Y-Axis scale labels */}
            <text x="75" y="260" fill="var(--text-dim)" fontSize="9.5" fontFamily="monospace" textAnchor="end">1.000</text>
            <text x="75" y="325" fill="var(--tess-accent)" fontSize="9.5" fontFamily="monospace" textAnchor="end">{missionText((1.0 - transitDepthFraction).toFixed(4), isUk)}</text>
            <line x1="85" y1="258" x2="880" y2="258" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="85" y1="322" x2="880" y2="322" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Light Curve Path:
                Flat from x=85 to x=360, dips to (470, 322), returns at x=580, flat to x=880 */}
            <path
              d="M 85 258 L 360 258 Q 410 258 430 322 L 510 322 Q 530 258 580 258 L 880 258"
              fill="none"
              stroke="var(--tess-accent)"
              strokeWidth="2.5"
            />
            {/* Fill under the dip */}
            <path
              d="M 360 258 Q 410 258 430 322 L 510 322 Q 530 258 580 258 Z"
              fill="url(#lightCurveGrad)"
            />

            {/* Current Photometric Data Scanner Marker */}
            {(() => {
              const markerX = 85 + transitProgress * 795;
              let markerY = 258;
              if (transitProgress >= 0.35 && transitProgress <= 0.65) {
                const p = (transitProgress - 0.35) / 0.3;
                markerY = 258 + Math.sin(p * Math.PI) * 64;
              }
              return (
                <g>
                  <line x1={markerX} y1="240" x2={markerX} y2="350" stroke="rgba(6, 182, 212, 0.5)" strokeWidth="1.5" />
                  <circle cx={markerX} cy={markerY} r="5" fill="#06b6d4" />
                  <circle cx={markerX} cy={markerY} r="9" fill="none" stroke="#06b6d4" strokeWidth="1.2" opacity="0.7" />
                </g>
              );
            })()}

            {/* Annotation for Transit Depth */}
            <text x="470" y="348" fill="var(--tess-gold)" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {missionText(isUk ? `Глибина транзиту ΔF = ${transitDepthPercent}% (${transitDepthPpm} ppm)` : `Transit Depth ΔF = ${transitDepthPercent}% (${transitDepthPpm} ppm)`, isUk)}
            </text>
          </svg>
        </div>

        {/* Real-time Slider Controls */}
        <div className="mission-grid"
          style={{
            display: "grid",
            "--mission-columns": "1fr 1fr",
            gap: 20,
            marginBottom: 20,
            borderBottom: "1px solid var(--border)",
            paddingBottom: 20,
          }}
        >
          {/* Planet Radius Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontFamily: "var(--font-mono)", marginBottom: 6 }}>
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Радіус планети (Rp):" : "Planet Radius (Rp):", isUk)}</span>
              <strong style={{ color: "var(--tess-accent)" }}>{missionText(planetRadius, isUk)} R⊕</strong>
            </div>
            <input aria-label={isUk ? "Радіус планети" : "Planet radius"}
              id="planetRadiusSlider"
              type="range"
              min="0.5"
              max="16.0"
              step="0.1"
              value={planetRadius}
              onChange={(e) => setPlanetRadius(parseFloat(e.target.value))}
              style={{ width: "100%", accentColor: "var(--tess-accent)" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 4 }}>
              <span>{missionText("0.5 R⊕ (Марс)", isUk)}</span>
              <span>{missionText("1.0 R⊕ (Земля)", isUk)}</span>
              <span>{missionText("3.9 R⊕ (Нептун)", isUk)}</span>
              <span>{missionText("11.2 R⊕ (Юпітер)", isUk)}</span>
            </div>
          </div>

          {/* Star Type Selector */}
          <div>
            <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 8 }}>
              {missionText(isUk ? "Спектральний тип зорі:" : "Host Star Spectral Class:", isUk)}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {STAR_PRESETS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`tess-preset-btn ${selectedStarId === s.id ? "active" : ""}`}
                  onClick={() => setSelectedStarId(s.id)}
                >
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, display: "inline-block", marginRight: 6 }} />
                  <span>{missionText(isUk ? s.nameUk : s.nameEn, isUk)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Real-time Math & Physical Metrics */}
        <div className="mission-grid"
          style={{
            display: "grid",
            "--mission-columns": "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Глибина затемнення ΔF" : "Transit Depth ΔF", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--tess-accent)", marginTop: 4 }}>
              {missionText(transitDepthPercent, isUk)}% <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>({missionText(transitDepthPpm, isUk)} ppm)</span>
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              ΔF = (Rp / R*)²
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Фотометрична точність TESS" : "TESS Precision", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--tess-cyan)", marginTop: 4 }}>
              &lt; 50 ppm
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "Фіксує спад світла на 0.005%" : "Detects 0.005% flux drop", isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Каденс спостереження" : "Cadence Rate", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--tess-gold)", marginTop: 4 }}>{missionText("20 сек / 2 хв", isUk)}</div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "200 000 цільових зір" : "200,000 priority target stars", isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Метод відкриття" : "Detection Mode", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--tess-violet)", marginTop: 4 }}>
              {missionText(isUk ? "Транзитний фотометр" : "Transit Photometer", isUk)}
            </div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2 }}>
              {missionText(isUk ? "Спектр 600 - 1000 нм" : "600 - 1000 nm Bandpass", isUk)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
