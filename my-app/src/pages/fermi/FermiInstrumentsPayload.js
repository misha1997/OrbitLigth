import { useState } from "react";

export const FERMI_PAYLOAD_DATA = [
  {
    key: "lat",
    num: "01",
    acronym: "LAT",
    pinLeft: "50%",
    pinTop: "28%",
    badgeOrg: "LAT // SLAC & STANFORD & NASA GSFC",
    badgeTypeUk: "ТРЕКОВИЙ ПЕРЕТВОРЮВАЧ ТА КАЛОРИМЕТР",
    badgeTypeEn: "PAIR-CONVERSION TRACKER & CALORIMETER",
    titleUk: "LAT: Телескоп великої площі (Large Area Telescope)",
    titleEn: "LAT: Large Area Telescope",
    descUk:
      "Флагманський інструмент обсерваторії. 16 вежових модулів із кремнієвими мікросмужковими трекерами та калориметром із 1536 кристалів йодиду цезію (CsI). Фіксує народження електрон-позитронних пар при проникненні високоенергетичних гамма-квантів, визначаючи їхній напрямок із субградусною точністю.",
    descEn:
      "Flagship pair-conversion telescope comprising 16 tower modules with silicon-strip trackers and a 1,536-crystal CsI calorimeter, imaging high-energy gamma-ray photons from 20 MeV to >300 GeV across a huge 2.4 sr field of view.",
    spec1KUk: "ДІАПАЗОН ЕНЕРГІЙ:",
    spec1KEn: "ENERGY RANGE:",
    spec1V: "20 MeV – >300 GeV",
    spec1SubUk: "Гамма-фотони високих енергій",
    spec1SubEn: "High-energy gamma rays",
    spec2KUk: "ПОЛЕ ЗОРУ (FOV):",
    spec2KEn: "FIELD OF VIEW:",
    spec2V: "2.4 стерадіана",
    spec2SubUk: "20% усього неба одночасно",
    spec2SubEn: "20% of the entire sky",
    spec3KUk: "ПРОСТОРОВА ТОЧНІСТЬ:",
    spec3KEn: "ANGULAR RESOLUTION:",
    spec3V: "< 0.15° (при E > 10 GeV)",
    spec3SubUk: "880,000 кремнієвих смужок",
    spec3SubEn: "880,000 silicon strips",
    spec4KUk: "МАСА ТА ПОТУЖНІСТЬ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "3,000 kg • 650 W",
    spec4SubUk: "16-вежовий масив",
    spec4SubEn: "16-tower array",
    breakthroughUk:
      "Відкриття гігантських «Бульбашок Фермі» заввишки 25 000 св. років над площиною Галактики, виявлення понад 7 000 джерел 4FGL та розв'язання загадки позагалактичного гамма-фону.",
    breakthroughEn:
      "Discovery of the 25,000 light-year Fermi Bubbles above the Milky Way plane, cataloging >7,000 sources in 4FGL, and constraining dark matter WIMP annihilation.",
    statusUk: "СТАТУС: БЕЗПЕРЕРВНЕ СКАНУВАННЯ 24/7",
    statusEn: "STATUS: NOMINAL ALL-SKY SURVEY",
    contractor: "SLAC / Stanford / NASA GSFC / INFN / CEA / KEK",
    rangeInfo: "20 МеВ – >300 ГеВ • Огляд усього неба кожні 3 години",
  },
  {
    key: "gbm_nai",
    num: "02",
    acronym: "GBM NaI",
    pinLeft: "26%",
    pinTop: "46%",
    badgeOrg: "GBM // MPE GARCHING & NASA MSFC",
    badgeTypeUk: "ДЕТЕКТОРИ ЙОДИДУ НАТРІЮ (8 КЕВ – 1 МЕВ)",
    badgeTypeEn: "SODIUM IODIDE SCINTILLATORS",
    titleUk: "GBM NaI: Монітор гамма-спалахів низьких енергій",
    titleEn: "GBM NaI: Gamma-ray Burst Monitor NaI Detectors",
    descUk:
      "12 сцинтиляційних кристалів йодиду натрію (NaI), змонтованих під різними кутами по периметру корпусу. Реєструють м'яке рентгенівське та гамма-випромінювання від раптових спалахів, обчислюючи їхні небесні координати за лічені секунди.",
    descEn:
      "Twelve sodium iodide (NaI) scintillation detectors oriented across the spacecraft body. They provide unocculted sky coverage (>8.5 sr) detecting bursts from 8 keV to 1 MeV and triggering immediate alerts.",
    spec1KUk: "КІЛЬКІСТЬ ДЕТЕКТОРІВ:",
    spec1KEn: "DETECTOR COUNT:",
    spec1V: "12 сцинтиляторів NaI",
    spec1SubUk: "Ø12.7 см × 1.27 см кристали",
    spec1SubEn: "Ø12.7 cm × 1.27 cm crystals",
    spec2KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec2KEn: "SPECTRAL BAND:",
    spec2V: "8 keV – 1 MeV",
    spec2SubUk: "М'який гамма-діапазон",
    spec2SubEn: "Soft gamma / hard X-ray",
    spec3KUk: "ПОКРИТТЯ НЕБА:",
    spec3KEn: "SKY COVERAGE:",
    spec3V: "> 8.5 стерадіана",
    spec3SubUk: "Все неокультоване небо",
    spec3SubEn: "All unocculted sky",
    spec4KUk: "ТОЧНІСТЬ ЛОКАЛІЗАЦІЇ:",
    spec4KEn: "BURST LOCALIZATION:",
    spec4V: "< 3° – 5° (автономно)",
    spec4SubUk: "Швидкість тригера < 1.5 сек",
    spec4SubEn: "Trigger latency < 1.5 sec",
    breakthroughUk:
      "Миттєва реєстрація історичного короткого спалаху GRB 170817A через 1.7 секунди після гравітаційних хвиль LIGO від злиття двох нейтронних зір.",
    breakthroughEn:
      "Autonomous detection of short GRB 170817A just 1.7 seconds after LIGO/Virgo gravitational waves from a binary neutron star merger.",
    statusUk: "СТАТУС: АВТОНОМНИЙ ТРИГЕР АКТИВНИЙ",
    statusEn: "STATUS: ACTIVE AUTONOMOUS TRIGGER",
    contractor: "Max Planck Institute for Extraterrestrial Physics & NASA MSFC",
    rangeInfo: "8 кеВ – 1 МеВ • 12 NaI детекторів",
  },
  {
    key: "gbm_bgo",
    num: "03",
    acronym: "GBM BGO",
    pinLeft: "74%",
    pinTop: "48%",
    badgeOrg: "GBM // MPE GARCHING",
    badgeTypeUk: "ДЕТЕКТОРИ ГЕРМАНАТУ ВІСМУТУ (200 КЕВ – 40 МЕВ)",
    badgeTypeEn: "BISMUTH GERMANATE HIGH-ENERGY SCINTILLATORS",
    titleUk: "GBM BGO: Спектрометри високих енергій на кристалах BGO",
    titleEn: "GBM BGO: Bismuth Germanate Spectrometers",
    descUk:
      "Два масивні надщільні кристали Bi₄Ge₃O₁₂ (BGO), розміщені на протилежних бортах апарата. Забезпечують безперервний спектральний перехід від 200 кеВ до 40 МеВ між детекторами NaI та телескопом LAT.",
    descEn:
      "Two dense bismuth germanate (Bi₄Ge₃O₁₂) scintillation crystals positioned on opposing sides of the spacecraft. Bridges the crucial spectral gap between NaI detectors and LAT from 200 keV to 40 MeV.",
    spec1KUk: "МАТЕРІАЛ КРИСТАЛА:",
    spec1KEn: "CRYSTAL MATERIAL:",
    spec1V: "Bi₄Ge₃O₁₂ (BGO)",
    spec1SubUk: "Щільність 7.13 г/см³",
    spec1SubEn: "Density 7.13 g/cm³",
    spec2KUk: "ЕНЕРГЕТИЧНЕ ВІКНО:",
    spec2KEn: "ENERGY RANGE:",
    spec2V: "200 keV – 40 MeV",
    spec2SubUk: "Місток NaI ➔ LAT",
    spec2SubEn: "Bridge NaI ➔ LAT",
    spec3KUk: "ЧАСОВА РОЗДІЛЬНІСТЬ:",
    spec3KEn: "TIMING PRECISION:",
    spec3V: "2 мікросекунди",
    spec3SubUk: "Наносекундні ФЕУ",
    spec3SubEn: "High-speed PMTs",
    spec4KUk: "КІЛЬКІСТЬ МОДУЛІВ:",
    spec4KEn: "UNITS:",
    spec4V: "2 кристали BGO",
    spec4SubUk: "Двосторонній огляд",
    spec4SubEn: "Opposing orientations",
    breakthroughUk:
      "Вимірювання повного неперервного спектра найпотужнішого спалаху GRB 221009A («The BOAT») від жорсткого рентгену до релятивістських десятків МеВ.",
    breakthroughEn:
      "Continuous broadband spectral mapping of mega-burst GRB 221009A (\"The BOAT\") bridging hard X-rays to tens of MeV relativistic gamma photons.",
    statusUk: "СТАТУС: СПЕКТРОМЕТРІЯ 24/7",
    statusEn: "STATUS: CONTINUOUS SPECTROMETRY",
    contractor: "Max Planck Institute for Extraterrestrial Physics (MPE)",
    rangeInfo: "200 кеВ – 40 МеВ • 2 кристали BGO",
  },
  {
    key: "arrays",
    num: "04",
    acronym: "ARRAYS",
    pinLeft: "82%",
    pinTop: "68%",
    badgeOrg: "BUS // SPECTRUM ASTRO & GENERAL DYNAMICS",
    badgeTypeUk: "СОНЯЧНІ КРИЛА ТРІЙНОГО ПЕРЕХОДУ GAAS",
    badgeTypeEn: "TRIPLE-JUNCTION GAAS SOLAR ARRAYS",
    titleUk: "Сонячні панелі GaAs та привід орієнтації SADM",
    titleEn: "Articulated GaAs Solar Array Wings",
    descUk:
      "Два одноосьових поворотних крила на основі арсеніду галію. Генерують 3100 Вт енергії, живлячи науковий комплекс та перезаряджаючи нікель-водневі акумулятори під час швидких 96-хвилинних орбітальних витків.",
    descEn:
      "Dual single-axis articulating wings with triple-junction Gallium Arsenide solar cells generating 3,100 W of electrical power to charge battery packs during relentless 96-minute LEO day/night thermal cycles.",
    spec1KUk: "ВИХІДНА ПОТУЖНІСТЬ:",
    spec1KEn: "POWER OUTPUT:",
    spec1V: "3,100 W (BOL)",
    spec1SubUk: "Потрійний перехід GaAs",
    spec1SubEn: "Triple-junction GaAs",
    spec2KUk: "РОЗМАХ КРИЛ:",
    spec2KEn: "WINGSPAN:",
    spec2V: "~15 метрів",
    spec2SubUk: "Два розкладних крила",
    spec2SubEn: "Dual deployable wings",
    spec3KUk: "ОРБІТАЛЬНІ ЦИКЛИ:",
    spec3KEn: "THERMAL CYCLES:",
    spec3V: "> 90,000 затемнень",
    spec3SubUk: "Захід у тінь кожні 96 хв",
    spec3SubEn: "Earth eclipse every 96m",
    spec4KUk: "МЕХАНІЗМ SADM:",
    spec4KEn: "GIMBAL MECHANISM:",
    spec4V: "1-осьове стеження за Сонцем",
    spec4SubUk: "Повна автономність",
    spec4SubEn: "Autonomous tracking",
    breakthroughUk:
      "Бездоганна безперервна робота протягом понад 16 років на низькій орбіті без деградації під впливом атомарного кисню іонізованої термосфери Землі.",
    breakthroughEn:
      "Unbroken solar power generation spanning over 16 years in low Earth orbit, withstanding intense thermospheric atomic oxygen bombardment.",
    statusUk: "СТАТУС: ЖИВЛЕННЯ 3.1 КВТ НОМІНАЛЬНЕ",
    statusEn: "STATUS: NOMINAL 3.1 KW POWER",
    contractor: "Spectrum Astro / General Dynamics",
    rangeInfo: "3,100 Вт • Розмах 15 м • 1-осьовий кардан",
  },
  {
    key: "hga",
    num: "05",
    acronym: "HGA",
    pinLeft: "34%",
    pinTop: "72%",
    badgeOrg: "COMM // GENERAL DYNAMICS C4 SYSTEMS",
    badgeTypeUk: "АНТЕНА ЗВ'ЯЗКУ KU-ДІАПАЗОНУ TDRSS",
    badgeTypeEn: "STEERABLE KU-BAND TDRSS HIGH-GAIN ANTENNA",
    titleUk: "HGA: Поворотна антена супутникового зв'язку TDRSS",
    titleEn: "HGA: Steerable Ku-Band TDRSS Antenna",
    descUk:
      "Дводіапазонна поворотна антена для прямого міжсупутникового каналу зв'язку з геостаціонарним угрупованням NASA TDRSS. Забезпечує миттєве скидання координат гамма-спалахів на Землю за 10–15 секунд.",
    descEn:
      "Dual-gimbaled high-gain parabolic dish communicating with NASA's Tracking and Data Relay Satellite System (TDRSS). Delivers ultra-low latency space-to-space relays of gamma burst coordinates in under 15 seconds.",
    spec1KUk: "ДІАПАЗОН ЧАСТОТ:",
    spec1KEn: "FREQUENCY BAND:",
    spec1V: "Ku-Band (~15 GHz)",
    spec1SubUk: "Також S-Band телеметрія",
    spec1SubEn: "Plus S-Band housekeeping",
    spec2KUk: "ШВИДКІСТЬ ПЕРЕДАЧІ:",
    spec2KEn: "DOWNLINK DATA RATE:",
    spec2V: "40 Mbps (Ku-Band)",
    spec2SubUk: "Скидання масивів LAT",
    spec2SubEn: "LAT science downlink",
    spec3KUk: "ЧАС СПОВІЩЕННЯ GCN:",
    spec3KEn: "ALERT LATENCY:",
    spec3V: "< 15 секунд",
    spec3SubUk: "Миттєвий тривожний сигнал",
    spec3SubEn: "Space-to-space relay",
    spec4KUk: "СУПУТНИКОВИЙ ЛІНК:",
    spec4KEn: "SATELLITE LINK:",
    spec4V: "NASA TDRSS Network",
    spec4SubUk: "Геостаціонарні ретранслятори",
    spec4SubEn: "Geostationary fleet",
    breakthroughUk:
      "Автоматичне підняття по тривозі світових наземних обсерваторій ESO VLT, Keck, Swift та MAGIC менш ніж за 20 секунд після початку колапсу далеких зір.",
    breakthroughEn:
      "Autonomous triggering of robotic optical telescopes worldwide within 20 seconds of stellar collapse, securing rapid multi-wavelength light curves.",
    statusUk: "СТАТУС: КАНАЛ TDRSS АКТИВНИЙ",
    statusEn: "STATUS: TDRSS LINK NOMINAL",
    contractor: "General Dynamics C4 Systems",
    rangeInfo: "Ku-діапазон 40 Мбіт/с • Сигнал за 15 сек",
  },
  {
    key: "star_trackers",
    num: "06",
    acronym: "TRACKERS",
    pinLeft: "22%",
    pinTop: "32%",
    badgeOrg: "ADCS // SODERN & GENERAL DYNAMICS",
    badgeTypeUk: "АВТОНОМНІ ЗОРЯНІ ДАТЧИКИ НАВЕДЕННЯ",
    badgeTypeEn: "AUTONOMOUS STELLAR REFERENCE SENSORS",
    titleUk: "Зоряні датчики астрометричної орієнтації суб-кутової точності",
    titleEn: "Autonomous Star Trackers & Attitude Control",
    descUk:
      "Два цифрові зоряні датчики на базі CCD-матриць високої чутливості. Звіряють видимі зоряні поля з бортовим зоряним каталогом із частотою 10 Гц, визначаючи просторову орієнтацію осі телескопа з похибкою менше 5 кутових секунд.",
    descEn:
      "Dual autonomous CCD star cameras matching visible stellar fields against an onboard catalog at 10 Hz. Provides real-time spacecraft attitude determination better than 5 arcseconds.",
    spec1KUk: "ТОЧНІСТЬ НАВЕДЕННЯ:",
    spec1KEn: "POINTING ACCURACY:",
    spec1V: "< 5 кутових секунд",
    spec1SubUk: "Суб-кутова прив'язка",
    spec1SubEn: "Sub-arcminute resolution",
    spec2KUk: "ЧАСТОТА ОНОВЛЕННЯ:",
    spec2KEn: "UPDATE CADENCE:",
    spec2V: "10 Hz (кожні 100 мс)",
    spec2SubUk: "Миттєва корекція",
    spec2SubEn: "Continuous tracking",
    spec3KUk: "БОРТОВИЙ КАТАЛОГ:",
    spec3KEn: "STELLAR CATALOG:",
    spec3V: "> 100,000 опорних зір",
    spec3SubUk: "Автономна ідентифікація",
    spec3SubEn: "Autonomous matching",
    spec4KUk: "РЕЗЕРВУВАННЯ:",
    spec4KEn: "REDUNDANCY:",
    spec4V: "Подвійний тракт A / B",
    spec4SubUk: "Cross-strapped архітектура",
    spec4SubEn: "Cross-strapped units",
    breakthroughUk:
      "Забезпечення бездоганної астрометричної точності для локалізації джерел каталогу 4FGL та прив'язки гамма-фотонів до оптичних та радіокоординат квазарів.",
    breakthroughEn:
      "Delivering stellar pointing knowledge to tie gamma photons directly to microarcsecond radio positions of supermassive black hole blazars.",
    statusUk: "СТАТУС: НАВЕДЕННЯ < 5″ АКТИВНЕ",
    statusEn: "STATUS: ATTITUDE LOCK < 5″ ACTIVE",
    contractor: "Sodern / General Dynamics",
    rangeInfo: "Точність < 5″ • 10 Гц частота",
  },
  {
    key: "bus",
    num: "07",
    acronym: "BUS",
    pinLeft: "50%",
    pinTop: "56%",
    badgeOrg: "BUS // GENERAL DYNAMICS AIS",
    badgeTypeUk: "СЛУЖБОВИЙ МОДУЛЬ ТА КОМП'ЮТЕРИ RAD750",
    badgeTypeEn: "SPACECRAFT PLATFORM & RAD750 AVIONICS",
    titleUk: "Службовий модуль, гідразинова тяга та авіоніка RAD750",
    titleEn: "General Dynamics Bus, Hydrazine RCS & Avionics",
    descUk:
      "Шестикутна опорна структура космічного апарата. Вміщує баки з рідким гідразином для корекцій орбіти, дубльовані комп'ютери BAE RAD750 133 МГц, маховики для режиму rocking-огляду неба та твердотільний накопичувач SSR місткістю 128 Гбіт.",
    descEn:
      "Hexagonal spacecraft bus structure housing monopropellant hydrazine thrusters for orbital drag makeup, dual BAE RAD750 computers, reaction wheel gyros, and a 128 Gbit solid-state science data recorder.",
    spec1KUk: "СТАРТОВА МАСА:",
    spec1KEn: "LAUNCH MASS:",
    spec1V: "4,303 kg",
    spec1SubUk: "Суха маса: 3,895 кг",
    spec1SubEn: "Dry mass: 3,895 kg",
    spec2KUk: "РУШІЙНА УСТАНОВКА:",
    spec2KEn: "PROPULSION:",
    spec2V: "Гідразин (N₂H₄)",
    spec2SubUk: "Двигуни RCS орієнтації",
    spec2SubEn: "Hydrazine RCS thrusters",
    spec3KUk: "БОРТОВИЙ ПРОЦЕСОР:",
    spec3KEn: "FLIGHT CPU:",
    spec3V: "BAE RAD750 (133 MHz)",
    spec3SubUk: "Радіаційно стійка архітектура",
    spec3SubEn: "Radiation-hardened PowerPC",
    spec4KUk: "НАКОПИЧУВАЧ ДАНИХ:",
    spec4KEn: "SOLID-STATE RECORDER:",
    spec4V: "128 Gbit Flash SSR",
    spec4SubUk: "Пам'ять на 30 годин даних",
    spec4SubEn: "Buffer for 30 hours",
    breakthroughUk:
      "Понад 16 років безвідмовної роботи комп'ютерного комплексу в агресивному радіаційному середовищі низької орбіти та зоні Південно-Атлантичної аномалії.",
    breakthroughEn:
      "Over 16 years of flawless continuous avionics uptime through more than 90,000 thermal cycles and tens of thousands of South Atlantic Anomaly passes.",
    statusUk: "СТАТУС: БОРТОВІ СИСТЕМИ НОМІНАЛЬНІ",
    statusEn: "STATUS: PLATFORM BUS NOMINAL",
    contractor: "General Dynamics Advanced Information Systems",
    rangeInfo: "RAD750 133 МГц • 128 Гбіт SSR • Гідразин",
  },
];

