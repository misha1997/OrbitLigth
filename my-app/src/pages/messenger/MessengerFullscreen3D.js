import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";

const MODEL_URL = "/messenger/models/messenger.glb";

const INSTRUMENTS_3D = [
  {
    key: "sunshade",
    num: "01",
    acronym: "SHIELD",
    position: [0.0, 1.2, 0.0],
    nameUk: "Керамічний тепловий щит Nextel",
    nameEn: "Nextel Ceramic Thermal Sunshade",
    tagUk: "ТЕРМОЗАХИСТ (+450 °C)",
    tagEn: "THERMAL SHIELD (+450 °C)",
    contractor: "JHU / APL",
    descUk: "Вигнутий щит із керамічної тканини Nextel і 23 шарів MLI, що витримує +450 °C сонячного потоку, створюючи комфортну зону +20 °C для авіоніки.",
    descEn: "Curved sunshade woven from Nextel ceramic continuous fibers with 23 MLI layers, deflecting +450 °C solar flux to maintain a +20 °C instrument bay.",
  },
  {
    key: "mdis",
    num: "02",
    acronym: "MDIS",
    position: [0.2, -0.6, 1.1],
    nameUk: "Камери WAC / NAC системи MDIS",
    nameEn: "MDIS Wide & Narrow Angle Cameras",
    tagUk: "ОПТИЧНЕ КАРТОГРАФУВАННЯ",
    tagEn: "OPTICAL CARTOGRAPHY",
    contractor: "JHU / APL",
    descUk: "Поворотний оптичний комплекс із 12 кольоровими фільтрами, що сфотографував 100% Меркурія з роздільністю до 18 метрів.",
    descEn: "Pivoting imaging suite with 12 filters mapping 100% of Mercury's global surface down to 18 m resolution.",
  },
  {
    key: "mla",
    num: "03",
    acronym: "MLA",
    position: [-0.4, -0.5, 0.9],
    nameUk: "Лазерний альтиметр MLA (1064 нм)",
    nameEn: "Mercury Laser Altimeter (MLA)",
    tagUk: "ТОПОГРАФІЯ ТА ЛІД",
    tagEn: "TOPOGRAPHY & ICE",
    contractor: "NASA Goddard SFC",
    descUk: "Nd:YAG лазер (8 Гц), що побудував топографічну модель рельєфу та підтвердив поклади водяного льоду в полярних кратерах.",
    descEn: "8 Hz Nd:YAG infrared laser profiling crater topographies and verifying reflective water ice deposits in polar cold traps.",
  },
  {
    key: "mag",
    num: "04",
    acronym: "MAG",
    position: [-1.8, -0.7, -0.9],
    nameUk: "Магнітометр на 3.6-м штанзі",
    nameEn: "Magnetometer (3.6 m Boom)",
    tagUk: "МАГНІТНЕ ДИНАМО",
    tagEn: "DYNAMO FIELD",
    contractor: "NASA GSFC",
    descUk: "Ферозондовий датчик на кінці вуглепластикової штанги, що виявив зміщення магнітного диполя планети на 484 км на північ.",
    descEn: "Triaxial fluxgate sensor on a 3.6 m carbon boom that discovered Mercury's 484 km North dipole offset.",
  },
  {
    key: "solar",
    num: "05",
    acronym: "SOLAR",
    position: [1.8, 0.1, 0.0],
    nameUk: "Панелі сонячних батарей з дзеркалами OSR",
    nameEn: "Tilted Solar Array with OSR Mirrors",
    tagUk: "ЕЛЕКТРОЖИВЛЕННЯ",
    tagEn: "POWER GENERATION",
    contractor: "ATK Space Systems",
    descUk: "Панелі на дві третини вкриті оптичними дзеркалами і відхиляються до 70°, генеруючи 650 Вт без перегріву.",
    descEn: "Solar wings 67% tiled with quartz mirrors, tilted up to 70° to shed blistering heat while generating 650 W.",
  },
  {
    key: "grns",
    num: "06",
    acronym: "GRNS",
    position: [0.6, -0.4, -0.7],
    nameUk: "Гамма- та нейтронний спектрометр GRNS",
    nameEn: "Gamma-Ray & Neutron Spectrometer",
    tagUk: "ЯДЕРНА ГЕОХІМІЯ",
    tagEn: "NUCLEAR GEOCHEMISTRY",
    contractor: "JHU / APL",
    descUk: "Детектор із надчистого германію для виявлення водню (льоду) та вимірювання вмісту летких елементів (K, Th, U, S).",
    descEn: "High-purity germanium and scintillator detectors mapping hydrogen (water ice) and volatile elemental abundances.",
  },
];

export default function MessengerFullscreen3D({ initialInstrument = "sunshade", onClose }) {
  return <MissionFullscreenLab name="MESSENGER" title="MESSENGER" agency="NASA / JHU APL" url={MODEL_URL}
    instruments={INSTRUMENTS_3D} initial={initialInstrument} diameter={2.8} onClose={onClose} />;
}
