import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const GALLERY_ITEMS = [
  {
    id: "bullet_cluster",
    src: "/chandra/images/bullet_cluster.jpg",
    titleUk: "Скупчення Куля (1E 0657-56): Доказ Темної Матерії",
    titleEn: "The Bullet Cluster (1E 0657-56): Direct Proof of Dark Matter",
    category: "dark_matter",
    categoryUk: "Темна матерія",
    categoryEn: "Dark Matter",
    date: "21.08.2006",
    instrument: "ACIS-I (0.5 - 7.0 keV)",
    distance: "3.7 млрд св. років (z = 0.296)",
    exposure: "500.0 кс (~140 годин)",
    credit: "NASA / CXC / CfA / M. Markevitch et al. / STScI",
    descUk:
      "Найважливіше відкриття сучасної космології. Зіткнення двох скупчень галактик зі швидкістю понад 4 500 км/с. Звичайний міжгалактичний газ (рожевий) загальмувався електромагнітним тертям і залишився в центрі. Натомість основна гравітаційна маса (блакитна, виміряна лінзуванням Габбла) пронизала зону зіткнення без жодного тертя — перше пряме емпіричне підтвердження існування темної матерії.",
    descEn:
      "One of the landmark discoveries in astrophysical history. A cosmic collision of two galaxy clusters at 4,500 km/s. The normal hot gas (pink X-ray plasma detected by Chandra) was decelerated by ram pressure drag, while the gravitational mass (blue, mapped by weak gravitational lensing) passed straight through without friction, proving dark matter's physical reality beyond modified gravity.",
  },
  {
    id: "cassiopeia",
    src: "/chandra/images/cassiopeia.jpg",
    titleUk: "Кассіопея A: Перше Світло та Нейтронна Зоря",
    titleEn: "Cassiopeia A: First Light & Central Neutron Star",
    category: "supernova",
    categoryUk: "Залишок наднової",
    categoryEn: "Supernova Remnant",
    date: "19.08.1999",
    instrument: "ACIS-S (0.3 - 10.0 keV)",
    distance: "11 000 св. років",
    exposure: "1.0 Мс (~280 годин)",
    credit: "NASA / CXC / SAO / D. Patnaude et al.",
    descUk:
      "Історичний перший знімок обсерваторії Chandra. Залишок вибуху масивної зорі, спалах якої досяг Землі близько 1680 року. Chandra вперше виявила у самому центрі туманності самотню надщільну нейтронну зорю (вуглецеву атмосферу) та створила детальну тривимірну карту викинутого кремнію (червоний), сірки (жовтий), кальцію (зелений) та заліза (синій).",
    descEn:
      "Chandra's historic 'First Light' masterpiece. A remnant of a massive stellar explosion that occurred ~340 years ago. Chandra definitively pinpointed the long-sought central compact object (a carbon-atmosphere neutron star) and mapped nucleosynthetic blast waves of forged silicon (red), sulfur (yellow), calcium (green), and iron (blue).",
  },
  {
    id: "crab",
    src: "/chandra/images/crab.jpg",
    titleUk: "Крабоподібна Туманність: Пульсарний Вітер і Релятивістські Джети",
    titleEn: "The Crab Nebula: Pulsar Wind & Relativistic Jets",
    category: "pulsar",
    categoryUk: "Пульсари та чорні діри",
    categoryEn: "Pulsars & Black Holes",
    date: "28.09.1999",
    instrument: "ACIS & HRC-I (0.2 - 8.0 keV)",
    distance: "6 500 св. років",
    exposure: "250.0 кс",
    credit: "NASA / CXC / SAO / J. Hester et al.",
    descUk:
      "Серцевину Крабоподібної туманності живить мілісекундний пульсар — нейтронна зоря розміром з місто, що обертається 30 разів на секунду. Знімки Chandra показали концентричні кільця високоенергетичних релятивістських частинок і потужні полярні джети з електронів та позитронів, що рухаються зі швидкістю, близькою до світлової.",
    descEn:
      "Powered by a neutron star city-sized core spinning 30 times a second. Chandra observations revealed dynamic concentric rings of ultra-relativistic matter squeezed by intense magnetic fields, paired with 1-light-year long polar jets ejecting electrons and positrons at near-light speeds.",
  },
  {
    id: "chandra_probe",
    src: "/chandra/images/chandra_probe.jpg",
    titleUk: "Обсерваторія Chandra на Високоеліптичній Орбіті",
    titleEn: "Chandra X-ray Observatory in High-Earth Orbit",
    category: "spacecraft",
    categoryUk: "Космічний апарат",
    categoryEn: "Spacecraft",
    date: "1999–2026",
    instrument: "Spacecraft Rendering / CAD Model",
    distance: "139 000 км (Апогей)",
    exposure: "HEO 64.2 hr Orbit",
    credit: "NASA / Marshall Space Flight Center / CXC",
    descUk:
      "Візуалізація 13.8-метрового космічного апарата на робочій орбіті. Видно сріблястий блендувальний конус дзеркал Вольтера, золоту термоізоляцію MLI корпусу, дві розгорнуті сонячні панелі та систему зв'язку S-діапазону, що забезпечує неперервну трансляцію відкриттів на Землю.",
    descEn:
      "Architectural visualization of the 13.8-meter telescope on station. Highlights the sunshade door, Wolter-I mirror barrel, multi-layer gold thermal insulation blankets, dual photovoltaic wings, and high-gain communication arrays linked with NASA's Deep Space Network.",
  },
  {
    id: "spacecraft",
    src: "/chandra/images/spacecraft.jpg",
    titleUk: "Інженерна Збірка та Юстування Оптики Chandra",
    titleEn: "Chandra Integration & Mirror Cleanroom Precision",
    category: "spacecraft",
    categoryUk: "Космічний апарат",
    categoryEn: "Spacecraft",
    date: "04.03.1998",
    instrument: "Cleanroom Photography Class 100",
    distance: "TRW Redondo Beach, CA",
    exposure: "Pre-flight Verification",
    credit: "NASA / TRW / Northrop Grumman",
    descUk:
      "Монтаж найскладнішої в історії науки дзеркальної системи HRMA у надчистій кімнаті класу 100. 4 пари дзеркал Zerodur вирівняні з мікрорадіанною точністю для забезпечення фокусної відстані рівно 10.05 метра без деформацій під час старту на Space Shuttle Columbia.",
    descEn:
      "Cleanroom integration of the High Resolution Mirror Assembly (HRMA) at TRW Space & Defense. The four Zerodur paraboloid-hyperboloid shells were aligned to sub-micron tolerances, surviving the intense vibrational launch stresses aboard Space Shuttle Columbia STS-93.",
  },
  {
    id: "preview",
    src: "/chandra/images/preview.jpg",
    titleUk: "Глибоке Рентгенівське Поле: Тисячі Чорних Дір",
    titleEn: "Chandra Deep Field: Thousands of Growing Black Holes",
    category: "pulsar",
    categoryUk: "Пульсари та чорні діри",
    categoryEn: "Pulsars & Black Holes",
    date: "05.01.2017",
    instrument: "ACIS-I (7 Megaseconds Exposure)",
    distance: "До 12.5 млрд св. років",
    exposure: "7.0 Мс (~7 Мільйонів секунд)",
    credit: "NASA / CXC / Penn State / W.N. Brandt et al.",
    descUk:
      "Найглибший рентгенівський знімок в історії астрономії: експозиція тривала понад 102 доби сумарного спостереження. Майже кожна цятка на знімку — це надмасивна чорна діра в центрі далекої молодої галактики, що поглинає мільярди тонн газу на світанку формування Всесвіту.",
    descEn:
      "The deepest X-ray image ever captured, totaling 7 million seconds (~102 days) of exposure time. Virtually every dot represents an actively feeding supermassive black hole at the center of an infant galaxy up to 12.5 billion light-years distant.",
  },
];

export default function ChandraPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={GALLERY_ITEMS} title={isUk ? "Рентгенівський Всесвіт Chandra" : "Chandra Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