export default function FermiInstrumentsPayload({ isUk, onOpen3D }) {
  const [activeKey, setActiveKey] = useState("lat");

  const activeInst = FERMI_PAYLOAD_DATA.find((item) => item.key === activeKey) || FERMI_PAYLOAD_DATA[0];

  return (
    <section className="psp-section mission-section" id="instruments">
      <div className="psp-wrap">
        <div className="psp-section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div className="psp-badge-row">
              <span className="psp-pill">
                <span className="psp-dot pulse" style={{ background: "#C084FC" }} />
                {isUk ? "ІНЖЕНЕРНА АНАТОМІЯ АПАРАТА FERMI" : "FERMI SPACECRAFT ANATOMY"}
              </span>
              <span className="psp-pill">
                🔬 {isUk ? "7 КЛЮЧОВИХ СИСТЕМ ТА ДЕТЕКТОРІВ" : "7 SCIENTIFIC & BUS SUBSYSTEMS"}
              </span>
            </div>

            <h2 className="psp-section-title">
              {isUk ? "Анатомія та Інструменти Гамма-Телескопа Fermi" : "Fermi Instruments & Payload Architecture"}
            </h2>
            <p className="psp-section-desc">
              {isUk
                ? "Науковий комплекс Fermi об'єднує трековий спектрометр LAT та монітор гамма-спалахів GBM. Спільно вони перекривають рекордний діапазон енергій від 8 кеВ до понад 300 ГеВ, фіксуючи найжорстокіші катаклізми космосу."
                : "Fermi's payload combines the Large Area Telescope (LAT) and Gamma-ray Burst Monitor (GBM), spanning an unprecedented energy window from 8 keV to >300 GeV to capture extreme cosmological explosions."}
            </p>
          </div>

          {/* Quick Metrics Cluster */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ background: "rgba(10, 12, 26, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(192, 132, 252, 0.25)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "var(--text-dim)" }}>LAUNCH MASS:</span>
              <span style={{ color: "var(--fermi-accent, #C084FC)", fontWeight: 700 }}>4,303 {isUk ? "кг" : "kg"}</span>
            </div>
            <div style={{ background: "rgba(10, 12, 26, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(192, 132, 252, 0.25)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "var(--text-dim)" }}>ENERGY COVERAGE:</span>
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>8 keV – &gt;300 GeV</span>
            </div>
            <div style={{ background: "rgba(10, 12, 26, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(192, 132, 252, 0.25)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "var(--text-dim)" }}>SOLAR POWER:</span>
              <span style={{ color: "#ffffff", fontWeight: 700 }}>3,100 W (Dual Wings)</span>
            </div>
          </div>
        </div>

        {/* Responsive Grid Instrument Selector Tabs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: 8,
            marginBottom: 24,
          }}
        >
          {FERMI_PAYLOAD_DATA.map((inst) => {
            const isActive = activeKey === inst.key;
            return (
              <button
                key={inst.key}
                type="button"
                className={`psp-preset-btn ${isActive ? "active" : ""}`}
                style={{
                  fontSize: 11.5,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  padding: "8px 10px",
                  borderColor: isActive ? "var(--fermi-accent, #C084FC)" : "rgba(192, 132, 252, 0.2)",
                  color: isActive ? "#F3E8FF" : "#94a3b8",
                  background: isActive ? "rgba(139, 92, 246, 0.25)" : "rgba(10, 12, 26, 0.6)",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  transition: "all 0.18s ease",
                }}
                onClick={() => setActiveKey(inst.key)}
              >
                <span
                  className={`psp-dot ${isActive ? "pulse" : ""}`}
                  style={{
                    background: isActive ? "var(--fermi-accent, #C084FC)" : "var(--text-dim)",
                    width: 6,
                    height: 6,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontWeight: isActive ? 700 : 500, whiteSpace: "nowrap" }}>
                  {`${inst.num} ${inst.acronym}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Interactive Schematic & Dossier */}
        <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28, alignItems: "stretch" }}>
          {/* Left Column: Schematic Frame with Crosshairs & Pins */}
          <div
            style={{
              background: "rgba(10, 12, 26, 0.75)",
              border: "1px solid rgba(192, 132, 252, 0.25)",
              borderRadius: 16,
              padding: 22,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top HUD Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 10,
                borderBottom: "1px solid rgba(192, 132, 252, 0.2)",
                marginBottom: 14,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fermi-accent, #C084FC)", fontWeight: 700 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#C084FC",
                    boxShadow: "0 0 8px #C084FC",
                  }}
                />
                <span>FERMI_ANATOMY // NASA_GSFC_LEO_550KM</span>
              </div>
              <div style={{ color: "var(--text-dim)" }}>
                FOV: <strong style={{ color: "#fff" }}>2.4 sr (LAT)</strong> • <span style={{ color: "var(--teal, #06B6D4)" }}>ALL-SKY 3H</span>
              </div>
            </div>

            {/* Interactive Schematic Viewport */}
            <div
              style={{
                minHeight: 410,
                position: "relative",
                borderRadius: 14,
                overflow: "hidden",
                background: "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12) 0%, rgba(6, 7, 20, 0.85) 75%)",
                border: "1px solid rgba(192, 132, 252, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/fermi/images/preview.png"
                alt="Fermi Spacecraft Anatomy"
                style={{
                  maxHeight: 330,
                  maxWidth: "90%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 25px rgba(139, 92, 246, 0.35))",
                }}
              />

              {/* Central HUD Crosshair Rings */}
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
                    width: 220,
                    height: 220,
                    borderRadius: "50%",
                    border: "1px solid rgba(192, 132, 252, 0.18)",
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
                      border: "1px dashed rgba(192, 132, 252, 0.22)",
                    }}
                  />
                </div>
              </div>

              {/* Hotspot Pins */}
              {FERMI_PAYLOAD_DATA.map((item) => {
                const isActive = activeKey === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveKey(item.key)}
                    style={{
                      position: "absolute",
                      left: item.pinLeft,
                      top: item.pinTop,
                      transform: "translate(-50%, -50%)",
                      background: isActive ? "var(--fermi-accent, #C084FC)" : "rgba(10, 12, 26, 0.85)",
                      color: isActive ? "#060714" : "#cbd5e1",
                      border: isActive ? "2px solid #fff" : "1px solid rgba(192, 132, 252, 0.4)",
                      boxShadow: isActive ? "0 0 20px rgba(192, 132, 252, 0.9)" : "0 2px 8px rgba(0,0,0,0.6)",
                      borderRadius: "20px",
                      padding: "4px 8px",
                      fontSize: "11px",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                      cursor: "pointer",
                      zIndex: isActive ? 5 : 2,
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: isActive ? "#060714" : "var(--fermi-accent, #C084FC)",
                      }}
                    />
                    <span>{`${item.num} ${item.acronym}`}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Status Ticker */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 12,
                marginTop: 12,
                borderTop: "1px solid rgba(192, 132, 252, 0.2)",
                fontSize: 10.5,
                fontFamily: "var(--font-mono)",
                color: "var(--text-dim)",
              }}
            >
              <span>LOCK: {activeInst.badgeOrg}</span>
              <span>ENERGY: {activeInst.rangeInfo}</span>
            </div>
          </div>

          {/* Right Column: Instrument Technical Dossier */}
          <div
            style={{
              background: "rgba(10, 12, 26, 0.85)",
              border: "1px solid rgba(192, 132, 252, 0.25)",
              borderRadius: 16,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          >
            <div>
              {/* Badge Org & Type */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    padding: "3px 8px",
                    borderRadius: 4,
                    background: "rgba(139, 92, 246, 0.2)",
                    color: "var(--fermi-accent, #C084FC)",
                    border: "1px solid rgba(192, 132, 252, 0.35)",
                    fontWeight: 700,
                  }}
                >
                  {activeInst.badgeOrg}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--teal, #06B6D4)" }}>
                  {isUk ? activeInst.badgeTypeUk : activeInst.badgeTypeEn}
                </span>
              </div>

              {/* Title & Description */}
              <h3
                style={{
                  fontSize: 20,
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  lineHeight: 1.3,
                  margin: "0 0 12px 0",
                }}
              >
                {isUk ? activeInst.titleUk : activeInst.titleEn}
              </h3>

              <p
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.65,
                  color: "#cbd5e1",
                  margin: "0 0 20px 0",
                }}
              >
                {isUk ? activeInst.descUk : activeInst.descEn}
              </p>

              {/* 4 Specifications Cards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                    {isUk ? activeInst.spec1KUk : activeInst.spec1KEn}
                  </span>
                  <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--fermi-accent, #C084FC)" }}>
                    {activeInst.spec1V}
                  </strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block", marginTop: 2 }}>
                    {isUk ? activeInst.spec1SubUk : activeInst.spec1SubEn}
                  </span>
                </div>

                <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                    {isUk ? activeInst.spec2KUk : activeInst.spec2KEn}
                  </span>
                  <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#fff" }}>
                    {activeInst.spec2V}
                  </strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block", marginTop: 2 }}>
                    {isUk ? activeInst.spec2SubUk : activeInst.spec2SubEn}
                  </span>
                </div>

                <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                    {isUk ? activeInst.spec3KUk : activeInst.spec3KEn}
                  </span>
                  <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--teal, #06B6D4)" }}>
                    {activeInst.spec3V}
                  </strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block", marginTop: 2 }}>
                    {isUk ? activeInst.spec3SubUk : activeInst.spec3SubEn}
                  </span>
                </div>

                <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 9.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)", display: "block" }}>
                    {isUk ? activeInst.spec4KUk : activeInst.spec4KEn}
                  </span>
                  <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#fff" }}>
                    {activeInst.spec4V}
                  </strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block", marginTop: 2 }}>
                    {isUk ? activeInst.spec4SubUk : activeInst.spec4SubEn}
                  </span>
                </div>
              </div>

              {/* Breakthrough Note */}
              <div
                style={{
                  background: "rgba(139, 92, 246, 0.08)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  borderLeft: "3px solid var(--fermi-accent, #C084FC)",
                  marginBottom: 20,
                }}
              >
                <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--fermi-accent, #C084FC)", fontWeight: 700, marginBottom: 4 }}>
                  ★ {isUk ? "ГОЛОВНЕ НАУКОВЕ ВІДКРИТТЯ ТА ДОСЯГНЕННЯ" : "FLAGSHIP DISCOVERY & SCIENCE IMPACT"}
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.55, color: "#e2e8f0" }}>
                  {isUk ? activeInst.breakthroughUk : activeInst.breakthroughEn}
                </div>
              </div>
            </div>

            {/* Bottom Action & Status */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#10B981", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
                <span>{isUk ? activeInst.statusUk : activeInst.statusEn}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpen3D && onOpen3D(activeInst.key)}
                style={{
                  width: "100%",
                  padding: "12px 18px",
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 13,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  boxShadow: "0 4px 15px rgba(139, 92, 246, 0.4)",
                  transition: "all 0.2s ease",
                }}
              >
                <span>⛶</span>
                <span>
                  {isUk
                    ? `ПІДСВІТИТИ ${activeInst.acronym} У 3D МОДЕЛІ`
                    : `INSPECT ${activeInst.acronym} IN 3D LAB`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
