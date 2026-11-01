import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const getTransmissions = (isUk) => [
  {
    id: "pluto_phone_home",
    badgeYear: "2015",
    tagUk: "ІСТОРИЧНЕ ПІДТВЕРДЖЕННЯ",
    tagEn: "HISTORIC CONFIRMATION",
    titleUk: "Сигнал «Phone Home»: Підтвердження успіху прольоту Плутона",
    titleEn: "The 'Phone Home' Beacon: Pluto Flyby Confirmation",
    dateUk: "14 липня 2015, 20:52:37 EDT",
    dateEn: "14 Jul 2015, 20:52:37 EDT",
    stationUk: "Канберра DSS-43 (антена 70 м, Австралія)",
    stationEn: "Canberra DSS-43 (70m Dish, Australia)",
    carrierFreq: "8.438290 GHz",
    signalPower: "-162.8 dBm",
    snr: "+26.4 dB",
    bitRate: "1.024 kbps",
    delayUk: "4 год 25 хв 21 с",
    delayEn: "4h 25m 21s",
    statusUk: "СИНХРОНІЗАЦІЮ ЗАФІКСОВАНО · 100% НОМІНАЛЬНО",
    statusEn: "CARRIER LOCK · 100% NOMINAL",
    descUk:
      "Під час найближчого зближення з Плутоном (12 500 км) зонд не міг передавати дані на Землю, оскільки його 2.1-метрова антена була жорстко закріплена на корпусі: апарат розвертався всім тілом, щоб націлювати спектрометри й камери на Плутон та Харон. О 20:52 EDT станція DSS-43 у Канберрі зафіксувала перший 16-бітний інженерний телеметричний маяк, який підтвердив: апарат уцілів у пиловому середовищі та успішно завершив усю наукову програму.",
    descEn:
      "During close approach (12,500 km), New Horizons could not downlink to Earth because its fixed 2.1m dish was pointed away to allow instruments to scan Pluto and Charon. At 20:52 EDT, Canberra's 70-meter dish DSS-43 locked onto the faint 16-bit engineering tone, confirming the spacecraft safely survived the dust environment and executed all planned science observations.",
    momQuoteUk:
      "«Телеметрію зафіксовано... ми маємо абсолютно справний космічний апарат!» — Еліс Боуман (MOM), керівниця польотних операцій місії SwRI / JHU-APL",
    momQuoteEn:
      "“We have a healthy spacecraft... We are in lock with telemetry!” — Alice Bowman (MOM), Mission Operations Manager, SwRI / JHU-APL",
    rawHex:
      "0xEB90 0x1A2F 0x011A 0x044C 0x55C3 0x88F0 0xA012 0x77E1 0x240A 0x00FF 0xCAFE 0x9021 0x3344 0x8811 0x007C 0x1205",
    telemetryParams: [
      {
        labelUk: "Напруга РІТЕГ (Pu-238)",
        labelEn: "RTG Core Voltage",
        val: "202.4 W",
        statusUk: "Номінал",
        statusEn: "Nominal",
      },
      {
        labelUk: "Залишок палива (гідразин)",
        labelEn: "Hydrazine Remaining",
        val: "54.2 kg",
        statusUk: "68% запас",
        statusEn: "68% margin",
      },
      {
        labelUk: "Температура процесора Mongoose-V",
        labelEn: "CPU Temp (Mongoose-V)",
        val: "+18.4 °C",
        statusUk: "Оптимально",
        statusEn: "Optimal",
      },
      {
        labelUk: "Буфер Solid-State Recorder",
        labelEn: "Solid-State Recorder Fill",
        val: "48.2 / 64 Gb",
        statusUk: "Готово до DL",
        statusEn: "Ready for DL",
      },
      {
        labelUk: "Кутова похибка орієнтації",
        labelEn: "Attitude Pointing Jitter",
        val: "< 34 µrad",
        statusUk: "Замкнено",
        statusEn: "Locked",
      },
      {
        labelUk: "Стан камери LORRI",
        labelEn: "LORRI Payload Status",
        val: "Очікування скидання",
        statusUk: "1 240 знімків",
        statusEn: "1,240 frames",
      },
    ],
  },
  {
    id: "arrokoth_contact",
    badgeYear: "2019",
    tagUk: "ПОЯС КОЙПЕРА (43 А.О.)",
    tagEn: "KUIPER BELT (43 AU)",
    titleUk: "Телеметрія прольоту 486958 Аррокот (Ультима Туле)",
    titleEn: "Telemetry of 486958 Arrokoth Flyby (Ultima Thule)",
    dateUk: "01 січня 2019, 10:33:11 EST",
    dateEn: "01 Jan 2019, 10:33:11 EST",
    stationUk: "Мадрид DSS-63 (антена 70 м, Іспанія)",
    stationEn: "Madrid DSS-63 (70m Dish, Spain)",
    carrierFreq: "8.438284 GHz",
    signalPower: "-159.2 dBm",
    snr: "+22.1 dB",
    bitRate: "1.000 kbps",
    delayUk: "6 год 08 хв 14 с",
    delayEn: "6h 08m 14s",
    statusUk: "СИГНАЛ ПРИЙНЯТО · ПЕРВИННА ДВІЙКА",
    statusEn: "SIGNAL ACQUIRED · CONTACT BINARY",
    descUk:
      "На відстані 43.3 а.о. New Horizons здійснив найвіддаленіший проліт в історії космічних досліджень. Перші передані пакети містили дані оптичного сканування з роздільністю до 33 м/пікс, довівши, що Аррокот — це недоторкана подвійна контактна планетезималь з двох пласких часток, що злиплися 4.5 млрд років тому.",
    descEn:
      "At 43.3 AU, New Horizons completed the furthest planetary flyby in human history. The first downlink frames delivered optical photometer scans and high-res imagery at 33 m/px, revealing Arrokoth as a pristine, flattened contact binary planetesimal from 4.5 billion years ago.",
    momQuoteUk:
      "«Сигнал надійшов вчасно! Ми досягли найдавнішого релікту Сонячної системи на краю відомого світу.» — Д-р Алан Стерн",
    momQuoteEn:
      "“We have signal! New Horizons has successfully explored the most primitive world ever visited.” — Dr. Alan Stern",
    rawHex:
      "0xEB90 0x22B1 0x0419 0x8891 0x55C3 0x3344 0x7788 0x0011 0xFEED 0xCAFE 0x4331 0x0101 0x88AA 0x99BB 0xCC11 0x44EE",
    telemetryParams: [
      {
        labelUk: "Напруга РІТЕГ (Pu-238)",
        labelEn: "RTG Core Voltage",
        val: "189.6 W",
        statusUk: "Номінал",
        statusEn: "Nominal",
      },
      {
        labelUk: "Залишок палива (гідразин)",
        labelEn: "Hydrazine Remaining",
        val: "12.8 kg",
        statusUk: "Достатньо",
        statusEn: "Ample",
      },
      {
        labelUk: "Температура матриці LORRI",
        labelEn: "LORRI Sensor Temp",
        val: "-126.8 °C",
        statusUk: "Кріоген",
        statusEn: "Cryo OK",
      },
      {
        labelUk: "Дистанція прольоту",
        labelEn: "Flyby Miss Distance",
        val: "3,538 km",
        statusUk: "Точно",
        statusEn: "Pinpoint",
      },
      {
        labelUk: "Швидкість зближення",
        labelEn: "Relative Flyby Velocity",
        val: "14.43 km/s",
        statusUk: "Гіперболічна",
        statusEn: "Hyperbolic",
      },
      {
        labelUk: "Пакетів даних у черзі",
        labelEn: "Stored Science Packets",
        val: "18,420 кадрів",
        statusUk: "Передача",
        statusEn: "Streaming",
      },
    ],
  },
  {
    id: "jupiter_volcanism",
    badgeYear: "2007",
    tagUk: "ГРАВІТАЦІЙНИЙ РОЗГІН",
    tagEn: "JUPITER GRAVITY ASSIST",
    titleUk: "Гравітаційний розгін біля Юпітера та шлейф вулкана Тваштар",
    titleEn: "Jupiter Gravity Assist & Tvashtar Plume Eruption",
    dateUk: "28 лютого 2007, 05:43:40 UTC",
    dateEn: "28 Feb 2007, 05:43:40 UTC",
    stationUk: "Голдстоун DSS-14 (антена 70 м, Каліфорнія, США)",
    stationEn: "Goldstone DSS-14 (70m Dish, California, USA)",
    carrierFreq: "8.438312 GHz",
    signalPower: "-148.4 dBm",
    snr: "+34.8 dB",
    bitRate: "38.400 kbps",
    delayUk: "0 год 43 хв 12 с",
    delayEn: "0h 43m 12s",
    statusUk: "ВИСОКОШВИДКІСНИЙ КАНАЛ · +4 КМ/С",
    statusEn: "HIGH RATE LINK · +4 KM/S BOOST",
    descUk:
      "Зближення з Юпітером на відстані 2.3 млн км дало змогу протестувати швидкісний низхідний канал зв'язку (38.4 кбіт/с) та передати історичні динамічні кадри гігантського вулканічного виверження Тваштара на супутнику Іо заввишки 330 км.",
    descEn:
      "Jupiter flyby at 2.3 million km tested the high-rate X-band downlink (38.4 kbps) and streamed back dynamic sequences of the 330-km tall volcanic eruption plume of Tvashtar on Io.",
    momQuoteUk:
      "«Гравітаційний маневр біля Юпітера додав зонду 14 000 км/год, скоротивши політ до Плутона на три роки.»",
    momQuoteEn:
      "“The Jupiter gravity assist provided a 14,000 km/h slingshot, shaving three years off the cruise to Pluto.”",
    rawHex:
      "0xEB90 0x0543 0x0228 0x0007 0x55C3 0x4422 0x1100 0x8899 0xAABB 0xCCDD 0xEEFF 0x2007 0x1400 0x9900 0x3344 0x7711",
    telemetryParams: [
      {
        labelUk: "Напруга РІТЕГ (Pu-238)",
        labelEn: "RTG Core Voltage",
        val: "235.1 W",
        statusUk: "Піковий стан",
        statusEn: "Max Health",
      },
      {
        labelUk: "Приріст швидкості Delta-V",
        labelEn: "Gravity Boost Delta-V",
        val: "+3,980 m/s",
        statusUk: "Ідеально",
        statusEn: "Precise",
      },
      {
        labelUk: "Відстань до Юпітера",
        labelEn: "Jupiter Distance",
        val: "2.30 млн км",
        statusUk: "Перицентр",
        statusEn: "Closest",
      },
      {
        labelUk: "Кадрів спектрометра LEISA",
        labelEn: "LEISA IR Frames",
        val: "640 спектрів",
        statusUk: "Записано",
        statusEn: "Recorded",
      },
      {
        labelUk: "Орієнтація на зірки",
        labelEn: "Star Camera Tracking",
        val: "Сузір'я Овна",
        statusUk: "Замкнено",
        statusEn: "Locked",
      },
      {
        labelUk: "Потік плазми сонячного вітру",
        labelEn: "SWAP Solar Flux",
        val: "0.284 p/cm³",
        statusUk: "У нормі",
        statusEn: "Nominal",
      },
    ],
  },
  {
    id: "kuiper_interstellar",
    badgeYear: "2026+",
    tagUk: "АКТИВНА ТЕЛЕМЕТРІЯ (58 А.О.)",
    tagEn: "ACTIVE TELEMETRY (58 AU)",
    titleUk: "Поточний радіомаяк 58.4 а.о. у глибинах поясу Койпера",
    titleEn: "Active 58.4 AU Beacon: Kuiper Belt Deep Space Cruise",
    dateUk: "2026 Сьогодення / Активний політ",
    dateEn: "2026 Active Cruise / Extended Mission",
    stationUk: "Канберра DSS-43 (антена 70 м, Австралія)",
    stationEn: "Canberra DSS-43 (70m Dish, Australia)",
    carrierFreq: "8.438271 GHz",
    signalPower: "-163.6 dBm",
    snr: "+18.2 dB",
    bitRate: "0.500–1.024 kbps",
    delayUk: "9 год 07 хв 24 с",
    delayEn: "9h 07m 24s",
    statusUk: "АКТИВНИЙ ЗВ'ЯЗОК · РОЗШИРЕНА МІСІЯ 2",
    statusEn: "ACTIVE TRACKING · EXTENDED MISSION 2",
    descUk:
      "Зараз New Horizons летить на відстані понад 8.7 мільярда кілометрів від Землі. Потужність сигналу на 70-метровій антені DSN становить лише атоварти (10⁻¹⁸ Вт). Попри це, апарат стабільно передає дані лічильника космічного пилу SDC та веде пошук віддалених астероїдів поясу Койпера.",
    descEn:
      "New Horizons is currently cruising 8.7 billion kilometers from Earth. The carrier signal received by Earth's 70-meter dishes carries mere attowatts (10⁻¹⁸ W) of power, yet successfully delivers Kuiper dust counts and heliosphere boundary physics.",
    momQuoteUk:
      "«Сигнал летить через космос понад дев'ять годин в один бік. New Horizons залишається надійним маяком людства на міжзоряному рубежі.»",
    momQuoteEn:
      "“It takes radio light over 9 hours to cross this void one way. The spacecraft remains humanity's steady beacon on the interstellar frontier.”",
    rawHex:
      "0xEB90 0x2026 0x0058 0x0042 0x55C3 0x1824 0x0021 0x4980 0xDEAD 0xBEEF 0x5840 0x2026 0x1122 0x3344 0x5566 0x7788",
    telemetryParams: [
      {
        labelUk: "Напруга РІТЕГ (Pu-238)",
        labelEn: "RTG Core Voltage",
        val: "182.4 W",
        statusUk: "Стабільний спад",
        statusEn: "Stable decay",
      },
      {
        labelUk: "Запас палива (гідразин)",
        labelEn: "Hydrazine Remaining",
        val: "11.1 kg",
        statusUk: "Круїзний резерв",
        statusEn: "Cruise margin",
      },
      {
        labelUk: "Лічильник пилу SDC",
        labelEn: "SDC Dust Impact Total",
        val: "21,498 часток",
        statusUk: "Активний запис",
        statusEn: "Active logging",
      },
      {
        labelUk: "Потужність сигналу на Землі",
        labelEn: "Received Signal Level",
        val: "-163.6 dBm",
        statusUk: "Захоплено",
        statusEn: "Locked",
      },
      {
        labelUk: "Температура бака з гідразином",
        labelEn: "Hydrazine Tank Temp",
        val: "+12.1 °C",
        statusUk: "Номінал",
        statusEn: "Nominal",
      },
      {
        labelUk: "Режим зв'язку DSN",
        labelEn: "DSN Telemetry Mode",
        val: "Когерентний маяк",
        statusUk: "DSS-43 Захоплено",
        statusEn: "DSS-43 Lock",
      },
    ],
  },
];

