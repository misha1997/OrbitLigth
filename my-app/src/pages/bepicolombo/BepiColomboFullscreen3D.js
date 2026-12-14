import MissionFullscreenLab from "../../components/missions/MissionFullscreenLab";
import { INSTRUMENTS } from "./BepiColomboInstrumentsPayload";

const diagram = "https://www.esa.int/ESA_Multimedia/Images/2017/04/BepiColombo_exploded_view";
const MODEL_URL = "/bepicolombo/models/bepicolombo.glb";
const meshRange = (first, end) => Array.from({ length: end - first }, (_, index) => first + index);
const mtm = meshRange(0, 33);
const mpo = meshRange(33, 45);
const mio = meshRange(45, 48);
const parts = [
  { id: "mtm", uk: "Перелітний модуль MTM", en: "Mercury Transfer Module", meshes: mtm, source: diagram, description: {
    uk: "Сонячна електрична тяга MTM змінювала траєкторію під час перельоту. Модуль із камерами M-CAM відділився 3 вересня 2026 року.",
    en: "MTM’s solar-electric propulsion shaped the cruise trajectory. The module carried M-CAM and separated on 3 September 2026.",
  } },
  { id: "mpo", uk: "Планетний орбітер MPO", en: "Mercury Planetary Orbiter", meshes: mpo, source: diagram, description: {
    uk: "Орбітер ESA вимірюватиме рельєф, склад, гравітацію та екзосферу Меркурія з низької полярної орбіти.",
    en: "ESA’s orbiter will measure Mercury’s topography, composition, gravity and exosphere from a low polar orbit.",
  } },
  { id: "mio", uk: "Магнітосферний орбітер Mio", en: "Mercury Magnetospheric Orbiter Mio", meshes: mio, source: diagram, description: {
    uk: "Орбітер JAXA обертатиметься навколо власної осі та вимірюватиме поле, плазму й частинки на витягнутій полярній орбіті.",
    en: "JAXA’s spinning orbiter will measure fields, plasma and particles from an elongated polar orbit.",
  } },
  { id: "mosif", uk: "Сонцезахист і кріплення MOSIF", en: "MOSIF sunshield and interface", source: diagram, description: {
    uk: "MOSIF захищає Mio під час перельоту і з’єднує його з MPO. Його окрема геометрія показана на схемі ESA.",
    en: "MOSIF protects Mio during cruise and connects it to MPO. The ESA exploded diagram shows its separate geometry.",
  } },
  ...INSTRUMENTS.map(item => ({
    id: item.id, uk: item.name, en: item.name, source: item.orbiter.startsWith("MPO")
      ? "https://www.esa.int/ESA_Multimedia/Images/2017/07/MPO_s_science_instruments3"
      : "https://www.isas.jaxa.jp/en/missions/spacecraft/current/mmo.html",
    description: { uk: item.descUk, en: item.descEn },
  })),
];
const mpoParts = ["mpo", ...INSTRUMENTS.filter(item => item.orbiter.startsWith("MPO")).map(item => item.id)];
const mioParts = ["mio", ...INSTRUMENTS.filter(item => !item.orbiter.startsWith("MPO")).map(item => item.id)];
const configurations = [
  { id: "cruise", uk: "Конфігурація перельоту", en: "Cruise configuration" },
  { id: "arrival", uk: "Після відділення MTM", en: "After MTM separation", meshes: [...mpo, ...mio], parts: [...mpoParts, ...mioParts, "mosif"] },
  { id: "mpo", uk: "Окремий MPO", en: "MPO alone", meshes: mpo, parts: mpoParts },
  { id: "mio", uk: "Окремий Mio", en: "Mio alone", meshes: mio, parts: mioParts },
];

const instruments = parts.map((part, index) => ({
  key: part.id,
  num: String(index + 1).padStart(2, "0"),
  acronym: part.id.toUpperCase(),
  nameUk: part.uk,
  nameEn: part.en,
  descUk: part.description.uk,
  descEn: part.description.en,
  meshes: part.meshes,
  source: part.source,
}));

export default function BepiColomboFullscreen3D({ initialPart = "mpo", onClose }) {
  return <MissionFullscreenLab name="BepiColombo" agency="ESA / JAXA" url={MODEL_URL}
    instruments={instruments} initial={initialPart} configurations={configurations}
    subtitles={{ uk: "Реконструкція за схемами ESA та JAXA", en: "Reconstruction based on ESA and JAXA diagrams" }} onClose={onClose} />;
}
