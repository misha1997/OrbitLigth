import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const CAMERAS_DATA = [
  {
    id: "cam1",
    num: "01",
    pinX: 38,
    pinY: 42,
    nameUk: "Камера 1 (Базова екліптична широта 0°–24°)",
    nameEn: "Camera 1 (Base Ecliptic Swath 0°–24°)",
    tagUk: "ШИРОКОКУТНА CCD КАМЕРА",
    tagEn: "WIDE-FIELD CCD CAMERA",
    contractor: "MIT Kavli Institute / Lincoln Laboratory",
    optics: "7-лінзовий об'єктив f/1.4 (Ø 10.5 см)",
    fov: "24° × 24° небесного поля",
    detectors: "4× CCID-80 (16.8 Megapixels)",
    bandpass: "600 - 1000 nm (Червоний / Ближній ІЧ)",
    operatingTemp: "-75 °C (пасивне охолодження)",
    descUk:
      "Нижня камера квартету, спрямована найближче до площини екліптики. Веде фотометрію найяскравіших зір кожні 20 секунд, фіксуючи транзити гарячих юпітерів та короткоперіодичних суперземель.",
    descEn:
      "Bottom camera in the vertical array, pointed nearest to the ecliptic plane. Measures stellar brightness for thousands of targets every 20 seconds to spot short-period transiting planets.",
    milestonesUk: [
      "Відкриття надгарячої суперземлі LHS 3844 b (період 11 годин)",
      "Фотометричний моніторинг понад 50 000 яскравих зір південної екліптики",
    ],
    milestonesEn: [
      "Discovery of ultra-short-period lava world LHS 3844 b (11-hour year)",
      "High-cadence monitoring of 50,000+ bright ecliptic targets",
    ],
  },
  {
    id: "cam2",
    num: "02",
    pinX: 45,
    pinY: 37,
    nameUk: "Камера 2 (Середня екліптична широта 24°–48°)",
    nameEn: "Camera 2 (Mid-Ecliptic Swath 24°–48°)",
    tagUk: "ШИРОКОКУТНА CCD КАМЕРА",
    tagEn: "WIDE-FIELD CCD CAMERA",
    contractor: "MIT Kavli Institute / Lincoln Laboratory",
    optics: "7-лінзовий об'єктив f/1.4 (Ø 10.5 см)",
    fov: "24° × 24° небесного поля",
    detectors: "4× CCID-80 (16.8 Megapixels)",
    bandpass: "600 - 1000 nm (Червоний / Ближній ІЧ)",
    operatingTemp: "-75 °C (пасивне охолодження)",
    descUk:
      "Покриває помірні широти сузір'їв. Оптимізована під виявлення планет біля зір спектральних класів F, G, K, реєструючи спади світності від часток відсотка до часток на мільйон.",
    descEn:
      "Covers the mid-ecliptic stellar band. Optimized for detecting multi-planet systems around bright Sun-like stars with sub-millimag photometric precision.",
    milestonesUk: [
      "Виявлення багатопланетної системи біля яскравої зорі Pi Mensae",
      "Фіксація сонячних спалахів на червоних карликах середніх широт",
    ],
    milestonesEn: [
      "Discovery of the multi-planet system around naked-eye star Pi Mensae",
      "Detection of stellar superflares on nearby red dwarf stars",
    ],
  },
  {
    id: "cam3",
    num: "03",
    pinX: 52,
    pinY: 32,
    nameUk: "Камера 3 (Висока екліптична широта 48°–72°)",
    nameEn: "Camera 3 (High-Ecliptic Swath 48°–72°)",
    tagUk: "ШИРОКОКУТНА CCD КАМЕРА",
    tagEn: "WIDE-FIELD CCD CAMERA",
    contractor: "MIT Kavli Institute / Lincoln Laboratory",
    optics: "7-лінзовий об'єктив f/1.4 (Ø 10.5 см)",
    fov: "24° × 24° небесного поля",
    detectors: "4× CCID-80 (16.8 Megapixels)",
    bandpass: "600 - 1000 nm (Червоний / Ближній ІЧ)",
    operatingTemp: "-75 °C (пасивне охолодження)",
    descUk:
      "Спостерігає верхні сектори неба, що частково перекриваються з зонами тривалого спостереження. Забезпечує надвисоку точність виявлення довгоперіодичних планет.",
    descEn:
      "Surveys high-latitude swaths that overlap with continuous observation zones. Ideal for capturing multiple transits of worlds with orbital periods of weeks to months.",
    milestonesUk: [
      "Відкриття водяного світу TOI-1452 b (період 11 діб)",
      "Спектральний аналіз астеросейсмологічних коливань зір-гігантів",
    ],
    milestonesEn: [
      "Discovery of ocean world candidate TOI-1452 b",
      "Asteroseismic oscillation profiling of red giant benchmark stars",
    ],
  },
  {
    id: "cam4",
    num: "04",
    pinX: 59,
    pinY: 27,
    nameUk: "Камера 4 (Полюс екліптики CVZ 72°–96°)",
    nameEn: "Camera 4 (Continuous Viewing Zone 72°–96°)",
    tagUk: "ЗОНА НЕПЕРЕРВНОГО ОГЛЯДУ",
    tagEn: "CONTINUOUS VIEWING ZONE",
    contractor: "MIT Kavli Institute / Lincoln Laboratory",
    optics: "7-лінзовий об'єктив f/1.4 (Ø 10.5 см)",
    fov: "24° × 24° (Полюс екліптики)",
    detectors: "4× CCID-80 (16.8 Megapixels)",
    bandpass: "600 - 1000 nm (Червоний / Ближній ІЧ)",
    operatingTemp: "-75 °C (пасивне охолодження)",
    descUk:
      "Спрямована на полюс екліптики (Continuous Viewing Zone, CVZ), що ідеально збігається з полем зору космічного телескопа James Webb. Ця зона спостерігається TESS майже безперервно протягом року, дозволяючи знаходити землеподібні планети у зоні життя.",
    descEn:
      "Stares directly into the Continuous Viewing Zone (CVZ) at the ecliptic pole, perfectly overlapping with JWST's field of regard for nearly 350 days of continuous coverage.",
    milestonesUk: [
      "Відкриття системи TOI-700 із землеподібними планетами d та e у зоні життя",
      "Цільове картографування атмосфери планет для подальших досліджень на JWST",
    ],
    milestonesEn: [
      "Discovery of TOI-700 system with Earth-sized habitable zone worlds d & e",
      "Primary pipeline identifying prime targets for JWST transmission spectroscopy",
    ],
  },
  {
    id: "sunshade",
    num: "05",
    pinX: 54,
    pinY: 16,
    nameUk: "Бленди захисту від розсіяного світла",
    nameEn: "Optical Sunshade & Stray Light Baffles",
    tagUk: "ОПТИЧНИЙ ЗАХИСТ",
    tagEn: "STRAY LIGHT BAFFLES",
    contractor: "Orbital ATK / Northrop Grumman",
    optics: "Конічні багатошарові алюмінієві бленди",
    fov: "Захист від світла Землі й Місяця",
    detectors: "Пасивний механічний бар'єр",
    bandpass: "Повне поглинання розсіяного світла",
    operatingTemp: "Від -60 °C до +25 °C",
    descUk:
      "Спеціально розраховані оптичні козирки з чорним поглинальним анодованим покриттям. Запобігають потраплянню відбитого світла Землі та Місяця у чутливі лінзи камер під час орбітального руху.",
    descEn:
      "Specially designed conical baffle shades with optical black absorber coating to block stray earthshine and moonshine from corrupting the sub-millimag CCD photometry.",
    milestonesUk: [
      "Зниження фонового шуму розсіяного світла на 99.8%",
      "Бездоганна фотометрія навіть на мінімальній відстані перигею",
    ],
    milestonesEn: [
      "99.8% stray light rejection ratio",
      "Flawless background-noise suppression throughout all 13.7-day orbits",
    ],
  },
  {
    id: "dhu",
    num: "06",
    pinX: 35,
    pinY: 62,
    nameUk: "Блок обробки даних DHU (192 GB Flash)",
    nameEn: "Data Handling Unit (DHU) & 192 GB Storage",
    tagUk: "БОРТОВИЙ КОМП'ЮТЕР",
    tagEn: "AVIONICS & STORAGE",
    contractor: "SEAKR Engineering / MIT",
    optics: "Електронний блок стиснення даних",
    fov: "Обробка всіх 67.1 Мп сенсорів",
    detectors: "192 GB Solid State Flash Recorder",
    bandpass: "Обробка кадрів у реальному часі",
    operatingTemp: "+15 °C",
    descUk:
      "Мозок корисного навантаження. Збирає повні кадри Full Frame Images (FFIs) з усіх 16 CCD-чіпів, проводить калібрування, стиснення без втрат і зберігає до 192 ГБ даних перед кожним скиданням на Землю.",
    descEn:
      "The onboard computing engine. Ingests full-frame images from all 16 CCDs, performs real-time pixel binning and lossless compression, buffering 192 GB of science data per orbit.",
    milestonesUk: [
      "Обробка понад 100 терабайт сирих зображень за 6+ років роботи",
      "Автономна реєстрація швидких транзитів та спалахів супернових",
    ],
    milestonesEn: [
      "Processed 100+ Terabytes of raw full-frame astronomical images",
      "Autonomous detection of stellar flares, supernovae, and near-Earth asteroids",
    ],
  },
  {
    id: "kaband",
    num: "07",
    pinX: 20,
    pinY: 52,
    nameUk: "Антена зв'язку Ka-діапазону (100 Mbps)",
    nameEn: "Ka-Band High-Gain Downlink Dish (100 Mbps)",
    tagUk: "ВИСОКОШВИДКІСНИЙ РАДІОЛІНК",
    tagEn: "KA-BAND TELEMETRY",
    contractor: "Orbital ATK / NASA DSN",
    optics: "0.7-метрова дзеркальна параболічна антена",
    fov: "Наведення на станції DSN з точністю 0.2°",
    detectors: "Двовісний поворотний механізм",
    bandpass: "Частота 26.5 GHz (Ka-Band)",
    operatingTemp: "+20 °C",
    descUk:
      "Високопродуктивна антена, що активується під час 16-годинного зближення з Землею на перигеї. Передає весь накопичений за 13.7 доби масив наукових даних на швидкості 100 Мбіт/с через NASA Deep Space Network.",
    descEn:
      "High-throughput 0.7-meter dish operating at 26 GHz. Fires during the 16-hour perigee flyby, dumping the entire 13.7-day science buffer at 100 Mbps to NASA DSN ground stations.",
    milestonesUk: [
      "Скидання понад 1.3 ТБ наукових даних за кожен 16-годинний контакт",
      "Нульова втрата фотометричних пакетів за понад 85 секторів місії",
    ],
    milestonesEn: [
      "Transfers 1.3 Terabytes of raw science per 16-hour perigee contact",
      "Zero packet loss maintained across 85+ observing sectors",
    ],
  },
  {
    id: "solar",
    num: "08",
    pinX: 22,
    pinY: 82,
    nameUk: "Сонячні батареї та шина живлення LEOStar-2",
    nameEn: "Solar Arrays & LEOStar-2 Power Bus",
    tagUk: "ЕЛЕКТРОЖИВЛЕННЯ",
    tagEn: "SOLAR POWER",
    contractor: "Northrop Grumman Innovation Systems",
    optics: "Два крила високоефективних фотоелементів",
    fov: "Фіксовані сонячні панелі (розмах 3.9 м)",
    detectors: "Трикаскадні фотоелементи GaAs",
    bandpass: "Потужність 415 Вт (споживання 290 Вт)",
    operatingTemp: "+45 °C",
    descUk:
      "Два крила сонячних батарей на платформі Orbital LEOStar-2 генерують 415 Вт енергії, живлячи термостабілізатори камер, комп'ютери та реакційні маховики орієнтації.",
    descEn:
      "Twin solar wings on the LEOStar-2 bus generating 415 Watts of continuous power, providing comfortable margin for 290W peak payload operations.",
    milestonesUk: [
      "Бездоганна робота системи орієнтації з точністю дрейфу менше 3 кут. сек",
      "Енергозабезпечення розширеної місії TESS до 2026+ року",
    ],
    milestonesEn: [
      "Precision 3-axis pointing with jitter under 3 arcseconds",
      "Continuous power sustaining TESS's extended mission into 2026+",
    ],
  },
];

