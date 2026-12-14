import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const INSTRUMENTS = {
  mdis: {
    name: "MDIS",
    fullNameUk: "Дводіапазонна оптична система зйомки",
    fullNameEn: "Mercury Dual Imaging System",
    institution: "JHU / APL",
    mass: "7.9 кг",
    power: "10.0 Вт",
    fovUk: "WAC: 10.5° (12 фільтрів) · NAC: 1.5° (монохром)",
    fovEn: "WAC: 10.5° (12 filters) · NAC: 1.5° (monochrome)",
    bandUk: "395 – 1040 нм (видимий та ближній ІЧ)",
    bandEn: "395 – 1040 nm (visible and near-IR)",
    pinX: 52,
    pinY: 48,
    descUk:
      "Комплекс із двох камер (ширококутної WAC із 12-позиційним колесом спектральних фільтрів та довгофокусної NAC з роздільною здатністю до 18 метрів/піксель). Змонтовані на поворотній платформі, камери зафіксували понад 289 000 знімків і вперше в історії повністю картографували 100% поверхні Меркурія.",
    descEn:
      "A dual-camera suite featuring a Wide-Angle Camera (WAC) with a 12-position spectral filter wheel and a high-resolution Narrow-Angle Camera (NAC) resolving features down to 18 meters/pixel. Mounted on a pivoting scan platform, MDIS acquired 289,000+ images, mapping 100% of Mercury's rugged globe.",
    keyDiscoveryUk:
      "Відкриття загадкових безкратерних западин («hollows») на дні свіжих кратерів — слідів недавньої дегазації летких порід у відкритий вакуум.",
    keyDiscoveryEn:
      "Discovery of mysterious shallow irregular rimless depressions ('hollows') across crater floors, evidencing geologically recent outgassing of volatile compounds.",
  },
  mla: {
    name: "MLA",
    fullNameUk: "Лазерний альтиметр Меркурія",
    fullNameEn: "Mercury Laser Altimeter",
    institution: "NASA Goddard Space Flight Center",
    mass: "15.7 кг",
    power: "16.4 Вт",
    fovUk: "Промінь: 400 мікрорадіан (діаметр плями 80 м на висоті 200 км)",
    fovEn: "Beam: 400 microradians (80 m footprint from 200 km)",
    bandUk: "1064 нм (Nd:YAG лазер, частота 8 Гц)",
    bandEn: "1064 nm (Nd:YAG pulsed laser at 8 Hz)",
    pinX: 45,
    pinY: 52,
    descUk:
      "Твердотільний інфрачервоний лазер посилав імпульси тривалістю 6 наносекунд на поверхню зі швидкістю 8 спалахів на секунду. Вимірюючи час повернення фотонів із точністю до наносекунди, прилад побудував надточну цифрову модель рельєфу північної півкулі та виміряв лібрацію ядра.",
    descEn:
      "A solid-state infrared Nd:YAG laser fired 6-nanosecond pulses at 8 Hz towards the planet. By timing reflected photon returns to sub-nanosecond precision, MLA generated precision digital elevation models of northern craters and measured planetary physical librations.",
    keyDiscoveryUk:
      "Рекордне аномальне відбиття світла у дні вічно затінених полярних кратерів, що стало прямим доказом відкритих пластів водяного льоду.",
    keyDiscoveryEn:
      "Anomalously high optical reflectance inside permanently shadowed polar craters, providing unequivocal proof of exposed water ice deposits.",
  },
  grns: {
    name: "GRNS",
    fullNameUk: "Гамма- та нейтронний спектрометр",
    fullNameEn: "Gamma-Ray and Neutron Spectrometer",
    institution: "JHU / APL",
    mass: "13.1 кг",
    power: "23.6 Вт",
    fovUk: "Напівсферичний огляд (глибина зондування до 1 м)",
    fovEn: "Hemispheric field (probes crust depth down to 1 m)",
    bandUk: "Гамма-кванти 0.1–10 МеВ · Теплові, надтеплові та швидкі нейтрони",
    bandEn: "Gamma rays 0.1–10 MeV · Thermal, epithermal & fast neutrons",
    pinX: 62,
    pinY: 42,
    descUk:
      "Спектрометр аналізував ядерні реакції, викликані космічними променями у верхньому метрі меркуріанського ґрунту. Охолоджуваний датчик надчистого германію вимірював вміст заліза, кремнію, калію, торію та урану, а літієві детектори нейтронів шукали водень.",
    descEn:
      "Measures cosmic-ray induced nuclear emissions from the top meter of regolith. A cryogenic high-purity germanium (HPGe) sensor mapped elemental abundances of Fe, Si, K, Th, and U, while lithium glass scintillators detected neutron moderation by hydrogen.",
    keyDiscoveryUk:
      "Виявлення високої концентрації водню на полюсах, еквівалентної чистій воді, а також несподівано високого вмісту летких елементів (калію, натрію, сірки).",
    keyDiscoveryEn:
      "Detection of deep hydrogen enrichment at polar latitudes matching water ice, alongside high abundances of moderately volatile potassium and sulfur, refuting high-temperature formation models.",
  },
  xrs: {
    name: "XRS",
    fullNameUk: "Рентгенівський спектрометр кори",
    fullNameEn: "X-Ray Spectrometer",
    institution: "JHU / APL",
    mass: "3.4 кг",
    power: "6.9 Вт",
    fovUk: "12° колімований огляд",
    fovEn: "12° collimated FOV",
    bandUk: "1 – 10 кеВ (м'який флуоресцентний рентген)",
    bandEn: "1 – 10 keV (soft fluorescent X-rays)",
    pinX: 38,
    pinY: 46,
    descUk:
      "Фіксував характеристичне рентгенівське випромінювання поверхневих атомів, збуджених сонячними спалахами. Прилад складався з трьох газових пропорційних лічильників і сонячного монітора, вимірюючи співвідношення Mg/Si, Al/Si та Ca/Si.",
    descEn:
      "Recorded characteristic secondary X-ray fluorescence emitted by surface minerals stimulated by solar flares. Employing gas proportional counters and a solar flux monitor, XRS measured elemental ratios including Mg/Si, Al/Si, and Ca/Si.",
    keyDiscoveryUk:
      "Довів, що кора Меркурія збіднена на залізо (<2 wt%), проте містить до 4% сірки — у 10 разів більше, ніж Земля чи Місяць.",
    keyDiscoveryEn:
      "Revealed that Mercury's crust is drastically depleted in iron (<2 wt%) yet enriched in sulfur (up to 4 wt%), up to 10× higher than Earth or the Moon, indicating an extremely reducing magma ocean.",
  },
  mag: {
    name: "MAG",
    fullNameUk: "Тривісний ферозондовий магнітометр",
    fullNameEn: "Magnetometer (Triaxial Fluxgate)",
    institution: "NASA GSFC",
    mass: "4.4 кг",
    power: "4.2 Вт",
    fovUk: "Векторне поле: ±1 530 нТл на кінці 3.6-метрової штанги",
    fovEn: "Vector dynamic range: ±1,530 nT at tip of 3.6 m boom",
    bandUk: "DC до 20 Гц (частота вимірювання до 20 відліків/с)",
    bandEn: "DC to 20 Hz (sampling rate up to 20 samples/s)",
    pinX: 18,
    pinY: 28,
    descUk:
      "Встановлений на кінці висувної вуглепластикової штанги довжиною 3.6 метра для ізоляції від магнітних наведень бортової електроніки. Вимірював структуру мініатюрної, але динамічної магнітосфери Меркурія.",
    descEn:
      "Mounted at the terminus of a 3.6-meter carbon-fiber boom to isolate sensors from spacecraft stray currents. Continuously probed the structure and fast dynamic reconnections of Mercury's miniature magnetosphere.",
    keyDiscoveryUk:
      "Відкрив колосальний зсув магнітного диполя на 484 км на північ від центру планети (майже 20% радіуса Меркурія) — унікальну асиметрію в Сонячній системі.",
    keyDiscoveryEn:
      "Discovered that Mercury's magnetic dipole axis is shifted northwards by 484 km (nearly 20% of planetary radius), generating an unprecedented North-South magnetic asymmetry.",
  },
  mascs: {
    name: "MASCS",
    fullNameUk: "Спектрометр екзосфери та поверхні",
    fullNameEn: "Atmospheric & Surface Composition Spectrometer",
    institution: "University of Colorado / LASP",
    mass: "3.1 кг",
    power: "6.7 Вт",
    fovUk: "UVVS: 1° × 0.05° · VIRS: 0.023°",
    fovEn: "UVVS: 1° × 0.05° · VIRS: 0.023°",
    bandUk: "115 – 600 нм (УФ) та 300 – 1450 нм (видимий/ІЧ)",
    bandEn: "115 – 600 nm (Far UV) and 300 – 1450 nm (Vis/Near-IR)",
    pinX: 58,
    pinY: 56,
    descUk:
      "Об'єднує ультрафіолетовий спектрометр UVVS для відстеження вибитих сонячним вітром атомів натрію, кальцію та магнію в ультрарозрідженій екзосфері та спектрометр VIRS для дослідження мінерального складу порід.",
    descEn:
      "Integrates an Ultraviolet and Visible Spectrometer (UVVS) for sensing sputtered neutral atoms (Na, Ca, Mg) in the tenuous surface-bounded exosphere, paired with a Visible-Infrared Spectrograph (VIRS) for mineralogy.",
    keyDiscoveryUk:
      "Виявив велетенський кометоподібний натрієвий та кальцієвий хвіст Меркурія довжиною понад 2.5 мільйони кілометрів під дією радіаційного тиску Сонця.",
    keyDiscoveryEn:
      "Mapped a vast comet-like sodium and neutral calcium exospheric tail extending more than 2.5 million kilometers antisunward, driven by intense solar radiation pressure.",
  },
  epps: {
    name: "EPPS",
    fullNameUk: "Спектрометр енергійних частинок та плазми",
    fullNameEn: "Energetic Particle and Plasma Spectrometer",
    institution: "SwRI / University of Michigan",
    mass: "3.1 кг",
    power: "7.8 Вт",
    fovUk: "FIPS: 1.4 π стер · EPS: 160° × 12°",
    fovEn: "FIPS: 1.4 π sr · EPS: 160° × 12°",
    bandUk: "Плазмові іони 50 еВ – 20 кеВ · Частинки до 3 МеВ",
    bandEn: "Thermal plasma 50 eV – 20 keV · Energetic particles to 3 MeV",
    pinX: 42,
    pinY: 38,
    descUk:
      "Складався з датчика швидких плазмових іонів FIPS та спектрометра енергійних електронів та іонів EPS. Реєстрував іонізацію викинутих атомів та прискорення плазми в магнітопаузі.",
    descEn:
      "Consisted of the Fast Imaging Plasma Spectrometer (FIPS) and Energetic Particle Spectrometer (EPS), analyzing ionized sputtered atmosphere particles and reconnection events in the magnetotail.",
    keyDiscoveryUk:
      "Зафіксував потужні плазмоїдні вибухи та магнітні смерчі (FTE-трубки), що пробивають магнітосферу Меркурія у 10 разів частіше, ніж на Землі.",
    keyDiscoveryEn:
      "Recorded hyper-frequent Flux Transfer Events (FTE magnetic tornadoes) channeling solar wind plasma straight to the surface 10× more vigorously than at Earth.",
  },
};

