import { useTranslation } from "react-i18next";
import { missionFacts } from "../../lib/missionFacts";
import MissionBibliography from "./MissionBibliography";

const EUCLID_PAPERS = [
  ["Euclid. I. Overview of the Euclid mission", "10.1051/0004-6361/202450810"],
  ["Euclid. II. The VIS instrument", "10.1051/0004-6361/202450996"],
  ["Euclid. III. The NISP instrument", "10.1051/0004-6361/202450786"],
];

export default function MissionSources({ mission }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const facts = missionFacts[mission];
  const telescope = ["swift", "chandra", "tess"].includes(mission);
  const archive = mission === "euclid" ? ["ESA Euclid Archive", "https://eas.esac.esa.int/"]
    : telescope ? ["NASA HEASARC", "https://heasarc.gsfc.nasa.gov/"]
    : ["NASA Planetary Data System", "https://pds.nasa.gov/"];
  const sources = [
    { title: facts.name, url: facts.source, label: isUk ? "Офіційний опис місії" : "Official mission overview" },
    { title: archive[0], url: archive[1] },
    ...(mission === "tess" ? [{ title: "NASA Exoplanet Archive", url: "https://exoplanetarchive.ipac.caltech.edu/" }] : []),
    ...(mission === "euclid" ? EUCLID_PAPERS.map(([title, doi]) => ({ title, doi, url: `https://doi.org/${doi}` })) : []),
  ];
  return <MissionBibliography embedded eyebrow={isUk ? "Наукові джерела" : "Scientific sources"}
    title={isUk ? "Джерела та наукові архіви" : "Sources and scientific archives"} sources={sources}
    description={isUk ? "Офіційні описи місії та архіви. Інтерактивні ілюстрації використовують спрощені навчальні моделі." : "Official mission descriptions and archives. Interactive illustrations use simplified educational models."} />;
}
