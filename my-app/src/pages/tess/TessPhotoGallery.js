import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const GALLERY_ITEMS = [
  {
    id: "toi700",
    src: "/tess/images/toi700.jpg",
    titleUk: "Система TOI-700: Перші Землеподібні Планети у Зоні Життя",
    titleEn: "The TOI-700 System: First Habitable Zone Earth-Sized Worlds",
    category: "exoplanets",
    categoryUk: "Екзопланетні системи",
    categoryEn: "Exoplanet Systems",
    date: "06.01.2020",
    instrument: "Камера 4 (CVZ) / 4× CCID-80",
    distance: "101.4 св. років (Сузір'я Золота Риба)",
    exposure: "Понад 11 місяців безперервної зйомки",
    credit: "NASA's Goddard Space Flight Center",
    descUk:
      "Знаменне відкриття TESS. Навколо спокійного червоного карлика TOI-700 обертаються щонайменше чотири невеликі планети. Планета TOI-700 d (на 14% більша за Землю) та TOI-700 e (95% розміру Землі) знаходяться у зоні придатності до життя, де температура дозволяє існування рідкої води на поверхні.",
    descEn:
      "TESS's landmark discovery of a multi-planet system around M-dwarf TOI-700. Features two Earth-sized worlds in the habitable zone: TOI-700 d (1.14 Earth radii) and TOI-700 e (0.95 Earth radii), where surface water could remain liquid.",
  },
  {
    id: "toi1338",
    src: "/tess/images/toi1338.jpg",
    titleUk: "TOI-1338 b: Перша Циркумбінарна Планета з Двома Сонцями",
    titleEn: "TOI-1338 b: First Circumbinary Planet with Dual Suns",
    category: "exoplanets",
    categoryUk: "Екзопланетні системи",
    categoryEn: "Exoplanet Systems",
    date: "06.01.2020",
    instrument: "Камера 2 & 3 / Фотометрія транзитів",
    distance: "1 300 св. років (Сузір'я Живописець)",
    exposure: "Сектори 1–13 (Первинна місія)",
    credit: "NASA's Goddard Space Flight Center / Chris Smith",
    descUk:
      "Справжній Татуїн із Зоряних Війн. Планета розміром із Нептун обертається навколо двох зір: перша зоря на 10% масивніша за Сонце, а друга — тьмяний червоний карлик. Їхній взаємний орбітальний період складає 15 діб, що робить транзити нерегулярними за часом і тривалістю.",
    descEn:
      "A real-world Tatooine discovered by high-school intern Wolf Cukier. The Neptune-mass world orbits two stars (a 1.12-solar-mass primary and a cool M-dwarf), creating complex transit timing variations across its 95-day orbital period.",
  },
  {
    id: "first_light",
    src: "/tess/images/first_light.jpg",
    titleUk: "Перше Світло TESS: Панорама Південного Неба",
    titleEn: "TESS First Light: Southern Celestial Hemisphere Swath",
    category: "survey",
    categoryUk: "Зоряні огляди",
    categoryEn: "Sky Surveys",
    date: "07.08.2018",
    instrument: "4 Камери TESS (67.1 Megapixels)",
    distance: "Від Сонячної системи до глибин космосу",
    exposure: "30-хвилинні кадри Full Frame Images (FFIs)",
    credit: "NASA / MIT TESS Science Team",
    descUk:
      "Історична перша наукова панорама, створена одночасно чотирма ширококутними камерами TESS. На знімку зафіксовано десятки тисяч зір південної півкулі, яскраві Магелланові Хмари, туманність Тарантул і зоряні скупчення Чумацького Шляху.",
    descEn:
      "TESS's historic first-light science release combining all four cameras. Captured a glittering strip of the southern sky featuring the Large and Small Magellanic Clouds, R Doradus, and hundreds of thousands of target stars.",
  },
  {
    id: "tess_probe",
    src: "/tess/images/tess_probe.jpg",
    titleUk: "Космічний Апарат TESS на Робочій Резонансній Орбіті",
    titleEn: "TESS Spacecraft on Station in P/2 Resonant Orbit",
    category: "spacecraft",
    categoryUk: "Космічний апарат",
    categoryEn: "Spacecraft",
    date: "2018–2026",
    instrument: "Spacecraft Architectural Visualization",
    distance: "373 000 км (Апогей орбіти P/2)",
    exposure: "Орбітальний політ тривалістю 13.7 діб",
    credit: "NASA's Goddard Space Flight Center",
    descUk:
      "3D-візуалізація обсерваторії TESS під час фотометричного сканування. Чотири захищені блендами оптичні камери спрямовані на сектор небесної сфери, а сонячні батареї генерують 400 Вт електроенергії для безперервної наукової роботи.",
    descEn:
      "Detailed architectural visualization showing TESS on station. Illustrates the 4-camera optical cluster, sunshade hoods, dual GaAs solar arrays, and high-gain Ka-band dish.",
  },
  {
    id: "preview",
    src: "/tess/images/preview.jpg",
    titleUk: "Карта Секторів TESS: Повне Картографування Неба",
    titleEn: "TESS Sky Coverage Map: All-Sky Sector Survey",
    category: "survey",
    categoryUk: "Зоряні огляди",
    categoryEn: "Sky Surveys",
    date: "2018–2026",
    instrument: "MIT TESS Operations / STScI",
    distance: "85% площі небесної сфери",
    exposure: "Сектори 1 по 85+ (Первинна та розширена місії)",
    credit: "NASA / MIT / TESS Science Office",
    descUk:
      "Глобальна мозаїка секторів спостереження TESS. Кожен сектор розміром 24°×96° спостерігається протягом 27.4 діб (два 13.7-добові орбітальні оберти). У перші два роки TESS картографував 85% усього неба, а зараз здійснює повторний моніторинг секторів.",
    descEn:
      "All-sky survey map illustrating TESS's 24°×96° observation sectors. Each sector is monitored for 27.4 days across two P/2 orbits, cataloging stellar brightness variations across 85% of the celestial sphere.",
  },
];

export default function TessPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={GALLERY_ITEMS} title={isUk ? "Знімки та відкриття TESS" : "Tess Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
