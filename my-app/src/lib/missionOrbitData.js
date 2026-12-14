import { json2satrec, propagate } from "satellite.js";

const HORIZONS = "https://ssd.jpl.nasa.gov/horizons/";
const CELESTRAK = "https://celestrak.org/NORAD/elements/";
const archiveRequests = new Map();

const event = (date, en, uk, encounter) => ({ time: Date.parse(date + "T00:00:00Z") / 1000, label: [en, uk], encounter });

export const ORBIT_MISSIONS = {
  spitzer: { name: "Spitzer", center: "sun", milestones: [
    event("2017-02-22", "TRAPPIST-1 announcement", "Оголошення про TRAPPIST-1"),
    event("2020-01-30", "End of mission", "Завершення місії"),
  ] },
  fermi: { name: "Fermi", catalog: 33053 },
  hubble: { name: "Hubble", catalog: 20580 },
  sdo: { name: "SDO", catalog: 36395 },
  jwst: { name: "James Webb", center: "earth", libration: "L2", eyes: "sc_jwst" },
  roman: { name: "Nancy Grace Roman", center: "earth", libration: "L2" },
  euclid: { name: "Euclid", center: "earth", libration: "L2" },
  soho: { name: "SOHO", center: "earth", libration: "L1" },
  voyager1: { name: "Voyager 1", center: "sun", eyes: "sc_voyager_1", milestones: [
    event("1979-03-05", "Jupiter flyby", "Проліт Юпітера", "jupiter"),
    event("1980-11-12", "Saturn flyby", "Проліт Сатурна", "saturn"),
    event("2012-08-25", "Heliopause crossing", "Перетин геліопаузи"),
  ] },
  voyager2: { name: "Voyager 2", center: "sun", eyes: "sc_voyager_2", milestones: [
    event("1979-07-09", "Jupiter flyby", "Проліт Юпітера", "jupiter"),
    event("1981-08-25", "Saturn flyby", "Проліт Сатурна", "saturn"),
    event("1986-01-24", "Uranus flyby", "Проліт Урана", "uranus"),
    event("1989-08-25", "Neptune flyby", "Проліт Нептуна", "neptune"),
  ] },
  newhorizons: { name: "New Horizons", center: "sun", eyes: "sc_new_horizons", milestones: [
    event("2007-02-28", "Jupiter gravity assist", "Маневр біля Юпітера", "jupiter"),
    event("2015-07-14", "Pluto flyby", "Проліт Плутона", "pluto"),
    event("2019-01-01", "Arrokoth flyby", "Проліт Аррокота"),
  ] },
  parker: { name: "Parker Solar Probe", center: "sun", history: true, eyes: "sc_parker_solar_probe", milestones: [
    event("2018-10-03", "First Venus assist", "Перший маневр біля Венери"),
    event("2024-11-06", "Final Venus assist", "Останній маневр біля Венери", "venus"),
    event("2024-12-24", "Record solar approach", "Рекордне зближення із Сонцем", "corona"),
  ] },
  hayabusa2: { name: "Hayabusa2", center: "sun", history: true, milestones: [
    event("2018-06-27", "Arrival at Ryugu", "Прибуття до Рюґу"),
    event("2020-12-06", "Sample capsule return", "Повернення капсули"),
    event("2026-07-05", "Torifune flyby", "Проліт Торіфуне"),
  ] },
  europaclipper: { name: "Europa Clipper", center: "sun", eyes: "sc_europa_clipper", milestones: [
    event("2025-03-01", "Mars gravity assist", "Маневр біля Марса", "mars"),
    event("2026-12-03", "Earth gravity assist", "Маневр біля Землі", "earth"),
  ] },
  juno: { name: "Juno", center: "jupiter", eyes: "/sc_juno" },
  chandra: { name: "Chandra", center: "earth" },
  tess: { name: "TESS", center: "earth" },
  bepicolombo: { name: "BepiColombo · MPO", center: "mercury", history: true, external: "https://bepicolombo.esac.esa.int/bscs-qla/home", milestones: [
    event("2026-11-21", "Mercury orbit insertion", "Вихід на орбіту Меркурія"),
  ] },
  lro: { name: "LRO", center: "moon" },
};

