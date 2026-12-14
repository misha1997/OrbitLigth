import { useState } from "react";
import { useTranslation } from "react-i18next";

export const INSTRUMENTS_PAYLOAD_DATA = [
  {
    key: "fields",
    num: "01",
    acronym: "FIELDS",
    pinLeft: "15%",
    pinTop: "24%",
    badgeOrg: "FIELDS // UC BERKELEY / NASA",
    badgeTypeUk: "ЕЛЕКТРОМАГНІТНИЙ КОМПЛЕКС",
    badgeTypeEn: "ELECTROMAGNETIC SUITE",
    titleUk: "FIELDS: Детектор Електромагнітних Хвиль та Магнітних Перекосів (Switchbacks)",
    titleEn: "FIELDS: Electromagnetic Wave & Magnetic Switchback Investigation",
    descUk:
      "Комплекс вимірює масштабні електричні та магнітні поля, радіовипромінювання, плазмові хвилі та густину електронів. Чотири телескопічні антени із жаростійкого ніобієвого сплаву C-103 висунуті за межі теплового щита безпосередньо у сонячну плазму за температури понад 1,400 °C. Доповнені двома тривісними ферозондовими магнітометрами та індукційним сенсором.",
    descEn:
      "Measures electric and magnetic fields, radio emissions, plasma waves, and electron density. Four deployable niobium C-103 alloy whip antennas protrude past the TPS heat shield directly into coronal plasma above 1,400°C, supplemented by dual fluxgate magnetometers and a search-coil sensor.",
    spec1KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec1KEn: "SPECTRAL BAND:",
    spec1V: "DC — 20 MHz",
    spec1SubUk: "Радіо та плазмові хвилі",
    spec1SubEn: "Radio & plasma waves",
    spec2KUk: "ДИНАМІЧНИЙ ДІАПАЗОН:",
    spec2KEn: "DYNAMIC RANGE:",
    spec2V: "±65,536 nT",
    spec2SubUk: "Магнітний потік корони",
    spec2SubEn: "Coronal magnetic flux",
    spec3KUk: "ЧАСТОТА СЕМПЛІВ:",
    spec3KEn: "SAMPLING RATE:",
    spec3V: "2 MSamples / s",
    spec3SubUk: "Ударні фронти Burst-Mode",
    spec3SubEn: "Burst-mode shock fronts",
    spec4KUk: "МАСА НАВАНТАЖЕННЯ:",
    spec4KEn: "PAYLOAD MASS:",
    spec4V: "12.8 kg",
    spec4SubUk: "Антени + DSP процесори",
    spec4SubEn: "Antennas + DSP package",
    breakthroughUk:
      "Вперше зафіксував «Switchbacks» — раптові розвороти магнітних ліній на 180°, які діють як космічні рогатки, розганяючи сонячний вітер з 300 до понад 600 км/с менш ніж за хвилину.",
    breakthroughEn:
      "Discovered magnetic switchbacks — rapid 180° flips in the coronal magnetic field that act as cosmic slingshots, accelerating solar wind plasma from 300 to over 600 km/s in seconds.",
    statusUk: "СТАТУС: ПОТІК АКТИВНИЙ / 100% КАЛІБРОВАНО",
    statusEn: "FIELDS INSTRUMENT REFERENCE",
    contractor: "UC Berkeley Space Sciences Lab",
    rangeInfo: "DC — 20 MHz",
  },
  {
    key: "tps",
    num: "02",
    acronym: "TPS",
    pinLeft: "50%",
    pinTop: "50%",
    badgeOrg: "TPS // JOHNS HOPKINS APL",
    badgeTypeUk: "ВУГЛЕЦЕВИЙ ТЕПЛОВИЙ ЩИТ",
    badgeTypeEn: "CARBON COMPOSITE SHIELD",
    titleUk: "Теплозахисний екран TPS (Thermal Protection System)",
    titleEn: "Thermal Protection System (11.4 cm TPS Heat Shield)",
    descUk:
      "11.4-сантиметровий монолітний щит діаметром 2.3 метра з вуглецевої піни низької густини (97% порожнечі), затиснутий між двома пластинами Carbon-Carbon та вкритий білою алюмооксидною керамікою Al₂O₃. Відбиває 99.9% сонячного потоку, розсіюючи сонячний ад при +1,370°C і підтримуючи апарат при +30°C.",
    descEn:
      "An 11.4 cm thick carbon-carbon composite foam shield (97% void) coated in white alumina ceramic. Reflects 99.9% of solar flux, withstanding blistering +1,370°C while keeping onboard electronics and avionics at a nominal +30°C.",
    spec1KUk: "ТОВЩИНА ЩИТА:",
    spec1KEn: "SHIELD THICKNESS:",
    spec1V: "11.4 см (114 мм)",
    spec1SubUk: "Вуглецева піна APL",
    spec1SubEn: "APL carbon foam core",
    spec2KUk: "ТЕМПЕРАТУРНИЙ ПЕРЕПАД:",
    spec2KEn: "THERMAL GRADIENT:",
    spec2V: "ΔT = 1,340 °C",
    spec2SubUk: "+1,370°C OUT → +30°C IN",
    spec2SubEn: "+1,370°C OUT → +30°C IN",
    spec3KUk: "ДІАМЕТР ЕКРАНА:",
    spec3KEn: "SHIELD DIAMETER:",
    spec3V: "Ø 2.3 м",
    spec3SubUk: "Тіньовий захисний конус",
    spec3SubEn: "Shadow cone enclosure",
    spec4KUk: "МАСА ЩИТА:",
    spec4KEn: "SHIELD MASS:",
    spec4V: "73.0 кг",
    spec4SubUk: "Легкий композит C-C",
    spec4SubEn: "Ultralight C-C composite",
    breakthroughUk:
      "Уможливив перший в історії людства вхід космічного апарата безпосередньо в атмосферу Сонця без випаровування чи деградації кремнієвої електроніки.",
    breakthroughEn:
      "Enabled humanity's first direct in-situ plunge into the solar corona without vaporization or degradation of silicon avionics.",
    statusUk: "СТАТУС: ТІНЬОВИЙ БАР'ЄР 100% НОМІНАЛ",
    statusEn: "STATUS: SHADOW BARRIER 100% NOMINAL",
    contractor: "Johns Hopkins APL",
    rangeInfo: "≤ 1,377 °C",
  },
  {
    key: "wispr",
    num: "03",
    acronym: "WISPR",
    pinLeft: "42%",
    pinTop: "68%",
    badgeOrg: "WISPR // NAVAL RESEARCH LAB",
    badgeTypeUk: "ОПТИЧНА КАМЕРА КОРОНИ",
    badgeTypeEn: "WIDE-FIELD CORONAL IMAGER",
    titleUk: "Ширококутний оптичний телескоп WISPR",
    titleEn: "Wide-Field Imager for Solar PRobe (WISPR)",
    descUk:
      "Єдиний оптичний телескоп апарата. Складається з двох CMOS-камер із високим динамічним діапазоном, захищених спеціальними оптичними блендами. Веде зйомку з тіні щита, фіксуючи світло, розсіяне електронами сонячної корони та пилом.",
    descEn:
      "The spacecraft's sole optical imaging payload. Employs dual radiation-hardened CMOS cameras nestled securely in the TPS shadow to photograph coronal mass ejections, stream filaments, and interplanetary dust structures.",
    spec1KUk: "ПОЛЕ ЗОРУ (FOV):",
    spec1KEn: "FIELD OF VIEW:",
    spec1V: "95° кутове",
    spec1SubUk: "Периферія Сонця",
    spec1SubEn: "Inner-to-outer corona",
    spec2KUk: "СЕНСОРИ КАМЕРИ:",
    spec2KEn: "DETECTOR ARRAYS:",
    spec2V: "2× 2048×1920 CMOS",
    spec2SubUk: "Rad-hard APS детектори",
    spec2SubEn: "Rad-hard active pixel",
    spec3KUk: "ОПТИЧНИЙ СПЕКТР:",
    spec3KEn: "WAVELENGTH BAND:",
    spec3V: "400 — 700 nm",
    spec3SubUk: "Видиме біле світло",
    spec3SubEn: "Visible white light",
    spec4KUk: "СПОЖИВАННЯ ПОТУЖНОСТІ:",
    spec4KEn: "POWER CONSUMPTION:",
    spec4V: "4.8 Вт",
    spec4SubUk: "Надекономічна оптика",
    spec4SubEn: "Ultra-low power optics",
    breakthroughUk:
      "Створив перші в історії 3D-зображення корональних викидів маси (CME) зсередини сонячного вітру та сфотографував нічну поверхню Венери крізь її щільні хмари.",
    breakthroughEn:
      "Captured the first 3D imagery of coronal mass ejections from within the solar wind and imaged Venus nightside surface terrain through dense cloud cover.",
    statusUk: "СТАТУС: ОПТИЧНА ФІКСАЦІЯ АКТИВНА",
    statusEn: "STATUS: OPTICAL CAPTURE ACTIVE",
    contractor: "Naval Research Laboratory",
    rangeInfo: "400 — 700 nm",
  },
  {
    key: "sweap",
    num: "04",
    acronym: "SWEAP",
    pinLeft: "72%",
    pinTop: "32%",
    badgeOrg: "SWEAP // HARVARD / SAO",
    badgeTypeUk: "ПЛАЗМОВИЙ АНАЛІЗАТОР",
    badgeTypeEn: "SOLAR WIND PLASMA SUITE",
    titleUk: "Плазмовий комплекс сонячного вітру SWEAP",
    titleEn: "Solar Wind Electrons Alphas and Protons (SWEAP)",
    descUk:
      "Вимірює швидкість, густину та температуру електронів, протонів та іонів гелію. Головний датчик SPC (Solar Probe Cup) — відкрита вольфрамова чашка Фарадея з сапфіровими ізоляторами, що визирає прямо з-за щита в розпечений сонячний вітер.",
    descEn:
      "Counts electrons, protons, and alpha particles to determine bulk plasma velocity, density, and temperature. Features the Solar Probe Cup (SPC), a tungsten Faraday cup peering past the heat shield directly into raw solar wind.",
    spec1KUk: "ДІАПАЗОН ЕНЕРГІЙ:",
    spec1KEn: "ENERGY RANGE:",
    spec1V: "50 eV — 100 keV",
    spec1SubUk: "Іони та електрони",
    spec1SubEn: "Ions & electrons",
    spec2KUk: "МАТЕРІАЛ ЧАШІ SPC:",
    spec2KEn: "CUP MATERIALS:",
    spec2V: "Вольфрам + Сапфір",
    spec2SubUk: "Стійкість до +1,600°C",
    spec2SubEn: "Resistant to +1,600°C",
    spec3KUk: "ТОЧНІСТЬ ШВИДКОСТІ:",
    spec3KEn: "VELOCITY PRECISION:",
    spec3V: "±0.5%",
    spec3SubUk: "Векторна швидкість вітру",
    spec3SubEn: "Bulk solar wind vector",
    spec4KUk: "ДАТЧИКИ КОМПЛЕКСУ:",
    spec4KEn: "INSTRUMENT NODES:",
    spec4V: "SPC + 2× SPAN",
    spec4SubUk: "SPAN-A та SPAN-B",
    spec4SubEn: "SPAN-A & SPAN-B suite",
    breakthroughUk:
      "28 квітня 2021 року чаша SPC безпосередньо зареєструвала вхід у сонячну корону, зафіксувавши перетин критичної поверхні Альфвена.",
    breakthroughEn:
      "On April 28, 2021, SPC recorded the definitive sub-Alfvénic plasma transition, proving humanity had crossed into the atmosphere of our star.",
    statusUk: "СТАТУС: ПЛАЗМОВИЙ ПОТІК 100% НОМІНАЛ",
    statusEn: "STATUS: PLASMA STREAM 100% NOMINAL",
    contractor: "Smithsonian Astrophysical Observatory",
    rangeInfo: "50 eV — 100 keV",
  },
  {
    key: "isois",
    num: "05",
    acronym: "IS☉IS",
    pinLeft: "82%",
    pinTop: "72%",
    badgeOrg: "IS☉IS // PRINCETON / CALTECH",
    badgeTypeUk: "СПЕКТРОМЕТР РЕЛЯТИВІСТСЬКИХ ЧАСТИНОК",
    badgeTypeEn: "ENERGETIC PARTICLE SUITE",
    titleUk: "Комплекс енергійних частинок IS☉IS",
    titleEn: "Integrated Science Investigation of the Sun (IS☉IS)",
    descUk:
      "Два взаємодоповнюючі інструменти EPI-Lo та EPI-Hi вимірюють спектр високоефективних сонячних енергійних частинок (SEP) у колосальному діапазоні енергій від кількох кеВ до сотень МеВ.",
    descEn:
      "Employs dual sensors, EPI-Lo and EPI-Hi, to measure the entire spectrum of solar energetic particles (SEPs) across a vast energy bracket from a few keV to hundreds of MeV.",
    spec1KUk: "ЕНЕРГЕТИЧНИЙ ДІАПАЗОН:",
    spec1KEn: "ENERGY RANGE:",
    spec1V: "20 кеВ — 100 МеВ",
    spec1SubUk: "Протони, електрони, іони",
    spec1SubEn: "Protons, electrons, ions",
    spec2KUk: "ІЗОТОПНА РОЗДІЛЬНІСТЬ:",
    spec2KEn: "ISOTOPIC RESOLUTION:",
    spec2V: "³He, ⁴He, C, N, O, Fe",
    spec2SubUk: "Склад сонячних спалахів",
    spec2SubEn: "Solar flare chemistry",
    spec3KUk: "КІЛЬКІСТЬ ДЕТЕКТОРІВ:",
    spec3KEn: "DETECTORS COUNT:",
    spec3V: "80× кремнієвих Solid-State",
    spec3SubUk: "Телескопи EPI-Hi/Lo",
    spec3SubEn: "EPI-Hi/Lo telescopes",
    spec4KUk: "МАСА ПРИЛАДУ:",
    spec4KEn: "INSTRUMENT MASS:",
    spec4V: "16.5 кг",
    spec4SubUk: "Обидва модулі разом",
    spec4SubEn: "Dual modules combined",
    breakthroughUk:
      "Виявив аномальне збагачення ізотопом гелію-3 у найдрібніших мікроспалахах на поверхні Сонця, розкривши механізм народження космічних променів.",
    breakthroughEn:
      "Discovered Helium-3 isotopic enrichments in nano-flare reconnection events, revealing the birthplace of high-energy cosmic radiation.",
    statusUk: "СТАТУС: ЧАСТИНКОВИЙ ЛІЧИЛЬНИК АКТИВНИЙ",
    statusEn: "STATUS: PARTICLE SPECTROMETER ACTIVE",
    contractor: "Princeton University & SwRI",
    rangeInfo: "20 кеВ — 100 МеВ",
  },
  {
    key: "solar",
    num: "06",
    acronym: "SOLAR",
    pinLeft: "62%",
    pinTop: "58%",
    badgeOrg: "SOLAR ARRAYS // APL & GSFC",
    badgeTypeUk: "ФОТОВОЛЬТАЇКА З ОХОЛОДЖЕННЯМ",
    badgeTypeEn: "PHOTOVOLTAIC & LIQUID COOLING",
    titleUk: "Сонячні батареї з рідинним охолодженням",
    titleEn: "Liquid-Cooled Articulated Solar Array Wings",
    descUk:
      "У перигелії панелі складаються під кутом 75°–80° у тінь щита, висуваючи на світло лише малі кінчики. Понад 6.2 кВт тепла відводяться замкненим водяним контуром високого тиску з титановими змійовиками.",
    descEn:
      "During perihelion plunges, arrays articulate back to 75°–80° inside the TPS shadow cone, exposing only narrow winglets while a 3.8 bar closed water circuit dissipates 6.2 kW of thermal energy.",
    spec1KUk: "ЕЛЕКТРОПОТУЖНІСТЬ:",
    spec1KEn: "ELECTRICAL OUTPUT:",
    spec1V: "~388 Вт (Перигелій)",
    spec1SubUk: "343 Вт номінальне навант.",
    spec1SubEn: "343 W nominal load",
    spec2KUk: "ОХОЛОДЖЕННЯ:",
    spec2KEn: "COOLING MEDIUM:",
    spec2V: "3.7 л деіонізованої H₂O",
    spec2SubUk: "Тиск 3.82 bar під N₂",
    spec2SubEn: "3.82 bar N₂ accumulator",
    spec3KUk: "КУТ ПОВОРОТУ В ТІНЬ:",
    spec3KEn: "SHADOW ANGLE:",
    spec3V: "0° — 75° адаптивний",
    spec3SubUk: "Автоматичний привід APL",
    spec3SubEn: "APL autonomous stepper",
    spec4KUk: "ТИП ЕЛЕМЕНТІВ:",
    spec4KEn: "CELL ARCHITECTURE:",
    spec4V: "GaAs Triple-Junction",
    spec4SubUk: "Сапфіровий захист",
    spec4SubEn: "Sapphire coverglass",
    breakthroughUk:
      "Перша в історії космонавтики фотовольтаїчна система, здатна генерувати стабільну електроенергію при 475-кратному сонячному тепловому потоці.",
    breakthroughEn:
      "First spaceborne photovoltaic power system operating successfully under 475× terrestrial solar thermal irradiance.",
    statusUk: "СТАТУС: ГІДРАВЛІКА 100% НОМІНАЛЬНО",
    statusEn: "STATUS: HYDRAULIC LOOP NOMINAL",
    contractor: "Johns Hopkins APL",
    rangeInfo: "~388 Вт • 3.7 л H₂O",
  },
];

