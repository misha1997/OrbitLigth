import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";

const MODEL_URL = "/soho/models/soho.glb";

const INSTRUMENTS_3D = [
  {
    key: "lasco",
    num: "01",
    acronym: "LASCO",
    position: [0.08, 0.22, 0.12],
    nameUk: "Ширококутний спектрометричний коронограф LASCO (C2/C3)",
    nameEn: "Large Angle and Spectrometric Coronagraph (LASCO C2/C3)",
    tagUk: "СОНЯЧНИЙ КОРОНОГРАФ",
    tagEn: "SOLAR CORONAGRAPH",
    contractor: "Naval Research Laboratory (NRL) & Max Planck MPS",
    specsUk: "Поле 1.5–32 R☉ • Оптичний діапазон 400–850 нм • 39.5 кг • 42 Вт",
    specsEn: "1.5–32 R☉ FOV • 400–850 nm optical • 39.5 kg • 42 W",
    descUk:
      "Два телескопи-коронографи зі штучним затемненням сонця. Фіксують корональні викиди маси (CME) та відкрили понад 5000 навколосонячних комет родини Крейца.",
    descEn:
      "Two externally occulted coronagraphs creating an ongoing artificial eclipse. Discovered over 5,000 sungrazing comets and tracks geoeffective CME shock fronts.",
  },
  {
    key: "eit",
    num: "02",
    acronym: "EIT",
    position: [-0.08, 0.22, 0.12],
    nameUk: "Телескоп екстремального ультрафіолетового діапазону EIT",
    nameEn: "Extreme ultraviolet Imaging Telescope (EIT)",
    tagUk: "ЕКСТРЕМАЛЬНИЙ УФ",
    tagEn: "EXTREME ULTRAVIOLET",
    contractor: "NASA GSFC & Institut d'Astrophysique Spatiale",
    specsUk: "4 канали (171, 195, 284, 304 Å) • 60 000 – 2 000 000 K • 16.8 кг",
    specsEn: "4 channels (171, 195, 284, 304 Å) • 60,000 to 2M K • 16.8 kg",
    descUk:
      "Отримує високороздільні знімки сонячної хромосфери, перехідної зони та корони на 4 довжинах хвиль. Відкрив глобальні корональні цунамі та хвилі Мортона.",
    descEn:
      "Images the solar atmosphere in 4 emission lines spanning 60,000 to 2M Kelvin. Discovered global coronal shock fronts and magnetic loops.",
  },
  {
    key: "mdi",
    num: "03",
    acronym: "MDI",
    position: [0.0, 0.14, 0.15],
    nameUk: "Прилад вимірювання ефекту Доплера Майкельсона MDI",
    nameEn: "Michelson Doppler Imager (MDI)",
    tagUk: "ГЕЛІОСЕЙСМОЛОГІЯ ТА МАГНІТНІ ПОЛЯ",
    tagEn: "HELIOSEISMOLOGY & MAGNETOGRAM",
    contractor: "Stanford University & Lockheed Martin",
    specsUk: "Лінія Ni I 676.8 нм • Роздільність 4 кут. сек • 56.4 кг • 52 Вт",
    specsEn: "Ni I 676.8 nm line • 4 arcsec resolution • 56.4 kg • 52 W",
    descUk:
      "Вимірював вертикальні звукові коливання фотосфери для зазирання всередину Сонця та складання карт підповерхневих звукових хвиль і тахоклину.",
    descEn:
      "Recorded photospheric velocity oscillations to probe the solar interior via acoustic waves, mapping the internal tachocline boundary.",
  },
  {
    key: "celias",
    num: "04",
    acronym: "CELIAS",
    position: [-0.18, 0.02, 0.06],
    nameUk: "Аналізатор складу сонячного вітру CELIAS",
    nameEn: "Charge, Element, and Isotope Analysis System",
    tagUk: "ПЛАЗМА СОНЯЧНОГО ВІТРУ",
    tagEn: "SOLAR WIND SPECTROMETER",
    contractor: "University of Bern & Max Planck MPE",
    specsUk: "Енергія 0.1 – 1000 кеВ • Ізотопи 3He/4He • 22 кг • 21 Вт",
    specsEn: "0.1 – 1000 keV range • 3He/4He isotope ratios • 22 kg • 21 W",
    descUk:
      "Аналізує масу, швидкість та заряд іонів сонячного вітру від водню до заліза. Визначає температуру корони в точці виходу плазмового потоку.",
    descEn:
      "Measures ion mass, speed, and charge state from hydrogen to iron, diagnosing coronal temperatures at plasma acceleration sources.",
  },
  {
    key: "swan",
    num: "05",
    acronym: "SWAN",
    position: [0.18, 0.14, -0.06],
    nameUk: "УФ-картограф анізотропії сонячного вітру SWAN",
    nameEn: "Solar Wind Anisotropies (SWAN)",
    tagUk: "ЛАЙМАН-АЛЬФА КАРТОГРАФ",
    tagEn: "LYMAN-ALPHA SKY MAPPER",
    contractor: "Service d'Aéronomie (CNRS) & FMI Finland",
    specsUk: "Лінія H Lyman-α (121.6 нм) • 4π огляд усього неба • 12.7 кг",
    specsEn: "H Lyman-α (121.6 nm) • 4π all-sky coverage • 12.7 kg",
    descUk:
      "Картографує розсіяне світло міжзоряного водню по всьому небу, визначаючи 3D-розподіл сонячного вітру у високих широтах та відкриваючи комети Свона.",
    descEn:
      "Scans the backscattered ultraviolet glow of interstellar hydrogen, tracing the 3D latitude distribution of solar wind.",
  },
  {
    key: "golf_virgo",
    num: "06",
    acronym: "GOLF/VIRGO",
    position: [0.0, 0.12, -0.15],
    nameUk: "Комплекс коливань ядра GOLF та радіометр VIRGO",
    nameEn: "Global Core Oscillations (GOLF) & VIRGO Radiometer",
    tagUk: "ГЛИБИННЕ ЯДРО ТА ІРРАДІАЦІЯ",
    tagEn: "SOLAR CORE & IRRADIANCE",
    contractor: "IAS France & PMOD/WRC Switzerland",
    specsUk: "Резонанс Na D1/D2 • Сонячна постійна 1361 Вт/м² • 42.5 кг (разом)",
    specsEn: "Na D1/D2 resonance • Solar constant 1361 W/m² • 42.5 kg combined",
    descUk:
      "Зондують термоядерне ядро Сонця за допомогою глобальних радіальних коливань низьких частот та безперервно вимірюють точну сонячну постійну понад 30 років.",
    descEn:
      "Probes the thermonuclear core using global low-frequency oscillations and tracks Total Solar Irradiance across 3 decades.",
  },
  {
    key: "arrays",
    num: "07",
    acronym: "ARRAYS",
    position: [0.65, -0.28, 0.0],
    nameUk: "Подвійні сонячні батареї (1150 Вт)",
    nameEn: "Dual Photovoltaic Solar Arrays",
    tagUk: "ЕНЕРГОЖИВЛЕННЯ ОБСЕРВАТОРІЇ",
    tagEn: "POWER GENERATION",
    contractor: "Matra Marconi Space",
    specsUk: "Кремнієві фотоелементи • 1150 Вт на старті • розмах ~9.5 м",
    specsEn: "Silicon photovoltaic cells • 1,150 W at launch • ~9.5 m wingspan",
    descUk:
      "Два симетричних крила забезпечують безперебійне живлення всіх 12 інструментів та сервісного модуля на орбіті навколо точки Лагранжа L1.",
    descEn:
      "Twin symmetrical solar wings providing continuous electrical power for all 12 scientific instruments and spacecraft bus subsystems.",
  },
  {
    key: "hga",
    num: "08",
    acronym: "HGA",
    position: [0.0, -0.25, -0.16],
    nameUk: "Гостронаправлена параболічна антена HGA",
    nameEn: "Steerable High-Gain Antenna (HGA)",
    tagUk: "ЗВ'ЯЗОК З ЗЕМЛЕЮ (DSN)",
    tagEn: "EARTH TELECOMMUNICATIONS",
    contractor: "Alcatel Espace",
    specsUk: "Діаметр 0.8 м • S-діапазон та X-діапазон • до 246 кбіт/с",
    specsEn: "0.8 m diameter • S-band & X-band • downlink up to 246 kbps",
    descUk:
      "Спрямована на Землю для передачі наукових зображень високої роздільності на станції Deep Space Network (DSN) у Голдстоуні, Мадриді та Канберрі.",
    descEn:
      "Steerable dish beamed toward Earth downlinking full-frame science imagery to NASA's Deep Space Network ground tracking stations.",
  },
];

export default function SohoFullscreen3D({ initialInstrument = "lasco", onClose }) {
  return <MissionFullscreenLab name="SOHO" title="SOHO OBSERVATORY" agency="ESA / NASA" url={MODEL_URL}
    instruments={INSTRUMENTS_3D} initial={initialInstrument} subtitles={{ uk: "Інтерактивний 360° огляд сонячної обсерваторії та підсвічування наукових приладів", en: "Interactive 360° solar observatory inspection & instrument highlighting" }} onClose={onClose} />;
}
