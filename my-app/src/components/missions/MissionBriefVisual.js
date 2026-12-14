import { useId, useState } from "react";
import MissionImage from "./MissionImage";
import { briefText } from "../../lib/missionBriefs";

function Legend({ items }) {
  return <ul className="brief-legend">
    {items.map(([color, label]) => <li key={label}><span className={`brief-swatch ${color}`} aria-hidden="true" />{label}</li>)}
  </ul>;
}

function Choices({ label, choices, selected, onChange }) {
  return <div className="brief-choices" role="group" aria-label={label}>
    {choices.map((choice, i) => <button key={choice} type="button" className="btn ghost" aria-pressed={selected === i}
      onClick={() => onChange(i)}>{choice}</button>)}
  </div>;
}

function Orbit({ isUk }) {
  const [phase, setPhase] = useState(0);
  const clip = useId();
  const choices = isUk ? ["Біля Юпітера", "Далеко від Юпітера"] : ["Near Jupiter", "Far from Jupiter"];
  const explanation = phase === 0
    ? (isUk ? "Поблизу Юпітера Juno рухається швидше й може роздивитися його хмари та виміряти поля з близької відстані." : "Near Jupiter, Juno moves faster and can image clouds and measure fields at close range.")
    : (isUk ? "Більшість часу між зближеннями Juno проводить далеко від Юпітера, поза найінтенсивнішими ділянками радіаційних поясів." : "Between close passes, Juno spends most of its time far from Jupiter’s most intense radiation belts.");
  return <>
    <svg className="brief-svg" viewBox="0 0 560 252" role="img" aria-label={isUk ? `Витягнута орбіта Juno. ${choices[phase]}` : `Juno’s elongated orbit. ${choices[phase]}`}>
      <defs><clipPath id={clip}><circle cx="94" cy="126" r="19" /></clipPath></defs>
      <path className="brief-guide" d="M44 126H516" />
      <ellipse className="brief-orbit-line" cx="280" cy="126" rx="220" ry="117" />
      <circle cx="94" cy="126" r="19" fill="#d4ae82" />
      <g clipPath={`url(#${clip})`} stroke="#946348" opacity=".75">
        <path d="M73 116H115M73 127H115M73 138H115" strokeWidth="5" />
      </g>
      <circle cx={phase === 0 ? 500 : 60} cy="126" r="5" className="brief-orbit-station" />
      <circle cx={phase === 0 ? 60 : 500} cy="126" r="13" className="brief-marker-halo" />
      <circle cx={phase === 0 ? 60 : 500} cy="126" r="6" className="brief-marker" />
    </svg>
    <div className="brief-visual-toolbar">
      <Legend items={[["planet", isUk ? "Юпітер" : "Jupiter"], ["teal", isUk ? "Орбіта" : "Orbit"], ["gold", "Juno"]]} />
      <Choices label={isUk ? "Положення на орбіті" : "Orbit position"} choices={choices} selected={phase} onChange={setPhase} />
    </div>
    <p className="brief-explanation" aria-live="polite">{explanation}</p>
  </>;
}

function transitDepth(radiusPercent) {
  return (radiusPercent / 100) ** 2 * 100;
}