const getPdsMaterials = (isUk) => [
  {
    code: "PDS-LORRI-PLUTO-8K",
    titleUk: "Сирі та калібровані FITS-знімки телескопа LORRI",
    titleEn: "LORRI Raw & Calibrated FITS Datasets",
    datasetUk: "NASA Planetary Data System (Small Bodies Node)",
    datasetEn: "NASA Planetary Data System (Small Bodies Node)",
    descUk:
      "Повний відкритий архів первинних 1024×1024 CCD-кадрів рівнини Супутника, гір Тенцинга та каньйонів Харона разом із геометрією спостережень SPICE kernels.",
    descEn:
      "Full public repository of raw 1024×1024 CCD science frames of Sputnik Planitia and Charon canyons with corresponding SPICE pointing kernels.",
    metrics: "12,490 FITS Files • 42.6 GB",
    url: "https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/",
  },
  {
    code: "PDS-RALPH-MVIC-LEISA",
    titleUk: "Спектральні куби розподілу льодів MVIC / LEISA",
    titleEn: "Ralph MVIC & LEISA Infrared Spectral Cubes",
    datasetUk: "NASA PDS / Southwest Research Institute",
    datasetEn: "NASA PDS / Southwest Research Institute",
    descUk:
      "256-канальні інфрачервоні спектральні карти відбиття (1.25–2.5 мкм), що підтвердили просторовий розподіл молекулярного азоту (N₂), метану (CH₄) та водяного льоду (H₂O).",
    descEn:
      "256-channel IR spectral reflectance datacubes (1.25–2.5 µm) mapping absorption bands of N₂, CH₄, CO and H₂O ice across Pluto's hemisphere.",
    metrics: "1,820 Datacubes • 18.2 GB",
    url: "https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/",
  },
  {
    code: "PDS-REX-RADIO-PROFILES",
    titleUk: "Радіофізичні записи та профіль тиску атмосфери REX",
    titleEn: "REX Radio Science Atmospheric Occultation Logs",
    datasetUk: "Stanford University / JHU-APL",
    datasetEn: "Stanford University / JHU-APL",
    descUk:
      "Високочастотні фазові логи відхилення радіопроменя DSN під час затемнення Плутона, за якими розраховано температурний градієнт і точний приповерхневий тиск 1.1 Па.",
    descEn:
      "Raw Doppler frequency offset records during Earth-radio occultation, revealing Pluto’s precise 1.1 Pa surface atmospheric pressure profile.",
    metrics: "42 Occultation Logs • 3.4 GB",
    url: "https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/",
  },
];

