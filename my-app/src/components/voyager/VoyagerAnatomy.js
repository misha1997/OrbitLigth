import { useState } from "react";
import { useTranslation } from "react-i18next";

const VOYAGER_SUBSYSTEMS = [
  {
    key: "hga",
    num: "01",
    acronym: "HGA",
    pinLeft: "56%",
    pinTop: "40%",
    accent: "teal",
    code: "SUBSYSTEM 01 // TELECOMMUNICATIONS",
    categoryUk: "ДАЛЕКИЙ РАДІОЗВ'ЯЗОК (DSN)",
    categoryEn: "DEEP SPACE TELECOMMUNICATIONS",
    shortUk: "Головна антена",
    shortEn: "High-gain antenna",
    titleUk: "Параболічна антена високого підсилення (HGA)",
    titleEn: "3.7 m High-Gain Parabolic Antenna (HGA)",
    statusV1: { active: true, uk: "V1 · Активна", en: "V1 · Active" },
    statusV2: { active: true, uk: "V2 · Активна", en: "V2 · Active" },
    descUk:
      "Алюмінієва стільникова параболічна тарілка діаметром 3,7 м із вторинним субвідбивачем постійно спрямована на Землю. Вона фокусує слабкий 23-ватний сигнал у вузький промінь, який на міжзоряних відстанях приймають 70-метрові антени мережі NASA Deep Space Network.",
    descEn:
      "A 3.7-meter aluminum honeycomb parabolic dish with a Cassegrain subreflector kept continuously pointed at Earth. It concentrates a ~23 W radio beam tight enough for NASA’s 70-meter Deep Space Network antennas to recover from interstellar space.",
    specs: [
      { kUk: "ДІАМЕТР ТАРІЛКИ", kEn: "DISH DIAMETER", v: "3.7 m", subUk: "Алюмінієві стільники", subEn: "Aluminum honeycomb" },
      { kUk: "ЧАСТОТИ ЗВ'ЯЗКУ", kEn: "RADIO BANDS", v: "S (2.3 GHz) · X (8.4 GHz)", subUk: "Передача в X-діапазоні", subEn: "X-band science downlink" },
      { kUk: "ПОТУЖНІСТЬ ПЕРЕДАВАЧА", kEn: "TRANSMITTER", v: "~23 W (X-band)", subUk: "Сигнал слабший за 10⁻¹⁶ Вт біля Землі", subEn: "< 10⁻¹⁶ W received at Earth" },
      { kUk: "ШВИДКІСТЬ ДАНИХ", kEn: "DATA RATE", v: "160 bit/s", subUk: "На міжзоряній дистанції", subEn: "At interstellar distance" },
    ],
    discoveryUk:
      "Забезпечує найдальший канал радіозв'язку в історії людства — передачу даних крізь простір завдовжки понад одну світлову добу (~25+ млрд км).",
    discoveryEn:
      "Maintains the longest-distance radio link in human history — returning engineering and interstellar data across more than one light-day (~25+ billion km).",
  },
  {
    key: "mag",
    num: "02",
    acronym: "MAG",
    pinLeft: "20%",
    pinTop: "33%",
    accent: "teal",
    code: "SUBSYSTEM 02 // MAGNETOMETER",
    categoryUk: "ТРИВІСНИЙ ФЛЮКСГЕЙТ-МАГНІТОМЕТР",
    categoryEn: "TRIAXIAL FLUXGATE MAGNETOMETER",
    shortUk: "Штанга магнітометра",
    shortEn: "Magnetometer boom",
    titleUk: "13-метрова розкладна штанга магнітометра (MAG)",
    titleEn: "13 m Deployable Magnetometer Boom (MAG)",
    statusV1: { active: true, uk: "V1 · Активний", en: "V1 · Active" },
    statusV2: { active: true, uk: "V2 · Активний", en: "V2 · Active" },
    descUk:
      "Надлегка трикутна ферма зі склопластику довжиною 13 метрів відводить два високочутливі низькопольні сенсори якомога далі від магнітних завад бортової електроніки й РІТЕГ. Два додаткові сенсори високого поля розміщені ближче до корпусу для вимірювання потужних магнітосфер планет-гігантів.",
    descEn:
      "A 13-meter deployable fiberglass truss that isolates two sensitive low-field fluxgate magnetometers from the spacecraft’s own residual magnetic field. Two additional high-field sensors nearer the bus measured intense planetary magnetospheres.",
    specs: [
      { kUk: "ДОВЖИНА ШТАНГИ", kEn: "BOOM LENGTH", v: "13.0 m", subUk: "Склопластикова ферма", subEn: "Fiberglass triangular truss" },
      { kUk: "ДАТЧИКИ", kEn: "SENSORS", vUk: "4 тривісних (2 LFM + 2 HFM)", vEn: "4 triaxial (2 LFM + 2 HFM)", subUk: "Низького та високого поля", subEn: "2 low-field + 2 high-field" },
      { kUk: "МАСА ТА ЖИВЛЕННЯ", kEn: "MASS & POWER", v: "5.6 kg · 2.2 W", subUk: "Мінімальне споживання", subEn: "Ultra-low power draw" },
      { kUk: "ЧУТЛИВІСТЬ", kEn: "SENSITIVITY", v: "0.006 nT", subUk: "Вимірює міжзоряне поле", subEn: "Resolves interstellar field" },
    ],
    discoveryUk:
      "Відкрив сильно нахилені й зміщені від центру магнітні поля Урана (59°) та Нептуна (47°), а також зафіксував перехід у міжзоряне магнітне поле за геліопаузою.",
    discoveryEn:
      "Discovered the dramatically tilted, off-center magnetic fields of Uranus (59°) and Neptune (47°), and mapped the magnetic boundary of the heliopause.",
  },
  {
    key: "rtg",
    num: "03",
    acronym: "RTG",
    pinLeft: "28%",
    pinTop: "56%",
    accent: "gold",
    code: "SUBSYSTEM 03 // NUCLEAR POWER",
    categoryUk: "РАДІОІЗОТОПНІ ГЕНЕРАТОРИ MHW-RTG",
    categoryEn: "MULTIHUNDRED-WATT RTG STACK",
    shortUk: "Генератори РІТЕГ",
    shortEn: "RTG power generators",
    titleUk: "Три радіоізотопні термоелектричні генератори (MHW-RTG)",
    titleEn: "Three MHW-RTG Radioisotope Generators",
    statusV1: { active: true, uk: "V1 · Активні", en: "V1 · Active" },
    statusV2: { active: true, uk: "V2 · Активні", en: "V2 · Active" },
    descUk:
      "За орбітою Юпітера сонячне світло надто слабке для фотопанелей, тому кожен Voyager живиться від трьох циліндричних генераторів на діоксиді плутонію-238, винесених на окремій штанзі. Кремній-германієві термопари перетворюють тепло радіоактивного розпаду на електрику без жодних рухомих частин.",
    descEn:
      "Beyond Jupiter, sunlight is too faint for solar panels. Each Voyager carries three plutonium-238 oxide cylinders mounted in tandem on a side boom. Silicon-germanium thermocouples convert steady decay heat directly into electrical power with no moving parts.",
    specs: [
      { kUk: "ПОТУЖНІСТЬ НА СТАРТІ", kEn: "LAUNCH OUTPUT", v: "~470 W (1977)", subUk: "Три блоки MHW-RTG", subEn: "Three MHW-RTG units" },
      { kUk: "СПАД ПОТУЖНОСТІ", kEn: "DECAY RATE", vUk: "≈ 4 Вт / рік", vEn: "≈ 4 W / year", subUk: "Розпад Pu-238 + деградація термопар", subEn: "Pu-238 half-life 87.7 yr" },
      { kUk: "ПАЛИВО", kEn: "ISOTOPE FUEL", v: "Pu-238 (PuO₂)", subUk: "24 сфери на кожен генератор", subEn: "24 fuel spheres per RTG" },
      { kUk: "ЗАГАЛЬНА МАСА", kEn: "TOTAL MASS", v: "113.1 kg", subUk: "37.7 кг × 3 блоки", subEn: "37.7 kg × 3 cylinders" },
    ],
    discoveryUk:
      "Забезпечують безперервну роботу обох зондів майже пів століття — у 10 разів довше за початковий 4-річний проєктний термін місії.",
    discoveryEn:
      "Have powered both spacecraft continuously for nearly half a century — more than ten times the original four-year design requirement.",
  },
  {
    key: "pws",
    num: "04",
    acronym: "PWS / PRA",
    pinLeft: "25%",
    pinTop: "74%",
    accent: "teal",
    code: "SUBSYSTEM 04 // PLASMA WAVES",
    categoryUk: "АНТЕНИ ПЛАЗМОВИХ І РАДІОХВИЛЬ",
    categoryEn: "PLASMA WAVE & RADIO ANTENNAS",
    shortUk: "Антени плазмових хвиль",
    shortEn: "Plasma wave antennas",
    titleUk: "Дві 10-метрові антени PWS та PRA",
    titleEn: "Dual 10 m Plasma Wave (PWS) & PRA Antennas",
    statusV1: { active: true, uk: "V1 · PWS активний", en: "V1 · PWS active" },
    statusV2: { active: true, uk: "V2 · PWS активний", en: "V2 · PWS active" },
    descUk:
      "Пара тонких берилієво-мідних телескопічних антен завдовжки по 10 м утворює V-подібний диполь під кутом 90°. Вони спільні для приладу плазмових хвиль (PWS, 10 Гц – 56 кГц) та вимкненого у 2008 році приймача планетарної радіоастрономії (PRA).",
    descEn:
      "Two slender 10-meter beryllium-copper whip antennas form a 90° V-dipole shared by the Plasma Wave Subsystem (PWS, 10 Hz – 56 kHz) and the Planetary Radio Astronomy receiver (PRA, retired in 2008).",
    specs: [
      { kUk: "ДОВЖИНА АНТЕН", kEn: "ANTENNA LENGTH", v: "2 × 10 m (90° V)", subUk: "Берилієва бронза", subEn: "Beryllium-copper whips" },
      { kUk: "СМУГА ЧАСТОТ PWS", kEn: "PWS BANDWIDTH", v: "10 Hz – 56 kHz", subUk: "Електрична складова хвиль", subEn: "16-channel spectrum analyzer" },
      { kUk: "МАСА ТА ЖИВЛЕННЯ PWS", kEn: "PWS MASS & POWER", v: "1.4 kg · 1.5 W", subUk: "Надекономний детектор", subEn: "Low-power continuous ops" },
      { kUk: "МЕТОД ВИМІРЮВАННЯ", kEn: "TECHNIQUE", vUk: "Плазмові коливання", vEn: "Plasma oscillations", subUk: "Прямий розрахунок густини e⁻", subEn: "Direct electron density" },
    ],
    discoveryUk:
      "Записав блискавки Юпітера та «голос» міжзоряної плазми — саме осциляції PWS у 2013 році остаточно підтвердили, що Voyager 1 перебуває за межами геліосфери.",
    discoveryEn:
      "Recorded Jovian lightning whistlers and interstellar plasma oscillations — PWS frequency measurements in 2013 definitively proved Voyager 1 had entered interstellar space.",
  },
  {
    key: "record",
    num: "05",
    acronym: "RECORD",
    pinLeft: "47.6%",
    pinTop: "60.2%",
    accent: "gold",
    code: "SUBSYSTEM 05 // INTERSTELLAR ARCHIVE",
    categoryUk: "ПОСЛАННЯ ПОЗАЗЕМНИМ ЦИВІЛІЗАЦІЯМ",
    categoryEn: "TIME CAPSULE FOR INTERSTELLAR SPACE",
    shortUk: "Золота платівка",
    shortEn: "Golden Record",
    titleUk: "Золота платівка «Вояджера» (Voyager Golden Record)",
    titleEn: "The Voyager Golden Record",
    statusV1: { active: true, uk: "V1 · На борту", en: "V1 · On board" },
    statusV2: { active: true, uk: "V2 · На борту", en: "V2 · On board" },
    descUk:
      "Закріплена на зовнішній грані службового модуля 30-сантиметрова позолочена мідна фонографічна платівка у захисному алюмінієвому футлярі. На кришці вигравіювано інструкцію з відтворення, карту положення Сонця відносно 14 пульсарів і нанесено зразок надчистого урану-238 як «космічний годинник» віку апарата.",
    descEn:
      "Bolted to the exterior of the spacecraft bus, this 30 cm gold-plated copper phonograph disc sits inside a protective aluminum jacket engraved with playback instructions, a pulsar map locating the Sun, and an ultra-pure uranium-238 sample serving as a billion-year clock.",
    specs: [
      { kUk: "ДІАМЕТР І МАТЕРІАЛ", kEn: "DISC FORMAT", vUk: "30 см · мідь + Au", vEn: "30 cm · Cu + Au", subUk: "Алюмінієвий захисний кожух", subEn: "Gold-plated copper in Al case" },
      { kUk: "ЗМІСТ ЗАПИСУ", kEn: "RECORDED CONTENT", vUk: "115 фото · 90 хв музики", vEn: "115 images · 90 min audio", subUk: "Звуки Землі й природи", subEn: "Images, music & Earth sounds" },
      { kUk: "ВІТАННЯ ЛЮДСТВА", kEn: "GREETINGS", vUk: "55 мов світу", vEn: "55 languages", subUk: "Включно з українською", subEn: "Including Ukrainian" },
      { kUk: "ІЗОТОПНИЙ ГОДИННИК", kEn: "RADIOMETRIC CLOCK", vUk: "U-238 (4.47 млрд р.)", vEn: "U-238 (4.47 Gyr)", subUk: "Визначення віку польоту", subEn: "Half-life 4.468 Gyr" },
    ],
    discoveryUk:
      "Розрахована на збереження інформації протягом щонайменше мільярда років у міжзоряному просторі — культурний портрет Землі, підготовлений комітетом Карла Сагана.",
    discoveryEn:
      "Engineered to remain playable for a billion years or more in interstellar space — a cultural portrait of Earth curated by Carl Sagan’s committee.",
  },
  {
    key: "bus",
    num: "06",
    acronym: "BUS",
    pinLeft: "60%",
    pinTop: "58%",
    accent: "teal",
    code: "SUBSYSTEM 06 // AVIONICS & STRUCTURE",
    categoryUk: "ДЕСЯТИГРАННИЙ КОРПУС ТА КОМП'ЮТЕРИ",
    categoryEn: "DECAGONAL BUS & FLIGHT COMPUTERS",
    shortUk: "Службовий модуль",
    shortEn: "Spacecraft bus",
    titleUk: "Десятигранний службовий модуль і три подвійні ЕОМ",
    titleEn: "10-Bay Spacecraft Bus & Redundant Computers",
    statusV1: { active: true, uk: "V1 · Активний", en: "V1 · Active" },
    statusV2: { active: true, uk: "V2 · Активний", en: "V2 · Active" },
    descUk:
      "Центральний 10-секційний алюмінієвий каркас діаметром 1,78 м захищає авіоніку багатошаровою теплоізоляцією та терможалюзі. Всередині працюють три дубльовані бортові комп'ютери (CCS, FDS, AACS) із сумарною пам'яттю ~69,6 КБ, 8-доріжковий цифровий магнітофон і бак із гідразином для 16 мікродвигунів орієнтації.",
    descEn:
      "A 1.78 m decagonal aluminum frame housing 10 electronics bays protected by multilayer blankets and thermal louvers. Inside are three dual-redundant computers (CCS, FDS, AACS) totaling ~69.6 KB of memory, an 8-track digital tape recorder, and a hydrazine tank feeding 16 attitude thrusters.",
    specs: [
      { kUk: "ГЕОМЕТРІЯ ТА МАСА", kEn: "DIMENSIONS & MASS", vUk: "Ø 1.78 м · 721.9 кг", vEn: "Ø 1.78 m · 721.9 kg", subUk: "Суха маса (815 кг з паливом)", subEn: "Dry mass (815 kg at launch)" },
      { kUk: "БОРТОВІ КОМП'ЮТЕРИ", kEn: "FLIGHT COMPUTERS", v: "CCS · FDS · AACS", subUk: "6 процесорів (3 дубльовані пари)", subEn: "3 dual-redundant systems" },
      { kUk: "ПАМ'ЯТЬ І ЗАПИС", kEn: "MEMORY & STORAGE", v: "~69.6 KB · 8-track DTR", subUk: "Стрічковий накопичувач ~67 МБ", subEn: "~67 MB digital tape recorder" },
      { kUk: "ОРІЄНТАЦІЯ", kEn: "PROPULSION", vUk: "16 × N₂H₄ (0.9 Н)", vEn: "16 × N₂H₄ (0.9 N)", subUk: "Гідразинові двигуни корекції", subEn: "Hydrazine attitude thrusters" },
    ],
    discoveryUk:
      "У 2024 році інженери JPL дистанційно перепрограмували пошкоджену мікросхему пам'яті FDS на Voyager 1 за 24 мільярди кілометрів, повністю відновивши передачу телеметрії.",
    discoveryEn:
      "In 2024, JPL engineers remotely relocated flight code around a failed FDS memory chip on Voyager 1 from 24 billion km away, fully restoring science telemetry.",
  },
  {
    key: "particles",
    num: "07",
    acronym: "CRS / LECP",
    pinLeft: "75.5%",
    pinTop: "51.5%",
    accent: "teal",
    code: "SUBSYSTEM 07 // PARTICLES & FIELDS",
    categoryUk: "КОСМІЧНІ ПРОМЕНІ ТА ЗАРЯДЖЕНІ ЧАСТИНКИ",
    categoryEn: "COSMIC RAYS & ENERGETIC PARTICLES",
    shortUk: "Прилади частинок",
    shortEn: "Particles & cosmic rays",
    titleUk: "Комплекс частинок на штанзі: CRS, LECP та PLS",
    titleEn: "Boom Particle Instruments: CRS, LECP & PLS",
    statusV1: { active: true, uk: "V1 · LECP активний (CRS вимкн. 2025)", en: "V1 · LECP active (CRS off 2025)" },
    statusV2: { active: true, uk: "V2 · CRS активний (LECP вимкн. 2025)", en: "V2 · CRS active (LECP off 2025)" },
    descUk:
      "На науковій штанзі змонтовано прилади, що вимірюють потік заряджених частинок і космічних променів: телескоп космічних променів CRS (3–500 МеВ), детектор низькоенергетичних частинок LECP (10 кеВ – 11 МеВ) та вимкнений детектор плазми PLS. У лютому–березні 2025 року NASA вимкнуло CRS на V1 і LECP на V2, щоб подовжити життя місії за рахунок економії енергії РІТЕГ.",
    descEn:
      "Mounted along the science boom, the Cosmic Ray Subsystem (CRS, 3–500 MeV), Low-Energy Charged Particle instrument (LECP, 10 keV – 11 MeV), and retired Plasma Science (PLS) sensor directly sample heliospheric and galactic particles. In Feb–Mar 2025 NASA turned off CRS on V1 and LECP on V2 to conserve RTG power.",
    specs: [
      { kUk: "ДІАПАЗОН CRS", kEn: "CRS ENERGY RANGE", v: "3 – 500 MeV", subUk: "Галактичні космічні промені", subEn: "Galactic & anomalous cosmic rays" },
      { kUk: "ДІАПАЗОН LECP", kEn: "LECP ENERGY RANGE", v: "10 keV – 11 MeV", subUk: "Іони та електрони, кут 360°", subEn: "Step-rotated 360° particle scan" },
      { kUk: "СТАТУС 2025–2026", kEn: "2025–2026 STATUS", v: "V1: LECP · V2: CRS", subUk: "Кожен зонд зберігає 3 робочі прилади", subEn: "3 active science instruments each" },
      { kUk: "ПОТУЖНІСТЬ", kEn: "POWER DRAW", v: "CRS 5.4 W · LECP 3.8 W", subUk: "Вимкнення економить ресурс РІТЕГ", subEn: "Managed to extend mission into 2030s" },
    ],
    discoveryUk:
      "Зафіксували різке падіння потоку сонячних частинок і стрибок галактичних космічних променів у 2012 (V1) та 2018 (V2) роках — прямий підпис перетину геліопаузи.",
    discoveryEn:
      "Detected the abrupt drop in heliospheric particles paired with a surge in galactic cosmic rays in 2012 (V1) and 2018 (V2) — the unmistakable signature of crossing the heliopause.",
  },
  {
    key: "scan",
    num: "08",
    acronym: "SCAN",
    pinLeft: "87.5%",
    pinTop: "61.5%",
    accent: "muted",
    code: "SUBSYSTEM 08 // REMOTE SENSING",
    categoryUk: "ПОВОРОТНА ОПТИЧНА ПЛАТФОРМА (ВИМКНЕНО)",
    categoryEn: "ARTICULATED SCAN PLATFORM (RETIRED)",
    shortUk: "Платформа камер",
    shortEn: "Science scan platform",
    titleUk: "Двоосьова наукова платформа: ISS, IRIS, UVS і PPS",
    titleEn: "2-Axis Science Scan Platform: ISS, IRIS, UVS & PPS",
    statusV1: { active: false, uk: "V1 · Вимкн. після 1990", en: "V1 · Off since 1990" },
    statusV2: { active: false, uk: "V2 · Вимкн. після 1989", en: "V2 · Off since 1989" },
    descUk:
      "На кінці 2,5-метрової штанги розташована двоосьова поворотна платформа з оптичними камерами ISS (вузькокутна f = 1500 мм і ширококутна f = 200 мм, відикони 800×800), інфрачервоним спектрометром IRIS, ультрафіолетовим спектрометром UVS і фотополяриметром PPS. Після завершення планетних прольотів платформу вимкнули для збереження енергії й пам'яті.",
    descEn:
      "At the tip of a 2.5 m boom sits a two-axis steerable platform carrying the Imaging Science Subsystem (narrow-angle 1500 mm & wide-angle 200 mm vidicon cameras), infrared spectrometer (IRIS), ultraviolet spectrometer (UVS), and photopolarimeter (PPS). Powered down after the planetary encounters to conserve power.",
    specs: [
      { kUk: "КАМЕРИ ISS", kEn: "ISS CAMERAS", vUk: "800 × 800 пікс.", vEn: "800 × 800 px", subUk: "f = 1500 мм (NAC) + 200 мм (WAC)", subEn: "1500 mm narrow + 200 mm wide" },
      { kUk: "СПЕКТРОМЕТРІЯ", kEn: "SPECTROMETERS", vUk: "IRIS (ІЧ) · UVS (УФ)", vEn: "IRIS (IR) · UVS (UV)", subUk: "Хімічний склад і температура атмосфер", subEn: "Atmospheric composition & heat" },
      { kUk: "ПОЛЯРИМЕТР PPS", kEn: "PHOTOPOLARIMETER", vUk: "235 – 750 нм", vEn: "235 – 750 nm", subUk: "Структура кілець і аерозолів", subEn: "Ring occultations & haze" },
      { kUk: "ОСТАННІЙ ЗНІМОК", kEn: "FINAL PORTRAIT", v: "14.02.1990 (V1)", subUk: "«Сімейний портрет» і Pale Blue Dot", subEn: "Solar System Family Portrait" },
    ],
    discoveryUk:
      "Подарувала людству перші близькі знімки активного вулканізму на Іо, крижаної кори Європи, гейзерів Тритона, кілець Урана й легендарну «Бліду блакитну цятку» Землі з 6 млрд км.",
    discoveryEn:
      "Delivered humanity’s first close-ups of active volcanism on Io, Europa’s icy crust, Triton’s nitrogen geysers, Uranus’s rings, and the iconic Pale Blue Dot portrait of Earth from 6 billion km.",
  },
];

