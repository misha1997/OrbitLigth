import { useState } from "react";

const OPTICAL_COMPONENTS = [
  {
    num: "1",
    pin: { x: 14, y: 50 },
    titleUk: "1. Зовнішній затінювальний конус (External Occulter)",
    titleEn: "1. External Conical Occulter Disks",
    tag: "OCCULTER A1/A2",
    descUk:
      "Багатодисковий полірований конус, винесений далеко вперед перед вхідною апертурою. Створює штучне сонячне затемнення, відсікаючи пряме світло фотосфери Сонця, що у 1 000 000 разів яскравіше за корону.",
    descEn:
      "A polished multi-disk assembly mounted on a pylon in front of the lens. Casts an artificial total solar eclipse shadow, blocking the blinding photosphere 1,000,000× brighter than the corona.",
    metricUk: "Пригнічення світла > 10⁻⁸ • Діаметр 80 мм",
    metricEn: "Light rejection > 10⁻⁸ • Diameter 80 mm",
    color: "#FCD34D",
  },
  {
    num: "2",
    pin: { x: 32, y: 50 },
    titleUk: "2. Об'єктив корони високої чистоти (Objective Lens O1)",
    titleEn: "2. Super-Polished Coronal Objective Lens O1",
    tag: "LENS O1",
    descUk:
      "Апохроматична лінза з наднизьким рівнем розсіювання світла (мікрошорсткість менше 0.3 нм). Знаходиться повністю у глибокій тіні зовнішнього затінювача і фокусує лише тьмяне світло сонячної корони.",
    descEn:
      "Super-polished apochromatic lens with surface microroughness <0.3 nm. Operating in the deep shadow of the occulter, it collects only the faint coronal emission.",
    metricUk: "Фокус f = 200 мм • Мікрошорсткість < 0.3 нм",
    metricEn: "Focal length f = 200 mm • Roughness < 0.3 nm",
    color: "#38BDF8",
  },
  {
    num: "3",
    pin: { x: 50, y: 50 },
    titleUk: "3. Внутрішній затінювач (Internal Occulter A3)",
    titleEn: "3. Internal Diffraction Occulter A3",
    tag: "OCCULTER A3",
    descUk:
      "Встановлений у проміжному фокусі. Блокує залишкове світло сонячного диска, що огинає край зовнішнього диска внаслідок хвильової дифракції Френеля.",
    descEn:
      "Positioned at the intermediate focal plane. Traps residual diffraction fringe light that diffracts around the edges of the external occulter.",
    metricUk: "Точне юстування ±5 мкм • П'єзопривід",
    metricEn: "Precision alignment ±5 µm • Piezo actuated",
    color: "#F59E0B",
  },
  {
    num: "4",
    pin: { x: 65, y: 50 },
    titleUk: "4. Діафрагма Ліо (Lyot Stop & Ring Mask)",
    titleEn: "4. Lyot Stop & Diffraction Ring Mask",
    tag: "LYOT STOP",
    descUk:
      "Винахід Бернара Ліо: спеціальна діафрагма, яка зрізає дифракційне сяйво від оправи передньої лінзи, доводячи сумарне пригнічення паразитарного світла до рекордних 10⁻¹⁰.",
    descEn:
      "Invented by Bernard Lyot: an aperture mask that clips bright diffraction rings off the lens rim, pushing total stray light attenuation to an unprecedented 10⁻¹⁰.",
    metricUk: "Пригнічення ореолу 99.2% • Маска Ліо",
    metricEn: "Diffraction fringe kill 99.2% • Lyot Mask",
    color: "#10B981",
  },
  {
    num: "5",
    pin: { x: 80, y: 35 },
    titleUk: "5. Карусель фільтрів та поляризаторів (Filter Wheel)",
    titleEn: "5. Filter & Polarizer Carousel",
    tag: "FILTER WHEEL",
    descUk:
      "Містить широкосмугові фільтри (Clear, Orange, Deep Blue) та 3 лінійні поляризатори під кутами 0°, 60° та 120° для обчислення векторів Стокса та вимірювання 3D-маси хмар CME.",
    descEn:
      "Carries broadband optical filters (Clear, Orange, Deep Blue) plus 3 linear polarizers at 0°, 60°, and 120° to measure Stokes polarization vectors and 3D CME mass.",
    metricUk: "8 позицій • Поляризація 0° / 60° / 120°",
    metricEn: "8 positions • Polarizers 0° / 60° / 120°",
    color: "#A855F7",
  },
  {
    num: "6",
    pin: { x: 92, y: 50 },
    titleUk: "6. Кріогенна ПЗЗ-матриця 1024×1024 (Scientific CCD)",
    titleEn: "6. Cryocooled 1024×1024 Scientific CCD",
    tag: "CCD 1024²",
    descUk:
      "Наукова ПЗЗ-матриця з пасивним радіаційним охолодженням у відкритий космос до -80°C. Забезпечує наднизький темновий шум і динамічний діапазон 16 біт для реєстрації найтьмяніших комет.",
    descEn:
      "Scientific grade CCD passively radiated to deep space at -80°C. Delivers ultra-low dark current and 16-bit dynamic range capable of spotting the faintest sungrazing comets.",
    metricUk: "1024 × 1024 px • Т = -80°C • 16-біт АЦП",
    metricEn: "1024 × 1024 px • T = -80°C • 16-bit ADC",
    color: "#EC4899",
  },
];

