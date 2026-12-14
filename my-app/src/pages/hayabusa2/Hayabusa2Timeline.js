import { LocalizedMissionTimeline } from "../../components/missions/MissionTimeline";

const HYB2_EVENTS = [
  {
    key: "launch",
    category: "ryugu",
    dateUk: "3 грудня 2014",
    dateEn: "3 Dec 2014",
    typeUk: "СТАРТ ТА ІОННИЙ КРУЇЗ",
    typeEn: "LIFTOFF & ION CRUISE",
    titleUk: "Запуск ракети H-IIA 202 з космодрому Танеґасіма",
    titleEn: "H-IIA 202 Launch from Tanegashima Space Center",
    descUk:
      "Ракета-носій H-IIA 202 успішно вивела 609-кілограмовий міжпланетний зонд Hayabusa2 разом із чотирма посадковими апаратами та вибуховим імпактором SCI на відлітну траєкторію до вуглецевого астероїда C-типу (162173) Рюґу.",
    descEn:
      "An H-IIA 202 rocket launched the 609 kg Hayabusa2 spacecraft carrying four surface hoppers and the SCI explosive impactor toward primitive C-type asteroid (162173) Ryugu.",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", valUk: "H-IIA 202 (Танеґасіма)", valEn: "H-IIA 202 (Tanegashima)" },
      { labelUk: "Стартова маса", labelEn: "Launch Mass", valUk: "609 кг (66 кг ксенону)", valEn: "609 kg (66 kg Xenon)" },
      { labelUk: "Маршова тяга", labelEn: "Cruise Propulsion", valUk: "4 іонні двигуни μ10", valEn: "4 × μ10 Ion Thrusters" },
    ],
  },
  {
    key: "arrival",
    category: "ryugu",
    dateUk: "27 червня 2018",
    dateEn: "27 Jun 2018",
    typeUk: "ПРИБУТТЯ ТА КАРТУВАННЯ",
    typeEn: "RENDEZVOUS & BOX-A LOCK",
    titleUk: "Рандеву з астероїдом (162173) Рюґу на висоті 20 км",
    titleEn: "Arrival at (162173) Ryugu & 20 km Home Position",
    descUk:
      "Зонд завис у точці Box-A на відстані 20 км від Рюґу. Камери ONC-T та спектрометр NIRS3 виявили ромбоподібне тіло («дзиґу») діаметром 900 м із наднизьким альбедо (4.5%) і повсюдними гідратованими мінералами (2.72 мкм –OH).",
    descEn:
      "Hayabusa2 established station-keeping at the 20 km Box-A Home Position. ONC-T and NIRS3 revealed a 900 m spinning-top rubble pile with 4.5% albedo and ubiquitous 2.72 µm hydroxyl minerals.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Діаметр Рюґу", labelEn: "Ryugu Diameter", valUk: "896 ± 4 м (C-тип)", valEn: "896 ± 4 m (Cb-type)" },
      { labelUk: "Густина породи", labelEn: "Bulk Density", valUk: "1.19 г/см³ (>50% пористість)", valEn: "1.19 g/cm³ (>50% porosity)" },
      { labelUk: "Період обертання", labelEn: "Rotation Period", valUk: "7.63 години", valEn: "7.63 hours" },
    ],
  },
  {
    key: "rovers_deploy",
    category: "ryugu",
    dateUk: "21 вер – 3 жов 2018",
    dateEn: "21 Sep – 3 Oct 2018",
    typeUk: "МІКРОГРАВІТАЦІЙНИЙ ДЕСАНТ",
    typeEn: "SURFACE HOPPER DEPLOYMENT",
    titleUk: "Висадка роверів MINERVA-II1 (A/B) та європейського модуля MASCOT",
    titleEn: "Touchdown of MINERVA-II1 Hopping Rovers & DLR/CNES MASCOT",
    descUk:
      "Два японські ровери HIBUKI та TOUHOU здійснили перші в історії стрибкові переміщення поверхнею астероїда, а 9.6-кілограмовий модуль MASCOT провів 17 годин контактної ІЧ-мікроскопії MicrOmega та магнітометрії.",
    descEn:
      "Twin MINERVA-II1 rovers achieved history's first mobile surface exploration on an asteroid via internal flywheel hops, followed by the 9.6 kg MASCOT lander operating for 17 hours.",
    color: "#FCD34D",
    metrics: [
      { labelUk: "Висаджено апаратів", labelEn: "Deployed Probes", valUk: "MINERVA-II1A, II1B, MASCOT", valEn: "MINERVA-II1A, II1B, MASCOT" },
      { labelUk: "Висота стрибків", labelEn: "Hop Trajectory", valUk: "До 15 м (15 хв у польоті)", valEn: "Up to 15 m (15 min flight)" },
      { labelUk: "Знімків поверхні", labelEn: "Surface Imagery", valUk: "600+ макрокадрів валунів", valEn: "600+ close-up boulder frames" },
    ],
  },
  {
    key: "td1",
    category: "ryugu",
    dateUk: "21 лютого 2019",
    dateEn: "21 Feb 2019",
    typeUk: "ПЕРШИЙ ВІДБІР ҐРУНТУ",
    typeEn: "FIRST TOUCHDOWN (TD1)",
    titleUk: "Перша посадка TD1 та постріл танталової кулі в камеру А",
    titleEn: "First Touchdown (TD1) & Surface Regolith Collection",
    descUk:
      "Орієнтуючись на попередньо скинутий світловідбивний маркер (Target Marker), зонд опустився на 6-метрову ділянку L08-E1 між валунами, торкнувся поверхні рогом SAM і вистрілив 5-грамовою кулею з танталу зі швидкістю 300 м/с.",
    descEn:
      "Guided autonomously by a reflective Target Marker, Hayabusa2 descended into the 6-meter boulder-free zone L08-E1, firing a 5 g tantalum projectile at 300 m/s to capture surface grains in Chamber A.",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Майданчик посадки", labelEn: "Landing Site", valUk: "L08-E1 (похибка 1.0 м)", valEn: "L08-E1 (1.0 m accuracy)" },
      { labelUk: "Швидкість кулі", labelEn: "Tantalum Bullet", valUk: "300 м/с (5 г Ta)", valEn: "300 m/s (5 g Ta)" },
      { labelUk: "Контейнер", labelEn: "Sample Chamber", valUk: "Камера A (~1.8 г реголіту)", valEn: "Chamber A (~1.8 g regolith)" },
    ],
  },
  {
    key: "sci_impact",
    category: "ryugu",
    dateUk: "5 квітня 2019",
    dateEn: "5 Apr 2019",
    typeUk: "КІНЕТИЧНИЙ ВИБУХ SCI",
    typeEn: "ARTIFICIAL CRATER EXPERIMENT",
    titleUk: "Удар снаряда SCI (2 км/с) та утворення 14.5-м кратера",
    titleEn: "SCI Kinetic Impactor Excavates 14.5 m Artificial Crater",
    descUk:
      "Відділений модуль SCI підірвав 4.5 кг вибухівки HMX, розігнавши 2.5-кілограмове мідне ядро до 2 000 м/с. Автономна камера DCAM3 зафіксувала викид шлейфу породи та народження штучного кратера Omusubi-Kororin.",
    descEn:
      "The Small Carry-on Impactor detonated 4.5 kg of HMX propellant, firing a 2.5 kg copper liner into Ryugu at 2,000 m/s while deployable camera DCAM3 photographed the ejecta curtain.",
    color: "#F43F5E",
    metrics: [
      { labelUk: "Снаряд SCI", labelEn: "Copper Liner", valUk: "2.5 кг Cu @ 2 000 м/с", valEn: "2.5 kg Cu @ 2,000 m/s" },
      { labelUk: "Діаметр кратера", labelEn: "Crater Diameter", valUk: "14.5 м (глибина 2.3 м)", valEn: "14.5 m (2.3 m depth)" },
      { labelUk: "Відеоспостереження", labelEn: "Autonomous Camera", valUk: "Субсупутник DCAM3", valEn: "DCAM3 Sub-Satellite" },
    ],
  },
  {
    key: "pptd",
    category: "ryugu",
    dateUk: "11 липня 2019",
    dateEn: "11 Jul 2019",
    typeUk: "ДРУГИЙ ВІДБІР ІЗ НАДР",
    typeEn: "SUBSURFACE TOUCHDOWN (PPTD)",
    titleUk: "Друге торкання PPTD біля кратера SCI: 3.6 г глибинних порід",
    titleEn: "Pinpoint Subsurface Touchdown (PPTD) Near SCI Crater",
    descUk:
      "Ювелірна посадка на майданчик C01-Cb лише за 20 метрів від центру штучного кратера SCI з точністю 60 сантиметрів. У камеру C зібрано незайману підповерхневу речовину, захищену від сонячної радіації мільярди років.",
    descEn:
      "Pinpoint touchdown at site C01-Cb just 20 meters from the artificial crater center with 60 cm precision, capturing pristine unweathered subsurface material in Chamber C.",
    color: "#10B981",
    metrics: [
      { labelUk: "Точність наведення", labelEn: "Pinpoint Precision", valUk: "0.6 м від мішені", valEn: "0.6 m from target" },
      { labelUk: "Глибина породи", labelEn: "Excavation Depth", valUk: "> 1 м під поверхнею", valEn: "> 1 m subsurface ejecta" },
      { labelUk: "Зібрано в Камеру С", labelEn: "Chamber C Yield", valUk: "~3.6 г крупних зерен (до 1 см)", valEn: "~3.6 g pebbles (up to 1 cm)" },
    ],
  },
  {
    key: "earth_return",
    category: "science",
    dateUk: "6 грудня 2020",
    dateEn: "6 Dec 2020",
    typeUk: "ПОВЕРНЕННЯ НА ЗЕМЛЮ",
    typeEn: "WOOMERA CAPSULE RECOVERY",
    titleUk: "Приземлення капсули у Вумері (Австралія): 5.424 грама Рюґу",
    titleEn: "Sample Capsule Touchdown in Woomera: 5.424 g Recovered",
    descUk:
      "Відділена на висоті 220 000 км капсула діаметром 40 см витримала нагрів 3 000 °C при вході в атмосферу на швидкості 12 км/с і приземлилася на парашуті в Австралії, доставивши 5.424 г твердих зразків і первинний позаземний газ.",
    descEn:
      "Released 220,000 km from Earth, the 40 cm heat-shielded capsule survived 3,000 °C atmospheric entry at 12 km/s and parachuted into Woomera, delivering 5.424 g of solids and primordial gas.",
    color: "#FCD34D",
    metrics: [
      { labelUk: "Доставлена маса", labelEn: "Total Sample Mass", valUk: "5.424 г (у 54 рази більше норми)", valEn: "5.424 g (54× requirement)" },
      { labelUk: "Швидкість входу", labelEn: "Entry Velocity", valUk: "12.0 км/с (3 000 °C)", valEn: "12.0 km/s (3,000 °C)" },
      { labelUk: "Центр курації", labelEn: "Curation Facility", valUk: "JAXA ESCuC (Саґаміхара)", valEn: "JAXA ESCuC (Sagamihara)" },
    ],
  },
  {
    key: "uracil_amino",
    category: "science",
    dateUk: "2022–2023",
    dateEn: "2022–2023",
    typeUk: "БІОХІМІЧНА СЕНСАЦІЯ",
    typeEn: "PREBIOTIC CHEMISTRY DISCOVERY",
    titleUk: "Відкриття урацилу (РНК), вітаміну B3 та 20+ амінокислот",
    titleEn: "Discovery of RNA Uracil, Vitamin B3 & 20+ Amino Acids",
    descUk:
      "Лабораторний аналіз показав, що речовина Рюґу є найчистішим у Сонячній системі хондритом типу CI і містить гліцин, аланін, урацил (азотисту основу РНК), ніацин (вітамін B3) та краплі стародавньої карбонатної води.",
    descEn:
      "Cleanroom mass spectrometry revealed Ryugu matches pristine CI carbonaceous chondrites, rich in 20+ amino acids, RNA nucleobase uracil, vitamin B3 (niacin), and fluid water inclusions.",
    color: "#10B981",
    metrics: [
      { labelUk: "Амінокислоти", labelEn: "Amino Acids", valUk: "20+ типів (гліцин, аланін)", valEn: "20+ species (glycine, alanine)" },
      { labelUk: "Основи нуклеїнових кислот", labelEn: "Nucleobases", valUk: "Урацил (РНК) + Вітамін B3", valEn: "Uracil (RNA) + Vitamin B3" },
      { labelUk: "Публікації", labelEn: "Landmark Journals", valUk: "Science & Nature Comm.", valEn: "Science & Nature Comm." },
    ],
  },
  {
    key: "extended_shin",
    category: "extended",
    dateUk: "2026–2028",
    dateEn: "2026–2028",
    typeUk: "РОЗШИРЕНА МІСІЯ #SHIN",
    typeEn: "HAYABUSA2# EXTENDED MISSION",
    titleUk: "Проліт Торіфуне й оновлення програми польоту",
    titleEn: "Torifune flyby and revised flight plan",
    descUk:
      "5 липня 2026 року зонд пролетів приблизно за 400 м над поверхнею Торіфуне зі швидкістю 5,3 км/с. 17 листопада JAXA оголосила нову ціль: проліт 2015 BM510 у квітні 2028 року.",
    descEn:
      "On 5 July 2026, Hayabusa2 passed about 400 m above Torifune at 5.3 km/s. On 17 November, JAXA announced the revised target: a flyby of 2015 BM510 in April 2028.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Проліт Торіфуне", labelEn: "Torifune Flyby", valUk: "5 липня 2026 (дистанція 400 м)", valEn: "5 Jul 2026 (400 m altitude)" },
      { labelUk: "Ціль 2028 року", labelEn: "2028 target", valUk: "2015 BM510", valEn: "2015 BM510" },
      { labelUk: "Обертання 2015 BM510", labelEn: "Target Spin Rate", valUk: "1 оберт приблизно за 49 хв", valEn: "About 49 min per rotation" },
    ],
  },
];

const filters = [["ryugu", "Рюґу", "Ryugu"], ["science", "Наука", "Science"], ["extended", "Розширена місія", "Extended mission"]];

export default function Hayabusa2Timeline({ isUk }) {
  return <>

    <LocalizedMissionTimeline isUk={isUk} entries={HYB2_EVENTS} filters={filters}
      title={isUk ? "Хронологія Hayabusa2" : "Hayabusa2 mission timeline"} />
  </>;
}
