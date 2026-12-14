import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const PHOTOS = [
  {
    id: "mercury_global",
    src: "/messenger/images/mercury.jpg",
    titleUk: "Глобальна Мультиспектральна Мозаїка Меркурія",
    titleEn: "Mercury Global Enhanced Color Mosaic",
    inst: "MDIS WAC (11 Filter Composite)",
    res: "1000 м/піксель",
    credit: "NASA / JHUAPL / Carnegie Institution of Washington",
    descUk:
      "Глобальне кольорове зображення Меркурія, створене шляхом комбінації тисяч спектральних кадрів. Помаранчеві та жовтуваті відтінки позначають базальтові вулканічні рівнини (гладкі рівнини), тоді як темно-сині ділянки відповідають древнім мінералам LRM (Low-Reflectance Material), багатим на графіт.",
    descEn:
      "Global enhanced-color orthographic view created by stitching thousands of multi-spectral frames. Yellow/orange regions signify smooth volcanic basalt plains, while deep blue patches reveal Low-Reflectance Material (LRM) enriched with ancient primordial crustal graphite.",
  },
  {
    id: "caloris",
    src: "/messenger/images/caloris.jpg",
    titleUk: "Велетенський Ударний Басейн Калоріс (Ø 1 550 км)",
    titleEn: "Caloris Basin Giant Impact Structure (Ø 1,550 km)",
    inst: "MDIS (WAC/NAC Enhanced)",
    res: "250 м/піксель",
    credit: "NASA / JHUAPL / CIW",
    descUk:
      "Один із найбільших ударних кратерів Сонячної системи діаметром 1 550 км, що утворився ~3.8 млрд років тому. Удар астероїда був настільки катастрофічним, що пробив кору, викликавши виливи магми на сотні кілометрів і створивши «хаотичний рельєф» на протилежному боці планети.",
    descEn:
      "One of the solar system's largest impact basins at 1,550 km diameter, excavated ~3.8 billion years ago. The colossal asteroid impact cracked the proto-crust, generating catastrophic flood volcanism and focusing seismic waves to create 'chaotic terrain' antipodally.",
  },
  {
    id: "ice_deposits",
    src: "/messenger/images/ice.jpg",
    titleUk: "Полярні Кратери Вічної Тіні з Водяним Льодом",
    titleEn: "Polar Cold Traps Harboring Massive Water Ice Sheets",
    inst: "MLA Laser Radar & MDIS Color",
    res: "80 м/піксель",
    credit: "NASA / GSFC / JHUAPL",
    descUk:
      "Нічний бік кратерів Прокоф'єв та Кандінський. Жовті контури позначають зони аномального відбиття 1064-нм променя лазерного альтиметра MLA, що збігаються з підземними пластами чистого водяного льоду товщиною понад метр.",
    descEn:
      "Floor of craters Prokofiev and Kandinsky. Yellow overlays indicate anomalous 1064 nm infrared laser return reflectance mapped by the MLA instrument, correlating directly with sub-surface pure water ice glaciers exceeding several meters in thickness.",
  },
  {
    id: "spider_pantheon",
    src: "/messenger/images/pantheon.jpg",
    titleUk: "Пантеон Фоссе («Павук») у центрі Калоріс",
    titleEn: "Pantheon Fossae ('The Spider') Radial Trough Network",
    inst: "MDIS Narrow Angle Camera (NAC)",
    res: "140 м/піксель",
    credit: "NASA / JHUAPL / CIW",
    descUk:
      "Унікальна радіальна система грабенів та розломів, що розходиться від 40-кілометрового кратера Аполлодор. Механізм утворення пов'язаний із підняттям велетенського магматичного плюму під дном басейну Калоріс.",
    descEn:
      "A unique radial pattern of extensional graben radiating outward from the 40-km crater Apollodorus. Formed by extensional fracturing when an immense subsurface magma chamber domed up beneath the volcanic floor of the Caloris Basin.",
  },
  {
    id: "hollows",
    src: "/messenger/images/hollows.jpg",
    titleUk: "Таємничі Дегазаційні Западини («Hollows»)",
    titleEn: "Mysterious Volatile Degassing Depressions ('Hollows')",
    inst: "MDIS NAC High-Resolution Mode",
    res: "18 м/піксель",
    credit: "NASA / JHUAPL / CIW",
    descUk:
      "Дрібні, безкратерні западини з надяскравими гало на стінках і піках кратера Радхітаді. Відсутність дрібних кратерів свідчить про те, що леткі породи випаровуються просто зараз у геологічному часі під дією сонячного вітру та вакууму.",
    descEn:
      "Bright, shallow rimless depressions decorating the central peaks and walls of Raditladi impact crater. Devoid of superposed microcraters, these hollows represent ongoing active sublimation and outgassing of volatile compounds directly into the vacuum.",
  },
  {
    id: "orbital_first",
    src: "/messenger/images/preview.jpg",
    titleUk: "Перший Історичний Знімок із Навколомеркуріанської Орбіти",
    titleEn: "First Historic Image from Mercury Orbit (March 29, 2011)",
    inst: "MDIS Wide Angle Camera (WAC)",
    res: "2.7 км/піксель",
    credit: "NASA / JHUAPL / CIW",
    descUk:
      "Історична перша фотографія, отримана штучним супутником Меркурія після виходу на орбіту. Знімок охоплює південне напівшар'я планети з характерним темним кратером Дебюссі та його радіальною системою світлих променів завдовжки 1 000 км.",
    descEn:
      "The first image ever transmitted by a spacecraft in orbit around Mercury, captured on March 29, 2011. Depicts the rugged southern cratered highlands prominently featuring ray crater Debussy and its sprawling 1,000 km bright impact ray ejecta system.",
  },
];

export default function MessengerPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={PHOTOS} title={isUk ? "Меркурій очима MESSENGER" : "Messenger Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