const MODES = {
  c2: {
    titleUk: "LASCO C2 (Внутрішній коронограф)",
    titleEn: "LASCO C2 (Inner Coronagraph)",
    fovUk: "1.5 – 6 R☉ (від 1 000 000 до 4 200 000 км)",
    fovEn: "1.5 – 6 R☉ (1,000,000 to 4,200,000 km)",
    exp: "20 – 60 с",
    strayLight: "10⁻⁸ сонячного диска",
    descUk:
      "Фокусується на швидких процесах: зародження корональних викидів маси, швидкість прискорення плазми біля фотосфери та фіксація комет на фінальній стадії зближення з Сонцем.",
    descEn:
      "Focuses on fast acceleration dynamics: CME eruption onset, near-surface magnetic reconnection, and late-stage sungrazing comet evaporation.",
  },
  c3: {
    titleUk: "LASCO C3 (Ширококутний коронограф)",
    titleEn: "LASCO C3 (Outer Wide-Field)",
    fovUk: "3.7 – 32 R☉ (до 22 000 000 км від Сонця)",
    fovEn: "3.7 – 32 R☉ (up to 22,000,000 km from Sun)",
    exp: "60 – 120 с",
    strayLight: "10⁻¹⁰ сонячного диска",
    descUk:
      "Гігантське поле зору, що охоплює простір за межі орбіти Меркурія. Відстежує рух ударних хвиль CME у напрямку Землі за 24–48 годин до геомагнітного шторму.",
    descEn:
      "Expansive field of view reaching beyond Mercury's orbit. Tracks interplanetary CME shock propagation heading toward Earth 24–48 hours before geomagnetic impact.",
  },
  polar: {
    titleUk: "Поляриметричний режим Стокса",
    titleEn: "Stokes Polarimetric Mode",
    fovUk: "Синтезована векторна поляризація",
    fovEn: "Synthesized Vector Polarization",
    exp: "3 кадри по 40 с",
    strayLight: "Вектор Томсонівського розсіювання",
    descUk:
      "Послідовна зйомка крізь 3 поляризатори під кутами 0°, 60° та 120°. Дозволяє розрахувати густину електронів і точну 3D-масу викиду, відсікаючи нерухомий фон корони.",
    descEn:
      "Sequential captures through 3 polarizers at 0°, 60°, and 120°. Isolates Thomson scattering to compute 3D electron column density and total mass of the plasma cloud.",
  },
};