function Transit({ isUk }) {
  const id = useId();
  const [radius, setRadius] = useState(10);
  const depth = transitDepth(radius);
  const format = (value, digits = 0) => new Intl.NumberFormat(isUk ? "uk-UA" : "en", { maximumFractionDigits: digits }).format(value);
  const y = flux => 25 + (100 - flux) * 41;
  const curve = `M56 ${y(100)}H136L174 ${y(100 - depth)}H306L344 ${y(100)}H424`;
  return <div className="brief-chart-layout">
    <div>
    <div className="brief-chart-label">{isUk ? "Відносний блиск зорі" : "Relative starlight"}</div>
    <svg className="brief-svg brief-chart" viewBox="0 0 450 235" role="img"
      aria-label={isUk ? `Модель кривої блиску зі спадом ${format(depth, 2)}%` : `Model light curve with a ${format(depth, 2)}% dip`}>
      {[100, 99, 98, 97, 96].map(flux => <g key={flux}>
        <path className="brief-chart-grid" d={`M56 ${y(flux)}H424`} />
        <text x="45" y={y(flux) + 4} textAnchor="end">{flux}%</text>
      </g>)}
      <rect className="brief-chart-transit" x="136" y="25" width="208" height="164" />
      {[0, 1, 2, 3, 4].map(hour => <g key={hour}>
        <path className="brief-chart-grid" d={`M${56 + hour * 92} 189v6`} />
        <text x={56 + hour * 92} y="218" textAnchor="middle">{hour}</text>
      </g>)}
      <path className="brief-chart-axis" d="M56 22V189H424" />
      <path className="brief-chart-curve" d={curve} />
      <circle cx="240" cy={y(100 - depth)} r="4.5" className="brief-marker" />
    </svg>
    <div className="brief-chart-time">{isUk ? "Час, год" : "Time, hours"}</div>
    </div>
    <div className="brief-range">
      <div className="brief-transit-depth"><span>{isUk ? "Спад блиску" : "Brightness dip"}</span><output htmlFor={id}>{format(depth, 2)}%</output></div>
      <label htmlFor={id}>{isUk ? "Радіус планети відносно зорі" : "Planet radius relative to the star"}</label>
      <strong>{format(radius)}%</strong>
      <input id={id} type="range" min="3" max="18" step="1" value={radius} onChange={event => setRadius(Number(event.target.value))}
        aria-valuetext={isUk ? `${format(radius)}% радіуса зорі` : `${format(radius)}% of the star’s radius`} />
      <p>{isUk ? "Якщо радіус планети подвоїти, спад блиску зросте вчетверо." : "Doubling the planet’s radius makes the dip four times as deep."}</p>
    </div>
  </div>;
}

const GALAXIES = [[104,74], [166,104], [209,61], [351,65], [394,97], [451,76], [121,147], [195,160], [367,157], [443,147], [147,202], [251,190], [323,198], [414,197]];
function Lensing({ isUk }) {
  const [lensed, setLensed] = useState(1);
  const choices = isUk ? ["Без лінзування", "З лінзуванням"] : ["Without lensing", "With lensing"];
  return <>
    <svg className="brief-svg" viewBox="0 0 560 252" role="img" aria-label={isUk ? `Видимі форми фонових галактик. ${choices[lensed]}` : `Apparent background galaxy shapes. ${choices[lensed]}`}>
      {lensed === 1 && <g><circle className="brief-lens-halo" cx="280" cy="125" r="47" /><circle className="brief-marker" cx="280" cy="125" r="10" /></g>}
      {GALAXIES.map(([x, y], i) => {
        const angle = Math.atan2(y - 125, x - 280) * 180 / Math.PI + 90;
        const stretch = lensed ? Math.max(2, 8 - Math.hypot(x - 280, y - 125) / 35) : 0;
        return <ellipse key={x} className="brief-galaxy" cx={x} cy={y} rx={9 + stretch} ry={lensed ? 5 : 7}
          transform={`rotate(${lensed ? angle : i * 41} ${x} ${y})`} />;
      })}
    </svg>
    <div className="brief-visual-toolbar">
      <Legend items={[["teal", isUk ? "Фонові галактики" : "Background galaxies"], ...(lensed ? [["gold", isUk ? "Маса-лінза" : "Foreground lens"]] : [])]} />
      <Choices label={isUk ? "Режим лінзування" : "Lensing comparison"} choices={choices} selected={lensed} onChange={setLensed} />
    </div>
  </>;
}

function Optics({ isUk }) {
  return <>
    <svg className="brief-svg" viewBox="0 0 560 252" role="img" aria-label={isUk ? "Два відбиття спрямовують рентгенівські промені на детектор" : "Two reflections focus X-rays onto a detector"}>
      <path className="brief-guide" d="M34 126H524" />
      <g className="brief-mirror">
        <path d="M140 65Q177 65 216 71M251 79Q281 84 322 98M140 187Q177 187 216 181M251 173Q281 168 322 154" />
        <path d="M140 91Q177 91 216 97M251 103Q281 108 322 119M140 161Q177 161 216 155M251 149Q281 144 322 133" />
      </g>
      <g className="brief-ray">
        <path d="M37 67H181L285 86L492 126M37 185H181L285 166L492 126" />
        <path d="M37 93H181L285 110L492 126M37 159H181L285 142L492 126" opacity=".55" />
      </g>
      <rect x="492" y="106" width="11" height="40" rx="3" className="brief-marker" />
    </svg>
    <Legend items={[["teal", isUk ? "Рентгенівські промені" : "X-rays"], ["silver", isUk ? "Дзеркала (показано дві пари)" : "Mirrors (two pairs shown)"], ["gold", isUk ? "Детектор" : "Detector"]]} />
  </>;
}