export const CELESTIAL_BODIES = {
  sun: { radius: 696340, label: ["Sun", "Сонце"], texture: "sun" },
  earth: { radius: 6371, label: ["Earth", "Земля"], texture: "earth" },
  jupiter: { radius: 69911, label: ["Jupiter", "Юпітер"], texture: "jupiter" },
  mercury: { radius: 2439.7, label: ["Mercury", "Меркурій"], texture: "mercury" },
  moon: { radius: 1737.4, label: ["Moon", "Місяць"], texture: "moon_flat" },
  venus: { radius: 6051.8, label: ["Venus", "Венера"], texture: "venus" },
  mars: { radius: 3389.5, label: ["Mars", "Марс"], texture: "mars" },
  saturn: { radius: 58232, label: ["Saturn", "Сатурн"], texture: "saturn" },
  uranus: { radius: 25362, label: ["Uranus", "Уран"], texture: "uranus" },
  neptune: { radius: 24622, label: ["Neptune", "Нептун"], texture: "neptune" },
  pluto: { radius: 1188.3, label: ["Pluto", "Плутон"] },
};

export const ORBIT_GUIDES = [
  { radius: 57909227, label: ["Mercury", "Меркурій"] },
  { radius: 108209475, label: ["Venus", "Венера"] },
  { radius: 149598023, label: ["Earth", "Земля"] },
  { radius: 227943824, label: ["Mars", "Марс"] },
  { radius: 778340821, label: ["Jupiter", "Юпітер"] },
  { radius: 1426666422, label: ["Saturn", "Сатурн"] },
  { radius: 2870658186, label: ["Uranus", "Уран"] },
  { radius: 4498396441, label: ["Neptune", "Нептун"] },
];

export function earthOrbitFromElements(elements, time, archived = false) {
  if (!elements) return null;
  const { EPOCH: epoch, MEAN_MOTION: motion } = elements;
  const epochMs = typeof epoch === "string" ? Date.parse(/Z$|[+-]\d{2}:\d{2}$/i.test(epoch) ? epoch : `${epoch}Z`) : NaN;
  const period = 86400 / Number(motion);
  if (!Number.isFinite(epochMs) || !Number.isFinite(period) || period <= 0) return null;
  const old = Math.abs(time - epochMs) > 72 * 3600000;
  const end = Math.floor((archived || old ? epochMs : time) / 1000);
  const satellite = json2satrec(elements);
  const trajectory = [];
  for (let index = 0; index <= 240; index += 1) {
    const time = Math.round(end - period * (1 - index / 240));
    const state = propagate(satellite, new Date(time * 1000));
    if (!state?.position || !state.velocity) return null;
    const { position: { x, y, z }, velocity } = state;
    const point = { time, position: [x, y, z], velocity: [velocity.x, velocity.y, velocity.z] };
    if (![...point.position, ...point.velocity].every(Number.isFinite)) return null;
    trajectory.push(point);
  }
  return { available: true, stale: old && !archived, archived, center: "earth", source: "CelesTrak · SGP4",
    source_url: CELESTRAK, frame: "TEME", element_epoch: epochMs / 1000, trajectory };
}

export function rotateToSunLine(position, sun) {
  const length = Math.hypot(sun[0], sun[1]);
  const [a, b] = [sun[0] / length, sun[1] / length];
  return [a * position[0] + b * position[1], a * position[1] - b * position[0], position[2]];
}

export function readOrbitArchive(mission) {
  if (!archiveRequests.has(mission)) {
    const request = fetch(`/data/mission-orbits/${mission}.json`).then(async response => {
      if (!response.ok) throw new Error("Archive unavailable");
      const archive = await response.json();
      if (archive.omm) return earthOrbitFromElements(archive.omm, 0, true);
      const trajectory = archive.rows.map(([time, x, y, z, vx, vy, vz], index) => {
        const position = [x, y, z];
        const reference = (archive.earth || archive.sun)?.[index];
        return { time, position, velocity: [vx, vy, vz],
          ...(reference ? { scenePosition: rotateToSunLine(position, reference) } : {}),
          ...(archive.earth ? { sceneEarth: rotateToSunLine(reference, reference) } : {}) };
      });
      return { available: true, archived: true, closest: archive.closest, center: archive.center, source: "NASA JPL Horizons", source_url: HORIZONS,
        frame: archive.sun || archive.earth ? "Sun–Earth rotating ecliptic" : "ICRF ecliptic J2000", trajectory };
    }).catch(error => {
      archiveRequests.delete(mission);
      throw error;
    });
    archiveRequests.set(mission, request);
  }
  return archiveRequests.get(mission);
}

export function nearestOrbitSample(points, time) {
  let low = 0;
  let high = points.length - 1;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (points[middle].time < time) low = middle + 1;
    else high = middle;
  }
  return low > 0 && time - points[low - 1].time <= points[low].time - time ? low - 1 : low;
}
