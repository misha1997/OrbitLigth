import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const getGalleryItems = (isUk) => [
  {
    id: "corona",
    category: "mission",
    image: "/parker/images/parker_corona_hd.jpg",
    title: isUk ? "Зонд Parker занурюється у сонячну корону" : "Parker Plunging into the Solar Corona",
    instrument: "WISPR / SWEAP / FIELDS",
    date: isUk ? "28 квітня 2021" : "April 28, 2021",
    year: "2021",
    credit: "NASA / Johns Hopkins APL / Steve Gribben",
    desc: isUk
      ? "Художня візуалізація першого в історії прориву крізь критичну поверхню Альфвена на відстані 18.8 радіусів Сонця. Апарат увійшов у намагнічену корону із температурами понад 1 000 000 °C, де сонячний вітер ще не відірвався від гравітації зірки."
      : "Visual representation of humankind's first direct transit beneath the Alfvén critical surface at 18.8 solar radii. The probe immersed directly into the million-degree magnetized corona where solar wind plasma remains magnetically bound to the Sun.",
    detail: "18.8 R☉ (13.0M km)",
    tag: isUk ? "ПРОРИВ В АТМОСФЕРУ СОНЦЯ" : "TOUCHING THE SUN",
  },
  {
    id: "heat-shield",
    category: "tech",
    image: "/parker/images/heat_shield.jpg",
    title: isUk ? "Монтаж 11.4-см теплового щита TPS" : "11.4 cm TPS Heat Shield Installation",
    instrument: "Thermal Protection System (TPS)",
    date: isUk ? "21 вересня 2017" : "September 21, 2017",
    year: "2017",
    credit: "NASA / Johns Hopkins APL / Ed Whitman",
    desc: isUk
      ? "Інженери APL та NASA закріплюють 2.4-метровий вуглецево-композитний теплозахисний щит (TPS) вагою лише 73 кг. Щит складається з армованої вуглецевої піни між шарами композиту та витримує нагрівання до 1370 °C, підтримуючи за собою температуру +30 °C."
      : "APL and NASA technicians mount the 2.4-meter carbon-composite Thermal Protection System (TPS) weighing only 73 kg. Built from 11.4 cm thick carbon foam core sandwiched between carbon-carbon sheets, withstanding 1,370 °C while avionics stay at +30 °C.",
    detail: "1,370 °C → +30 °C",
    tag: isUk ? "ТЕРМОЗАХИСТ" : "THERMAL SHIELD",
  },
  {
    id: "launch",
    category: "launch",
    image: "/parker/images/launch.jpg",
    title: isUk ? "Нічний старт ракети Delta IV Heavy" : "Delta IV Heavy Night Liftoff",
    instrument: "ULA Delta IV Heavy + Star 48BV",
    date: isUk ? "12 серпня 2018" : "August 12, 2018",
    year: "2018",
    credit: "NASA / Bill Ingalls",
    desc: isUk
      ? "Величний нічний запуск надважкої триблочної ракети Delta IV Heavy зі стартового комплексу 37 на мисі Канаверал. Завдяки третьому твердопаливному ступеню Star 48BV зонд отримав колосальну характеристичну енергію C3 = 154 км²/с² для прямих прольотів до Венери."
      : "Dramatic nighttime launch of the massive triple-core Delta IV Heavy from Space Launch Complex 37 at Cape Canaveral. Assisted by a Star 48BV solid upper stage, Parker achieved unprecedented C3 escape energy of 154 km²/s² directly toward Venus.",
    detail: "C3 = 154 км²/с²",
    tag: isUk ? "СТАРТ МІСІЇ" : "LAUNCH MILESTONE",
  },
  {
    id: "encapsulation",
    category: "tech",
    image: "/parker/images/encapsulation.jpg",
    title: isUk ? "Інкапсуляція зонда в головний обтічник" : "Payload Fairing Encapsulation",
    instrument: "Astrotech Space Operations Facility",
    date: isUk ? "17 липня 2018" : "July 17, 2018",
    year: "2018",
    credit: "NASA / Johns Hopkins APL",
    desc: isUk
      ? "Космічний апарат Parker Solar Probe закривають усередину захисного аеродинамічного обтічника ракети-носія перед транспортуванням на стартовий майданчик. На передньому плані видно білу керамічну поверхню теплового щита TPS з оксиду алюмінію."
      : "Parker Solar Probe enclosed within the aerodynamic composite payload fairing at the Astrotech facility in Titusville before pad transport. The pristine white alumina ceramic facecoat of the TPS heat shield is clearly visible.",
    detail: "Чиста кімната KSC",
    tag: isUk ? "ПІДГОТОВКА ДО СТАРТУ" : "INTEGRATION",
  },
  {
    id: "antenna",
    category: "tech",
    image: "/parker/images/antenna_deployment.jpg",
    title: isUk ? "Розгортання антени зв'язку високого підсилення" : "High-Gain Antenna Articulation Tests",
    instrument: "HGA Ka/X-Band Deep Space Dish",
    date: isUk ? "15 листопада 2017" : "November 15, 2017",
    year: "2017",
    credit: "Johns Hopkins University Applied Physics Laboratory",
    desc: isUk
      ? "Випробування механізму повороту параболічної антени високого підсилення у вібраційному корпусі APL. Антена автоматично ховається за тепловий екран під час перигелію і повертається до Землі після виходу із сонячного пекла для скидання терабайтів даних."
      : "Articulation and vibration testing of the steerable high-gain reflector antenna dish at the APL acoustic facility. The antenna retracts behind the shadow of the heat shield during blistering perihelion and re-points to Earth during cool cruise.",
    detail: "Канал зв'язку Ka/X",
    tag: isUk ? "РАДІОЗВ'ЯЗОК DSN" : "DSN TELECOMM",
  },
  {
    id: "lift-mate",
    category: "launch",
    image: "/parker/images/lift_and_mate.jpg",
    title: isUk ? "Стикування зі ступенем Star 48BV" : "Mating with Star 48BV Solid Motor",
    instrument: "Payload Processing Facility",
    date: isUk ? "25 червня 2018" : "June 25, 2018",
    year: "2018",
    credit: "NASA / Johns Hopkins APL",
    desc: isUk
      ? "Підйом та прецизійне стикування зонда з розгінним твердопаливним блоком Star 48BV. Цей ступінь забезпечив додаткову дельту швидкості, необхідну для подолання орбітального моменту обертання Землі й спрямування апарата у внутрішню Сонячну систему."
      : "Precision crane lift and mechanical mating of Parker Solar Probe atop the Star 48BV solid motor. This stage delivered the decisive delta-v required to strip away Earth's 30 km/s orbital momentum and fling the probe toward the Sun.",
    detail: "Delta-V Boost",
    tag: isUk ? "РОЗГІННИЙ БЛОК" : "ROCKET MATING",
  },
];

export default function ParkerPhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  return <MissionGallery
    title={isUk ? "Фотоархів Parker Solar Probe" : "Parker Solar Probe Photo Archive"}
    description={isUk ? "Знімки NASA та Johns Hopkins APL від підготовки теплозахисного щита й запуску Delta IV Heavy до досліджень сонячної корони." : "NASA and Johns Hopkins APL images from preparing the heat shield and launching on Delta IV Heavy to exploring the solar corona."}
    labels={{ source: isUk ? "Оригінал" : "Full resolution" }}
    categories={[
      { id: "mission", label: isUk ? "Корона та політ" : "Corona & Flight" },
      { id: "tech", label: isUk ? "Технології та щит" : "Technology & Shield" },
      { id: "launch", label: isUk ? "Пуск та ракета" : "Launch & Rocket" },
    ]}
    items={getGalleryItems(isUk).map(item => ({
      ...item, source: item.image,
      details: [
        { label: isUk ? "Прилад" : "Instrument", value: item.instrument },
        { label: isUk ? "Параметр" : "Key metric", value: item.detail },
      ].filter(detail => detail.value),
    }))} />;
}
