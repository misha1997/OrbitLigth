import MissionImage from "../../components/missions/MissionImage";
import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const INSTRUMENTS_DATA = [
  {
    id: "mwr",
    num: "01",
    acronym: "MWR",
    tagUk: "МІКРОХВИЛЬОВИЙ РАДІОМЕТР",
    tagEn: "MICROWAVE RADIOMETER",
    nameUk: "Мікрохвильовий радіометр глибинного зондування MWR",
    nameEn: "Microwave Radiometer (MWR)",
    contractor: "NASA Jet Propulsion Laboratory (JPL)",
    band: "1.37 – 50 см (6 каналів: 0.6 – 22 ГГц)",
    mass: "29 кг",
    power: "41 Вт",
    fov: "12° – 20° (6 антенних рупорів на гранях зонда)",
    discoveryUk:
      "Вперше прозондував атмосферу Юпітера на глибину до 1000 бар (~550 км під хмарами), виявивши, що коріння Великої Червоної Плями сягає 300–500 км, а глибинний аміак циркулює в глобальних конвекційних комірках, аналогічних земним коміркам Гедлі.",
    discoveryEn:
      "Sounded Jupiter's deep atmosphere down to 1000 bars (~550 km below clouds), discovering that the Great Red Spot roots extend 300–500 km deep and revealing deep ammonia depletion circulating in massive global cells resembling Earth's Hadley circulation.",
    pin: { x: 38, y: 46 },
    color: "var(--juno-accent)",
  },
  {
    id: "jiram",
    num: "02",
    acronym: "JIRAM",
    tagUk: "ІНФРАЧЕРВОНИЙ КАРТОГРАФ ІО ТА СЯЙВ",
    tagEn: "IR AURORAL MAPPER & IMAGER",
    nameUk: "Інфрачервоний картограф полярних сяйв JIRAM",
    nameEn: "Jovian InfraRed Auroral Mapper (JIRAM)",
    contractor: "Італійське космічне агентство (ASI) / INAF",
    band: "2.0 – 5.0 мкм (тепловий інфрачервоний діапазон)",
    mass: "8.2 кг",
    power: "17.6 Вт",
    fov: "5.87° × 1.74°",
    discoveryUk:
      "Відкрив стабільний геометричний полігон із 8 полярних циклонів навколо центрального вихору на Північному полюсі та 5 на Південному. Склав перші детальні карти розплавлених магматичних озер на вулканічному супутнику Іо (патера Локі).",
    discoveryEn:
      "Discovered an extraordinary, geometric octagon of 8 cyclones circling a central polar vortex at the North Pole and 5 at the South Pole. Mapped magma lakes and explosive volcanic plumes across Jovian moon Io during close perijove encounters.",
    pin: { x: 62, y: 46 },
    color: "var(--juno-cyan)",
  },
  {
    id: "mag",
    num: "03",
    acronym: "MAG",
    tagUk: "МАГНІТОМЕТРИЧНИЙ КОМПЛЕКС ДИНАМО",
    tagEn: "FLUXGATE MAGNETOMETER SUITE",
    nameUk: "Ферозондовий магнітометр високої точності MAG",
    nameEn: "Magnetometer Suite (FGM + ASC)",
    contractor: "NASA Goddard Space Flight Center (GSFC)",
    band: "±16 Gauss (0.001 нТл роздільність)",
    mass: "15.5 кг (на кінці 10-метрової штанги)",
    power: "12.8 Вт",
    fov: "Повний 3D вектор магнітної індукції",
    discoveryUk:
      "Картографував найпотужнішу магнітосферу серед планет (понад 7.766 Gauss на поверхні). Довів, що магнітне поле Юпітера позбавлене симетрії та генерується рідким металічним воднем на меншій глибині, ніж передбачалося.",
    discoveryEn:
      "Created the first detailed 3D map of the strongest planetary dynamo (over 7.766 Gauss at surface). Revealed dramatic hemispheric asymmetry, proving magnetic dynamos are generated in metallic hydrogen layers shallower than previously modeled.",
    pin: { x: 88, y: 22 },
    color: "var(--juno-gold)",
  },
  {
    id: "junocam",
    num: "04",
    acronym: "JunoCam",
    tagUk: "ОПТИЧНА КАМЕРА ВИСОКОЇ РОЗДІЛЬНОСТІ",
    tagEn: "CITIZEN SCIENCE VISIBLE IMAGER",
    nameUk: "Кольорова оптична панорамна камера JunoCam",
    nameEn: "JunoCam Visible Light Push-frame Imager",
    contractor: "Malin Space Science Systems (MSSS)",
    band: "400 – 900 нм (червоний, зелений, синій, метан 889 нм)",
    mass: "2.6 кг",
    power: "6.5 Вт",
    fov: "58° горизонтальна смуга сканування",
    discoveryUk:
      "Отримала легендарні знімки надвисокої роздільності (до 15 км/піксель) вихорів, штормів 'білих овалів', полярних циклонів та супутників Європи й Іо, які обробляються спільнотою вчених та ентузіастів по всьому світу.",
    discoveryEn:
      "Delivered breathtaking, ultra-high-resolution imagery (up to 15 km/pixel) of atmospheric vortices, string of pearls storms, and icy moon crusts, processed directly in open-source collaboration with the global citizen-science community.",
    pin: { x: 44, y: 64 },
    color: "var(--juno-aurora)",
  },
  {
    id: "waves",
    num: "05",
    acronym: "Waves",
    tagUk: "ДАТЧИК ПЛАЗМОВИХ ТА РАДІОХВИЛЬ",
    tagEn: "RADIO AND PLASMA WAVE SENSOR",
    nameUk: "Датчик радіовипромінювання та плазмових хвиль Waves",
    nameEn: "Radio and Plasma Wave Sensor (Waves)",
    contractor: "University of Iowa",
    band: "50 Гц – 40 МГц (електричний) / 50 Гц – 20 кГц (магнітний)",
    mass: "8.7 кг",
    power: "9.0 Вт",
    fov: "V-подібний 4-метровий диполь",
    discoveryUk:
      "Зафіксував тисячі блискавок у водневій атмосфері Юпітера, свистячі плазмові хвилі (whistlers), а також радіовипромінювання від взаємодії плазмового тора Іо та магнітосфери Ганімеда з полярними конусами Юпітера.",
    discoveryEn:
      "Detected thousands of Jovian lightning discharges, whistling electromagnetic waves traveling along magnetic field lines, and auroral kilometric radiation shaped by Ganymede's and Io's magnetic footprints.",
    pin: { x: 50, y: 28 },
    color: "var(--juno-teal)",
  },
  {
    id: "gravity",
    num: "06",
    acronym: "Gravity Science",
    tagUk: "ГРАВІМЕТРИЧНИЙ РАДІОЕКСПЕРИМЕНТ",
    tagEn: "RADIO SCIENCE GRAVIMETRY",
    nameUk: "Радіогравіметричний комплекс надточного трекінгу",
    nameEn: "Gravity Science System (Ka-band / X-band)",
    contractor: "ASI / NASA JPL / Stanford",
    band: "X-діапазон (8.4 ГГц) та Ka-діапазон (32 ГГц)",
    mass: "6.8 кг (Ka-транспондер)",
    power: "22 Вт",
    fov: "Доплерівський промінь високого підсилення 2.5 м антени",
    discoveryUk:
      "Здійснив фундаментальне відкриття 'розмитого' (dilute/fuzzy) важкого ядра Юпітера масою 10–30 мас Землі без чіткої межі, що вказує на колосальне зіткнення планети з протопланетою на ранніх етапах Сонячної системи.",
    discoveryEn:
      "Revolutionized planetary science by revealing Jupiter possesses a vast, dilute (fuzzy) core lacking a sharp boundary, extending across nearly half the planet's radius — evidence of a giant head-on collision with an ancient protoplanet.",
    pin: { x: 50, y: 50 },
    color: "var(--juno-accent)",
  },
  {
    id: "jade",
    num: "07",
    acronym: "JADE / JEDI",
    tagUk: "ДЕТЕКТОРИ ЧАСТИНОК ТА АВРОРАЛЬНОЇ ПЛАЗМИ",
    tagEn: "AURORAL PARTICLE DETECTORS",
    nameUk: "Аналізатори енергійних частинок та іонів JADE / JEDI",
    nameEn: "Jovian Auroral Distributions Experiment & Energetic Particle Detector",
    contractor: "SwRI / Johns Hopkins APL",
    band: "1 еВ – 100 кеВ (JADE) / 30 кеВ – 1 МеВ (JEDI)",
    mass: "12.2 кг",
    power: "16.8 Вт",
    fov: "360° плоский круговий огляд",
    discoveryUk:
      "З'ясував, що полярні сяйва Юпітера генеруються не стабільними квазістатичними потенціалами (як на Землі), а хаотичним стохастичним хвильовим прискоренням електронів до колосальних енергій у мегавольти.",
    discoveryEn:
      "Revealed that Jupiter's most intense auroral storms are driven not by steady electrostatic potentials (as on Earth), but by turbulent stochastic wave acceleration driving electrons to mega-electron-volt energy levels.",
    pin: { x: 30, y: 58 },
    color: "var(--juno-coral)",
  },
  {
    id: "uvs",
    num: "08",
    acronym: "UVS",
    tagUk: "УЛЬТРАФІОЛЕТОВИЙ СПЕКТРОГРАФ",
    tagEn: "UV IMAGING SPECTROGRAPH",
    nameUk: "Ультрафіолетовий спектрограф полярних шапок UVS",
    nameEn: "Ultraviolet Imaging Spectrograph (UVS)",
    contractor: "Southwest Research Institute (SwRI)",
    band: "68 – 210 нм (далекий ультрафіолет)",
    mass: "6.7 кг",
    power: "7.0 Вт",
    fov: "7.2° смуга спостереження",
    discoveryUk:
      "Картографує ультрафіолетове світіння збуджених молекул водню H₂ у верхній атмосфері, фіксуючи яскраві відбитки магнітних трубок супутників Іо, Європи та Ганімеда в режимі реального часу.",
    discoveryEn:
      "Maps UV emissions of excited molecular hydrogen (H₂) in the upper atmosphere, continuously imaging bright auroral footprints left by the magnetic flux tubes connecting Io, Europa, and Ganymede to Jupiter.",
    pin: { x: 68, y: 58 },
    color: "var(--juno-cyan)",
  },
];

