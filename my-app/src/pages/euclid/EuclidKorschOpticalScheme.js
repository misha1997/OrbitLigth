import { useState } from "react";
import { useTranslation } from "react-i18next";

const OPTICAL_ELEMENTS = [
  {
    id: "m1",
    num: "01",
    nameUk: "Первинне Дзеркало M1 (Primary Mirror)",
    nameEn: "Primary Mirror M1 (Aperture)",
    roleUk: "Збір та первинне фокусування світлового пучка",
    roleEn: "Light gathering and primary convergence",
    material: "Sintered Silicon Carbide (SiC)",
    diameter: "1.20 m",
    focalLength: "f/20.4 (system)",
    operatingTemp: "-140 °C (133 K)",
    descUk:
      "Увігнуте параболічне дзеркало діаметром 1.20 м зі спеченого карбіду кремнію (SiC), вкрите захищеним сріблом (protected silver). Забезпечує світлосилу та збирає найтьмяніші фотони від галактик віком до 10 млрд років.",
    descEn:
      "A 1.20-meter concave parabolic mirror crafted from sintered silicon carbide (SiC) with a high-reflectivity protected silver coating, gathering photons from galaxies across 10 billion years of cosmic time.",
  },
  {
    id: "m2",
    num: "02",
    nameUk: "Вторинне Дзеркало M2 (Secondary Mirror)",
    nameEn: "Secondary Mirror M2 (Convex)",
    roleUk: "Зворотне відбиття крізь отвір M1",
    roleEn: "Beam redirection through M1 central bore",
    material: "Sintered Silicon Carbide (SiC)",
    diameter: "0.35 m",
    focalLength: "Hyperbolic profile",
    operatingTemp: "-140 °C (133 K)",
    descUk:
      "Опукле гіперболічне дзеркало, закріплене на вуглепластиковій розтяжці перед M1. Збільшує фокусну відстань і спрямовує світловий конус назад крізь центральний отвір M1 до третинного дзеркала M3.",
    descEn:
      "Convex hyperbolic mirror mounted on a rigid spider ahead of M1. Magnifies the effective focal length and directs light back through M1's central aperture toward the tertiary optics.",
  },
  {
    id: "fom",
    num: "03",
    nameUk: "Плоске Дзеркало Зламу FOM (Folding Mirror)",
    nameEn: "Folding Flat Mirror FOM",
    roleUk: "Компактизація оптичного тракту",
    roleEn: "Optical path compact folding",
    material: "Sintered Silicon Carbide (SiC)",
    diameter: "0.28 m",
    focalLength: "Flat (∞)",
    operatingTemp: "-140 °C (133 K)",
    descUk:
      "Високоточне плоске дзеркало зламу оптичної осі. Забезпечує надкомпактне розміщення всього оптичного тракту довжиною 24.5 метра всередині 3-метрового простору телескопа.",
    descEn:
      "Precision flat mirror that folds the optical beam, packaging the effective 24.5-meter focal length into a compact 3-meter spacecraft volume.",
  },
  {
    id: "m3",
    num: "04",
    nameUk: "Третинне Дзеркало M3 (Tertiary Mirror)",
    nameEn: "Tertiary Mirror M3 (Anastigmat)",
    roleUk: "Виправлення аберацій та формувальний фокус",
    roleEn: "Anastigmatic aberration correction",
    material: "Sintered Silicon Carbide (SiC)",
    diameter: "0.48 m",
    focalLength: "Ellipsoidal corrector",
    operatingTemp: "-140 °C (133 K)",
    descUk:
      "Третинне дзеркало схеми Корша. Усуває кому, сферичну аберацію та астигматизм по всьому полю 0.53 кв. градуса, створюючи ідеальне дифракційне зображення для обох наукових приладів.",
    descEn:
      "The critical third element of the Korsch TMA. Fully corrects spherical aberration, coma, and astigmatism across the wide 0.53 deg² field of view, delivering diffraction-limited images.",
  },
  {
    id: "dichroic",
    num: "05",
    nameUk: "Дихроїчний Поділювач Променя (Dichroic Beamsplitter)",
    nameEn: "Dichroic Beamsplitter (900 nm Cutoff)",
    roleUk: "Спектральний поділ на VIS (<900 нм) та NISP (>900 нм)",
    roleEn: "Spectral separation to VIS (<900nm) and NISP (>900nm)",
    material: "Fused Silica with multi-layer dielectric interference coating",
    diameter: "0.18 m (at 45° angle)",
    focalLength: "Dichroic plate (T > 95% NIR / R > 95% VIS)",
    operatingTemp: "-135 °C (138 K)",
    descUk:
      "Серце подвійної системи Euclid: інтерференційний фільтр під кутом 45°, який відбиває видиме світло (550–900 нм) на матрицю VIS, а інфрачервоне світло (920–2000 нм) безперешкодно пропускає крізь себе на NISP. Це дозволяє обом приладам знімати одну й ту саму ділянку неба одночасно!",
    descEn:
      "The optical heart of Euclid. A 45° dielectric interference plate that reflects visible light (550–900 nm) up into VIS while transmitting near-infrared light (920–2000 nm) directly into NISP, giving both cameras identical fields of view simultaneously.",
  },
  {
    id: "vis_fpa",
    num: "06",
    nameUk: "Фокальна Площина VIS (609 MP, 36 CCDs)",
    nameEn: "VIS Focal Plane Array (609 MP)",
    roleUk: "Оптична камера високої просторової роздільності (0.1″/px)",
    roleEn: "High-resolution visible camera (0.1 arcsec/px)",
    material: "36 × e2v CCD273-84 (4096×4132 px each)",
    diameter: "6 × 6 mosaic (0.53 deg²)",
    focalLength: "550–900 nm passband",
    operatingTemp: "-120 °C (153 K, passive radiator)",
    descUk:
      "Гігапіксельна матриця для вимірювання форми 1.5 млрд галактик. Фіксує субпіксельний космічний зсув (гравітаційне лінзування темної матерії) з абсолютною стабільністю фокусу.",
    descEn:
      "Gigapixel mosaic measuring the ellipticities of 1.5 billion galaxies to reconstruct dark matter tomography through weak gravitational shear.",
  },
  {
    id: "nisp_fpa",
    num: "07",
    nameUk: "Фокальна Площина NISP (65 MP, 16 H2RG)",
    nameEn: "NISP Focal Plane Array (65 MP)",
    roleUk: "Кріогенний спектрофотометр Y, J, H та грізми червоного зсуву",
    roleEn: "Cryogenic NIR photometer (Y,J,H) & slitless grisms",
    material: "16 × Teledyne HAWAII-2RG (2048×2048 px)",
    diameter: "4 × 4 mosaic (0.53 deg²)",
    focalLength: "920–2000 nm (R ~ 250)",
    operatingTemp: "-180 °C (93 K, deep space cold plate)",
    descUk:
      "Кріогенний детекторний блок NISP. Вимірює інфрачервону яскравість у трьох діапазонах Y, J, H та спектроскопічні червоні зсуви для 35 млн галактик за допомогою безщілинних грізмів.",
    descEn:
      "Cryogenic focal plane measuring Y, J, H photometry and spectroscopic redshifts of 35 million galaxies via slitless grisms to calibrate BAO cosmic expansion.",
  },
];