export default function MessengerInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeInstKey, setActiveInstKey] = useState("mdis");
  const inst = INSTRUMENTS[activeInstKey];

  return (
    <div className="msgr-wrap">
      {/* Header */}
      <div className="msgr-section-head mission-section-head">
        <div className="msgr-badge msgr-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="msgr-dot pulse accent" />
          <span>{missionText(isUk ? "АНАТОМІЯ АПАРАТА ТА ПРИЛАДИ // РОЗДІЛ 05" : "SPACECRAFT ANATOMY & PAYLOAD // SECTION 05", isUk)}</span>
        </div>
        <h2 className="msgr-section-title mission-section-title">
          {missionText(isUk ? "Науковий Комплекс: 7 Інструментів Дослідження" : "Scientific Payload Suite: 7 Precision Instruments", isUk)}
        </h2>
        <p className="msgr-section-sub mission-section-description">
          {missionText(isUk
            ? "Мініатюризований комплекс датчиків загальною масою лише 47.6 кг, що споживав менше 70 Вт електроенергії і відкрив нову еру планетарної геології."
            : "A miniaturized sensor suite totaling just 47.6 kg mass and sipping under 70 Watts of total electrical power, which unlocked an entire planet for science.", isUk)}
        </p>
      </div>

      {/* Main Layout: 2D Schematic Pins Stage + Instrument Spec Card */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.15fr 0.85fr", gap: 24, alignItems: "start" }}>
        {/* Left: 2D Blueprint Schematic with Interactive Pins */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 20, position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {missionText(isUk ? "СХЕМА РОЗМІЩЕННЯ КОРИСНОГО НАВАНТАЖЕННЯ" : "PAYLOAD MOUNTING SCHEMATIC", isUk)}
            </span>
            {onOpen3D && (
              <button
                type="button"
                onClick={() => onOpen3D(activeInstKey)}
                className="msgr-btn-secondary mission-btn-secondary"
                style={{ padding: "4px 10px", fontSize: 11 }}
              >
                {missionText(isUk ? "У 3D-моделі ⛶" : "View in 3D ⛶", isUk)}
              </button>
            )}
          </div>

          {/* Blueprint Visual Container */}
          <div
            style={{
              position: "relative",
              aspectRatio: "16 / 10",
              borderRadius: 8,
              background: "radial-gradient(ellipse at center, #0f172a, #030712)",
              border: "1px solid rgba(56, 189, 248, 0.2)",
              overflow: "hidden",
            }}
          >
            {/* Blueprint Grid Lines */}
            <svg viewBox="0 0 500 320" style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
              <defs>
                <pattern id="msgrGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(56, 189, 248, 0.06)" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#msgrGrid)" />

              {/* Spacecraft Silhouette Vector (MESSENGER Bus + Ceramic Sunshield + MAG Boom) */}
              {/* Sunshade Top Curve */}
              <path d="M 120,60 Q 250,30 380,60 L 390,80 Q 250,55 110,80 Z" fill="rgba(248, 250, 252, 0.15)" stroke="#e2e8f0" strokeWidth="1.5" />
              {/* Central Bus Core */}
              <polygon points="180,80 320,80 340,220 160,220" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" />
              {/* Solar Array Wings */}
              <polygon points="80,100 160,110 155,190 75,180" fill="rgba(2, 132, 199, 0.25)" stroke="#38bdf8" strokeWidth="1.2" />
              <polygon points="340,110 420,100 425,180 345,190" fill="rgba(2, 132, 199, 0.25)" stroke="#38bdf8" strokeWidth="1.2" />
              {/* MAG 3.6m Boom extending from corner */}
              <line x1="160" y1="210" x2="80" y2="280" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,2" />
              <circle cx="80" cy="280" r="5" fill="#f59e0b" />
              {/* Thruster bell at bottom */}
              <polygon points="235,220 265,220 275,255 225,255" fill="rgba(255, 107, 74, 0.3)" stroke="#ff6b4a" strokeWidth="1.2" />
            </svg>

            {/* Interactive Pins for each Instrument */}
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
                    background: active ? "var(--msgr-accent)" : "rgba(8, 14, 28, 0.85)",
                    border: active ? "2px solid #fff" : "1.5px solid var(--msgr-accent)",
                    color: active ? "#000" : "#fff",
                    borderRadius: "50%",
                    padding: "4px 8px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: active ? "0 0 16px var(--msgr-accent)" : "0 2px 8px rgba(0,0,0,0.5)",
                    transition: "all 0.15s ease",
                    zIndex: 10,
                  }}
                >
                  {missionText(item.name, isUk)}
                </button>
              );
            })}
          </div>

          {/* Instrument Chip List below Blueprint */}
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
                    border: active ? "1px solid var(--msgr-accent)" : "1px solid var(--border)",
                    background: active ? "rgba(56, 189, 248, 0.15)" : "transparent",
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

        {/* Right: Selected Instrument Specification Card */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-accent)", fontWeight: 700 }}>
              {missionText(inst.institution, isUk)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
              {missionText(inst.mass, isUk)} · {missionText(inst.power, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "#fff", margin: "0 0 4px" }}>
            {missionText(inst.name, isUk)}
          </h3>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--msgr-gold)", marginBottom: 14 }}>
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
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Діапазон хвилі:" : "Spectral Band:", isUk)}</span>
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
              <span style={{ color: "var(--text-dim)" }}>{missionText(isUk ? "Поле зору (FOV):" : "Field of View:", isUk)}</span>
              <strong style={{ color: "#fff" }}>{missionText(isUk ? inst.fovUk : inst.fovEn, isUk)}</strong>
            </div>
          </div>

          {/* Key Discovery Banner */}
          <div
            style={{
              padding: "12px 14px",
              background: "rgba(56, 189, 248, 0.06)",
              border: "1px solid rgba(56, 189, 248, 0.25)",
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.55,
              color: "var(--text-dim)",
            }}
          >
            <strong style={{ color: "var(--msgr-accent)" }}>{missionText(isUk ? "Ключове відкриття: " : "Key Discovery: ", isUk)}</strong>
            {missionText(isUk ? inst.keyDiscoveryUk : inst.keyDiscoveryEn, isUk)}
          </div>
        </div>
      </div>
    </div>
  );
}
