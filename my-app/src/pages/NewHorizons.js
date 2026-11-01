import { lazy, Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import LocalizedLink from "../components/primitives/LocalizedLink";
import NewHorizonsTrajectory from "./newhorizons/NewHorizonsTrajectory";
import NewHorizonsSurfaceVault from "./newhorizons/NewHorizonsSurfaceVault";
import NewHorizonsPhotoGallery from "./newhorizons/NewHorizonsPhotoGallery";
import NewHorizonsSignalsVault from "./newhorizons/NewHorizonsSignalsVault";
import { MISSION_DETAILS } from "../lib/missionDetails";
import "../styles/newhorizons.css";
import "../styles/telescope3d.css";
import "../styles/mission-model.css";

const MissionModelViewer = lazy(() => import("../components/missions/MissionModelViewer"));
const NewHorizonsFullscreen3D = lazy(() => import("./newhorizons/NewHorizonsFullscreen3D"));

const getInstruments = (isUk) => ({
  lorri: {
    acronym: "LORRI",
    contractor: "Johns Hopkins APL",
    typeTag: isUk ? "ОПТИЧНИЙ ТЕЛЕСКОП" : "OPTICAL TELESCOPE",
    fullName: isUk ? "Камера дальнього спостереження високої роздільності LORRI" : "Long-Range Reconnaissance Imager",
    desc: isUk
      ? "Телескоп системи Річі-Кретьєна з апертурою 20.8 см та ПЗЗ-матрицею 1024×1024 пікселів. Працює за кріогенних температур без рухомих фокусувальних механізмів, забезпечуючи надчітку фіксацію деталей поверхні з колосальних відстаней."
      : "A 20.8-centimeter aperture Ritchey-Chrétien reflector telescope paired with a 1024×1024 pixel CCD sensor. Operates in cryogenic temperatures without focus mechanisms to capture pinpoint planetary surface details at extreme distances.",
    band: "0.35 – 0.85 µm",
    bandNote: isUk ? "Панхроматичний оптичний діапазон" : "Panchromatic optical",
    fov: "0.29° × 0.29°",
    fovNote: isUk ? "5 мкрад / піксель" : "5 µrad / pixel",
    power: isUk ? "5.8 Вт" : "5.8 Watts",
    mass: isUk ? "8.6 кг" : "8.6 kg",
    discovery: isUk
      ? "Отримано перші детальні знімки активних конвекційних полігонів рівнини Супутника та зафіксовано контактні частки Аррокота на відстані 43.3 а.о. з роздільністю 33 м/пікс."
      : "Captured raw images revealing Sputnik Planitia’s active convective cell polygon margins and detected the contact lobes of Arrokoth at 43.3 AU with 33 m/px resolution.",
    pinLeft: "27.5%",
    pinTop: "79.8%",
  },
  ralph: {
    acronym: "Ralph",
    contractor: "Ball Aerospace & SwRI",
    typeTag: isUk ? "СПЕКТРОМЕТР КОЛЬОРУ ТА ІЧ" : "COLOR / IR SPECTROMETER",
    fullName: isUk ? "Мультиспектральна камера MVIC та ІЧ-спектрометр LEISA" : "Multispectral Visible Imaging Camera (MVIC) & LEISA",
    desc: isUk
      ? "Поєднує 7 кольорових і панхроматичних ПЗЗ-матриць (MVIC) із картографувальним спектрометром короткохвильового інфрачервоного діапазону (LEISA) для визначення складу ґрунту й розподілу замерзлих газів."
      : "Combines 7 panchromatic and color CCD frames (MVIC) with a short-wavelength infrared spectral mapping array (LEISA) to map surface composition and frost distribution.",
    band: "0.4 – 2.5 µm",
    bandNote: isUk ? "Видимий та короткохвильовий ІЧ" : "Visible & Shortwave IR",
    fov: isUk ? "Смуга 5.7°" : "5.7° swath",
    fovNote: isUk ? "Спектральна матриця складу" : "Infrared composition array",
    power: isUk ? "7.1 Вт" : "7.1 Watts",
    mass: isUk ? "10.5 кг" : "10.5 kg",
    discovery: isUk
      ? "Складено карти глобального розподілу замерзлого метану (CH₄), чадного газу (CO), азоту (N₂) та корінних покладів водяного льоду (H₂O) на Плутоні й Хароні."
      : "Mapped the global distribution of frozen methane (CH₄), carbon monoxide (CO), nitrogen (N₂), and water-ice (H₂O) bedrock across Pluto and Charon.",
    pinLeft: "76.3%",
    pinTop: "83.8%",
  },
  alice: {
    acronym: "Alice",
    contractor: "Southwest Research Institute",
    typeTag: isUk ? "УЛЬТРАФІОЛЕТОВИЙ СПЕКТРОМЕТР" : "ULTRAVIOLET SPECTROMETER",
    fullName: isUk ? "Ультрафіолетовий спектрограф Alice" : "Ultraviolet Imaging Spectrograph",
    desc: isUk
      ? "Досліджує будову та хімічний склад атмосфери за допомогою сонячних і зоряних затемнень, фіксуючи поглинання ультрафіолетового проміння верхніми газовими оболонками."
      : "Examines planetary atmospheric structure and composition using solar and stellar occultations, measuring ultraviolet transmission through upper atmospheres.",
    band: "52 – 187 nm",
    bandNote: isUk ? "Далекий та екстремальний УФ" : "Far & Extreme UV",
    fov: isUk ? "Щілина 4.0° × 0.1°" : "4.0° × 0.1° slot",
    fovNote: isUk ? "Канал затемнення" : "Occultation channel",
    power: isUk ? "4.4 Вт" : "4.4 Watts",
    mass: isUk ? "4.5 кг" : "4.5 kg",
    discovery: isUk
      ? "Виявлено шарувату структуру блакитного атмосферного серпанку Плутона заввишки понад 200 км і встановлено, що швидкість втрати атмосфери в 10 000 разів менша за ранні теоретичні моделі."
      : "Discovered the layered structure of Pluto’s 200-km-tall blue atmospheric haze and proved that atmospheric escape rates were 10,000 times lower than pre-encounter models predicted.",
    pinLeft: "65.0%",
    pinTop: "71.7%",
  },
  rex: {
    acronym: "REX",
    contractor: "Stanford University & JHU-APL",
    typeTag: isUk ? "РАДІОНАУКОВИЙ ЕКСПЕРИМЕНТ" : "RADIO SCIENCE EXPERIMENT",
    fullName: isUk ? "Радіонауковий комплекс REX" : "Radio Science Experiment",
    desc: isUk
      ? "Інтегрований у телекомунікаційний тракт апарата, комплекс REX вимірює профіль температури й тиску атмосфери, фіксуючи зміщення та загасання радіосигналу станцій DSN під час радіозатемнення."
      : "Integrated on the spacecraft telecommunications architecture, REX measures atmospheric temperature and surface pressure by timing DSN radio wave deflection during occultation.",
    band: isUk ? "X-діапазон 4.2 ГГц" : "4.2 GHz X-Band",
    bandNote: isUk ? "Висхідний радіоканал" : "Uplink radio receiver",
    fov: isUk ? "Промінь антени 2.1 м" : "2.1m dish boresight",
    fovNote: isUk ? "Головне спрямування антени" : "High-gain alignment",
    power: isUk ? "2.1 Вт" : "2.1 Watts",
    mass: isUk ? "Плата 0.1 кг" : "0.1 kg circuit card",
    discovery: isUk
      ? "Виміряно точний атмосферний тиск на поверхні Плутона (1.1 Паскаля, ~1/100 000 земного) та картографовано теплове мікрохвильове випромінювання поверхні."
      : "Measured Pluto’s surface atmospheric pressure at exactly 1.1 Pascals (about 1/100,000th of Earth) and mapped surface thermal microwave emissions.",
    pinLeft: "47.5%",
    pinTop: "37.5%",
  },
  swap: {
    acronym: "SWAP",
    contractor: "Southwest Research Institute",
    typeTag: isUk ? "АНАЛІЗАТОР СОНЯЧНОГО ВІТРУ" : "SOLAR WIND ANALYZER",
    fullName: isUk ? "Аналізатор сонячного вітру біля Плутона" : "Solar Wind Around Pluto",
    desc: isUk
      ? "Реєструє електрони й низькоенергетичні іони сонячного вітру (до 7.5 кеВ), визначаючи масштаби його взаємодії з атмосферою планети та витік часток у міжпланетне середовище."
      : "Measures low-energy solar wind electrons and ions (up to 7.5 keV) to determine the extent of solar wind interaction and atmospheric escape into the interplanetary medium.",
    band: "0.035 – 7.5 keV",
    bandNote: isUk ? "Електростатичне відхилення" : "Electrostatic deflection",
    fov: "276° × 10°",
    fovNote: isUk ? "Віяловий плазмовий сектор" : "Plasma fan swath",
    power: isUk ? "5.5 Вт" : "5.5 Watts",
    mass: isUk ? "3.3 кг" : "3.3 kg",
    discovery: isUk
      ? "Виявлено надзвичайно компактну ударну хвилю та кільватер сонячного вітру навколо Плутона, довівши, що планета взаємодіє з космосом подібно до комети чи Марса."
      : "Detected Pluto's surprisingly compact solar wind bow shock and wake, proving Pluto interacts with the interplanetary medium more like a comet or Mars than earlier expected.",
    pinLeft: "9.4%",
    pinTop: "63.7%",
  },
  pepssi: {
    acronym: "PEPSSI",
    contractor: "Johns Hopkins APL",
    typeTag: isUk ? "СПЕКТРОМЕТР ЕНЕРГІЙНИХ ЧАСТОК" : "ENERGETIC PARTICLE SPECTROMETER",
    fullName: isUk ? "Спектрометр часток високих енергій PEPSSI" : "Pluto Energetic Particle Spectrometer Science Investigation",
    desc: isUk
      ? "Детектує високоенергетичні іони та електрони, які покидають атмосферу Плутона, використовуючи компактний час-пролітний мас-спектрометр із кремнієвими напівпровідниковими датчиками."
      : "Detects energetic ions and electrons escaping Pluto’s atmosphere using a compact time-of-flight mass spectrometer with solid-state silicon detectors.",
    band: isUk ? "Іони 25 – 1000 кеВ" : "25 – 1000 keV ions",
    bandNote: isUk ? "Час-пролітна матриця" : "Time-of-flight array",
    fov: "160° × 12°",
    fovNote: isUk ? "6 секторів детектування" : "6 detection anodes",
    power: isUk ? "2.5 Вт" : "2.5 Watts",
    mass: isUk ? "1.5 кг" : "1.5 kg",
    discovery: isUk
      ? "Зафіксовано потік іонів азоту й метану, що розсіюються у глибокий космос, надавши науці фундаментальний еталон вивітрювання атмосфери у зовнішній Сонячній системі."
      : "Tracked escaping nitrogen and methane ions stripped away into deep space, providing a benchmark for outer solar system atmospheric stripping.",
    pinLeft: "11.3%",
    pinTop: "46.9%",
  },
  sdc: {
    acronym: "SDC",
    contractor: isUk ? "Студенти LASP Університету Колорадо" : "Univ. of Colorado LASP Students",
    typeTag: isUk ? "ДЕТЕКТОР УДАРІВ ПИЛУ" : "DUST IMPACT DETECTOR",
    fullName: isUk ? "Студентський лічильник космічного пилу Венеції Берні" : "Venetia Burney Student Dust Counter",
    desc: isUk
      ? "Прилад, спроєктований і побудований студентами та названий на честь дівчинки, яка дала ім'я «Плутон» у 1930 році. Вимірює удари мікрометеороїдів протягом усього рейсу крізь пояс Койпера."
      : "Built entirely by students and named after the girl who suggested the name 'Pluto' in 1930. Measures micro-meteoroid impacts throughout the cruise into the Kuiper Belt.",
    band: isUk ? "Субмікрон – 10 мкм" : "Submicron to 10 µm",
    bandNote: isUk ? "PVDF плівковий сенсор" : "PVDF film sensor",
    fov: isUk ? "Площа 0.11 м²" : "0.11 m² area",
    fovNote: isUk ? "Фронтальні набіжні панелі" : "Ram facing panels",
    power: isUk ? "5.0 Вт" : "5.0 Watts",
    mass: isUk ? "1.9 кг" : "1.9 kg",
    discovery: isUk
      ? "Зареєстровано понад 21 400 ударів міжпланетних порошинок на відстанях до 58 а.о., що підтвердило наявність щільних пилових дисків набагато далі за межі розрахунків."
      : "Logged over 21,400 interplanetary dust impacts across 58 AU, proving the Kuiper Belt contains high-density dust disks extending much further than previously predicted.",
    pinLeft: "59.4%",
    pinTop: "95.2%",
  },
});

const getDispatches = (isUk) => [
  {
    title: isUk
      ? "DSS-14 фіксує радіомаяк на 58 а.о.: New Horizons входить у зовнішній рубіж геліосфери"
      : "DSS-14 Locks 58 AU Beacon: New Horizons Enters Outer Heliosphere Boundary",
    station: isUk
      ? "Станція Голдстоун • Потужність сигналу: -162 дБм • Одностороння затримка: 9 год 07 хв"
      : "Goldstone Station • Signal Power: -162 dBm • 1-Way Delay: 9h 07m",
    desc: isUk
      ? "Прийом надслабкої телеметрії під час зондування міжзоряного поглинання водню та гальмування сонячного вітру біля зовнішнього кордону магнітного купола Сонця."
      : "Tracking faint telemetry as the spacecraft probes interstellar hydrogen absorption and solar wind deceleration at the edge of the Sun's magnetic bubble.",
    tag: isUk ? "ДОСЛІДЖЕННЯ ГЕЛІОПАУЗИ" : "HELIOPAUSE SCIENCE",
    date: isUk ? "2026 АКТИВНО" : "2026 ACTIVE",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBF5NK4h4rh9GyjyNOPmOiamia2LsPIKlJd5xekDKNHmYogK_AlxOogeJvuTeJInPXRWAnnBE-Ow7F4qZmD_dqsApq_jILFTt6uAKniwWwQwJJnXC7lz3GvPn0k0l5UxLr8GSizr3a9G13hSbgu5bbrutaJXzS9yJdCsNAplFg3JqIgB8jtzGlN90j6kRVMJOCHYBw7VsEGML2cTIqXnUAZroXnqIflFREYTFUM1r8kE3hk94QBlFdPVw",
  },
  {
    title: isUk
      ? "Ультима Туле постала як незаймана контактна подвійна планетезималь 486958 Аррокот"
      : "Ultima Thule Revealed as Pristine Contact Binary 486958 Arrokoth",
    station: isUk
      ? "SwRI / NASA • Дистанція прольоту: 3 538 км • Швидкість: 14.4 км/с"
      : "SwRI / NASA • Flyby Distance: 3,538 km • Speed: 14.4 km/s",
    desc: isUk
      ? "Найвіддаленіший і найпримітивніший об'єкт Сонячної системи, будь-коли відвіданий зондом, зберіг недоторкану форму м'якого злипання планетезималей віком 4.5 млрд років."
      : "The most primitive and distant object ever explored by human spacecraft preserves primordial planetesimal accretion structures from 4.5 billion years ago.",
    tag: isUk ? "ДИНАМІКА ПЛАНЕТЕЗИМАЛЕЙ" : "PLANETESIMAL DYNAMICS",
    date: isUk ? "ПРОЛІТ 2019" : "2019 FLYBY",
    img: null,
  },
  {
    title: isUk
      ? "Журнал Nature: Азотні льодовики рівнини Супутника підживлюються підповерхневим океаном"
      : "Nature Journal: Sputnik Planitia Nitrogen Glaciers Powered by Subsurface Liquid Ocean",
    station: isUk
      ? "Т. 540, Nature • Провідний автор: Ф. Німмо та ін."
      : "Vol. 540, Nature • Lead Author: F. Nimmo et al.",
    desc: isUk
      ? "Гравітаційні аномалії та припливне орієнтування Плутона з Хароном свідчать про наявність під крижаним панциром 100-кілометрового шару рідкої води, багатої на аміак."
      : "Gravity anomaly data reveals Pluto's tidal alignment with Charon requires a 100-kilometer thick slushy ammonia-rich water ocean beneath its rigid ice shell.",
    tag: isUk ? "СВІТИ З ОКЕАНАМИ" : "OCEAN WORLDS",
    date: isUk ? "ЗВІТ NATURE" : "NATURE REPORT",
    img: null,
  },
];

const getFaqs = (isUk) => [
  {
    question: isUk
      ? "Де зараз перебуває New Horizons і як із ним підтримується радіозв'язок?"
      : "Where is New Horizons right now and how is it communicating?",
    answer: isUk
      ? "New Horizons зараз летить крізь зовнішні простори поясу Койпера на відстані понад 58 астрономічних одиниць (~8.7 мільярда кілометрів) від Землі. Зв'язок забезпечується 2.1-метровою антеною високого підсилення в діапазоні X (8.4 ГГц), сигнал якої приймають велетенські 70-метрові тарілки мережі Deep Space Network у Канберрі, Мадриді та Голдстоуні. Одностороння затримка проходження радіохвиль перевищує 9 годин."
      : "New Horizons is currently cruising through the outer Kuiper Belt past 58 Astronomical Units (~8.7 billion kilometers) from Earth. It communicates using its 2.1-meter high-gain antenna transmitting an 8.4 GHz X-band carrier downlinked to NASA's 70-meter Deep Space Network dishes in Canberra, Madrid, and Goldstone with a one-way radio light-time delay exceeding 9 hours.",
  },
  {
    question: isUk
      ? "Як зонд виробляє електроенергію без сонячних батарей на такій відстані?"
      : "How does the spacecraft generate electrical power without solar panels?",
    answer: isUk
      ? "На відстані Плутона й далі сонячне світло більш ніж у 1000 разів слабше, ніж біля Землі. New Horizons живиться від радіоізотопного термоелектричного генератора (РІТЕГ GPHS-RTG), що містить 9.75 кг діоксиду плутонію-238. Тепло природного альфа-розпаду нагріває термопари, виробляючи струм (240 Вт на старті у 2006 році, близько 182 Вт у 2026 році)."
      : "At Pluto's distance and beyond, solar irradiance is less than 1/1000th of that on Earth. New Horizons is powered by a Single General Purpose Heat Source Radioisotope Thermoelectric Generator (GPHS-RTG) containing 9.75 kg of plutonium-238 oxide. Radioactive alpha decay heats thermocouples to generate clean electricity (originally 240W at launch, currently ~182W in 2026).",
  },
  {
    question: isUk
      ? "Чи покине New Horizons межі Сонячної системи назавжди, як «Вояджери»?"
      : "Will New Horizons escape the Solar System entirely like the Voyagers?",
    answer: isUk
      ? "Так. Завдяки розгону Atlas V та гравітаційному маневру біля Юпітера у 2007 році апарат набрав геліоцентричну гіперболічну швидкість відльоту близько 13.58 км/с. Це п'ятий в історії рукотворний космічний апарат, що назавжди виходить у міжзоряний простір, слідом за «Піонерами-10 і 11» та «Вояджерами-1 і 2»."
      : "Yes. Following its 2007 Jupiter gravity slingshot, New Horizons achieved solar hyperbolic escape velocity at ~13.58 km/s relative to the Sun. It is the fifth human-made spacecraft escaping into interstellar space, following Pioneers 10 & 11 and Voyagers 1 & 2.",
  },
  {
    question: isUk
      ? "Як довго New Horizons зможе проводити наукові вимірювання?"
      : "How long can New Horizons continue scientific operations?",
    answer: isUk
      ? "Запасів гідразину для маневрів орієнтації вистачить на 2030-ті роки. Головним обмеженням є спад ядерного розпаду плутонію-238 (період напіврозпаду 87.7 років). За розрахунками фахівців місії, потужності генератора вистачить для повноцінної роботи ключових приладів і радіопередавача приблизно до 2038–2040 років, що дасть змогу вченим зафіксувати ударну хвилю та межу геліопаузи."
      : "The spacecraft has ample hydrazine fuel for trajectory adjustments through the 2030s. The primary limiting factor is nuclear decay of the Pu-238 RTG (half-life of 87.7 years). Mission planners anticipate sufficient electrical power to operate essential instruments and the DSN transmitter through ~2038–2040, potentially reaching the Termination Shock and Heliopause boundary.",
  },
];

const SOURCES = [
  {
    id: "nasa-smd",
    code: "NASA-NH-01",
    org: "NASA SMD",
    badgeUk: "ОФІЦІЙНИЙ ПОРТАЛ МІСІЇ",
    badgeEn: "OFFICIAL MISSION PORTAL",
    titleUk: "NASA Science · Офіційний портал місії New Horizons",
    titleEn: "NASA Science · New Horizons Official Mission Portal",
    label: "NASA Science · New Horizons Official Mission",
    descUk:
      "Головний інформаційний хаб NASA: хроніка запусків і гравітаційних маневрів, статус перетину геліосфери, офіційні пресрелізи та інтерактивні 3D-візуалізації траєкторії від Землі до поясу Койпера.",
    descEn:
      "NASA Headquarters central mission archive: flight logs, real-time heliosphere telemetry status, agency press releases, and interactive 3D trajectory tracking beyond Pluto.",
    tagsUk: ["Пресрелізи", "Орбітальний статус", "NASA HQ"],
    tagsEn: ["Press Releases", "Flight Status", "NASA HQ"],
    standard: "HTTPS // NASA SMD ARCHIVE",
    url: "https://science.nasa.gov/mission/new-horizons/",
  },
  {
    id: "jhu-apl",
    code: "JHU-APL-02",
    org: "JHU-APL",
    badgeUk: "ОПЕРАЦІЙНИЙ НАУКОВИЙ ЦЕНТР",
    badgeEn: "FLIGHT OPERATIONS ARCHIVE",
    titleUk: "JHU Applied Physics Laboratory · Науковий архів місії",
    titleEn: "JHU Applied Physics Laboratory · Science & Flight Ops Archive",
    label: "JHU Applied Physics Laboratory · New Horizons Archive",
    descUk:
      "Операційний центр місії: відкрита база сирих нестиснених зображень LORRI та MVIC, інженерні бюлетені телеметрії, моніторинг підсистем зв'язку та калібрувальні матриці інструментів.",
    descEn:
      "Mission Operations Center (MOC) portal: searchable catalog of raw lossless LORRI/MVIC optical frames, subsystem engineering telemetry, and payload calibration logs.",
    tagsUk: ["Сирі кадри LORRI", "Операційний центр MOC", "Інженерні логи"],
    tagsEn: ["Raw LORRI Imagery", "MOC Ops Center", "Engineering Logs"],
    standard: "APL SOC // MOC DATABASE",
    url: "http://pluto.jhuapl.edu/",
  },
  {
    id: "swri-kbo",
    code: "SWRI-KBO-03",
    org: "SwRI",
    badgeUk: "НАУКОВИЙ ВІДДІЛ ДОСЛІДЖЕНЬ (PI)",
    badgeEn: "EXTENDED MISSION PI SCIENCE",
    titleUk: "Southwest Research Institute · Наука поясу Койпера",
    titleEn: "Southwest Research Institute · Kuiper Belt Science Investigation",
    label: "Southwest Research Institute (SwRI) · Kuiper Belt Science",
    descUk:
      "Науковий офіс розширеної місії під проводом д-ра Алана Стерна: результати дослідження контактного бінара Аррокот (2014 MU69), розподілу пилових частинок та межі геліосфери.",
    descEn:
      "Extended mission science headquarters led by Principal Investigator Dr. Alan Stern: Arrokoth encounter analysis, Kuiper dust measurements, and outer heliospheric science.",
    tagsUk: ["Alan Stern (PI)", "Аррокот 2014 MU69", "Розширена місія KBO"],
    tagsEn: ["Alan Stern (PI)", "Arrokoth MU69", "Extended Mission KBO"],
    standard: "SWRI BOULDER // PI OFFICE",
    url: "https://www.swri.org/press-release/nasas-new-horizons-extended-mission",
  },
  {
    id: "nasa-pds",
    code: "PDS-SBN-04",
    org: "NASA PDS",
    badgeUk: "ВІДКРИТИЙ РЕЄСТР ДАТАСЕТІВ",
    badgeEn: "PEER-REVIEWED PDS4 DATASETS",
    titleUk: "NASA Planetary Data System · Каталог FITS та радіометрії REX",
    titleEn: "NASA Planetary Data System · Raw & Calibrated Small Bodies Node",
    label: "NASA Planetary Data System · Pluto & Arrokoth Raw Data",
    descUk:
      "Міжнародний астрофізичний депозитарій: рецензовані наукові датасети, калібровані FITS-куби спектрометра LEISA, ультрафіолетові дані Alice та радіозатемнення атмосфери REX.",
    descEn:
      "Authoritative planetary archive: peer-reviewed PDS4 datasets, calibrated LEISA infrared cubes, Alice UV spectra, and REX radio occultation atmospheric profiles.",
    tagsUk: ["Формат FITS", "Спектри LEISA", "Радіо REX", "PDS4"],
    tagsEn: ["FITS Data Cubes", "LEISA Spectra", "REX Radiometry", "PDS4"],
    standard: "PDS4 / OPEN ACCESS RESEARCH",
    url: "https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/",
  },
  {
    id: "science-aaas",
    code: "AAAS-DOI-05",
    org: "SCIENCE (AAAS)",
    badgeUk: "РЕЦЕНЗОВАНА СТАТТЯ",
    badgeEn: "PEER-REVIEWED FOUNDATIONAL STUDY",
    titleUk: "Журнал Science · «The Pluto System: Initial Results from New Horizons»",
    titleEn: "Science Journal · \"The Pluto System: Initial Results from New Horizons\"",
    label: "Science Journal · The Pluto System: Initial Results from New Horizons",
    descUk:
      "Фундаментальна наукова монографія міжнародної команди місії: перше рецензоване описання азотних льодовиків рівнини Супутника, блакитного серпанку атмосфери та геології Харона.",
    descEn:
      "Seminal peer-reviewed discovery paper by Stern et al.: initial comprehensive findings on Sputnik Planitia nitrogen glaciers, blue atmospheric haze, and Charon geology.",
    tagsUk: ["Vol. 350, Issue 6258", "DOI: 10.1126", "Рецензовано"],
    tagsEn: ["Vol. 350, Issue 6258", "DOI: 10.1126", "Peer-Reviewed"],
    standard: "DOI: 10.1126/science.aad1815",
    url: "https://www.science.org/doi/10.1126/science.aad1815",
  },
  {
    id: "nasa-naif",
    code: "NAIF-JPL-06",
    org: "NASA NAIF",
    badgeUk: "ОРБІТАЛЬНА НАВІГАЦІЯ ТА SPICE",
    badgeEn: "SPICE TRAJECTORY & GEOMETRY",
    titleUk: "NASA NAIF · Навігаційні кернели та ефемериди SPICE",
    titleEn: "NASA NAIF · Navigation Geometry & SPICE Ephemerides",
    label: "NASA NAIF · SPICE Kernels and Trajectory Geometry",
    descUk:
      "Офіційні SPICE-кернели JPL NAIF: вектори стану траєкторії апарата, матриці орієнтації інструментів CK та точні ефемериди Плутона, Харона й об'єктів KBO для розрахунків.",
    descEn:
      "Official NASA JPL SPICE kernels: spacecraft trajectory state vectors, instrument pointing frames (CK/FK), and planetary ephemerides for geometric and orbital computations.",
    tagsUk: ["JPL NAIF", "Кернели SPK/CK", "Орбітальна механіка"],
    tagsEn: ["JPL NAIF", "SPK/CK Kernels", "Orbital Mechanics"],
    standard: "NAIF SPICE // NASA JPL",
    url: "https://naif.jpl.nasa.gov/pub/naif/pds/data/nh-p_ps-spice-6-v1.0/",
  },
];

export default function NewHorizons() {
  const { t, i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  useSeo();

  const [activeInst, setActiveInst] = useState("lorri");
  const [distKm, setDistKm] = useState(9841700734);
  const [searchQuery, setSearchQuery] = useState("");
  const [show3DModal, setShow3DModal] = useState(false);
  const [target3DInst, setTarget3DInst] = useState("lorri");

  const missionContent = t("missionDetail.newhorizons", { returnObjects: true }) || {};
  const missionUi = t("missionDetail.ui", { returnObjects: true }) || {};

  const stats = (Array.isArray(missionContent.stats) && missionContent.stats.length > 0)
    ? missionContent.stats
    : [
        { label: isUk ? "Запуск" : "Launch", value: "19 Jan 2006" },
        { label: isUk ? "Зустріч із Плутоном" : "Pluto encounter", value: "14 Jul 2015" },
        { label: isUk ? "Маса на старті" : "Launch mass", value: "478 kg" },
        { label: isUk ? "Живлення" : "Power", value: isUk ? "РІТЕГ" : "RTG" },
      ];

  const modelUi = {
    open: isUk ? "Переглянути в 3D" : "Explore in 3D",
    loading: isUk ? "Завантаження 3D-моделі…" : "Loading 3D model…",
    subtitle: isUk ? "Інтерактивна модель апарата" : "Interactive spacecraft model",
    close: isUk ? "Закрити 3D-перегляд" : "Close 3D view",
    reset: isUk ? "Скинути ракурс" : "Reset view",
    facts: isUk ? "Факти про місію" : "Mission facts",
    hint: isUk ? "Перетягування — обертання · Колесо — масштаб" : "Drag to rotate · Scroll to zoom",
    unavailable: isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed.",
    ...(missionUi.model || {}),
  };

  // Live ticking real-time distance increment
  useEffect(() => {
    const timer = setInterval(() => {
      setDistKm((prev) => prev + Math.floor(Math.random() * 18) + 14);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const instruments = getInstruments(isUk);
  const dispatches = getDispatches(isUk);
  const faqs = getFaqs(isUk);

  const filteredDispatches = searchQuery.trim()
    ? dispatches.filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : dispatches;

  const currInstData = instruments[activeInst] || instruments.lorri;
  const distBillions = (distKm / 1000000000).toFixed(3);

  return (
    <div className="nh-page">
      {/* 1. HERO SECTION */}
      <section className="nh-hero" id="hero">
        <div className="nh-wrap">
          {/* Top Telemetry Meta Row */}
          <div className="nh-meta-row">
            <div className="nh-meta-group">
              <span className="nh-dot pulse teal" />
              <span style={{ color: "var(--teal)", fontWeight: 700 }}>
                {isUk ? "ТЕЛЕМЕТРІЯ JPL У РЕАЛЬНОМУ ЧАСІ" : "LIVE JPL TELEMETRY STREAM"}
              </span>
              <span>/</span>
              <span>{isUk ? "Канберра DSS-43 (антена 70 м)" : "Canberra DSS-43 (70m Dish)"}</span>
              <span>/</span>
              <span style={{ color: "var(--gold)" }}>{isUk ? "Активна епоха: 2026.84" : "Active Epoch: 2026.84"}</span>
            </div>
            <div className="nh-meta-group">
              <div>
                <span>{isUk ? "Час проходження світла: " : "Light Travel Time: "}</span>
                <strong style={{ color: "var(--nh-accent)" }}>{isUk ? "547 хв 12 с" : "547 min 12 sec"}</strong>
              </div>
              <span style={{ opacity: 0.3 }}>|</span>
              <div>
                <span>{isUk ? "Швидкість сигналу: " : "Signal Speed: "}</span>
                <strong style={{ color: "var(--text)" }}>{isUk ? "299 792 км/с" : "299,792 km/s"}</strong>
              </div>
            </div>
          </div>

          {/* Central Hero Showcase Grid */}
          <div className="nh-hero-grid">
            {/* Left Content Column */}
            <div>
              <div className="nh-badge">
                <span className="nh-dot pulse" />
                <span>NASA New Frontiers #1</span>
                <span>•</span>
                <span>{isUk ? "58.4 а.о. від Землі" : "58.4 AU from Earth"}</span>
              </div>

              <div style={{ marginTop: 12 }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--text-dim)", margin: 0 }}>
                  {isUk ? "ПОДОРОЖ У МІЖЗОРЯНЕ ПРИКОРДОННЯ" : "VOYAGE INTO INTERSTELLAR FRONTIER"}
                </p>
                <h1 className="nh-hero-title">
                  NEW HORIZONS <br />
                  <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
                    {isUk ? "ЗА МЕЖАМИ ПЛУТОНА" : "BEYOND PLUTO"}
                  </span>
                </h1>
              </div>

              <p className="nh-hero-sub">
                {isUk
                  ? "Перша в історії зустріч з Плутоном відкрила величне вікно у крижані світи за Нептуном. Мчачи зі швидкістю 13.58 км/с у таємничий пояс Койпера, New Horizons прокладає найвіддаленіший науковий фронтир людства."
                  : "The first close encounter with Pluto opened a majestic window onto the icy worlds beyond Neptune. Now racing at 13.58 km/s into the mysterious Kuiper Belt, New Horizons pioneers humanity’s furthest scientific frontier."}
              </p>

              {/* Quick Telemetry Micro-Cards */}
              <div className="nh-metric-grid" style={{ maxWidth: 540 }}>
                <div className="nh-metric-card">
                  <div className="nh-metric-label">{isUk ? "Відстань до Сонця" : "Distance Sun"}</div>
                  <div className="nh-metric-val">
                    {distBillions}{isUk ? " млрд " : "B "}<span>{isUk ? "км" : "km"}</span>
                  </div>
                  <div className="nh-metric-sub">{isUk ? "+3.1 а.о. / рік" : "+3.1 AU / yr"}</div>
                </div>
                <div className="nh-metric-card">
                  <div className="nh-metric-label">{isUk ? "Швидкість" : "Velocity"}</div>
                  <div className="nh-metric-val" style={{ color: "var(--nh-accent)" }}>
                    48,888 <span>{isUk ? "км/год" : "km/h"}</span>
                  </div>
                  <div className="nh-metric-sub" style={{ color: "var(--text-dim)" }}>
                    {isUk ? "Гіперболічний відліт" : "Hyperbolic escape"}
                  </div>
                </div>
                <div className="nh-metric-card">
                  <div className="nh-metric-label">{isUk ? "Потужність РІТЕГ" : "RTG Core Power"}</div>
                  <div className="nh-metric-val" style={{ color: "var(--gold)" }}>
                    182.4 <span>{isUk ? "Вт" : "W"}</span>
                  </div>
                  <div className="nh-metric-sub" style={{ color: "var(--gold)" }}>
                    {isUk ? "Розпад Pu-238 у нормі" : "Pu-238 Decay OK"}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="nh-hero-actions">
                <a href="#trajectory" className="nh-btn-primary">
                  {isUk ? "3D-трекер траєкторії" : "Launch 3D Flight Tracker"} →
                </a>
                <a href="#science" className="nh-btn-secondary">
                  {isUk ? "8K сховище відкриттів" : "Explore Flyby Vault (8K)"}
                </a>
                <a href="#spacecraft-anatomy" className="nh-btn-secondary">
                  {isUk ? "Анатомія апарата" : "Spacecraft Anatomy"}
                </a>
              </div>
            </div>

            {/* 3D Spacecraft Model Viewer (Original Version) */}
            <Suspense
              fallback={
                <div
                  className="tele3d-hero-placeholder"
                  role="status"
                  aria-label={modelUi.loading}
                >
                  <span className="tele3d-spinner" />
                </div>
              }
            >
              <div>
                <MissionModelViewer
                  key="newhorizons"
                  model={MISSION_DETAILS.newhorizons.model}
                  name={missionContent.name || "New Horizons"}
                  stats={stats}
                  ui={missionContent.modelNote ? { ...modelUi, subtitle: missionContent.modelNote } : modelUi}
                  fallbackImage={MISSION_DETAILS.newhorizons.hero}
                  fallbackAlt={missionContent.heroAlt || (isUk ? "3D-модель космічного апарата New Horizons" : "New Horizons Spacecraft 3D Model")}
                  onOpenFullscreen={() => {
                    setTarget3DInst("lorri");
                    setShow3DModal(true);
                  }}
                />
                {missionContent.modelNote && <p className="mission-orbit-note">{missionContent.modelNote}</p>}
              </div>
            </Suspense>
          </div>

          {/* Bottom Milestone Preview Strip */}
          <div className="nh-glass-panel nh-milestones-bar">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="nh-dot pulse" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--nh-accent)" }}>
                  {isUk ? "КЛЮЧОВІ ЕТАПИ МІЖПЛАНЕТНОГО ПОЛЬОТУ" : "INTERPLANETARY MILESTONES"}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                2006 ──── <span style={{ color: "var(--gold)" }}>{isUk ? "Сьогодення / Глибини Койпера" : "Present / Kuiper Deep"}</span>
              </div>
            </div>

            <div className="nh-milestone-grid">
              <a href="#trajectory" className="nh-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>{isUk ? "19 січ 2006" : "19 Jan 2006"}</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Старт із Землі" : "Earth Departure"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Atlas V 551: гіперболічний відліт 58 536 км/год" : "Atlas V 551: 58,536 km/h hyperbolic escape"}
                </p>
              </a>

              <a href="#trajectory" className="nh-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>{isUk ? "28 лют 2007" : "28 Feb 2007"}</span>
                  <span>→</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Гравітаційний маневр біля Юпітера" : "Jupiter Gravity Assist"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Прискорення на ~4 км/с, вулканізм Іо" : "Boosted speed by ~4 km/s, Io volcanism"}
                </p>
              </a>

              <a href="#trajectory" className="nh-milestone-card active">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)" }}>
                  <span style={{ fontWeight: 700 }}>{isUk ? "14 лип 2015" : "14 Jul 2015"}</span>
                  <span style={{ color: "var(--gold)" }}>{isUk ? "ІСТОРИЧНИЙ" : "HISTORIC"}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Проліт Плутона і Харона" : "Pluto & Charon Flyby"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Відкрито азотне крижане серце рівнини Супутника" : "Sputnik Planitia nitrogen ice heart revealed"}
                </p>
              </a>

              <a href="#trajectory" className="nh-milestone-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--gold)" }}>
                  <span>{isUk ? "01 січ 2019" : "01 Jan 2019"}</span>
                  <span>{isUk ? "АКТИВНО" : "ACTIVE"}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                  {isUk ? "Проліт Аррокота" : "Arrokoth Flyby"}
                </div>
                <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk ? "Первинна контактна подвійна планетезималь" : "Pristine contact binary planetesimal"}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRAJECTORY & HYPERBOLIC ESCAPE */}
      <section className="nh-section" id="trajectory">
        <NewHorizonsTrajectory />
      </section>

      {/* 3. MULTISPECTRAL SURFACE VAULT (8K MOSAIC) */}
      <section className="nh-section" id="science">
        <NewHorizonsSurfaceVault />
      </section>

      {/* 3B. MISSION PHOTO GALLERY & HISTORIC PHOTOGRAPHY */}
      <section className="nh-section" id="gallery">
        <NewHorizonsPhotoGallery />
      </section>

      {/* 4. SPACECRAFT ARCHITECTURE & SCIENTIFIC PAYLOAD SUITE */}
      <section className="nh-section" id="spacecraft-anatomy">
        <div className="nh-wrap">
          {/* Header */}
          <div className="nh-section-head">
            <div className="nh-badge">
              <span className="nh-dot pulse" />
              <span>{isUk ? "АРХІТЕКТУРА ЗОНДА // РОЗДІЛ 04" : "SPACECRAFT ARCHITECTURE // SECTION 04"}</span>
              <span>•</span>
              <span style={{ color: "var(--gold)" }}>{isUk ? "7 НАУКОВИХ ЕКСПЕРИМЕНТІВ" : "7 SCIENTIFIC INVESTIGATIONS"}</span>
            </div>
            <h2 className="nh-section-title">
              {isUk ? "Анатомія міжзоряного дослідника:" : "Anatomy of an Interstellar Explorer:"} <br />
              <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
                {isUk ? "Прецизійні інструменти у глибокому космосі" : "Precision Instruments Piercing the Deep Void"}
              </span>
            </h2>
            <p className="nh-section-sub">
              {isUk
                ? "Споживаючи всього близько 200 Вт тепла радіоактивного розпаду — менше, ніж пара побутових лампочок — New Horizons несе надкомпактний набір із 7 оптичних, плазмових, радіо- та пилових приладів."
                : "Operating on just ~200 Watts of nuclear decay heat — less than a couple of household lightbulbs — New Horizons carries an ultra-compact suite of 7 optical, plasma, radio, and dust instruments."}
            </p>
          </div>

          {/* Quick Spec Badges */}
          <div className="nh-metric-grid" style={{ marginBottom: 24 }}>
            <div className="nh-metric-card">
              <div className="nh-metric-label">{isUk ? "Суха / стартова маса" : "Dry / Fuel Mass"}</div>
              <div className="nh-metric-val">
                401 / 478 <span>{isUk ? "кг" : "kg"}</span>
              </div>
              <div className="nh-metric-sub">{isUk ? "Гідразин монопаливо" : "Hydrazine Monopropellant"}</div>
            </div>
            <div className="nh-metric-card">
              <div className="nh-metric-label">{isUk ? "Джерело живлення" : "Power Core"}</div>
              <div className="nh-metric-val" style={{ color: "var(--gold)" }}>
                1x GPHS-RTG
              </div>
              <div className="nh-metric-sub">{isUk ? "Pu-238 (9.75 кг)" : "Pu-238 Oxide (9.75 kg)"}</div>
            </div>
            <div className="nh-metric-card">
              <div className="nh-metric-label">{isUk ? "Головна антена" : "Primary Antenna"}</div>
              <div className="nh-metric-val">
                2.1{isUk ? " м " : "m "}<span>{isUk ? "Рефлектор" : "Reflector"}</span>
              </div>
              <div className="nh-metric-sub" style={{ color: "var(--teal)" }}>{isUk ? "X-діапазон DSN" : "X-Band DSN High Gain"}</div>
            </div>
          </div>

          {/* Instrument Selector Tabs */}
          <div className="nh-inst-tabs">
            {Object.entries(instruments).map(([key, inst]) => (
              <button
                key={key}
                type="button"
                className={`nh-inst-btn ${activeInst === key ? "active" : ""}`}
                onClick={() => setActiveInst(key)}
              >
                {inst.acronym} ({inst.typeTag.split(" ")[0]})
              </button>
            ))}
          </div>

          {/* Main Anatomy Inspector Layout */}
          <div className="nh-anatomy-grid">
            {/* Spacecraft Graphic HUD Stage with Hotspots */}
            <div className="nh-spacecraft-stage">
              <div className="nh-grid-lines" style={{ position: "absolute", inset: 0, opacity: 0.2 }} />
              <div className="nh-vessel-halo" style={{ width: 380, height: 380 }} />

              <button
                type="button"
                className="nh-hud-btn"
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  zIndex: 30,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 14px",
                  fontSize: 11,
                  borderRadius: 999,
                  background: "rgba(10, 12, 26, 0.85)",
                  border: "1px solid var(--teal)",
                  color: "var(--teal)",
                  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.6)",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setTarget3DInst(activeInst);
                  setShow3DModal(true);
                }}
              >
                <span>⛶</span>
                <span>{isUk ? "3D-Модель (Fullscreen)" : "3D Model (Fullscreen)"}</span>
              </button>

              <div style={{ position: "relative", width: "100%", maxWidth: 440, margin: "0 auto" }}>
                <img
                  src="/newhorizons/images/spacecraft_schematic.png"
                  alt="New Horizons Spacecraft Schematic"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    filter: "drop-shadow(0 15px 35px rgba(0,0,0,0.7))",
                  }}
                />

                {/* Interactive Hotspot Pins */}
                {Object.entries(instruments).map(([key, inst], idx) => (
                  <div
                    key={key}
                    className="nh-hotspot"
                    style={{ left: inst.pinLeft, top: inst.pinTop }}
                    onClick={() => setActiveInst(key)}
                  >
                    <div
                      className="nh-hotspot-pin"
                      style={{
                        background: activeInst === key ? "var(--gold)" : "var(--nh-accent)",
                        transform: activeInst === key ? "scale(1.3)" : "scale(1)",
                        boxShadow:
                          activeInst === key
                            ? "0 0 16px var(--gold)"
                            : "0 0 10px var(--nh-accent)",
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div className="nh-hotspot-label">
                      <strong style={{ color: activeInst === key ? "var(--gold)" : "var(--nh-accent)" }}>
                        {inst.acronym}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Instrument Telemetry Card */}
            <div className="nh-glass-panel-glow" style={{ padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 10, marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="nh-dot pulse" />
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--nh-accent)", fontSize: 13 }}>
                      {currInstData.acronym}
                    </span>
                    <span style={{ color: "var(--text-dim)", fontSize: 11 }}>/ {currInstData.contractor}</span>
                  </div>
                  <span className="nh-badge" style={{ fontSize: 9, padding: "3px 8px" }}>
                    {currInstData.typeTag}
                  </span>
                </div>

                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, margin: "0 0 10px" }}>
                  {currInstData.fullName}
                </h3>
                <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: "0 0 16px" }}>
                  {currInstData.desc}
                </p>

                {/* Specs Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 0" }}>
                  <div className="nh-metric-card" style={{ padding: 12 }}>
                    <div className="nh-metric-label">{isUk ? "Спектральний діапазон" : "Spectral Band"}</div>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--nh-accent)" }}>
                      {currInstData.band}
                    </strong>
                    <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{currInstData.bandNote}</div>
                  </div>
                  <div className="nh-metric-card" style={{ padding: 12 }}>
                    <div className="nh-metric-label">{isUk ? "Поле зору" : "Field of View"}</div>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
                      {currInstData.fov}
                    </strong>
                    <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{currInstData.fovNote}</div>
                  </div>
                  <div className="nh-metric-card" style={{ padding: 12 }}>
                    <div className="nh-metric-label">{isUk ? "Енергоспоживання" : "Power Draw"}</div>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--gold)" }}>
                      {currInstData.power}
                    </strong>
                    <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 2 }}>{isUk ? "Надефективний" : "Ultra-efficient"}</div>
                  </div>
                  <div className="nh-metric-card" style={{ padding: 12 }}>
                    <div className="nh-metric-label">{isUk ? "Маса приладу" : "Payload Mass"}</div>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
                      {currInstData.mass}
                    </strong>
                    <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{isUk ? "Мала інерція" : "Low inertia"}</div>
                  </div>
                </div>

                {/* Discovery Highlight */}
                <div style={{ background: "rgba(127, 168, 217, 0.08)", border: "1px solid rgba(127, 168, 217, 0.2)", borderRadius: 14, padding: 14, marginTop: 12 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>
                    ✦ {isUk ? "Ключове наукове відкриття" : "Key Scientific Discovery"}
                  </div>
                  <p style={{ fontSize: 11, lineHeight: 1.6, color: "var(--text)", margin: 0 }}>
                    {currInstData.discovery}
                  </p>
                </div>
              </div>

              {/* Live Signal Simulation */}
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", marginBottom: 6 }}>
                  <span style={{ color: "var(--nh-accent)" }}>{isUk ? "ПОТІК ДАНИХ ДАТЧИКІВ" : "SENSOR DATA STREAM"}</span>
                  <span style={{ color: "var(--gold)" }}>{isUk ? "ОЧІКУВАННЯ / ВІДТВОРЕННЯ" : "STANDBY / REPLAY"}</span>
                </div>
                <div className="nh-waveform" style={{ height: 22 }}>
                  {[3, 7, 4, 8, 5, 9, 6, 4, 7, 3, 6, 8, 4, 7, 5, 8, 3].map((h, i) => (
                    <div
                      key={i}
                      className="nh-waveform-bar"
                      style={{ height: `${h * 2.2}px`, animationDelay: `${i * 0.06}s` }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="nh-btn-secondary"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    width: "100%",
                    padding: "10px 16px",
                    marginTop: 16,
                    fontSize: 12,
                    fontFamily: "var(--font-mono)",
                    border: "1px solid rgba(79, 209, 197, 0.4)",
                    color: "var(--teal)",
                    background: "rgba(79, 209, 197, 0.08)",
                    borderRadius: 10,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setTarget3DInst(activeInst);
                    setShow3DModal(true);
                  }}
                >
                  <span>🔍 {isUk ? `Підсвітити ${currInstData.acronym} у 3D-моделі` : `Highlight ${currInstData.acronym} in 3D Model`} ↗</span>
                </button>
              </div>
            </div>
          </div>

          {/* RTG Electrical Power Budget Allocation Bar */}
          <div className="nh-glass-panel" style={{ padding: "22px 26px", marginTop: 28 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="nh-dot gold" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--gold)" }}>
                  {isUk ? "РОЗПОДІЛ ЕЛЕКТРИЧНОЇ ПОТУЖНОСТІ РІТЕГ" : "RTG ELECTRICAL POWER BUDGET ALLOCATION"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                  {isUk ? "• 182.4 Вт загалом" : "• 182.4 Watts Total"}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
                <span style={{ color: "var(--teal)" }}>
                  {isUk ? "+18.9 Вт безпечний резерв" : "+18.9 W Safe Reserve Margin"}
                </span>
              </div>
            </div>

            <div className="nh-power-budget-bar">
              <div style={{ width: "38%", background: "var(--nh-accent)" }} title={isUk ? "Бортова електроніка: 69.3 Вт (38%)" : "Avionics & C&DH: 69.3W (38%)"} />
              <div style={{ width: "24%", background: "var(--teal)" }} title={isUk ? "Зв'язок і DSN: 43.8 Вт (24%)" : "Telecom & DSN: 43.8W (24%)"} />
              <div style={{ width: "16%", background: "var(--gold)" }} title={isUk ? "Наукові прилади: 29.2 Вт (16%)" : "Science Payload: 29.2W (16%)"} />
              <div style={{ width: "12%", background: "#a78bfa" }} title={isUk ? "Обігрівачі: 21.9 Вт (12%)" : "Thermal Heaters: 21.9W (12%)"} />
              <div style={{ width: "10%", background: "#34d399" }} title={isUk ? "Резервний запас: 18.2 Вт (10%)" : "Reserve Margin: 18.2W (10%)"} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, textAlign: "left", fontFamily: "var(--font-mono)", fontSize: 10, marginTop: 8 }}>
              <div className="nh-metric-card" style={{ padding: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{isUk ? "БОРТОВА ЕЛЕКТРОНІКА / ЦПУ" : "AVIONICS / CPU"}</span>
                <strong style={{ color: "var(--nh-accent)", fontSize: 12 }}>69.3 W (38%)</strong>
              </div>
              <div className="nh-metric-card" style={{ padding: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{isUk ? "ЗВ'ЯЗОК / DSN ТЕЛЕКОМ" : "TELECOM / DSN"}</span>
                <strong style={{ color: "var(--teal)", fontSize: 12 }}>43.8 W (24%)</strong>
              </div>
              <div className="nh-metric-card" style={{ padding: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{isUk ? "НАУКОВЕ НАВАНТАЖЕННЯ" : "SCIENCE PAYLOAD"}</span>
                <strong style={{ color: "var(--gold)", fontSize: 12 }}>29.2 W (16%)</strong>
              </div>
              <div className="nh-metric-card" style={{ padding: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{isUk ? "ТЕРМОРЕГУЛЯЦІЯ / ДВИГУНИ" : "THERMAL / PROP"}</span>
                <strong style={{ color: "#a78bfa", fontSize: 12 }}>21.9 W (12%)</strong>
              </div>
              <div className="nh-metric-card" style={{ padding: 8 }}>
                <span style={{ color: "var(--text-dim)", display: "block" }}>{isUk ? "РЕЗЕРВНИЙ ЗАПАС" : "RESERVE MARGIN"}</span>
                <strong style={{ color: "#34d399", fontSize: 12 }}>18.2 W (10%)</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VOICES FROM THE FRONTIER — MISSION NEWS & ARCHIVES */}
      <section className="nh-section" id="news-archive">
        <div className="nh-wrap">
          <div className="nh-section-head">
            <div className="nh-badge nh-badge-gold">
              <span className="nh-dot pulse gold" />
              <span>{isUk ? "АРХІВ МІСІЇ // РОЗДІЛ 05" : "MISSION ARCHIVE // SECTION 05"}</span>
              <span>•</span>
              <span style={{ color: "var(--nh-accent)" }}>{isUk ? "ІСТОРИЧНІ ТЕЛЕТАЙПИ" : "VOYAGE RECORDS"}</span>
            </div>
            <h2 className="nh-section-title">
              {isUk ? "Голоси з рубежу:" : "Voices from the Frontier:"} <br />
              <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
                {isUk ? "Історичні новини та радіоповідомлення" : "Mission News & Historic Transmissions"}
              </span>
            </h2>
            <p className="nh-section-sub">
              {isUk
                ? "Від історичного брифінгу 2015 року після зближення з Плутоном до слабких сигналів несучої частоти, отриманих Deep Space Network на відстані 58 а.о."
                : "From the historic 2015 Pluto encounter briefing to faint carrier signals retrieved by the Deep Space Network at 58 AU — relive the discoveries as they broke to humankind."}
            </p>
          </div>

          {/* Lead Dispatch Feature */}
          <div className="nh-glass-panel-glow" style={{ overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 0, marginBottom: 28 }}>
            <div style={{ position: "relative", minHeight: 340 }}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_PCqYQUF9Y-XBRHkvc57FZxKLnIDL23CY_qUcJcVu5hwdlr2svcsdn8mmJRYHQql_MXycisKt4_ZHwCj0QvRRbgvmfBXDsM3_tVAFlmm7Yh2hT8bTmYaehN1Sc24O9AbtRgHUdK8ytPesPtpo3d90OQMQdzUM8_VbhMbM2HyK1USQx4iuYwVkJLN-j2FLqNvtWvS4QYQMPpe8Vvlxb1-LVxA3yfwYFzlPtmmjMRymDH8buts7u72uXQ"
                alt="NASA New Horizons Press Briefing"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", top: 16, left: 16 }}>
                <span className="nh-badge" style={{ background: "rgba(0,0,0,0.75)" }}>
                  {isUk ? "ІСТОРИЧНИЙ ПРЕС-РЕЛІЗ // JHU-APL // 15 ЛИПНЯ 2015" : "HISTORIC PRESS RELEASE // JHU-APL // JULY 15, 2015"}
                </span>
              </div>
            </div>
            <div style={{ padding: 32, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--teal)", marginBottom: 8 }}>
                  <span>{isUk ? "ТЕРМІНОВА ДЕПЕША #PLUTO-01" : "FLASH DISPATCH #PLUTO-01"}</span>
                  <span>{isUk ? "ТЕЛЕМЕТРІЯ В НОРМІ" : "TELEMETRY NOMINAL"}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, margin: "0 0 12px" }}>
                  {isUk ? "«Апарат у повному порядку»: Центр керування підтвердив успіх прольоту Плутона" : "“We Have A Healthy Spacecraft”: Mission Control Confirms Pluto Flyby Success"}
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--text-dim)", margin: 0 }}>
                  {isUk
                    ? "Після 9.5 років польоту та подорожі довжиною майже 5 мільярдів кілометрів через усю Сонячну систему, станція зв'язку 43 у Канберрі зафіксувала сигнал зонда New Horizons, що підтвердило успішний збір усіх наукових даних у системі Плутона."
                    : "After a 9.5-year, 3-billion-mile journey across the Solar System, the New Horizons probe phone-home signal was locked by Canberra Station 43, confirming all science payloads gathered nominal data through the Pluto system."}
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: "18px 0" }}>
                  <div className="nh-metric-card" style={{ padding: 8 }}>
                    <span style={{ fontSize: 9, color: "var(--text-dim)" }}>{isUk ? "Низхідний канал" : "Downlink"}</span>
                    <strong style={{ display: "block", fontSize: 12 }}>1.024 kbps</strong>
                  </div>
                  <div className="nh-metric-card" style={{ padding: 8 }}>
                    <span style={{ fontSize: 9, color: "var(--text-dim)" }}>{isUk ? "Час сигналу" : "Travel Time"}</span>
                    <strong style={{ display: "block", fontSize: 12, color: "var(--nh-accent)" }}>{isUk ? "4 год 25 хв" : "4h 25m"}</strong>
                  </div>
                  <div className="nh-metric-card" style={{ padding: 8 }}>
                    <span style={{ fontSize: 9, color: "var(--text-dim)" }}>{isUk ? "Помилки бітів" : "Bit Error Rate"}</span>
                    <strong style={{ display: "block", fontSize: 12, color: "var(--teal)" }}>0.0001%</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(232, 185, 77, 0.15)", border: "1px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)", fontWeight: 700, fontSize: 11 }}>
                  PI
                </div>
                <div>
                  <strong style={{ display: "block", fontSize: 12 }}>Dr. Alan Stern</strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? "Науковий керівник місії, SwRI" : "Principal Investigator, SwRI"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Archival Field Dossiers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
            {filteredDispatches.map((d) => (
              <div key={d.title} className="nh-glass-panel" style={{ overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                {d.img && (
                  <div style={{ height: 180, overflow: "hidden" }}>
                    <img src={d.img} alt={d.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ padding: 22, flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", marginBottom: 8 }}>
                      <span>{d.date}</span>
                      <span style={{ color: "var(--teal)" }}>{d.tag}</span>
                    </div>
                    <h4 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, margin: "0 0 8px" }}>
                      {d.title}
                    </h4>
                    <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
                      {d.desc}
                    </p>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                    {d.station}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DSN Terminal Console */}
          <div className="nh-glass-panel" style={{ padding: "20px 24px", marginTop: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 10, marginBottom: 12, fontFamily: "var(--font-mono)", fontSize: 11 }}>
              <span style={{ color: "var(--nh-accent)", fontWeight: 700 }}>{isUk ? "Термінал далекого космосу DSN // Буфер прийому" : "DSN Deep Space Terminal // Downlink Buffer"}</span>
              <span style={{ color: "var(--teal)" }}>{isUk ? "СИНХРОНІЗАЦІЮ ЗАФІКСОВАНО" : "FRAME_SYNC_LOCKED"}</span>
            </div>
            <div style={{ background: "rgba(0, 0, 0, 0.6)", padding: 14, borderRadius: 12, fontFamily: "var(--font-mono)", fontSize: 11, lineHeight: 1.7, color: "var(--text-dim)" }}>
              <div style={{ color: "var(--nh-accent)" }}>[2026-03-29 18:42:01 UTC] CANBERRA_DSS43: ACQUISITION_OF_SIGNAL_NOMINAL · SIG_PWR: -162.4 dBm</div>
              <div>HEX_FRAME_SYNC: 0xEB90 0x1A2F 0x55C3 // SDC_COUNT: 21,498 GRAINS // SWAP_SOLAR_FLUX: 0.0084 p/cm³</div>
              <div style={{ color: "var(--gold)" }}>
                {isUk
                  ? "> ПАКЕТ ДАНИХ LORRI: 4.3 А.О. ЗА АРРОКОТОМ // РОЗШИРЕНА МІСІЯ 2 (ПОШУК ТІЛ КОЙПЕРА) ТРИВАЄ..."
                  : "> LORRI RAW STREAM PACKET: 4.3 AU PAST ARROKOTH // EXTENDED MISSION 2 (KBO SEARCH) IN PROGRESS..."}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 14 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flex: "1 1 280px" }}>
                <input
                  type="text"
                  placeholder={isUk ? "Пошук у архівах місії..." : "Search mission dispatches..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    background: "rgba(14, 16, 34, 0.8)",
                    border: "1px solid var(--border)",
                    borderRadius: 10,
                    padding: "8px 14px",
                    color: "#fff",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    minWidth: 220,
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="nh-btn-secondary"
                    style={{ padding: "6px 10px", fontSize: 10 }}
                    onClick={() => setSearchQuery("")}
                  >
                    ✕
                  </button>
                )}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", gap: 6, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  <span>{isUk ? "Теги:" : "Tags:"}</span>
                  <span className="nh-badge" style={{ padding: "2px 8px" }}>#{isUk ? "СерцеПлутона" : "PlutoHeart"}</span>
                  <span className="nh-badge" style={{ padding: "2px 8px" }}>#{isUk ? "КаньйониХарона" : "CharonCanyons"}</span>
                  <span className="nh-badge" style={{ padding: "2px 8px" }}>#{isUk ? "Аррокот" : "Arrokoth"}</span>
                </div>
                <LocalizedLink
                  to={`news?q=${encodeURIComponent("New Horizons")}`}
                  className="nh-btn-primary"
                  style={{ padding: "8px 16px", fontSize: 11, textDecoration: "none" }}
                >
                  <span>{isUk ? "Всі новини про New Horizons →" : "All New Horizons News →"}</span>
                </LocalizedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SIGNALS FROM THE DEEP — TELEMETRY & MISSION MATERIALS */}
      <section className="nh-section" id="signals-vault">
        <NewHorizonsSignalsVault />
      </section>

      {/* 7. INTERSTELLAR HELIOPAUSE & ETERNAL VOYAGE */}
      <section className="nh-section" id="interstellar-heliopause">
        <div className="nh-wrap">
          <div className="nh-section-head">
            <div className="nh-badge">
              <span className="nh-dot pulse" />
              <span>{isUk ? "МІЖЗОРЯНИЙ РУБІЖ // РОЗДІЛ 07" : "INTERSTELLAR FRONTIER // SECTION 07"}</span>
              <span>•</span>
              <span style={{ color: "var(--gold)" }}>{isUk ? "ПЕРЕТИН ГЕЛІОПАУЗИ" : "HELIOPAUSE CROSSING"}</span>
            </div>
            <h2 className="nh-section-title">
              {isUk ? "У безодню:" : "Into the Abyss:"} <br />
              <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
                {isUk ? "Міжзоряна геліопауза та вічний політ" : "The Interstellar Heliopause & Eternal Voyage"}
              </span>
            </h2>
            <p className="nh-section-sub">
              {isUk
                ? "Слідом за 'Вояджерами' 1 та 2, New Horizons прямує до зовнішньої межі магнітного міхура Сонця. Погляньте на фінальну наукову епоху зонда, графік виснаження ядерного генератора та вічне послання крізь Галактику."
                : "Following in the wake of Voyagers 1 & 2, New Horizons is traversing the outer boundary of the Sun's magnetic sphere. Witness the spacecraft's final scientific epoch, nuclear power decay timeline, and eternal message across the galaxy."}
            </p>
          </div>

          {/* Cinematic Termination Shock Crossing Banner */}
          <div className="nh-interstellar-banner" style={{ marginBottom: 28 }}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyTi7m78asjYImuLobJavo4lDCj5QjO0FjxeMbCjyLa_Wc4MJ2b1y7VqcsR32bd530AEcGaj4AzXT3QLkAH23nia7tCYFkm1CcTz_gIKmQSBJO7zRz38-YHIWyM9VFuhfdm4ktgHewnkcUp_3c1WRaJcDcQbo1biU33JLkbljx7Ef1-YNo9fhh4SCf67kK10a4FwQZgd68pmu5JTZMlWA1JNDfvnuoeqN4JAipnXKXSfb5Wqz2kvJ8Sg"
              alt="Interstellar Heliopause Visualization"
            />
            <div className="nh-interstellar-overlay" />
            <div className="nh-interstellar-content">
              <div className="nh-glass-panel-glow" style={{ padding: 24, maxWidth: 680 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span className="nh-dot teal" />
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: 16 }}>
                    {isUk ? "Перетин міжзоряного порогу" : "Crossing the Interstellar Threshold"}
                  </strong>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--text-dim)", margin: 0 }}>
                  {isUk
                    ? "Коли сонячний вітер сповільнюється з надзвукових швидкостей (400 км/с) до дозвукової турбулентності, New Horizons вимірюватиме густину міжзоряного водню за допомогою інструментів, що на 30 років сучасніші за 'Вояджери'."
                    : "As solar wind decelerates from supersonic speeds (400 km/s) to subsonic turbulence, New Horizons will measure interstellar hydrogen density and magnetic field draping with instruments 30 years more sensitive than the twin Voyagers."}
                </p>
                <div style={{ display: "flex", gap: 16, marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 11 }}>
                  <div>{isUk ? "Швидкість вітру:" : "Solar Wind:"} <strong style={{ color: "var(--nh-accent)" }}>~385 km/s</strong></div>
                  <div>{isUk ? "Водневе світіння:" : "H-Glow:"} <strong style={{ color: "var(--gold)" }}>Alice 121.6 nm</strong></div>
                </div>
              </div>
            </div>
          </div>

          {/* RTG Decay Countdown */}
          <div className="nh-glass-panel" style={{ padding: 26, marginBottom: 28 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gold)", fontWeight: 700, textTransform: "uppercase", marginBottom: 14 }}>
              {isUk ? "Графік ядерного розпаду РІТЕГ (Pu-238) і прогнозований термін служби" : "GPHS-RTG Nuclear Decay & Operational Lifespan Countdown"}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
              <div className="nh-metric-card" style={{ padding: 14 }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block" }}>{isUk ? "2006 Старт" : "2006 Launch"}</span>
                <strong style={{ fontSize: 18, color: "var(--text)" }}>240.0 W</strong>
                <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 4 }}>{isUk ? "Усі прилади активні" : "Full Payload"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 14 }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block" }}>{isUk ? "2015 Плутон" : "2015 Pluto"}</span>
                <strong style={{ fontSize: 18, color: "var(--text)" }}>202.0 W</strong>
                <div style={{ fontSize: 10, color: "var(--nh-accent)", marginTop: 4 }}>{isUk ? "Режим прольоту" : "Flyby Mode"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 14, borderColor: "rgba(127, 168, 217, 0.4)" }}>
                <span style={{ fontSize: 10, color: "var(--nh-accent)", display: "block" }}>{isUk ? "2026 Сьогодення" : "2026 Present"}</span>
                <strong style={{ fontSize: 18, color: "var(--text)" }}>182.4 W</strong>
                <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 4 }}>{isUk ? "Номінальний стан" : "Nominal Health"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 14 }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block" }}>{isUk ? "2030 Пояс Койпера" : "2030 Kuiper"}</span>
                <strong style={{ fontSize: 18, color: "var(--text-dim)" }}>~155.0 W</strong>
                <div style={{ fontSize: 10, color: "var(--gold)", marginTop: 4 }}>{isUk ? "Черговий режим" : "Duty-Cycle"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 14 }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block" }}>{isUk ? "2038 Геліопауза" : "2038 Heliopause"}</span>
                <strong style={{ fontSize: 18, color: "var(--gold)" }}>~120.0 W</strong>
                <div style={{ fontSize: 10, color: "var(--gold)", marginTop: 4 }}>{isUk ? "Режим маяка" : "Beacon Mode"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 14 }}>
                <span style={{ fontSize: 10, color: "var(--text-dim)", display: "block" }}>{isUk ? "2040+ Епілог" : "2040+ Epilogue"}</span>
                <strong style={{ fontSize: 18, color: "var(--text-dim)" }}>&lt;100 W</strong>
                <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 4 }}>{isUk ? "Мовчазний політ" : "Silent Ghost"}</div>
              </div>
            </div>
          </div>

          {/* Interstellar Pioneers Comparison Matrix */}
          <div className="nh-glass-panel" style={{ padding: 26, marginBottom: 28 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--nh-accent)", fontWeight: 700, textTransform: "uppercase", marginBottom: 14 }}>
              {isUk ? "Міжзоряні піонери: п'ять космічних апаратів, що залишають Сонячну систему" : "Interstellar Pioneers: Five Crafts Escaping the Sun"}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              <div className="nh-metric-card" style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                  <strong>PIONEER 10</strong>
                  <span>1972</span>
                </div>
                <div style={{ fontSize: 16, fontFamily: "var(--font-display)", fontWeight: 700, margin: "6px 0 2px" }}>~135 AU</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{isUk ? "Телець (Альдебаран)" : "Taurus (Aldebaran)"}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 8 }}>{isUk ? "Неактивний зонд" : "Inactive Ghost"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                  <strong>PIONEER 11</strong>
                  <span>1973</span>
                </div>
                <div style={{ fontSize: 16, fontFamily: "var(--font-display)", fontWeight: 700, margin: "6px 0 2px" }}>~113 AU</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{isUk ? "Щит" : "Scutum"}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 8 }}>{isUk ? "Неактивний зонд" : "Inactive Ghost"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                  <strong>VOYAGER 1</strong>
                  <span>1977</span>
                </div>
                <div style={{ fontSize: 16, fontFamily: "var(--font-display)", fontWeight: 700, margin: "6px 0 2px", color: "var(--nh-accent)" }}>163.2 AU</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{isUk ? "Змієносець" : "Ophiuchus"}</div>
                <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 8 }}>{isUk ? "Активний міжзоряний" : "Active Interstellar"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                  <strong>VOYAGER 2</strong>
                  <span>1977</span>
                </div>
                <div style={{ fontSize: 16, fontFamily: "var(--font-display)", fontWeight: 700, margin: "6px 0 2px", color: "var(--nh-accent)" }}>136.8 AU</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{isUk ? "Павич" : "Pavo"}</div>
                <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 8 }}>{isUk ? "Активний міжзоряний" : "Active Interstellar"}</div>
              </div>
              <div className="nh-metric-card" style={{ padding: 16, borderColor: "rgba(232, 185, 77, 0.4)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                  <strong style={{ color: "var(--gold)" }}>NEW HORIZONS</strong>
                  <span>2006</span>
                </div>
                <div style={{ fontSize: 16, fontFamily: "var(--font-display)", fontWeight: 700, margin: "6px 0 2px", color: "var(--gold)" }}>58.4 AU</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{isUk ? "Стрілець" : "Sagittarius"}</div>
                <div style={{ fontSize: 10, color: "var(--teal)", marginTop: 8 }}>{isUk ? "Активні дослідження" : "Active Science"}</div>
              </div>
            </div>
          </div>

          {/* Cultural Artifacts & Stern Quote */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
            <div className="nh-glass-panel" style={{ padding: 26 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, margin: "0 0 10px" }}>
                {isUk ? "Історичні артефакти на борту зонда" : "Nine Historic Artifacts Stowed Aboard"}
              </h3>
              <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: "0 0 14px" }}>
                {isUk
                  ? "Після затихання радіопередавача New Horizons дрейфуватиме Галактикою, несучи пам'ятки про людську допитливість."
                  : "Long after its nuclear batteries decay and radio whisper falls silent, New Horizons will drift across the Milky Way carrying a timeless testament to human exploration."}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 11 }}>
                <div className="nh-metric-card" style={{ padding: 10 }}>
                  <strong style={{ color: "var(--gold)", display: "block" }}>{isUk ? "Прах Клайда Томбо" : "Clyde Tombaugh's Ashes"}</strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? "Першовідкривач Плутона (1906–1997)" : "Discoverer of Pluto (1906–1997)"}</span>
                </div>
                <div className="nh-metric-card" style={{ padding: 10 }}>
                  <strong style={{ color: "var(--nh-accent)", display: "block" }}>{isUk ? "CD з 434 738 іменами" : "434,738 Names CD"}</strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? "Імена жителів Землі на диску" : "Names of Earth citizens"}</span>
                </div>
                <div className="nh-metric-card" style={{ padding: 10 }}>
                  <strong style={{ color: "var(--text)", display: "block" }}>{isUk ? "Марка 1991 «Ще не досліджено»" : "1991 'Not Yet Explored'"}</strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? "29¢ Поштова марка США" : "29¢ US Postal Stamp"}</span>
                </div>
                <div className="nh-metric-card" style={{ padding: 10 }}>
                  <strong style={{ color: "var(--text)", display: "block" }}>{isUk ? "Фрагмент SpaceShipOne" : "SpaceShipOne Fragment"}</strong>
                  <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? "Фрагмент першого приватного апарата" : "First private craft composite"}</span>
                </div>
              </div>
            </div>

            <div className="nh-glass-panel-glow" style={{ padding: 26, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--nh-accent)", fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>
                  {isUk ? "Філософія місії // Епілог" : "Mission Philosophy // Epilogue"}
                </div>
                <blockquote style={{ fontSize: 14, lineHeight: 1.7, fontStyle: "italic", borderLeft: "2px solid var(--nh-accent)", paddingLeft: 16, margin: 0, color: "var(--text)" }}>
                  {isUk
                    ? "«Ми завершили первинну розвідку класичної Сонячної системи. New Horizons не просто сфотографував Плутон та Аррокот — він виніс людську допитливість на далекий космічний рубіж. Навіть через мільйони років наш маленький апарат тихо летітиме серед зірок.»"
                    : "“We completed the initial reconnaissance of the classical solar system. New Horizons didn't just photograph Pluto and Arrokoth; it took humanity's curiosity to the cosmic frontier. Millions of years from now, our little craft will still be sailing quietly among the stars.”"}
                </blockquote>
              </div>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong style={{ display: "block", fontSize: 13 }}>Dr. Alan Stern</strong>
                  <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{isUk ? "Головний науковий керівник, New Horizons" : "Principal Investigator, New Horizons"}</span>
                </div>
                <div className="nh-badge" style={{ padding: "4px 10px" }}>NH 2006–2040</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. QUESTIONS & RESEARCH SOURCES */}
      <section className="nh-section" id="questions">
        <div className="nh-wrap">
          <div className="nh-section-head">
            <h2 className="nh-section-title">
              {isUk ? "Часті запитання та наукові деталі" : "Frequently Asked Questions"}
            </h2>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            {faqs.map((faq) => (
              <details key={faq.question} className="nh-faq-card">
                <summary>
                  <span>{faq.question}</span>
                  <span className="nh-faq-toggle">+</span>
                </summary>
                <p>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SOURCES */}
      <section className="nh-section" id="sources">
        <div className="nh-wrap">
          <div className="nh-section-head">
            <div className="nh-badge nh-badge-teal" style={{ marginBottom: 14 }}>
              <span className="nh-dot pulse teal" />
              <span>{isUk ? "ВЕРИФІКОВАНІ ПЕРШОДЖЕРЕЛА ТА АРХІВИ" : "VERIFIED ARCHIVES & PRIMARY SOURCES"}</span>
            </div>
            <h2 className="nh-section-title">
              {isUk ? "Офіційні наукові джерела" : "Authoritative Scientific Sources"}
            </h2>
            <p className="nh-section-sub">
              {isUk
                ? "Усі спостереження, орбітальні розрахунки, фотометрія та фізичні параметри місії New Horizons верифіковані на основі відкритих звітів NASA, досліджень Southwest Research Institute, Лабораторії прикладної фізики JHU та рецензованих публікацій."
                : "All observations, orbital metrics, atmospheric spectra, and planetary data are cross-referenced directly against peer-reviewed literature, NASA repositories, and JHU-APL mission flight records."}
            </p>
          </div>

          {/* Trust / Integrity HUD Strip */}
          <div className="nh-sources-trust-strip">
            <div className="nh-trust-item">
              <span className="nh-trust-icon">🛡️</span>
              <div>
                <div className="nh-trust-label">{isUk ? "Академічна достовірність" : "Peer-Reviewed Integrity"}</div>
                <div className="nh-trust-sub">
                  {isUk
                    ? "Усі наукові дані перевірені науковою радою NASA та рецензовані провідними журналами"
                    : "Calibrated and verified by NASA Science Directorate & Science Journal"}
                </div>
              </div>
            </div>
            <div className="nh-trust-item">
              <span className="nh-trust-icon">🛰️</span>
              <div>
                <div className="nh-trust-label">{isUk ? "Стандарти NASA PDS4 & SPICE" : "PDS4 & SPICE Standards"}</div>
                <div className="nh-trust-sub">
                  {isUk
                    ? "Відкриті калібровані FITS-матриці, спектри та навігаційні кернели NAIF JPL"
                    : "Calibrated open FITS matrices, calibrated spectra & NAIF JPL ephemerides"}
                </div>
              </div>
            </div>
            <div className="nh-trust-item">
              <span className="nh-trust-icon">🌐</span>
              <div>
                <div className="nh-trust-label">{isUk ? "Відкритий доступ (Open Access)" : "Open Access Datasets"}</div>
                <div className="nh-trust-sub">
                  {isUk
                    ? "Вільний міжнародний доступ для астрофізиків, науковців та освітніх установ"
                    : "Unrestricted global access for researchers, educators, and space developers"}
                </div>
              </div>
            </div>
          </div>

          {/* Sources Grid */}
          <div className="nh-sources-grid">
            {SOURCES.map((s) => (
              <div key={s.id || s.url} className="nh-source-card">
                <div>
                  <div className="nh-source-header">
                    <span className="nh-source-org-pill">{s.org}</span>
                    <span className="nh-source-code">{s.code}</span>
                  </div>
                  <div className="nh-source-type">
                    <span className="nh-dot" style={{ width: 5, height: 5 }} />
                    <span>{isUk ? s.badgeUk : s.badgeEn}</span>
                  </div>
                  <h3 className="nh-source-title">
                    {isUk ? s.titleUk : s.titleEn}
                  </h3>
                  <p className="nh-source-desc">
                    {isUk ? s.descUk : s.descEn}
                  </p>
                  <div className="nh-source-tags">
                    {(isUk ? s.tagsUk : s.tagsEn).map((tag, idx) => (
                      <span key={idx} className="nh-source-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="nh-source-footer">
                  <span className="nh-source-standard">{s.standard}</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nh-source-action-btn"
                  >
                    <span>{isUk ? "Першоджерело" : "Access Source"}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation & Back Actions */}
          <div className="nh-sources-actions">
            <LocalizedLink to="missions" className="nh-btn-primary">
              ← {isUk ? "Повернутися до каталогу місій" : "Back to Missions Catalogue"}
            </LocalizedLink>
            <a href="#hero" className="nh-btn-secondary" style={{ padding: "12px 20px" }}>
              ↑ {isUk ? "Вгору до огляду New Horizons" : "Back to Top"}
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen 3D Spacecraft Inspector Modal */}
      {show3DModal && (
        <Suspense fallback={null}>
          <NewHorizonsFullscreen3D
            initialInstrument={target3DInst || activeInst}
            onClose={() => setShow3DModal(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