function Orbiters({ isUk }) {
  return <>
    <svg className="brief-svg" viewBox="0 0 560 252" role="img" aria-label={isUk ? "Дві наукові орбіти навколо Меркурія: ближча MPO і витягнута Mio" : "Two Mercury science orbits: closer MPO and elongated Mio"}>
      <ellipse className="brief-orbit-line" cx="240" cy="126" rx="109" ry="69" transform="rotate(-17 240 126)" />
      <ellipse className="brief-mio-line" cx="290" cy="125" rx="199" ry="95" transform="rotate(5 290 125)" />
      <circle cx="221" cy="126" r="39" fill="#9f9b96" />
      <g fill="#787570"><circle cx="205" cy="114" r="10"/><circle cx="232" cy="134" r="12"/><circle cx="240" cy="109" r="6" /></g>
    </svg>
    <Legend items={[["teal", isUk ? "MPO · поверхня та надра" : "MPO · surface and interior"], ["gold", isUk ? "Mio · магнітне оточення" : "Mio · magnetic environment"]]} />
  </>;
}

const STEP_SHAPES = {
  observations: ["M8 37H30L42 9 53 52 64 29H89", "M21 44a29 29 0 0 1 51-24m-14-1 15 1-2-15", "M9 12Q24 47 86 48M9 24Q34 50 86 52"],
  samples: ["M16 34 44 8 76 23 81 41 57 53 25 47ZM27 30l15-9 16 4M50 42l16-7", "M14 49h70M33 22h30l-8 14H41ZM48 7v11m-6-6 6 6 6-6M41 45l-2-4m11 4v-3m6 3 2-4", "M24 35h48L59 18H37ZM24 35l8 9h32l8-9M15 54q33-12 66 0"],
};
function Sequence({ visual, isUk }) {
  const shapes = STEP_SHAPES[visual.icons || "observations"];
  return <ol className="brief-sequence">
    {visual.steps.map(([title, description], i) => <li className="card brief-step" key={title[0]}>
        <svg className="brief-step-icon" viewBox="0 0 96 60" aria-hidden="true"><path d={shapes[i]} /></svg>
        <div className="brief-step-copy">
          <span className="brief-step-number">0{i + 1}</span>
          <h3>{briefText(title, isUk)}</h3>
          <p>{briefText(description, isUk)}</p>
        </div>
      </li>)}
  </ol>;
}

function Evidence({ visual, gallery, isUk }) {
  const photo = visual.photo || gallery[visual.index];
  const source = visual.imageSource || photo.source;
  return <div className="brief-evidence">
    <MissionImage src={photo.image} alt={briefText(visual.imageLabel, isUk)} />
    <div className="brief-evidence-copy">
      <h3>{briefText(visual.imageLabel, isUk)}</h3>
      {visual.readings && <dl>{visual.readings.map(([en, uk, valueEn, valueUk]) => <div key={en}>
        <dt>{isUk ? uk : en}</dt><dd>{isUk ? valueUk : valueEn}</dd>
      </div>)}</dl>}
      {!visual.readings && <p>{briefText(visual.note, isUk)}</p>}
      <small>{photo.credit}</small>
      {source && <a className="section-link" href={source} target="_blank" rel="noopener noreferrer">{isUk ? "Джерело зображення" : "Image source"} ↗</a>}
    </div>
  </div>;
}

const VISUALS = { orbit: Orbit, transit: Transit, lensing: Lensing, optics: Optics, orbiters: Orbiters, sequence: Sequence, photo: Evidence };
export default function MissionBriefVisual({ visual, gallery, isUk }) {
  const Visual = VISUALS[visual.kind];
  const note = visual.kind === "photo" && !visual.readings ? null : visual.note;
  return <figure className={`card brief-visual brief-visual--${visual.kind}`} aria-label={briefText(visual.title, isUk)}>
    <Visual visual={visual} gallery={gallery} isUk={isUk} />
    <figcaption className="brief-visual-caption">
      {note && <span>{briefText(note, isUk)}</span>}
      <a className="section-link" href={visual.source} target="_blank" rel="noopener noreferrer">{isUk ? "Про науковий метод" : "About the science"} ↗</a>
    </figcaption>
  </figure>;
}