export default function VoyagerAnatomy() {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const [selectedIndex, setSelectedIndex] = useState(0);

  const part = VOYAGER_SUBSYSTEMS[selectedIndex];
  const step = (delta) =>
    setSelectedIndex((prev) => (prev + delta + VOYAGER_SUBSYSTEMS.length) % VOYAGER_SUBSYSTEMS.length);

  return (
    <section className="section mission-section voyager-anatomy-section" id="instruments">
      <div className="psp-wrap">
        <div className="voyager-anatomy-header">
          <div className="voyager-anatomy-intro">
            <div className="mission-section-badge">
              {uk ? "БУДОВА АПАРАТА · 8 КЛЮЧОВИХ ВУЗЛІВ" : "SPACECRAFT ANATOMY · 8 KEY SUBSYSTEMS"}
            </div>
            <h2 className="mission-section-title">
              {uk ? "Будова космічного апарата Voyager" : "Inside the Voyager spacecraft"}
            </h2>
            <p className="mission-section-description">
              {uk
                ? "Voyager 1 і Voyager 2 побудовані за однаковою інженерною схемою 1970-х років для польоту до зовнішніх планет. Оберіть вузол на схемі апарата або у списку, щоб переглянути його призначення, параметри та поточний статус на обох зондах."
                : "Voyager 1 and Voyager 2 share the same 1970s deep-space bus built for the Grand Tour of the outer planets. Select any marker on the spacecraft or a subsystem tab to inspect its engineering specs and current operational status."}
            </p>
          </div>

          <dl className="voyager-overview-specs" aria-label={uk ? "Загальні характеристики" : "Spacecraft specifications"}>
            <div>
              <dt>{uk ? "Стартова маса" : "Launch mass"}</dt>
              <dd>815 <span>{uk ? "кг" : "kg"}</span></dd>
            </div>
            <div>
              <dt>{uk ? "Антена HGA" : "HGA dish"}</dt>
              <dd>3.7 <span>{uk ? "м" : "m"}</span></dd>
            </div>
            <div>
              <dt>{uk ? "Живлення" : "Power core"}</dt>
              <dd>3×<span>RTG</span></dd>
            </div>
            <div>
              <dt>{uk ? "Штанга MAG" : "MAG boom"}</dt>
              <dd>13 <span>{uk ? "м" : "m"}</span></dd>
            </div>
          </dl>
        </div>

        {/* Selector pills (.mission-anatomy-parts preserved for shared accessibility & test contract) */}
        <div
          className="mission-anatomy-parts voyager-anatomy-tabs"
          role="group"
          aria-label={uk ? "Компоненти апарата" : "Spacecraft components"}
        >
          {VOYAGER_SUBSYSTEMS.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.key}
                type="button"
                className={`voyager-tab-btn${active ? " is-active" : ""}${item.accent === "gold" ? " is-gold" : ""}`}
                aria-pressed={active}
                onClick={() => setSelectedIndex(idx)}
              >
                <span className="voyager-tab-num">{item.num}</span>
                <span className="voyager-tab-label">{uk ? item.shortUk : item.shortEn}</span>
              </button>
            );
          })}
        </div>

        <div className="voyager-anatomy-grid">
          {/* Left: Interactive Spacecraft Render with Calibrated Hotspot Pins */}
          <figure className="voyager-stage-card">
            <div className="voyager-stage-topbar">
              <span className="voyager-stage-id">
                <span className="voyager-stage-dot" />
                VOYAGER // JPL-1977
              </span>
              <span className="voyager-stage-focus">
                {part.num} · {part.acronym}
              </span>
            </div>

            <div className="voyager-stage-viewport">
              <img
                src="/voyager/images/voyager_probe.jpg"
                alt={uk ? "Схема будови космічного апарата Voyager у глибокому космосі" : "Voyager spacecraft structure in deep space"}
                loading="lazy"
              />
              <div className="voyager-stage-grid-overlay" aria-hidden="true" />

              {VOYAGER_SUBSYSTEMS.map((item, idx) => {
                const active = idx === selectedIndex;
                const tagOnLeft = parseFloat(item.pinLeft) > 68 || item.key === "record";
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`voyager-pin${active ? " is-active" : ""}${item.accent === "gold" ? " is-gold" : ""}${item.accent === "muted" ? " is-muted" : ""}${tagOnLeft ? " align-right" : ""}`}
                    style={{ left: item.pinLeft, top: item.pinTop }}
                    aria-label={`${item.num} ${uk ? item.shortUk : item.shortEn}`}
                    aria-pressed={active}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <span className="voyager-pin-num">{idx + 1}</span>
                    <span className="voyager-pin-tag">{item.acronym}</span>
                  </button>
                );
              })}
            </div>

            <figcaption className="voyager-stage-caption">
              <span>
                {uk
                  ? "Ілюстрація апарата Voyager із позначками основних вузлів (без масштабу). Натисніть на номер вузла для деталей."
                  : "Labeled Voyager spacecraft illustration (not to scale). Select any marker to inspect that subsystem."}
              </span>
              <a
                className="section-link"
                href="https://science.nasa.gov/mission/voyager/spacecraft/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {uk ? "Опис NASA JPL" : "NASA JPL reference"} ↗
              </a>
            </figcaption>
          </figure>

          {/* Right: Engineering Dossier */}
          <div className="voyager-dossier card mission-panel" aria-live="polite">
            <div className="voyager-dossier-top">
              <span className={`voyager-dossier-code${part.accent === "gold" ? " is-gold" : ""}`}>
                {part.code}
              </span>
              <span className="voyager-dossier-cat">
                {uk ? part.categoryUk : part.categoryEn}
              </span>
            </div>

            <h3 className="voyager-dossier-title">{uk ? part.titleUk : part.titleEn}</h3>

            <div className="voyager-status-row">
              <span className={`voyager-status-pill ${part.statusV1.active ? "is-on" : "is-off"}`}>
                <span className="voyager-status-dot" />
                {uk ? part.statusV1.uk : part.statusV1.en}
              </span>
              <span className={`voyager-status-pill ${part.statusV2.active ? "is-on" : "is-off"}`}>
                <span className="voyager-status-dot" />
                {uk ? part.statusV2.uk : part.statusV2.en}
              </span>
            </div>

            <p className="voyager-dossier-desc">{uk ? part.descUk : part.descEn}</p>

            <div className="voyager-specs-grid">
              {part.specs.map((spec) => (
                <div className="voyager-spec-box" key={spec.kEn}>
                  <span className="voyager-spec-k">{uk ? spec.kUk : spec.kEn}</span>
                  <strong className="voyager-spec-v">{uk ? (spec.vUk || spec.v) : (spec.vEn || spec.v)}</strong>
                  <span className="voyager-spec-sub">{uk ? spec.subUk : spec.subEn}</span>
                </div>
              ))}
            </div>

            <div className={`voyager-discovery-box${part.accent === "gold" ? " is-gold" : ""}`}>
              <div className="voyager-discovery-label">
                {uk ? "Ключовий внесок у місію" : "Key mission contribution"}
              </div>
              <p>{uk ? part.discoveryUk : part.discoveryEn}</p>
            </div>

            <div className="voyager-dossier-nav">
              <button type="button" className="btn ghost" onClick={() => step(-1)}>
                ← {uk ? "Попередній" : "Previous"}
              </button>
              <span className="voyager-dossier-counter">
                {String(selectedIndex + 1).padStart(2, "0")} / {String(VOYAGER_SUBSYSTEMS.length).padStart(2, "0")}
              </span>
              <button type="button" className="btn ghost" onClick={() => step(1)}>
                {uk ? "Наступний" : "Next"} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
