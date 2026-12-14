import { LocalizedMissionTimeline } from "../../components/missions/MissionTimeline";

const SDO_EVENTS = [
  {
    key: "launch",
    category: "launch_firstlight",
    year: "2010",
    dateUk: "11 лютого 2010",
    dateEn: "11 Feb 2010",
    typeUk: "СТАРТ ТА ВВЕДЕННЯ",
    typeEn: "LIFTOFF & INJECTION",
    titleUk: "Старт ракети Atlas V 401 та вихід на похилу орбіту GEO",
    titleEn: "Atlas V 401 Launch & Geosynchronous Insertion",
    descUk:
      "Ракета Atlas V 401 компанії ULA стартувала з мису Канаверал (SLC-41), вивівши 3.1-тонну обсерваторію SDO на геосинхронну орбіту висотою 35 789 км з нахилом 28.5° для цілодобового зв'язку з White Sands.",
    descEn:
      "ULA Atlas V 401 lifted off from Cape Canaveral SLC-41, delivering the 3,100 kg SDO spacecraft into an inclined circular geosynchronous orbit keeping it in unbroken microwave view of White Sands, New Mexico.",
    color: "var(--sdo-accent, #F59E0B)",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", val: "Atlas V 401 (AV-021)" },
      { labelUk: "Цільова орбіта", labelEn: "Target Orbit", val: "GEO (35,789 км, 28.5°)" },
      { labelUk: "Стартова маса", labelEn: "Launch Mass", val: "3,100 kg" },
    ],
  },
  {
    key: "first_light",
    category: "launch_firstlight",
    year: "2010",
    dateUk: "21 квітня 2010",
    dateEn: "21 Apr 2010",
    typeUk: "FIRST LIGHT",
    typeEn: "FIRST LIGHT",
    titleUk: "First Light: Революція сонячної 4K-відеології",
    titleEn: "First Light: Landmark 4K Solar Imagery Released",
    descUk:
      "NASA оприлюднило перші повноформатні кадри з телескопів AIA та HMI. Астрофізики вперше побачили корональні петлі, магнітне динамо та виверження плазми з роздільністю 16 мегапікселів кожні 12 секунд.",
    descEn:
      "NASA unveiled inaugural full-disk multi-wavelength images from AIA and HMI, inaugurating a revolutionary era of cinematic 4K heliophysics observations.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Роздільність", labelEn: "Resolution", val: "4096×4096 пікс." },
      { labelUk: "Темп зйомки", labelEn: "Cadence", val: "Кадр кожні 12 сек" },
      { labelUk: "Канали AIA", labelEn: "AIA Channels", val: "10 температурних ліній" },
    ],
  },
  {
    key: "venus_transit",
    category: "celestial",
    year: "2012",
    dateUk: "5–6 червня 2012",
    dateEn: "5–6 Jun 2012",
    typeUk: "ТРАНЗИТ СТОЛІТТЯ",
    typeEn: "CENTURY TRANSIT",
    titleUk: "Історичний транзит Венери перед диском Сонця",
    titleEn: "Historic Transit of Venus Across the Solar Disk",
    descUk:
      "SDO безперервно знімав силует Венери на фоні хромосфери та корони у всіх 10 спектральних каналах. Ця рідкісна подія дозволила провести субпіксельне калібрування оптичного центрування всіх чотирьох телескопів AIA. Наступний транзит — у 2117 році.",
    descEn:
      "SDO recorded the transit of Venus across the solar disk across all 10 EUV channels, utilizing the planetary silhouette to calibrate optical alignment and stray light suppression. The next Venus transit occurs in 2117.",
    color: "var(--sdo-accent, #F59E0B)",
    metrics: [
      { labelUk: "Тривалість", labelEn: "Duration", val: "6 год 40 хв" },
      { labelUk: "Дистанція до Венери", labelEn: "Distance to Venus", val: "43 млн км" },
      { labelUk: "Наступна подія", labelEn: "Next Occurrence", val: "Рік 2117" },
    ],
  },
  {
    key: "monster_ar12192",
    category: "flares_cycle25",
    year: "2014",
    dateUk: "19–28 жовтня 2014",
    dateEn: "19–28 Oct 2014",
    typeUk: "МАКСИМУМ 24-ГО ЦИКЛУ",
    typeEn: "CYCLE 24 MAXIMUM",
    titleUk: "Монструозна сонячна пляма AR 12192 та серія X-спалахів",
    titleEn: "Monster Sunspot AR 12192 & Series of X-Class Flares",
    descUk:
      "Гігантська група плям AR 12192 площею понад 2750 мільйонних часток сонячного диска (розміром з планету Юпітер) згенерувала 6 спалахів X-класу без жодного масивного викиду CME, що стало науковою сенсацією та загадкою магнітного утримання.",
    descEn:
      "Active Region 12192, spanning the diameter of Jupiter, unleashed six major X-class superflares while producing zero major coronal mass ejections due to an ultra-strong magnetic confinement cage.",
    color: "#EA580C",
    metrics: [
      { labelUk: "Розмір плями", labelEn: "Sunspot Area", val: "125,000 км (Ø Юпітера)" },
      { labelUk: "Кількість спалахів", labelEn: "Flare Count", val: "6× X-Class, 10× M-Class" },
      { labelUk: "Магнітне поле", labelEn: "Photosphere Field", val: "> 3,000 Gauss" },
    ],
  },
  {
    key: "hundred_million",
    category: "launch_firstlight",
    year: "2015",
    dateUk: "19 січня 2015",
    dateEn: "19 Jan 2015",
    typeUk: "100 МЛН ЗНІМКІВ",
    typeEn: "100M FRAMES",
    titleUk: "Ювілейний 100-мільйонний науковий знімок 4K",
    titleEn: "100 Millionth 4K Scientific Frame Milestone",
    descUk:
      "SDO досяг позначки 100 000 000 знімків сонячної атмосфери. Калібрований відкритий архів Стенфордського університету JSOC став найбільшим банком астрофізичних спостережень в історії людства.",
    descEn:
      "SDO recorded its 100 millionth calibrated solar exposure. The Stanford JSOC DRMS repository established itself as humanity's largest open-access solar astrophysics data bank.",
    color: "var(--sdo-accent, #F59E0B)",
    metrics: [
      { labelUk: "Обсяг архіву", labelEn: "Repository Size", val: "> 2.5 Петабайта" },
      { labelUk: "Швидкість поповнення", labelEn: "Daily Ingestion", val: "1.5 ТБ щодня" },
      { labelUk: "Наукових публікацій", labelEn: "Citations", val: "> 4,500 робіт" },
    ],
  },
  {
    key: "eclipse_2017",
    category: "celestial",
    year: "2017",
    dateUk: "21 серпня 2017",
    dateEn: "21 Aug 2017",
    typeUk: "ЗАТЕМНЕННЯ З GEO",
    typeEn: "GEO ECLIPSE",
    titleUk: "Great American Eclipse: Місяць затьмарює Сонце з орбіти",
    titleEn: "Great American Eclipse: Lunar Photometric Calibration",
    descUk:
      "Поки мільйони людей у США спостерігали повне сонячне затемнення з поверхні Землі, SDO зафіксував проходження Місяця по диску Сонця з геосинхронної орбіти, що дало змогу виміряти точний розсіювальний профіль оптики AIA.",
    descEn:
      "While millions in the US witnessed totality on the ground, SDO imaged the lunar silhouette transiting the Sun from geosynchronous altitude, providing empirical point-spread function calibrations for AIA.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Перекриття диска", labelEn: "Obscuration", val: "14% часткове з GEO" },
      { labelUk: "Тривалість прольоту", labelEn: "Transit Duration", val: "48 хвилин" },
      { labelUk: "Калібрування PSF", labelEn: "PSF Calibration", val: "Субпіксельна точність" },
    ],
  },
  {
    key: "cycle_25_peak",
    category: "flares_cycle25",
    year: "2024–2026+",
    dateUk: "2024 – 2026+",
    dateEn: "2024 – 2026+",
    typeUk: "МАКСИМУМ 25-ГО ЦИКЛУ",
    typeEn: "CYCLE 25 PEAK",
    titleUk: "15 років на варті: синхронізація з Parker Solar Probe та SOHO",
    titleEn: "15 Years on Station: Synchronous Science with Parker & SOHO",
    descUk:
      "SDO зустрічає 15-річчя безперервної служби на піку 25-го сонячного циклу. Телескопи AIA та HMI спрямовують сонячний зонд Parker до активних центрів та спалахів класу X8.7+, захищаючи супутники та електромережі Землі.",
    descEn:
      "Marking 15 years in flight at the summit of Solar Cycle 25, SDO anchors global space weather forecasting, cross-linking full-disk coronal magnetic field maps with in-situ plasma soundings from Parker Solar Probe and SOHO.",
    color: "#EA580C",
    metrics: [
      { labelUk: "Час на станції", labelEn: "Time on Station", val: "15+ років (5,500+ діб)" },
      { labelUk: "Знімків 4K", labelEn: "Total Images", val: "> 450,000,000 кадрів" },
      { labelUk: "Рекордний спалах", labelEn: "Peak Flare", val: "X8.7 (Травень 2024)" },
    ],
  },
];

const filters = [["launch_firstlight", "Запуск і перше світло", "Launch & first light"], ["celestial", "Затемнення й транзити", "Eclipses & transits"], ["flares_cycle25", "Спалахи й цикл 25", "Flares & cycle 25"]];

export default function SdoTimeline({ isUk }) {
  return <>

    <LocalizedMissionTimeline isUk={isUk} entries={SDO_EVENTS} filters={filters}
      title={isUk ? "Хронологія SDO" : "SDO mission timeline"} />
  </>;
}
