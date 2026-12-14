import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "10.1007/s11214-021-00861-4",
    code: "BC-01",
    org: "Space Science Reviews",
    badgeUk: "ОГЛЯД МІСІЇ",
    badgeEn: "MISSION OVERVIEW",
    titleUk: "BepiColombo: огляд місії та наукові цілі",
    titleEn: "BepiColombo – Mission Overview and Science Goals",
    author: "J. Benkhoff et al.",
    year: "2021",
    doi: "10.1007/s11214-021-00861-4",
    descUk: "Історія проєкту, наукові завдання двох орбітерів і будова перельотної конфігурації.",
    descEn: "Project history, the two orbiters’ scientific objectives and the spacecraft cruise configuration.",
  },
  {
    id: "mercury-arrival",
    author: "ESA",
    org: "ESA",
    titleUk: "Прибуття BepiColombo до Меркурія",
    titleEn: "BepiColombo’s arrival at Mercury",
    url: "https://www.esa.int/articles/about-us/directorates/science/bepicolombo/latest-updates-bepicolombo-s-arrival-at-mercury",
    descUk: "Підтверджені події в листопаді 2026 року та графік подальших маневрів.",
    descEn: "Confirmed November 2026 milestones and the schedule for subsequent maneuvers.",
  },
  {
    id: "esa-bepi",
    code: "BepiColombo",
    org: "ESA",
    badgeUk: "СТОРІНКА МІСІЇ",
    badgeEn: "MISSION SITE",
    titleUk: "Місія BepiColombo",
    titleEn: "BepiColombo mission",
    author: "ESA",
    url: "https://www.esa.int/missions/about-us/directorates/science/bepicolombo/bepicolombo",
    descUk: "Сторінка місії з етапами польоту, матеріалами про прилади й оновленнями від ESA.",
    descEn: "The ESA mission page covers flight milestones, instruments and operational updates.",
  },
  {
    id: "psa-bepi",
    code: "PSA",
    org: "ESA",
    badgeUk: "НАУКОВИЙ АРХІВ",
    badgeEn: "SCIENCE ARCHIVE",
    titleUk: "Планетарний науковий архів ESA",
    titleEn: "ESA Planetary Science Archive",
    author: "ESA",
    url: "https://psa.esa.int/",
    descUk: "Відкриті набори даних BepiColombo, зокрема знімки камер M-CAM.",
    descEn: "Public BepiColombo datasets, including images from the M-CAM monitoring cameras.",
  },
];

export default function BepiColomboSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="ESA / JAXA" archive="Planetary Science Archive"
    description={{ uk: "Публікації про будову апаратів, програму досліджень Меркурія та архів вимірювань.", en: "References on spacecraft design, the Mercury science programme and the mission data archive." }} />;
}
