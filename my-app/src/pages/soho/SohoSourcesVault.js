import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "domingo-1995-solar-physics",
    code: "SPRINGER-SOHO-01",
    org: "Solar Physics",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ОГЛЯД МІСІЇ",
    badgeEn: "MISSION ARCHITECTURE",
    titleUk: "The SOHO Mission: Архітектура, цілі та операційна концепція",
    titleEn: "The SOHO mission: An overview",
    author: "V. Domingo, B. Fleck, A. I. Poland",
    year: "1995",
    doi: "10.1007/BF00733425",
    url: "https://doi.org/10.1007/BF00733425",
    descUk:
      "Головна установча монографія розробників SOHO: повний інженерний опис гало-орбіти в точці L1, радіозв'язку з DSN та інтеграції 12 наукових інструментів.",
    descEn:
      "Foundational peer-reviewed mission blueprint detailing the Sun-Earth L1 halo orbit design, DSN telecommunications, and payload integration.",
  },
  {
    id: "brueckner-1995-lasco",
    code: "NRL-LASCO-01",
    org: "Solar Physics",
    badgeUk: "ОПТИКА КОРОНОГРАФА LASCO",
    badgeEn: "LASCO OPTICAL CORONAGRAPHY",
    titleUk: "The Large Angle Spectroscopic Coronagraph (LASCO)",
    titleEn: "The Large Angle Spectroscopic Coronagraph (LASCO)",
    author: "G. E. Brueckner, R. A. Howard, M. J. Koomen, C. M. Korendyke, et al.",
    year: "1995",
    doi: "10.1007/BF00733434",
    url: "https://doi.org/10.1007/BF00733434",
    descUk:
      "Повний оптичний та інженерний опис трьох коронографів LASCO (C1, C2, C3): система затінювальних дисків Ліо, мікрошорсткість лінз <0.3 нм та методологія детекції корональних викидів маси (CME).",
    descEn:
      "Definitive paper on the LASCO coronagraph suite: multi-disk Lyot occulters, optical stray light suppression to 10⁻⁸, and wide-field CME detection.",
  },
  {
    id: "delaboudiniere-1995-eit",
    code: "IAS-EIT-01",
    org: "Solar Physics",
    badgeUk: "ЕКСТРЕМАЛЬНИЙ УФ ДІАПАЗОН",
    badgeEn: "EXTREME UV IMAGING",
    titleUk: "EIT: Телескоп екстремального ультрафіолету для місії SOHO",
    titleEn: "EIT: Extreme-Ultraviolet Imaging Telescope for the SOHO Mission",
    author: "J.-P. Delaboudinière, G. E. Artzner, J. Brunaud, A. H. Gabriel, et al.",
    year: "1995",
    doi: "10.1007/BF00733432",
    url: "https://doi.org/10.1007/BF00733432",
    descUk:
      "Технічний опис 4-канальної багатошарової оптики Mo/Si телескопа EIT (171, 195, 284, 304 Å) для дослідження температурних зон сонячної атмосфери від 60 000 до 2 000 000 К.",
    descEn:
      "Technical description of EIT normal-incidence multilayer optics imaging coronal iron and helium lines across temperatures from 60,000 to 2,000,000 K.",
  },
  {
    id: "scherrer-1995-mdi",
    code: "STANFORD-MDI-01",
    org: "Solar Physics",
    badgeUk: "ГЕЛІОСЕЙСМОЛОГІЯ ТАХОКЛИНУ",
    badgeEn: "HELIOSEISMIC SOUNDING",
    titleUk: "The Solar Oscillations Investigation - Michelson Doppler Imager",
    titleEn: "The Solar Oscillations Investigation - Michelson Doppler Imager",
    author: "P. H. Scherrer, R. S. Bogart, R. I. Bush, J. T. Hoeksema, et al.",
    year: "1995",
    doi: "10.1007/BF00733429",
    url: "https://doi.org/10.1007/BF00733429",
    descUk:
      "Методологія вимірювання доплерівських акустичних коливань поверхні Сонця у лінії Ni I 676.8 нм: картографування підповерхневого тахоклину та внутрішніх звукових хвиль.",
    descEn:
      "Helioseismic methodology measuring photospheric Doppler shifts to image subsurface solar acoustic sound speeds and internal differential rotation.",
  },
  {
    id: "battams-2017-sungrazers",
    code: "SOHO-COMETS",
    org: "Philosophical Transactions A",
    badgeUk: "НАВКОЛОСОНЯЧНІ КОМЕТИ",
    badgeEn: "NEAR-SUN COMETS",
    titleUk: "Комети SOHO: 20 років і 3000 об’єктів",
    titleEn: "SOHO comets: 20 years and 3000 objects later",
    author: "K. Battams, M. M. Knight",
    year: "2017",
    doi: "10.1098/rsta.2016.0257",
    descUk:
      "Огляд понад 3000 комет, виявлених на знімках LASCO, з описом груп Крейца, Меєра, Марсдена та Крахта.",
    descEn:
      "An overview of more than 3,000 comets discovered in LASCO images, including the Kreutz, Meyer, Marsden and Kracht groups.",
  },
  {
    id: "nasa-esa-soho-archive",
    code: "NASA-ESA-ARCHIVE",
    org: "NASA GSFC / ESA Cosmos",
    badgeUk: "ВІДКРИТИЙ АРХІВ ПЕРВИННИХ ДАНИХ",
    badgeEn: "OPEN SCIENCE ARCHIVE",
    titleUk: "Офіційне сховище наукових даних SOHO (NASA GSFC & ESA Cosmos)",
    titleEn: "SOHO Science Data Repository & Real-Time Imagery Archive",
    author: "NASA Goddard Space Flight Center & European Space Agency SOHO Operations",
    url: "https://soho.nascom.nasa.gov/data/",
    descUk:
      "Центральний відкритий архів первинних FITS-файлів LASCO C2/C3, EIT, CELIAS, каталогів сонячних спалахів і щоденних синоптичних карт сонячної активності.",
    descEn:
      "Primary calibrated science archive hosting multi-decadal FITS imagery from LASCO and EIT, particle fluxes from CELIAS, and real-time space weather feeds.",
  },
];

export default function SohoSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="NASA / ESA" archive="SOHO Science Data Archive"
    description={{ uk: "Публікації й відкриті архіви щодо гало-орбіти L1, коронографів LASCO, корональних викидів і навколосонячних комет.", en: "Papers and open archives covering the L1 halo orbit, LASCO coronagraphs, coronal mass ejections and sungrazing comets." }} />;
}
