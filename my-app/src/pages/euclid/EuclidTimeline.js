import { LocalizedMissionTimeline } from "../../components/missions/MissionTimeline";

const EUCLID_EVENTS = [
  {
    key: "launch",
    category: "launch",
    dateUk: "1 липня 2023",
    dateEn: "1 Jul 2023",
    typeUk: "СТАРТ ТА ВІДЛІТ",
    typeEn: "LIFTOFF & INJECTION",
    titleUk: "Бездоганний запуск Falcon 9 з мису Канаверал",
    titleEn: "Falcon 9 Liftoff from Cape Canaveral SLC-40",
    descUk:
      "Ракета SpaceX Falcon 9 успішно вивела 2.1-тонну обсерваторію Euclid на пряму відлітну траєкторію до точки Лагранжа L2 системи Сонце-Земля на відстань 1.5 млн км.",
    descEn:
      "SpaceX Falcon 9 launched the 2.1-tonne Euclid space telescope from Cape Canaveral SLC-40, directly injecting it into a transfer trajectory towards Sun-Earth Lagrange point 2 (L2).",
    color: "var(--ecl-accent, #6366F1)",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", valUk: "SpaceX Falcon 9 B5", valEn: "SpaceX Falcon 9 B5" },
      { labelUk: "Цільова орбіта", labelEn: "Target Point", valUk: "Сонце-Земля L2", valEn: "Sun-Earth L2" },
      { labelUk: "Маса апарата", labelEn: "Spacecraft Mass", valUk: "2 160 кг", valEn: "2,160 kg" },
    ],
  },
  {
    key: "l2_insertion",
    category: "operations",
    dateUk: "28 липня 2023",
    dateEn: "28 Jul 2023",
    typeUk: "ВИХІД НА ОРБІТУ",
    typeEn: "L2 HALO INSERTION",
    titleUk: "Вихід на гало-орбіту L2 та орієнтація Sunshield",
    titleEn: "L2 Halo Orbit Insertion & Sunshield Sun-Lock",
    descUk:
      "Euclid успішно виконав маневр виходу на квазіперіодичну гало-орбіту навколо L2. Сонцезахисний екран надійно заблокував випромінювання Сонця та Землі, запустивши пасивне кріогенне охолодження оптики до -140 °C.",
    descEn:
      "Euclid completed orbital insertion maneuvers into a 6-month halo orbit at L2. The sunshield permanently aligned facing the Sun and Earth, passively chilling telescope optics down to -140 °C.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Період орбіти", labelEn: "Halo Period", valUk: "~ 180 діб", valEn: "~ 180 days" },
      { labelUk: "Відстань від Землі", labelEn: "Distance to Earth", valUk: "1.52 млн км", valEn: "1.52M km" },
      { labelUk: "Температура оптики", labelEn: "Cryo Stability", valUk: "-140 °C (133 K)", valEn: "-140 °C (133 K)" },
    ],
  },
  {
    key: "first_light",
    category: "science",
    dateUk: "31 липня 2023",
    dateEn: "31 Jul 2023",
    typeUk: "ПЕРШЕ НАУКОВЕ СВІТЛО",
    typeEn: "COMMISSIONING FIRST LIGHT",
    titleUk: "Тестові знімки VIS та NISP: мільйони зірок",
    titleEn: "VIS and NISP First Commissioning Light",
    descUk:
      "Команди ESA та Консорціуму оприлюднили перші тестові кадри з оптичної камери VIS та спектрофотометра NISP. Попри відсутність фінального калібрування, чіткість карбідокремнієвої оптики перевершила всі сподівання.",
    descEn:
      "ESA and the Euclid Consortium released commissioning test frames from the VIS 609 MP camera and NISP infrared instrument, confirming extraordinary optical performance and resolution.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Фокальна матриця", labelEn: "Focal Plane Array", valUk: "609 MP VIS + 65 MP NISP", valEn: "609 MP VIS + 65 MP NISP" },
      { labelUk: "Поле зору", labelEn: "Field of View", valUk: "0.53 кв. град", valEn: "0.53 deg²" },
      { labelUk: "Роздільність", labelEn: "Resolution", valUk: "0.10\" / піксель", valEn: "0.10 arcsec / pixel" },
    ],
  },
  {
    key: "ero_release",
    category: "science",
    dateUk: "7 листопада 2023",
    dateEn: "7 Nov 2023",
    typeUk: "ПЕРШІ ШЕДЕВРИ (ERO)",
    typeEn: "EARLY RELEASE TREASURES",
    titleUk: "Перлини Спостережень: Скупчення Персей та Кінська Голова",
    titleEn: "First Full-Color Images: Perseus & Horsehead",
    descUk:
      "ESA опублікувала перші 5 повноколірних шедеврів: скупчення Персей (100 000+ далеких галактик за один кадр), туманність Кінська Голова, спіральну галактику IC 342, зоряну колиску M78 та галактику NGC 6822.",
    descEn:
      "ESA unveiled Euclid's first five full-color observations: Perseus galaxy cluster (over 100,000 background galaxies in one frame), Horsehead Nebula, IC 342, Messier 78, and NGC 6822.",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Цілей оприлюднено", labelEn: "ERO Targets", valUk: "5 космічних шедеврів", valEn: "5 Cosmic Landmarks" },
      { labelUk: "Фонові галактики", labelEn: "Background Galaxies", valUk: "100 000+ у Персеї", valEn: "100,000+ in Perseus" },
      { labelUk: "Науковий ефект", labelEn: "Global Impact", valUk: "Світова сенсація", valEn: "Global Sensation" },
    ],
  },
  {
    key: "survey_start",
    category: "science",
    dateUk: "14 лютого 2024",
    dateEn: "14 Feb 2024",
    typeUk: "СТАРТ ВЕЛИКОГО ОГЛЯДУ",
    typeEn: "WIDE SURVEY COMMENCEMENT",
    titleUk: "Офіційний початок 6-річного огляду Всесвіту",
    titleEn: "Official Launch of the 6-Year Wide Survey",
    descUk:
      "Euclid перейшов у безперервний режим огляду неба «Step-and-Stare». За наступні 6 років телескоп охопить понад 14 000 квадратних градусів, картографуючи форму та відстань до 1.5 мільярда галактик.",
    descEn:
      "Euclid commenced its routine step-and-stare wide cosmological survey. Over six years, it will scan 14,000+ square degrees, charting the 3D shapes and redshifts of 1.5 billion galaxies.",
    color: "var(--ecl-accent, #6366F1)",
    metrics: [
      { labelUk: "Тривалість місії", labelEn: "Nominal Baseline", valUk: "6 років (до 2029+)", valEn: "6 years (through 2029+)" },
      { labelUk: "Площа огляду", labelEn: "Survey Area", valUk: "14 000+ кв. град", valEn: "14,000+ sq. deg" },
      { labelUk: "Космічний об'єм", labelEn: "Cosmic Volume", valUk: "10 млрд світлових років", valEn: "10B light-years" },
    ],
  },
  {
    key: "deicing",
    category: "operations",
    dateUk: "19 березня 2024",
    dateEn: "19 Mar 2024",
    typeUk: "ІНЖЕНЕРНИЙ ТРІУМФ",
    typeEn: "CRYOGENIC DE-ICING",
    titleUk: "Успішне мікронагрівання та очищення наношару льоду",
    titleEn: "Pioneering In-Flight Mirror De-Icing",
    descUk:
      "Команда ESAC у Дармштадті провела надделікатне точкове нагрівання одного дзеркала на 34 °C. Наношар водяного льоду миттєво сублімував у вакуум, повернувши оптиці камери VIS 100% світлопропускання.",
    descEn:
      "ESAC flight controllers warmed a single mirror by 34 °C, sublimating an ultra-thin nanometer ice film into the vacuum of space and restoring 100% optical throughput to the VIS camera.",
    color: "#10B981",
    metrics: [
      { labelUk: "Нагрів дзеркала", labelEn: "Mirror Heating", valUk: "+34 °C локально", valEn: "+34 °C localized" },
      { labelUk: "Світлопропускання", labelEn: "Throughput Gain", valUk: "+100% відновлено", valEn: "+100% restored" },
      { labelUk: "Кріобаланс NISP", labelEn: "Thermal Impact", valUk: "Без перегріву інших систем", valEn: "Zero system disruption" },
    ],
  },
  {
    key: "ero_science_papers",
    category: "science",
    dateUk: "23 травня 2024",
    dateEn: "23 May 2024",
    typeUk: "НАУКОВИЙ ПРОРИВ",
    typeEn: "SCIENTIFIC PAPERS",
    titleUk: "Публікація 10 наукових монографій ERO в A&A",
    titleEn: "Release of 10 Landmark ERO Science Papers",
    descUk:
      "Консорціум Euclid опублікував 10 фундаментальних статей у журналі Astronomy & Astrophysics: виявлення вільно плаваючих планет-вигнанців у Кінській Голові та карликових галактик у скупченні Персей.",
    descEn:
      "The Euclid Consortium published 10 major papers in Astronomy & Astrophysics, detailing discoveries from free-floating rogue planets in Orion to ultra-faint dwarf galaxies in Perseus.",
    color: "#EC4899",
    metrics: [
      { labelUk: "Публікації", labelEn: "Monographs", valUk: "10 статей в A&A", valEn: "10 A&A papers" },
      { labelUk: "Планети-вигнанці", labelEn: "Rogue Planets", valUk: "Відкрито в Оріоні", valEn: "Confirmed in Orion" },
      { labelUk: "Тьмяні карлики", labelEn: "Dwarf Galaxies", valUk: "Виявлено у Персеї", valEn: "Resolved in Perseus" },
    ],
  },
  {
    key: "southern_mosaic",
    category: "science",
    dateUk: "15 жовтня 2024",
    dateEn: "15 Oct 2024",
    typeUk: "ПЕРША ВЕЛИКА МОЗАЇКА",
    typeEn: "FIRST 208-GP MOSAIC",
    titleUk: "208-Гігапіксельна Мозаїка Південного Неба",
    titleEn: "First 208-Gigapixel Southern Sky Mosaic",
    descUk:
      "На Міжнародному астронавтичному конгресі в Мілані оприлюднено першу гігантську мозаїку: 208 гігапікселів, що охоплюють 132 кв. градуси (1% від загального огляду) із понад 100 мільйонами зірок і галактик.",
    descEn:
      "At the International Astronautical Congress in Milan, ESA unveiled a massive 208-Gigapixel mosaic covering 132 square degrees (1% of the survey) revealing over 100 million stars and galaxies.",
    color: "#FCD34D",
    metrics: [
      { labelUk: "Роздільність мозаїки", labelEn: "Mosaic Resolution", valUk: "208 Гігапікселів", valEn: "208 Gigapixels" },
      { labelUk: "Площа неба", labelEn: "Sky Coverage", valUk: "132 кв. градуси (500 Місяців)", valEn: "132 deg² (500 Moons)" },
      { labelUk: "Виявлені об'єкти", labelEn: "Cataloged Sources", valUk: "100 000 000+ зірок і галактик", valEn: "100M+ stars and galaxies" },
    ],
  },
  {
    key: "dr1_foundation",
    category: "science",
    dateUk: "12 листопада 2026",
    dateEn: "12 November 2026",
    typeUk: "ВИПУСК ДАНИХ",
    typeEn: "DATA RELEASE",
    titleUk: "Оприлюднено DR1-Foundation",
    titleEn: "DR1-Foundation released",
    descUk: "Перший великий випуск Euclid охопив близько 13 місяців спостережень. У ньому є зображення, спектри й каталоги з фотометричними та спектроскопічними червоними зміщеннями.",
    descEn: "Euclid’s first major release covers around 13 months of observations. It includes images, spectra and catalogues with photometric and spectroscopic redshifts.",
    color: "#818CF8",
    metrics: [
      { labelUk: "Площа широкого огляду", labelEn: "Wide survey area", valUk: "≈ 1 900 кв. градусів", valEn: "≈ 1,900 deg²" },
      { labelUk: "Продукти", labelEn: "Products", valUk: "Знімки, спектри й каталоги", valEn: "Images, spectra and catalogues" },
    ],
  },
];

const filters = [["science", "Наука", "Science"], ["operations", "Робота апарата", "Operations"], ["launch", "Запуск", "Launch"]];

export default function EuclidTimeline({ isUk }) {
  return <>

    <LocalizedMissionTimeline isUk={isUk} entries={EUCLID_EVENTS} filters={filters}
      title={isUk ? "Хронологія Euclid" : "Euclid mission timeline"} />
  </>;
}
