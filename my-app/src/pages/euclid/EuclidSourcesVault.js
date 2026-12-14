import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "scaramella-2022-wide-survey",
    code: "ESA-EUCLID-01",
    org: "Astronomy & Astrophysics",
    badgeUk: "АРХІТЕКТУРА ВЕЛИКОГО ОГЛЯДУ",
    badgeEn: "WIDE SURVEY ARCHITECTURE",
    titleUk: "Euclid preparation. I. The Euclid Wide Survey: Стратегія та геометрія огляду",
    titleEn: "Euclid preparation. I. The Euclid Wide Survey: Survey Design & Optimization",
    author: "R. Scaramella, J. Amiaux, M. Mellier, et al.",
    year: "2022",
    doi: "10.1051/0004-6361/202141938",
    url: "https://doi.org/10.1051/0004-6361/202141938",
    category: "cosmology",
    descUk:
      "Головна установча монографія Консорціуму Euclid: повний опис стратегії огляду 14 000+ кв. градусів, уникнення зодіакального пилу та площини Чумацького Шляху, а також вимоги до точності вимірювання форми 1.5 млрд галактик.",
    descEn:
      "The foundational mission design paper specifying the 14,000+ deg² survey optimization, Milky Way and zodiacal dust avoidance, and shape measurement requirements for 1.5 billion galaxies.",
  },
  {
    id: "cropper-2012-vis",
    code: "MSSL-VIS-02",
    org: "SPIE Astronomical Telescopes + Instrumentation",
    badgeUk: "ОПТИЧНА КАМЕРА VIS",
    badgeEn: "VIS 609-MP FOCAL PLANE",
    titleUk: "VIS: Фокальна площина 609 мегапікселів для вимірювання космічного зсуву",
    titleEn: "VIS: The Visible Imager for Euclid — Optics, Detectors & PSF Control",
    author: "M. Cropper, S. Cole, R. Massey, et al.",
    year: "2012",
    doi: "10.1117/12.925533",
    url: "https://doi.org/10.1117/12.925533",
    category: "vis",
    descUk:
      "Технічний опис 609-мегапіксельної матриці VIS із 36 ПЗЗ-чипів e2v: контроль функції розсіювання точки (PSF) із точністю до десятих часток відсотка та вимірювання еліптичності для слабкого гравітаційного лінзування.",
    descEn:
      "Comprehensive optomechanical paper on the 36-CCD e2v focal plane array, sub-pixel Point Spread Function (PSF) stability, and cosmic shear weak lensing measurement methodologies.",
  },
  {
    id: "maciaszek-2014-nisp",
    code: "LAM-NISP-03",
    org: "SPIE Space Telescopes and Instrumentation",
    badgeUk: "ІНФРАЧЕРВОНИЙ СПЕКТРОФОТОМЕТР",
    badgeEn: "NISP INFRARED SPECTROSCOPY",
    titleUk: "NISP: Кріогенний спектрофотометр ближнього інфрачервоного діапазону",
    titleEn: "The Euclid Near-Infrared Spectrometer and Photometer (NISP)",
    author: "T. Maciaszek, E. Prieto, C. Fabron, et al.",
    year: "2014",
    doi: "10.1117/12.2055627",
    url: "https://doi.org/10.1117/12.2055627",
    category: "nisp",
    descUk:
      "Інженерний опис приладу NISP: 16 кріогенних матриць Teledyne H2RG, охолодження до 93 К, широкосмугові фільтри Y, J, H та безщілинні дифракційні гратки (грізми) для вимірювання червоних зсувів BAO.",
    descEn:
      "Definitive engineering treatise on NISP: 16 cryogenic Teledyne H2RG detectors cooled to 93 K, broadband Y, J, H photometers, and slitless grisms for baryon acoustic oscillation redshifts.",
  },
  {
    id: "laureijs-2011-redbook",
    code: "ESA-SRE-2011-12",
    org: "European Space Agency (ESA Red Book)",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ЗВІТ ESA",
    badgeEn: "ESA DEFINITION STUDY",
    titleUk: "Euclid Definition Study Report (The Red Book): Архітектура місії",
    titleEn: "Euclid Definition Study Report (The Red Book)",
    author: "R. Laureijs, J. Amiaux, S. Arduini, et al.",
    year: "2011",
    doi: "10.48550/arXiv.1110.3193",
    url: "https://arxiv.org/abs/1110.3193",
    category: "cosmology",
    descUk:
      "Офіційний початковий установчий документ ESA, що об'єднав місії DUNE (слабке лінзування) та SPACE (баріонні осциляції) в єдину флагманську обсерваторію Euclid у точці Лагранжа L2.",
    descEn:
      "The official foundational ESA Red Book consolidating the DUNE and SPACE mission proposals into the single flagship Euclid mission at Sun-Earth Lagrange point 2.",
  },
  {
    id: "mellier-2024-ero",
    code: "A&A-ERO-2024",
    org: "Astronomy & Astrophysics",
    badgeUk: "НАУКОВІ РЕЗУЛЬТАТИ ERO",
    badgeEn: "EARLY RELEASE PERFORMANCE",
    titleUk: "Euclid. Early Release Observations: Огляд наукової продуктивності телескопа",
    titleEn: "Euclid. Early Release Observations: The Euclid Mission Performance & ERO Overview",
    author: "Y. Mellier, R. Scaramella, J. Amiaux, et al.",
    year: "2024",
    doi: "10.1051/0004-6361/202450810",
    url: "https://doi.org/10.1051/0004-6361/202450810",
    category: "ero",
    descUk:
      "Аналіз реальної продуктивності на орбіті L2 за результатами перших спостережень: відновлення світлопропускання після де-айсингу, якість зображення на всьому полі зору 0.53 кв. град та перші космологічні відкриття.",
    descEn:
      "Peer-reviewed analysis of Euclid's on-orbit performance at L2: optical throughput restoration after in-flight de-icing, field-wide PSF stability, and initial cosmological findings.",
  },
  {
    id: "cuillandre-2024-mosaic",
    code: "A&A-EDR-2024",
    org: "Astronomy & Astrophysics",
    badgeUk: "ГІГАПІКСЕЛЬНІ МОЗАЇКИ",
    badgeEn: "DEEP FIELDS & MOSAICS",
    titleUk: "Euclid preparation. Deep Fields and Southern Sky Mosaic Reference",
    titleEn: "Euclid preparation. Deep Fields and Southern Sky Mosaic Reference",
    author: "J.-C. Cuillandre, R. Scaramella, et al.",
    year: "2024",
    doi: "10.1051/0004-6361/202450800",
    url: "https://doi.org/10.1051/0004-6361/202450800",
    category: "ero",
    descUk:
      "Методологія побудови 208-гігапіксельної мозаїки південного неба: калібрування фону, зшивання 260 окремих експозицій step-and-stare та точність каталогізації 100 млн джерел.",
    descEn:
      "Data reduction pipeline and reference specifications for the 208-gigapixel Southern Sky mosaic: background subtraction, 260 step-and-stare pointings, and cataloging of 100 million sources.",
  },
];

export default function EuclidSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="ESA / Euclid Consortium" archive="Euclid Science Archive"
    description={["Публікації про огляд неба, прилади та перші спостереження Euclid.", "Papers on the sky survey, the instruments and the first Euclid observations."]} categories={[["all", "Усі джерела", "All sources"], ["cosmology", "Космологія", "Cosmology"], ["vis", "Камера VIS", "VIS instrument"], ["nisp", "Прилад NISP", "NISP instrument"], ["ero", "Перші результати", "Early results"]]} />;
}
