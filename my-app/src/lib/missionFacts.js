// Dated editorial facts; these are not spacecraft telemetry measurements.
export const MISSION_CHECKED = "2026-11-07";
export const missionFacts = {
  parker: { name: "Parker Solar Probe", source: "https://science.nasa.gov/mission/parker-solar-probe/", distanceKm: 149.6e6, stations: ["Canberra · Deep Space Network", "Goldstone · Deep Space Network", "Madrid · Deep Space Network"] },
  juno: { name: "Juno", source: "https://science.nasa.gov/mission/juno/", distanceKm: 780e6, stations: ["DSS-43 · Canberra", "DSS-14 · Goldstone", "DSS-63 · Madrid"] },
  chandra: { name: "Chandra", source: "https://chandra.harvard.edu/about/", distanceKm: 139000, stations: ["DSS-14 · Goldstone", "DSS-63 · Madrid", "DSS-43 · Canberra"] },
  tess: { name: "TESS", source: "https://science.nasa.gov/mission/tess/", distanceKm: 373000, stations: ["DSS-24 · Goldstone", "DSS-54 · Madrid", "DSS-34 · Canberra"] },
  messenger: { name: "MESSENGER", ended: true, source: "https://science.nasa.gov/mission/messenger/", distanceKm: 155e6, stations: ["DSS-43 · Canberra", "DSS-14 · Goldstone", "DSS-63 · Madrid"] },
  magellan: { name: "Magellan", ended: true, source: "https://science.nasa.gov/mission/magellan/", distanceKm: 110e6, stations: ["DSS-43 · Canberra", "DSS-14 · Goldstone", "DSS-63 · Madrid"] },
  bepicolombo: { name: "BepiColombo", source: "https://www.esa.int/articles/about-us/directorates/science/bepicolombo/latest-updates-bepicolombo-s-arrival-at-mercury", distanceKm: 127.2e6, stations: ["DSA-2 · Cebreros", "DSA-3 · Malargüe", "DSA-1 · New Norcia", "DSS-14 · Goldstone"] },
  hayabusa2: { name: "Hayabusa2", source: "https://www.isas.jaxa.jp/en/missions/spacecraft/current/hayabusa2.html", distanceKm: 300e6, stations: ["UDSC · Usuda", "MDSS · Misasa", "DSS-63 · Madrid"] },
  swift: { name: "Swift", ended: true, source: "https://science.nasa.gov/blogs/swift/2026/10/23/nasas-swift-mission-ends-ahead-of-re-entry/", distanceKm: 570, stations: ["Malindi · ASI", "TDRSS · NASA"] },
  euclid: { name: "Euclid", source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid", distanceKm: 1.5e6, stations: ["DSA-2 · Cebreros", "DSA-3 · Malargüe", "DSA-1 · New Norcia"] },
};
