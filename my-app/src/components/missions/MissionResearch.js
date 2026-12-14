import { lazy, Suspense, useState } from "react";
import { useLocation } from "react-router-dom";
import research from "../../data/missionResearch.json";
import { getMissionEphemeris } from "../../lib/api";
import { useApi } from "../../hooks/useApi";
import MissionImage from "./MissionImage";
import MissionHistoricalTrack from "./MissionHistoricalTrack";
import MissionTimeline from "./MissionTimeline";
import "../../styles/mission-research.css";

const MissionArchiveExplorer = lazy(() => import("./MissionArchiveExplorer"));
const archiveTitles = {
  swift: ["Архів гамма-сплесків", "Gamma-ray burst archive"],
  hayabusa2: ["Знімки, спектри й зразки Рюґу", "Ryugu images, spectra and samples"],
  bepicolombo: ["Дані прольотів BepiColombo", "BepiColombo flyby data"],
  magellan: ["Радарні мозаїки, висоти й гравітація Венери", "Venus radar mosaics, elevation and gravity"],
  messenger: ["Знімки й висотні вимірювання Меркурія", "Mercury images and elevation measurements"],
};
function Ephemeris({ mission, isUk }) {
  const { data, loading, error, refetch } = useApi(() => getMissionEphemeris(mission), { deps: [mission] });
  const position = research[mission].position;
  if (loading) return <p role="status">{isUk ? "Завантаження ефемерид…" : "Loading ephemeris…"}</p>;
  if (error || !data?.available) {
    return <div role="status" className="mission-research-links">
      <span>{isUk ? "Розрахунок положення зараз недоступний." : "Calculated position is currently unavailable."}</span>
      <button type="button" className="btn ghost" onClick={refetch}>{isUk ? "Повторити" : "Retry"}</button>
    </div>;
  }
  const number = new Intl.NumberFormat(isUk ? "uk-UA" : "en", { maximumFractionDigits: 2 });
  const body = mission === "bepicolombo" ? (isUk ? "Меркурій" : "Mercury") : (isUk ? "Сонце" : "Sun");
  const km = isUk ? "км" : "km";
  const states = data.trajectory;
  const latest = states.at(-1)?.position;
  const extent = Math.max(1, ...states.map(({ position: [x, y] }) => Math.hypot(x, y)));
  const plotX = x => 280 + 105 * x / extent;
  const plotY = y => 119 - 105 * y / extent;
  return <>
    <dl className="mission-research-metrics">
      <div><dt>{isUk ? "Тіло відліку" : "Reference body"}</dt><dd>{body}</dd></div>
      <div><dt>{isUk ? "Відстань від центра" : "Range from centre"}</dt><dd>{number.format(data.distance_center_km)} {km}</dd></div>
      <div><dt>{isUk ? "Відносна швидкість" : "Relative speed"}</dt><dd>{number.format(data.speed_center_kms)} {isUk ? "км/с" : "km/s"}</dd></div>
      {data.distance_earth_km != null && <div><dt>{isUk ? "Відстань від Землі" : "Range from Earth"}</dt><dd>{number.format(data.distance_earth_km)} {km}</dd></div>}
    </dl>
    {latest && <figure className="mission-science-figure">
      <svg className="mission-track-plot" viewBox="0 0 560 238" role="img"
        aria-label={isUk ? "Нещодавній відрізок траєкторії в проєкції XY" : "Recent spacecraft trajectory in the XY plane"}>
        <path className="mission-curve-grid" d="M150 119H410 M280 6V232" />
        <text x="416" y="123">X</text>
        <text x="286" y="14">Y</text>
        <circle cx="280" cy="119" r="4" fill="currentColor" />
        <polyline className="mission-track-line" points={states.map(({ position: [x, y] }) => `${plotX(x)},${plotY(y)}`).join(" ")} />
        <circle className="mission-track-point" cx={plotX(latest[0])} cy={plotY(latest[1])} r="5" />
      </svg>
      <figcaption>
        {isUk ? "Проєкція XY, в центрі — " : "XY projection centred on "}{body}.{" "}
        <span>{["X", "Y", "Z"].map((axis, idx) => `${axis} ${number.format(latest[idx])} ${km}`).join(" · ")}</span>
      </figcaption>
    </figure>}
    <p>
      {data.stale ? (isUk ? "Останній доступний розрахунок" : "Last available calculation") : (isUk ? "Розрахункова ефемерида" : "Calculated ephemeris")}
      {" · "}<time dateTime={new Date(data.as_of * 1000).toISOString()}>{new Date(data.as_of * 1000).toISOString().slice(0, 16).replace("T", " ")} UTC</time>
      {" · "}{data.frame}{" · "}<a href={data.source_url || position.url}>{data.source}</a>
    </p>
  </>;
}

