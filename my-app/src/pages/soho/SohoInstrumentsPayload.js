import { useState } from "react";
import { useTranslation } from "react-i18next";

export const SOHO_PAYLOAD_DATA = [
  {
    key: "lasco",
    num: "01",
    acronym: "LASCO",
    pinLeft: "56%",
    pinTop: "33%",
    badgeOrg: "LASCO // US NRL & MAX PLANCK MPS",
    badgeTypeUk: "КОРОНОГРАФИ ШИРОКОГО ПОЛЯ C2/C3",
    badgeTypeEn: "WIDE-FIELD CORONAGRAPHS C2/C3",
    titleUk: "LASCO: Ширококутний Спектрометричний Коронограф",
    titleEn: "LASCO: Large Angle and Spectrometric Coronagraph",
    descUk:
      "Два коронографи (C2 та C3) зі штучним затіненням сонячного диска зовнішніми конусами. Фіксують корональні викиди маси (CME) на відстанях від 1.5 до 32 сонячних радіусів (до орбіти Меркурія). Відкрили понад 5100 навколосонячних комет родини Крейца.",
    descEn:
      "Two externally occulted coronagraphs (C2 and C3) imaging coronal plasma from 1.5 to 32 solar radii (past Mercury's orbit). Discovered over 5,100 Kreutz sungrazing comets and serves as humanity's primary 24/7 space weather CME early-warning monitor.",
    spec1KUk: "ПОЛЕ ЗОРУ (FOV):",
    spec1KEn: "FIELD OF VIEW:",
    spec1V: "1.5 — 32 R☉",
    spec1SubUk: "C2 (1.5-6) / C3 (3.7-32)",
    spec1SubEn: "C2 (1.5-6) / C3 (3.7-32)",
    spec2KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec2KEn: "OPTICAL BAND:",
    spec2V: "400 — 850 nm",
    spec2SubUk: "Поляризаційні фільтри",
    spec2SubEn: "Polarization filter set",
    spec3KUk: "ПРИГНІЧЕННЯ СВІТЛА:",
    spec3KEn: "LIGHT REJECTION:",
    spec3V: "> 10⁻⁸ фонового",
    spec3SubUk: "Штучне затемнення",
    spec3SubEn: "Artificial occultation",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "39.5 kg • 42 W",
    spec4SubUk: "3 камери + DSP процесори",
    spec4SubEn: "3 optics + DSP package",
    breakthroughUk:
      "Революціонізував прогнозування геомагнітних бур завдяки реєстрації повнокільцевих викидів «halo CME» та виявив понад половину всіх відомих комет в історії астрономії.",
    breakthroughEn:
      "Revolutionized space weather forecasting via Earth-directed full-halo CME detections and discovered over 50% of all comets known to science.",
    statusUk: "СТАТУС: ПОТІК АКТИВНИЙ / 100% КАЛІБРОВАНО",
    statusEn: "STATUS: ACTIVE FEED / 100% NOMINAL",
    contractor: "Naval Research Laboratory & Max Planck",
    rangeInfo: "1.5 — 32 R☉ • 400-850 нм",
  },
  {
    key: "eit",
    num: "02",
    acronym: "EIT",
    pinLeft: "45%",
    pinTop: "33%",
    badgeOrg: "EIT // NASA GSFC & IAS FRANCE",
    badgeTypeUk: "ТЕЛЕСКОП ЕКСТРЕМАЛЬНОГО УФ",
    badgeTypeEn: "EXTREME ULTRAVIOLET TELESCOPE",
    titleUk: "EIT: Телескоп екстремального ультрафіолетового діапазону",
    titleEn: "EIT: Extreme ultraviolet Imaging Telescope",
    descUk:
      "Телескоп нормального падіння з багатошаровою Mo/Si оптикою. Отримує високороздільні знімки сонячної хромосфери, перехідної зони та корони у 4 спектральних лініях Fe IX/X, Fe XII, Fe XV та He II за температур від 60 000 до 2 000 000 K.",
    descEn:
      "Normal-incidence telescope with multilayer Mo/Si optics imaging the solar disk in 4 emission lines (171, 195, 284, 304 Å) spanning 60,000 to 2,000,000 K, unveiling dynamic magnetic loops and coronal holes.",
    spec1KUk: "4 КАНАЛИ ДОВЖИН ХВИЛЬ:",
    spec1KEn: "4 SPECTRAL CHANNELS:",
    spec1V: "171, 195, 284, 304 Å",
    spec1SubUk: "Fe IX, Fe XII, Fe XV, He II",
    spec1SubEn: "Fe IX, Fe XII, Fe XV, He II",
    spec2KUk: "ТЕМПЕРАТУРНЕ ОХОПЛЕННЯ:",
    spec2KEn: "TEMPERATURE REGIME:",
    spec2V: "60 000 — 2 000 000 K",
    spec2SubUk: "Хромосфера до корони",
    spec2SubEn: "Chromosphere to corona",
    spec3KUk: "ПОЛЕ ТА РОЗДІЛЬНІСТЬ:",
    spec3KEn: "FOV & RESOLUTION:",
    spec3V: "45 × 45′ • 2.6″/px",
    spec3SubUk: "Повний диск Сонця",
    spec3SubEn: "Full solar disk CCD",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "16.8 kg • 12 W",
    spec4SubUk: "Квадрантний фільтр",
    spec4SubEn: "Quadrant filter wheel",
    breakthroughUk:
      "Відкриття хвиль Мортона та глобальних сонячних цунамі (EIT waves) — гігантських ударних хвиль у короні, що поширюються зі швидкістю понад 1000 км/с.",
    breakthroughEn:
      "Discovered global coronal waves (EIT waves / Moreton shock fronts) expanding across the entire solar hemisphere at over 1,000 km/s.",
    statusUk: "СТАТУС: ТЕМПЕРАТУРНА СХЕМА АКТИВНА",
    statusEn: "STATUS: THERMAL SPECTRA ACTIVE",
    contractor: "NASA GSFC & Institut d'Astrophysique Spatiale",
    rangeInfo: "171 — 304 Å • 60k-2M K",
  },
  {
    key: "mdi",
    num: "03",
    acronym: "MDI",
    pinLeft: "50%",
    pinTop: "42%",
    badgeOrg: "MDI // STANFORD UNIVERSITY & LOCKHEED",
    badgeTypeUk: "ГЕЛІОСЕЙСМОЛОГІЯ ТА МАГНІТОГРАМИ",
    badgeTypeEn: "HELIOSEISMIC & DOPPLER IMAGER",
    titleUk: "MDI: Прилад вимірювання ефекту Доплера Майкельсона",
    titleEn: "MDI: Michelson Doppler Imager",
    descUk:
      "Вимірював швидкість вертикальних звукових коливань поверхні Сонця у лінії Ni I 676.8 нм з точністю до міліметрів на секунду. Здійснив прорив у геліосейсмології, склавши першу точну карту підповерхневих акустичних хвиль та внутрішнього обертання сонячного ядра.",
    descEn:
      "Measured vertical photospheric velocity oscillations and longitudinal magnetic fields using the Ni I 676.8 nm absorption line to probe sound speeds and differential rotation deep within the solar interior.",
    spec1KUk: "СПЕКТРАЛЬНА ЛІНІЯ:",
    spec1KEn: "OPTICAL LINE:",
    spec1V: "Ni I 676.8 nm",
    spec1SubUk: "Швидкість Доплера",
    spec1SubEn: "Doppler line shift",
    spec2KUk: "ЧУТЛИВІСТЬ ШВИДКОСТІ:",
    spec2KEn: "VELOCITY SENSITIVITY:",
    spec2V: "±1 mm / s",
    spec2SubUk: "Акустичні моди p/g",
    spec2SubEn: "Acoustic p & g modes",
    spec3KUk: "ПРОСТОРОВА РОЗДІЛЬНІСТЬ:",
    spec3KEn: "SPATIAL RESOLUTION:",
    spec3V: "4″ (Full) / 1.2″ (High)",
    spec3SubUk: "1024×1024 CCD матриця",
    spec3SubEn: "1024×1024 CCD camera",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "56.4 kg • 52 W",
    spec4SubUk: "Майкельсонів інтерферометр",
    spec4SubEn: "Michelson interferometer",
    breakthroughUk:
      "Картографування сонячного тахоклину — критичного прихованого шару тертя між ядром та конвективною оболонкою, де генерується глобальне магнітне поле Сонця.",
    breakthroughEn:
      "First definitive mapping of the solar tachocline — the thin internal shear zone where the Sun's global magnetic dynamo originates.",
    statusUk: "СТАТУС: БАЗА ДАНИХ ЕТАЛОННОГО ЦИКЛУ",
    statusEn: "STATUS: BENCHMARK CYCLE DATABASE",
    contractor: "Stanford University & Lockheed Martin",
    rangeInfo: "Ni I 676.8 nm • ±1 mm/s",
  },
  {
    key: "celias",
    num: "04",
    acronym: "CELIAS",
    pinLeft: "40%",
    pinTop: "44%",
    badgeOrg: "CELIAS // UNIV. BERN & MAX PLANCK MPE",
    badgeTypeUk: "АНАЛІЗАТОР СКЛАДУ СОНЯЧНОГО ВІТРУ",
    badgeTypeEn: "CHARGE & ISOTOPE SPECTROMETER",
    titleUk: "CELIAS: Система аналізу заряду, елементного та ізотопного складу",
    titleEn: "CELIAS: Charge, Element, and Isotope Analysis System",
    descUk:
      "Комплекс мас-спектрометрів високої роздільності, що вимірюють іонний склад сонячного вітру від водню до заліза. Визначає швидкість, температуру і ступінь іонізації плазми, діагностуючи термодинаміку корони в точці витоку потоків.",
    descEn:
      "High-resolution electrostatic mass spectrometer suite measuring solar wind ion composition, charge states, and kinetics from hydrogen to iron, diagnosing coronal temperatures at plasma source regions.",
    spec1KUk: "ЕНЕРГЕТИЧНИЙ ДІАПАЗОН:",
    spec1KEn: "ENERGY RANGE:",
    spec1V: "0.1 — 1000 keV",
    spec1SubUk: "Іони від H до Fe",
    spec1SubEn: "Ions from H to Fe",
    spec2KUk: "ІЗОТОПНЕ РОЗДІЛЕННЯ:",
    spec2KEn: "ISOTOPE RESOLUTION:",
    spec2V: "³He/⁴He, ²⁰Ne, ²²Ne, Fe",
    spec2SubUk: "Швидкий і повільний вітер",
    spec2SubEn: "Fast & slow solar wind",
    spec3KUk: "ЧАСОВА ДИСКРЕТНІСТЬ:",
    spec3KEn: "TIME RESOLUTION:",
    spec3V: "30 — 300 s",
    spec3SubUk: "In-situ семплінг L1",
    spec3SubEn: "In-situ L1 plasma",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "22.0 kg • 21 W",
    spec4SubUk: "Датчики CTOF, MTOF, STOF",
    spec4SubEn: "CTOF, MTOF & STOF heads",
    breakthroughUk:
      "Точні вимірювання ізотопного співвідношення гелію-3 до гелію-4 та виявлення безперервної конвективної подачі важких елементів із сонячних глибин.",
    breakthroughEn:
      "Unprecedented measurements of ³He/⁴He isotope ratios and solar wind kinetic temperatures, validating coronal expansion heating models.",
    statusUk: "СТАТУС: IN-SITU ПОТІК ЧАСТИНОК 100% АКТИВНИЙ",
    statusEn: "STATUS: IN-SITU FLUX MONITOR NOMINAL",
    contractor: "University of Bern & Max Planck MPE",
    rangeInfo: "0.1 — 1000 кеВ • ³He/⁴He",
  },
  {
    key: "golf",
    num: "05",
    acronym: "GOLF",
    pinLeft: "54%",
    pinTop: "52%",
    badgeOrg: "GOLF // IAS FRANCE & CEA SACLAY",
    badgeTypeUk: "СПЕКТРОМЕТР ГЛИБИННИХ КОЛИВАНЬ ЯДРА",
    badgeTypeEn: "GLOBAL CORE OSCILLATIONS",
    titleUk: "GOLF: Глобальні коливання на низьких частотах",
    titleEn: "GOLF: Global Oscillations at Low Frequencies",
    descUk:
      "Резонансний натрієвий спектрометр для фіксації глобальних радіальних коливань Сонця як єдиної зорі. Вимірює акустичні p-моди низького ступеня (l=0, 1, 2) та веде пошук невловимих гравітаційних g-мод, проникаючи в самісіньке термоядерне ядро Сонця.",
    descEn:
      "Resonant sodium vapor scattering spectrometer measuring global radial velocity oscillations of the Sun as an integrated star. Probes low-degree acoustic p-modes and deep interior g-modes down to the thermonuclear core.",
    spec1KUk: "РЕЗОНАНСНІ ЛІНІЇ:",
    spec1KEn: "RESONANCE LINES:",
    spec1V: "Na D1 & D2 (589 nm)",
    spec1SubUk: "Атомна пара натрію",
    spec1SubEn: "Sodium vapor cell",
    spec2KUk: "ЧАСТОТНИЙ ДІАПАЗОН:",
    spec2KEn: "FREQUENCY BAND:",
    spec2V: "1 µHz — 10 mHz",
    spec2SubUk: "Гравітаційні g-моди",
    spec2SubEn: "Core gravity g-modes",
    spec3KUk: "ТОЧНІСТЬ ШВИДКОСТІ:",
    spec3KEn: "VELOCITY PRECISION:",
    spec3V: "1 mm / s / 20 діб",
    spec3SubUk: "Надстабільний еталон",
    spec3SubEn: "Ultrasensitive baseline",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "28.0 kg • 19 W",
    spec4SubUk: "Постійний магніт 5000 G",
    spec4SubEn: "5000 Gauss permanent magnet",
    breakthroughUk:
      "Визначення швидкості обертання сонячного термоядерного ядра — воно обертається майже як тверде тіло зі швидкістю, вищою за фотосферу.",
    breakthroughEn:
      "Constrained the rotational velocity of the solar thermonuclear core, revealing nearly rigid core rotation beneath the radiative zone.",
    statusUk: "СТАТУС: РЕЗОНАНСНИЙ СПЕКТРОМЕТР НОМІНАЛ",
    statusEn: "STATUS: RESONANCE SPECTROMETER ACTIVE",
    contractor: "Institut d'Astrophysique Spatiale (IAS)",
    rangeInfo: "1 µHz — 10 mHz • Na D1/D2",
  },
  {
    key: "virgo",
    num: "06",
    acronym: "VIRGO",
    pinLeft: "59%",
    pinTop: "44%",
    badgeOrg: "VIRGO // PMOD/WRC DAVOS & ESA",
    badgeTypeUk: "СОНЯЧНА ПОСТІЙНА ТА ІРРАДІАЦІЯ",
    badgeTypeEn: "TOTAL SOLAR IRRADIANCE (TSI)",
    titleUk: "VIRGO: Мінливість сонячної радіації та гравітаційні коливання",
    titleEn: "VIRGO: Variability of Solar Irradiance and Gravity Oscillations",
    descUk:
      "Комплекс абсолютних радіометрів та точних фотометрів, що безперервно вимірюють повну сонячну постійну (Total Solar Irradiance, TSI). Сформував найдовший золотий стандарт вимірювання енергетичного виходу Сонця протягом трьох повних 11-річних циклів.",
    descEn:
      "Absolute radiometers and precision filter radiometers continuously monitoring Total Solar Irradiance (TSI) and spectral solar irradiance across three unbroken 11-year solar cycles with climate-grade accuracy.",
    spec1KUk: "ЕТАЛОН СОНЯЧНОЇ ПОСТІЙНОЇ:",
    spec1KEn: "SOLAR CONSTANT BENCHMARK:",
    spec1V: "1361.0 W / m²",
    spec1SubUk: "Точність < 0.01%",
    spec1SubEn: "Precision < 0.01%",
    spec2KUk: "СПЕКТРАЛЬНІ СМУГИ:",
    spec2KEn: "SPECTRAL BANDS:",
    spec2V: "0.2 — 100 µm (TSI)",
    spec2SubUk: "402, 500, 862 nm",
    spec2SubEn: "402, 500, 862 nm SPM",
    spec3KUk: "ДАТЧИКИ РАДІОМЕТРІЇ:",
    spec3KEn: "RADIOMETER HEADS:",
    spec3V: "PMO6-V + DIARAD",
    spec3SubUk: "Абсолютна порожнина",
    spec3SubEn: "Dual active-cavity",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "14.5 kg • 13 W",
    spec4SubUk: "Швейцарський еталон PMOD",
    spec4SubEn: "Swiss PMOD calibration",
    breakthroughUk:
      "Створення безперервного 30-річного кліматичного ряду сонячної іррадіації, що довів стабільність виходу енергії Сонця в межах ±0.1% між максимумами й мінімумами.",
    breakthroughEn:
      "Established the 30-year unbroken climate baseline for Total Solar Irradiance, proving total solar variability is capped at ~0.1% over solar cycles.",
    statusUk: "СТАТУС: КЛІМАТИЧНИЙ МОНІТОР АКТИВНИЙ",
    statusEn: "STATUS: CLIMATE BENCHMARK NOMINAL",
    contractor: "PMOD/WRC Davos & ESA",
    rangeInfo: "1361 W/m² • 0.2 — 100 µm",
  },
  {
    key: "swan",
    num: "07",
    acronym: "SWAN",
    pinLeft: "61%",
    pinTop: "29%",
    badgeOrg: "SWAN // CNRS FRANCE & FMI FINLAND",
    badgeTypeUk: "ВОДНЕВИЙ УФ-КАРТОГРАФ 4π",
    badgeTypeEn: "LYMAN-ALPHA ALL-SKY MAPPER",
    titleUk: "SWAN: Аналізатор анізотропії сонячного вітру",
    titleEn: "SWAN: Solar Wind Anisotropies",
    descUk:
      "Сканує випромінювання Лайман-альфа водню (121.6 нм), що розсіюється атомами міжзоряного середовища під час перетину геліосфери. Складає 3D-карти розподілу сонячного вітру за широтою та відкрив десятки нових комет (комети Свона).",
    descEn:
      "Scans the 4π sky for backscattered Lyman-alpha emissions of interstellar hydrogen to map the large-scale 3D latitude distribution of the solar wind, serendipitously discovering dozens of bright SWAN comets.",
    spec1KUk: "СПЕКТРАЛЬНА ЛІНІЯ:",
    spec1KEn: "SPECTRAL WAVELENGTH:",
    spec1V: "121.6 nm (Lyman-α)",
    spec1SubUk: "Резонанс водню H I",
    spec1SubEn: "Neutral hydrogen glow",
    spec2KUk: "ОХОПЛЕННЯ НЕБА:",
    spec2KEn: "SKY COVERAGE:",
    spec2V: "4π стерадіан",
    spec2SubUk: "Повна небесна сфера",
    spec2SubEn: "Full celestial sphere",
    spec3KUk: "ВОДНЕВІ КЮВЕТИ:",
    spec3KEn: "ABSORPTION CELLS:",
    spec3V: "2× водневі поглиначі",
    spec3SubUk: "Калібрування доплера",
    spec3SubEn: "Doppler wind calibration",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "12.7 kg • 16 W",
    spec4SubUk: "Дві сенсорні головки",
    spec4SubEn: "Dual periscope sensors",
    breakthroughUk:
      "Перша повна 3D-мапа сонячного вітру в полярних широтах та відкриття знаменитих комет Свона (включно з кометою C/2006 M4 SWAN).",
    breakthroughEn:
      "First 3D mapping of the heliosphere's solar wind latitude profile and direct discovery of bright outgassing SWAN comets.",
    statusUk: "СТАТУС: УФ-КАРТОГРАФУВАННЯ АКТИВНЕ",
    statusEn: "STATUS: ALL-SKY SCAN ACTIVE",
    contractor: "Service d'Aéronomie (CNRS) & FMI Finland",
    rangeInfo: "121.6 nm • 4π огляд",
  },
  {
    key: "uvcs",
    num: "08",
    acronym: "UVCS",
    pinLeft: "39%",
    pinTop: "29%",
    badgeOrg: "UVCS // HARVARD CFA & UNIV. FLORENCE",
    badgeTypeUk: "УЛЬТРАФІОЛЕТОВИЙ КОРОНОГРАФ-СПЕКТРОМЕТР",
    badgeTypeEn: "ULTRAVIOLET CORONAGRAPH SPECTROMETER",
    titleUk: "UVCS: Ультрафіолетовий коронограф-спектрометр",
    titleEn: "UVCS: Ultraviolet Coronagraph Spectrometer",
    descUk:
      "Спеціалізований коронограф-спектрометр для вимірювання швидкостей, температур і кінетики іонів у вищих шарах сонячної корони від 1.2 до 10 радіусів Сонця. Розгадав таємницю екстремального розігріву іонів кисню та протонів у корональних дірах.",
    descEn:
      "Spectrometric coronagraph diagnosing ultraviolet emission lines between 1.2 and 10 solar radii to measure temperatures and outflows of protons and heavy ions, resolving key mysteries of coronal hole heating.",
    spec1KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec1KEn: "SPECTRAL BAND:",
    spec1V: "94 — 136 nm",
    spec1SubUk: "O VI (103.2), Ly-α (121.6)",
    spec1SubEn: "O VI (103.2), Ly-α (121.6)",
    spec2KUk: "ОХОПЛЕННЯ КОРОНИ:",
    spec2KEn: "CORONAL FOV:",
    spec2V: "1.2 — 10 R☉",
    spec2SubUk: "Прискорення вітру",
    spec2SubEn: "Wind acceleration zone",
    spec3KUk: "ТЕМПЕРАТУРА КИСНЮ:",
    spec3KEn: "OXYGEN ION TEMP:",
    spec3V: "T > 100 000 000 K",
    spec3SubUk: "Анізотропний нагрів",
    spec3SubEn: "High-perpendicular T",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "135 kg • 58 W",
    spec4SubUk: "Гігантська 2-метрова труба",
    spec4SubEn: "2-meter spectrometer pylon",
    breakthroughUk:
      "Довів, що іони кисню в короні розігріваються до понад 100 мільйонів градусів і рухаються набагато швидше за протони через циклотронний хвильовий резонанс.",
    breakthroughEn:
      "Discovered that oxygen ions in coronal holes are heated to over 100 million Kelvin and flow faster than protons due to ion-cyclotron wave dissipation.",
    statusUk: "СТАТУС: ФУНДАМЕНТАЛЬНІ АРХІВИ КІНЕТИКИ",
    statusEn: "STATUS: KINETIC ARCHIVE BENCHMARK",
    contractor: "Harvard-Smithsonian CfA & ASI Italy",
    rangeInfo: "94 — 136 nm • 1.2-10 R☉",
  },
  {
    key: "sumer",
    num: "09",
    acronym: "SUMER",
    pinLeft: "44%",
    pinTop: "24%",
    badgeOrg: "SUMER // MAX PLANCK MPS & NASA GSFC",
    badgeTypeUk: "СПЕКТРОМЕТР ВИСОКОЇ РОЗДІЛЬНОСТІ EUV",
    badgeTypeEn: "HIGH-RESOLUTION EUV SPECTROMETER",
    titleUk: "SUMER: Вимірювання ультрафіолетового випромінювання Сонця",
    titleEn: "SUMER: Solar Ultraviolet Measurements of Emitted Radiation",
    descUk:
      "Прецизійний дифракційний телескоп-спектрометр normal-incidence для діагностики плазмових потоків, турбулентності та температури хромосфери і корони у вакуумному ультрафіолеті (500–1610 Å).",
    descEn:
      "High-resolution normal-incidence EUV grating spectrometer measuring plasma velocity shifts, turbulence, density, and kinetic temperatures across 500-1610 Å in the solar transition region and lower corona.",
    spec1KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec1KEn: "SPECTRAL BAND:",
    spec1V: "50 — 161 nm",
    spec1SubUk: "500 — 1610 Å VUV",
    spec1SubEn: "500 — 1610 Å VUV",
    spec2KUk: "СПЕКТРАЛЬНА РОЗДІЛЬНІСТЬ:",
    spec2KEn: "SPECTRAL RESOLUTION:",
    spec2V: "λ / Δλ ≈ 30 000",
    spec2SubUk: "Доплерівські зсуви 1 км/с",
    spec2SubEn: "1 km/s Doppler velocity",
    spec3KUk: "ТЕМПЕРАТУРНЕ ВІКНО:",
    spec3KEn: "THERMAL WINDOW:",
    spec3V: "10 000 — 2 000 000 K",
    spec3SubUk: "Хромосфера до корони",
    spec3SubEn: "Chromosphere to corona",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "115 kg • 44 W",
    spec4SubUk: "Кремній-карбідне SiC дзеркало",
    spec4SubEn: "CVD SiC primary mirror",
    breakthroughUk:
      "Відкриття первинних витоків сонячного вітру над магнітною сіткою хромосфери та детекція високошвидкісних мікровикидів корональної плазми.",
    breakthroughEn:
      "Pinpointed the exact geometric origin of fast solar wind outflows rooted in chromospheric magnetic network funnels.",
    statusUk: "СТАТУС: БАЗОВИЙ АТЛАС УФ-ЛІНІЙ",
    statusEn: "STATUS: VUV SPECTRAL ATLAS NOMINAL",
    contractor: "Max Planck Institute for Solar System Research",
    rangeInfo: "50 — 161 nm • λ/Δλ ~ 30,000",
  },
  {
    key: "cds",
    num: "10",
    acronym: "CDS",
    pinLeft: "52%",
    pinTop: "23%",
    badgeOrg: "CDS // RUTHERFORD APPLETON LAB (RAL)",
    badgeTypeUk: "КОРОНАЛЬНИЙ ДІАГНОСТИЧНИЙ СПЕКТРОМЕТР",
    badgeTypeEn: "CORONAL DIAGNOSTIC SPECTROMETER",
    titleUk: "CDS: Корональний діагностичний спектрометр",
    titleEn: "CDS: Coronal Diagnostic Spectrometer",
    descUk:
      "Комбінований спектрометр нормального і косого падіння (NIS/GIS), що охоплює екстремальний ультрафіолет 150–785 Å. Визначає густину і температуру сонячних петель та корональних дір за лініями іонізованого заліза й кремнію.",
    descEn:
      "Dual normal and grazing incidence spectrometer suite (NIS & GIS) covering 150-785 Å EUV. Quantifies plasma electron density and temperature structures of active regions and flares.",
    spec1KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec1KEn: "SPECTRAL BANDS:",
    spec1V: "15 — 78.5 nm",
    spec1SubUk: "EUV лінії NIS/GIS",
    spec1SubEn: "NIS & GIS EUV lines",
    spec2KUk: "ДІАГНОСТИКА ГУСТИНИ:",
    spec2KEn: "DENSITY SENSITIVITY:",
    spec2V: "10⁸ — 10¹² cm⁻³",
    spec2SubUk: "Fe X–Fe XIV дублети",
    spec2SubEn: "Fe X–Fe XIV line pairs",
    spec3KUk: "ПРОСТОРОВЕ ПОЛЕ:",
    spec3KEn: "SPATIAL FOV:",
    spec3V: "4 × 4 arcmin",
    spec3SubUk: "Растрове сканування",
    spec3SubEn: "Raster scan engine",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "101 kg • 52 W",
    spec4SubUk: "Двоканальна телескопна схема",
    spec4SubEn: "Dual optical bench",
    breakthroughUk:
      "Створення перших тривимірних карт електронної густини у корональних петлях та підтвердження швидких плазмових викидів уздовж відкритих силових ліній.",
    breakthroughEn:
      "Delivered the first comprehensive electron density maps across coronal magnetic loops, revealing explosive reconnection heating.",
    statusUk: "СТАТУС: ЕТАЛОННИЙ СПЕКТРАЛЬНИЙ РАСТР",
    statusEn: "STATUS: DENSITY ATLAS BENCHMARK",
    contractor: "Rutherford Appleton Laboratory (UK)",
    rangeInfo: "15 — 78.5 nm • Fe X-XIV",
  },
  {
    key: "costep",
    num: "11",
    acronym: "COSTEP",
    pinLeft: "43%",
    pinTop: "56%",
    badgeOrg: "COSTEP // UNIVERSITY OF KIEL (GERMANY)",
    badgeTypeUk: "АНАЛІЗАТОР СУПРАТЕРМАЛЬНИХ ЧАСТИНОК",
    badgeTypeEn: "ENERGETIC PARTICLE SENSOR",
    titleUk: "COSTEP: Дослідження надтеплових та енергійних частинок",
    titleEn: "COSTEP: Comprehensive Suprathermal & Energetic Particle Analyzer",
    descUk:
      "Два телескопи частинок (LION та EPHIN) для реєстрації електронів від 44 кеВ до >50 МеВ, а також протонів та альфа-частинок сонячного походження під час спалахів та радіаційних штормів.",
    descEn:
      "Twin particle telescope systems (LION and EPHIN) detecting solar electrons from 44 keV to >50 MeV, protons, and helium nuclei during flare acceleration and coronal shocks.",
    spec1KUk: "ЕНЕРГІЇ ЕЛЕКТРОНІВ:",
    spec1KEn: "ELECTRON RANGE:",
    spec1V: "44 keV — 50+ MeV",
    spec1SubUk: "Сенсор EPHIN",
    spec1SubEn: "EPHIN sensor head",
    spec2KUk: "ЕНЕРГІЇ ПРОТОНІВ:",
    spec2KEn: "PROTON RANGE:",
    spec2V: "4.3 — 53 MeV",
    spec2SubUk: "Сонячні протонні бурі",
    spec2SubEn: "Solar proton events",
    spec3KUk: "КІЛЬКІСТЬ ДЕТЕКТОРІВ:",
    spec3KEn: "DETECTOR STACK:",
    spec3V: "6× кремнієвих Si(Li)",
    spec3SubUk: "Антизбігова чаша",
    spec3SubEn: "Anti-coincidence scint.",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "8.7 kg • 6.5 W",
    spec4SubUk: "Надекономічний блок",
    spec4SubEn: "Low-power payload",
    breakthroughUk:
      "Безперервний 30-річний моніторинг радіаційного середовища точки L1 та раннє попередження супутників на орбітах Землі про загрозу протонного опромінення.",
    breakthroughEn:
      "Maintained an unbroken 30-year space weather early warning baseline for relativistic particle events at Sun-Earth L1.",
    statusUk: "СТАТУС: РАДІАЦІЙНИЙ МОНІТОР АКТИВНИЙ",
    statusEn: "STATUS: PARTICLE FLUX ACTIVE",
    contractor: "Christian-Albrechts-Universität zu Kiel",
    rangeInfo: "44 кеВ — 53 МеВ • EPHIN",
  },
  {
    key: "erne",
    num: "12",
    acronym: "ERNE",
    pinLeft: "38%",
    pinTop: "51%",
    badgeOrg: "ERNE // UNIVERSITY OF TURKU (FINLAND)",
    badgeTypeUk: "СПЕКТРОМЕТР РЕЛЯТИВІСТСЬКИХ ЯДЕР",
    badgeTypeEn: "ENERGETIC RELATIVISTIC NUCLEI",
    titleUk: "ERNE: Експеримент дослідження енергійних та релятивістських ядер",
    titleEn: "ERNE: Energetic and Relativistic Nuclei and Electron Experiment",
    descUk:
      "Два високоефективні спектрометри LED та HED, призначені для точного вимірювання ізотопного та елементного складу важких іонів від гелію до заліза з енергіями від 1.4 до 540 МеВ/нуклон.",
    descEn:
      "Dual particle sensors (LED & HED) recording energy spectra and isotopic abundances of heavy solar ions from Helium to Iron from 1.4 to 540 MeV/nucleon, illuminating cosmic ray origins.",
    spec1KUk: "ЕНЕРГЕТИЧНИЙ ДІАПАЗОН:",
    spec1KEn: "ENERGY RANGE:",
    spec1V: "1.4 — 540 MeV / нуклон",
    spec1SubUk: "Ізотопи He до Fe",
    spec1SubEn: "Isotopes He to Fe",
    spec2KUk: "СЕНСОРНІ СИСТЕМИ:",
    spec2KEn: "SENSOR HEADS:",
    spec2V: "LED + HED",
    spec2SubUk: "Низькі й високі енергії",
    spec2SubEn: "Low & high energy",
    spec3KUk: "ГЕОМЕТРИЧНИЙ ФАКТОР:",
    spec3KEn: "GEOMETRIC FACTOR:",
    spec3V: "25 — 40 cm² sr",
    spec3SubUk: "Широкий кут збору",
    spec3SubEn: "Wide acceptance angle",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "12.4 kg • 8.2 W",
    spec4SubUk: "Фінський сенсорний пакет",
    spec4SubEn: "Turku sensor payload",
    breakthroughUk:
      "Перше пряме підтвердження ізотопного збагачення ³He/⁴He у сотні тисяч разів під час імпульсних сонячних спалахів порівняно з фотосферою Сонця.",
    breakthroughEn:
      "Confirmed massive 100,000-fold ³He/⁴He isotopic enrichment during impulsive solar energetic particle events.",
    statusUk: "СТАТУС: СПЕКТРОМЕТР ІЗОТОПІВ АКТИВНИЙ",
    statusEn: "STATUS: ISOTOPIC SPECTRA NOMINAL",
    contractor: "University of Turku (Space Research Lab)",
    rangeInfo: "1.4 — 540 МеВ/нуклон • He–Fe",
  },
];

