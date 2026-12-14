import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const INSTRUMENTS = {
  sar: {
    name: "SAR",
    fullNameUk: "Радар із синтезованою апертурою",
    fullNameEn: "Synthetic Aperture Radar (SAR)",
    institution: "NASA Jet Propulsion Laboratory (JPL) / Hughes Aircraft",
    mass: "126.0 кг (радарний блок)",
    power: "325 Вт (пікова імпульсна потужність)",
    fovUk: "Ширина смуги: 25 км · Роздільність: 75–120 м/піксель",
    fovEn: "Swath width: 25 km · Spatial resolution: 75–120 m/pixel",
    bandUk: "12.6 см (S-діапазон 2.385 ГГц)",
    bandEn: "12.6 cm wavelength (S-band 2.385 GHz)",
    pinX: 50,
    pinY: 42,
    descUk:
      "Головний науковий інструмент місії. Використовуючи 3.7-метрову антену як радарний випромінювач, SAR посилав тисячі мікрохвильових імпульсів на секунду. Синтезуючи рух апарата по орбіті в гігантську віртуальну антену довжиною в сотні метрів, радар зафіксував 98% поверхні Венери з небаченою чіткістю.",
    descEn:
      "The primary scientific sensor. Utilizing the 3.7-meter parabolic dish, SAR beamed thousands of microwave chirps per second toward the surface. By synthesizing spacecraft forward velocity into a virtual antenna aperture hundreds of meters long, it resolved 98% of Venus down to 75-meter scale.",
    keyDiscoveryUk:
      "Виявлення понад 1 600 велетенських вулканічних центрів і лавових рівнин, а також доказ того, що вік поверхні становить лише 300–500 млн років.",
    keyDiscoveryEn:
      "Documented over 1,600 major volcanoes and immense basalt flood plains, revealing that the global surface was cataclysmically repaved 300–500 million years ago.",
  },
  altimeter: {
    name: "ALTIMETER",
    fullNameUk: "Радіолокаційний альтиметр поверхні",
    fullNameEn: "Nadir Radar Altimeter",
    institution: "Hughes Aircraft / JPL",
    mass: "Входить до складу радарного комплексу",
    power: "30 Вт",
    fovUk: "Пляма надиру: 10–30 км залежно від висоти",
    fovEn: "Nadir footprint: 10–30 km depending on orbital altitude",
    bandUk: "12.6 см (S-діапазон, рупорна антена)",
    bandEn: "12.6 cm (S-band dedicated horn antenna)",
    pinX: 42,
    pinY: 58,
    descUk:
      "Окрема надирна рупорна антена, закріплена збоку від великого дзеркала. Вона посилала імпульси строго вертикально вниз між пачками імпульсів SAR, вимірюючи абсолютну висоту рельєфу з вертикальною похибкою менше 30 метрів.",
    descEn:
      "A dedicated horn antenna mounted alongside the primary dish. Interleaved radar chirps vertically down to planetary nadir between SAR imaging bursts, calculating surface elevation contours within 30 meters vertical error.",
    keyDiscoveryUk:
      "Побудова першої тривимірної глобальної топографічної моделі Венери з найвищою горою Максвелла (11 км) та глибокими розломами Діани.",
    keyDiscoveryEn:
      "Generated the first comprehensive global topographic relief map of Venus, detailing 11-km-high Maxwell Montes and the abyssal Diana Chasma trenches.",
  },
  radiometer: {
    name: "RADIOMETER",
    fullNameUk: "Пасивний мікрохвильовий радіометр",
    fullNameEn: "Passive Microwave Radiometer",
    institution: "JPL / MIT",
    mass: "Інтегрований у приймальний тракт SAR",
    power: "15 Вт",
    fovUk: "Збігається з головним пелюстком антени HGA (2.2°)",
    fovEn: "Co-aligned with main HGA dish beam (2.2°)",
    bandUk: "12.6 см пасивне теплове випромінювання",
    bandEn: "12.6 cm passive thermal continuum",
    pinX: 58,
    pinY: 45,
    descUk:
      "Вимірював природне теплове радіовипромінювання, що виходить із меркуріанських і венеріанських мінералів. Дозволив розрахувати діелектричну проникність та фізичну температуру породи.",
    descEn:
      "Sensed natural thermal microwave emission radiating from surface rocks and basalt crust. Measured surface dielectric constants, thermal conductivity, and mineral emissivity.",
    keyDiscoveryUk:
      "Відкриття «металевого снігу» — аномального падіння випромінювальної здатності на високогір'ях вище 2.5 км через осадження напівпровідникових сполук піриту.",
    keyDiscoveryEn:
      "Discovery of conductive 'heavy metal snow' coating high mountain crests above 2.5 km, where extreme temperatures cause telluride and pyrite minerals to condense into shiny frost.",
  },
  hga: {
    name: "HGA DISH",
    fullNameUk: "3.7-метрова антена високого підсилення (HGA)",
    fullNameEn: "3.7-meter High Gain Antenna (Voyager Heritage)",
    institution: "JPL / Aeronutronic Ford",
    mass: "42.0 кг (дзеркало + опромінювачі)",
    power: "Пасивний параболічний відбивач",
    fovUk: "Промінь SAR: 2.2° × 0.6° · X-діапазон: 0.6°",
    fovEn: "SAR beam: 2.2° × 0.6° · X-band downlink: 0.6°",
    bandUk: "S-діапазон (2.385 ГГц) та X-діапазон (8.4 ГГц)",
    bandEn: "S-band radar (2.385 GHz) & X-band communications (8.4 GHz)",
    pinX: 50,
    pinY: 28,
    descUk:
      "Велетенське дзеркало діаметром 3.7 метра — запасний примірник антени легендарних зондів Voyager. Унікальність полягала в подвійному використанні: під час наближення до планети воно слугувало радаром, а у віддаленому апоцентрі розгорталося на Землю для передачі знімків.",
    descEn:
      "A 3.7-meter parabolic dish originally built as a flight spare for the Voyager outer planets mission. Served a dual role: fired radar bursts toward Venus at periapsis, then pivoted toward Earth at apoapsis to stream high-rate digital tape playbacks.",
    keyDiscoveryUk:
      "Послужила аеродинамічним щитом під час першого в історії міжпланетного аерогальмування 1993 року.",
    keyDiscoveryEn:
      "Acted as the aerodynamic aerobraking shield during the world's first planetary atmospheric circularization in 1993.",
  },
  gravity: {
    name: "GRAVITY",
    fullNameUk: "Гравітаційний допплерівський радіоексперимент",
    fullNameEn: "Radio Doppler Gravity Science Experiment",
    institution: "JPL / Stanford University",
    mass: "Використовує бортовий X-діапазонний транспондер",
    power: "20 Вт (передавач TWTA)",
    fovUk: "Когерентний радіотрекінг Земля–Венера",
    fovEn: "Two-way coherent radio link with DSN",
    bandUk: "X-діапазон (8.4 ГГц) та S-діапазон (2.29 ГГц)",
    bandEn: "X-band (8.4 GHz) & S-band (2.29 GHz)",
    pinX: 50,
    pinY: 72,
    descUk:
      "Когерентний радіозв'язок із Землею відстежував мікроскопічні зміни швидкості зонда (до 0.1 мм/с), спричинені тяжінням підземних масконів та щільніших порід мантії на низькій круговій орбіті Циклів 4 та 5.",
    descEn:
      "Coherent microwave tracking detected infinitesimal craft velocity variations (under 0.1 mm/s) induced by gravitational anomalies and mantle plumes across low circular orbits in Cycles 4 and 5.",
    keyDiscoveryUk:
      "Довів, що на Венері немає тектоніки літосферних плит; гори утримуються активними динамічними висхідними потоками розпеченої мантії прямо під корою.",
    keyDiscoveryEn:
      "Proved Venus lacks plate tectonics; highland topography is dynamically sustained by vigorous ascending mantle plumes directly rising beneath the crust.",
  },
};

