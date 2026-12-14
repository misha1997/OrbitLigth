import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const getGalleryItems = (isUk) => [
  {
    id: "pluto",
    category: "pluto",
    image: "/newhorizons/images/pluto.jpg",
    title: isUk ? "Серце Плутона: Рівнина Супутника" : "Pluto's Heart: Sputnik Planitia",
    instrument: "LORRI / Ralph MVIC",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Знаменита глобальна кольорова мозаїка Плутона, отримана під час історичного зближення на відстані 12 500 км. Чітко видно велетенський льодовик у формі серця (Tombaugh Regio), активні конвекційні полігони азотного льоду та темні височини плями Ктулху вздовж екватора."
      : "Iconic high-resolution global true-color mosaic of Pluto taken at 12,500 km closest approach. It reveals the heart-shaped Tombaugh Regio, actively turning nitrogen-ice polygon convection cells in Sputnik Planitia, and equatorial tholin-rich highlands of Cthulhu Macula.",
    resolution: "400 м/піксель",
    distance: "12,500 км",
  },
  {
    id: "charon",
    category: "pluto",
    image: "/newhorizons/images/charon.jpg",
    title: isUk ? "Харон: Каньйони Сереніті та Мордор" : "Charon: Serenity Chasma & Mordor",
    instrument: "LORRI / Ralph MVIC",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Найбільший супутник Плутона здивував вчених драматичним тектонічним розломом Serenity Chasma глибиною до 9 км (у чотири рази глибшим за Великий Каньйон), рівнинами Вулкана та характерною червонувато-бурою полярною шапкою Mordor Macula з осілих толінів."
      : "Pluto’s giant moon captured in stunning detail. Displays the dramatic Serenity Chasma tectonic canyon system plunging up to 9 km deep (4× deeper than the Grand Canyon), Vulcan Planitia plains, and the striking reddish-brown Mordor Macula tholin deposit.",
    resolution: "830 м/піксель",
    distance: "29,000 км",
  },
  {
    id: "haze",
    category: "pluto",
    image: "/newhorizons/images/pluto_haze.jpg",
    title: isUk ? "Блакитний атмосферний серпанок" : "Pluto's Atmospheric Blue Haze",
    instrument: "Ralph MVIC / Alice UV",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Знімок Плутона у контровому світлі Сонця через 15 хвилин після максимального зближення. Сонячні промені підсвічують понад 20 окремих дискретних шарів фотохімічного серпанку, що підіймаються на висоту понад 200 км і розсіюють синє світло подібно до земного неба."
      : "Backlit crescent of Pluto captured 15 minutes after closest approach as New Horizons looked back toward the Sun. Unveils more than 20 distinct, horizontal photochemical haze layers stretching over 200 km high, scattering sunlight with a distinctive pale blue tint.",
    resolution: "1.1 км/піксель",
    distance: "16,650 км",
  },
  {
    id: "sputnik-hd",
    category: "pluto",
    image: "/newhorizons/images/sputnik_planitia_hd.jpg",
    title: isUk ? "Тектоніка та лід рівнини Супутника" : "Tectonics & Glaciers of Sputnik Planitia",
    instrument: "LORRI Boresight",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Макро-деталізація кордону між азотними льодовиками та скелястими водяно-крижаними масивами гір Тенцинга й Гілларі. Гладкі блоки азоту повільно циркулюють під впливом внутрішнього тепла Плутона, ховаючи під собою сліди кратерів."
      : "High-resolution swath along the margin between nitrogen glaciers and soaring water-ice massifs of Tenzing and Hillary Montes. Massive polygonal slabs continuously overturn via buoyant heat convection, wiping away crater scars every few hundred thousand years.",
    resolution: "77 м/піксель",
    distance: "12,500 км",
  },
  {
    id: "spacecraft",
    category: "craft",
    image: "/newhorizons/images/spacecraft.jpg",
    title: isUk ? "Зонд у чистому ангарі KSC перед пуском" : "New Horizons in Cleanroom at KSC",
    instrument: "Kennedy Space Center Payload Ops",
    date: isUk ? "4 листопада 2005" : "November 4, 2005",
    year: "2005",
    credit: "NASA / KSC / Kim Shiflett",
    desc: isUk
      ? "Фінальна підготовка New Horizons у висотному монтажному корпусі космічного центру імені Кеннеді у Флориді. Видно велику 2.1-метрову параболічну антену високого підсилення, золотисту термоізоляційну ковдру з майлару та монтований ядерний РІТЕГ генератор."
      : "Final processing of New Horizons inside the Spacecraft Assembly and Encapsulation Facility at Kennedy Space Center, Florida. Prominently showing the 2.1-meter high-gain antenna dish, gold multilayer insulation, and nuclear GPHS-RTG power unit.",
    resolution: "Лабораторне фото",
    distance: "Земля (Флорида)",
  },
  {
    id: "probe-render",
    category: "craft",
    image: "/newhorizons/images/newhorizons_probe.jpg",
    title: isUk ? "New Horizons у далекому поясі Койпера" : "New Horizons in the Outer Kuiper Belt",
    instrument: "NASA Scientific Visualization Studio",
    date: isUk ? "2019 / 2026" : "2019 / 2026",
    year: "2026",
    credit: "NASA / JHU-APL / SVS",
    desc: isUk
      ? "Художня візуалізація космічного апарата на міжзоряному рубежі за орбітами Плутона та Аррокота. Зонд пронизує первинний пиловий диск поясу Койпера на швидкості 13.78 км/с, спрямовуючи радіопромінь антени точно на Землю."
      : "Scientific rendering of the spacecraft navigating the frozen reaches beyond Pluto and Arrokoth at 58 AU. Hurtling along a hyperbolic escape trajectory at 13.78 km/s relative to the Sun, targeting its high-gain antenna back to Earth's DSN.",
    resolution: "Телеметрична 3D-модель",
    distance: "> 58 AU (8.7 млрд км)",
  },
];

export default function NewHorizonsPhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  return <div className="psp-wrap"><MissionGallery
    title={isUk ? "Архів знімків New Horizons" : "New Horizons Imagery Archive"}
    description={isUk ? "Знімки Плутона й Харона з телескопа LORRI та комплексу Ralph, а також кадри підготовки й запуску апарата." : "Pluto and Charon images from LORRI and Ralph, alongside photographs of spacecraft preparation and launch."}
    labels={{ source: isUk ? "Оригінал" : "Full resolution" }}
    categories={[
      { id: "pluto", label: isUk ? "Плутон та Харон" : "Pluto & Charon" },
      { id: "craft", label: isUk ? "Апарат та пуск" : "Spacecraft & Launch" },
    ]}
    items={getGalleryItems(isUk).map(item => ({
      ...item, source: item.image,
      details: [
        { label: isUk ? "Прилад" : "Instrument", value: item.instrument },
        { label: isUk ? "Роздільність" : "Resolution", value: item.resolution },
        { label: isUk ? "Дистанція" : "Distance", value: item.distance },
      ].filter(detail => detail.value),
    }))} /></div>;
}
