import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getMissionArchive, getSwiftLightCurve } from "../../lib/api";
import { useApi } from "../../hooks/useApi";
import research from "../../data/missionResearch.json";

const exampleBursts = ["090423", "050509B", "221009A"];
const swiftSource = "https://www.swift.ac.uk/xrt_curves/";

function ArchiveStatus({ loading, error, empty, isUk, retry }) {
  if (loading) return <p role="status">{isUk ? "Завантаження архіву…" : "Loading archive…"}</p>;
  if (error && !error.message.endsWith(" 404")) return <div role="status" className="mission-research-links">
    <span>{isUk ? "Архів зараз недоступний. Спробуйте ще раз або відкрийте першоджерело." : "The archive is currently unavailable. Retry or open the original archive."}</span>
    <button type="button" className="btn ghost" onClick={retry}>{isUk ? "Повторити" : "Retry"}</button>
  </div>;
  if (empty || error) return <p role="status">{isUk ? "За цими умовами даних не знайдено." : "No data matched this selection."}</p>;
  return null;
}

function LightCurve({ points, event, isUk }) {
  const [selected, setSelected] = useState(0);
  const sample = points.filter((_, index) => index % Math.ceil(points.length / 220) === 0 || index === points.length - 1);
  const active = sample[Math.min(selected, sample.length - 1)];
  const minX = Math.floor(Math.log10(sample[0].seconds));
  const maxX = Math.max(minX + 1, Math.ceil(Math.log10(sample.at(-1).seconds)));
  const minY = Math.floor(Math.log10(Math.min(...sample.map(point => point.rate))));
  const maxY = Math.max(minY + 1, Math.ceil(Math.log10(Math.max(...sample.map(point => point.rate + point.upper)))));
  const x = value => 60 + 465 * (Math.log10(value) - minX) / (maxX - minX);
  const y = value => 202 - 185 * (Math.max(minY, Math.log10(value)) - minY) / (maxY - minY);
  const timeLabel = isUk ? "Час після тригера, с" : "Time since trigger, s";
  const rateLabel = isUk ? "Відліки / с" : "Counts / s";
  const number = new Intl.NumberFormat(isUk ? "uk-UA" : "en", { maximumSignificantDigits: 4 });
  return (
    <figure className="mission-light-curve">
      <svg viewBox="0 0 550 248" role="img" aria-label={`${event} · XRT · ${timeLabel} · ${rateLabel}`}>
        {Array.from({ length: maxX - minX + 1 }, (_, index) => {
          const power = minX + index;
          const xx = x(10 ** power);
          return <g key={power}>
            <path d={`M${xx} 17V202`} className="mission-curve-grid" />
            <text x={xx} y="220" textAnchor="middle">{`10^${power}`}</text>
          </g>;
        })}
        {Array.from({ length: maxY - minY + 1 }, (_, index) => {
          const power = minY + index;
          const yy = y(10 ** power);
          return <g key={power}>
            <path d={`M60 ${yy}H525`} className="mission-curve-grid" />
            <text x="54" y={yy + 4} textAnchor="end">{`10^${power}`}</text>
          </g>;
        })}
        <text x="290" y="242" textAnchor="middle">{timeLabel}</text>
        <text x="13" y="110" textAnchor="middle" transform="rotate(-90 13 110)">{rateLabel}</text>
        {sample.map((point, index) => {
          const xx = x(point.seconds);
          return <g className="mission-curve-point" key={index}>
            <line x1={xx} x2={xx} y1={y(point.rate + point.upper)}
              y2={y(Math.max(10 ** minY, point.rate - point.lower))} />
            <circle cx={xx} cy={y(point.rate)} r={point === active ? 5 : 2.4} />
          </g>;
        })}
      </svg>
      <figcaption>
        <label>
          {isUk ? "Вибрати вимірювання" : "Select a measurement"}
          <input type="range" min="0" max={sample.length - 1} value={Math.min(selected, sample.length - 1)}
            onChange={event => setSelected(Number(event.target.value))} />
        </label>
        <output>{number.format(active.seconds)} {isUk ? "с" : "s"} · {number.format(active.rate)} +{number.format(active.upper)} −{number.format(active.lower)} {rateLabel} · {active.mode}</output>
        <p>{isUk ? "Логарифмічні осі. Вертикальні відрізки показують похибку 1σ. Вихідний файл містить повний ряд і верхні межі, якщо вони доступні." : "Logarithmic axes. Vertical bars show 1σ errors. The original file contains the full series and upper limits where available."}</p>
      </figcaption>
    </figure>
  );
}