export default function MagellanInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeInstKey, setActiveInstKey] = useState("sar");
  const inst = INSTRUMENTS[activeInstKey];

  return (
    <div className="mgn-wrap">
      {/* Header */}
      <div className="mgn-section-head mission-section-head">
        <div className="mgn-badge mgn-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="mgn-dot pulse accent" />
          <span>{missionText(isUk ? "АНАТОМІЯ АПАРАТА ТА СЕНСОРИ // РОЗДІЛ 05" : "SPACECRAFT ARCHITECTURE & SENSORS // SECTION 05", isUk)}</span>
        </div>
        <h2 className="mgn-section-title mission-section-title">
          {missionText(isUk ? "Радарний Комплекс Magellan: Тріо Сенсорів" : "Magellan Sensor Suite: Tri-Modal Radar Architecture", isUk)}
        </h2>
        <p className="mgn-section-sub mission-section-description">
          {missionText(isUk
            ? "Унікальна комбінація радара SAR, альтиметра та пасивного радіометра, змонтованих на базі запасних блоків програм Voyager та Galileo."
            : "A multi-modal sensor combining SAR imaging, nadir altimetry, and passive microwave radiometry constructed with flight-proven Voyager and Galileo hardware.", isUk)}
        </p>
      </div>

      {/* Main Grid: Blueprint Layout + Technical Spec Panel */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.15fr 0.85fr", gap: 24, alignItems: "start" }}>
        {/* Left: 2D Schematic */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 20, position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {missionText(isUk ? "СХЕМА АПАРАТА ТА АНТЕННОЇ СИСТЕМИ" : "SPACECRAFT & ANTENNA BLUEPRINT", isUk)}
            </span>
            {onOpen3D && (
              <button
                type="button"
                onClick={() => onOpen3D(activeInstKey)}
                className="mgn-btn-secondary mission-btn-secondary"
                style={{ padding: "4px 10px", fontSize: 11 }}
              >
                {missionText(isUk ? "У 3D-моделі ⛶" : "View in 3D ⛶", isUk)}
              </button>
            )}
          </div>

          {/* Blueprint SVG Stage */}
          <div
            style={{
              position: "relative",
              aspectRatio: "16 / 10",
              borderRadius: 8,
              background: "radial-gradient(ellipse at center, #1c1917, #030712)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
              overflow: "hidden",
            }}
          >
            <svg viewBox="0 0 500 320" style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
              <defs>
                <pattern id="mgnGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(245, 158, 11, 0.06)" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mgnGrid)" />

              {/* Magellan Spacecraft Vector Silhouette */}
              {/* 3.7 m HGA Parabolic Dish at top */}
              <path d="M 120,80 Q 250,25 380,80 L 375,95 Q 250,45 125,95 Z" fill="rgba(248, 250, 252, 0.2)" stroke="#e2e8f0" strokeWidth="1.8" />
              {/* Subreflector and Feed Horn Struts */}
              <line x1="250" y1="35" x2="250" y2="75" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="245,35 255,35 250,28" fill="#f59e0b" />
              {/* Altimeter Horn Antenna sticking out to the left */}
              <polygon points="205,95 190,115 215,115" fill="#10b981" stroke="#34d399" strokeWidth="1.2" />
              {/* Forward Equipment Module (FEM) Hexagonal Bus */}
              <polygon points="190,95 310,95 325,185 175,185" fill="rgba(30, 41, 59, 0.85)" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1.5" />
              {/* Propulsion Module & Hydrazine Tanks */}
              <rect x="200" y="185" width="100" height="50" rx="4" fill="rgba(255, 107, 74, 0.2)" stroke="#ff6b4a" strokeWidth="1.2" />
              {/* Solid Rocket Motor SRM Adapter Ring */}
              <polygon points="220,235 280,235 295,270 205,270" fill="rgba(15, 23, 42, 0.8)" stroke="#64748b" strokeWidth="1.2" />
              {/* Solar Array Wings */}
              <polygon points="60,110 175,125 170,180 55,165" fill="rgba(2, 132, 199, 0.25)" stroke="#38bdf8" strokeWidth="1.2" />
              <polygon points="325,125 440,110 445,165 330,180" fill="rgba(2, 132, 199, 0.25)" stroke="#38bdf8" strokeWidth="1.2" />
            </svg>

            {/* Pins */}
            {Object.keys(INSTRUMENTS).map((key) => {
              const item = INSTRUMENTS[key];
              const active = activeInstKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveInstKey(key)}
                  style={{
                    position: "absolute",
                    left: `${item.pinX}%`,
                    top: `${item.pinY}%`,
                    transform: "translate(-50%, -50%)",
                    background: active ? "var(--mgn-accent)" : "rgba(8, 14, 28, 0.85)",
                    border: active ? "2px solid #fff" : "1.5px solid var(--mgn-accent)",
                    color: active ? "#000" : "#fff",
                    borderRadius: "50%",
                    padding: "4px 8px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: active ? "0 0 16px var(--mgn-accent)" : "0 2px 8px rgba(0,0,0,0.5)",
                    transition: "all 0.15s ease",
                    zIndex: 10,
                  }}
                >
                  {missionText(item.name, isUk)}
                </button>
              );
            })}
          </div>

          {/* Instrument Chip List */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {Object.keys(INSTRUMENTS).map((key) => {
              const active = activeInstKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveInstKey(key)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: active ? "1px solid var(--mgn-accent)" : "1px solid var(--border)",
                    background: active ? "rgba(245, 158, 11, 0.15)" : "transparent",
                    color: active ? "#fff" : "var(--text-dim)",
                    cursor: "pointer",
                  }}
                >
                  {missionText(key.toUpperCase(), isUk)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Instrument Details */}
        <div className="mgn-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--mgn-accent)", fontWeight: 700 }}>
              {missionText(inst.institution, isUk)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
              {missionText(inst.mass, isUk)} · {missionText(inst.power, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "#fff", margin: "0 0 4px" }}>
            {missionText(inst.name, isUk)}
          </h3>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--mgn-radar)", marginBottom: 14 }}>
            {missionText(isUk ? inst.fullNameUk : inst.fullNameEn, isUk)}
          </div>

          <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 16px" }}>
            {missionText(isUk ? inst.descUk : inst.descEn, isUk)}
          </p>

          <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
            <div
              style={{
                padding: "8px 12px",
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: 6,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Діапазон / Частота:" : "Band / Frequency:", isUk)}</span>
              <strong style={{ color: "#fff" }}>{missionText(isUk ? inst.bandUk : inst.bandEn, isUk)}</strong>
            </div>
            <div
              style={{
                padding: "8px 12px",
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: 6,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Роздільність / Огляд:" : "Coverage / Resolution:", isUk)}</span>
              <strong style={{ color: "#fff" }}>{missionText(isUk ? inst.fovUk : inst.fovEn, isUk)}</strong>
            </div>
          </div>

          {/* Key Discovery */}
          <div
            style={{
              padding: "12px 14px",
              background: "rgba(245, 158, 11, 0.06)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--mgn-accent)" }}>{missionText(isUk ? "Ключовий прорив: " : "Core Breakthrough: ", isUk)}</strong>
            {missionText(isUk ? inst.keyDiscoveryUk : inst.keyDiscoveryEn, isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
