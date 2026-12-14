import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const INSTRUMENTS_DATA = [
  {
    id: "acis",
    num: "01",
    pinX: 86,
    pinY: 48,
    nameUk: "ACIS (ПЗЗ-спектрометр зображення)",
    nameEn: "ACIS (Advanced CCD Imaging Spectrometer)",
    tagUk: "ГОЛОВНИЙ ПЗЗ-ДЕТЕКТОР",
    tagEn: "PRIMARY CCD SPECTROMETER",
    institute: "Penn State University / MIT Kavli Institute",
    energyBand: "0.2 - 10.0 keV",
    resolution: "0.492 arcsec / піксель",
    operatingTemp: "-119.7 °C (153.4 K)",
    fov: "16.9 × 16.9 кут. мін (ACIS-I)",
    descUk:
      "Серце обсерваторії. Масив із 10 кремнієвих ПЗЗ-матриць (4 у блоці ACIS-I для широких панорамних знімків та 6 у лінійці ACIS-S для спектроскопії з ґратками HETG). Фіксує координати кожного окремого рентгенівського фотона, його точний час прибуття та індивідуальну енергію.",
    descEn:
      "Chandra's primary workhorse detector. Contains 10 silicon charge-coupled devices (ACIS-I 4-chip imaging array and ACIS-S 6-chip spectroscopy array). Measures photon position, time of arrival, and precise energy of each individual incoming X-ray photon.",
    milestonesUk: [
      "Картографування гарячого міжгалактичного газу в скупченні Куля (Bullet Cluster)",
      "Відкриття надмасивної чорної діри Стрілець A* у спалахах рентгенівського випромінювання",
      "Фіксація хімічного складу уламків наднової Кассіопея A (Si, S, Ar, Ca, Fe)",
    ],
    milestonesEn: [
      "X-ray gas shock mapping in the Bullet Cluster proving Dark Matter",
      "Detection of flares from Sagittarius A* supermassive black hole at galactic center",
      "Elemental nucleosynthesis mapping in Cassiopeia A (Si, S, Ar, Ca, Fe)",
    ],
  },
  {
    id: "hrc",
    num: "02",
    pinX: 88,
    pinY: 62,
    nameUk: "HRC (Камера надвисокої роздільності)",
    nameEn: "HRC (High Resolution Camera)",
    tagUk: "МІКРОКАНАЛЬНИЙ ДЕТЕКТОР",
    tagEn: "MICROCHANNEL PLATE DETECTOR",
    institute: "Smithsonian Astrophysical Observatory (SAO)",
    energyBand: "0.06 - 10.0 keV",
    resolution: "< 0.4 arcsec (Часовий дозвіл 16 мкс)",
    operatingTemp: "-15 °C",
    fov: "30 × 30 кут. мін (HRC-I)",
    descUk:
      "Два мікроканальні пластинчасті детектори (MCP) із мільйонами мініатюрних свинцево-скляних трубок. Забезпечує неперевершену кутову роздільність краще 0.4″ та надшвидку реєстрацію часу з точністю до 16 мікросекунд, що критично важливо для вивчення мілісекундних пульсарів.",
    descEn:
      "Utilizes two microchannel plates (MCPs) with millions of microscopic lead-glass tubes. Delivers sub-arcsecond spatial resolution (<0.4″) and ultra-fast timing down to 16 microseconds, ideal for studying fast-spinning pulsars and low-surface-brightness X-ray sources.",
    milestonesUk: [
      "Фіксація 30-герцового пульсара у центрі Крабоподібної туманності",
      "Таймінг акреційних дисків рентгенівських подвійних систем",
      "Виявлення тонких рентгенівських струменів у Centaurus A",
    ],
    milestonesEn: [
      "30 Hz pulsar timing in the core of the Crab Nebula",
      "High-speed variability in neutron star and black hole binaries",
      "Sub-arcsecond collimated jet profiling in Centaurus A",
    ],
  },
  {
    id: "hetg",
    num: "03",
    pinX: 68,
    pinY: 42,
    nameUk: "HETG (Дифракційні ґратки високих енергій)",
    nameEn: "HETG (High Energy Transmission Grating)",
    tagUk: "СПЕКТРОСКОПІЯ ВИСОКИХ ЕНЕРГІЙ",
    tagEn: "HIGH ENERGY SPECTROSCOPY",
    institute: "MIT Kavli Institute for Astrophysics and Space Research",
    energyBand: "0.4 - 10.0 keV (1.2 - 31 Å)",
    resolution: "E / ΔE до 1000",
    operatingTemp: "+20 °C (пасивний модуль)",
    fov: "Дисперсійний спектрометр",
    descUk:
      "Модуль із 336 золотих мікроґраток, що вводяться у світловий пучок позаду дзеркал HRMA. Розщеплює рентгенівське світло на неперевершений дифракційний спектр із роздільною здатністю до 1000, вимірюючи швидкість плазми за ефектом Доплера до 50 км/с.",
    descEn:
      "Swing-in mechanism carrying 336 gold transmission grating facets behind the mirrors. Disperses incoming X-rays across ACIS-S with resolving power up to 1000, measuring Doppler plasma velocities down to 50 km/s in stellar winds and black hole coronas.",
    milestonesUk: [
      "Визначення швидкості витоку плазми з активних ядер галактик",
      "Вимірювання релятивістського розширення лінії заліза Fe Kα",
      "Діагностика густини та температури корональних петель зір",
    ],
    milestonesEn: [
      "Measurement of ultra-fast outflows from active galactic nuclei",
      "Relativistic broadening of the iron Fe Kα emission line",
      "Direct density and temperature diagnostics of stellar coronae",
    ],
  },
  {
    id: "letg",
    num: "04",
    pinX: 70,
    pinY: 58,
    nameUk: "LETG (Дифракційні ґратки низьких енергій)",
    nameEn: "LETG (Low Energy Transmission Grating)",
    tagUk: "М'ЯКА РЕНТГЕНІВСЬКА СПЕКТРОСКОПІЯ",
    tagEn: "SOFT X-RAY SPECTROSCOPY",
    institute: "SRON (Нідерланди) / MPE Garching (Німеччина)",
    energyBand: "0.07 - 0.2 keV (6 - 170 Å)",
    resolution: "E / ΔE до 2000",
    operatingTemp: "+20 °C (пасивний модуль)",
    fov: "Дисперсійний спектрометр",
    descUk:
      "540 субмікронних золотих ґраток, оптимізованих для найм'якшого рентгенівського та екстремального ультрафіолетового діапазону. Спільно з HRC-S розкриває тонкі спектральні лінії поглинання міжгалактичного середовища (WHIM).",
    descEn:
      "Comprises 540 sub-micron freestanding gold grating facets optimized for soft X-rays and extreme UV (up to 170 Å). Paired with HRC-S to probe the Warm-Hot Intergalactic Medium (WHIM) and white dwarf atmospheres.",
    milestonesUk: [
      "Виявлення 'втраченої баріонної матерії' у тепло-гарячому міжгалактичному газі (WHIM)",
      "Спектроскопія атмосфер ізольованих нейтронних зір та білих карликів",
      "Дослідження рентгенівського свічення комет при перезарядці сонячного вітру",
    ],
    milestonesEn: [
      "Detection of missing baryonic matter in WHIM cosmic web filaments",
      "High-resolution spectra of isolated neutron star atmospheres",
      "Cometary charge exchange X-ray emissions in the Solar System",
    ],
  },
  {
    id: "hrma",
    num: "05",
    pinX: 32,
    pinY: 50,
    nameUk: "HRMA (Дзеркальна збірка високої роздільності)",
    nameEn: "HRMA (High Resolution Mirror Assembly)",
    tagUk: "ВОЛЬТЕР-I ДЗЕРКАЛЬНИЙ БЛОК",
    tagEn: "WOLTER-I MIRROR ASSEMBLY",
    institute: "Eastman Kodak / TRW / SAO",
    energyBand: "0.1 - 10.0 keV",
    resolution: "0.492″ FWHM (Фокусна відстань 10.05 м)",
    operatingTemp: "+21.1 °C (термостабілізація ±0.5°C)",
    fov: "1 градус (Діаметри 0.65 - 1.20 м)",
    descUk:
      "4 вкладені циліндричні пари параболоїд-гіперболоїд із дзеркального скла Zerodur з чистим іридієвим покриттям. Оптична точність 0.5 кут. сек дозволяє розгледіти форму акреційних дисків і деталі залишків наднових.",
    descEn:
      "Four nested pairs of Zerodur grazing-incidence mirrors coated in iridium. Thermally stabilized to 21°C, this 10-meter focal length optic provides 0.5 arcsecond imaging that remains unsurpassed by any X-ray telescope.",
    milestonesUk: [
      "Створення найчіткіших у світі рентгенівських портретів космосу",
      "Збереження оптичного юстування без деградації понад 25 років",
    ],
    milestonesEn: [
      "Highest angular resolution X-ray imaging in astronomical history",
      "Zero optical alignment degradation across 25+ years in flight",
    ],
  },
  {
    id: "pcad",
    num: "06",
    pinX: 38,
    pinY: 26,
    nameUk: "PCAD / ACA (Система орієнтації та зоряна камера)",
    nameEn: "PCAD / ACA (Pointing Control & Aspect Determination)",
    tagUk: "ЗОРЯНЕ НАВЕДЕННЯ 0.14″",
    tagEn: "ASPECT STAR TRACKING",
    institute: "Ball Aerospace / Northrop Grumman",
    energyBand: "Оптичний діапазон (Зоряний трекер)",
    resolution: "0.14″ точність прив'язки координат",
    operatingTemp: "-10 °C",
    fov: "1.4° × 1.4° зоряне поле",
    descUk:
      "Зоряний аспектний датчик (Aspect Camera) разом із гіроскопами та маховиками безперервно відстежує положення зір під час експозицій, забезпечуючи точність прив'язки рентгенівських фотонів до 0.14 кутової секунди.",
    descEn:
      "11.2 cm optical aspect camera paired with inertial reference units and reaction wheels. Continually measures guide star positions to reconstruct photon arrival coordinates with 0.14 arcsecond celestial fidelity.",
    milestonesUk: [
      "Надточне наведення на ціль з дрейфом менше 0.14″",
      "Надійна робота системи орієнтації протягом чверті століття",
    ],
    milestonesEn: [
      "Absolute celestial position reconstruction down to 0.14″",
      "Flawless gyroscopic pointing operations across 25+ years",
    ],
  },
  {
    id: "ephin",
    num: "07",
    pinX: 52,
    pinY: 28,
    nameUk: "EPHIN (Радіаційний монітор електронів і протонів)",
    nameEn: "EPHIN (Electron Proton Helium Instrument)",
    tagUk: "РАДІАЦІЙНИЙ СЕНСОР",
    tagEn: "SPACE ENVIRONMENT SENSOR",
    institute: "University of Kiel (Німеччина)",
    energyBand: "0.15 - 50 MeV (Корпускулярне випромінювання)",
    resolution: "Потік заряджених частинок",
    operatingTemp: "+15 °C",
    fov: "83° конус огляду",
    descUk:
      "Спеціальний радіаційний страж Chandra. Безперервно вимірює рівень сонячних протонів та електронів, що наближаються до апарата, і автоматично надсилає команду сховати чутливі детектори ACIS та HRC у захисний саркофаг у разі сонячної бурі.",
    descEn:
      "Chandra's onboard radiation sentry. Continually senses fluxes of cosmic rays, electrons, and solar energetic protons. Automatically triggers instrument safing whenever radiation thresholds threaten ACIS or HRC detectors.",
    milestonesUk: [
      "Захист ПЗЗ-матриць ACIS від пошкодження під час понад 100 потужних сонячних спалахів",
      "Моніторинг межі магнітосфери Землі вздовж 64-годинної орбіти",
    ],
    milestonesEn: [
      "Autonomous instrument protection during 100+ major solar particle storms",
      "Magnetospheric boundary mapping along the 64-hour orbital path",
    ],
  },
  {
    id: "hga",
    num: "08",
    pinX: 20,
    pinY: 75,
    nameUk: "HGA & Сонячні панелі (Живлення та зв'язок)",
    nameEn: "HGA & Solar Arrays (Power & Telemetry)",
    tagUk: "ЕНЕРГЕТИКА ТА ЗВ'ЯЗОК",
    tagEn: "POWER & COMMUNICATIONS",
    institute: "TRW / NASA Marshall SFC",
    energyBand: "S-діапазон (2.2 GHz)",
    resolution: "1.024 Mbps скидання даних",
    operatingTemp: "Панелі +50 °C / Корпус +20 °C",
    fov: "Дві двосекційні кремнієві панелі (2350 Вт)",
    descUk:
      "Дві поворотні сонячні батареї розмахом 19.5 метрів виробляють 2350 Вт чистої електроенергії на початку місії. Антени низького й високого підсилення скидають понад 1.8 Гбіт накопичених наукових даних за кожен 8-годинний сеанс контакту з DSN.",
    descEn:
      "Twin solar wings spanning 19.5 meters delivering 2,350 Watts at start-of-life. S-band high and low gain antennas download up to 1.8 Gbits of scientific data per pass via NASA's Deep Space Network stations.",
    milestonesUk: [
      "Безперебійне енергопостачання обсерваторії протягом 25+ років",
      "Скидання понад 25 000 повних сесій наукових спостережень без втрат",
    ],
    milestonesEn: [
      "Continuous power generation across 25+ orbital years",
      "Downlink of over 25,000 deep scientific observations without data loss",
    ],
  },
];