export default function JunoInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeInstId, setActiveInstId] = useState("mwr");
  const activeInst = INSTRUMENTS_DATA.find((i) => i.id === activeInstId) || INSTRUMENTS_DATA[0];

  return (
    <div className="juno-wrap">
      {/* Header */}
      <div className="juno-section-head mission-section-head">
        <div className="juno-badge juno-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
          <span className="juno-dot pulse cyan" />
          <span>{missionText(isUk ? "НАУКОВИЙ КОМПЛЕКС // РОЗДІЛ 03" : "SCIENTIFIC PAYLOAD // SECTION 03", isUk)}</span>
        </div>
        <h2 className="juno-section-title mission-section-title">
          {missionText(isUk ? "Анатомія Апарата та Наукові Прилади Juno" : "Spacecraft Anatomy & Scientific Payload", isUk)}
        </h2>
        <p className="juno-section-sub mission-section-description">
          {missionText(isUk
            ? "Комплекс із 8 прецизійних датчиків, захищених титановим сховищем та живлених трьома гігантськими 9-метровими сонячними панелями. Juno став найвіддаленішим сонячним апаратом в історії людства."
            : "An 8-instrument suite shielded inside a solid titanium vault and powered by three massive 9-meter solar wings. Juno is the farthest solar-powered explorer in human spaceflight.", isUk)}
        </p>
      </div>

      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.15fr 0.85fr", gap: 24, alignItems: "start" }}>
        {/* Left: 2D Schematic with Clickable Hotspot Pins */}
        <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)", background: "#060814", minHeight: 380, padding: 12 }}>
          {/* Background Technical Grid & Silhouette */}
          <div style={{ position: "relative", width: "100%", height: "360px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <MissionImage
              src="/juno/images/spacecraft.jpg"
              alt="Juno Spacecraft Scientific Anatomy"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                filter: "brightness(0.92) contrast(1.1)",
                opacity: 0.9,
              }}
            />

            {/* Hotspot Pins */}
            {INSTRUMENTS_DATA.map((item) => {
              const isSelected = item.id === activeInstId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`juno-pin ${isSelected ? "active" : ""}`}
                  style={{
                    left: `${item.pin.x}%`,
                    top: `${item.pin.y}%`,
                    backgroundColor: isSelected ? item.color : "rgba(18, 20, 42, 0.9)",
                    color: isSelected ? "#0b0c16" : "#ffffff",
                    borderColor: item.color,
                  }}
                  onClick={() => setActiveInstId(item.id)}
                  title={`${item.acronym} — ${isUk ? item.nameUk : item.nameEn}`}
                >
                  {missionText(item.num, isUk)}
                </button>
              );
            })}
          </div>

          {/* Quick Instrument Bar under schematic */}
          <div style={{ display: "flex", gap: 6, overflowX: "auto", padding: "8px 4px 4px", borderTop: "1px solid var(--border)", scrollbarWidth: "none" }}>
            {INSTRUMENTS_DATA.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`juno-preset-btn ${item.id === activeInstId ? "active" : ""}`}
                style={{ fontSize: 10, padding: "4px 8px", whiteSpace: "nowrap" }}
                onClick={() => setActiveInstId(item.id)}
              >
                {missionText(item.num, isUk)} {missionText(item.acronym, isUk)}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Selected Instrument Dossier */}
        <div className="juno-instrument-panel" style={{ background: "rgba(18, 20, 42, 0.75)", padding: 20, borderRadius: 14, border: `1px solid ${activeInst.color}44`, boxShadow: `0 8px 24px rgba(0,0,0,0.3)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: activeInst.color, fontWeight: 700, letterSpacing: "0.08em" }}>
              {missionText(isUk ? activeInst.tagUk : activeInst.tagEn, isUk)}
            </span>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(255,255,255,0.06)", padding: "2px 8px", borderRadius: 4 }}>
              PIN {missionText(activeInst.num, isUk)}
            </span>
          </div>

          <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700, color: "#ffffff", margin: "0 0 4px" }}>
            {missionText(activeInst.acronym, isUk)}
          </h4>
          <p style={{ fontSize: 12, color: "var(--text-dim)", margin: "0 0 14px", fontFamily: "var(--font-mono)" }}>
            {missionText(isUk ? activeInst.nameUk : activeInst.nameEn, isUk)}
          </p>

          {/* Key Discovery Spotlight */}
          <div style={{ background: "rgba(0, 240, 255, 0.08)", padding: 12, borderRadius: 10, border: "1px solid rgba(0, 240, 255, 0.25)", marginBottom: 16 }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--juno-cyan)", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 4 }}>
              {missionText(isUk ? "★ Ключове Наукове Відкриття:" : "★ Landmark Discovery:", isUk)}
            </span>
            <p style={{ fontSize: 12, color: "var(--text)", lineHeight: 1.55, margin: 0 }}>
              {missionText(isUk ? activeInst.discoveryUk : activeInst.discoveryEn, isUk)}
            </p>
          </div>

          {/* Technical Specs Grid */}
          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 10, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "РОБОЧА СМУГА" : "SPECTRAL BAND", isUk)}</span>
              <span style={{ color: activeInst.color, fontWeight: 700 }}>{missionText(activeInst.band, isUk)}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "ПОЛЕ ЗОРУ (FOV)" : "FIELD OF VIEW", isUk)}</span>
              <span style={{ color: "#ffffff", fontWeight: 600 }}>{missionText(activeInst.fov, isUk)}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "МАСА / ЖИВЛЕННЯ" : "MASS / POWER", isUk)}</span>
              <span style={{ color: "var(--juno-teal)", fontWeight: 700 }}>{missionText(activeInst.mass, isUk)} • {missionText(activeInst.power, isUk)}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: 8, borderRadius: 8 }}>
              <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{missionText(isUk ? "РОЗРОБНИК" : "LEAD INSTITUTION", isUk)}</span>
              <span style={{ color: "var(--text-dim)", fontWeight: 600 }}>{missionText(activeInst.contractor, isUk)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
