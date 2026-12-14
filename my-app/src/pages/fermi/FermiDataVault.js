import { useState } from "react";
import MissionSectionHeader from "../../components/missions/MissionSectionHeader";
import lightCurves from "../../data/fermiGbmLightCurves.json";

const EVENTS = [
  {
    name: "GRB 170817A",
    date: "2017-08-17",
    info: [
      "GBM observed a short burst after the gravitational waves from GW170817. The pairing showed that merging neutron stars can produce short gamma-ray bursts.",
      "GBM зафіксував короткий гамма-спалах після гравітаційних хвиль GW170817. Цей збіг показав, що злиття нейтронних зір можуть породжувати короткі гамма-спалахи.",
    ],
    circular: "https://gcn.nasa.gov/circulars/events/grb-170817a",
  },
  {
    name: "GRB 221009A",
    date: "2022-10-09",
    info: [
      "The plot shows the onset around the GBM trigger. The brightest part of the burst arrived minutes later and was strong enough to distort some detector measurements.",
      "Графік показує початок спалаху поблизу моменту спрацювання GBM. Найяскравіша частина надійшла за кілька хвилин і була настільки інтенсивною, що спотворила деякі вимірювання детекторів.",
    ],
    circular: "https://gcn.nasa.gov/circulars/32760",
  },
];

export default function FermiDataVault({ isUk }) {
  const [selected, setSelected] = useState(0);
  const [cursor, setCursor] = useState(0);
  const event = EVENTS[selected];
  const { detector, points, source } = lightCurves[event.name];
  const [left, right, rate] = points[cursor];
  const start = points[0][0];
  const duration = points.at(-1)[1] - start;
  const max = Math.ceil(Math.max(...points.map(point => point[2])) / 1000) * 1000;
  const x = time => 74 + (time - start) / duration * 532;
  const y = counts => 206 - counts / max * 181;
  const line = points.map(([from, to, counts], index) => `${index === 0 ? "M" : "L"}${x(from)} ${y(counts)}H${x(to)}`).join(" ");
  const number = new Intl.NumberFormat(isUk ? "uk-UA" : "en-GB", { maximumFractionDigits: 2 });
  const unit = isUk ? "відліків/с" : "counts/s";

  return <section className="section mission-section" id="data-vault"><div className="wrap">
    <MissionSectionHeader eyebrow="NASA HEASARC · Fermi GBM" title={isUk ? "Криві гамма-спалахів" : "Gamma-ray burst light curves"}
      description={isUk ? "Відліки архівного детектора відносно часу спрацювання GBM." : "Archived detector counts relative to the GBM trigger time."} />
    <div className="mission-time-buttons" role="group" aria-label={isUk ? "Гамма-спалах" : "Gamma-ray burst"}>
      {EVENTS.map((item, index) => <button key={item.name} className="btn ghost" type="button" aria-pressed={index === selected}
        onClick={() => { setSelected(index); setCursor(0); }}>{item.name}</button>)}
    </div>
    <article className="card fermi-light-curve">
      <h3>{event.name} · <time dateTime={event.date}>{event.date}</time></h3>
      <p>{event.info[isUk ? 1 : 0]}</p>
      <svg viewBox="0 0 626 237" role="img" aria-label={isUk ? "Швидкість відліків відносно часу спрацювання" : "Detector count rate relative to trigger time"}>
        {[0, max / 2, max].map(tick => <g key={tick}>
          <path d={`M74 ${y(tick)}H606`} stroke="currentColor" opacity=".25" />
          <text x="68" y={y(tick) + 4} textAnchor="end">{number.format(tick)}</text>
        </g>)}
        <path d={`M${x(0)} 22V206`} stroke="currentColor" strokeDasharray="4 5" opacity=".6" />
        <path d={line} fill="none" stroke="var(--mission-accent)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
        <circle cx={x((left + right) / 2)} cy={y(rate)} r="5" fill="var(--mission-accent)" stroke="#fff" />
        <text x="74" y="226">{number.format(start)}</text>
        <text x={x(0)} y="226" textAnchor="middle">0</text>
        <text x="606" y="226" textAnchor="end">{number.format(points.at(-1)[1])} {isUk ? "с" : "s"}</text>
      </svg>
      <label htmlFor="fermi-gbm-bin">{isUk ? "Інтервал від запуску тригера" : "Interval relative to trigger"} · {number.format(left)} – {number.format(right)} {isUk ? "с" : "s"}</label>
      <input id="fermi-gbm-bin" type="range" min="0" max={points.length - 1} value={cursor}
        onChange={event => setCursor(Number(event.target.value))} aria-valuetext={`${number.format(left)} s · ${number.format(rate)} ${unit}`} />
      <p className="fermi-curve-reading">{detector} · <strong>{number.format(rate)} {unit}</strong></p>
      <p className="mission-orbit-note">{isUk
        ? "Сума відліків усіх енергетичних каналів одного детектора NaI, поділена на експозицію кожного інтервалу CTIME. Дані містять фонові відліки."
        : "Counts summed across the energy channels of one NaI detector and divided by the exposure of each CTIME bin. Background counts are included."}</p>
      <div className="mission-time-buttons">
        <a className="section-link" href={source} target="_blank" rel="noopener noreferrer">NASA HEASARC · CTIME ↗</a>
        <a className="section-link" href={event.circular} target="_blank" rel="noopener noreferrer">NASA GCN ↗</a>
      </div>
    </article>
    <div className="mission-two-columns fermi-archive-tiles">
      <article className="card"><h3>Fermi LAT Light Curve Repository</h3>
        <p>{isUk ? "Криві блиску змінних галактичних і позагалактичних джерел за спостереженнями LAT." : "LAT light curves of variable Galactic and extragalactic sources."}</p>
        <a className="section-link" href="https://fermi.gsfc.nasa.gov/ssc/data/access/lat/lcr/index.html" target="_blank" rel="noopener noreferrer">{isUk ? "Відкрити архів" : "Open repository"} ↗</a>
      </article>
      <article className="card"><h3>{isUk ? "Каталог джерел LAT" : "LAT source catalogue"} · 4FGL-DR4</h3>
        <p>{isUk ? "7 194 джерела за 14 років огляду. У каталозі доступні координати, спектральні параметри та прапорці якості." : "7,194 sources from 14 years of surveys, with sky positions, spectral parameters and quality flags."}</p>
        <a className="section-link" href="https://fermi.gsfc.nasa.gov/ssc/data/access/lat/14yr_catalog/" target="_blank" rel="noopener noreferrer">{isUk ? "Документація й FITS" : "Documentation and FITS"} ↗</a>
      </article>
      <article className="card"><h3>{isUk ? "Сповіщення Fermi GBM" : "Fermi GBM notices"}</h3>
        <p>{isUk ? "Каталог відкритих продуктів, формати FITS та описи бортових тригерів." : "Browse open data products, FITS formats and the onboard trigger documentation."}</p>
        <a className="section-link" href="https://fermi.gsfc.nasa.gov/ssc/data/access/gbm/gbm_data_products.html" target="_blank" rel="noopener noreferrer">{isUk ? "Переглянути продукти GBM" : "Browse GBM products"} ↗</a>
      </article>
    </div>
  </div></section>;
}