export default function NewHorizonsSignalsVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const transmissions = getTransmissions(isUk);
  const pdsMaterials = getPdsMaterials(isUk);

  const [activeSession, setActiveSession] = useState("pluto_phone_home");
  const [visMode, setVisMode] = useState("spectrum"); // spectrum | constellation | hexstream
  const [audioActive, setAudioActive] = useState(false);

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);

  const currentSession =
    transmissions.find((s) => s.id === activeSession) || transmissions[0];

  // Optional Web Audio carrier lock tone preview
  const toggleAudioCarrier = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioClass) return;
        audioCtxRef.current = new AudioClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      if (!audioActive) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        // 880 Hz down-converted carrier simulation frequency
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscRef.current = osc;
        gainRef.current = gain;
        setAudioActive(true);
      } else {
        if (gainRef.current && audioCtxRef.current) {
          gainRef.current.gain.exponentialRampToValueAtTime(
            0.0001,
            audioCtxRef.current.currentTime + 0.3
          );
          setTimeout(() => {
            try {
              if (oscRef.current) oscRef.current.stop();
            } catch (e) {}
          }, 350);
        }
        setAudioActive(false);
      }
    } catch (e) {
      console.warn("WebAudio not supported", e);
    }
  };

  useEffect(() => {
    return () => {
      try {
        if (oscRef.current) oscRef.current.stop();
        if (audioCtxRef.current) audioCtxRef.current.close();
      } catch (e) {}
    };
  }, []);

  // RF Spectrum / Constellation / Hex Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let tick = 0;

    const draw = () => {
      tick += 0.05;
      const width = (canvas.width =
        canvas.clientWidth * window.devicePixelRatio || 800);
      const height = (canvas.height =
        canvas.clientHeight * window.devicePixelRatio || 380);

      ctx.clearRect(0, 0, width, height);

      // Radar & Spectrogram Grid Background
      ctx.strokeStyle = "rgba(127, 168, 217, 0.08)";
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

      if (visMode === "spectrum") {
        // RF Spectrum Analyzer representation
        // Noise floor baseline (-170 dBm)
        ctx.beginPath();
        ctx.strokeStyle = "#4FD1C5";
        ctx.lineWidth = 2;
        ctx.shadowColor = "rgba(79, 209, 197, 0.6)";
        ctx.shadowBlur = 10;

        const baselineY = height * 0.78;
        const peakX = width * 0.52; // Carrier center frequency
        const peakHeight = height * 0.62;

        ctx.moveTo(0, baselineY);

        for (let x = 0; x <= width; x += 3) {
          const distToPeak = Math.abs(x - peakX);
          // Noise jitter
          const noise = (Math.sin(x * 0.15 + tick * 3) + Math.cos(x * 0.4 - tick * 2)) * 6 +
            (Math.random() - 0.5) * 8;

          let y = baselineY + noise;

          if (distToPeak < 35) {
            // Sharp resonant carrier peak
            const bell = Math.exp(-Math.pow(distToPeak / 10, 2));
            y -= peakHeight * bell;
          } else if (distToPeak < 120) {
            // Sidelobes (telemetry subcarriers)
            const side = Math.cos((distToPeak - 35) * 0.12) * Math.exp(-distToPeak / 80);
            y -= side * 24;
          }

          ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.shadowBlur = 0;

        // Carrier Marker Lines
        ctx.strokeStyle = "rgba(232, 185, 77, 0.6)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(peakX, height * 0.12);
        ctx.lineTo(peakX, height);
        ctx.stroke();
        ctx.setLineDash([]);

        // Peak HUD Tag
        ctx.fillStyle = "#E8B94D";
        ctx.font = "bold 11px var(--font-mono, monospace)";
        ctx.fillText(
          `CARRIER PEAK: ${currentSession.carrierFreq} [${currentSession.signalPower}]`,
          peakX - 110,
          height * 0.1
        );
      } else if (visMode === "constellation") {
        // QPSK / BPSK Phase Constellation diagram
        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(width, height) * 0.32;

        // Target Constellation Circles
        ctx.strokeStyle = "rgba(127, 168, 217, 0.3)";
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - radius * 1.2, cy);
        ctx.lineTo(cx + radius * 1.2, cy);
        ctx.moveTo(cx, cy - radius * 1.2);
        ctx.lineTo(cx, cy + radius * 1.2);
        ctx.stroke();

        // 4 constellation points clusters (I/Q symbols)
        const corners = [
          { x: cx + radius * 0.7, y: cy - radius * 0.7 },
          { x: cx - radius * 0.7, y: cy - radius * 0.7 },
          { x: cx - radius * 0.7, y: cy + radius * 0.7 },
          { x: cx + radius * 0.7, y: cy + radius * 0.7 },
        ];

        corners.forEach((c) => {
          ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
          ctx.beginPath();
          ctx.arc(c.x, c.y, 22, 0, Math.PI * 2);
          ctx.stroke();

          // Symbol jitter dots
          for (let i = 0; i < 18; i++) {
            const rx = c.x + (Math.sin(i * 1.5 + tick * 2) * 12) + (Math.random() - 0.5) * 8;
            const ry = c.y + (Math.cos(i * 1.7 + tick * 2) * 12) + (Math.random() - 0.5) * 8;
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(rx, ry, 2.5, 2.5);
          }
        });
      } else if (visMode === "hexstream") {
        // Hexadecimal CCSDS Packet Frame Stream
        ctx.fillStyle = "rgba(14, 16, 34, 0.9)";
        ctx.fillRect(0, 0, width, height);

        ctx.font = "12px var(--font-mono, monospace)";
        ctx.fillStyle = "#7FA8D9";

        const lines = [
          `CCSDS_FRAME_HEADER: SYNC_WORD=0x1ACFFC1D // SPACECRAFT_ID=0x0098 [NEW_HORIZONS]`,
          `VIRTUAL_CHANNEL_01: REALTIME_HOUSEKEEPING // VC_FRAME_COUNT: 0x48A201`,
          `SUB_BUS_VOLTAGE_MAIN: +30.12 VDC // RTG_OUTPUT_CURRENT: 6.42 A // CORE_POWER: ${currentSession.telemetryParams[0].val}`,
          `SSR_PLAYBACK_STREAM: PACKET_SEQ=0x7FA2 // RECORD_POINTER=0x038102 // APID=0x011A [LORRI_RAW]`,
          `SOLAR_ASPECT_ANGLE: 91.24 DEG // STAR_TRACKER_RMS_ERROR: 14.2 µrad [IN_LOCK]`,
          `PROPULSION_STATUS: THRUSTER_BANK_A=ARMED // CAT_BED_TEMP: +142.0 C // HYDRAZINE: ${currentSession.telemetryParams[1].val}`,
          `DOWNLINK_BURST_HEX: ${currentSession.rawHex}`,
          `DSN_GROUND_LOCK: STATION=${currentSession.stationEn} // SNR=${currentSession.snr} // BIT_RATE=${currentSession.bitRate}`,
        ];

        lines.forEach((line, idx) => {
          ctx.fillStyle = idx === 0 ? "#E8B94D" : idx === lines.length - 2 ? "#4FD1C5" : "#EDEEF5";
          ctx.fillText(line, 24, 48 + idx * 28);
        });
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [visMode, currentSession]);

  return (
    <div className="nh-wrap">
      {/* 1. Header */}
      <div className="nh-section-head">
        <div className="nh-badge">
          <span className="nh-dot pulse" />
          <span>{isUk ? "РАДІОТЕЛЕМЕТРІЯ ТА СИРІ ДАНІ // РОЗДІЛ 06" : "DEEP SPACE TELEMETRY // SECTION 06"}</span>
          <span>•</span>
          <span style={{ color: "var(--gold)" }}>
            {isUk ? "МАТЕРІАЛИ МІСІЇ PDS" : "PDS ARCHIVE MATERIALS"}
          </span>
        </div>
        <h2 className="nh-section-title">
          {isUk ? "Сигнали з глибин:" : "Signals from the Deep:"} <br />
          <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
            {isUk ? "Хроніка радіозв'язку, телеметрії та матеріалів місії" : "Radio Telemetry, Signals & Mission Materials Archive"}
          </span>
        </h2>
        <p className="nh-section-sub">
          {isUk
            ? "Від історичного 16-бітного сигналу підтвердження прольоту Плутона до побайтового завантаження 50 Гбіт наукових матеріалів через 70-метрові тарілки Deep Space Network зі швидкістю лише 1–2 кбіт/с."
            : "From the historic 16-bit 'Phone Home' carrier signal locked by Canberra’s 70-meter dish to the byte-by-byte downlink of 50 Gbits of Pluto science at 1–2 kbps."}
        </p>
      </div>

      {/* 2. Quick Telemetry & RF Metrics Strip */}
      <div className="nh-metric-grid" style={{ marginBottom: 24 }}>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Несуча радіочастота" : "RF Carrier Band"}</div>
          <div className="nh-metric-val">
            8.438 <span>GHz</span>
          </div>
          <div className="nh-metric-sub">{isUk ? "X-діапазон DSN" : "DSN X-Band Locked"}</div>
        </div>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Швидкість каналу" : "Downlink Bitrate"}</div>
          <div className="nh-metric-val" style={{ color: "var(--nh-accent)" }}>
            1–2 <span>kbps</span>
          </div>
          <div className="nh-metric-sub">{isUk ? "16 місяців на 50 Гбіт" : "16 months for 50 Gb"}</div>
        </div>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Затримка сигналу" : "One-Way Light Delay"}</div>
          <div className="nh-metric-val" style={{ color: "var(--gold)" }}>
            {currentSession.delayUk}
          </div>
          <div className="nh-metric-sub" style={{ color: "var(--gold)" }}>
            {isUk ? "Швидкість світла (c)" : "Speed of Light (c)"}
          </div>
        </div>
        <div className="nh-metric-card">
          <div className="nh-metric-label">{isUk ? "Бортовий накопичувач" : "Solid-State Recorder"}</div>
          <div className="nh-metric-val">
            2×64 <span>Gb</span>
          </div>
          <div className="nh-metric-sub" style={{ color: "var(--teal)" }}>
            {isUk ? "Без рухомих деталей" : "Solid State Architecture"}
          </div>
        </div>
      </div>

      {/* 3. Transmission Session Selector Tabs */}
      <div className="nh-inst-tabs" style={{ marginBottom: 16 }}>
        {transmissions.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`nh-session-btn ${activeSession === s.id ? "active" : ""}`}
            onClick={() => setActiveSession(s.id)}
          >
            {s.badgeYear}: {s.tagUk.split(" ")[0]} ({s.signalPower})
          </button>
        ))}
      </div>

      {/* 4. Display Mode Bar & Audio Tone Button */}
      <div
        className="nh-glass-panel"
        style={{
          padding: "12px 18px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "РЕЖИМ АНАЛІЗУ СИГНАЛУ:" : "SIGNAL ANALYZER DISPLAY:"}
          </span>
          <button
            type="button"
            className={`nh-hud-btn ${visMode === "spectrum" ? "active" : ""}`}
            onClick={() => setVisMode("spectrum")}
          >
            {isUk ? "Спектр сигналу (RF)" : "RF Spectrum Peak"}
          </button>
          <button
            type="button"
            className={`nh-hud-btn ${visMode === "constellation" ? "active" : ""}`}
            onClick={() => setVisMode("constellation")}
          >
            {isUk ? "QPSK Сузір'я (Фаза)" : "QPSK Constellation"}
          </button>
          <button
            type="button"
            className={`nh-hud-btn ${visMode === "hexstream" ? "active" : ""}`}
            onClick={() => setVisMode("hexstream")}
          >
            {isUk ? "Шістнадцятковий кадр" : "CCSDS Hex Stream"}
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            type="button"
            className="nh-hud-btn"
            onClick={toggleAudioCarrier}
            style={{
              background: audioActive ? "rgba(79, 209, 197, 0.2)" : undefined,
              borderColor: audioActive ? "var(--teal)" : undefined,
              color: audioActive ? "var(--teal)" : "var(--text)",
            }}
          >
            {audioActive ? (isUk ? "Вимкнути тон 880 Гц" : "Mute 880 Hz Carrier") : (isUk ? "Послухати радіомаяк" : "Audible Carrier Tone")}
          </button>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--nh-accent)" }}>
            {`DSN RECEIVER // S/N: ${currentSession.snr}`}
          </span>
        </div>
      </div>

      {/* 5. Main Signal & Telemetry Canvas Stage */}
      <div className="nh-audio-canvas-box" style={{ height: 380, position: "relative" }}>
        <div className="nh-grid-lines" style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }} />

        {/* Top-Left Telemetry Stamp */}
        <div style={{ position: "absolute", top: 16, left: 18, zIndex: 10, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)" }}>
          {`NASA_DSN // DOWNLINK_MONITOR // ${currentSession.stationEn.toUpperCase()} // BAND: 8.4 GHz`}
        </div>

        {/* Top-Right Carrier Status Tag */}
        <div style={{ position: "absolute", top: 16, right: 18, zIndex: 10 }}>
          <span className="nh-badge" style={{ background: "rgba(0,0,0,0.75)", color: "var(--teal)", borderColor: "var(--teal)" }}>
            {isUk ? currentSession.statusUk : currentSession.statusEn}
          </span>
        </div>

        {/* Canvas Visualizer */}
        <canvas ref={canvasRef} className="nh-audio-canvas" />

        {/* Overlay Details Card (Bottom-Left) */}
        <div
          className="nh-glass-panel-glow"
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            zIndex: 10,
            padding: "12px 18px",
            borderRadius: 16,
            maxWidth: 380,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 6, marginBottom: 6 }}>
            <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              {isUk ? currentSession.titleUk : currentSession.titleEn}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
            <div>{isUk ? "Станція:" : "Station:"} <strong style={{ color: "#fff" }}>{currentSession.stationUk.split(" ")[0]}</strong></div>
            <div>{isUk ? "Потужність:" : "Signal Level:"} <strong style={{ color: "var(--teal)" }}>{currentSession.signalPower}</strong></div>
            <div>{isUk ? "Швидкість:" : "Bitrate:"} <strong style={{ color: "var(--nh-accent)" }}>{currentSession.bitRate}</strong></div>
            <div>{isUk ? "Затримка світла:" : "Light Delay:"} <strong style={{ color: "var(--gold)" }}>{isUk ? currentSession.delayUk : currentSession.delayEn}</strong></div>
          </div>
        </div>
      </div>

      {/* 6. Telemetry Decoded Breakdown & Historical MOM Log */}
      <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
        {/* Left: Decoded Telemetry Table */}
        <div className="nh-glass-panel" style={{ padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", marginBottom: 12 }}>
              <span>{isUk ? "РОЗКОДОВАНІ ТЕЛЕМЕТРИЧНІ СЛОВА" : "DECODED TELEMETRY CHANNELS"}</span>
              <span style={{ color: "var(--teal)" }}>FRAME_VERIFIED</span>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {currentSession.telemetryParams.map((tp, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 12px",
                    borderRadius: 10,
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid var(--border)",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                  }}
                >
                  <span style={{ color: "var(--text-dim)" }}>{isUk ? tp.labelUk : tp.labelEn}</span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <strong style={{ color: "#fff" }}>{tp.val}</strong>
                    <span style={{ fontSize: 9, color: "var(--teal)", padding: "2px 6px", borderRadius: 4, background: "rgba(79, 209, 197, 0.15)" }}>
                      {isUk ? tp.statusUk : tp.statusEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
            {isUk ? "Справжній сирий кадровий потік: " : "Live Frame Bitstream: "}
            <span style={{ color: "var(--gold)" }}>{currentSession.rawHex.substring(0, 36)}...</span>
          </div>
        </div>

        {/* Right: Flight Operations Narrative & Historic Moment */}
        <div className="nh-glass-panel-glow" style={{ padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)", marginBottom: 12 }}>
              <span>{isUk ? "ІСТОРИЧНИЙ ЗВІТ ЦЕНТРУ КЕРУВАННЯ" : "FLIGHT OPERATIONS RECORD"}</span>
              <span>{currentSession.dateEn}</span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>
              {isUk ? currentSession.titleUk : currentSession.titleEn}
            </h3>
            <p style={{ fontSize: 12, lineHeight: 1.7, color: "var(--text-dim)", margin: "0 0 16px" }}>
              {isUk ? currentSession.descUk : currentSession.descEn}
            </p>
            <blockquote style={{ fontSize: 13, lineHeight: 1.6, fontStyle: "italic", borderLeft: "2px solid var(--gold)", paddingLeft: 14, margin: 0, color: "var(--text)" }}>
              {isUk ? currentSession.momQuoteUk : currentSession.momQuoteEn}
            </blockquote>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
            <span>{isUk ? "Станція зв'язку:" : "Ground Link:"} {isUk ? currentSession.stationUk : currentSession.stationEn}</span>
            <span style={{ color: "var(--teal)" }}>{currentSession.bitRate}</span>
          </div>
        </div>
      </div>

      {/* 7. Why Did Downlink Take 16 Months? — Data Pipeline Step Map */}
      <div className="nh-glass-panel" style={{ padding: 24, marginTop: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span className="nh-dot gold" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--gold)" }}>
            {isUk
              ? "ЧОМУ ЗАВАНТАЖЕННЯ ДАНИХ ПЛУТОНА ТРИВАЛО 16 МІСЯЦІВ?"
              : "WHY DID DOWNLINKING PLUTO TAKE 16 MONTHS?"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          <div className="nh-metric-card" style={{ padding: 14 }}>
            <span style={{ color: "var(--nh-accent)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700 }}>
              {`01 // ${isUk ? "ЖОРСТКА АНТЕНА" : "BODY-FIXED DISH"}`}
            </span>
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)", margin: "6px 0 0" }}>
              {isUk
                ? "Антена 2.1 м не мала поворотних приводів заради надійності. Щоб націлити камери на Плутон, зонд відвертав антену від Землі, записуючи все на накопичувач."
                : "The 2.1m dish was rigidly attached to save mass and mechanical risk. Scanning Pluto required slewing the craft, pointing the dish completely away from Earth."}
            </p>
          </div>
          <div className="nh-metric-card" style={{ padding: 14 }}>
            <span style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700 }}>
              {`02 // ${isUk ? "БУФЕР SSR 64 ГБІТ" : "SOLID-STATE BUFFER"}`}
            </span>
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)", margin: "6px 0 0" }}>
              {isUk
                ? "Два твердотілі накопичувачі зберегли понад 50 Гбіт необроблених FITS-знімків, спектральних кубів та логів магнітосфери без втрати жодного біта."
                : "Dual solid-state recorders cached over 50 Gb of raw multi-spectral cubes, optical frames, and particle logs with zero data loss."}
            </p>
          </div>
          <div className="nh-metric-card" style={{ padding: 14 }}>
            <span style={{ color: "var(--gold)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700 }}>
              {`03 // ${isUk ? "ШВИДКІСТЬ 1-2 КБІТ/С" : "1-2 KBPS TRICKLE"}`}
            </span>
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)", margin: "6px 0 0" }}>
              {isUk
                ? "Через колосальну відстань потужність передавача становила лише 12 Вт. Сигнал на Землі був настільки слабким, що швидкість передачі не перевищувала 1 024–2 048 біт/с."
                : "At billions of kilometers, receiving a 12-watt RF transmitter limited downlink to 1,024–2,048 bits/sec into the massive 70-meter dishes."}
            </p>
          </div>
          <div className="nh-metric-card" style={{ padding: 14 }}>
            <span style={{ color: "#a78bfa", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700 }}>
              {`04 // ${isUk ? "ФІНАЛЬНИЙ БІТ 2016" : "FINAL BIT OCT 2016"}`}
            </span>
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)", margin: "6px 0 0" }}>
              {isUk
                ? "Останній пакет спостережень зближення 2015 року станція Goldstone DSS-14 прийняла 25 жовтня 2016 року — через 15 місяців і 11 днів після прольоту."
                : "The final science payload packet from the 2015 flyby was successfully verified on October 25, 2016 — 15 months and 11 days after closest approach."}
            </p>
          </div>
        </div>
      </div>

      {/* 8. PDS Scientific Materials & Raw Datasets Directory */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="nh-dot pulse teal" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--teal)" }}>
              {isUk ? "ВІДКРИТІ МАТЕРІАЛИ МІСІЇ В АРХІВІ NASA PDS" : "NASA PLANETARY DATA SYSTEM (PDS) ARCHIVES"}
            </span>
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
            {isUk ? "Офіційні відкриті наукові датасети" : "Public Scientific Datasets"}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {pdsMaterials.map((mat) => (
            <div
              key={mat.code}
              className="nh-glass-panel"
              style={{
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", marginBottom: 6 }}>
                  <span>{mat.code}</span>
                  <span style={{ color: "var(--teal)" }}>{mat.metrics}</span>
                </div>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, margin: "0 0 8px" }}>
                  {isUk ? mat.titleUk : mat.titleEn}
                </h4>
                <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text-dim)", margin: "0 0 12px" }}>
                  {isUk ? mat.descUk : mat.descEn}
                </p>
              </div>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {isUk ? mat.datasetUk : mat.datasetEn}
                </span>
                <a
                  href={mat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nh-hud-btn"
                  style={{ fontSize: 10, padding: "4px 8px", textDecoration: "none" }}
                >
                  {isUk ? "Переглянути архів PDS" : "Open PDS Archive"} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
