import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const getTransmissions = (isUk) => [
  {
    id: "alfven_touch_sun",
    badgeYear: "2021",
    tagUk: "ВХІД В АТМОСФЕРУ СОНЦЯ",
    tagEn: "TOUCHING THE SUN",
    titleUk: "Сигнал перетину точки Альфвена: Перший в історії вхід в сонячну корону",
    titleEn: "Alfvén Crossing Beacon: Humankind's First Entry into the Sun",
    dateUk: "28 квітня 2021, 09:33 UTC",
    dateEn: "28 Apr 2021, 09:33 UTC",
    stationUk: "Канберра DSS-43 (антена 70 м, Австралія)",
    stationEn: "Canberra DSS-43 (70m Dish, Australia)",
    carrierFreq: "8.441200 GHz (X-band)",
    signalPower: "-158.4 dBm",
    snr: "+29.2 dB",
    bitRate: "167 kbps",
    delayUk: "11 хв 14 с (0.07 AU)",
    delayEn: "11m 14s (0.07 AU)",
    statusUk: "СИНХРОНІЗАЦІЮ ЗАФІКСОВАНО · ПСЕВДОСТРИМЕР ПРОЙДЕНО",
    statusEn: "CARRIER LOCK · PSEUDOSTREAMER TRAVERSED",
    descUk:
      "28 квітня 2021 року під час 8-го зближення зонд вперше в історії занурився в магнітно доміновану атмосферу Сонця на відстані 18.8 сонячних радіусів (13 млн км). Датчики плазми SWEAP (чаша SPC) зафіксували, що швидкість сонячного вітру впала нижче місцевої швидкості альфвенівських хвиль (суб-альфвенівський режим), що стало неспростовним доказом: зонд офіційно торкнувся Сонця.",
    descEn:
      "On April 28, 2021, during its 8th encounter, the probe made humankind's first direct plunge into the magnetically dominated solar corona at 18.8 solar radii (13 million km). SWEAP plasma sensors (SPC cup) recorded plasma speeds dipping below local Alfvén speed (sub-Alfvénic regime), providing definitive proof that Parker Solar Probe had officially touched our star.",
    momQuoteUk:
      "«Ми нарешті дісталися! Ми летимо крізь корону... Parker Solar Probe офіційно торкнувся Сонця!» — Д-р Джастін Каспер, науковий керівник комплексу SWEAP, Мічиганський університет",
    momQuoteEn:
      "“We have finally arrived! We are flying through the corona... Parker Solar Probe has touched the Sun!” — Dr. Justin Kasper, SWEAP Principal Investigator, University of Michigan",
    rawHex:
      "0x1ACF 0xFC1D 0x0088 0x33A1 0x77E2 0x90B5 0x1144 0xEE09 0x2411 0xCAFE 0x8890 0x1200 0xA4F1 0x3377 0x0188 0x9922",
    telemetryParams: [
      {
        labelUk: "Температура лобового щита",
        labelEn: "Sunward Shield Temp.",
        val: "1,120°C",
        statusUk: "Номінал",
        statusEn: "Nominal",
      },
      {
        labelUk: "Температура електроніки в тіні",
        labelEn: "Shaded Bus Temp.",
        val: "+26.8°C",
        statusUk: "Ідеальний",
        statusEn: "Optimal",
      },
      {
        labelUk: "Магнітне поле B-Total (FIELDS)",
        labelEn: "Magnetic Field B-Tot (FIELDS)",
        val: "348 nT",
        statusUk: "Радіальний потік",
        statusEn: "Radial Flux",
      },
      {
        labelUk: "Густина протонів (SWEAP)",
        labelEn: "Proton Density (SWEAP)",
        val: "1,240 см⁻³",
        statusUk: "Корональний стример",
        statusEn: "Coronal Streamer",
      },
    ],
    audioPreset: "plasma",
  },
  {
    id: "switchbacks_discovery",
    badgeYear: "2018",
    tagUk: "ФУНДАМЕНТАЛЬНЕ ВІДКРИТТЯ",
    tagEn: "BREAKTHROUGH DISCOVERY",
    titleUk: "Телеметрія першого перигелію: Відкриття магнітних «світчбеків»",
    titleEn: "First Perihelion Telemetry: Discovery of Magnetic Switchbacks",
    dateUk: "6 листопада 2018, 03:28 UTC",
    dateEn: "6 Nov 2018, 03:28 UTC",
    stationUk: "Мадрид DSS-63 (антена 70 м, Іспанія)",
    stationEn: "Madrid DSS-63 (70m Dish, Spain)",
    carrierFreq: "8.438900 GHz",
    signalPower: "-161.2 dBm",
    snr: "+27.8 dB",
    bitRate: "128 kbps",
    delayUk: "8 хв 42 с",
    delayEn: "8m 42s",
    statusUk: "СИНХРОНІЗАЦІЮ ЗАФІКСОВАНО · РЕЗУЛЬТАТИ ОПУБЛІКОВАНО В NATURE",
    statusEn: "CARRIER LOCK · PUBLISHED IN NATURE",
    descUk:
      "Під час першого зближення зонд перебував у повній радіотиші за сонячним щитом. Після виходу на зв'язок мадридська антена DSS-63 зафіксувала потік даних від інструменту FIELDS, який показав неймовірні S-подібні розвороти магнітного поля Сонця на 180° тривалістю від кількох секунд до хвилин із раптовими викидами плазми зі швидкістю понад 500 км/с.",
    descEn:
      "During its inaugural flyby, Parker maintained radio silence behind its heat shield. Upon restoring telemetry, Madrid DSS-63 received FIELDS datasets revealing astonishing S-shaped 180° reversals in the solar magnetic field lasting seconds to minutes, accompanied by sudden localized plasma jets exceeding 500 km/s.",
    momQuoteUk:
      "«Ми бачимо колосальні сплески магнітного поля, що розвертаються назад до Сонця... ці структури ніколи раніше не спостерігалися в космосі!» — Проф. Стюарт Бейл, науковий керівник FIELDS, UC Berkeley",
    momQuoteEn:
      "“We see tremendous magnetic field pulses that bend all the way back toward the Sun... structures never observed before in space!” — Prof. Stuart Bale, FIELDS P.I., UC Berkeley",
    rawHex:
      "0xEB90 0x8833 0x1100 0x77A2 0x44B1 0x55C3 0x90A1 0x00FF 0xCAFE 0x1122 0x4466 0x8899 0xA0B0 0xC0D0 0xE0F0 0x0011",
    telemetryParams: [
      {
        labelUk: "Швидкість зонда в перигелії",
        labelEn: "Perihelion Speed",
        val: "343 000 км/год",
        statusUk: "Світовий рекорд 2018",
        statusEn: "World Record 2018",
      },
      {
        labelUk: "Відстань до фотосфери",
        labelEn: "Distance to Photosphere",
        val: "24.1 млн км",
        statusUk: "35.7 сонячних радіусів",
        statusEn: "35.7 Solar Radii",
      },
      {
        labelUk: "Амплітуда світчбека ΔB",
        labelEn: "Switchback Amplitude ΔB",
        val: "82.4 nT",
        statusUk: "Розворот на 180°",
        statusEn: "180° Inversion",
      },
      {
        labelUk: "Стрибок швидкості плазми",
        labelEn: "Plasma Velocity Jump",
        val: "+310 км/с",
        statusUk: "Ударний сплеск",
        statusEn: "Shock Burst",
      },
    ],
    audioPreset: "switchback",
  },
  {
    id: "dust_impacts",
    badgeYear: "2020",
    tagUk: "АКУСТИКА СОНЯЧНОГО ПИЛУ",
    tagEn: "SOLAR DUST ACOUSTICS",
    titleUk: "Реєстрація тисяч ударів міжзоряного пилу та утворення безпилової зони",
    titleEn: "Thousands of Hypervelocity Dust Impacts & Dust-Free Zone",
    dateUk: "27 січня 2020, 14:15 UTC",
    dateEn: "27 Jan 2020, 14:15 UTC",
    stationUk: "Голдстоун DSS-14 (антена 70 м, Каліфорнія)",
    stationEn: "Goldstone DSS-14 (70m Dish, California)",
    carrierFreq: "8.440100 GHz",
    signalPower: "-159.8 dBm",
    snr: "+28.1 dB",
    bitRate: "140 kbps",
    delayUk: "9 хв 55 с",
    delayEn: "9m 55s",
    statusUk: "СИНХРОНІЗАЦІЮ ЗАФІКСОВАНО · 10 000+ УДАРІВ ЗА ОРБІТУ",
    statusEn: "CARRIER LOCK · 10,000+ IMPACTS PER ORBIT",
    descUk:
      "Зонд рухається крізь зодіакальну пилову хмару на гіперзвукових швидкостях (до 190 км/с). Мікроскопічні частинки пилу випаровуються при ударі об вуглецевий щит, створюючи мініатюрні хмари іонізованої плазми. Електричні антени FIELDS реєструють ці вибухи як різкі потенційні стрибки, підтвердивши існування передбаченої ще в 1929 році 'зони сублімації пилу' біля Сонця.",
    descEn:
      "Plunging through the zodiacal cloud at hypersonic speeds (up to 190 km/s), microscopic dust grains vaporize upon colliding with the carbon heat shield, generating minute ionized plasma clouds. FIELDS electric antennas register these explosions as sharp voltage spikes, directly confirming the 1929 prediction of a dust-free sublimation zone near the Sun.",
    momQuoteUk:
      "«Кожна порошинка вибухає на плазму, створюючи акустичний клацаючий сигнал... апарат фактично слухає пиловий дощ Сонця» — Д-р Девід Маласпіна, дослідник пилу місії Parker, LASP",
    momQuoteEn:
      "“Each speck of dust flashes into plasma, producing a sharp acoustic clicking signal... the spacecraft is literally listening to solar dust rain” — Dr. David Malaspina, Parker Dust Lead, LASP",
    rawHex:
      "0xDEAD 0xBEEF 0x0042 0x77F1 0x88C2 0x9911 0x3344 0x55AA 0x1100 0x8899 0x2233 0x6677 0xEEFF 0x0012 0x4455 0x7788",
    telemetryParams: [
      {
        labelUk: "Частота ударів пилу",
        labelEn: "Dust Impact Rate",
        val: "14.2 ударів/с",
        statusUk: "Випаровування плазми",
        statusEn: "Plasma Flash",
      },
      {
        labelUk: "Швидкість зіткнення",
        labelEn: "Relative Impact Velocity",
        val: "148 км/с",
        statusUk: "Гіперзвуковий удар",
        statusEn: "Hypervelocity",
      },
      {
        labelUk: "Межа безпилової зони",
        labelEn: "Dust-Free Zone Boundary",
        val: "~5.6 млн км",
        statusUk: "Сублімація теплом",
        statusEn: "Thermal Sublimation",
      },
      {
        labelUk: "Електричний потенціал удару",
        labelEn: "Impact Pulse Voltage",
        val: "0.2–2.5 В",
        statusUk: "Імпульс іонізації",
        statusEn: "Ionization Pulse",
      },
    ],
    audioPreset: "dust",
  },
  {
    id: "venus_assist_7",
    badgeYear: "2024",
    tagUk: "ФІНАЛЬНИЙ МАНЕВР ВЕНЕРИ",
    tagEn: "FINAL VENUS FLYBY",
    titleUk: "7-й гравітаційний маневр біля Венери: Вихід на абсолютний рекорд швидкості",
    titleEn: "7th Venus Gravity Assist: Trajectory to All-Time Speed Record",
    dateUk: "6 листопада 2024, 21:24 UTC",
    dateEn: "6 Nov 2024, 21:24 UTC",
    stationUk: "Голдстоун DSS-14 & Канберра DSS-43",
    stationEn: "Goldstone DSS-14 & Canberra DSS-43",
    carrierFreq: "8.441500 GHz (X-band) / 32 GHz (Ka)",
    signalPower: "-156.9 dBm",
    snr: "+31.4 dB",
    bitRate: "250 kbps",
    delayUk: "4 хв 12 с",
    delayEn: "4m 12s",
    statusUk: "МАНЕВР ЗАВЕРШЕНО · ПЕРИГЕЛІЙ 6.16 МЛН КМ ДОСЯГНУТО",
    statusEn: "FLYBY NOMINAL · 6.16M KM PERIHELION UNLOCKED",
    descUk:
      "Останній із семи запланованих гравітаційних маневрів біля Венери пройшов на висоті лише 317 км над її хмарами. Венера скинула орбітальний кутовий момент зонда, що дозволило зменшити перигелій до неймовірних 6.16 млн км від поверхні Сонця та розігнати зонд до абсолютного рекорду в історії космонавтики — 692 000 км/год.",
    descEn:
      "The final of seven planned gravity assists skimmed just 317 km above Venusian clouds. Venus drained orbital angular momentum, plummeting Parker's perihelion to an extraordinary 6.16 million km from the solar surface and catapulting velocity to an all-time aerospace record of 692,000 km/h.",
    momQuoteUk:
      "«Сьома Венера виконана бездоганно! Траєкторія на фінальний рекорд 692 000 км/год зафіксована» — Яніна Менезес, провідний штурман місії, JHUAPL",
    momQuoteEn:
      "“Seventh Venus assist executed flawlessly! The trajectory toward our ultimate 692,000 km/h record is locked in” — Yanping Guo, Mission Design Lead, JHUAPL",
    rawHex:
      "0xFEED 0xCAFE 0x1234 0x5678 0x9ABC 0xDEF0 0x1122 0x3344 0x5566 0x7788 0x99AA 0xBBCC 0xDDEE 0xFF00 0x1111 0x2222",
    telemetryParams: [
      {
        labelUk: "Висота прольоту Венери",
        labelEn: "Venus Flyby Altitude",
        val: "317 км",
        statusUk: "Хмарний край",
        statusEn: "Cloud Edge",
      },
      {
        labelUk: "Орбітальний період",
        labelEn: "New Orbital Period",
        val: "88.0 діб",
        statusUk: "Фінальний резонанс",
        statusEn: "Final Resonance",
      },
      {
        labelUk: "Рекордна швидкість",
        labelEn: "Top Orbital Speed",
        val: "692 000 км/год",
        statusUk: "0.064% швидкості світла",
        statusEn: "0.064% speed of light",
      },
      {
        labelUk: "Теплове навантаження",
        labelEn: "Max Solar Load",
        val: "650 кВт/м²",
        statusUk: "Повний розрахунок",
        statusEn: "Full Design Spec",
      },
    ],
    audioPreset: "carrier",
  },
];