export default function ParkerInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeKey, setActiveKey] = useState("fields");
  const current =
    INSTRUMENTS_PAYLOAD_DATA.find((i) => i.key === activeKey) ||
    INSTRUMENTS_PAYLOAD_DATA[0];

  return (
    <div className="psp-wrap">
      {/* Category Tracker & Header with Metrics Pills */}
      <div
        className="psp-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
          borderBottom: "1px solid var(--border)",
          paddingBottom: 20,
          marginBottom: 24,
        }}
      >
        <div>
          <div className="psp-badge psp-badge-cyan" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse cyan" />
            <span>
              {isUk
                ? "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // РОЗДІЛ 04"
                : "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // SECTION 04"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk ? "Анатомія Сонячного Зонда:" : "Anatomy of the Solar Probe:"} <br />
            <span className="psp-glow-text" style={{ color: "var(--psp-accent)" }}>
              {isUk
                ? "Прецизійні Прилади в Епіцентрі Сонячної Корони"
                : "Precision Instruments in the Solar Inferno"}
            </span>
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Робота в пекельних умовах за температури понад +1,370 °C: унікальна архітектура зонда Parker дозволяє бортовим комп'ютерам та корисним навантаженням функціонувати в комфортних +30 °C, укрившись за 11.4-сантиметровим вуглецевим щитом TPS та ретракційними крилами сонячних батарей із активним водяним охолодженням."
              : "Operating in extreme environments above +1,370°C: Parker's spacecraft architecture shields computers and scientific suites at nominal +30°C behind an 11.4 cm carbon-foam TPS shield and articulated liquid-cooled solar wings."}
          </p>
        </div>

        {/* 3 Spacecraft Metric Pill Badges */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>DRY / LAUNCH MASS:</span>
            <span style={{ color: "var(--gold)", fontWeight: 700 }}>555 / 685 {isUk ? "кг" : "kg"}</span>
          </div>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>POWER & COOLING:</span>
            <span style={{ color: "var(--psp-cyan)", fontWeight: 700 }}>~388 W • H₂O (3.7 {isUk ? "л" : "L"})</span>
          </div>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>HEAT SHIELD (TPS):</span>
            <span style={{ color: "#ffffff", fontWeight: 700 }}>11.4 {isUk ? "см" : "cm"} C-C • Ø 2.3 m</span>
          </div>
        </div>
      </div>

      {/* Horizontal Interactive Instrument Selector Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 14,
          marginBottom: 24,
        }}
      >
        {INSTRUMENTS_PAYLOAD_DATA.map((inst) => {
          const isActive = activeKey === inst.key;
          return (
            <button
              key={inst.key}
              type="button"
              className={`psp-preset-btn ${isActive ? "active" : ""}`}
              style={{
                fontSize: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
                padding: "8px 16px",
              }}
              onClick={() => setActiveKey(inst.key)}
            >
              <span className={`psp-dot ${isActive ? "pulse" : ""}`} style={{ background: isActive ? "var(--psp-accent)" : "var(--text-dim)" }} />
              <span>{`${inst.acronym} (${inst.num})`}</span>
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Interactive HUD Display & Dossier Viewport */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.1fr 0.9fr", gap: 28, alignItems: "stretch", marginBottom: 32 }}>
        {/* Left: Schematic Frame with Crosshairs, Vignette & Pins */}
        <div className="psp-glass-panel" style={{ padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* Top HUD Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--psp-cyan)", fontWeight: 700 }}>
              <span className="psp-dot pulse cyan" />
              <span>EXPLORER_ANATOMY // JHU_APL_PSP_MK-1</span>
            </div>
            <div style={{ color: "var(--text-dim)" }}>
              FOV: <strong style={{ color: "#fff" }}>360° SPHERICAL</strong> • <span style={{ color: "var(--teal)" }}>OPTICAL HUD LOCK</span>
            </div>
          </div>

          {/* Interactive Schematic Viewport */}
          <div className="psp-spacecraft-stage" style={{ minHeight: 380, position: "relative" }}>
            <div className="psp-spacecraft-inner">
              <img
                src="/parker/images/spacecraft_schematic.png"
                alt="Parker Solar Probe Spacecraft Schematic"
                className="psp-spacecraft-img"
              />

              {/* Central HUD Crosshairs */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: "50%",
                    border: "1px solid rgba(0, 240, 255, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 90,
                      height: 90,
                      borderRadius: "50%",
                      border: "1px dashed rgba(255, 183, 3, 0.25)",
                    }}
                  />
                </div>
              </div>

              {/* Pins */}
              {INSTRUMENTS_PAYLOAD_DATA.map((inst) => {
                const isActive = activeKey === inst.key;
                return (
                  <div
                    key={inst.key}
                    className={`psp-pin ${isActive ? "active" : ""}`}
                    style={{ left: inst.pinLeft, top: inst.pinTop }}
                    onClick={() => setActiveKey(inst.key)}
                  >
                    <span className="psp-pin-num">{inst.num}</span>
                    <span className="psp-pin-tag">{inst.acronym}</span>
                  </div>
                );
              })}

              {/* Overlay Status Banner */}
              <div
                style={{
                  position: "absolute",
                  bottom: 12,
                  left: 12,
                  right: 12,
                  background: "rgba(0, 0, 0, 0.75)",
                  backdropFilter: "blur(6px)",
                  padding: "6px 12px",
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
              >
                <span style={{ color: "var(--gold)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="psp-dot pulse accent" />
                  <span>ACTIVE LOCK: {current.acronym} ({current.contractor})</span>
                </span>
                <span style={{ color: "var(--psp-cyan)" }}>
                  AZ: 042° • EL: -12° • DIST: 6.16M KM
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry HUD Bar */}
          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(3, 1fr)", gap: 10, marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border)", fontSize: 10, fontFamily: "var(--font-mono)" }}>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>ORIENTATION:</span>
              <span style={{ color: "var(--gold)", fontWeight: 700 }}>Solar-Pointing -12°</span>
            </div>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>COOLING FLUID:</span>
              <span style={{ color: "var(--psp-cyan)", fontWeight: 700 }}>H₂O 100% NOMINAL</span>
            </div>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>AVIONICS BAY:</span>
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>+28.4 °C STABLE</span>
            </div>
          </div>
        </div>

        {/* Right: Deep Technical Dossier for Active Instrument */}
        <div className="psp-glass-panel psp-instrument-panel" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", background: "rgba(255, 183, 3, 0.1)", padding: "3px 8px", borderRadius: 6, border: "1px solid rgba(255, 183, 3, 0.25)" }}>
                {current.badgeOrg}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", textTransform: "uppercase" }}>
                {isUk ? current.badgeTypeUk : current.badgeTypeEn}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", margin: "0 0 10px", lineHeight: 1.3 }}>
              {isUk ? current.titleUk : current.titleEn}
            </h3>

            <p style={{ fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? current.descUk : current.descEn}
            </p>

            {/* 2x2 Metric Data Grid */}
            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(2, 1fr)", gap: 10, borderTop: "1px solid var(--border)", paddingTop: 14, marginBottom: 16 }}>
              <div style={{ background: "var(--panel)", padding: 10, borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec1KUk : current.spec1KEn}
                </div>
                <div style={{ fontSize: "1.05rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--gold)", marginTop: 2 }}>
                  {current.spec1V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec1SubUk : current.spec1SubEn}
                </div>
              </div>

              <div style={{ background: "var(--panel)", padding: 10, borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec2KUk : current.spec2KEn}
                </div>
                <div style={{ fontSize: "1.05rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#ffffff", marginTop: 2 }}>
                  {current.spec2V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec2SubUk : current.spec2SubEn}
                </div>
              </div>

              <div style={{ background: "var(--panel)", padding: 10, borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec3KUk : current.spec3KEn}
                </div>
                <div style={{ fontSize: "1.05rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-cyan)", marginTop: 2 }}>
                  {current.spec3V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec3SubUk : current.spec3SubEn}
                </div>
              </div>

              <div style={{ background: "var(--panel)", padding: 10, borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec4KUk : current.spec4KEn}
                </div>
                <div style={{ fontSize: "1.05rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--teal)", marginTop: 2 }}>
                  {current.spec4V}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec4SubUk : current.spec4SubEn}
                </div>
              </div>
            </div>

            {/* Scientific Breakthrough Callout */}
            <div style={{ background: "rgba(232, 131, 77, 0.08)", padding: 12, borderRadius: 12, border: "1px solid rgba(232, 131, 77, 0.3)", marginBottom: 16 }}>
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-accent)", textTransform: "uppercase", marginBottom: 4 }}>
                {isUk ? "★ ФЛАГМАНСЬКЕ ВІДКРИТТЯ & МІСІЯ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--text)", margin: 0, lineHeight: 1.45 }}>
                {isUk ? current.breakthroughUk : current.breakthroughEn}
              </p>
            </div>
          </div>

          {/* Action Row & Status Strip */}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", flexWrap: "wrap", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--teal)", fontWeight: 700 }}>
                <span className="psp-dot pulse" style={{ background: "var(--teal)", width: 7, height: 7 }} />
                <span>{isUk ? current.statusUk : current.statusEn}</span>
              </span>
              <span style={{ color: "var(--text-dim)" }}>Telemetry Pkt: 0x9F41</span>
            </div>

            <button
              type="button"
              className="psp-btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 20px",
                fontSize: 12,
                cursor: "pointer",
              }}
              onClick={() => onOpen3D(current.key)}
            >
              <span>⛶</span>
              <span>{isUk ? `ПІДСВІТИТИ ${current.acronym} В 3D МОДЕЛІ` : `HIGHLIGHT ${current.acronym} IN 3D`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Flagship Scientific Payloads Strip */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--gold)", textTransform: "uppercase" }}>
            {isUk ? "ФЛАГМАНСЬКИЙ НАУКОВИЙ КОМПЛЕКС PARKER SOLAR PROBE" : "FLAGSHIP SCIENTIFIC PAYLOAD SUITE"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "4 Головні Інструментальні Люкси NASA" : "4 Primary NASA Payload Suites"}
          </span>
        </div>

        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          {INSTRUMENTS_PAYLOAD_DATA.slice(0, 4).map((item) => (
            <div
              key={item.key}
              className="psp-glass-panel"
              style={{
                padding: 18,
                cursor: "pointer",
                border: activeKey === item.key ? "1px solid var(--psp-accent)" : "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
              onClick={() => setActiveKey(item.key)}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: "1.2rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-accent)" }}>
                    {item.acronym}
                  </span>
                  <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                    {item.contractor}
                  </span>
                </div>
                <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", margin: "0 0 6px" }}>
                  {isUk ? item.titleUk.split(":")[1]?.trim() || item.titleUk : item.titleEn.split(":")[1]?.trim() || item.titleEn}
                </h4>
                <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", margin: 0, lineHeight: 1.4 }}>
                  {isUk ? item.descUk.slice(0, 110) + "..." : item.descEn.slice(0, 110) + "..."}
                </p>
              </div>

              <div style={{ marginTop: 14, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? "Діапазон:" : "Band:"}</span>
                <span style={{ color: "var(--gold)", fontWeight: 700 }}>{item.rangeInfo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Power & Thermal Cooling Budget Allocation Bar */}
      <div className="psp-glass-panel" style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14, flexWrap: "wrap", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text)", fontWeight: 700 }}>
            <span className="psp-dot pulse cyan" />
            <span>{isUk ? "РОЗПОДІЛ ПОТУЖНОСТІ · ~388 Вт" : "SOLAR ARRAY POWER ALLOCATION · ~388 W"}</span>
          </div>
          <span style={{ color: "var(--text-dim)" }}>
            {isUk ? "Перигелій: крила сховані на 95% під тінь TPS" : "Perihelion: wings 95% retracted in shadow"}
          </span>
        </div>

        {/* Stacked Segmented Bar */}
        <div style={{ width: "100%", height: 12, background: "rgba(0,0,0,0.6)", borderRadius: 999, overflow: "hidden", display: "flex", border: "1px solid var(--border)", marginBottom: 16 }}>
          <div style={{ width: "30%", background: "var(--gold)" }} title="Наукові прилади (115 W)" />
          <div style={{ width: "28%", background: "var(--psp-cyan)" }} title="Рідинний водяний контур (110 W)" />
          <div style={{ width: "22%", background: "var(--nh-accent)" }} title="Бортовий комп'ютер & авіоніка (85 W)" />
          <div style={{ width: "15%", background: "var(--teal)" }} title="Зв'язок X-Band телеметрія (58 W)" />
          <div style={{ width: "5%", background: "#64748b" }} title="Резервна маржа (+20 W)" />
        </div>

        {/* Legend */}
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, fontSize: 11, fontFamily: "var(--font-mono)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--gold)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Наукові прилади:" : "Payload:"} <strong style={{ color: "#fff" }}>115 W (30%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--psp-cyan)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Водяні помпи H₂O:" : "H₂O Pumps:"} <strong style={{ color: "#fff" }}>110 W (28%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--nh-accent)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Авіоніка & C&DH:" : "Avionics:"} <strong style={{ color: "#fff" }}>85 W (22%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--teal)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Телекомунікації:" : "Telecom:"} <strong style={{ color: "#fff" }}>58 W (15%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "#64748b", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Резервна маржа:" : "Margin:"} <strong style={{ color: "#fff" }}>+20 W (5%)</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