export default function ChandraInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedId, setSelectedId] = useState("acis");

  const current = INSTRUMENTS_DATA.find((item) => item.id === selectedId) || INSTRUMENTS_DATA[0];

  return (
    <div className="chandra-wrap">
      {/* Header */}
      <div className="chandra-section-head mission-section-head">
        <div className="chandra-badge chandra-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="chandra-dot pulse accent" />
          <span>{missionText(isUk ? "НАУКОВИЙ КОМПЛЕКС ТА ДЕТЕКТОРИ // РОЗДІЛ 04" : "SCIENTIFIC PAYLOAD SUITE // SECTION 04", isUk)}</span>
        </div>
        <h2 className="chandra-section-title mission-section-title">
          {missionText(isUk ? "Модуль Наукових Інструментів (SIM) та Фокальна Площина" : "Science Instrument Module (SIM) & Focal Plane Suite", isUk)}
        </h2>
        <p className="chandra-section-sub mission-section-description">
          {missionText(isUk
            ? "У фокальній площині 10-метрового рентгенівського телескопа розташований рухомий стіл Science Instrument Module (SIM), що позиціонує потрібний детектор під сфокусований пучок фотонів з мікронною точністю."
            : "At the focus of the 10.05-meter optical bench sits the Science Instrument Module (SIM) translation table, positioning imaging spectrometers and microchannel plates into the sub-arcsecond focal cone with micron precision.", isUk)}
        </p>
      </div>

      {/* Interactive 2D Spacecraft Anatomy Schematic with Hot Pins */}
      <div
        className="chandra-glass-panel mission-panel"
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
          {/* Schematic SVG Vector Blueprint of Chandra */}
          <svg viewBox="0 0 940 320" style={{ width: "100%", height: "100%", maxHeight: 340, display: "block" }}>
            {/* Background grid */}
            <defs>
              <pattern id="chandraGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="940" height="320" fill="url(#chandraGrid)" />

            {/* Telescope Barrel Structure */}
            {/* Sunshade Door / Forward Contamination Cover */}
            <polygon points="120,70 180,90 180,230 120,250" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="120" y1="70" x2="100" y2="40" stroke="#38bdf8" strokeWidth="2" />

            {/* HRMA Mirror Outer Barrel */}
            <rect x="180" y="90" width="160" height="140" rx="4" fill="rgba(232, 185, 77, 0.12)" stroke="#e8b94d" strokeWidth="2" />
            <text x="260" y="165" fill="#e8b94d" fontSize="12" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              HRMA OPTICS
            </text>

            {/* Spacecraft Central Support Cylinder / Truss */}
            <polygon points="340,100 680,115 680,205 340,220" fill="rgba(18, 20, 42, 0.7)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <line x1="420" y1="104" x2="420" y2="216" stroke="rgba(255,255,255,0.15)" />
            <line x1="500" y1="107" x2="500" y2="213" stroke="rgba(255,255,255,0.15)" />
            <line x1="580" y1="111" x2="580" y2="209" stroke="rgba(255,255,255,0.15)" />

            {/* Transmission Gratings Module (HETG / LETG) */}
            <rect x="345" y="103" width="25" height="114" fill="rgba(168, 85, 247, 0.25)" stroke="#a855f7" strokeWidth="1.5" />

            {/* Science Instrument Module (SIM) at the aft */}
            <rect x="680" y="85" width="160" height="150" rx="6" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="2" />
            <text x="760" y="165" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              SIM MODULE
            </text>

            {/* Solar Arrays (Top and Bottom wings) */}
            <polygon points="260,30 330,30 310,90 280,90" fill="rgba(0, 240, 255, 0.15)" stroke="#00f0ff" strokeWidth="1.5" />
            <polygon points="260,290 330,290 310,230 280,230" fill="rgba(0, 240, 255, 0.15)" stroke="#00f0ff" strokeWidth="1.5" />

            {/* High Gain Antenna Dish */}
            <path d="M 170 240 Q 150 270 170 300" fill="none" stroke="#e8b94d" strokeWidth="3" />
            <line x1="170" y1="270" x2="190" y2="270" stroke="#e8b94d" strokeWidth="2" />

            {/* Aspect Camera (PCAD) on side */}
            <rect x="330" y="70" width="40" height="25" rx="3" fill="#4fd1c5" opacity="0.6" />
          </svg>

          {/* Interactive Pins Overlaid */}
          {INSTRUMENTS_DATA.map((inst) => {
            const isSelected = inst.id === selectedId;
            return (
              <button
                key={inst.id}
                type="button"
                className={`chandra-pin ${isSelected ? "active" : ""}`}
                style={{
                  left: `${inst.pinX}%`,
                  top: `${inst.pinY}%`,
                }}
                onClick={() => setSelectedId(inst.id)}
                title={isUk ? inst.nameUk : inst.nameEn}
                aria-label={isUk ? inst.nameUk : inst.nameEn}
              >
                {missionText(inst.num, isUk)}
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
          {INSTRUMENTS_DATA.map((inst) => (
            <button
              key={inst.id}
              type="button"
              className={`chandra-preset-btn ${inst.id === selectedId ? "active" : ""}`}
              onClick={() => setSelectedId(inst.id)}
            >
              <span style={{ fontWeight: 700, marginRight: 4 }}>{missionText(inst.num, isUk)}.</span>
              <span>{missionText(inst.id.toUpperCase(), isUk)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Instrument Detail Dossier Card */}
      <div className="chandra-glass-panel chandra-instrument-panel mission-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span className="chandra-badge chandra-badge-accent mission-badge">
                {missionText(isUk ? current.tagUk : current.tagEn, isUk)}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--gold)" }}>
                {missionText(current.institute, isUk)}
              </span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {missionText(isUk ? current.nameUk : current.nameEn, isUk)}
            </h3>
          </div>

          {onOpen3D && (
            <button
              type="button"
              className="chandra-btn-secondary mission-btn-secondary"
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
              {missionText(isUk ? "Енергетичний діапазон" : "Energy Range", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--chandra-accent)", marginTop: 4 }}>
              {missionText(current.energyBand, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Роздільна здатність" : "Resolution", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--gold)", marginTop: 4 }}>
              {missionText(current.resolution, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Робоча температура" : "Operating Temperature", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--chandra-teal)", marginTop: 4 }}>
              {missionText(current.operatingTemp, isUk)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "Поле зору (FOV)" : "Field of View", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--text)", marginTop: 4 }}>
              {missionText(current.fov, isUk)}
            </div>
          </div>
        </div>

        {/* Scientific Discoveries & Milestones */}
        <div>
          <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)", textTransform: "uppercase", marginBottom: 10 }}>
            {missionText(isUk ? "Головні Наукові Тріумфи Приладу:" : "Instrument Key Breakthroughs:", isUk)}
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
