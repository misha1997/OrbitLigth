import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";

const MODEL_URL = "/swift/models/swift.glb";

const INSTRUMENTS_3D = [
  {
    key: "bat",
    num: "01",
    acronym: "BAT",
    position: [0, 0.28125, 0.15625],
    nameUk: "Телескоп Попередження про Спалахи (BAT)",
    nameEn: "Burst Alert Telescope (BAT)",
    tagUk: "ШИРОКОКУТНИЙ ГАММА-МОНІТОР 1.4 SR",
    tagEn: "WIDE-FIELD 1.4 SR HARD X-RAY MONITOR",
    contractor: "NASA Goddard Space Flight Center & LANL",
    specsUk: "52 000 плиток Pb • 32 768 пікселів CdZnTe • 2.7 м² апертура • Поле 1.4 sr",
    specsEn: "52,000 lead tiles • 32,768 CdZnTe pixels • 2.7 m² aperture • 1.4 sr FOV",
    descUk:
      "Гамма-телескоп кодованої апертури (15–150 кеВ). Відстежує одну шосту всього неба одночасно. За 5 секунд реконструює положення спалаху з точністю 1–4 кутові мінути, передає алярм через TDRSS і запускає автономний поворот платформи.",
    descEn:
      "Wide-field coded-aperture hard X-ray imager (15–150 keV) surveying 1/6th of the sky simultaneously. Calculates burst position within 5 seconds to 1-4 arcmin precision, triggering the autonomous slew command.",
  },
  {
    key: "xrt",
    num: "02",
    acronym: "XRT",
    position: [0.09375, 0.09375, 0.21875],
    nameUk: "Рентгенівський Телескоп Вольтера I (XRT)",
    nameEn: "Wolter I X-Ray Telescope (XRT)",
    tagUk: "ОПТИКА ВОЛЬТЕРА I ТА ПЗЗ-СПЕКТРОСКОПІЯ",
    tagEn: "WOLTER I GRAZING INCIDENCE SPECTROMETER",
    contractor: "Penn State, Leicester University & INAF-OAB",
    specsUk: "12 вкладених золотих дзеркал Вольтера I • Фокус 3.5 м • CCD-22 e2v • 3–5″ точність",
    specsEn: "12 nested Wolter I gold mirrors • 3.5m focal length • e2v CCD-22 • 3-5 arcsec lock",
    descUk:
      "Фокусуючий телескоп косого падіння (0.2–10 кеВ). Автоматично захоплює джерело після повороту апарата, уточнює координати до 3–5 кутових секунд і знімає криву спаду рентгенівського післясвітіння протягом днів і тижнів.",
    descEn:
      "Grazing-incidence Wolter I telescope focusing 0.2-10 keV photons onto an e2v CCD-22 sensor. Pinpoints burst coordinates down to 3-5 arcseconds and measures afterglow decay light curves.",
  },
  {
    key: "uvot",
    num: "03",
    acronym: "UVOT",
    position: [-0.09375, 0.09375, 0.21875],
    nameUk: "Ультрафіолетовий та Оптичний Телескоп (UVOT)",
    nameEn: "Ultraviolet / Optical Telescope (UVOT)",
    tagUk: "30-СМ РІЧІ-КРЕТЬЄН ІЗ ПІДСИЛЮВАЧЕМ MCP",
    tagEn: "30-CM RITCHEY-CHRÉTIEN WITH MCP INTENSIFIER",
    contractor: "Mullard Space Science Laboratory (MSSL) & Penn State",
    specsUk: "Діаметр 30 см (f/12.7) • 17 фільтрів і грізмів • MCP-CCD • Ліміт 24.0 mag",
    specsEn: "30 cm aperture (f/12.7) • 17 filters & grisms • MCP-CCD • 24.0 mag limit",
    descUk:
      "Оптичний та ультрафіолетовий телескоп Річі-Кретьєна (170–650 нм). Оснащений колесом на 17 позицій (фільтри V, B, U, UVW1, UVM2, UVW2 та дифракційні гратки). Виявляє оптичне післясвітіння з субсекундною точністю 0.5″.",
    descEn:
      "Modified Ritchey-Chrétien telescope co-aligned with XRT. Equipped with a 17-position filter wheel to resolve optical/UV afterglow down to 24th magnitude with 0.5-arcsecond accuracy.",
  },
  {
    key: "bus",
    num: "04",
    acronym: "BUS & WHEELS",
    position: [0, -0.21875, 0],
    nameUk: "Службовий Модуль та 4 Маховики Орієнтації",
    nameEn: "Spacecraft Bus & 4 Reaction Wheels",
    tagUk: "МАХОВИКИ ШВИДКОГО ПОВОРОТУ 50° ЗА <50 СЕК",
    tagEn: "HIGH-MOMENTUM RAPID-RESPONSE SLEW BUS",
    contractor: "Spectrum Astro / General Dynamics",
    specsUk: "4 маховики надвисокого моменту • Процесор RAD6000 • Маса 1 525 кг • 300 000+ поворотів",
    specsEn: "4 high-momentum wheels • RAD6000 flight computer • 1,525 kg mass • 300,000+ slews",
    descUk:
      "Високоманеврена службова платформа. 4 потужні реакційні маховики та магнітні гіроорбітатори розвертають 1.5-тонний апарат на 50 градусів за менш ніж 50 секунд без використання ракетного палива.",
    descEn:
      "Agile rapid-response satellite platform. Four high-momentum reaction wheels and magnetic torquers pivot the 1.5-tonne body across 50 degrees in under 50 seconds without consuming propellant.",
  },
  {
    key: "arrays",
    num: "05",
    acronym: "ARRAYS",
    position: [0.46, -0.05, 0.0],
    nameUk: "Двокрилі Сонячні Батареї GaAs (1 040 Вт)",
    nameEn: "Twin GaAs Photovoltaic Solar Arrays (1,040 W)",
    tagUk: "ЕНЕРГОЖИВЛЕННЯ ОБСЕРВАТОРІЇ",
    tagEn: "SOLAR POWER GENERATION",
    contractor: "Spectrum Astro / Northrop Grumman",
    specsUk: "Арсенід галію (GaAs) • Потужність 1 040 Вт • Розмах 5.4 м • Батарея Ni-H₂",
    specsEn: "Gallium Arsenide (GaAs) • 1,040 W output • 5.4 m wingspan • Ni-H₂ battery",
    descUk:
      "Два симетричні крила фотоелементів на основі арсеніду галію та нікель-водневий акумулятор ємністю 80 А·год забезпечують безперебійне живлення трьох телескопів та силових маховиків під час нічної тіні орбіти LEO.",
    descEn:
      "Twin symmetrical gallium-arsenide solar wings paired with an 80 Ah nickel-hydrogen battery sustain all three telescopes and high-torque reaction wheels through LEO orbital eclipse phases.",
  },
  {
    key: "tdrss",
    num: "06",
    acronym: "TDRSS LINK",
    position: [0.0, -0.32, 0.14],
    nameUk: "Транспондер TDRSS S-Band та Зоряні Датчики",
    nameEn: "TDRSS S-Band Alert Transponder & Star Trackers",
    tagUk: "МИТТЄВИЙ КОСМІЧНИЙ АЛЯРМ (<15 СЕК)",
    tagEn: "INSTANTANEOUS SPACE ALERT RELAY (<15S)",
    contractor: "NASA GSFC / Space Network",
    specsUk: "Частота 2.287 ГГц S-band • Затримка алярму < 15 с • Скидання 2.25 Мбіт/с (Малінді)",
    specsEn: "2.287 GHz S-band • Alert latency < 15 s • 2.25 Mbps science downlink (Malindi)",
    descUk:
      "Всеспрямовані антени S-діапазону миттєво передають координати нового гамма-спалаху через геостаціонарні супутники NASA TDRSS до мережі GCN, сповіщаючи обсерваторії Землі менш ніж за 15 секунд.",
    descEn:
      "Omnidirectional S-band phased transponders beam burst coordinates immediately to geostationary NASA TDRSS satellites, broadcasting GCN alerts worldwide in under 15 seconds.",
  },
];

export default function SwiftFullscreen3D({ initialFocus, initialInstrument = "bat", onClose }) {
  return (
    <MissionFullscreenLab
      name="Swift"
      title="NEIL GEHRELS SWIFT OBSERVATORY"
      agency="NASA / ASI / UKSA"
      url={MODEL_URL}
      instruments={INSTRUMENTS_3D}
      initial={initialFocus || initialInstrument || "bat"}
      subtitles={{
        uk: "Інтерактивний 360° огляд обсерваторії Swift, кодованої маски BAT та телескопів XRT/UVOT",
        en: "Interactive 360° inspection of Swift observatory, BAT coded mask, and XRT/UVOT optics",
      }}
      onClose={onClose}
    />
  );
}
