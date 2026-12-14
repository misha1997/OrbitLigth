import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "10.1007/s11214-007-9247-6",
    code: "MESS-01",
    org: "Space Science Reviews",
    badgeUk: "ОГЛЯД МІСІЇ",
    badgeEn: "MISSION OVERVIEW",
    titleUk: "Огляд місії MESSENGER",
    titleEn: "MESSENGER Mission Overview",
    author: "S. C. Solomon et al.",
    year: "2007",
    doi: "10.1007/s11214-007-9247-6",
    descUk: "Конструкція апарата, траєкторія до Меркурія та завдання наукових приладів.",
    descEn: "The spacecraft design, trajectory to Mercury and objectives of its instrument suite.",
  },
  {
    id: "nasa-messenger",
    code: "MESSENGER",
    org: "NASA Science",
    badgeUk: "СТОРІНКА МІСІЇ",
    badgeEn: "MISSION SITE",
    titleUk: "Місія MESSENGER",
    titleEn: "MESSENGER mission",
    author: "NASA Science",
    url: "https://science.nasa.gov/mission/messenger/",
    descUk: "Історія місії, результати досліджень Меркурія та завершення польоту.",
    descEn: "Mission history, science results at Mercury and the end of flight.",
  },
  {
    id: "pds-messenger",
    code: "PDS GEO",
    org: "NASA PDS",
    badgeUk: "НАУКОВИЙ АРХІВ",
    badgeEn: "SCIENCE ARCHIVE",
    titleUk: "Архів MESSENGER у PDS",
    titleEn: "MESSENGER PDS archive",
    author: "NASA PDS",
    url: "https://pds-geosciences.wustl.edu/missions/messenger/",
    descUk: "Знімки MDIS, вимірювання висотоміра MLA, спектри та файли SPICE.",
    descEn: "MDIS imagery, MLA altimetry, spectra and SPICE kernels.",
  },
];

export default function MessengerSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="NASA / JHU APL" archive="PDS Geosciences"
    description={{ uk: "Публікації та архіви про апарат, поверхню Меркурія та вимірювання з орбіти.", en: "Papers and archives on the spacecraft, Mercury’s surface and orbital measurements." }} />;
}
