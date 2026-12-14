import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";

const MODEL_URL = "/hayabusa2/models/hayabusa2.glb";

const INSTRUMENTS_3D = [
  {
    key: "sam",
    num: "01",
    acronym: "SAM & SRC",
    position: [0.0, -0.34, 0.16],
    nameUk: "Горн пробовідбірника SAM (1 м) та капсула SRC",
    nameEn: "1 m Sampler Horn (SAM) & Sample Return Capsule (SRC)",
    tagUk: "ВІДБІР 5.424 Г РЕГОЛІТУ ТА ПОВЕРНЕННЯ 12 КМ/С",
    tagEn: "5.424 G REGOLITH CAPTURE & 12 KM/S RE-ENTRY",
    contractor: "JAXA ISAS / NEC Corporation",
    specsUk: "Танталова куля 5 г @ 300 м/с • 3 камери (A, B, C) • Капсула Ø 40 см (16 кг) • Щит 3000 °C",
    specsEn: "5 g tantalum bullet @ 300 m/s • 3 chambers (A, B, C) • Ø 40 cm SRC (16 kg) • 3,000 °C shield",
    descUk:
      "Однометровий розкладний горн відбору проб вистрілює 5-грамову танталову кулю зі швидкістю 300 м/с у момент контакту з поверхнею астероїда. Зібрані уламки направляються у три роздільні камери (A, B, C) всередині 40-сантиметрової капсули повернення SRC.",
    descEn:
      "The 1-meter extendable sampler horn fires a 5-gram tantalum projectile at 300 m/s upon contact with the asteroid surface. Ejected regolith grains travel up the horn into three isolated chambers (A, B, C) inside the 40 cm Sample Return Capsule."
  },
  {
    key: "sci",
    num: "02",
    acronym: "SCI & DCAM3",
    position: [0.16, -0.22, -0.18],
    nameUk: "Кумулятивний ударник SCI (2 кг Cu @ 2 км/с) та камера DCAM3",
    nameEn: "Small Carry-on Impactor (2 kg Cu @ 2 km/s) & DCAM3 Camera",
    tagUk: "ШТУЧНИЙ КРАТЕР ОМУСУБІ Ø 14.5 М",
    tagEn: "Ø 14.5 M OMUSUBI ARTIFICIAL CRATER",
    contractor: "JAXA ISAS / Nippon Kayaku / Kobe University",
    specsUk: "Мідний лайнер 2 кг • Заряд 4.5 кг HMX • Швидкість 2 км/с • Кратер Ø 14.5 м (глибина 2.3 м)",
    specsEn: "2 kg copper liner • 4.5 kg HMX charge • 2 km/s impact • Ø 14.5 m crater (2.3 m depth)",
    descUk:
      "Відокремлюваний кінетичний ударник із 4.5 кг вибухівки HMX, який формує розжарене 2-кілограмове мідне ядро та розганяє його до 2 км/с. Створений ним 14.5-метровий кратер Омусубі відкрив доступ до первинної підповерхневої речовини Рюгу.",
    descEn:
      "Detachable kinetic impactor loaded with 4.5 kg of HMX shaped-charge explosive that forms a 2 kg copper liner projectile fired at 2 km/s. It excavated the 14.5 m Omusubi artificial crater to expose pristine subsurface regolith."
  },
  {
    key: "onc",
    num: "03",
    acronym: "ONC-T / W1 / W2",
    position: [-0.14, -0.25, 0.14],
    nameUk: "Оптичний навігаційний комплекс ONC (7 фільтрів)",
    nameEn: "Optical Navigation Camera Suite ONC (7 Filters)",
    tagUk: "МУЛЬТИСПЕКТРАЛЬНЕ КАРТОГРАФУВАННЯ ТА НАВЕДЕННЯ",
    tagEn: "7-BAND MAPPING & AUTONOMOUS TARGET MARKER LOCK",
    contractor: "JAXA / University of Tokyo / Chiba Institute of Technology",
    specsUk: "Матриці 1024×1024 CCD • 7 фільтрів (0.39–0.95 мкм) • Поле ONC-T 6.35° • Роздільність ~1 мм/пікс",
    specsEn: "1024×1024 CCDs • 7 filter bands (0.39–0.95 µm) • ONC-T 6.35° FOV • ~1 mm/px touchdown scale",
    descUk:
      "Три ПЗЗ-камери: телескопічна ONC-T з туреллю на 7 вузькосмугових фільтрів та дві ширококутні ONC-W1 і ONC-W2 для автономного захоплення світловідбивних маяків Target Marker під час посадки.",
    descEn:
      "Three 1024×1024 CCD cameras: telescopic ONC-T with a 7-band filter wheel for multi-band mineralogy and two wide-angle cameras (ONC-W1, ONC-W2) for autonomous Target Marker tracking during touchdown."
  },
  {
    key: "nirs3",
    num: "04",
    acronym: "NIRS3 & TIR",
    position: [0.14, -0.24, 0.12],
    nameUk: "ІЧ-спектрометр NIRS3 (1.8–3.2 мкм) та тепловізор TIR (8–12 мкм)",
    nameEn: "NIRS3 Near-IR Spectrometer (1.8–3.2 µm) & TIR Thermal Imager",
    tagUk: "ЛІНІЯ ГІДРАТАЦІЇ 2.72 МКМ (–OH) ТА ТЕПЛОВА ІНЕРЦІЯ",
    tagEn: "2.72 µM (–OH) HYDRATION BAND & THERMAL INERTIA",
    contractor: "JAXA / University of Aizu / Rikkyo University",
    specsUk: "Детектор InAs 1.8–3.2 мкм • Смуга 2.72 мкм –OH • Болометр TIR 328×248 px (8–12 мкм)",
    specsEn: "Cooled InAs 1.8–3.2 µm • 2.72 µm –OH band • TIR 328×248 microbolometer (8–12 µm)",
    descUk:
      "Інфрачервоний спектрометр NIRS3 відкрив повсюдну лінію гідроксилу –OH (2.72 мкм) у філосилікатах Рюгу, а болометричний тепловізор TIR виміряв мікропористу теплову інерцію валунів.",
    descEn:
      "The NIRS3 cooled InAs spectrometer discovered the ubiquitous 2.72 µm hydroxyl (–OH) absorption band across Ryugu, while the TIR microbolometer thermal imager mapped boulder thermal inertia."
  },
  {
    key: "lidar",
    num: "05",
    acronym: "LIDAR & LRF",
    position: [0.0, -0.26, 0.2],
    nameUk: "Лазерний альтиметр LIDAR (1064 нм) та далекомір LRF",
    nameEn: "Nd:YAG Laser Altimeter (1064 nm) & 4-Beam LRF Rangefinder",
    tagUk: "3D-ТОПОГРАФІЯ ТА ВИРІВНЮВАННЯ КРЕНУ (<30 М)",
    tagEn: "3D TOPOGRAPHY & ATTITUDE SLOPE ALIGNMENT (<30 M)",
    contractor: "JAXA / Chiba Institute of Technology / NEC",
    specsUk: "Лазер Nd:YAG 1064 нм • Діапазон 30 м – 25 км (±0.5 м) • 4 промені LRF-S1 нижче 30 м",
    specsEn: "1064 nm Nd:YAG laser • 30 m–25 km range (±0.5 m) • 4-beam LRF-S1 attitude alignment below 30 m",
    descUk:
      "Імпульсний лазерний висотомір LIDAR побудував тривимірну топографічну модель Рюгу та виміряв його масу, а чотирипроменевий лазерний далекомір LRF автоматично вирівнював корпус паралельно схилу.",
    descEn:
      "The pulsed Nd:YAG LIDAR altimeter built Ryugu's 3D global shape model and gravity field, while the 4-beam Laser Range Finder autonomously aligned spacecraft attitude parallel to the local slope."
  },
  {
    key: "ion",
    num: "06",
    acronym: "μ10 ION & RLSA",
    position: [0.0, 0.25, 0.18],
    nameUk: "4 ксенонові іонні двигуни μ10 та пласкі антени X/Ka RLSA",
    nameEn: "4× μ10 Xenon Ion Thrusters & Dual X/Ka Planar RLSA Antennas",
    tagUk: "ТЯГА 28 МН (3000 С ISP) ТА КАНАЛ X/KA 32 ГГЦ",
    tagEn: "28 MN THRUST (3,000S ISP) & X/KA 32 GHZ DEEP-SPACE LINK",
    contractor: "JAXA ISAS / NEC / Mitsubishi Heavy Industries",
    specsUk: "4× μ10 ECR (28 мН, Isp 3000 с, 66 кг Xe) • 2 антени RLSA Ø 90 см (X 8.4 ГГц / Ka 32 ГГц)",
    specsEn: "4× μ10 ECR (28 mN, 3,000 s Isp, 66 kg Xe) • Dual Ø 90 cm RLSA dishes (X 8.4 GHz / Ka 32 GHz)",
    descUk:
      "Чотири безелектродні мікрохвильові іонні двигуни μ10 та дві пласкі радіально-лінійні щілинні антени RLSA діаметром 90 см для одночасного зв'язку в X- та Ka-діапазонах на відстані 300 млн км.",
    descEn:
      "Four electrode-less ECR microwave xenon ion thrusters μ10 paired with two 90 cm planar Radial Line Slot Antennas (RLSA) operating in X-band and Ka-band across 300 million km."
  }
];

export default function Hayabusa2Fullscreen3D({ initialFocus, initialInstrument = "sam", onClose }) {
  return (
    <MissionFullscreenLab
      name="Hayabusa2"
      title="JAXA HAYABUSA2 SAMPLE RETURN & #SHIN"
      agency="JAXA / ISAS"
      url={MODEL_URL}
      instruments={INSTRUMENTS_3D}
      initial={String(initialFocus || initialInstrument || "sam").toLowerCase()}
      subtitles={{
        uk: "Інтерактивний 360° огляд зонда Hayabusa2, горна SAM, ударника SCI, камер ONC та іонних рушіїв μ10",
        en: "Interactive 360° inspection of Hayabusa2, SAM sampler horn, SCI kinetic impactor, ONC cameras, and μ10 ion engines"
      }}
      onClose={onClose}
    />
  );
}
