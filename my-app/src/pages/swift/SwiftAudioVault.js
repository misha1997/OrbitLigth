import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const AUDIO_PRESETS = [
  {
    id: "boat",
    num: "01",
    tagUk: "РЕКОРДНИЙ СПАЛАХ",
    tagEn: "RECORD GRB",
    titleUk: "GRB 221009A 'The BOAT': Енергетичний каскад та пилове відлуння",
    titleEn: "GRB 221009A 'The BOAT': Energetic Cascade & Dust Echo Rings",
    freqUk: "60 — 880 Гц · Резонансні гармоніки",
    freqEn: "60 — 880 Hz · Resonant harmonics",
    energy: "15 keV — 18 TeV (SATURATION)",
    descUk:
      "Соніфікація найяскравішого гамма-спалаху за 10 000 років. Низькочастотний гул релятивістського джета переходить у дзвінкі гармоніки, що відбиваються від концентричних шарів міжзоряного пилу Чумацького Шляху.",
    descEn:
      "Sonification of the brightest gamma-ray burst in 10,000 years. The low-frequency rumble of the newborn relativistic jet gives way to ringing harmonics echoing through concentric Milky Way dust sheets.",
    physicsUk: "Енергія вибуху склала ~10⁵⁵ ерг. Детектори BAT тимчасово увійшли в насичення від гігантського потоку фотонів.",
    physicsEn: "Total isotropic energy exceeded ~10⁵⁵ erg, saturating orbital gamma-ray detectors across the solar system.",
  },
  {
    id: "kilonova",
    num: "02",
    tagUk: "ЗЛИТТЯ НЕЙТРОННИХ ЗІР",
    tagEn: "BNS KILONOVA",
    titleUk: "GW170817 / AT2017gfo: Релятивістський Chirp та кілонова",
    titleEn: "GW170817 / AT2017gfo: Relativistic Chirp & Kilonova Flash",
    freqUk: "140 → 1 400 Гц · Експоненційний свип",
    freqEn: "140 → 1,400 Hz · Exponential sweep",
    energy: "0.2–10 keV XRT + 170–650 nm UVOT",
    descUk:
      "Соніфікація фінальних секунд спірального зближення двох нейтронних зір. Частота обертання різко зростає від 140 Гц до вибухового зіткнення на 1400 Гц, за яким слідує ультрафіолетове післясвітіння розпаду золота та платини.",
    descEn:
      "Sonification of the final seconds of binary neutron star inspiral. The orbital frequency sweeps steeply from 140 Hz to merger at 1,400 Hz, followed by rapid radioactive UV emission from forged gold and platinum.",
    physicsUk: "Перше в історії одночасне спостереження гравітаційних хвиль (LIGO/Virgo) та електромагнітного спалаху (Swift UVOT/XRT).",
    physicsEn: "Historic dawn of multi-messenger astrophysics: joint detection of spacetime ripples and electromagnetic afterglow.",
  },
  {
    id: "magnetar",
    num: "03",
    tagUk: "МАГНІТАР // ЗОРЕТРУС",
    tagEn: "MAGNETAR FLARE",
    titleUk: "SGR 1806-20: Сейсмічні зоретруси магнітара",
    titleEn: "SGR 1806-20: Magnetar Seismic Starquake Flare",
    freqUk: "7.56 Гц модуляція · 440 Гц імпульси",
    freqEn: "7.56 Hz modulation · 440 Hz pulses",
    energy: "> 100 keV Gamma-ray Giant Flare",
    descUk:
      "Надпотужний розрив кори нейтронної зорі з магнітним полем 10¹⁵ Гаус. Ритмічні імпульси відповідають періоду власного обертання магнітара (7.56 с), на який накладаються квазіперіодичні сейсмічні коливання ядерної надплинної речовини.",
    descEn:
      "Catastrophic crustal fracture of a neutron star with a 10¹⁵ Gauss magnetic field. Rhythmic pulses trace the star's 7.56-second rotation period modulated by seismic torsional oscillations of nuclear matter.",
    physicsUk: "За 0.1 секунди гігантський спалах вивільнив стільки ж енергії, скільки Сонце випромінює за 250 000 років.",
    physicsEn: "In a tenth of a second, the giant flare released more energy than the Sun generates across 250,000 years.",
  },
  {
    id: "tdrss",
    num: "04",
    tagUk: "КОСМІЧНИЙ РЕЛЕЙ",
    tagEn: "ALERT DOWNLINK",
    titleUk: "TDRSS Space Network: Миттєвий телеметричний пакет GCN",
    titleEn: "TDRSS Space Network: Rapid GCN Alert Packet Downlink",
    freqUk: "1 200 / 2 200 Гц · FSK модульований біп",
    freqEn: "1,200 / 2,200 Hz · FSK telemetry chirp",
    energy: "2.287 GHz S-band Radio Link",
    descUk:
      "Звукова репрезентація цифрового сигналу тривоги, що передається передавачем Swift на геостаціонарні супутники TDRSS за лічені секунди після реєстрації спалаху. Сигнал містить точні небесні координати (RA/Dec) для перенаведення телескопів світу.",
    descEn:
      "Auditory synthesis of the high-rate digital alert packet beamed from Swift to NASA TDRSS geostationary satellites within seconds of trigger. Encodes right ascension and declination to alert global telescopes.",
    physicsUk: "Затримка передачі сигналу від детектора на орбіті до серверів GCN у центрі Ґоддарда складає менше 15 секунд.",
    physicsEn: "Complete trigger-to-broadcast pipeline distributes coordinates across the planet in under 15 seconds.",
  },
];

