import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const PHOTOS = [
  {
    id: "venus_global",
    src: "/magellan/images/venus.jpg",
    titleUk: "Глобальна Радарна Мозаїка Півкулі Венери",
    titleEn: "Global Orthographic Radar Mosaic of Venus",
    inst: "Synthetic Aperture Radar (SAR) Mosaic",
    res: "3 км/піксель",
    credit: "NASA / JPL / Magellan Science Team",
    descUk:
      "Глобальний ортографічний вигляд Венери, скомпільований із понад тисячі орбітальних смуг SAR. Світлі ділянки відповідають роздробленим гірським масивам тессер і свіжим базальтовим потокам, тоді як темні ділянки позначають гладкі рівнини, заповнені рідкою лавою.",
    descEn:
      "Global orthographic mosaic composed from over a thousand orbital SAR strips. Radar-bright highlands correspond to highly fractured crustal tesserae and fresh aa lava fields, while radar-dark regions trace vast plains flooded by smooth basaltic flows.",
  },
  {
    id: "maat_mons_3d",
    src: "/magellan/images/maat.jpg",
    titleUk: "Вулкан Маат Монс: 3D-Перспектива у Хибних Кольорах",
    titleEn: "Maat Mons Volcano: 3D False-Color Perspective",
    inst: "SAR & Radar Altimetry Combined 3D Render",
    res: "120 м/піксель (вертикальне перебільшення 22.5×)",
    credit: "NASA / JPL",
    descUk:
      "Знаменита комп'ютерна тривимірна реконструкція найвищого щитового вулкана Венери висотою 8 км. Кольорова гама базується на даних радянських спускних апаратів Венера-13 та 14, що зафіксували червонувато-помаранчеве денне освітлення крізь товщу сірчаних хмар.",
    descEn:
      "The iconic computer-generated 3D perspective of Venus's highest volcano rising 8 km above the plains. Colors are derived from in-situ Soviet Venera-13/14 lander spectrophotometry, reflecting amber twilight filtered through thick sulfuric acid overcast.",
  },
  {
    id: "pancake_domes",
    src: "/magellan/images/pancake.jpg",
    titleUk: "«Млинцеві» Лавові Куполи (Farra) Альфа Регіо",
    titleEn: "Pancake Domes (Farra) Volcanic Suite of Alpha Regio",
    inst: "Synthetic Aperture Radar (SAR F-BIDR)",
    res: "75 м/піксель",
    credit: "NASA / JPL",
    descUk:
      "Група з семи дивовижних пласковерхих вулканічних куполів діаметром до 25 км і висотою до 750 м. Вони утворилися внаслідок повільного виливу надв'язкої кремнієвої лави під колосальним атмосферним тиском 92 атмосфери.",
    descEn:
      "A cluster of seven unique flat-topped, steep-sided volcanic domes up to 25 km across and 750 m high. Formed by slow, continuous effusions of highly viscous silica-rich magma under the crushing 92-bar atmospheric surface pressure.",
  },
  {
    id: "baltis_vallis",
    src: "/magellan/images/baltis.jpg",
    titleUk: "Лавове Русло Балтіс Валліс: Довше за Річку Ніл",
    titleEn: "Baltis Vallis: 6,800-km Sinuous Lava River Channel",
    inst: "Synthetic Aperture Radar (SAR Mosaic)",
    res: "120 м/піксель",
    credit: "NASA / JPL",
    descUk:
      "Найдовше вулканічне русло в Сонячній системі довжиною 6 800 км. Канал має неймовірно рівномірну ширину 2 км без приток, що свідчить про виверження надзвичайно гарячої та текучої карбонатитної магми на тисячі кілометрів.",
    descEn:
      "The longest continuous volcanic channel in the Solar System stretching 6,800 km, outranking Earth's Nile River. Maintains an astonishingly uniform 2-km width without tributaries, carved by superheated, turbulent low-viscosity carbonatite lava.",
  },
  {
    id: "golubkina_crater",
    src: "/magellan/images/golubkina.jpg",
    titleUk: "Ударний Кратер Голубкіна (Ø 34 км)",
    titleEn: "Golubkina Complex Impact Crater (Ø 34 km)",
    inst: "SAR High-Resolution Strip",
    res: "75 м/піксель",
    credit: "NASA / JPL",
    descUk:
      "Класичний кратер складного типу з терасованими стінками, центральною гіркою та гладким радіотемним лавовим дном. Навколо кратера видно яскраву радіолокаційну мантію викинутих порід, зупинену надщільним опором венеріанського повітря.",
    descEn:
      "A textbook complex impact crater displaying stepped terraced walls, a central uplift peak, and smooth radar-dark impact melt on its floor. The surrounding radar-bright ejecta blanket was shaped by aerodynamic deceleration in the ultra-dense atmosphere.",
  },
  {
    id: "radar_swath_first",
    src: "/magellan/images/preview.jpg",
    titleUk: "Перша Радарна Панорама Венери (1990)",
    titleEn: "First Magellan Radar Swath Mapping Return (August 1990)",
    inst: "Synthetic Aperture Radar (SAR Cycle 1 Commissioning)",
    res: "150 м/піксель",
    credit: "NASA / JPL",
    descUk:
      "Історична радарна панорама, отримана в серпні 1990 року під час тестування радара SAR. Вперше вчені побачили тонкі розломи гірських пасом і тектонічні грабени Землі Афродіти з субарксекундною деталізацією.",
    descEn:
      "Historic radar strip acquired during system commissioning in August 1990. Proved that the 12.6 cm radar could map intricate network fault scarps and tectonic graben across Aphrodite Terra with sub-kilometer clarity.",
  },
];

export default function MagellanPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={PHOTOS} title={isUk ? "Венера на радарних знімках" : "Magellan Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