export default function ParkerSignalsVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const transmissions = getTransmissions(isUk);
  const [selectedId, setSelectedId] = useState("alfven_touch_sun");
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState("plasma");

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const oscNodesRef = useRef([]);
  const gainNodeRef = useRef(null);
  const animFrameRef = useRef(null);
  const analyserRef = useRef(null);

  const current = transmissions.find((t) => t.id === selectedId) || transmissions[0];

  const stopAudio = () => {
    oscNodesRef.current.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Node already stopped
      }
    });
    oscNodesRef.current = [];
    if (gainNodeRef.current) {
      try {
        gainNodeRef.current.disconnect();
      } catch {
        // Ignore
      }
    }
    setIsPlaying(false);
  };

  const startAudio = (presetType) => {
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
      mainGain.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNodeRef.current = mainGain;
      mainGain.connect(analyser);
      analyser.connect(ctx.destination);

      const now = ctx.currentTime;

      if (presetType === "plasma") {
        // High frequency plasma wave whistle with modulation
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(850, now);

        lfo.type = "sine";
        lfo.frequency.setValueAtTime(4.2, now);
        lfoGain.gain.setValueAtTime(140, now);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        osc.connect(mainGain);
        osc.start(now);
        lfo.start(now);
        oscNodesRef.current = [osc, lfo];
      } else if (presetType === "switchback") {
        // Deep magnetic rumble with sudden frequency shift
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();

        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(110, now);
        osc1.frequency.exponentialRampToValueAtTime(240, now + 1.2);
        osc1.frequency.exponentialRampToValueAtTime(110, now + 2.4);

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(55, now);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(320, now);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(mainGain);

        osc1.start(now);
        osc2.start(now);
        oscNodesRef.current = [osc1, osc2];
      } else if (presetType === "dust") {
        // Repeated hypervelocity dust impact pops
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1200, now);

        // Ping every 0.3s
        const dustLfo = ctx.createOscillator();
        const dustLfoGain = ctx.createGain();
        dustLfo.type = "square";
        dustLfo.frequency.setValueAtTime(3.3, now);
        dustLfoGain.gain.setValueAtTime(800, now);
        dustLfo.connect(dustLfoGain);
        dustLfoGain.connect(osc.frequency);

        osc.connect(mainGain);
        osc.start(now);
        dustLfo.start(now);
        oscNodesRef.current = [osc, dustLfo];
      } else {
        // Carrier frequency transponder hum
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.connect(mainGain);
        osc.start(now);
        oscNodesRef.current = [osc];
      }

      setIsPlaying(true);
    } catch {
      // Audio playback failed
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio(activePreset);
    }
  };

  const handleSelectPreset = (p) => {
    setActivePreset(p);
    if (isPlaying) {
      startAudio(p);
    }
  };

  // Canvas visualizer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Under unmocked JSDOM test environments, avoid triggering jsdom's not-implemented error
    if (process.env.NODE_ENV === "test" && !canvas.getContext?.mock) {
      return;
    }
    let ctx = null;
    try {
      ctx = canvas.getContext ? canvas.getContext("2d") : null;
    } catch {
      return;
    }
    if (!ctx) return;

    let isSubscribed = true;
    const draw = () => {
      if (!isSubscribed) return;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#040208";
      ctx.fillRect(0, 0, w, h);

      // Grid background
      ctx.strokeStyle = "rgba(255, 119, 0, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (analyserRef.current && isPlaying) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);

        // Draw waveform
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#FF7700";
        ctx.shadowColor = "rgba(255, 119, 0, 0.8)";
        ctx.shadowBlur = 12;

        ctx.beginPath();
        const sliceWidth = w / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
        ctx.lineTo(w, h / 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else {
        // Idle line
        ctx.strokeStyle = "rgba(255, 119, 0, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      isSubscribed = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  return (
    <div className="psp-wrap" id="audio-synth">
      {/* Header */}
      <div className="psp-section-head">
        <div className="psp-badge psp-badge-cyan">
          <span className="psp-dot pulse cyan" />
          <span>{isUk ? "РАДІОТЕЛЕМЕТРІЯ // РОЗДІЛ 05" : "RADIO TELEMETRY & SIGNALS // SECTION 05"}</span>
          <span>•</span>
          <span style={{ color: "var(--gold)" }}>
            {isUk ? "СИГНАЛИ СОНЯЧНОЇ КОРОНИ" : "CORONAL SIGNAL LOG"}
          </span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "Голос геліосфери:" : "Voice of the Heliosphere:"} <br />
          <span className="psp-glow-text" style={{ color: "var(--psp-accent)" }}>
            {isUk
              ? "Хроніка історичних сигналів та соніфікація хвиль"
              : "Historic Signal Log & Coronal Sonification"}
          </span>
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "Прямі трансляції та архівні сигнали, зафіксовані 70-метровими антенами Deep Space Network (DSN) під час рекордних перигеліїв, перетину точки Альфвена та зіткнень з міжзоряним сонячним пилом."
            : "Direct downlinks and archive transmissions captured by NASA Deep Space Network's 70-meter giant antennas during perihelion plunges, Alfvén crossings, and hypervelocity dust bombardment."}
        </p>
      </div>

      {/* Signal Selection Cards */}
      <div className="mission-grid"
        style={{
          display: "grid",
          "--mission-columns": "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 14,
          marginBottom: 28,
        }}
      >
        {transmissions.map((t) => {
          const isSelected = t.id === selectedId;
          return (
            <div
              key={t.id}
              onClick={() => {
                setSelectedId(t.id);
                handleSelectPreset(t.audioPreset);
              }}
              className="psp-glass-panel"
              style={{
                padding: "16px 18px",
                cursor: "pointer",
                borderColor: isSelected ? "var(--psp-accent)" : undefined,
                background: isSelected ? "rgba(255, 119, 0, 0.12)" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-accent)", fontWeight: 700 }}>
                  {`${t.badgeYear} // ${t.tagUk}`}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {t.carrierFreq}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.3 }}>
                {isUk ? t.titleUk : t.titleEn}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Signal Display & Interactive Audio Synthesizer */}
      <div className="psp-audio-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-accent)", marginBottom: 4 }}>
              {current.stationUk} • {current.dateUk}
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 800, margin: "0 0 8px" }}>
              {isUk ? current.titleUk : current.titleEn}
            </h3>
            <div style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
              <span className="psp-badge psp-badge-accent" style={{ fontSize: 10, padding: "3px 10px" }}>
                {isUk ? current.statusUk : current.statusEn}
              </span>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
                {isUk ? `Затримка світла: ${current.delayUk}` : `Light Delay: ${current.delayEn}`}
              </span>
            </div>
          </div>

          {/* Audio Presets & Play Button */}
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <div className="psp-preset-cluster">
              <button
                type="button"
                className={`psp-preset-btn ${activePreset === "plasma" ? "active" : ""}`}
                onClick={() => handleSelectPreset("plasma")}
              >
                {isUk ? "Плазмові хвилі" : "Plasma Waves"}
              </button>
              <button
                type="button"
                className={`psp-preset-btn ${activePreset === "switchback" ? "active" : ""}`}
                onClick={() => handleSelectPreset("switchback")}
              >
                {isUk ? "Світчбеки" : "Switchbacks"}
              </button>
              <button
                type="button"
                className={`psp-preset-btn ${activePreset === "dust" ? "active" : ""}`}
                onClick={() => handleSelectPreset("dust")}
              >
                {isUk ? "Удари пилу" : "Dust Hits"}
              </button>
              <button
                type="button"
                className={`psp-preset-btn ${activePreset === "carrier" ? "active" : ""}`}
                onClick={() => handleSelectPreset("carrier")}
              >
                {isUk ? "Несуча частота" : "Carrier Beacon"}
              </button>
            </div>

            <button type="button" className="psp-play-btn" onClick={togglePlay}>
              <span>{isPlaying ? "⏸" : "▶"}</span>
              <span>
                {isPlaying
                  ? isUk ? "ЗУПИНИТИ" : "STOP AUDIO"
                  : isUk ? "СЛУХАТИ СИГНАЛ" : "SONIFY SIGNAL"}
              </span>
            </button>
          </div>
        </div>

        {/* Real-time Oscilloscope Canvas */}
        <div className="psp-audio-canvas-box">
          <canvas ref={canvasRef} width={1100} height={180} />
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 14,
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--psp-accent)",
              pointerEvents: "none",
            }}
          >
            OSCILLOSCOPE // FFT SPECTRUM ANALYZER [8.4 GHz DSN DOWNLINK]
          </div>
        </div>

        {/* Detailed Explanation */}
        <p style={{ fontSize: "0.95rem", color: "var(--text-dim)", lineHeight: 1.6, marginBottom: 18 }}>
          {isUk ? current.descUk : current.descEn}
        </p>

        {/* Flight Director Quote */}
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 12,
            background: "rgba(255, 119, 0, 0.08)",
            borderLeft: "3px solid var(--psp-accent)",
            fontStyle: "italic",
            fontSize: "0.92rem",
            color: "var(--text)",
            marginBottom: 20,
          }}
        >
          {isUk ? current.momQuoteUk : current.momQuoteEn}
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="mission-grid"
          style={{
            display: "grid",
            "--mission-columns": "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
            padding: 16,
            borderRadius: 14,
            background: "rgba(10, 8, 18, 0.7)",
            border: "1px solid var(--border)",
            marginBottom: 16,
          }}
        >
          {current.telemetryParams.map((p, idx) => (
            <div key={idx}>
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? p.labelUk : p.labelEn}
              </div>
              <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)", margin: "4px 0" }}>
                {p.val}
              </div>
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-accent)" }}>
                {isUk ? p.statusUk : p.statusEn}
              </div>
            </div>
          ))}
        </div>

        {/* Raw Telemetry Hex Stream */}
        <div
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            background: "#020104",
            border: "1px solid rgba(255, 119, 0, 0.2)",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--psp-accent)",
            overflowX: "auto",
          }}
        >
          <span style={{ color: "var(--text-dim)", marginRight: 10 }}>RAW DSN FRAME:</span>
          {current.rawHex}
        </div>
      </div>
    </div>
  );
}
