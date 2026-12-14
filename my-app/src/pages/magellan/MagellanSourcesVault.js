import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "10.1029/92JE01397",
    code: "MGN-01",
    org: "JGR: Planets",
    badgeUk: "ОГЛЯД МІСІЇ",
    badgeEn: "MISSION OVERVIEW",
    titleUk: "Огляд місії Magellan",
    titleEn: "Magellan mission summary",
    author: "R. S. Saunders et al.",
    year: "1992",
    doi: "10.1029/92JE01397",
    descUk: "Огляд першого циклу радарного картографування, операційних змін і обробки даних.",
    descEn: "An account of the first radar mapping cycle, flight operations and image processing.",
  },
  {
    id: "nasa-magellan",
    code: "Magellan",
    org: "NASA Science",
    badgeUk: "СТОРІНКА МІСІЇ",
    badgeEn: "MISSION SITE",
    titleUk: "Місія Magellan",
    titleEn: "Magellan mission",
    author: "NASA Science",
    url: "https://science.nasa.gov/mission/magellan/",
    descUk: "Хронологія польоту до Венери, огляд радіолокаційних спостережень і результатів.",
    descEn: "Flight chronology, radar observations and the mission’s findings at Venus.",
  },
  {
    id: "pds-magellan",
    code: "PDS GEO",
    org: "NASA PDS",
    badgeUk: "НАУКОВИЙ АРХІВ",
    badgeEn: "SCIENCE ARCHIVE",
    titleUk: "Архів Magellan у PDS",
    titleEn: "Magellan PDS archive",
    author: "NASA PDS",
    url: "https://pds-geosciences.wustl.edu/missions/magellan/",
    descUk: "Радарні мозаїки, альтиметрія, радіометрія та моделі гравітаційного поля Венери.",
    descEn: "Venus radar mosaics, altimetry, radiometry and gravity field products.",
  },
];

export default function MagellanSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="NASA / JPL" archive="PDS Geosciences"
    description={{ uk: "Наукові роботи й архіви про радарне картографування, рельєф і гравітацію Венери.", en: "Science papers and archives on Venus radar mapping, topography and gravity." }} />;
}
