import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getMissionEphemeris, getOrbits } from "../../lib/api";
import { earthOrbitFromElements, ORBIT_MISSIONS, readOrbitArchive } from "../../lib/missionOrbitData";
import { FLIGHT_CONTEXT } from "../../lib/missionFlightContext";
import { MISSIONS } from "../../lib/missions";
import { useApi } from "../../hooks/useApi";
import MissionSectionHeader from "./MissionSectionHeader";
import MissionOrbitExplorer from "./MissionOrbitExplorer";

async function latestEarthOrbit(catalog) {
  const data = await getOrbits("science");
  const elements = data?.items?.find(item => item.norad_id === catalog)?.omm;
  const orbit = earthOrbitFromElements(elements, Date.now());
  return orbit ? { ...orbit, stale: Boolean(orbit.stale || data.stale) } : null;
}

function FlightView({ mission, ephemeris, orbit, accent }) {
  const archive = useApi(() => readOrbitArchive(mission), { deps: [mission] });
  const spec = ORBIT_MISSIONS[mission];
  const refetch = () => { ephemeris.refetch?.(); archive.refetch(); };
  return <MissionOrbitExplorer mission={mission} {...ephemeris} archive={archive.data}
    content={{ name: spec.name, orbit }} loading={Boolean(ephemeris.loading || archive.loading)}
    refetch={refetch} center={spec.center} accent={accent} />;
}

function FlightData({ mission, orbit, accent }) {
  const { catalog } = ORBIT_MISSIONS[mission];
  const ephemeris = useApi(() => catalog ? latestEarthOrbit(catalog) : getMissionEphemeris(mission),
    { deps: [mission], interval: 3600000 });
  return <FlightView mission={mission} ephemeris={ephemeris} orbit={orbit} accent={accent} />;
}

export default function MissionFlight({ mission, id = "flight-path", ephemeris, ephemerides, orbit, aliases = [] }) {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const [probe, setProbe] = useState("voyager1");
  const selected = mission === "voyager" ? probe : mission;
  const data = ephemeris || ephemerides?.[selected];
  const provider = ORBIT_MISSIONS[selected].catalog ? "CelesTrak" : "NASA JPL Horizons";
  const context = FLIGHT_CONTEXT[mission];
  const accent = MISSIONS.find(item => item.key === mission)?.accent;
  return <section className="section mission-section mission-flight" id={id}><div className="psp-wrap">
    {aliases.map(alias => <span key={alias} id={alias} className="mission-anchor-alias" />)}
    <MissionSectionHeader eyebrow={provider} title={uk ? "Траєкторія польоту" : "Flight trajectory"} description={context && <>
      {context[uk ? 1 : 0]}{" "}
      <a href={context[2]} target="_blank" rel="noopener noreferrer" className="section-link">{uk ? "Опис місії" : "Mission reference"} ↗</a>
    </>} />
    {mission === "voyager" && <div className="mission-time-buttons" role="group" aria-label={uk ? "Виберіть зонд" : "Choose a probe"}>
      {["voyager1", "voyager2"].map(key => <button type="button" className="btn ghost" key={key} aria-pressed={probe === key}
        onClick={() => setProbe(key)}>{ORBIT_MISSIONS[key].name}</button>)}
    </div>}
    {data
      ? <FlightView key={selected} mission={selected} ephemeris={data} orbit={orbit} accent={accent} />
      : <FlightData key={selected} mission={selected} orbit={orbit} accent={accent} />}
  </div></section>;
}
