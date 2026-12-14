import MissionBibliography from "../../components/missions/MissionBibliography";

const FERMI_SOURCES = [
  {
    id: "atwood-2009-lat",
    code: "APJ-LAT-01",
    org: "The Astrophysical Journal",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ПАСПОРТ ТЕЛЕСКОПА LAT",
    badgeEn: "PRIMARY LAT INSTRUMENT PAPER",
    titleUk: "The Large Area Telescope on the Fermi Gamma-ray Space Telescope Mission",
    titleEn: "The Large Area Telescope on the Fermi Gamma-ray Space Telescope Mission",
    author: "W. B. Atwood, A. A. Abdo, M. Ackermann, et al. (Fermi LAT Collaboration)",
    year: "2009",
    doi: "10.1088/0004-637X/697/2/1071",
    url: "https://doi.org/10.1088/0004-637X/697/2/1071",
    descUk:
      "Установча монографія розробників телескопа LAT: повний опис 16-вежового кремнієвого трекера, калориметра з йодиду цезію (CsI), тригерної системи та калібрування діапазону 20 МеВ – 300 ГеВ.",
    descEn:
      "Definitive technical instrument paper for the Large Area Telescope: pair-conversion silicon strip trackers, CsI crystal calorimeter, anti-coincidence detector, and on-orbit calibrations.",
    category: "papers",
  },
  {
    id: "meegan-2009-gbm",
    code: "APJ-GBM-01",
    org: "The Astrophysical Journal",
    badgeUk: "ПАСПОРТ МОНІТОРА СПАЛАХІВ GBM",
    badgeEn: "PRIMARY GBM INSTRUMENT PAPER",
    titleUk: "The Fermi Gamma-ray Burst Monitor",
    titleEn: "The Fermi Gamma-ray Burst Monitor",
    author: "C. Meegan, G. Lichti, P. N. Bhat, E. Bissaldi, et al.",
    year: "2009",
    doi: "10.1088/0004-637X/702/1/791",
    url: "https://doi.org/10.1088/0004-637X/702/1/791",
    descUk:
      "Офіційний опис комплексу моніторингу гамма-спалахів GBM: 12 кристалів NaI та 2 кристали BGO, алгоритми автономного розрахунку координат на борту та затримка сповіщень менше 15 секунд.",
    descEn:
      "Complete design and performance description of the Fermi GBM: 12 NaI detectors, 2 BGO crystals, autonomous trigger software, and rapid GCN distribution architecture.",
    category: "papers",
  },
  {
    id: "su-2010-bubbles",
    code: "APJ-BUBBLES-01",
    org: "The Astrophysical Journal",
    badgeUk: "ВІДКРИТТЯ БУЛЬБАШОК ФЕРМІ",
    badgeEn: "FERMI BUBBLES DISCOVERY",
    titleUk: "Giant Gamma-ray Bubbles from Fermi-LAT: Active Galactic Nucleus Activity or Bipolar Galactic Wind?",
    titleEn: "Giant Gamma-ray Bubbles from Fermi-LAT: Active Galactic Nucleus Activity or Bipolar Galactic Wind?",
    author: "Meng Su, Tracy R. Slatyer, Douglas P. Finkbeiner",
    year: "2010",
    doi: "10.1088/0004-637X/724/2/1044",
    url: "https://doi.org/10.1088/0004-637X/724/2/1044",
    descUk:
      "Епохальна стаття про виявлення велетенських Бульбашок Фермі заввишки 25 000 св. років над і під площиною Галактики. Доказ існування стародавнього релятивістського джета з Sgr A*.",
    descEn:
      "Landmark discovery paper unveiling the 25,000 light-year bilateral Fermi Bubbles projecting perpendicularly from the galactic center, proving energetic jet activity from Sgr A*.",
    category: "papers",
  },
  {
    id: "abbott-2017-gw170817",
    code: "APJL-GW170817-01",
    org: "The Astrophysical Journal Letters",
    badgeUk: "МУЛЬТИМЕСЕНДЖЕРНИЙ ТРІУМФ",
    badgeEn: "MULTI-MESSENGER BREAKTHROUGH",
    titleUk: "Gravitational Waves and Gamma-Rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A",
    titleEn: "Gravitational Waves and Gamma-Rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A",
    author: "B. P. Abbott et al. (LIGO Scientific, Virgo, Fermi GBM & INTEGRAL Collaborations)",
    year: "2017",
    doi: "10.3847/2041-8213/aa920c",
    url: "https://doi.org/10.3847/2041-8213/aa920c",
    descUk:
      "Спільна публікація колаборацій LIGO, Virgo та Fermi: детектування гамма-спалаху через 1.7 секунди після гравітаційної хвилі злиття двох нейтронних зір та обмеження швидкості гравітації.",
    descEn:
      "Historic joint discovery paper: Fermi GBM registration of GRB 170817A 1.7 seconds after gravitational waves from binary neutron star coalescence, verifying speed of gravity.",
    category: "papers",
  },
  {
    id: "burns-2023-boat",
    code: "APJL-BOAT-01",
    org: "The Astrophysical Journal Letters",
    badgeUk: "СПАЛАХ ТИСЯЧОЛІТТЯ (GRB 221009A)",
    badgeEn: "THE BOAT (GRB 221009A)",
    titleUk: "GRB 221009A: The BOAT (Brightest of All Time)",
    titleEn: "GRB 221009A: The BOAT (Brightest of All Time)",
    author: "E. Burns, E. Bissaldi, R. D. Preece, et al. (Fermi GBM Team)",
    year: "2023",
    doi: "10.3847/2041-8213/acc39c",
    url: "https://doi.org/10.3847/2041-8213/acc39c",
    descUk:
      "Вичерпний аналіз найпотужнішого спалаху в історії спостережень. Деталі реєстрації фотонів 99.3 ГеВ, насичення детекторів та глобальна координація спостережень.",
    descEn:
      "Comprehensive multi-detector analysis of the Brightest Of All Time, cataloging the 99.3 GeV photon recorded by Fermi LAT and establishing an isotropic equivalent energy >10⁵⁵ ergs.",
    category: "papers",
  },
  {
    id: "nasa-fssc-portal",
    code: "NASA-FSSC-01",
    org: "NASA Goddard Space Flight Center",
    badgeUk: "ОФІЦІЙНИЙ НАУКОВИЙ ПОРТАЛ",
    badgeEn: "OFFICIAL SCIENCE PORTAL",
    titleUk: "Fermi Science Support Center (FSSC)",
    titleEn: "Fermi Science Support Center (FSSC)",
    author: "NASA GSFC Astrophysics Science Division",
    year: "2026+",
    doi: null,
    url: "https://fermi.gsfc.nasa.gov/ssc/",
    descUk:
      "Центральний шлюз доступу до сирих і каліброваних наукових даних місії Fermi: інструменти аналізу Fermitools, каталоги точкових джерел 4FGL, криві блиску та орбітальні логи.",
    descEn:
      "The official central repository for Fermi mission science: Fermitools software distribution, 4FGL catalogs, photon event files, and high-energy blazar monitoring databases.",
    category: "archives",
  },
  {
    id: "slac-lat-collab",
    code: "SLAC-LAT-01",
    org: "Stanford Linear Accelerator Center (SLAC)",
    badgeUk: "ІНСТРУМЕНТАЛЬНИЙ ЦЕНТР LAT",
    badgeEn: "LAT INSTRUMENT OPERATIONS CENTER",
    titleUk: "Fermi LAT Collaboration at SLAC National Accelerator Laboratory",
    titleEn: "Fermi LAT Collaboration at SLAC National Accelerator Laboratory",
    author: "Stanford University / Department of Energy (DOE)",
    year: "2026+",
    doi: null,
    url: "https://www-glast.stanford.edu/",
    descUk:
      "Операційний центр телескопа LAT: моніторинг стану кремнієвих смужок і калориметра, реконструкція траєкторій частинок (Pass 8) та наукові бюлетені колаборації.",
    descEn:
      "The home base for LAT instrument operations at Stanford/SLAC: hardware telemetry monitoring, Pass 8 reconstruction algorithms, and international collaboration updates.",
    category: "archives",
  },
  {
    id: "nasa-heasarc-archive",
    code: "NASA-HEASARC-01",
    org: "NASA GSFC HEASARC",
    badgeUk: "АРХІВ АСТРОФІЗИКИ ВИСОКИХ ЕНЕРГІЙ",
    badgeEn: "HIGH ENERGY ASTROPHYSICS ARCHIVE",
    titleUk: "HEASARC Fermi Master Archive & Public FITS Servers",
    titleEn: "HEASARC Fermi Master Archive & Public FITS Servers",
    author: "NASA High Energy Astrophysics Science Archive Research Center",
    year: "2026+",
    doi: null,
    url: "https://heasarc.gsfc.nasa.gov/docs/fermi/",
    descUk:
      "Офіційне сховище FITS-файлів NASA: прямий доступ до подій кожного витка, кривих енергетичного спектра та пакетів калібрування CALDB для програмного забезпечення Gammapy.",
    descEn:
      "Official public FITS archive hosting raw and calibrated event lists, CALDB instrument response functions, and programmatic REST endpoints for high-energy astrophysics.",
    category: "archives",
  },
];

export default function FermiSourcesVault({ isUk }) {
  const categories = [
    { id: "all", label: isUk ? "Усі джерела" : "All Sources" },
    { id: "papers", label: isUk ? "Рецензовані публікації" : "Peer-Reviewed Journals" },
    { id: "archives", label: isUk ? "Архіви агентств" : "Official Agency Archives" },
  ];
  const sources = FERMI_SOURCES.map(source => ({
    code: source.code, label: isUk ? source.badgeUk : source.badgeEn,
    title: isUk ? source.titleUk : source.titleEn,
    description: isUk ? source.descUk : source.descEn,
    meta: [source.org, source.year, source.author].filter(Boolean).join(" · "),
    url: source.url, doi: source.doi, category: source.category,
  }));

  return <MissionBibliography eyebrow={isUk ? "Наукові джерела" : "Scientific sources"}
    title={isUk ? "Бібліографія та архіви Fermi" : "Authoritative Sources Vault: Bibliography & Primary Archives"}
    description={isUk ? "Рецензовані публікації та архіви NASA FSSC і SLAC." : "Peer-reviewed papers and primary archives from NASA FSSC and SLAC."}
    sources={sources} categories={categories} />;
}