export default function TessCamerasPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedId, setSelectedId] = useState("cam1");

  const current = CAMERAS_DATA.find((c) => c.id === selectedId) || CAMERAS_DATA[0];

  return (
    <div className="tess-wrap">
      {/* Header */}
      <div className="tess-section-head mission-section-head">
        <div className="tess-badge tess-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="tess-dot pulse accent" />
          <span>{missionText(isUk ? "НАУКОВЕ НАВАНТАЖЕННЯ // 4× CCD КАМЕРИ // РОЗДІЛ 05" : "SCIENTIFIC PAYLOAD // 4× CCD CAMERAS // SECTION 05", isUk)}</span>
        </div>
        <h2 className="tess-section-title mission-section-title">
          {missionText(isUk ? "Чотирикамерна Оптична Система: 67 Мільйонів Пікселів" : "Four-Camera Optical Array: 67-Megapixel Sky Survey", isUk)}
        </h2>
        <p className="tess-section-sub mission-section-description">
          {missionText(isUk
            ? "Чотири ширококутні камери MIT із кастомними 7-лінзовими об'єктивами f/1.4 об'єднані у вертикальний масив. Разом вони формують гігантське поле зору 24°×96°, що охоплює смугу неба від площини екліптики до самого полюса."
            : "Four wide-field MIT cameras equipped with custom 7-lens f/1.4 optical assemblies form a vertical array mapping a colossal 24°×96° stripe of the heavens from the ecliptic plane directly to the pole.", isUk)}
        </p>
      </div>

      {/* Interactive 2D Spacecraft Schematic Blueprint with Hot Pins */}
      <div
        className="tess-glass-panel mission-panel"
        style={{
          position: "relative",
          padding: "24px 20px",
          marginBottom: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "auto",
            minHeight: 280,
            background: "#080913",
            borderRadius: 12,
            border: "1px solid rgba(255, 255, 255, 0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Schematic SVG Vector Blueprint of TESS */}
          <svg viewBox="0 0 940 320" style={{ width: "100%", height: "100%", maxHeight: 340, display: "block" }}>
            <defs>
              <pattern id="tessGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="940" height="320" fill="url(#tessGrid)" />

            {/* Spacecraft Bus (LEOStar-2 Cube) */}
            <rect x="240" y="140" width="160" height="110" rx="6" fill="rgba(18, 20, 42, 0.85)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
            <text x="320" y="200" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="monospace" textAnchor="middle">
              LEOStar-2 BUS
            </text>

            {/* Solar Arrays (Left & Right Wings) */}
            <polygon points="80,165 240,175 240,215 80,225" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
            <polygon points="400,175 560,165 560,225 400,215" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
            {/* Grid on panels */}
            <line x1="130" y1="168" x2="130" y2="222" stroke="rgba(16, 185, 129, 0.4)" />
            <line x1="180" y1="171" x2="180" y2="219" stroke="rgba(16, 185, 129, 0.4)" />
            <line x1="450" y1="171" x2="450" y2="219" stroke="rgba(16, 185, 129, 0.4)" />
            <line x1="500" y1="168" x2="500" y2="222" stroke="rgba(16, 185, 129, 0.4)" />

            {/* Ka-Band Dish Antenna on left strut */}
            <path d="M 190 130 Q 170 160 190 190" fill="none" stroke="#06b6d4" strokeWidth="3" />
            <line x1="190" y1="160" x2="240" y2="160" stroke="#06b6d4" strokeWidth="2" />
            <circle cx="180" cy="160" r="3" fill="#06b6d4" />

            {/* Camera Assembly Hood Platform */}
            <polygon points="310,140 430,70 550,140" fill="rgba(6, 182, 212, 0.12)" stroke="#06b6d4" strokeWidth="1.5" />

            {/* 4 Optical Camera Barrels & Hoods */}
            {/* Cam 1 */}
            <rect x="350" y="110" width="32" height="48" rx="3" fill="#10b981" opacity="0.8" />
            <polygon points="346,110 386,110 392,90 340,90" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1" />

            {/* Cam 2 */}
            <rect x="410" y="95" width="32" height="48" rx="3" fill="#10b981" opacity="0.8" />
            <polygon points="406,95 446,95 452,75 400,75" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1" />

            {/* Cam 3 */}
            <rect x="470" y="80" width="32" height="48" rx="3" fill="#10b981" opacity="0.8" />
            <polygon points="466,80 506,80 512,60 460,60" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1" />

            {/* Cam 4 */}
            <rect x="530" y="65" width="32" height="48" rx="3" fill="#10b981" opacity="0.8" />
            <polygon points="526,65 566,65 572,45 520,45" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1" />

            {/* Star Tracker Heads */}
            <circle cx="280" cy="130" r="6" fill="#8b5cf6" />
            <circle cx="300" cy="125" r="6" fill="#8b5cf6" />

            {/* Field of View Ray Cones Shooting Upwards */}
            <polygon points="340,90 392,90 440,15 280,15" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeDasharray="3 3" />
            <polygon points="400,75 452,75 520,15 350,15" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeDasharray="3 3" />
            <polygon points="460,60 512,60 600,15 420,15" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeDasharray="3 3" />
            <polygon points="520,45 572,45 680,15 490,15" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeDasharray="3 3" />
            <text x="480" y="25" fill="var(--tess-accent)" fontSize="10.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              24° × 96° COMBINED FOV SWATH
            </text>
          </svg>

          {/* Interactive Pins Overlaid */}
          {CAMERAS_DATA.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                className={`tess-pin ${isSelected ? "active" : ""}`}
                style={{
                  left: `${item.pinX}%`,
                  top: `${item.pinY}%`,
                }}
                onClick={() => setSelectedId(item.id)}
                title={isUk ? item.nameUk : item.nameEn}
                aria-label={isUk ? item.nameUk : item.nameEn}
              >
                {missionText(item.num, isUk)}
              </button>
            );
          })}
        </div>

        {/* Pin legend pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 14,
            justifyContent: "center",
          }}
        >
          {CAMERAS_DATA.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tess-preset-btn ${item.id === selectedId ? "active" : ""}`}
              onClick={() => setSelectedId(item.id)}
            >
              <span style={{ fontWeight: 700, marginRight: 4 }}>{missionText(item.num, isUk)}.</span>
              <span>{missionText(item.id.toUpperCase(), isUk)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Component Detail Dossier Card */}
      <div className="tess-glass-panel mission-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span className="tess-badge tess-badge-accent mission-badge">
                {missionText(isUk ? current.tagUk : current.tagEn, isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--gold)" }}>
                {missionText(current.contractor, isUk)}
              </span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {missionText(isUk ? current.nameUk : current.nameEn, isUk)}
            </h3>
          </div>

          {onOpen3D && (
            <button
              type="button"
              className="tess-btn-secondary mission-btn-secondary"
              onClick={() => onOpen3D(current.id)}
            >
              <span aria-hidden="true">⛶</span>
              <span>{missionText(isUk ? "Оглянути у 3D" : "Inspect in 3D", isUk)}</span>
            </button>
          )}
        </div>

        <p style={{ fontFamily: "var(--font-body)", fontSize: 14.5, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 20px" }}>
          {missionText(isUk ? current.descUk : current.descEn, isUk)}
        </p>

        {/* Key Specs Grid */}
        <div className="mission-grid"
          style={{
            display: "grid",
            "--mission-columns": "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
            marginBottom: 20,
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 0",
          }}
        >
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Оптична система" : "Optical Assembly", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 14.5, fontWeight: 700, color: "var(--tess-accent)", marginTop: 4 }}>
              {missionText(current.optics, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Поле зору (FOV)" : "Field of View", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 14.5, fontWeight: 700, color: "var(--tess-gold)", marginTop: 4 }}>
              {missionText(current.fov, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Детектори CCD" : "Focal Plane CCDs", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 14.5, fontWeight: 700, color: "var(--tess-cyan)", marginTop: 4 }}>
              {missionText(current.detectors, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Робоча температура" : "Operating Temp", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 14.5, fontWeight: 700, color: "var(--text)", marginTop: 4 }}>
              {missionText(current.operatingTemp, isUk)}
            </div>
          </div>
        </div>

        {/* Scientific Discoveries & Milestones */}
        <div>
          <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)", textTransform: "uppercase", marginBottom: 10 }}>
            {missionText(isUk ? "Ключові Досягнення Модуля:" : "Component Key Achievements:", isUk)}
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8 }}>
            {(isUk ? current.milestonesUk : current.milestonesEn).map((m, idx) => (
              <li key={idx} style={{ fontSize: 13.5, color: "var(--text-dim)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--text)" }}>{missionText(m, isUk)}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
