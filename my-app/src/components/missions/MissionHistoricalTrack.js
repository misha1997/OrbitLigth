import { useState } from "react";
import groundTrack from "../../data/swift-groundtrack.json";
import finalOrbits from "../../data/messenger-final-orbits.json";
import magellanOrbit from "../../data/magellan-radio-orbit.json";

const left = 50;
const top = 14;
const width = 474;
const height = 190;
const lonToX = value => left + (value + 180) * width / 360;
const latToY = value => top + (90 - value) * height / 180;
const wrapLongitude = value => (value + 540) % 360 - 180;
const swiftSource = "https://heasarc.gsfc.nasa.gov/FTP/swift/data/obs/2009_04/00350184000/auxil/sw00350184000sao.fits.gz";

function SwiftTrack({ isUk }) {
  const [index, setIndex] = useState(0);
  const [time, lat, lon, radius] = groundTrack[index];
  const track = groundTrack.map(([, lat, lon], idx) => {
    const longitude = wrapLongitude(lon);
    const split = idx === 0 || Math.abs(longitude - wrapLongitude(groundTrack[idx - 1][2])) > 180;
    return `${split ? "M" : "L"}${lonToX(longitude)},${latToY(lat)}`;
  }).join(" ");
  return <>
    <svg className="mission-track-plot" viewBox="0 0 550 230" role="img"
      aria-label={isUk ? "Координати підсупутникової точки Swift під час сеансу GRB 090423" : "Swift sub-satellite coordinates during the GRB 090423 observation"}>
      {[-180, -120, -60, 0, 60, 120, 180].map(value => <g key={value}>
        <path className="mission-curve-grid" d={`M${lonToX(value)} ${top}v${height}`} />
        <text x={lonToX(value)} y="223" textAnchor="middle">{value}°</text>
      </g>)}
      {[-90, -45, 0, 45, 90].map(value => <g key={value}>
        <path className="mission-curve-grid" d={`M${left} ${latToY(value)}h${width}`} />
        <text x="42" y={latToY(value) + 4} textAnchor="end">{value}°</text>
      </g>)}
      <path className="mission-track-line" d={track} />
      <circle className="mission-track-point" cx={lonToX(wrapLongitude(lon))} cy={latToY(lat)} r="5" />
    </svg>
    <label className="mission-track-slider">
      {isUk ? "Координати за часом" : "Coordinates by time"}
      <input type="range" min="0" max={groundTrack.length - 1} value={index} onChange={event => setIndex(Number(event.target.value))} />
    </label>
    <output><time dateTime={time + "Z"}>{time.replace("T", " ")} UTC</time> · {lat}° / {wrapLongitude(lon).toFixed(3)}°
      {" · "}{radius} {isUk ? "км від центра Землі" : "km from Earth’s centre"}</output>
    <p>{isUk ? "Початок сеансу 23 квітня 2009 року. Довгота по горизонталі, широта по вертикалі. Крок вибірки 40 с." : "Start of the 23 April 2009 observation. Longitude is horizontal and latitude is vertical. Samples are 40 s apart."}</p>
    <a href={swiftSource}>NASA HEASARC · 00350184000 · SAO FITS</a>
  </>;
}

function RadialTrack({ mission, isUk }) {
  const [index, setIndex] = useState(0);
  const isMagellan = mission === "magellan";
  const points = isMagellan ? magellanOrbit : finalOrbits;
  const axis = isMagellan ? [6200, 6300, 6400, 6500] : [2000, 5000, 8000, 11000, 14000];
  const title = isMagellan
    ? (isUk ? "Magellan — відстань від центра Венери 5 червня 1994 року" : "Magellan’s distance from Venus’s centre on 5 June 1994")
    : (isUk ? "MESSENGER — відстань від центра Меркурія 30 квітня 2015 року" : "MESSENGER’s distance from Mercury’s centre on 30 April 2015");
  const [time, radius, speed] = points[index];
  const utc = new Date(time * 1000).toISOString();
  const hour = timestamp => new Date(timestamp * 1000).toISOString().slice(11, 16);
  const x = idx => left + idx / (points.length - 1) * width;
  const y = radius => top + (axis.at(-1) - radius) / (axis.at(-1) - axis[0]) * height;
  return <>
    <svg className="mission-track-plot" viewBox="0 0 550 230" role="img" aria-label={title}>
      {axis.map(value => <g key={value}>
        <path className="mission-curve-grid" d={`M${left} ${y(value)}h${width}`} />
        <text x="43" y={y(value) + 4} textAnchor="end">{value}</text>
      </g>)}
      <text x={left} y="223">{hour(points[0][0])} UTC</text>
      <text x={left + width} y="223" textAnchor="end">{hour(points.at(-1)[0])} UTC</text>
      <polyline className="mission-track-line" points={points.map(([, distance], idx) => `${x(idx)},${y(distance)}`).join(" ")} />
      <circle className="mission-track-point" cx={x(index)} cy={y(radius)} r="5" />
    </svg>
    <label className="mission-track-slider">
      {isUk ? "Час на орбіті" : "Time on orbit"}
      <input type="range" min="0" max={points.length - 1} value={index} onChange={event => setIndex(Number(event.target.value))} />
    </label>
    <output><time dateTime={utc}>{utc.slice(0, 16).replace("T", " ")} UTC</time> · {radius} {isMagellan
      ? (isUk ? "км від центра Венери" : "km from Venus’s centre")
      : (isUk ? "км від центра Меркурія" : "km from Mercury’s centre")}
      {" · "}{speed} {isUk ? "км/с" : "km/s"}</output>
    {isMagellan ? <>
      <p>{isUk ? "Орбіта після аерогальмування під час експерименту з бістатичним радаром. Крок вибірки SPICE — 2 хвилини." : "Post-aerobraking orbit during a bistatic radar experiment. The SPICE trajectory is sampled every two minutes."}</p>
      <a href="https://pds-geosciences.wustl.edu/mgn/urn-nasa-pds-magellan_bsr_calibrated/bsp/">NASA PDS · Magellan · 4156156a.bsp</a>
    </> : <>
      <p>{isUk ? "Історичні вектори NASA/JPL Horizons з кроком 5 хвилин. Остання точка приблизно за хвилину до удару." : "Historical NASA/JPL Horizons vectors sampled every five minutes. The final point is about a minute before impact."}</p>
      <a href="https://ssd.jpl.nasa.gov/horizons/">NASA JPL Horizons · MESSENGER (−236)</a>
    </>}
  </>;
}

export default function MissionHistoricalTrack({ mission, isUk }) {
  const titles = {
    swift: ["Історична орбіта під час GRB 090423", "Historical orbit during GRB 090423"],
    magellan: ["Орбіта Magellan після аерогальмування", "Magellan’s orbit after aerobraking"],
    messenger: ["Останні орбіти MESSENGER", "MESSENGER’s final orbits"],
  };
  const title = titles[mission];
  if (!title) return null;
  return <details className="mission-research-details">
    <summary>{title[isUk ? 0 : 1]}</summary>
    {mission === "swift" ? <SwiftTrack isUk={isUk} /> : <RadialTrack mission={mission} isUk={isUk} />}
  </details>;
}