export default function EuclidKorschOpticalScheme() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeElId, setActiveElId] = useState("dichroic");
  const [filterMode, setFilterMode] = useState("all"); // 'all', 'vis', 'nisp'

  const activeEl = OPTICAL_ELEMENTS.find((el) => el.id === activeElId) || OPTICAL_ELEMENTS[4];

  return (
    <div className="mission-module ecl-module soho-module">
      {/* Header */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="psp-badge ecl-badge ecl-badge-accent soho-badge-gold">
            <span className="psp-dot pulse ecl-dot cyan" />
            <span>{isUk ? "ОПТИЧНИЙ ТРАКТ KORSCH TMA // ДИХРОЇЧНИЙ ПОДІЛ" : "KORSCH TMA OPTICAL PATH // DICHROIC BEAMSPLITTER"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
            1.2M SINTERED SILICON CARBIDE (SiC)
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Оптична Схема Телескопа Корша та Дихроїчний Розподіл Променя" : "Korsch TMA Optical Train & Dichroic Beam Separation"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Як світло від далекого Всесвіту збирається 1.2-метровим дзеркалом із карбіду кремнію та ділиться дихроїчним дзеркалом на видимий (VIS) та інфрачервоний (NISP) канали, забезпечуючи одночасне спостереження одного поля зору 0.53 кв. градуса."
            : "How cosmic light is collected by the 1.2m silicon carbide primary mirror and split by a 900 nm dichroic beamsplitter into visible (VIS) and near-infrared (NISP) focal planes simultaneously."}
        </p>
      </div>

      {/* Filter Wavelength Controller */}
      <div
        className="ecl-glass-panel soho-glass-panel"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          padding: "12px 18px",
          marginBottom: 20,
          background: "rgba(10, 14, 26, 0.75)",
          borderColor: "rgba(99, 102, 241, 0.25)",
        }}
      >
        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
          {isUk ? "РЕЖИМ ВІЗУАЛІЗАЦІЇ ПРОМЕНІВ:" : "RAY TRACE FILTER MODE:"}
        </span>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setFilterMode("all")}
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
              cursor: "pointer",
              background: filterMode === "all" ? "var(--ecl-accent, #6366F1)" : "rgba(255, 255, 255, 0.06)",
              color: filterMode === "all" ? "#FFFFFF" : "var(--text)",
              border: filterMode === "all" ? "1px solid var(--ecl-accent)" : "1px solid rgba(255, 255, 255, 0.1)",
              transition: "all 0.2s",
            }}
          >
            {isUk ? "Всі промені (550–2000 нм)" : "All Wavelengths (550–2000 nm)"}
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("vis")}
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
              cursor: "pointer",
              background: filterMode === "vis" ? "rgba(56, 189, 248, 0.25)" : "rgba(255, 255, 255, 0.06)",
              color: filterMode === "vis" ? "var(--ecl-cyan, #38BDF8)" : "var(--text)",
              border: filterMode === "vis" ? "1px solid var(--ecl-cyan)" : "1px solid rgba(255, 255, 255, 0.1)",
              transition: "all 0.2s",
            }}
          >
            {isUk ? "Канал VIS: 550–900 нм (Відбиття)" : "VIS Channel: 550–900 nm (Reflected)"}
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("nisp")}
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
              cursor: "pointer",
              background: filterMode === "nisp" ? "rgba(236, 72, 153, 0.25)" : "rgba(255, 255, 255, 0.06)",
              color: filterMode === "nisp" ? "#F472B6" : "var(--text)",
              border: filterMode === "nisp" ? "1px solid #EC4899" : "1px solid rgba(255, 255, 255, 0.1)",
              transition: "all 0.2s",
            }}
          >
            {isUk ? "Канал NISP: 920–2000 нм (Пропускання)" : "NISP Channel: 920–2000 nm (Transmitted)"}
          </button>
        </div>
      </div>

      {/* Main 2-Column Display: Optical Bench Scheme on Left, Technical Dossier on Right */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 20,
          marginBottom: 24,
        }}
        className="ecl-instrument-cockpit"
      >
        {/* Left: Interactive SVG Optical Bench Ray Tracing */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 20,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-cyan, #38BDF8)", textTransform: "uppercase" }}>
                {isUk ? "ІНТЕРАКТИВНИЙ ОПТИЧНИЙ ТРАКТ TMA KORSCH" : "INTERACTIVE KORSCH TMA RAY TRACE"}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "Натисніть на дзеркало для інформації" : "Click optical element to inspect"}
              </span>
            </div>

            {/* SVG Optical Diagram */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 380,
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid rgba(99, 102, 241, 0.25)",
                background: "radial-gradient(ellipse at 50% 50%, #0D1333 0%, #030712 100%)",
              }}
            >
              <svg viewBox="0 0 700 400" style={{ width: "100%", height: "100%" }}>
                {/* Background Grid */}
                <defs>
                  <pattern id="optGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="20" y2="0" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="0.5" />
                    <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="0.5" />
                  </pattern>
                  <linearGradient id="visBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#818CF8" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="nirBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F472B6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#C084FC" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <rect width="700" height="400" fill="url(#optGrid)" />

                {/* 1. Incoming Cosmic Starlight (Top to M1) */}
                <g opacity="0.6">
                  <line x1="40" y1="90" x2="230" y2="90" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="6 4" />
                  <line x1="40" y1="140" x2="230" y2="140" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="6 4" />
                  <line x1="40" y1="260" x2="230" y2="260" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="6 4" />
                  <line x1="40" y1="310" x2="230" y2="310" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="6 4" />
                  <text x="50" y="75" fill="#FDE047" fontSize="10" fontFamily="var(--font-mono)">
                    {isUk ? "Вхідне космічне світло (550–2000 нм)" : "Incoming Cosmic Light (550-2000 nm)"}
                  </text>
                </g>

                {/* Optical Ray Paths M1 -> M2 -> FOM -> M3 -> Dichroic */}
                <path
                  d="M 240 70 L 100 200 L 240 330"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="1.5"
                  opacity={filterMode === "vis" ? 0.3 : 0.7}
                />
                <path
                  d="M 100 200 L 320 170 L 400 280 L 480 200"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="2"
                  opacity={filterMode === "vis" ? 0.4 : 0.8}
                />

                {/* Dichroic Split: Visible light reflects UP (550-900nm) */}
                {(filterMode === "all" || filterMode === "vis") && (
                  <g>
                    <path
                      d="M 480 200 L 480 70"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="3.5"
                      strokeDasharray="4 2"
                    />
                    <polygon points="475,85 480,70 485,85" fill="#38BDF8" />
                    <text x="500" y="85" fill="#38BDF8" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                      {isUk ? "VIS: 550–900 нм (ВІДБИТТЯ)" : "VIS: 550–900 nm (REFLECTED)"}
                    </text>
                  </g>
                )}

                {/* Dichroic Split: Near-IR light passes THROUGH (920-2000nm) */}
                {(filterMode === "all" || filterMode === "nisp") && (
                  <g>
                    <path
                      d="M 480 200 L 630 200"
                      fill="none"
                      stroke="#EC4899"
                      strokeWidth="3.5"
                      strokeDasharray="4 2"
                    />
                    <polygon points="615,195 630,200 615,205" fill="#EC4899" />
                    <text x="520" y="225" fill="#EC4899" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                      {isUk ? "NISP: 920–2000 нм (ПРОПУСКАННЯ)" : "NISP: 920–2000 nm (TRANSMITTED)"}
                    </text>
                  </g>
                )}

                {/* 1. M1 Primary Mirror */}
                <g
                  onClick={() => setActiveElId("m1")}
                  style={{ cursor: "pointer" }}
                  transform="translate(240, 50)"
                >
                  <path d="M 0 0 Q -25 150 0 300" stroke="#818CF8" strokeWidth="8" fill="none" strokeLinecap="round" />
                  <circle cx="-10" cy="150" r="16" fill={activeElId === "m1" ? "#6366F1" : "#1E293B"} stroke="#818CF8" strokeWidth="2" />
                  <text x="-14" y="154" fill="#FFFFFF" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">M1</text>
                </g>

                {/* 2. M2 Secondary Mirror */}
                <g
                  onClick={() => setActiveElId("m2")}
                  style={{ cursor: "pointer" }}
                  transform="translate(95, 160)"
                >
                  <path d="M 0 0 Q 15 40 0 80" stroke="#818CF8" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <circle cx="8" cy="40" r="14" fill={activeElId === "m2" ? "#6366F1" : "#1E293B"} stroke="#818CF8" strokeWidth="2" />
                  <text x="4" y="44" fill="#FFFFFF" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">M2</text>
                </g>

                {/* 3. FOM Folding Flat Mirror */}
                <g
                  onClick={() => setActiveElId("fom")}
                  style={{ cursor: "pointer" }}
                  transform="translate(315, 145)"
                >
                  <line x1="-15" y1="-25" x2="15" y2="25" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="0" cy="0" r="13" fill={activeElId === "fom" ? "#6366F1" : "#1E293B"} stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="-9" y="3" fill="#FFFFFF" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700">FOM</text>
                </g>

                {/* 4. M3 Tertiary Mirror */}
                <g
                  onClick={() => setActiveElId("m3")}
                  style={{ cursor: "pointer" }}
                  transform="translate(390, 240)"
                >
                  <path d="M -15 0 Q 25 35 -15 70" stroke="#818CF8" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <circle cx="10" cy="35" r="14" fill={activeElId === "m3" ? "#6366F1" : "#1E293B"} stroke="#818CF8" strokeWidth="2" />
                  <text x="6" y="39" fill="#FFFFFF" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700">M3</text>
                </g>

                {/* 5. Dichroic Beamsplitter Filter (45 degrees) */}
                <g
                  onClick={() => setActiveElId("dichroic")}
                  style={{ cursor: "pointer" }}
                  transform="translate(480, 200)"
                >
                  <line x1="-22" y1="-22" x2="22" y2="22" stroke="#F43F5E" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="0" cy="0" r="16" fill={activeElId === "dichroic" ? "#E11D48" : "#1E293B"} stroke="#F43F5E" strokeWidth="2" />
                  <text x="-12" y="4" fill="#FFFFFF" fontSize="9" fontFamily="var(--font-mono)" fontWeight="800">DICH</text>
                </g>

                {/* 6. VIS Focal Plane Array */}
                <g
                  onClick={() => setActiveElId("vis_fpa")}
                  style={{ cursor: "pointer" }}
                  transform="translate(440, 45)"
                >
                  <rect x="0" y="0" width="80" height="22" rx="4" fill={activeElId === "vis_fpa" ? "#0284C7" : "#0F172A"} stroke="#38BDF8" strokeWidth="2" />
                  <text x="8" y="15" fill="#FFFFFF" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">VIS (609 MP)</text>
                </g>

                {/* 7. NISP Focal Plane Array */}
                <g
                  onClick={() => setActiveElId("nisp_fpa")}
                  style={{ cursor: "pointer" }}
                  transform="translate(635, 175)"
                >
                  <rect x="0" y="0" width="22" height="50" rx="4" fill={activeElId === "nisp_fpa" ? "#BE185D" : "#0F172A"} stroke="#EC4899" strokeWidth="2" />
                  <text x="-4" y="28" fill="#FFFFFF" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" transform="rotate(-90 8,28)">NISP (65 MP)</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Quick Element Selector Pills */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
            {OPTICAL_ELEMENTS.map((el) => {
              const isSel = el.id === activeElId;
              return (
                <button
                  key={el.id}
                  type="button"
                  onClick={() => setActiveElId(el.id)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: 6,
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: isSel ? "var(--ecl-accent, #6366F1)" : "rgba(15, 23, 42, 0.6)",
                    color: isSel ? "#FFFFFF" : "var(--text-dim)",
                    border: isSel ? "1px solid var(--ecl-accent)" : "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  {el.num} {el.id.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Technical Dossier for Active Optical Element */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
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
                paddingBottom: 10,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ecl-cyan, #38BDF8)",
                  background: "rgba(56, 189, 248, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                ELEMENT {activeEl.num}{" // "}{activeEl.id.toUpperCase()}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                SiC OPTICAL TRAIN
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
              {isUk ? activeEl.nameUk : activeEl.nameEn}
            </h3>

            <p style={{ fontSize: 12, color: "var(--ecl-accent, #818CF8)", fontFamily: "var(--font-mono)", margin: "0 0 12px" }}>
              {isUk ? activeEl.roleUk : activeEl.roleEn}
            </p>

            <p style={{ fontSize: "0.85rem", color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? activeEl.descUk : activeEl.descEn}
            </p>

            {/* Hardware Metrics Table */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 14 }}>
              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? "МАТЕРІАЛ:" : "MATERIAL:"}
                </div>
                <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {activeEl.material.split(" (")[0]}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? "РОЗМІР / ФОРМАТ:" : "APERTURE / FORMAT:"}
                </div>
                <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-cyan, #38BDF8)", marginTop: 2 }}>
                  {activeEl.diameter}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? "ПРОФІЛЬ / ПОТОК:" : "PROFILE / PASSBAND:"}
                </div>
                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--ecl-violet, #8B5CF6)", marginTop: 2 }}>
                  {activeEl.focalLength}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? "ТЕМПЕРАТУРА:" : "TEMPERATURE:"}
                </div>
                <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "#34D399", marginTop: 2 }}>
                  {activeEl.operatingTemp.split(" (")[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Optical Principle Callout */}
          <div
            style={{
              background: "rgba(99, 102, 241, 0.1)",
              padding: 12,
              borderRadius: 10,
              border: "1px solid rgba(99, 102, 241, 0.3)",
              fontSize: 11,
              lineHeight: 1.5,
              color: "rgba(226, 232, 240, 0.9)",
            }}
          >
            <strong style={{ color: "#A5B4FC", display: "block", marginBottom: 2 }}>
              {isUk ? "Чому карбід кремнію (SiC)?" : "Why Silicon Carbide (SiC)?"}
            </strong>
            {isUk
              ? "SiC має практично нульовий коефіцієнт теплового розширення і в 4 рази жорсткіший за титан, тому дзеркала тримають форму до часток довжини хвилі світла без жодних деформацій."
              : "Sintered SiC has near-zero thermal expansion and 4× titanium's rigidity, preserving wavefront precision down to fractions of a wavelength across cryogenic shifts."}
          </div>
        </div>
      </div>
    </div>
  );
}
