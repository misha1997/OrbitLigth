import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SDO_SOURCES = [
  {
    id: "pesnell-2012-solar-physics",
    code: "SPRINGER-SDO-01",
    org: "Solar Physics",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ОГЛЯД МІСІЇ",
    badgeEn: "MISSION ARCHITECTURE",
    titleUk: "The Solar Dynamics Observatory (SDO): Архітектура, цілі та операції",
    titleEn: "The Solar Dynamics Observatory (SDO): Overview of Science & Spacecraft",
    author: "W. Dean Pesnell, B. J. Thompson, P. C. Chamberlin",
    year: "2012",
    doi: "10.1007/s11207-011-9841-3",
    url: "https://doi.org/10.1007/s11207-011-9841-3",
    descUk:
      "Головна установча монографія керівника місії: повний опис похилої геосинхронної орбіти 28.5°, безперервного каналу зв'язку Ka-діапазону 130 Мбіт/с на White Sands та концепції Living with a Star.",
    descEn:
      "Definitive peer-reviewed mission blueprint detailing the inclined GEO orbit profile, continuous 130 Mbps Ka-band microwave downlink to White Sands, and payload operations.",
  },
  {
    id: "lemen-2012-aia",
    code: "LMSAL-AIA-01",
    org: "Solar Physics",
    badgeUk: "4-ТЕЛЕСКОПНИЙ МАСИВ 4K",
    badgeEn: "4K EUV TELESCOPE ARRAY",
    titleUk: "The Atmospheric Imaging Assembly (AIA) on the Solar Dynamics Observatory",
    titleEn: "The Atmospheric Imaging Assembly (AIA) on the Solar Dynamics Observatory",
    author: "J. R. Lemen, A. M. Title, D. J. Akin, P. F. Boerner, et al.",
    year: "2012",
    doi: "10.1007/s11207-011-9776-8",
    url: "https://doi.org/10.1007/s11207-011-9776-8",
    descUk:
      "Повний технічний та оптичний паспорт 4 телескопів AIA: 10 вузькосмугових каналів, багатошарові Mo/Si покриття дзеркал, 4096×4096 ПЗЗ-матриці та синхронний темп 12 секунд.",
    descEn:
      "Complete technical and optical passport of the 4 AIA telescopes: 10 narrow-band channels, normal-incidence multilayer mirrors, 4096×4096 CCDs, and 12-second cadence.",
  },
  {
    id: "scherrer-2012-hmi",
    code: "STANFORD-HMI-01",
    org: "Solar Physics",
    badgeUk: "ВЕКТОРНИЙ МАГНІТОГРАФ ТА ГЕЛІОСЕЙСМОЛОГ",
    badgeEn: "VECTOR MAGNETOGRAPH & HELIOSEISMOLOGY",
    titleUk: "The Helioseismic and Magnetic Imager (HMI) Investigation on SDO",
    titleEn: "The Helioseismic and Magnetic Imager (HMI) Investigation on SDO",
    author: "P. H. Scherrer, J. Schou, R. I. Bush, A. G. Kosovichev, et al.",
    year: "2012",
    doi: "10.1007/s11207-011-9834-2",
    url: "https://doi.org/10.1007/s11207-011-9834-2",
    descUk:
      "Науковий опис інструмента HMI: вимірювання ефекту Зеемана у лінії Fe I 6173 Å, векторне магнітне поле фотосфери та акустична голографія для виявлення плям на зворотному боці Сонця.",
    descEn:
      "Definitive description of the HMI instrument: Zeeman splitting in Fe I 6173 Å, full-disk vector magnetograms, and seismic holography imaging far-side solar activity.",
  },
  {
    id: "woods-2012-eve",
    code: "LASP-EVE-01",
    org: "Solar Physics",
    badgeUk: "СПЕКТРОФОТОМЕТР ЕКСТРЕМАЛЬНОГО УФ",
    badgeEn: "EXTREME UV VARIABILITY",
    titleUk: "Extreme Ultraviolet Variability Experiment (EVE) on the SDO Mission",
    titleEn: "Extreme Ultraviolet Variability Experiment (EVE) on the SDO Mission",
    author: "T. N. Woods, F. G. Eparvier, R. Hock, A. R. Jones, et al.",
    year: "2012",
    doi: "10.1007/s11207-009-9487-6",
    url: "https://doi.org/10.1007/s11207-009-9487-6",
    descUk:
      "Спектрометрія сонячного іонізуючого випромінювання у діапазоні 1–105 нм з суб-ангстремною точністю для моделювання відгуку термосфери та іоносфери Землі.",
    descEn:
      "Details EVE EUV spectrophotometry across 1–105 nm with sub-Angstrom precision for modeling terrestrial thermospheric and ionospheric density responses.",
  },
  {
    id: "nasa-gsfc-portal",
    code: "NASA-GSFC-SDO",
    org: "NASA GSFC",
    badgeUk: "ОФІЦІЙНИЙ ПОРТАЛ МІСІЇ",
    badgeEn: "MISSION OPERATIONS HUB",
    titleUk: "Офіційний портал операцій SDO (NASA Goddard Space Flight Center)",
    titleEn: "NASA GSFC Solar Dynamics Observatory Mission Gateway",
    author: "NASA Goddard Space Flight Center",
    year: "2026",
    doi: "SDO-GSFC-NRT",
    url: "https://sdo.gsfc.nasa.gov/",
    descUk:
      "Головний оперативний центр SDO: відкритий щохвилинний потік Near-Real-Time знімків, сонячні мозаїки 4K, інструмент AIA/HMI Browser та наукові пресрелізи.",
    descEn:
      "Primary operational headquarters: Near-Real-Time 4K solar imagery streams, full-disk mosaics, AIA/HMI interactive viewer, and flight status dispatches.",
  },
  {
    id: "stanford-jsoc-drms",
    code: "STANFORD-JSOC-01",
    org: "Stanford University",
    badgeUk: "ПЕРВИННИЙ НАУКОВИЙ АРХІВ DRMS",
    badgeEn: "PRIMARY SCIENCE REPOSITORY",
    titleUk: "Stanford Joint Science Operations Center (JSOC DRMS / NetDRMS)",
    titleEn: "Stanford Joint Science Operations Center (JSOC DRMS / NetDRMS)",
    author: "Stanford University & LMSAL",
    year: "2026",
    doi: "JSOC-STANFORD-DRMS",
    url: "http://jsoc.stanford.edu/",
    descUk:
      "Головне каліброване сховище сирих даних місії: понад 450 млн наукових FITS-файлів, підтримка запитів через SunPy/VSO та калькулятор векторного поля.",
    descEn:
      "Authoritative open science archive housing calibrated Level 1.5 FITS files (>450M frames) with direct Python SunPy / VSO queries and magnetic field maps.",
  },
];

export default function SdoSourcesVault() {
  return <MissionSourcesVault sources={SDO_SOURCES} agency="NASA / SDO" archive="Joint Science Operations Center"
    description={["Описи приладів AIA, HMI й EVE та офіційні архіви зображень Сонця.", "AIA, HMI and EVE instrument papers and official solar image archives."]} copyMode="doi" />;
}
