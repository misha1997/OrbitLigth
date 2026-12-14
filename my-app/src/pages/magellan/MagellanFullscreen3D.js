import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";

const MODEL_URL = "/magellan/models/magellan.glb";

const INSTRUMENTS_3D = [
  {
    key: "hga",
    num: "01",
    acronym: "HGA DISH",
    position: [0.0, 1.3, 0.0],
    nameUk: "3.7-метрова антена високого підсилення (HGA)",
    nameEn: "3.7-meter High Gain Antenna (Voyager Spare)",
    tagUk: "РАДАРНИЙ ВИПРОМІНЮВАЧ ТА ЗВ'ЯЗОК",
    tagEn: "RADAR TRANSMITTER & COMMUNICATIONS",
    contractor: "JPL / Ford Aerospace",
    descUk: "Параболічне дзеркало діаметром 3.7 м із вуглепластику та алюмінієвих стільників. Посилало імпульси SAR у перицентрі та слугувало аеродинамічним щитом при аерогальмуванні.",
    descEn: "Carbon-epoxy and aluminum honeycomb parabolic reflector. Beamed SAR chirps toward Venus and served as an aerobraking shield during orbital circularization.",
  },
  {
    key: "altimeter",
    num: "02",
    acronym: "ALTIMETER",
    position: [-0.4, 0.4, 0.3],
    nameUk: "Рупорна антена радіолокаційного альтиметра",
    nameEn: "Nadir Altimeter Horn Antenna",
    tagUk: "ТОПОГРАФІЧНЕ ЗОНДУВАННЯ",
    tagEn: "TOPOGRAPHIC SOUNDING",
    contractor: "Hughes Aircraft / JPL",
    descUk: "Конічний рупорний опромінювач для строго вертикального посилання імпульсів між тактами SAR із точністю рельєфу до 30 метрів.",
    descEn: "Corrugated scalar feed horn sending nadir pulses between SAR bursts to profile terrain elevation with 30-meter accuracy.",
  },
  {
    key: "fem",
    num: "03",
    acronym: "FEM BUS",
    position: [0.0, 0.1, 0.0],
    nameUk: "Шестигранний відсік авіоніки (FEM)",
    nameEn: "Forward Equipment Module (FEM) Hex Bus",
    tagUk: "БОРТОВИЙ КОМП'ЮТЕР (GALILEO)",
    tagEn: "FLIGHT AVIONICS (GALILEO SPARE)",
    contractor: "Martin Marietta",
    descUk: "Шестигранний алюмінієвий каркас (спадщина Galileo), що вміщує командні комп'ютери, цифрові магнітофони для запису даних SAR та блоки живлення.",
    descEn: "Hexagonal bus structure inherited from Galileo, housing command and data computers, digital tape recorders, and power conditioning units.",
  },
  {
    key: "solar",
    num: "04",
    acronym: "SOLAR",
    position: [1.8, -0.2, 0.0],
    nameUk: "Крила поворотних сонячних батарей",
    nameEn: "Articulated Solar Array Wings",
    tagUk: "ЕЛЕКТРОЖИВЛЕННЯ (1.2 кВт)",
    tagEn: "ELECTRICAL POWER (1.2 kW)",
    contractor: "Martin Marietta",
    descUk: "Дві двосекційні панелі площею 12.6 м², що генерували понад 1 200 Вт енергії та встановлювалися у флюгерний режим під час аерогальмування.",
    descEn: "Twin silicon solar wings spanning 12.6 m², generating 1,200 W of electrical power and feathered edge-on during atmospheric aerobraking.",
  },
  {
    key: "rcs",
    num: "05",
    acronym: "RCS / PROP",
    position: [0.0, -0.8, 0.0],
    nameUk: "Двигуни орієнтації та гідразинові баки",
    nameEn: "Hydrazine RCS Thrusters & Propulsion Module",
    tagUk: "ДИНАМІЧНА СТАБІЛІЗАЦІЯ",
    tagEn: "ATTITUDE CONTROL",
    contractor: "Martin Marietta",
    descUk: "24 мікросопла на гідразині для трьохосьової стабілізації та утримання антени в атмосферному потоці.",
    descEn: "24 monopropellant hydrazine thrusters providing 3-axis stabilization and maintaining attitude against atmospheric drag torques.",
  },
  {
    key: "srm",
    num: "06",
    acronym: "STAR 48 SRM",
    position: [0.0, -1.3, 0.0],
    nameUk: "Вхідний твердопаливний двигун Star 48",
    nameEn: "Star 48B Solid Rocket Motor Adapter",
    tagUk: "ГАЛЬМУВАННЯ ВЕНЕРИ (VOI)",
    tagEn: "ORBIT INSERTION MOTOR",
    contractor: "Thiokol",
    descUk: "Потужний двигун Star 48B, що видав імпульс ΔV = 2 700 м/с 10 серпня 1990 року для виходу на орбіту Венери.",
    descEn: "Thiokol Star 48B solid motor providing the massive ΔV = 2,700 m/s burn on August 10, 1990, to capture into Venus orbit.",
  },
];

export default function MagellanFullscreen3D({ initialInstrument = "hga", onClose }) {
  return <MissionFullscreenLab name="Magellan" title="MAGELLAN" agency="NASA / JPL" url={MODEL_URL}
    instruments={INSTRUMENTS_3D} initial={initialInstrument} diameter={2.8} onClose={onClose} />;
}
