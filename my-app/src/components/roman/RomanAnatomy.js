import { useState } from "react";
import { useTranslation } from "react-i18next";
import SectionHead from "../primitives/SectionHead";

const ROMAN_SUBSYSTEMS = [
  {
    key: "wfi",
    num: "01",
    acronym: "WFI",
    pinLeft: "73.5%",
    pinTop: "81%",
    accent: "gold",
    code: "PAYLOAD 01 // WIDE FIELD INSTRUMENT",
    categoryUk: "300-МЕГАПІКСЕЛЬНА ІЧ-КАМЕРА ТА СПЕКТРОГРАФ",
    categoryEn: "300-MEGAPIXEL IR CAMERA & SPECTROGRAPH",
    shortUk: "Ширококутний WFI",
    shortEn: "Wide Field Instrument",
    titleUk: "Ширококутний прилад WFI (18 інфрачервоних детекторів)",
    titleEn: "Wide Field Instrument (WFI — 18 H4RG-10 Detectors)",
    statusUk: "Перші 6 панорам · 7 грудня 2026",
    statusEn: "First 6 panoramas · 7 Dec 2026",
    descUk:
      "Головний науковий інструмент Roman об’єднує мозаїку з 18 охолоджуваних HgCdTe-детекторів H4RG-10 (~300 мегапікселів). Один кадр охоплює 0,281 квадратного градуса — приблизно у 100 разів більшу площу неба, ніж інфрачервона камера Габбла, при збереженні високої чіткості. 7 грудня 2026 року WFI продемонстрував швидкість огляду 10-гігапіксельною мозаїкою центру Галактики та знімком туманності Кіля за 9 годин.",
    descEn:
      "Roman’s primary science camera packs 18 cooled H4RG-10 HgCdTe detectors into a ~300-megapixel focal plane. Each exposure covers 0.281 square degrees — roughly 100 times Hubble’s infrared field of view at comparable sharpness. On 7 December 2026 WFI demonstrated its speed with a 10-gigapixel Milky Way core mosaic and a 9-hour Carina Nebula panorama.",
    specs: [
      { kUk: "ДЕТЕКТОРИ", kEn: "FOCAL PLANE", vUk: "18 × H4RG-10 (~300 МП)", vEn: "18 × H4RG-10 (~300 MP)", subUk: "4096 × 4096 пікс. кожен", subEn: "4096 × 4096 px per array" },
      { kUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН", kEn: "WAVELENGTH BAND", vUk: "0.48 – 2.30 мкм", vEn: "0.48 – 2.30 µm", subUk: "Видимий червоний і ближній ІЧ", subEn: "Optical red to near-IR" },
      { kUk: "ПОЛЕ ЗОРУ (FOV)", kEn: "FIELD OF VIEW", vUk: "0.281 кв. град.", vEn: "0.281 sq deg", subUk: "~100× площі кадру Габбла", subEn: "~100× Hubble ACS/WFC area" },
      { kUk: "ФІЛЬТРИ ТА СПЕКТРИ", kEn: "ELEMENT WHEEL", vUk: "8 фільтрів + гризма + призма", vEn: "8 filters + grism + prism", subUk: "Знімання й безщілинні спектри", subEn: "Imaging & slitless spectra" },
    ],
    milestoneUk:
      "За 9 годин спостережень WFI зняв мільярдпіксельну панораму туманності Кіля, на яку Габблу знадобився б понад місяць. Основні огляди стартують 1 січня 2027 року.",
    milestoneEn:
      "Captured a billion-pixel mosaic of the Carina Nebula Complex in just 9 hours — a survey that would have taken Hubble over a month. Core community surveys begin 1 January 2027.",
  },
  {
    key: "cgi",
    num: "02",
    acronym: "CGI",
    pinLeft: "76.5%",
    pinTop: "63%",
    accent: "gold",
    code: "PAYLOAD 02 // CORONAGRAPH INSTRUMENT",
    categoryUk: "ДЕМОНСТРАЦІЯ ПРЯМОГО ЗНІМАННЯ ЕКЗОПЛАНЕТ",
    categoryEn: "EXOPLANET HIGH-CONTRAST TECH DEMO",
    shortUk: "Коронограф CGI",
    shortEn: "Coronagraph CGI",
    titleUk: "Коронограф високого контрасту (Coronagraph Instrument)",
    titleEn: "Coronagraph Instrument (CGI — JPL Tech Demo)",
    statusUk: "Мета >10 млн× досягнута · 22 грудня 2026",
    statusEn: ">10M× goal achieved · 22 Dec 2026",
    descUk:
      "Технологічний демонстратор NASA JPL із системою масок і двома деформівними дзеркалами з понад 2000 мікрометричних приводів кожне. Вони в реальному часі виправляють мікроскопічні викривлення хвильового фронту й «викопують темну зону» навколо яскравої зорі, щоб побачити тьмяні планети-гіганти та пилові диски поруч.",
    descEn:
      "Built by NASA JPL, the Coronagraph combines precision masks with two deformable mirrors (over 2,000 actuators each) that cancel optical wavefront imperfections in real time — digging a dark zone around a host star so faint giant planets and debris disks can emerge.",
    specs: [
      { kUk: "ДОСЯГНУТИЙ КОНТРАСТ", kEn: "ACHIEVED CONTRAST", vUk: "> 10 000 000× (10⁻⁷)", vEn: "> 10,000,000× (10⁻⁷)", subUk: "Перевершено поріг 22.12.2026", subEn: "Threshold passed 22 Dec 2026" },
      { kUk: "АДАПТИВНА ОПТИКА", kEn: "DEFORMABLE MIRRORS", vUk: "2 × 48×48 приводів", vEn: "2 × 48×48 actuators", subUk: "Корекція фронту до пікометрів", subEn: "Picometer wavefront control" },
      { kUk: "РОБОЧИЙ ДІАПАЗОН", kEn: "SPECTRAL BAND", vUk: "546 – 855 нм (видимий)", vEn: "546 – 855 nm (visible)", subUk: "Знімання, поляриметрія, спектри", subEn: "Imaging, polarimetry & spectra" },
      { kUk: "ПЕРШІ ЦІЛІ КАЛІБРУВАННЯ", kEn: "CALIBRATION STARS", vUk: "β Кіля · 11 Малої Ведмедиці", vEn: "Beta Carinae · 11 UMi", subUk: "Підтверджено стабільність", subEn: "Confirmed dark-hole stability" },
    ],
    milestoneUk:
      "22 грудня 2026 року CGI успішно послабив світло зорі більш ніж у 10 мільйонів разів — прокладаючи технологічний міст до майбутньої обсерваторії Habitable Worlds Observatory.",
    milestoneEn:
      "On 22 December 2026 CGI surpassed its threshold requirement by suppressing starlight by more than 10 million× — paving the road toward NASA’s future Habitable Worlds Observatory.",
  },
  {
    key: "ota",
    num: "03",
    acronym: "2.4 m OTA",
    pinLeft: "84.5%",
    pinTop: "71%",
    accent: "teal",
    code: "SUBSYSTEM 03 // OPTICAL TELESCOPE ASSEMBLY",
    categoryUk: "ГОЛОВНЕ ДЗЕРКАЛО 2,4 М І ЗОВНІШНІЙ ТУБУС",
    categoryEn: "2.4 M PRIMARY MIRROR & OUTER BARREL",
    shortUk: "Телескоп 2,4 м",
    shortEn: "2.4 m Telescope",
    titleUk: "Оптичний телескоп із 2,4-метровим дзеркалом і тубусом OBA",
    titleEn: "2.4 m Optical Telescope & Outer Barrel Assembly",
    statusUk: "Вирівняно й сфокусовано · жовтень 2026",
    statusEn: "Aligned & focused · Oct 2026",
    descUk:
      "Головне дзеркало Roman має той самий діаметр 2,4 м, що й у Габбла, але важить учетверо менше (~186 кг) завдяки полегшеній стільниковій структурі. Зовнішній тубус (OBA) і розкладна бленда апертури (DAC) захищають оптику від паразитного засвічення й утримують стабільну робочу температуру близько 265 K.",
    descEn:
      "Roman’s primary mirror matches Hubble’s 2.4 m diameter while weighing roughly a quarter as much (~186 kg) thanks to lightweighted glass construction. The Outer Barrel Assembly (OBA) and Deployable Aperture Cover (DAC) block stray sunlight and hold optics thermally stable near 265 K.",
    specs: [
      { kUk: "ДІАМЕТР ДЗЕРКАЛА", kEn: "PRIMARY MIRROR", vUk: "2.4 м (~186 кг)", vEn: "2.4 m (~186 kg)", subUk: "У 4× легше за дзеркало Габбла", subEn: "4× lighter than Hubble’s mirror" },
      { kUk: "ОПТИЧНА СХЕМА", kEn: "OPTICAL DESIGN", vUk: "Тридзеркальний анастигмат", vEn: "Three-mirror anastigmat", subUk: "Широке поле без коми", subEn: "Wide diffraction-limited field" },
      { kUk: "ПОКРИТТЯ ДЗЕРКАЛА", kEn: "COATING", vUk: "Срібло (Ag) + захист", vEn: "Protected silver", subUk: "Оптимізовано для ближнього ІЧ", subEn: "Optimized for near-IR throughput" },
      { kUk: "ЗАХИСТ ВІД СВІТЛА", kEn: "STRAY-LIGHT BAFFLE", vUk: "OBA + бленда DAC", vEn: "OBA + Deployable Cover", subUk: "Термостабільність до мілікельвінів", subEn: "Millikelvin thermal stability" },
    ],
    milestoneUk:
      "У жовтні 2026 року команда завершила точне юстування вторинного дзеркала, забезпечивши дифракційну різкість по всьому 300-мегапіксельному полю WFI.",
    milestoneEn:
      "In October 2026 engineers completed secondary-mirror alignment, delivering sharp diffraction-limited focus across the entire 300-megapixel WFI field.",
  },
  {
    key: "sass",
    num: "04",
    acronym: "SASS",
    pinLeft: "76%",
    pinTop: "45%",
    accent: "gold",
    code: "SUBSYSTEM 04 // POWER & THERMAL SHIELD",
    categoryUk: "СОНЦЕЗАХИСНИЙ ЕКРАН І СОНЯЧНА БАТАРЕЯ",
    categoryEn: "SOLAR ARRAY SUN SHIELD",
    shortUk: "Щит і батареї SASS",
    shortEn: "Solar Array Sun Shield",
    titleUk: "Сонцезахисний екран із шістьма сонячними панелями (SASS)",
    titleEn: "Six-Panel Solar Array Sun Shield (SASS)",
    statusUk: "Розгорнуто · Номінальне живлення",
    statusEn: "Deployed · Nominal power",
    descUk:
      "Масив із шести панелей виконує одразу дві функції: генерує електроенергію для всієї обсерваторії на відстані L2 і створює постійну тінь для телескопа та інфрачервоних детекторів. Завдяки такій архітектурі Roman може швидко перенаводитися по небу, тримаючи сонячний бік завжди повернутим до Сонця.",
    descEn:
      "Six deployed panels perform a dual role: generating electrical power for the entire observatory at L2 while shading the telescope barrel and infrared detectors from direct sunlight. Keeping the sun-facing side shielded allows fast slews across a wide field of regard.",
    specs: [
      { kUk: "КОНФІГУРАЦІЯ", kEn: "ARCHITECTURE", vUk: "6 сонячних панелей", vEn: "6 solar array panels", subUk: "Одночасний сонцезахисний щит", subEn: "Integrated thermal sunshade" },
      { kUk: "ПОТУЖНІСТЬ", kEn: "POWER OUTPUT", vUk: "~3 400 Вт (EOL)", vEn: "~3,400 W (EOL)", subUk: "Живлення шини, WFI та CGI", subEn: "Powers bus, WFI & CGI" },
      { kUk: "ОГЛЯД НЕБА (FOR)", kEn: "FIELD OF REGARD", vUk: "54° – 126° від Сонця", vEn: "54° – 126° from Sun", subUk: "Неперервні зони на полюсах", subEn: "Continuous viewing zones" },
      { kUk: "РОЗГОРТАННЯ", kEn: "DEPLOYMENT", vUk: "30 серпня 2026", vEn: "30 August 2026", subUk: "Невдовзі після відділення", subEn: "Shortly after separation" },
    ],
    milestoneUk:
      "Штатне розгортання SASS одразу після старту на Falcon Heavy забезпечило стабільний тепловий режим для охолодження детекторів WFI під час перельоту до L2.",
    milestoneEn:
      "Nominal SASS deployment shortly after Falcon Heavy separation established the stable thermal environment needed to cool WFI detectors en route to L2.",
  },
  {
    key: "hga",
    num: "05",
    acronym: "HGA",
    pinLeft: "45%",
    pinTop: "28%",
    accent: "teal",
    code: "SUBSYSTEM 05 // KA-BAND TELECOMMUNICATIONS",
    categoryUk: "ШВИДКІСНА ПЕРЕДАЧА НАУКОВИХ ДАНИХ",
    categoryEn: "HIGH-RATE SCIENCE DOWNLINK",
    shortUk: "Антена HGA",
    shortEn: "High-Gain Antenna",
    titleUk: "Поворотна антена високого підсилення Ka-діапазону (HGA)",
    titleEn: "1.7 m Articulated Ka-Band High-Gain Antenna",
    statusUk: "Активна · Скидання на Землю",
    statusEn: "Active · Downlinking science",
    descUk:
      "Параболічна тарілка діаметром 1,7 м на двоосьовій штанзі передає на Землю рекордний обсяг наукових даних — у середньому близько 1,3 терабайта на добу (майже в 20 разів більше, ніж Джеймс Вебб). Прийом ведуть станції White Sands (Нью-Мексико), а також партнерські антени ESA та JAXA.",
    descEn:
      "A 1.7-meter steerable parabolic dish on an articulated boom downlinks an unprecedented ~1.3 terabytes of survey data per day — roughly 20× the daily data volume of Webb. Ground reception is led by White Sands (New Mexico) with ESA and JAXA partner stations.",
    specs: [
      { kUk: "ДІАМЕТР ТАРІЛКИ", kEn: "DISH DIAMETER", vUk: "1.7 м (вуглепластик)", vEn: "1.7 m (composite)", subUk: "Двоосьовий карданний підвіс", subEn: "Dual-axis gimbal boom" },
      { kUk: "ШВИДКІСТЬ KA-BAND", kEn: "KA-BAND RATE", vUk: "до 500 Мбіт/с", vEn: "up to 500 Mbps", subUk: "25.5–27 ГГц науковий канал", subEn: "25.5–27 GHz science link" },
      { kUk: "ОБСЯГ ДАНИХ", kEn: "DAILY VOLUME", vUk: "~1.3 ТБ / добу", vEn: "~1.3 TB / day", subUk: "Понад 20 петабайтів за 5 років", subEn: "> 20 petabytes over 5 years" },
      { kUk: "НАЗЕМНІ СТАНЦІЇ", kEn: "GROUND NETWORK", vUk: "White Sands · ESA · JAXA", vEn: "White Sands · ESA · JAXA", subUk: "Перевірено 25 вересня 2026", subEn: "Verified 25 Sep 2026" },
    ],
    milestoneUk:
      "Висока пропускна здатність HGA дозволила вже в грудні передати на Землю багатогігапіксельні панорами центру Чумацького Шляху та туманності Кіля.",
    milestoneEn:
      "High-rate Ka-band downlinks enabled December’s multi-gigapixel mosaics of the Milky Way core and Carina Nebula to reach ground archives rapidly.",
  },
  {
    key: "bus",
    num: "06",
    acronym: "BUS",
    pinLeft: "65%",
    pinTop: "62%",
    accent: "teal",
    code: "SUBSYSTEM 06 // SPACECRAFT BUS",
    categoryUk: "ШЕСТИГРАННИЙ СЛУЖБОВИЙ МОДУЛЬ ТА НАВЕДЕННЯ",
    categoryEn: "HEXAGONAL BUS & PRECISION POINTING",
    shortUk: "Службовий модуль",
    shortEn: "Spacecraft bus",
    titleUk: "Шестигранний службовий модуль і система швидкого наведення",
    titleEn: "Hexagonal Spacecraft Bus & Agile Pointing System",
    statusUk: "Номінальна робота на L2",
    statusEn: "Nominal operations at L2",
    descUk:
      "Шестигранна конструкція, розроблена в NASA Goddard, містить бортові комп’ютери, твердотільний накопичувач великої місткості, зоряні датчики та шість потужних маховиків. Вони забезпечують блискавичне перенаведення й стабілізацію телескопа з точністю до кількох мілісекунд дуги.",
    descEn:
      "Designed in-house at NASA Goddard, the hexagonal spacecraft bus houses flight computers, high-capacity solid-state storage, star trackers and six reaction wheels that slew rapidly from field to field and hold pointing steady to milliarcsecond precision.",
    specs: [
      { kUk: "СТАРТОВА МАСА", kEn: "LAUNCH MASS", vUk: "~4 166 кг", vEn: "~4,166 kg", subUk: "Разом із паливом і приладами", subEn: "Wet mass including payload" },
      { kUk: "ОРІЄНТАЦІЯ", kEn: "ATTITUDE CONTROL", vUk: "6 маховиків + гіроскопи", vEn: "6 reaction wheels + gyros", subUk: "Швидкі переходи між полями", subEn: "Rapid survey step-and-settle" },
      { kUk: "БОРТОВА ПАМ’ЯТЬ", kEn: "DATA RECORDER", vUk: "Твердотільний SSR", vEn: "Solid-state recorder", subUk: "Буфер для 1.3 ТБ на добу", subEn: "Buffers 1.3 TB/day survey rate" },
      { kUk: "СИНХРОНІЗАЦІЯ", kEn: "COORDINATION", vUk: "WFI + CGI + Bus", vEn: "WFI + CGI + Bus", subUk: "Синхронізовано 13.11.2026", subEn: "Synced 13 Nov 2026" },
    ],
    milestoneUk:
      "Висока маневреність шини дозволяє Roman здійснювати сотні точних перенаведень за добу, поєднуючи широкі огляди з надстабільним утриманням зір для коронографа.",
    milestoneEn:
      "Bus agility allows hundreds of fast survey slews per day while holding pointing ultra-steady for milliarcsecond coronagraph observations.",
  },
  {
    key: "prop",
    num: "07",
    acronym: "PROP",
    pinLeft: "53%",
    pinTop: "70%",
    accent: "gold",
    code: "SUBSYSTEM 07 // PROPULSION MODULE",
    categoryUk: "РУШІЙНА УСТАНОВКА Й ЗАПАС ПАЛЬНОГО НА 20+ РОКІВ",
    categoryEn: "L2 ORBIT INSERTION & STATION-KEEPING",
    shortUk: "Рушійна система",
    shortEn: "Propulsion module",
    titleUk: "Рушійний модуль корекції орбіти й розвантаження маховиків",
    titleEn: "Monopropellant Propulsion Module (20+ Year Fuel Reserve)",
    statusUk: "Вихід на L2 виконано · 8 грудня 2026",
    statusEn: "L2 insertion complete · 8 Dec 2026",
    descUk:
      "Гідразинові двигуни відповідають за корекції траєкторії, утримання квазігало-орбіти навколо точки L2 та періодичне розвантаження маховиків. Завдяки надточному виведенню ракетою Falcon Heavy 30 серпня й мінімальному 6-секундному фінальному імпульсу 8 грудня (<1 кг пального) Roman зберіг запас палива більш ніж на 20 років.",
    descEn:
      "Hydrazine thrusters execute trajectory trims, L2 quasi-halo station-keeping and momentum unloads. Thanks to Falcon Heavy’s pinpoint 30 August injection and a tiny 6-second insertion burn on 8 December (<1 kg of fuel), Roman retained enough propellant for more than two decades of potential operations.",
    specs: [
      { kUk: "ВИХІД НА ОРБІТУ L2", kEn: "L2 INSERTION BURN", vUk: "6 сек · 13 см/с", vEn: "6 sec · 13 cm/s", subUk: "8 грудня 2026 (<1 кг пального)", subEn: "8 Dec 2026 (<1 kg propellant)" },
      { kUk: "ЗАПАС ПАЛЬНОГО", kEn: "FUEL POTENTIAL", vUk: "20+ років (оцінка)", vEn: "20+ years (estimate)", subUk: "У 4× більше за 5-річний план", subEn: "4× the 5-year prime mission" },
      { kUk: "ТИП ОРБІТИ", kEn: "OPERATIONAL ORBIT", vUk: "Квазігало біля L2", vEn: "Sun–Earth L2 quasi-halo", subUk: "~1.5 млн км від Землі", subEn: "~1.5 million km from Earth" },
      { kUk: "РОЛЬ ДВИГУНІВ", kEn: "FUNCTIONS", vUk: "Корекції L2 + маховики", vEn: "Station-keeping + unloads", subUk: "Мінімальні вібрації оптики", subEn: "Low-disturbance trimming" },
    ],
    milestoneUk:
      "8 грудня 2026 року фінальний 6-секундний імпульс офіційно перевів Roman на робочу орбіту L2, подвоївши очікуваний паливний ресурс місії.",
    milestoneEn:
      "On 8 December 2026 a 6-second burn officially settled Roman into its L2 operational orbit while preserving enough fuel for over two decades of potential science.",
  },
];

export default function RomanAnatomy({ onOpen3D }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const [selectedIndex, setSelectedIndex] = useState(0);

  const part = ROMAN_SUBSYSTEMS[selectedIndex];
  const step = (delta) =>
    setSelectedIndex((prev) => (prev + delta + ROMAN_SUBSYSTEMS.length) % ROMAN_SUBSYSTEMS.length);

  return (
    <section className="section roman-anatomy-section" id="instruments">
      <div className="wrap">
        <div className="roman-anatomy-header">
          <div className="roman-anatomy-intro">
            <SectionHead
              eyebrow={uk ? "Конструкція та прилади · 7 ключових вузлів" : "Observatory & payload · 7 key subsystems"}
              title={uk ? "Будова телескопа Roman" : "Inside the Roman Space Telescope"}
              sub={
                uk
                  ? "Оберіть маркер на схемі обсерваторії або вкладку нижче, щоб переглянути будову телескопа, прилади WFI та CGI і їхні грудневі досягнення на орбіті L2."
                  : "Select any marker on the observatory or a subsystem tab below to explore Roman’s architecture, WFI and Coronagraph payloads, and their December 2026 milestones at L2."
              }
            />
          </div>

          <dl className="roman-overview-specs" aria-label={uk ? "Основні параметри телескопа" : "Observatory specifications"}>
            <div>
              <dt>{uk ? "Дзеркало" : "Mirror"}</dt>
              <dd>2.4 <span>{uk ? "м" : "m"}</span></dd>
            </div>
            <div>
              <dt>WFI</dt>
              <dd>300 <span>{uk ? "МП" : "MP"}</span></dd>
            </div>
            <div>
              <dt>{uk ? "Дані / добу" : "Downlink"}</dt>
              <dd>1.3 <span>{uk ? "ТБ" : "TB"}</span></dd>
            </div>
            <div>
              <dt>{uk ? "Контраст CGI" : "CGI contrast"}</dt>
              <dd>&gt;10⁷<span>×</span></dd>
            </div>
          </dl>
        </div>

        <div
          className="mission-anatomy-parts roman-anatomy-tabs"
          role="group"
          aria-label={uk ? "Компоненти обсерваторії" : "Observatory components"}
        >
          {ROMAN_SUBSYSTEMS.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.key}
                type="button"
                className={`roman-tab-btn${active ? " is-active" : ""}`}
                aria-pressed={active}
                onClick={() => setSelectedIndex(idx)}
              >
                <span className="roman-tab-num">{item.num}</span>
                <span className="roman-tab-label">{uk ? item.shortUk : item.shortEn}</span>
              </button>
            );
          })}
        </div>

        <div className="roman-anatomy-grid">
          {/* Left: Official NASA SVS Observatory Render with 7 Calibrated Pins */}
          <figure className="roman-stage-card">
            <div className="roman-stage-topbar">
              <span className="roman-stage-id">
                <span className="roman-stage-dot" />
                ROMAN // NASA GSFC · L2
              </span>
              <span className="roman-stage-focus">
                {part.num} · {part.acronym}
              </span>
            </div>

            <div className="roman-stage-viewport">
              <img
                src="/roman/images/roman_observatory.jpg"
                alt={uk ? "Космічний телескоп Nancy Grace Roman у космосі" : "Nancy Grace Roman Space Telescope in deep space"}
                loading="lazy"
              />
              <div className="roman-stage-vignette" aria-hidden="true" />

              {ROMAN_SUBSYSTEMS.map((item, idx) => {
                const active = idx === selectedIndex;
                const tagOnLeft = parseFloat(item.pinLeft) > 74;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`roman-pin${active ? " is-active" : ""}${item.accent === "gold" ? " is-gold" : ""}${tagOnLeft ? " align-right" : ""}`}
                    style={{ left: item.pinLeft, top: item.pinTop }}
                    aria-label={`${item.num} ${uk ? item.shortUk : item.shortEn}`}
                    aria-pressed={active}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <span className="roman-pin-num">{idx + 1}</span>
                    <span className="roman-pin-tag">{item.acronym}</span>
                  </button>
                );
              })}
            </div>

            <figcaption className="roman-stage-caption">
              <span>
                {uk
                  ? "Візуалізація NASA Goddard (SVS) з позначками ключових вузлів обсерваторії. Натисніть на номер для деталей."
                  : "NASA Goddard (SVS) observatory visualization with interactive subsystem markers. Select any number for details."}
              </span>
              <div className="roman-stage-links">
                {onOpen3D && (
                  <button type="button" className="roman-inline-3d-btn" onClick={onOpen3D}>
                    ⛶ {uk ? "Оглянути 3D-модель" : "Open 3D model"}
                  </button>
                )}
                <a
                  className="section-link"
                  href="https://science.nasa.gov/mission/roman-space-telescope/observatory-technical/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {uk ? "Технічний опис NASA" : "NASA technical guide"} ↗
                </a>
              </div>
            </figcaption>
          </figure>

          {/* Right: Engineering Dossier */}
          <div className="roman-dossier card mission-panel" aria-live="polite">
            <div className="roman-dossier-top">
              <span className={`roman-dossier-code${part.accent === "gold" ? " is-gold" : ""}`}>
                {part.code}
              </span>
              <span className="roman-dossier-cat">
                {uk ? part.categoryUk : part.categoryEn}
              </span>
            </div>

            <h3 className="roman-dossier-title">{uk ? part.titleUk : part.titleEn}</h3>

            <div className="roman-status-row">
              <span className="roman-status-pill">
                <span className="roman-status-dot" />
                {uk ? part.statusUk : part.statusEn}
              </span>
            </div>

            <p className="roman-dossier-desc">{uk ? part.descUk : part.descEn}</p>

            <div className="roman-specs-grid">
              {part.specs.map((spec) => (
                <div className="roman-spec-box" key={spec.kEn}>
                  <span className="roman-spec-k">{uk ? spec.kUk : spec.kEn}</span>
                  <strong className="roman-spec-v">{uk ? spec.vUk : spec.vEn}</strong>
                  <span className="roman-spec-sub">{uk ? spec.subUk : spec.subEn}</span>
                </div>
              ))}
            </div>

            <div className="roman-milestone-box">
              <div className="roman-milestone-label">
                {uk ? "Результат станом на грудень 2026" : "Status as of December 2026"}
              </div>
              <p>{uk ? part.milestoneUk : part.milestoneEn}</p>
            </div>

            <div className="roman-dossier-nav">
              <button type="button" className="btn ghost" onClick={() => step(-1)}>
                ← {uk ? "Попередній" : "Previous"}
              </button>
              <span className="roman-dossier-counter">
                {String(selectedIndex + 1).padStart(2, "0")} / {String(ROMAN_SUBSYSTEMS.length).padStart(2, "0")}
              </span>
              <button type="button" className="btn ghost" onClick={() => step(1)}>
                {uk ? "Наступний" : "Next"} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