export default function SohoCoronagraphScheme({ isUk }) {
  const [selectedPin, setSelectedPin] = useState(0);
  const [activeModeKey, setActiveModeKey] = useState("c2");

  const comp = OPTICAL_COMPONENTS[selectedPin];
  const mode = MODES[activeModeKey];

  return (
    <div className="soho-glass-panel" style={{ overflow: "hidden" }}>
      {/* Header bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <span className="soho-inst-pill" style={{ background: "rgba(255, 138, 0, 0.15)", color: "var(--soho-solar)" }}>
            {isUk ? "ІНЖЕНЕРНО-ОПТИЧНА СХЕМА" : "OPTICAL CAD ARCHITECTURE"}
          </span>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, margin: "6px 0 0" }}>
            {isUk ? "Оптичний тракт штучного сонячного затемнення LASCO" : "LASCO Coronagraph Optical Occulting & Light Path"}
          </h3>
        </div>

        {/* Mode selector buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="soho-btn-secondary"
            style={{
              padding: "6px 14px",
              fontSize: 11,
              borderColor: activeModeKey === "c2" ? "var(--soho-accent)" : "var(--soho-border)",
              background: activeModeKey === "c2" ? "rgba(252, 211, 77, 0.15)" : "transparent",
            }}
            onClick={() => setActiveModeKey("c2")}
          >
            LASCO C2 (1.5–6 R☉)
          </button>
          <button
            type="button"
            className="soho-btn-secondary"
            style={{
              padding: "6px 14px",
              fontSize: 11,
              borderColor: activeModeKey === "c3" ? "var(--soho-accent)" : "var(--soho-border)",
              background: activeModeKey === "c3" ? "rgba(252, 211, 77, 0.15)" : "transparent",
            }}
            onClick={() => setActiveModeKey("c3")}
          >
            LASCO C3 (3.7–32 R☉)
          </button>
          <button
            type="button"
            className="soho-btn-secondary"
            style={{
              padding: "6px 14px",
              fontSize: 11,
              borderColor: activeModeKey === "polar" ? "var(--soho-accent)" : "var(--soho-border)",
              background: activeModeKey === "polar" ? "rgba(252, 211, 77, 0.15)" : "transparent",
            }}
            onClick={() => setActiveModeKey("polar")}
          >
            {isUk ? "Поляриметрія" : "Polarimetry"}
          </button>
        </div>
      </div>

      {/* Main Interactive Diagram Visual */}
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: 280,
          background: "radial-gradient(ellipse at 15% 50%, rgba(255, 138, 0, 0.18) 0%, rgba(9, 10, 20, 0.95) 75%)",
          border: "1px solid var(--soho-border)",
          borderRadius: 14,
          padding: "24px 16px",
          overflow: "hidden",
        }}
      >
        {/* SVG Optical Light Paths */}
        <svg
          viewBox="0 0 1000 240"
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          {/* Incoming Sunlight Beams (blocked by Occulter 1) */}
          <defs>
            <linearGradient id="sunBeam" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFAA00" stopOpacity="0.8" />
              <stop offset="25%" stopColor="#FCD34D" stopOpacity="0.4" />
              <stop offset="35%" stopColor="#FCD34D" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="coronalRay" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Central Optical Axis */}
          <line x1="20" y1="120" x2="980" y2="120" stroke="rgba(252, 211, 77, 0.25)" strokeDasharray="6 4" strokeWidth="1.5" />

          {/* SOHO Sun at left */}
          <circle cx="20" cy="120" r="32" fill="#FFAA00" filter="drop-shadow(0 0 12px #FF8A00)" />
          <text x="20" y="124" textAnchor="middle" fill="#090A14" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">SUN</text>

          {/* Direct Photosphere Light Rays intercepted at Pin 1 */}
          <polygon points="20,100 140,95 140,145 20,140" fill="url(#sunBeam)" />

          {/* Coronal Outer Light Cone entering Lens O1 */}
          <polygon points="20,70 320,60 500,100 650,115 800,115 920,118 920,122 800,125 650,125 500,140 320,180 20,170" fill="url(#coronalRay)" opacity="0.45" />

          {/* Tube Chassis Silhouette */}
          <path d="M 120,40 L 940,40 L 940,200 L 120,200 Z" fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Hardware Components Render */}
          {/* 1. External Occulter Cones */}
          <polygon points="135,80 145,85 145,155 135,160 128,120" fill="#FCD34D" stroke="#FFF" strokeWidth="1" />
          <line x1="140" y1="160" x2="140" y2="200" stroke="#FCD34D" strokeWidth="2" />

          {/* 2. Lens O1 */}
          <ellipse cx="320" cy="120" rx="6" ry="60" fill="rgba(56, 189, 248, 0.3)" stroke="#38BDF8" strokeWidth="2" />

          {/* 3. Internal Occulter A3 */}
          <ellipse cx="500" cy="120" rx="4" ry="22" fill="#F59E0B" stroke="#FFF" strokeWidth="1.5" />

          {/* 4. Lyot Stop */}
          <rect x="646" y="55" width="8" height="50" fill="#10B981" />
          <rect x="646" y="135" width="8" height="50" fill="#10B981" />

          {/* 5. Filter Wheel */}
          <circle cx="800" cy="85" r="28" fill="rgba(168, 85, 247, 0.25)" stroke="#A855F7" strokeWidth="2" />
          <circle cx="800" cy="85" r="10" fill="#A855F7" />

          {/* 6. CCD Camera */}
          <rect x="916" y="80" width="16" height="80" rx="2" fill="#EC4899" stroke="#FFF" strokeWidth="1.5" />
          <text x="924" y="124" textAnchor="middle" fill="#FFF" fontSize="9" fontFamily="var(--font-mono)">CCD</text>
        </svg>

        {/* Clickable Interactive Hotspot Pins */}
        {OPTICAL_COMPONENTS.map((item, idx) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setSelectedPin(idx)}
            style={{
              position: "absolute",
              left: `${item.pin.x}%`,
              top: `${item.pin.y}%`,
              transform: "translate(-50%, -50%)",
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: selectedPin === idx ? item.color : "rgba(18, 20, 39, 0.9)",
              border: `2px solid ${item.color}`,
              color: selectedPin === idx ? "#090A14" : item.color,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: selectedPin === idx ? `0 0 16px ${item.color}` : "none",
              transition: "all 0.2s",
              zIndex: 10,
            }}
          >
            {item.num}
          </button>
        ))}
      </div>

      {/* Selected Component Description & Mode Details */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 20, marginTop: 16 }}>
        {/* Left: Component Inspection Card */}
        <div style={{ background: "rgba(9, 10, 20, 0.7)", border: "1px solid var(--soho-border)", borderRadius: 12, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span className="soho-inst-pill" style={{ color: comp.color, borderColor: comp.color, background: "rgba(255, 255, 255, 0.05)" }}>
              {comp.tag}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {isUk ? comp.metricUk : comp.metricEn}
            </span>
          </div>

          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
            {isUk ? comp.titleUk : comp.titleEn}
          </div>

          <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.55, margin: 0 }}>
            {isUk ? comp.descUk : comp.descEn}
          </p>
        </div>

        {/* Right: Active Mode Optical Specs */}
        <div style={{ background: "rgba(18, 20, 39, 0.8)", border: "1px solid var(--soho-border)", borderRadius: 12, padding: 18 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>
            {isUk ? "Параметри поточного режиму" : "Active Observation Mode"}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "var(--soho-accent)", marginBottom: 8 }}>
            {isUk ? mode.titleUk : mode.titleEn}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 10 }}>
            <div>
              {isUk ? "Поле зору:" : "Field of View:"} <br />
              <strong style={{ color: "#fff" }}>{isUk ? mode.fovUk : mode.fovEn}</strong>
            </div>
            <div>
              {isUk ? "Експозиція:" : "Exposure time:"} <br />
              <strong style={{ color: "var(--soho-accent)" }}>{mode.exp}</strong>
            </div>
          </div>

          <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: 0 }}>
            {isUk ? mode.descUk : mode.descEn}
          </p>
        </div>
      </div>
    </div>
  );
}