function SwiftArchive({ isUk }) {
  const [params, setParams] = useSearchParams();
  const candidate = params.get("grb");
  const initialEvent = /^\d{6}[A-Z]?$/.test(candidate || "") ? candidate : exampleBursts[0];
  const [draft, setDraft] = useState(initialEvent);
  const { data, loading, error, refetch } = useApi(() => getSwiftLightCurve(initialEvent), { deps: [initialEvent] });
  const selectEvent = event => {
    setDraft(event);
    setParams(previous => {
      const next = new URLSearchParams(previous);
      next.set("grb", event);
      return next;
    }, { replace: true, preventScrollReset: true });
  };
  const result = data?.event === `GRB ${initialEvent}` ? data : null;
  return <div className="mission-archive-body">
    <form className="mission-research-form" onSubmit={event => {
      event.preventDefault();
      selectEvent(draft.trim().toUpperCase().replace(/^GRB\s*/, ""));
    }}>
      <label>{isUk ? "Назва гамма-сплеску" : "Gamma-ray burst name"}
        <input value={draft} onChange={event => setDraft(event.target.value)}
          pattern="([Gg][Rr][Bb] *)?[0-9]{6}[A-Za-z]?" maxLength={12} required placeholder="090423" />
      </label>
      <button className="btn ghost" type="submit">{isUk ? "Знайти сплеск" : "Find burst"}</button>
    </form>
    <div className="mission-research-links">
      {exampleBursts.map(event => <button key={event} type="button" className="btn ghost"
        aria-pressed={event === initialEvent} onClick={() => selectEvent(event)}>GRB {event}</button>)}
    </div>
    <ArchiveStatus loading={loading} error={error} isUk={isUk} retry={refetch} />
    {!loading && !error && result && <>
      <h3>{result.event} · XRT</h3>
      {result.points.length ? <LightCurve key={result.event} points={result.points} event={result.event} isUk={isUk} />
        : <p>{isUk ? "Для цієї події архів не повернув додатних вимірювань швидкості відліків." : "The archive returned no positive count-rate measurements for this event."}</p>}
      <ul className="mission-research-links">
        <li><a href={result.source}>UKSSDC · XRT</a></li>
        <li><a href={result.qdp}>{isUk ? "Числові дані (QDP)" : "Numeric data (QDP)"}</a></li>
        <li><a href={result.download}>{isUk ? "Архів кривих (ZIP)" : "Light-curve files (ZIP)"}</a></li>
        <li><a href={result.spectrum}>{isUk ? "Спектри" : "Spectra"}</a></li>
        <li><a href={result.observation}>{isUk ? "Спостереження NASA" : "NASA observations"}</a></li>
        <li><a href={`https://gcn.nasa.gov/circulars?query=${encodeURIComponent(result.event)}`}>GCN Circulars</a></li>
      </ul>
      <p className="mission-research-credit">UK Swift Science Data Centre · Evans et al. (2007, 2009)</p>
    </>}
    <a href={swiftSource}>{isUk ? "Повний каталог UKSSDC" : "Full UKSSDC catalogue"}</a>
  </div>;
}

function ProductCard({ item, isUk }) {
  return <article className="mission-archive-card">
    {item.preview && <img src={item.preview} alt={item.title} loading="lazy" decoding="async" />}
    <h3>{item.title}</h3>
    <p className="mission-archive-id">{item.id}</p>
    <p>{[item.start && item.start.replace(/Z$/, " UTC"), item.level, ...item.targets].filter(Boolean).join(" · ")}</p>
    <ul className="mission-research-links">
      <li><a href={item.record}>{isUk ? "Запис PDS" : "PDS record"}</a></li>
      {item.label && <li><a href={item.label}>{isUk ? "Метадані XML" : "XML label"}</a></li>}
      {item.files.map((file, index) => <li key={file}><a href={file}>{isUk ? "Файл" : "File"} {index + 1}</a></li>)}
    </ul>
  </article>;
}

