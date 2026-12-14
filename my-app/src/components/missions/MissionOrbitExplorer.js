import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CELESTIAL_BODIES, nearestOrbitSample, ORBIT_MISSIONS, readOrbitArchive } from "../../lib/missionOrbitData";
import { useApi } from "../../hooks/useApi";
import { orbitMeasurement, orbitSceneGeometry } from "../../lib/missionOrbitGeometry";
import MissionDiagram from "./MissionDiagram";
import MissionOrbitProjection from "./MissionOrbitProjection";
import "../../styles/mission-orbit-viewer.css";

const MissionOrbitScene = lazy(() => import("./MissionOrbitScene"));
const EMPTY = [];

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function visiblePoints(data) {
  return data?.available && data.trajectory?.length > 1 ? data.trajectory : EMPTY;
}

function useOrbitViewport() {
  const viewport = useRef(null);
  const [ready, setReady] = useState(typeof window !== "undefined" && !window.IntersectionObserver);
  useEffect(() => {
    if (!window.IntersectionObserver || ready || !viewport.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setReady(true);
    }, { rootMargin: "180px" });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [ready]);
  return [viewport, ready];
}

export default function MissionOrbitExplorer({ mission, data, archive, loading, error, refetch, content, accent, eyes, center, external }) {
  const { t, i18n } = useTranslation();
  const ui = t("missionDetail.ui.explorer", { returnObjects: true });
  const lang = i18n.language === "uk" ? 1 : 0;
  const locale = lang ? "uk-UA" : "en-GB";
  const [viewport, ready] = useOrbitViewport();
  const [view, setView] = useState("3d");
  const [range, setRange] = useState(null);
  const [selected, setSelected] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [focus, setFocus] = useState(null);
  const [fit, setFit] = useState(0);
  const [zoom, setZoom] = useState(0);
  const [encounter, setEncounter] = useState(null);
  const encounterKey = encounter?.encounter;
  const approach = useApi(async () => encounterKey
    ? { ...await readOrbitArchive(`${mission}-${encounterKey}`), encounterKey } : null, { deps: [mission, encounterKey] });

  const spec = ORBIT_MISSIONS[mission] || {};
  const livePoints = visiblePoints(data);
  const archivePoints = visiblePoints(archive);
  const preferred = spec.libration && archivePoints.length ? "archive" : "current";
  const useArchive = archivePoints.length > 0 && (!livePoints.length || (range ?? preferred) === "archive");
  const focusedEncounter = encounterKey && !approach.loading && !approach.error && approach.data?.encounterKey === encounterKey && approach.data.closest;
  const overview = useArchive ? archivePoints : livePoints;
  const feed = focusedEncounter ? approach.data : (useArchive ? archive : data);
  const points = focusedEncounter ? visiblePoints(feed) : overview;
  const closest = focusedEncounter ? nearestOrbitSample(points, feed.closest) : null;
  const index = selected === null ? (closest ?? points.length - 1) : Math.min(selected, points.length - 1);
  const point = points[index];
  const earthRange = point?.sceneEarth && Math.hypot(...point.scenePosition.map((value, axis) => value - point.sceneEarth[axis]));
  const body = feed?.center || center || spec.center || "earth";
  const name = content.name || spec.name;
  const dates = new Intl.DateTimeFormat(locale, { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" });
  const date = time => dates.format(new Date(time * 1000));
  const shortDate = time => new Date(time * 1000).toLocaleDateString(locale, { timeZone: "UTC", dateStyle: "medium" });
  const intervalLabel = points.length && points.at(-1).time - points[0].time <= 86_400 ? date : shortDate;
  const geometry = useMemo(() => points.length ? orbitSceneGeometry(points, body, feed?.frame, focus, spec.libration, Boolean(focusedEncounter)) : null,
    [points, body, feed?.frame, focus, spec.libration, focusedEncounter]);
  const contextPoints = archivePoints.length > livePoints.length || (spec.history && archivePoints.length) ? archivePoints : overview;
  const milestones = (spec.milestones || []).filter(event => contextPoints.length && event.time >= contextPoints[0].time && event.time <= contextPoints.at(-1).time);
  const eyesTarget = eyes || spec.eyes;
  const showRanges = livePoints.length > 0 && archivePoints.length > 0 && Boolean(spec.libration || spec.history);

  useEffect(() => {
    if (!playing || points.length < 2) return;
    const first = geometry.start;
    const last = geometry.end - 1;
    const timer = setInterval(() => {
      setSelected(current => current === null || current >= last ? first : Math.min(current + Math.max(1, Math.ceil((last - first) / 225)), last));
    }, 75);
    return () => clearInterval(timer);
  }, [playing, points.length, geometry]);

  function scrub(next) {
    setPlaying(false);
    if (focus !== null && (next < geometry.start || next >= geometry.end)) setFocus(next);
    setSelected(next);
  }

  function resetTrack(newRange) {
    setRange(newRange);
    setEncounter(null);
    setSelected(null);
    setFocus(null);
    setPlaying(false);
    setFit(value => value + 1);
  }

  function openMilestone(item) {
    setPlaying(false);
    if (item.encounter) {
      setEncounter(item);
      setSelected(null);
      setFocus(null);
      return;
    }
    setEncounter(null);
    if (contextPoints !== overview) setRange("archive");
    const sample = nearestOrbitSample(contextPoints, item.time);
    setSelected(sample);
    setFocus(contextPoints[sample].sceneEarth ? null : sample);
  }

  const projection = geometry && <MissionOrbitProjection geometry={geometry} index={index} accent={accent}
    label={lang ? "Проєкція розрахованої траєкторії" : "Projection of the calculated orbit"} />;
  const unavailable = loading ? ui.loading : ui.unavailable;
  const canZoom = view !== "projection";
  const equatorial = feed?.frame === "TEME";
  const footer = feed?.archived
    ? (lang ? "Архівний інтервал" : "Archived interval")
    : feed?.stale || error ? (lang ? "Збережені ефемериди" : "Cached ephemeris")
      : (lang ? "Опубліковані ефемериди" : "Published ephemeris");

  return <div className="mission-orbit-workbench" style={{ "--orbit-accent": accent || "#74d9eb" }}>
    {showRanges && <div className="mission-orbit-ranges" role="group" aria-label={lang ? "Дані траєкторії" : "Trajectory dataset"}>
      <button type="button" aria-pressed={useArchive} onClick={() => resetTrack("archive")}>
        {spec.libration ? (lang ? `Область ${spec.libration}` : `${spec.libration} region`) : (lang ? "Історія польоту" : "Flight history")}
      </button>
      <button type="button" aria-pressed={!useArchive} onClick={() => resetTrack("current")}>
        {lang ? "Останній інтервал" : "Latest interval"}
      </button>
    </div>}
    <div className="mission-orbit-viewer">
      <div className="mission-orbit-viewport" ref={viewport}>
        {point && <div className="mission-orbit-overlay">
          <div className="mission-orbit-identity"><span aria-hidden="true" /><strong>{name}</strong>
            <small>{date(point.time)} UTC</small>{focusedEncounter && <small>{encounter.label[lang]}</small>}</div>
          <div className="mission-orbit-modes" role="group" aria-label={ui.view}>
            {[["3d", "3D", "3D"], ["top", "Згори", "Top"], ["projection", "2D", "2D"]].map(([key, uk, en]) =>
              <button type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{lang ? uk : en}</button>)}
          </div>
        </div>}
        {geometry
          ? view === "projection" || !ready ? projection
            : <SceneBoundary fallback={<>{projection}<span className="mission-orbit-gesture">{lang ? "3D недоступне. Показано проєкцію." : "3D is unavailable. Showing the projection."}</span></>}>
              <Suspense fallback={projection}>
                <MissionOrbitScene geometry={geometry} selected={index} accent={accent || "#74d9eb"} fit={fit}
                  zoom={zoom} view={view} lang={lang} showRange={Boolean(focusedEncounter)} libration={spec.libration} />
              </Suspense>
            </SceneBoundary>
          : content.orbit?.labels
            ? <MissionDiagram mission={mission} labels={content.orbit.labels} note={ui.fallback} />
            : <div className="mission-orbit-empty" role="status"><p>{unavailable}</p></div>}
        {geometry && canZoom && <div className="mission-orbit-camera" role="group" aria-label={lang ? "Камера" : "Camera"}>
          <button type="button" aria-label={lang ? "Наблизити" : "Zoom in"} onClick={() => setZoom(value => value + 1)}>+</button>
          <button type="button" aria-label={lang ? "Віддалити" : "Zoom out"} onClick={() => setZoom(value => value - 1)}>−</button>
          <button type="button" aria-label={ui.reset} onClick={() => setFit(value => value + 1)}>⤢</button>
        </div>}
        {geometry && canZoom && <span className="mission-orbit-gesture">{view === "top"
          ? (equatorial ? (lang ? "Вигляд з півночі земного екватора" : "North equatorial view")
            : (lang ? "Вигляд з півночі екліптики" : "North ecliptic view"))
          : (lang ? "Перетягніть, щоб повернути сцену" : "Drag to rotate")}</span>}
      </div>
      {point && <>
        <div className="mission-orbit-controls">
          <div className="mission-orbit-transport">
            <button type="button" aria-pressed={playing} onClick={() => {
              if (!playing && index >= geometry.end - 1) setSelected(geometry.start);
              setPlaying(value => !value);
            }}>{playing ? ui.pause : ui.play}</button>
            <button type="button" onClick={() => { setFocus(null); setSelected(null); setPlaying(false); }}>
              {focusedEncounter ? (lang ? "Найближчий відлік" : "Closest sample") : (lang ? "Кінець інтервалу" : "End of interval")}
            </button>
            <button type="button" aria-pressed={focus !== null} onClick={() => {
              setPlaying(false);
              setFocus(value => value === null ? index : null);
            }}>{lang ? "Поблизу апарата" : "Near spacecraft"}</button>
            {encounter && <button type="button" onClick={() => resetTrack(range)}>{lang ? "До загальної траєкторії" : "Back to mission trajectory"}</button>}
          </div>
          {encounterKey && approach.loading && <p role="status">{ui.loading}</p>}
          {encounterKey && approach.error && <p role="status">{lang ? "Докладна ділянка прольоту недоступна." : "The detailed encounter track is unavailable."}</p>}
          <label className="mission-orbit-time" htmlFor={`${mission}-time`}>{lang ? "Час вибраної точки" : "Selected sample time"}</label>
          <input id={`${mission}-time`} type="range" min="0" max={points.length - 1} value={index}
            aria-valuetext={`${date(point.time)} UTC`} onChange={event => scrub(Number(event.target.value))} />
          <div className="mission-orbit-range"><span>{intervalLabel(points[0].time)}</span><span>{intervalLabel(points.at(-1).time)}</span></div>
          {milestones.length > 0 && <div className="mission-orbit-milestones" role="group" aria-label={lang ? "Етапи польоту" : "Flight milestones"}>
            {milestones.map(item => {
              const sample = nearestOrbitSample(contextPoints, item.time);
              return <button type="button" key={item.time} aria-pressed={encounter ? encounter === item : contextPoints === points && sample === index}
                onClick={() => openMilestone(item)}>
                <strong>{item.label[lang]}</strong><small>{shortDate(item.time)}</small>
              </button>;
            })}
          </div>}
        </div>
        <div className="mission-orbit-readout">
          <div><span>{ui.selectedRange} · {CELESTIAL_BODIES[earthRange === undefined ? body : "earth"].label[lang]}</span>
            <strong>{orbitMeasurement(earthRange ?? Math.hypot(...point.position), locale)} {ui.km}</strong></div>
          <div><span>{ui.selectedSpeed}</span><strong>{orbitMeasurement(Math.hypot(...point.velocity), locale)} {ui.kms}</strong></div>
          <div><span>{lang ? "Система відліку" : "Reference frame"}</span><strong>
            {geometry.rotated ? (lang ? "Обертається із Сонцем і Землею" : "Sun–Earth rotating") : feed.frame || "J2000"}
          </strong></div>
        </div>
      </>}
    </div>
    <div className="mission-orbit-provenance">
      {point ? <>
        <span>{footer}</span>
        {feed.source_url && <a href={feed.source_url} target="_blank" rel="noopener noreferrer">{feed.source} ↗</a>}
        {feed.element_epoch && <span>{lang ? "Епоха елементів" : "Element epoch"} · {date(feed.element_epoch)} UTC</span>}
        {geometry.librationPoint && <span>{lang ? `Мітка ${spec.libration} позначає орієнтовну відстань 1,5 млн км.` : `The ${spec.libration} marker indicates the nominal distance of 1.5 million km.`}</span>}
        {geometry.earth.length > 0 && <span>{lang ? "Розміри Сонця й Землі збільшено для видимості." : "The Sun and Earth are enlarged for visibility."}</span>}
        {geometry.guides.length > 0 && <span>{lang ? "Кільця позначають середні орбітальні відстані планет." : "Rings mark mean planetary orbital distances."}</span>}
        {geometry.includeBody && geometry.radius < 0.16 && geometry.earth.length === 0 && <span>{lang ? "Центральне тіло збільшено для видимості." : "The central body is enlarged for visibility."}</span>}
      </> : !loading && refetch && <button type="button" className="btn ghost" onClick={refetch}>{ui.retry}</button>}
      {eyesTarget && <a href={`https://eyes.nasa.gov/apps/solar-system/#${eyesTarget}`} target="_blank" rel="noopener noreferrer">NASA Eyes ↗</a>}
      {(external || spec.external) && <a href={external || spec.external} target="_blank" rel="noopener noreferrer">ESA Quick-Look Analysis ↗</a>}
    </div>
  </div>;
}