export function MissionJourney({ mission, isUk }) {
  const [showPosition, setShowPosition] = useState(false);
  const lang = isUk ? "uk" : "en";
  const { overview, position, timeline, source } = research[mission];
  const active = mission === "hayabusa2";
  const isBepi = mission === "bepicolombo";
  return (
    <section className="mission-research" id="mission-history" aria-labelledby="mission-history-title">
      <h2 id="mission-history-title">{isBepi ? (isUk ? "Хронологія місії й прибуття до Меркурія" : "Mission timeline and Mercury arrival")
        : (isUk ? "Історія та положення апарата" : "Mission history and spacecraft position")}</h2>
      <p>{overview[lang]} <a href={overview.url}>{isUk ? "Першоджерело" : "Primary source"}</a></p>
      <details className="mission-research-details" open={isBepi || undefined}>
        <summary>{isUk ? "Хронологія місії" : "Mission timeline"}</summary>
        <MissionTimeline embedded events={timeline.map(event => ({
          id: event.date, displayDate: event.date, title: event[lang],
          type: event.planned ? (isUk ? "Заплановано" : "Planned") : undefined,
        }))} />
        <a href={source.url}>{source[lang]}</a>
      </details>
      {!isBepi && <MissionHistoricalTrack mission={mission} isUk={isUk} />}
      <div className="mission-research-links">
        {active && <button type="button" className="btn ghost" aria-expanded={showPosition}
          onClick={() => setShowPosition(value => !value)}>
          {showPosition ? (isUk ? "Згорнути ефемериди" : "Hide ephemeris") : (isUk ? "Показати розрахункове положення" : "Show calculated position")}
        </button>}
        <a href={position.url}>{position[lang]}</a>
        {mission === "messenger" && <a href="https://science.nasa.gov/photojournal/best-determination-of-messengers-impact-location/">
          {isUk ? "Остаточна оцінка місця удару NASA" : "NASA’s final impact location estimate"}
        </a>}
      </div>
      {showPosition && <Ephemeris mission={mission} isUk={isUk} />}
    </section>
  );
}

export function MissionDataArchive({ mission, isUk }) {
  const { search } = useLocation();
  const [sharedSearch] = useState(() => new URLSearchParams(search).has(mission === "swift" ? "grb" : "dataset"));
  const [open, setOpen] = useState(sharedSearch);
  const lang = isUk ? "uk" : "en";
  const { archive, links } = research[mission];
  const [uk, en] = archiveTitles[mission];
  return (
    <section className="mission-research" id="data-archive" aria-labelledby="mission-archive-title">
      <h2 id="mission-archive-title">{isUk ? uk : en}</h2>
      <p>{mission === "swift"
        ? (isUk ? "Знайдіть гамма-сплеск за назвою та перегляньте рентгенівську криву блиску й оригінальні продукти Swift." : "Find a gamma-ray burst by name to explore its X-ray light curve and original Swift products.")
        : (isUk ? "Виберіть колекцію, щоб переглянути архівні продукти та знайти оригінальні файли за датою або ідентифікатором." : "Choose a collection to browse archive products and locate original files by observation date or identifier.")}</p>
      {mission === "bepicolombo" && <p>{isUk
        ? "Каталог містить опубліковані матеріали M-CAM. Наукові продукти MPO й Mio доступні в архіві ESA в міру випуску."
        : "The catalogue includes released M-CAM products. Check the ESA archive for MPO and Mio science products as they are published."}</p>}
      <details className="mission-research-details" open={sharedSearch || undefined}
        onToggle={event => { if (event.currentTarget.open) setOpen(true); }}>
        <summary>{isUk ? "Відкрити дослідник даних" : "Open data explorer"}</summary>
        {open && <Suspense fallback={<p role="status">{isUk ? "Завантаження…" : "Loading…"}</p>}>
          <MissionArchiveExplorer mission={mission} isUk={isUk} />
        </Suspense>}
      </details>
      <div className="mission-research-links">
        {archive && <a href={archive.url}>{archive[lang]}</a>}
        {links?.map(link => <a key={link.url} href={link.url}>{link[lang]}</a>)}
        {mission === "swift" && <>
          <a href="https://heasarc.gsfc.nasa.gov/W3Browse/swiftbrowse.html">NASA HEASARC · Swift</a>
          <a href="https://www.swift.ac.uk/xrt_curves/00350184/">UKSSDC · GRB 090423</a>
          <a href="https://gcn.nasa.gov/docs/circulars/archive">{isUk ? "Архів циркулярів GCN" : "GCN Circulars archive"}</a>
        </>}
      </div>
    </section>
  );
}

export function MissionVideo({ mission, isUk }) {
  const [playing, setPlaying] = useState(false);
  const video = research[mission].video;
  const title = video[isUk ? "uk" : "en"];
  return (
    <figure className="mission-research-video">
      {video.media && playing ? (
        <video src={video.media} poster={video.poster} controls autoPlay playsInline preload="none" aria-label={title} />
      ) : video.media ? (
        <button type="button" onClick={() => setPlaying(true)} className="mission-research-video-trigger">
          <MissionImage src={video.poster} alt="" />
          <span>{isUk ? "Відтворити" : "Play"} · {title}</span>
        </button>
      ) : (
        <a href={video.url}><MissionImage src={video.poster} alt="" />
          <span>{isUk ? "Відео" : "Video"} · {title} ↗</span>
        </a>
      )}
      <figcaption>{video.credit}{video.media && <> · <a href={video.url}>{isUk ? "Оригінал і опис" : "Original and description"}</a></>}</figcaption>
    </figure>
  );
}