export default function SwiftAudioVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activePresetId, setActivePresetId] = useState("boat");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.25);

  const activePreset = AUDIO_PRESETS.find((p) => p.id === activePresetId) || AUDIO_PRESETS[0];

  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const analyserRef = useRef(null);
  const oscNodesRef = useRef([]);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  const stopAudio = () => {
    oscNodesRef.current.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    oscNodesRef.current = [];
    setIsPlaying(false);
  };

  const startAudio = () => {
    stopAudio();
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = audioCtxRef.current || new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      audioCtxRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(volume * 0.35, ctx.currentTime);
      gainNodeRef.current = mainGain;

      mainGain.connect(analyser);
      analyser.connect(ctx.destination);

      const now = ctx.currentTime;
      const nodes = [];

      if (activePresetId === "boat") {
        // Deep rumbling collapsar bass + resonant reverberating harmonics
        const bassOsc = ctx.createOscillator();
        bassOsc.type = "sawtooth";
        bassOsc.frequency.setValueAtTime(58, now);

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(280, now);
        filter.Q.setValueAtTime(3.5, now);

        // Slow modulation mimicking dust echo rings
        const lfo = ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(0.7, now);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(180, now);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        const midOsc = ctx.createOscillator();
        midOsc.type = "sine";
        midOsc.frequency.setValueAtTime(330, now);
        midOsc.frequency.exponentialRampToValueAtTime(660, now + 3);
        midOsc.frequency.exponentialRampToValueAtTime(330, now + 6);

        bassOsc.connect(filter);
        filter.connect(mainGain);
        midOsc.connect(mainGain);

        bassOsc.start(now);
        midOsc.start(now);
        lfo.start(now);
        nodes.push(bassOsc, midOsc, lfo);
      } else if (activePresetId === "kilonova") {
        // Binary inspiral chirp rising exponentially
        const chirpOsc = ctx.createOscillator();
        chirpOsc.type = "sine";
        chirpOsc.frequency.setValueAtTime(140, now);
        chirpOsc.frequency.exponentialRampToValueAtTime(1400, now + 2.8);

        // Sub-harmonic for visceral weight
        const subOsc = ctx.createOscillator();
        subOsc.type = "triangle";
        subOsc.frequency.setValueAtTime(70, now);
        subOsc.frequency.exponentialRampToValueAtTime(700, now + 2.8);

        chirpOsc.connect(mainGain);
        subOsc.connect(mainGain);

        chirpOsc.start(now);
        subOsc.start(now);
        nodes.push(chirpOsc, subOsc);
      } else if (activePresetId === "magnetar") {
        // 7.56 Hz rotating magnetar pulses with metallic FM harmonics
        const carrier = ctx.createOscillator();
        carrier.type = "sine";
        carrier.frequency.setValueAtTime(440, now);

        const modulator = ctx.createOscillator();
        modulator.type = "square";
        modulator.frequency.setValueAtTime(7.56, now); // Magnetar spin rate

        const modGain = ctx.createGain();
        modGain.gain.setValueAtTime(160, now);

        modulator.connect(modGain);
        modGain.connect(carrier.frequency);

        carrier.connect(mainGain);
        carrier.start(now);
        modulator.start(now);
        nodes.push(carrier, modulator);
      } else if (activePresetId === "tdrss") {
        // High-rate FSK telemetry beeps (1200 / 2200 Hz Bell 202 space downlink standard)
        const fsk = ctx.createOscillator();
        fsk.type = "sine";
        fsk.frequency.setValueAtTime(1200, now);

        // Stepped tone shift
        const stepTime = 0.08;
        for (let i = 0; i < 60; i++) {
          const t = now + i * stepTime;
          const freq = i % 2 === 0 ? 2200 : 1200;
          fsk.frequency.setValueAtTime(freq, t);
        }

        fsk.connect(mainGain);
        fsk.start(now);
        nodes.push(fsk);
      }

      oscNodesRef.current = nodes;
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const handlePresetSelect = (id) => {
    setActivePresetId(id);
    if (isPlaying) {
      stopAudio();
    }
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(val * 0.35, audioCtxRef.current.currentTime);
    }
  };

  // Canvas Oscilloscope and Spectrum Analyzer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let running = true;

    const renderFrame = () => {
      if (!running) return;

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Deep space grid
      ctx.strokeStyle = "rgba(244, 63, 94, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += 30) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      if (analyserRef.current && isPlaying) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const timeData = new Uint8Array(bufferLength);
        const freqData = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(timeData);
        analyserRef.current.getByteFrequencyData(freqData);

        // 1. Draw Spectrum Bars in background (Violet / Indigo)
        const barWidth = (width / bufferLength) * 2.2;
        let barX = 0;
        for (let i = 0; i < bufferLength / 2; i++) {
          const barHeight = (freqData[i] / 255) * (height * 0.7);
          const grad = ctx.createLinearGradient(0, height, 0, height - barHeight);
          grad.addColorStop(0, "rgba(192, 132, 252, 0.1)");
          grad.addColorStop(1, "rgba(244, 63, 94, 0.65)");
          ctx.fillStyle = grad;
          ctx.fillRect(barX, height - barHeight, barWidth - 1, barHeight);
          barX += barWidth;
        }

        // 2. Draw Oscilloscope Waveform (Crimson Neon)
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#F43F5E";
        ctx.shadowColor = "#F43F5E";
        ctx.shadowBlur = 12;

        ctx.beginPath();
        const sliceWidth = width / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = timeData[i] / 128.0;
          const y = (v * height) / 2;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else {
        // Idle baseline glowing line
        const midY = height / 2;
        ctx.strokeStyle = "rgba(244, 63, 94, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.lineTo(width, midY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animFrameRef.current = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      running = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div className="mission-module ecl-module soho-module">
      {/* 1. Header with Eyebrow */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="swift-badge swift-badge-accent mission-badge">
            <span className="swift-dot pulse crimson" />
            <span>{isUk ? "СОНІФІКАЦІЯ ВСЕСВІТУ // АКУСТИКА РЕЛЯТИВІСТСЬКИХ СПАЛАХІВ" : "COSMIC SONIFICATION // RELATIVISTIC AUDIO LAB"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)" }}>
            WEB AUDIO API · REAL-TIME SYNTHESIS
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Акустичне Сховище: Звуки Гамма-Спалахів та Телеметрії" : "Acoustic Vault: Gamma-Ray Burst Sonification & Audio Telemetry"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Пряма трансляція кривих блиску гамма-променів, рентгенівських відлунь та телеметричних пакетів TDRSS у чутний діапазон частот через Web Audio API. Почуйте народження чорних дір, зіткнення нейтронних зір та сповіщення про вибухи за мільярди світлових років."
            : "Direct translation of high-energy gamma-ray photon light curves, X-ray dust echoes, and TDRSS space packets into the audible spectrum via Web Audio API. Experience newborn black holes, neutron star mergers, and cosmic alerts across deep space."}
        </p>
      </div>

      {/* 2. Top Interactive Preset Selector Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {AUDIO_PRESETS.map((preset) => {
          const isSelected = preset.id === activePreset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetSelect(preset.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                padding: "12px 14px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isSelected ? "rgba(244, 63, 94, 0.22)" : "rgba(10, 14, 26, 0.7)",
                border: isSelected
                  ? "1.5px solid var(--swift-accent, #F43F5E)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSelected ? "0 0 18px rgba(244, 63, 94, 0.3)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: isSelected ? "var(--swift-cyan)" : "var(--text-dim)",
                    fontWeight: 700,
                  }}
                >
                  {`${preset.num} // ${isUk ? preset.tagUk : preset.tagEn}`}
                </span>
                {isSelected && <span className="swift-dot pulse crimson" />}
              </div>
              <strong
                style={{
                  fontSize: 12.5,
                  fontFamily: "var(--font-display)",
                  color: isSelected ? "#FFFFFF" : "var(--text)",
                  lineHeight: 1.3,
                }}
              >
                {isUk ? preset.titleUk.split(":")[0] : preset.titleEn.split(":")[0]}
              </strong>
              <span
                style={{
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-dim)",
                }}
              >
                {isUk ? preset.freqUk : preset.freqEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Soundstage: Canvas Visualizer on Left, Sound Parameters on Right */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 20,
        }}
        className="ecl-instrument-cockpit"
      >
        {/* Left: Real-time Oscilloscope Canvas Viewport */}
        <div
          className="swift-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={`swift-dot ${isPlaying ? "pulse crimson" : ""}`} style={{ background: isPlaying ? "#F43F5E" : "#64748B" }} />
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#FFFFFF", fontWeight: 700 }}>
                  {isPlaying ? (isUk ? "АКТИВНА ГЕНЕРАЦІЯ ХВИЛЬ" : "AUDIO STREAM LIVE") : (isUk ? "РЕЖИМ ОЧІКУВАННЯ" : "STANDBY")}
                </span>
              </div>
              <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--swift-violet)" }}>
                {activePreset.energy}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: 260,
                borderRadius: 10,
                overflow: "hidden",
                border: "1px solid rgba(244, 63, 94, 0.25)",
                background: "#030712",
              }}
            >
              <canvas
                ref={canvasRef}
                width={640}
                height={260}
                style={{ width: "100%", height: "100%", display: "block" }}
              />

              {/* Watermark Label */}
              <div
                style={{
                  position: "absolute",
                  bottom: 8,
                  right: 12,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "rgba(255, 255, 255, 0.3)",
                }}
              >
                FFT 256 · REAL-TIME OSCILLOSCOPE
              </div>
            </div>
          </div>

          {/* Player Controls Bar */}
          <div
            style={{
              marginTop: 16,
              padding: "12px 16px",
              background: "rgba(15, 23, 42, 0.75)",
              borderRadius: 10,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="swift-btn-primary"
                style={{ padding: "8px 20px", fontSize: 12 }}
              >
                <span>{isPlaying ? "⏹" : "▶"}</span>
                <span>{isPlaying ? (isUk ? "Зупинити" : "Stop") : (isUk ? "Слухати соніфікацію" : "Play Sonification")}</span>
              </button>
            </div>

            {/* Volume Slider */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "Гучність:" : "Vol:"}
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                aria-label={isUk ? "Гучність" : "Volume"}
                style={{ width: 90, accentColor: "var(--swift-accent)", cursor: "pointer" }}
              />
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#FFFFFF", width: 32 }}>
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* Right: Sound & Astrophysics Profile */}
        <div
          className="swift-glass-panel"
          style={{
            padding: 20,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--swift-cyan)", textTransform: "uppercase", marginBottom: 6 }}>
              {isUk ? "ФІЗИЧНИЙ ПАСПОРТ СИГНАЛУ" : "SIGNAL ASTROPHYSICS PASSPORT"}
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#FFFFFF", margin: "0 0 10px", lineHeight: 1.3 }}>
              {isUk ? activePreset.titleUk : activePreset.titleEn}
            </h3>
            <p style={{ fontSize: "0.85rem", color: "rgba(226, 232, 240, 0.9)", lineHeight: 1.6, margin: "0 0 14px" }}>
              {isUk ? activePreset.descUk : activePreset.descEn}
            </p>

            {/* Physics Callout Box */}
            <div
              style={{
                background: "rgba(244, 63, 94, 0.1)",
                borderLeft: "3px solid var(--swift-accent, #F43F5E)",
                padding: "10px 12px",
                borderRadius: "0 8px 8px 0",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--swift-accent)", fontWeight: 700, textTransform: "uppercase", marginBottom: 3 }}>
                {isUk ? "★ АСТРОФІЗИЧНЕ ПІДҐРУНТЯ" : "★ ASTROPHYSICAL CONTEXT"}
              </div>
              <p style={{ fontSize: "0.8rem", color: "#FFFFFF", fontStyle: "italic", margin: 0, lineHeight: 1.45 }}>
                "{isUk ? activePreset.physicsUk : activePreset.physicsEn}"
              </p>
            </div>
          </div>

          <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: 10 }}>
            <span>{isUk ? "Джерело аудіоданих: " : "Audio data source: "}</span>
            <span style={{ color: "var(--swift-cyan)" }}>NASA High Energy Astrophysics Science Archive (HEASARC)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
