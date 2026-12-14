import { LocalizedMissionTimeline } from "../../components/missions/MissionTimeline";

const SOHO_EVENTS = [
  {
    key: "launch",
    category: "launch_rescue",
    dateUk: "2 грудня 1995",
    dateEn: "2 Dec 1995",
    typeUk: "СТАРТ ТА ВІДЛІТ",
    typeEn: "LIFTOFF & INJECTION",
    titleUk: "Запуск ракетою Atlas IIAS з мису Канаверал",
    titleEn: "Atlas IIAS Liftoff from Cape Canaveral",
    descUk:
      "Апарат масою 1850 кг успішно виведено ракетою Atlas IIAS-Centaur на пряму трансферну траєкторію до точки Лагранжа L1 системи Сонце-Земля.",
    descEn:
      "The 1,850 kg observatory was launched by an Atlas IIAS-Centaur towards the Sun-Earth L1 Lagrangian point, initiating its 1.5-million-kilometer voyage.",
    color: "var(--soho-accent)",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", val: "Atlas IIAS (AC-121)" },
      { labelUk: "Цільова орбіта", labelEn: "Target Orbit", val: "Halo L1 (1.5M km)" },
      { labelUk: "Маса на старті", labelEn: "Launch Mass", val: "1,850 kg" },
    ],
  },
  {
    key: "l1_insertion",
    category: "science",
    dateUk: "14 лютого 1996",
    dateEn: "14 Feb 1996",
    typeUk: "ВИХІД НА ОРБІТУ",
    typeEn: "L1 HALO INSERTION",
    titleUk: "Вихід на гало-орбіту L1 та перший науковий кадр",
    titleEn: "L1 Halo Orbit Insertion & Science First Light",
    descUk:
      "SOHO виконав маневр виходу на 6-місячну гало-орбіту навколо L1. Коронограф LASCO та УФ-телескоп EIT передали перші історичні деталі сонячної корони.",
    descEn:
      "SOHO was inserted into its 6-month halo orbit around L1. LASCO coronagraphs and EIT ultraviolet imager achieved first light, delivering stunning views of coronal loops.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Період орбіти", labelEn: "Halo Period", val: "178 діб" },
      { labelUk: "Дистанція", labelEn: "Distance", val: "1.5 млн км" },
      { labelUk: "Статус приладів", labelEn: "Instruments", val: "12/12 номінально" },
    ],
  },
  {
    key: "loss_contact",
    category: "launch_rescue",
    dateUk: "25 червня 1998",
    dateEn: "25 Jun 1998",
    typeUk: "КРИТИЧНА АВАРІЯ",
    typeEn: "CRITICAL OUTAGE",
    titleUk: "Аварійна розкрутка та втрата орієнтації",
    titleEn: "Loss of Attitude Control & Spin Drift",
    descUk:
      "Під час рутинного калібрування гіроскопів виник конфлікт у польотному коді. Апарат розкрутився, відвернув сонячні батареї від Сонця і замовк у глибокому холоді.",
    descEn:
      "A misconfiguration during routine gyro calibration caused spin drift. The spacecraft lost Sun pointing, batteries discharged, and internal temperatures dropped below -30°C.",
    color: "#E53E3E",
    metrics: [
      { labelUk: "Статус сигналу", labelEn: "Signal Status", val: "LOS (Втрачено)" },
      { labelUk: "Температура борту", labelEn: "Cabin Temp", val: "< -30 °C" },
      { labelUk: "Паливні трубки", labelEn: "Propellant", val: "Гідразин замерз" },
    ],
  },
  {
    key: "rescue",
    category: "launch_rescue",
    dateUk: "Серпень – Жовтень 1998",
    dateEn: "Aug – Oct 1998",
    typeUk: "ТРІУМФАЛЬНИЙ ПОРЯТУНОК",
    typeEn: "THE HISTORIC RESCUE",
    titleUk: "Радар Аресібо та метод поступового розморожування",
    titleEn: "Arecibo Radar Lock & Methodical Hydrazine Thaw",
    descUk:
      "Радіотелескоп Аресібо вловив відлуння від апарата. 3 серпня DSN прийняла слабкий 1-ватний сигнал. Інженери крок за кроком розморозили гідразин і відновили роботу всіх 12 приладів!",
    descEn:
      "The 305m Arecibo radar bounced a beam off SOHO at L1. DSN locked a faint 1-watt carrier. Teams painstakingly thawed frozen hydrazine and revived all 12 scientific instruments!",
    color: "var(--soho-accent)",
    metrics: [
      { labelUk: "Локатор", labelEn: "Radar Lock", val: "Arecibo 305m dish" },
      { labelUk: "Несучий сигнал", labelEn: "Carrier Beacon", val: "1 Ватт (DSN)" },
      { labelUk: "Відновлення", labelEn: "Restoration", val: "100% приладів" },
    ],
  },
  {
    key: "gyroless",
    category: "science",
    dateUk: "1 лютого 1999",
    dateEn: "1 Feb 1999",
    typeUk: "ПРОГРАМНИЙ ПРОРИВ",
    typeEn: "SOFTWARE BREAKTHROUGH",
    titleUk: "Революційний режим роботи без гіроскопів (Gyroless)",
    titleEn: "Pioneering Gyroless Attitude Flight Mode",
    descUk:
      "Після відмови всіх 3 механічних гіроскопів інженери завантажили революційний патч польотного ПЗ, що керує орієнтацією виключно за зоряними датчиками та сенсорами Сонця.",
    descEn:
      "Following the failure of all 3 onboard gyroscopes, flight controllers uploaded revolutionary software that stabilizes the spacecraft using only star trackers and fine Sun sensors.",
    color: "#38A169",
    metrics: [
      { labelUk: "Гіроскопи", labelEn: "Active Gyros", val: "0 / 3 (Без гіроскопів)" },
      { labelUk: "Орієнтація", labelEn: "Attitude Control", val: "Star Trackers + DSS" },
      { labelUk: "Точність кута", labelEn: "Pointing Drift", val: "< 1 кут. секунди" },
    ],
  },
  {
    key: "bastille",
    category: "storms",
    dateUk: "14 липня 2000",
    dateEn: "14 Jul 2000",
    typeUk: "СУПЕРСПАЛАХ X5.7",
    typeEn: "BASTILLE DAY SUPER-FLARE",
    titleUk: "Спалах Дня Бастилії та полярна протонна хуртовина",
    titleEn: "Bastille Day Flare & Coronal Particle Blizzard",
    descUk:
      "Екстремальний спалах класу X5.7 викликав гігантський гало-CME, спрямований точно на Землю. Високоенергетичні сонячні протони засипали матриці LASCO білим снігом.",
    descEn:
      "An extreme X5.7 flare triggered an Earth-directed halo CME. Relativistic solar protons inundated LASCO and EIT CCD detectors, creating a blizzard of scintillation hits.",
    color: "var(--soho-solar)",
    metrics: [
      { labelUk: "Клас спалаху", labelEn: "Flare Class", val: "X5.7 / R3 Extreme" },
      { labelUk: "Швидкість CME", labelEn: "CME Velocity", val: "1,700 km/s" },
      { labelUk: "Геомагнітна буря", labelEn: "Geomagnetic Storm", val: "Kp = 9 (G5 Extreme)" },
    ],
  },
  {
    key: "halloween",
    category: "storms",
    dateUk: "28 жовтня – 4 листопада 2003",
    dateEn: "28 Oct – 4 Nov 2003",
    typeUk: "РЕКОРД СПОСТЕРЕЖЕНЬ (~X45)",
    typeEn: "HISTORIC HALLOWEEN STORMS",
    titleUk: "Геловінські бурі: найпотужніший спалах в історії",
    titleEn: "The Legendary Halloween Solar Storms (~X45)",
    descUk:
      "Активна область NOAA 10486 вибухнула спалахом, що наситив рентгенівські сенсори на позначці X28 (реконструйована потужність ~X45+). SOHO зафіксував CME зі швидкістю 2700 км/с.",
    descEn:
      "Active Region 10486 generated an immense solar eruption that saturated GOES sensors at X28 (later estimated at ~X45+). SOHO observed the coronal blast wave racing at over 2,700 km/s.",
    color: "#E53E3E",
    metrics: [
      { labelUk: "Пікова потужність", labelEn: "Peak Flare Power", val: "Оцінка ~X45+" },
      { labelUk: "Швидкість плазми", labelEn: "Plasma Speed", val: "2,700+ km/s" },
      { labelUk: "Транзит до Землі", labelEn: "Transit to Earth", val: "Рекордні 19 годин" },
    ],
  },
  {
    key: "comet_2000",
    category: "comets",
    dateUk: "26 грудня 2010",
    dateEn: "26 Dec 2010",
    typeUk: "2000-НА КОМЕТА",
    typeEn: "2,000TH COMET",
    titleUk: "Ювілейна 2000-на навколосонячна комета",
    titleEn: "2,000th Sungrazing Comet Milestone",
    descUk:
      "Польський студент-астроном Міхал Кусяк відкрив на знімках LASCO C2 двохтисячну комету. SOHO закріпив статус найрезультативнішого мисливця за кометами.",
    descEn:
      "Polish astronomy student Michal Kusiak identified SOHO's 2,000th comet in LASCO C2 imagery, underscoring SOHO's unparalleled role in citizen science discoveries.",
    color: "var(--soho-accent)",
    metrics: [
      { labelUk: "Відкривач", labelEn: "Discoverer", val: "Michal Kusiak" },
      { labelUk: "Родина", labelEn: "Family", val: "Kreutz Sungrazer" },
      { labelUk: "Канал зйомки", labelEn: "Camera Channel", val: "LASCO C2" },
    ],
  },
  {
    key: "comet_5000",
    category: "comets",
    dateUk: "25 березня 2024",
    dateEn: "25 Mar 2024",
    typeUk: "5000-НА КОМЕТА",
    typeEn: "5,000TH COMET",
    titleUk: "Історичний рекорд: 5000 відкритих комет",
    titleEn: "Historic Milestone: 5,000 Comets Discovered",
    descUk:
      "Астроном-любитель Ханьчі Тан зафіксував 5000-ну комету в LASCO C3 за програмою NASA Sungrazer. SOHO виявив понад половину всіх офіційно зареєстрованих комет людства.",
    descEn:
      "Amateur astronomer Hanchi Tan identified SOHO's 5,000th comet on LASCO C3 data via the NASA Sungrazer Project. SOHO has discovered over half of all comets ever cataloged.",
    color: "#FCD34D",
    metrics: [
      { labelUk: "Відкривач", labelEn: "Discoverer", val: "Hanchi Tan" },
      { labelUk: "Проєкт", labelEn: "Project", val: "NASA Sungrazer" },
      { labelUk: "Частка в науці", labelEn: "Catalog Share", val: ">50% усіх комет" },
    ],
  },
  {
    key: "cycle_25",
    category: "science",
    dateUk: "2025 – 2026+",
    dateEn: "2025 – 2026+",
    typeUk: "МАКСИМУМ 25-ГО ЦИКЛУ",
    typeEn: "SOLAR CYCLE 25 PEAK",
    titleUk: "30 років на варті Землі: синтез із SDO та Parker",
    titleEn: "30 Years Shielding Earth: SDO & Parker Synergy",
    descUk:
      "SOHO зустрічає свій 30-річний ювілей, продовжуючи цілодобово попереджати космічні центри про сонячні спалахи синхронно з новішими обсерваторіями SDO та Parker Solar Probe.",
    descEn:
      "Reaching 30 years in space, SOHO continuously guards Earth's orbital assets and power grids, providing irreplaceable wide-field coronagraphy alongside SDO and Parker.",
    color: "var(--soho-accent)",
    metrics: [
      { labelUk: "Час служби", labelEn: "Mission Lifetime", val: "30+ років" },
      { labelUk: "Охоплені цикли", labelEn: "Solar Cycles", val: "Цикли 23, 24, 25" },
      { labelUk: "Статус зв'язку", labelEn: "Link Status", val: "Номінальний (DSN L1)" },
    ],
  },
];

const filters = [["launch_rescue", "Запуск і відновлення", "Launch & recovery"], ["storms", "Сонячні бурі", "Solar storms"], ["comets", "Комети", "Comets"]];

export default function SohoTimeline({ isUk }) {
  return <>
    <span id="timeline" className="mission-anchor-alias" />
    <LocalizedMissionTimeline isUk={isUk} entries={SOHO_EVENTS} filters={filters}
      title={isUk ? "Хронологія SOHO" : "SOHO mission timeline"} />
  </>;
}