export default function SohoInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeKey, setActiveKey] = useState("lasco");
  const current =
    SOHO_PAYLOAD_DATA.find((i) => i.key === activeKey) ||
    SOHO_PAYLOAD_DATA[0];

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
          <div className="psp-badge psp-badge-gold" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse gold" />
            <span>
              {isUk
                ? "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // РОЗДІЛ 05"
                : "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // SECTION 05"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk ? "Анатомія Сонячної Обсерваторії:" : "Anatomy of the Solar Observatory:"} <br />
            <span className="psp-glow-text" style={{ color: "var(--soho-accent, #FCD34D)" }}>
              {isUk
                ? "12 Прецизійних Інструментів SOHO у Точці L1"
                : "12 Precision Instruments Watching the Sun at L1"}
            </span>
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Комплекс інструментів SOHO створений провідними інститутами Європи та США для одночасного всебічного зондування: від акустичних коливань термоядерного ядра крізь сліпучу фотосферу й петлі корони до прямого відбору іонів сонячного вітру за 1.5 млн км від Землі."
              : "A unified suite of European and US instruments capable of simultaneous helioseismic probing of the core, extreme UV and coronagraphic imaging of the solar atmosphere, and in-situ particle sampling at Sun-Earth L1."}
          </p>
        </div>

        {/* 3 Spacecraft Metric Pill Badges */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>DRY / LAUNCH MASS:</span>
            <span style={{ color: "var(--gold)", fontWeight: 700 }}>610 / 1,850 {isUk ? "кг" : "kg"}</span>
          </div>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>SOLAR ARRAY OUTPUT:</span>
            <span style={{ color: "var(--soho-accent, #FCD34D)", fontWeight: 700 }}>1,150 W (Twin Wings)</span>
          </div>
          <div style={{ background: "rgba(10, 8, 18, 0.7)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>ORBITAL STATION:</span>
            <span style={{ color: "#ffffff", fontWeight: 700 }}>Sun-Earth L1 (1.5M km)</span>
          </div>
        </div>
      </div>

      {/* Responsive Grid Instrument Selector Tabs (All 12 items always fit, no cutoff) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 8,
          marginBottom: 24,
        }}
      >
        {SOHO_PAYLOAD_DATA.map((inst) => {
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
                borderColor: isActive ? "var(--soho-accent, #FCD34D)" : undefined,
                color: isActive ? "var(--soho-accent, #FCD34D)" : undefined,
                background: isActive ? "rgba(252, 211, 77, 0.12)" : "rgba(18, 20, 39, 0.6)",
                borderRadius: 8,
                transition: "all 0.18s ease",
              }}
              onClick={() => setActiveKey(inst.key)}
            >
              <span
                className={`psp-dot ${isActive ? "pulse" : ""}`}
                style={{
                  background: isActive ? "var(--soho-accent, #FCD34D)" : "var(--text-dim)",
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

      {/* Main 2-Column Interactive HUD Display & Dossier Viewport */}
      <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28, alignItems: "stretch", marginBottom: 32 }}>
        {/* Left: Schematic Frame with Crosshairs, Vignette & Pins */}
        <div className="psp-glass-panel" style={{ padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* Top HUD Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--soho-accent, #FCD34D)", fontWeight: 700 }}>
              <span className="psp-dot pulse gold" />
              <span>OBSERVATORY_ANATOMY // ESA_NASA_SOHO_L1</span>
            </div>
            <div style={{ color: "var(--text-dim)" }}>
              FOV: <strong style={{ color: "#fff" }}>360° SPHERICAL</strong> • <span style={{ color: "var(--soho-accent)" }}>SUN-EARTH L1 LOCK</span>
            </div>
          </div>

          {/* Interactive Schematic Viewport */}
          <div className="soho-spacecraft-stage-clean" style={{ minHeight: 410, position: "relative", borderRadius: 14, overflow: "hidden", background: "radial-gradient(circle at 50% 50%, rgba(252, 211, 77, 0.08) 0%, rgba(9, 10, 20, 0.65) 75%)", border: "1px solid rgba(252, 211, 77, 0.16)" }}>
            <div className="psp-spacecraft-inner" style={{ position: "relative", width: "100%", height: 410, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img
                src="/soho/images/preview.png"
                alt="SOHO Spacecraft Anatomy"
                className="psp-spacecraft-img"
                style={{ maxHeight: 340, maxWidth: "92%", objectFit: "contain", filter: "drop-shadow(0 0 25px rgba(252, 211, 77, 0.22))" }}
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
                    width: 170,
                    height: 170,
                    borderRadius: "50%",
                    border: "1px solid rgba(252, 211, 77, 0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 110,
                      height: 110,
                      borderRadius: "50%",
                      border: "1px dashed rgba(255, 138, 0, 0.3)",
                    }}
                  />
                </div>
              </div>

              {/* Dynamic HUD Pins (Mini targets for inactive, glowing cyber badge for active) */}
              {SOHO_PAYLOAD_DATA.map((inst) => {
                const isActive = activeKey === inst.key;
                return (
                  <div
                    key={inst.key}
                    className={`soho-pin-target ${isActive ? "active" : ""}`}
                    style={{
                      position: "absolute",
                      left: inst.pinLeft,
                      top: inst.pinTop,
                      cursor: "pointer",
                      transform: "translate(-50%, -50%)",
                      zIndex: isActive ? 20 : 6,
                    }}
                    onClick={() => setActiveKey(inst.key)}
                    title={`${inst.num} ${inst.acronym}: ${isUk ? inst.titleUk : inst.titleEn}`}
                  >
                    {isActive ? (
                      <div className="soho-active-badge">
                        <span className="soho-badge-dot pulse" />
                        <span>{inst.num}</span>
                        <span>{inst.acronym}</span>
                      </div>
                    ) : (
                      <div className="soho-mini-target">
                        <span>{inst.num}</span>
                      </div>
                    )}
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
                  background: "rgba(10, 14, 26, 0.85)",
                  backdropFilter: "blur(8px)",
                  padding: "8px 14px",
                  borderRadius: 10,
                  border: "1px solid rgba(252, 211, 77, 0.2)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
              >
                <div style={{ color: "var(--gold)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="psp-dot pulse gold" />
                  <span style={{ fontWeight: 700 }}>LOCK:</span>
                  <span>{`${current.acronym} • ${current.contractor}`}</span>
                </div>
                <div style={{ color: "var(--soho-accent, #FCD34D)", display: "flex", gap: 12 }}>
                  <span>POINTING: 000.00° SUN-LOCK</span>
                  <span style={{ color: "var(--text-dim)" }}>|</span>
                  <span>DIST: 1.50M KM (L1)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry HUD Bar */}
          <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--border)", fontSize: 10, fontFamily: "var(--font-mono)" }}>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>ORIENTATION:</span>
              <span style={{ color: "var(--gold)", fontWeight: 700 }}>Sun-Pointing ±1 arcsec</span>
            </div>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>POINTING MODE:</span>
              <span style={{ color: "var(--soho-accent, #FCD34D)", fontWeight: 700 }}>Gyroless Star Tracker Lock</span>
            </div>
            <div style={{ background: "var(--panel)", padding: 8, borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>DOWNLINK (DSN L1):</span>
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>246 kbps Nominal</span>
            </div>
          </div>
        </div>

        {/* Right: Deep Technical Dossier for Active Instrument */}
        <div className="psp-glass-panel psp-instrument-panel" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "10px 14px",
                paddingBottom: 12,
                borderBottom: "1px solid var(--border)",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--gold)",
                  background: "rgba(252, 211, 77, 0.1)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(252, 211, 77, 0.25)",
                  lineHeight: 1.3,
                }}
              >
                {current.badgeOrg}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--soho-accent, #FCD34D)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  paddingTop: 4,
                  lineHeight: 1.3,
                }}
              >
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
            <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, borderTop: "1px solid var(--border)", paddingTop: 14, marginBottom: 16 }}>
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
                <div style={{ fontSize: "1.05rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--soho-accent, #FCD34D)", marginTop: 2 }}>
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
            <div style={{ background: "rgba(252, 211, 77, 0.08)", padding: 12, borderRadius: 12, border: "1px solid rgba(252, 211, 77, 0.3)", marginBottom: 16 }}>
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--soho-accent, #FCD34D)", textTransform: "uppercase", marginBottom: 4 }}>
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
              <span style={{ color: "var(--text-dim)" }}>Telemetry Pkt: 0x5048</span>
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
                background: "var(--soho-accent, #FCD34D)",
                color: "#090A14",
                fontWeight: 700,
              }}
              onClick={() => onOpen3D && onOpen3D(current.key)}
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
            {isUk ? "ФЛАГМАНСЬКИЙ НАУКОВИЙ КОМПЛЕКС SOHO" : "FLAGSHIP SCIENTIFIC PAYLOAD SUITE"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "Ключові Дослідницькі Люкси ESA & NASA" : "Key ESA & NASA Research Suites"}
          </span>
        </div>

        <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {SOHO_PAYLOAD_DATA.slice(0, 4).map((item) => (
            <div
              key={item.key}
              className="psp-glass-panel"
              style={{
                padding: 18,
                cursor: "pointer",
                border: activeKey === item.key ? "1px solid var(--soho-accent, #FCD34D)" : "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: activeKey === item.key ? "rgba(252, 211, 77, 0.08)" : undefined,
              }}
              onClick={() => setActiveKey(item.key)}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: "1.2rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--soho-accent, #FCD34D)" }}>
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

      {/* Power & Telemetry Budget Allocation Bar */}
      <div className="psp-glass-panel" style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border)", marginBottom: 14, flexWrap: "wrap", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text)", fontWeight: 700 }}>
            <span className="psp-dot pulse gold" />
            <span>{isUk ? "РОЗПОДІЛ ЕНЕРГОБАЛАНСУ · 1,150 Вт" : "SOLAR ARRAY POWER ALLOCATION · 1,150 W"}</span>
          </div>
          <span style={{ color: "var(--text-dim)" }}>
            {isUk ? "Гало-орбіта L1: 100% сонячне освітлення без затемнень" : "L1 Halo Orbit: 100% continuous solar illumination"}
          </span>
        </div>

        {/* Stacked Segmented Bar */}
        <div style={{ width: "100%", height: 12, background: "rgba(0,0,0,0.6)", borderRadius: 999, overflow: "hidden", display: "flex", border: "1px solid var(--border)", marginBottom: 16 }}>
          <div style={{ width: "39%", background: "var(--soho-accent, #FCD34D)" }} title="Наукові прилади (450 W)" />
          <div style={{ width: "23%", background: "var(--teal)" }} title="Сервісний модуль & комп'ютер (260 W)" />
          <div style={{ width: "16%", background: "var(--soho-solar, #FF8A00)" }} title="Термоконтроль & нагрівачі (190 W)" />
          <div style={{ width: "12%", background: "#38BDF8" }} title="Зв'язок S/X-Band DSN (140 W)" />
          <div style={{ width: "10%", background: "#64748b" }} title="Резервна маржа (+110 W)" />
        </div>

        {/* Legend */}
        <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10, fontSize: 11, fontFamily: "var(--font-mono)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--soho-accent, #FCD34D)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "12 наукових приладів:" : "12 Science Payloads:"} <strong style={{ color: "#fff" }}>450 W (39%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--teal)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Бортовий комп'ютер C&DH:" : "Avionics & C&DH:"} <strong style={{ color: "#fff" }}>260 W (23%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--soho-solar, #FF8A00)", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Терморегуляція:" : "Thermal Control:"} <strong style={{ color: "#fff" }}>190 W (16%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "#38BDF8", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Телекомунікації DSN:" : "Telecom Downlink:"} <strong style={{ color: "#fff" }}>140 W (12%)</strong></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "#64748b", flexShrink: 0 }} />
            <span style={{ color: "var(--text-dim)" }}>{isUk ? "Резервна маржа:" : "Margin:"} <strong style={{ color: "#fff" }}>+110 W (10%)</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
