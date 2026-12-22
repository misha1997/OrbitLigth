// Voyager trajectory diagram (hero SVG): Sun at center, planetary orbits,
// heliopause ring, and Voyager 1 (gold, north) / Voyager 2 (teal, south)
// trajectories with clickable milestone dots and anchored popups.
import { useState, useRef, useLayoutEffect, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";

const GOLD = "var(--gold)";
const TEAL = "var(--teal)";
const AU_KM = 149597870.7;

// id → which probe's color/label to use; coordinates come from the original SVG.
const NODES = [
  { id: "start",      x: 166.4, y: 260.0, probe: "v1", year: "1977", label: "start" },
  { id: "v1_jupiter", x: 211.5, y: 202.3, probe: "v1", year: "1979", label: "jupiter" },
  { id: "v1_saturn",  x: 227.9, y: 181.3, probe: "v1", year: "1980", label: "saturn" },
  { id: "v1_helio",   x: 320.1, y: 63.3,  probe: "v1", year: "2012", label: "helio" },
  { id: "v1_now",     x: 365.1, y: 5.6,   probe: "v1", year: "2026", label: null, au: "166", liveKey: "voyager1" },
  { id: "v2_jupiter", x: 220.8, y: 309.0, probe: "v2", year: "1979", label: "jupiter" },
  { id: "v2_saturn",  x: 240.6, y: 326.8, probe: "v2", year: "1981", label: "saturn" },
  { id: "v2_uranus",  x: 265.3, y: 349.1, probe: "v2", year: "1986", label: "uranus" },
  { id: "v2_neptune", x: 280.2, y: 362.4, probe: "v2", year: "1989", label: "neptune" },
  { id: "v2_helio",   x: 351.9, y: 427.0, probe: "v2", year: "2018", label: "helio" },
  { id: "v2_now",     x: 384.0, y: 456.0, probe: "v2", year: "2026", label: null, au: "139", liveKey: "voyager2" },
];

const VB_X = 0;
const VB_Y = -16;
const VB_W = 540;
const VB_H = 552;

export default function OrbitMap({ ephemerides }) {
  const { t } = useTranslation();
  const [sel, setSel] = useState(null);
  const [pos, setPos] = useState(null);
  const stageRef = useRef(null);

  const color = (p) => (p === "v1" ? GOLD : TEAL);

  const liveAu = (n) => {
    if (!n.liveKey) return n.au;
    const ephem = ephemerides?.[n.liveKey]?.data;
    if (ephem?.available && Number.isFinite(ephem.distance_center_km)) {
      return String(Math.round(ephem.distance_center_km / AU_KM));
    }
    return n.au;
  };

  const tag = (n) =>
    n.label
      ? `${n.year} · ${t("voyager.orbitMap." + n.label)}`
      : `${n.year} · ${t("voyager.orbitMap.nowAu", { au: liveAu(n) })}`;

  const active = NODES.find((n) => n.id === sel);

  // Convert the selected dot's viewBox coords to pixel coords within the stage,
  // so the popup can be anchored to the dot. Recompute on resize while open.
  const measure = useCallback(() => {
    if (!sel || !stageRef.current) { setPos(null); return; }
    const n = NODES.find((x) => x.id === sel);
    if (!n) { setPos(null); return; }
    const w = stageRef.current.clientWidth || 460;
    const h = stageRef.current.clientHeight || w;
    const px = ((n.x - VB_X) / VB_W) * w;
    const py = ((n.y - VB_Y) / VB_H) * h;
    const half = 122;
    const left = w < half * 2 ? w / 2 : Math.max(half, Math.min(w - half, px));
    setPos({ left, top: py, below: py < 110 });
  }, [sel]);

  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    if (!sel) return;
    const onResize = () => measure();
    const onKeyDown = (e) => { if (e.key === "Escape") setSel(null); };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sel, measure]);

  return (
    <div className="orbit-wrap voyager-orbit-wrap">
      <div className="orbit-stage" ref={stageRef} onClick={() => setSel(null)}>
        <svg viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={t("voyager.orbitMap.helioLabel")}>
          <defs>
            <radialGradient id="voyager-sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.45" />
              <stop offset="55%" stopColor="var(--gold)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="166.4" cy="260.0" r="24" fill="url(#voyager-sun-glow)" />
          <circle className="orbit-ring" cx="166.4" cy="260.0" r="33.3" />
          <circle className="orbit-ring" cx="166.4" cy="260.0" r="73.2" />
          <circle className="orbit-ring" cx="166.4" cy="260.0" r="99.8" />
          <circle className="orbit-ring" cx="166.4" cy="260.0" r="133.1" />
          <circle className="orbit-ring" cx="166.4" cy="260.0" r="153.1" />
          <circle className="orbit-ring helio" cx="166.4" cy="260.0" r="249.6" />
          <text className="orbit-label" x="166.4" y="524" textAnchor="middle" fill="var(--coral)">{t("voyager.orbitMap.helioLabel")}</text>

          <circle cx="166.4" cy="260.0" r="6" fill="var(--gold)" />
          <circle cx="166.4" cy="260.0" r="11" fill="none" stroke="var(--gold)" strokeOpacity=".35" />

          <line className="v1-path" x1="166.4" y1="260.0" x2="365.1" y2="5.6" />
          <line className="v2-path" x1="166.4" y1="260.0" x2="384.0" y2="456.0" />

          {NODES.map((n) => {
            const c = color(n.probe);
            const on = sel === n.id;
            const labelY = n.id === "v1_now" ? n.y + 4 : n.y - 6;
            return (
              <g
                key={n.id}
                className={"v-node" + (on ? " active" : "")}
                onClick={(e) => { e.stopPropagation(); setSel(on ? null : n.id); }}
                role="button"
                tabIndex={0}
                aria-label={`${t("voyager.orbitMap.probe." + n.probe)} — ${tag(n)}`}
                aria-pressed={on}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSel(on ? null : n.id);
                  }
                }}
              >
                <circle cx={n.x} cy={n.y} r="13" fill="transparent" />
                <circle className="v-dot" cx={n.x} cy={n.y} r={on ? 5 : 3.8} fill={c} />
                {on && <circle className="v-ring" cx={n.x} cy={n.y} r="8" fill="none" stroke={c} strokeWidth="1.5" />}
                <text className="v-tag" x={n.x + 10} y={labelY} textAnchor="start" fill={c}>{tag(n)}</text>
              </g>
            );
          })}
        </svg>

        {active && pos && (
          <div
            className={"oi-pop" + (pos.below ? " below" : "")}
            style={{ left: pos.left, top: pos.top }}
            role="dialog"
            aria-label={tag(active)}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="oi-card">
              <div className="oi-head">
                <span className={"oi-probe " + active.probe}>{t("voyager.orbitMap.probe." + active.probe)}</span>
                <span className="oi-tag">{tag(active)}</span>
                <button type="button" className="oi-close" onClick={() => setSel(null)} aria-label="×">×</button>
              </div>
              <p className="oi-desc">{t("voyager.orbitMap.milestones." + active.id)}</p>
            </div>
          </div>
        )}
      </div>
      <div className="oi-hint">{t("voyager.orbitMap.hint")}</div>
    </div>
  );
}