function PlanetaryArchive({ mission, isUk }) {
  const [params, setParams] = useSearchParams();
  const datasets = research[mission].datasets;
  const dataset = datasets.find(item => item.key === params.get("dataset")) || datasets[0];
  const product = params.get("product") || "";
  const observed = params.get("observed") || "";
  const [selected, setSelected] = useState(dataset.key);
  const [productDraft, setProduct] = useState(product);
  const [dateDraft, setDate] = useState(observed);
  const [pagination, setPagination] = useState({ query: "", cursors: [] });
  const query = JSON.stringify([dataset.key, product, observed]);
  const cursors = pagination.query === query ? pagination.cursors : [];
  const after = cursors.at(-1) || "";
  const { data, loading, error, refetch } = useApi(
    () => getMissionArchive(mission, { dataset: dataset.key, product, observed, after }),
    { deps: [mission, dataset.key, product, observed, after] }
  );
  const lang = isUk ? "uk" : "en";
  return <div className="mission-archive-body">
    <form className="mission-research-form" onSubmit={event => {
      event.preventDefault();
      setPagination({ query: "", cursors: [] });
      setParams(previous => {
        const next = new URLSearchParams(previous);
        for (const [key, value] of Object.entries({ dataset: selected, product: productDraft.trim(), observed: dateDraft })) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        return next;
      }, { replace: true, preventScrollReset: true });
    }}>
      <label>{isUk ? "Колекція" : "Collection"}
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          {datasets.map(item => <option key={item.key} value={item.key}>{item[lang]}</option>)}
        </select>
      </label>
      <label>{isUk ? "Ідентифікатор продукту" : "Product identifier"}
        <input value={productDraft} onChange={event => setProduct(event.target.value)} maxLength={180}
          pattern={"[A-Za-z0-9_.:+\\-]*"} placeholder={isUk ? "Необов’язково" : "Optional"} />
      </label>
      <label>{isUk ? "Дата початку (UTC)" : "Start date (UTC)"}
        <input type="date" value={dateDraft} onChange={event => setDate(event.target.value)} />
      </label>
      <button className="btn ghost" type="submit">{isUk ? "Шукати" : "Search"}</button>
    </form>
    <div className="mission-research-links">
      <a href={`https://pds.nasa.gov/ds-view/pds/viewCollection.jsp?identifier=${encodeURIComponent(dataset.id)}`}>PDS · {dataset[lang]}</a>
    </div>
    <ArchiveStatus loading={loading} error={error} empty={!data?.items?.length} isUk={isUk} retry={refetch} />
    {!loading && !error && data && <>
      <div className="mission-archive-results">
        {data.items.map(item => <ProductCard key={item.id} item={item} isUk={isUk} />)}
      </div>
      {(cursors.length > 0 || data.next) && <nav className="mission-research-links" aria-label={isUk ? "Сторінки результатів" : "Result pages"}>
        <button className="btn ghost" type="button" disabled={!cursors.length}
          onClick={() => setPagination({ query, cursors: cursors.slice(0, -1) })}>{isUk ? "Попередня" : "Previous"}</button>
        <span>{isUk ? "Сторінка" : "Page"} {cursors.length + 1}</span>
        <button className="btn ghost" type="button" disabled={!data.next}
          onClick={() => setPagination({ query, cursors: [...cursors, data.next] })}>{isUk ? "Наступна" : "Next"}</button>
      </nav>}
    </>}
  </div>;
}

export default function MissionArchiveExplorer({ mission, isUk }) {
  return mission === "swift" ? <SwiftArchive isUk={isUk} /> : <PlanetaryArchive mission={mission} isUk={isUk} />;
}
