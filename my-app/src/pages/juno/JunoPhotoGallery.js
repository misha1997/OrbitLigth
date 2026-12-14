import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const getGalleryItems = (isUk) => [
  {
    id: "clouds",
    category: "atmosphere",
    image: "/juno/images/clouds.jpg",
    thumb: "/juno/images/clouds.jpg",
    title: isUk ? "Бурхливі вихори північного помірного поясу" : "Turbulent Jovian Northern Storm Bands",
    instrument: "JunoCam Visible Light Imager",
    date: isUk ? "19 травня 2017" : "May 19, 2017",
    year: "2017",
    credit: "NASA / JPL-Caltech / SwRI / MSSS / Björn Jónsson",
    desc: isUk
      ? "Неймовірне зображення високої контрастності, отримане під час зближення в перийовії на висоті 12 000 км. Чітко видно численні яскраві білі 'вискочки' (pop-up clouds) — конвекційні шторми з кристалів аміачного льоду, що здіймаються над темнішими шарами атмосфери."
      : "High-contrast view captured during a 12,000 km perijove dive. Features dramatic bright pop-up ammonia-ice cloud towers casting distinct shadows across darker storm filaments beneath.",
    detail: "12 000 км над хмарами",
    tag: isUk ? "ГЛИБИННІ ШТОРМИ" : "ATMOSPHERIC PLUMES",
  },
  {
    id: "red_spot",
    category: "atmosphere",
    image: "/juno/images/red_spot.jpg",
    thumb: "/juno/images/red_spot.jpg",
    title: isUk ? "Око Великої Червоної Плями (GRS)" : "Close-up of the Great Red Spot",
    instrument: "JunoCam / MSSS",
    date: isUk ? "11 липня 2017" : "July 11, 2017",
    year: "2017",
    credit: "NASA / JPL-Caltech / SwRI / MSSS / Gerald Eichstädt",
    desc: isUk
      ? "Історичне найближче зближення з найвеличнішим штормом Сонячної системи на відстані лише 9 000 км. Видно складну сітку внутрішніх турбулентних гребенів та завихрень, вітри в яких перевищують 640 км/год."
      : "Historic closest flyby past the solar system's most iconic storm at a distance of only 9,000 km. Shows intricate internal turbulence, thread-like filamentary tendrils, and gale-force wind boundaries exceeding 640 km/h.",
    detail: "Ширина 16 350 км",
    tag: isUk ? "ВЕЛИКИЙ АНТИЦИКЛОН" : "MEGA-VORTEX",
  },
  {
    id: "io",
    category: "moons",
    image: "/juno/images/io.jpg",
    thumb: "/juno/images/io.jpg",
    title: isUk ? "Вулканічні кальдери та лавові озера Іо" : "Active Volcanic Lakes of Jovian Moon Io",
    instrument: "JIRAM / JunoCam",
    date: isUk ? "30 грудня 2023" : "December 30, 2023",
    year: "2023",
    credit: "NASA / JPL-Caltech / SwRI / MSSS / Thomas Thomopoulos",
    descUk:
      "Зближення з найбільш вулканічно активним тілом Сонячної системи на відстань лише 1 500 км. Зафіксовано активні виверження в патері Пеле та велетенське розплавлене лавове озеро в патері Локі з кристалізованими кірками магми.",
    descEn:
      "Close encounter past the solar system's most volcanically hyperactive body at a distance of just 1,500 km. Captured active eruptive fountains in Pele patera and incandescent magma lakes in Loki patera.",
    detail: "1 500 км (PJ57)",
    tag: isUk ? "ВУЛКАНІЧНИЙ СУПУТНИК" : "VOLCANIC ENCOUNTER",
  },
  {
    id: "juno_probe",
    category: "spacecraft",
    image: "/juno/images/juno_probe.jpg",
    thumb: "/juno/images/juno_probe.jpg",
    title: isUk ? "Зонд Juno над полярним сяйвом Юпітера" : "Juno Spacecraft over Jovian Polar Aurora",
    instrument: "NASA Visualization Studio",
    date: isUk ? "Серпень 2016" : "August 2016",
    year: "2016",
    credit: "NASA / JPL-Caltech",
    descUk:
      "Візуалізація прольоту зонда Juno з розгорнутими 9-метровими сонячними панелями над сяючим ультрафіолетовим овальним кільцем полярного сяйва на Північному полюсі Юпітера.",
    descEn:
      "Rendering of Juno with its three outstretched 9-meter solar arrays sweeping over the radiant ultraviolet and infrared auroral curtain at Jupiter's North Pole.",
    detail: "3 панелі по 9 метрів",
    tag: isUk ? "КОСМІЧНИЙ АПАРАТ" : "SOLAR EXPLORER",
  },
  {
    id: "c1",
    category: "atmosphere",
    image: "/juno/c1.jpg",
    thumb: "/juno/c1.jpg",
    title: isUk ? "Циклонічні ланцюжки та білі овали" : "Cyclonic Chains & String of Pearls",
    instrument: "JunoCam / SwRI",
    date: isUk ? "2020" : "2020",
    year: "2020",
    credit: "NASA / JPL-Caltech / SwRI / MSSS",
    descUk:
      "Панорамний знімок високої деталізації знаменитого 'ланцюжка перлин' — стабільних антициклонічних білих овалів у південній півкулі, які обертаються проти годинникової стрілки.",
    descEn:
      "High-resolution panorama of the famed 'String of Pearls' — massive counter-clockwise rotating anticyclonic white ovals aligned along Jupiter's southern tempestuous jet stream.",
    detail: "8 стабільних овалів",
    tag: isUk ? "АТМОСФЕРНІ ОВАЛИ" : "STRING OF PEARLS",
  },
  {
    id: "c2",
    category: "atmosphere",
    image: "/juno/c2.jpg",
    thumb: "/juno/c2.jpg",
    title: isUk ? "Ультрафіолетова корона та полярний вихор" : "Ultraviolet Auroral Corona & Jet Streams",
    instrument: "UVS / JIRAM / JunoCam",
    date: isUk ? "2021" : "2021",
    year: "2021",
    credit: "NASA / JPL-Caltech / SwRI / ASI",
    descUk:
      "Складене багатоспектральне зображення полярного циклонічного восьмикутника в тепловому інфрачервоному та ультрафіолетовому світлі з відображенням зон висхідного гарячого газу.",
    descEn:
      "Multispectral infrared and ultraviolet composite mapping the polar octagonal storm vortex, showing warm convective upwelling plumes rising through cold upper hazes.",
    detail: "Октагональна симетрія",
    tag: isUk ? "ПОЛЯРНИЙ ВІНЕЦЬ" : "POLAR OCTAGON",
  },
];

export default function JunoPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={getGalleryItems(isUk)} title={isUk ? "Знімки Юпітера та його супутників" : "Juno Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
