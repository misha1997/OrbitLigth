import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "gehrels-2004-swift",
    code: "NASA-SWIFT-01",
    org: "The Astrophysical Journal",
    badgeUk: "УСТАНОВЧА МОНОГРАФІЯ МІСІЇ",
    badgeEn: "FOUNDATIONAL MISSION PAPER",
    titleUk: "The Swift Gamma-Ray Burst Mission: Концепція та архітектура обсерваторії",
    titleEn: "The Swift Gamma-Ray Burst Mission",
    author: "N. Gehrels, G. Chincarini, P. Giommi, et al.",
    year: "2004",
    doi: "10.1086/422091",
    url: "https://doi.org/10.1086/422091",
    descUk:
      "Головна установча наукова праця д-ра Ніла Герельса та міжнародної команди: детальний опис концепції швидкого автономного перенаведення, поєднання ширококутного гамма-телескопа BAT із вузькокутними XRT та UVOT, а також архітектура сповіщень через мережу TDRSS.",
    descEn:
      "The definitive mission paper led by Dr. Neil Gehrels detailing the multi-wavelength rapid-response architecture, co-aligned BAT, XRT, and UVOT payload, and autonomous alert pipeline via NASA TDRSS.",
  },
  {
    id: "racusin-2008-naked-eye",
    code: "NATURE-GRB-080319B",
    org: "Nature",
    badgeUk: "РЕКОРД НЕОЗБРОЄНОГО ОКА",
    badgeEn: "NAKED-EYE BURST RECORD",
    titleUk: "Broadband observations of the naked-eye gamma-ray burst GRB 080319B",
    titleEn: "Broadband observations of the naked-eye gamma-ray burst GRB 080319B",
    author: "J. L. Racusin, S. V. Karpov, M. Sokolowski, et al.",
    year: "2008",
    doi: "10.1038/nature07270",
    url: "https://doi.org/10.1038/nature07270",
    descUk:
      "Сенсаційна публікація в Nature про реєстрацію найяскравішого оптичного спалаху: на відстані 7.5 млрд світлових років післясвітіння досягло видимої величини 5.3 mag завдяки надвузькому релятивістському джету (кут 0.4°), спрямованому точно на Землю.",
    descEn:
      "Landmark Nature paper reporting the unprecedented magnitude 5.3 naked-eye optical flash from 7.5 billion light-years away, constrained by a dual-component relativistic jet with an ultra-narrow 0.4-degree core.",
  },
  {
    id: "evans-2017-kilonova",
    code: "SCIENCE-GW170817",
    org: "Science",
    badgeUk: "МУЛЬТИМЕСЕНДЖЕРНА КІЛОНОВА",
    badgeEn: "MULTI-MESSENGER KILONOVA",
    titleUk: "Swift and NuSTAR observations of GW170817: Виявлення післясвітіння кілонової",
    titleEn: "Swift and NuSTAR observations of GW170817: Detection of a blue kilonova",
    author: "P. A. Evans, S. B. Cenko, J. A. Kennea, et al.",
    year: "2017",
    doi: "10.1126/science.aap9580",
    url: "https://doi.org/10.1126/science.aap9580",
    descUk:
      "Історична публікація в журналі Science: швидке ультрафіолетове та рентгенівське сканування локалізації гравітаційних хвиль LIGO/Virgo за допомогою Swift виявило народження радіоактивної кілонової AT2017gfo при злитті двох нейтронних зір.",
    descEn:
      "Pivotal Science article documenting Swift's rapid UV and X-ray mapping of the LIGO/Virgo gravitational-wave error box, securing the earliest ultraviolet detections of the radioactive kilonova AT2017gfo.",
  },
  {
    id: "laskar-2023-boat",
    code: "APJL-GRB-221009A",
    org: "The Astrophysical Journal Letters",
    badgeUk: "СПАЛАХ ТИСЯЧОЛІТТЯ (THE BOAT)",
    badgeEn: "THE BOAT RECORD AFTERGLOW",
    titleUk: "Післясвітіння GRB 221009A від радіохвиль до гамма-променів",
    titleEn: "The Radio to GeV Afterglow of GRB 221009A",
    author: "T. Laskar et al.",
    year: "2023",
    doi: "10.3847/2041-8213/acbfad",
    url: "https://doi.org/10.3847/2041-8213/acbfad",
    descUk:
      "Аналіз післясвітіння GRB 221009A від радіохвиль до гамма-променів із використанням спостережень Swift XRT та інших телескопів.",
    descEn:
      "Analysis of the radio-to-gamma-ray afterglow of GRB 221009A using observations from Swift XRT and other telescopes.",
  },
  {
    id: "barthelmy-2005-bat",
    code: "SSR-BAT-HARDWARE",
    org: "Space Science Reviews",
    badgeUk: "ГАММА-ТЕЛЕСКОП BAT",
    badgeEn: "BAT INSTRUMENT ARCHITECTURE",
    titleUk: "The Burst Alert Telescope (BAT) on the Swift Mid-Explorer Mission",
    titleEn: "The Burst Alert Telescope (BAT) on the Swift Midex Mission",
    author: "S. D. Barthelmy, L. M. Barbier, J. R. Cummings, et al.",
    year: "2005",
    doi: "10.1007/s11214-005-5096-3",
    url: "https://doi.org/10.1007/s11214-005-5096-3",
    descUk:
      "Фундаментальний інженерний опис телескопа BAT: 2.7 м² кодована маска з 52 000 свинцевих плиток, масив із 32 768 напівпровідникових пікселів CZT, алгоритми швидкої FFT-деконволюції та тригерні фільтри спалахів.",
    descEn:
      "The definitive optomechanical instrument paper for BAT: 2.7 m² lead coded aperture mask, 32,768 CZT semiconductor pixels, and automated flight deconvolution software.",
  },
  {
    id: "burrows-2005-xrt",
    code: "SSR-XRT-HARDWARE",
    org: "Space Science Reviews",
    badgeUk: "РЕНТГЕНІВСЬКИЙ ТЕЛЕСКОП XRT",
    badgeEn: "XRT INSTRUMENT ARCHITECTURE",
    titleUk: "The Swift X-Ray Telescope",
    titleEn: "The Swift X-Ray Telescope",
    author: "D. N. Burrows, J. E. Hill, J. A. Nousek, et al.",
    year: "2005",
    doi: "10.1007/s11214-005-5097-2",
    url: "https://doi.org/10.1007/s11214-005-5097-2",
    descUk:
      "Опис оптики косого падіння Вольтера I (12 вкладених золочених оболонок), охолоджуваного ПЗЗ-сенсора e2v CCD-22 та систем автоматичного розрахунку кривих згасання післясвітіння у діапазоні 0.2–10 кеВ.",
    descEn:
      "Technical specifications of Swift's grazing-incidence Wolter I optics (12 nested gold mirrors), thermoelectrically cooled e2v CCD-22 detector, and automated afterglow decay monitoring in the 0.2-10 keV band.",
  },
  {
    id: "roming-2005-uvot",
    code: "SSR-UVOT-HARDWARE",
    org: "Space Science Reviews",
    badgeUk: "ОПТИЧНИЙ / УФ ТЕЛЕСКОП UVOT",
    badgeEn: "UVOT INSTRUMENT ARCHITECTURE",
    titleUk: "The Swift Ultra-Violet/Optical Telescope",
    titleEn: "The Swift Ultra-Violet/Optical Telescope",
    author: "P. W. A. Roming, T. E. Kennedy, K. O. Mason, et al.",
    year: "2005",
    doi: "10.1007/s11214-005-5095-4",
    url: "https://doi.org/10.1007/s11214-005-5095-4",
    descUk:
      "Технічна стаття про оптичний телескоп Річі-Кретьєна (30 см), колесо на 17 фільтрів, мікроканальну пластину (MCP) із підсилювачем зображення та виявлення післясвітіння до 24-ї зоряної величини.",
    descEn:
      "Optomechanical review of the 30-cm modified Ritchey-Chrétien telescope, 17-position filter wheel, microchannel plate intensified CCD detector, and sub-arcsecond positioning of transients.",
  },
  {
    id: "swift-gsfc",
    code: "Swift",
    org: "NASA / GSFC",
    badgeUk: "СТОРІНКА МІСІЇ",
    badgeEn: "MISSION SITE",
    titleUk: "Місія Swift",
    titleEn: "Swift mission",
    author: "NASA / GSFC",
    url: "https://swift.gsfc.nasa.gov/",
    descUk: "Документація обсерваторії, новини місії та матеріали для спостерігачів.",
    descEn: "Observatory documentation, mission updates and resources for observers.",
  },
  {
    id: "swift-heasarc",
    code: "HEASARC",
    org: "NASA / GSFC",
    badgeUk: "НАУКОВИЙ АРХІВ",
    badgeEn: "SCIENCE ARCHIVE",
    titleUk: "Архів наукових спостережень Swift",
    titleEn: "Swift science observation archive",
    author: "NASA / GSFC",
    url: "https://heasarc.gsfc.nasa.gov/W3Browse/swiftbrowse-help.html",
    descUk: "Інструкція з пошуку даних Swift за приладом, назвою цілі або координатами.",
    descEn: "How to search the Swift archive by instrument, target name or coordinates.",
  },
];

export default function SwiftSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="NASA / GSFC" archive="HEASARC Swift Archive"
    description={{ uk: "Публікації про прилади Swift та гамма-спалахи, а також відкритий архів спостережень.", en: "Papers on Swift’s instruments and gamma-ray bursts, alongside the public observation archive." }} />;
}
