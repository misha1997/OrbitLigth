import { useState } from "react";
import { useTranslation } from "react-i18next";

export const SDO_PAYLOAD_DATA = [
  {
    key: "aia",
    num: "01",
    acronym: "AIA",
    pinLeft: "48%",
    pinTop: "32%",
    badgeOrg: "AIA // LOCKHEED MARTIN LMSAL",
    badgeTypeUk: "4-ТЕЛЕСКОПНИЙ УФ-КОМПЛЕКС 4K",
    badgeTypeEn: "4-TELESCOPE 4K EUV ARRAY",
    titleUk: "AIA: Комплекс ультрафіолетового спостереження сонячної атмосфери",
    titleEn: "AIA: Atmospheric Imaging Assembly",
    descUk:
      "Чотири co-aligned телескопи Річі-Кретьєна з 10 вузькосмуговими фільтрами. Кожні 12 секунд роблять синхронні 16-мегапіксельні знімки Сонця у 10 довжинах хвиль, фіксуючи температури від 20 000 K до 20 000 000 K.",
    descEn:
      "Suite of 4 co-aligned normal-incidence Cassegrain telescopes with dual-filter wheels recording full-disk solar atmosphere images across 10 temperature bands every 12 seconds in 4096×4096 resolution.",
    spec1KUk: "КАДРІВ НА ДОБУ:",
    spec1KEn: "DAILY CADENCE:",
    spec1V: "~57,600 / день",
    spec1SubUk: "16-мегапіксельні FITS",
    spec1SubEn: "16-megapixel FITS",
    spec2KUk: "ТЕМПЕРАТУРНИЙ ДІАПАЗОН:",
    spec2KEn: "THERMAL WINDOW:",
    spec2V: "20,000 — 20,000,000 K",
    spec2SubUk: "10 каналів AIA",
    spec2SubEn: "10 AIA channels",
    spec3KUk: "ПРОСТОРОВА РОЗДІЛЬНІСТЬ:",
    spec3KEn: "SPATIAL RESOLUTION:",
    spec3V: "1.5″ (0.6″ на піксель)",
    spec3SubUk: "4096×4096 CCD матриця",
    spec3SubEn: "4096×4096 CCD array",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "115 kg • 120 W",
    spec4SubUk: "4 телескопні труби",
    spec4SubEn: "4 telescope barrels",
    breakthroughUk:
      "Перше безперервне відео вибухового магнітного перез'єднання у сонячній короні та відкриття гігантських плазмових вихорів (сонячних торнадо) розміром із Землю.",
    breakthroughEn:
      "First cinematic observations of magnetic flux rope reconnection driving coronal mass ejections and detection of Earth-sized solar plasma tornadoes.",
    statusUk: "СТАТУС: БЕЗПЕРЕРВНИЙ МОНІТОРИНГ 24/7",
    statusEn: "STATUS: NOMINAL 24/7 PATROL",
    contractor: "Lockheed Martin Solar & Astrophysics Lab (LMSAL)",
    rangeInfo: "10 каналів: 94–1700 Å • 12с інтервал",
  },
  {
    key: "hmi",
    num: "02",
    acronym: "HMI",
    pinLeft: "52%",
    pinTop: "42%",
    badgeOrg: "HMI // STANFORD UNIVERSITY",
    badgeTypeUk: "ГЕЛІОСЕЙСМОЛОГ ТА МАГНІТОГРАМЕР",
    badgeTypeEn: "HELIOSEISMIC & VECTOR MAGNETOGRAPH",
    titleUk: "HMI: Прилад геліосейсмології та магнітних вимірювань",
    titleEn: "HMI: Helioseismic and Magnetic Imager",
    descUk:
      "Телескоп діаметром 14 см з поляризаційними фільтрами Ліо. Вимірює зсуви Доплера та зееманівське розщеплення спектральної лінії Fe I 6173 Å, створюючи повні карти векторного магнітного поля фотосфери.",
    descEn:
      "Precision 14 cm telescope measuring Doppler shifts, longitudinal and vector magnetic fields in the photospheric Fe I 6173 Å absorption line, probing internal solar structure and magnetic shear.",
    spec1KUk: "СПЕКТРАЛЬНА ЛІНІЯ:",
    spec1KEn: "OPTICAL LINE:",
    spec1V: "Fe I 6173.3 Å",
    spec1SubUk: "Швидкість Доплера",
    spec1SubEn: "Doppler line shift",
    spec2KUk: "ТОЧНІСТЬ ВЕКТОРНОГО ПОЛЯ:",
    spec2KEn: "FIELD SENSITIVITY:",
    spec2V: "±5 Gauss (Bx, By, Bz)",
    spec2SubUk: "3D вектори поля",
    spec2SubEn: "3D vector topology",
    spec3KUk: "ГЕЛІОСЕЙСМОЛОГІЯ:",
    spec3KEn: "ACOUSTIC CADENCE:",
    spec3V: "Кожні 45 секунд",
    spec3SubUk: "Акустичні моди p/g",
    spec3SubEn: "p-mode acoustic waves",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "73 kg • 95 W",
    spec4SubUk: "Фільтри Ліо та інтерферометр",
    spec4SubEn: "Lyot filter & camera",
    breakthroughUk:
      "Акустична голографія зворотного боку Сонця: HMI «чує» зародження велетенських сонячних плям на невидимому боці зорі за тиждень до того, як вони обернуться до Землі.",
    breakthroughEn:
      "Seismic holography mapping large active regions on the far side of the Sun up to two weeks before solar rotation brings them into Earth-facing view.",
    statusUk: "СТАТУС: ВЕКТОРНИЙ СЕНСОР АКТИВНИЙ",
    statusEn: "STATUS: VECTOR MAGNETOGRAMS NOMINAL",
    contractor: "Stanford University & Lockheed Martin",
    rangeInfo: "Fe I 6173.3 Å • ±5G точність",
  },
  {
    key: "eve",
    num: "03",
    acronym: "EVE",
    pinLeft: "42%",
    pinTop: "54%",
    badgeOrg: "EVE // LASP UNIV. COLORADO",
    badgeTypeUk: "СПЕКТРОФОТОМЕТР ЕКСТРЕМАЛЬНОГО УФ",
    badgeTypeEn: "EUV IRRADIANCE SPECTROPHOTOMETER",
    titleUk: "EVE: Експеримент вимірювання варіацій екстремального ультрафіолету",
    titleEn: "EVE: Extreme Ultraviolet Variability Experiment",
    descUk:
      "Вимірює спектральну опроміненість сонячного УФ-випромінювання у діапазоні 0.1–105 нм з небувалою спектральною точністю кожні 10 секунд. Досліджує іонізацію верхніх шарів атмосфери Землі під час спалахів.",
    descEn:
      "Multiple grating spectrographs (MEGS-A, MEGS-B) and photodiodes measuring EUV spectral irradiance from 0.1 to 105 nm with sub-0.1 nm resolution every 10 seconds to quantify upper atmosphere heating.",
    spec1KUk: "СПЕКТРАЛЬНИЙ ДІАПАЗОН:",
    spec1KEn: "SPECTRAL BAND:",
    spec1V: "0.1 — 105 nm",
    spec1SubUk: "М'який рентген та EUV",
    spec1SubEn: "Soft X-ray to EUV",
    spec2KUk: "ЧАСТОТА ОПИТУВАННЯ:",
    spec2KEn: "TEMPORAL CADENCE:",
    spec2V: "10 секунд",
    spec2SubUk: "Миттєва крива блиску",
    spec2SubEn: "Instant irradiance curve",
    spec3KUk: "СПЕКТРАЛЬНА ТОЧНІСТЬ:",
    spec3KEn: "SPECTRAL RES:",
    spec3V: "0.1 nm (MEGS)",
    spec3SubUk: "Дифракційна гратка",
    spec3SubEn: "Transmission grating",
    spec4KUk: "МАСА ТА ЖИВЛЕННЯ:",
    spec4KEn: "MASS & POWER:",
    spec4V: "60 kg • 65 W",
    spec4SubUk: "Пакет MEGS & ESP",
    spec4SubEn: "MEGS & ESP package",
    breakthroughUk:
      "Відкриття пізньої фази сонячних спалахів (EUV Late Phase), коли через години після рентгенівського піку корона генерує повторний колосальний викид ультрафіолетової енергії.",
    breakthroughEn:
      "Discovered the coronal EUV Late Phase — an intense second peak of EUV irradiance occurring hours after the initial solar flare, driven by high-altitude loop cooling.",
    statusUk: "СТАТУС: ФОТОМЕТРИЧНИЙ МОНІТОР АКТИВНИЙ",
    statusEn: "STATUS: IRRADIANCE MONITOR ACTIVE",
    contractor: "Laboratory for Atmospheric and Space Physics (LASP)",
    rangeInfo: "0.1 — 105 nm • 10с потік",
  },
  {
    key: "arrays",
    num: "04",
    acronym: "ARRAYS",
    pinLeft: "26%",
    pinTop: "50%",
    badgeOrg: "ARRAYS // NASA GSFC",
    badgeTypeUk: "КРЕМНІЄВІ СОНЯЧНІ БАТАРЕЇ (1450 ВТ)",
    badgeTypeEn: "DUAL PHOTOVOLTAIC WINGS (1450 W)",
    titleUk: "Подвійні поворотні крила сонячних батарей",
    titleEn: "Dual Deployable Solar Array Wings",
    descUk:
      "Два симетричних крила розмахом понад 6.5 метрів із високоякісними кремнієвими фотоелементами. Забезпечують безперебійні 1450 Вт енергії для живлення камер 4K, передавачів Ka-діапазону та бортових систем.",
    descEn:
      "Twin articulated solar wings spanning over 6.5 meters generating 1,450 W of continuous power to drive SDO's high-rate CCD electronics and dedicated Ka-band downlink transmitters.",
    spec1KUk: "ПОТУЖНІСТЬ НА СТАРТІ:",
    spec1KEn: "OUTPUT POWER:",
    spec1V: "1,450 W (Nominal)",
    spec1SubUk: "При напрузі 28 В",
    spec1SubEn: "At 28 V bus voltage",
    spec2KUk: "РОЗМАХ КРИЛ:",
    spec2KEn: "TOTAL WINGSPAN:",
    spec2V: "6.5 m (Tip to Tip)",
    spec2SubUk: "Поворотні кардани",
    spec2SubEn: "Two-axis gimbals",
    spec3KUk: "АКУМУЛЯТОРНИЙ БУФЕР:",
    spec3KEn: "BATTERY CAPACITY:",
    spec3V: "NiCd / Li-Ion 120 Ah",
    spec3SubUk: "Для GEO-затемнень",
    spec3SubEn: "For GEO eclipse seasons",
    spec4KUk: "МАСА ПАНЕЛЕЙ:",
    spec4KEn: "ARRAY MASS:",
    spec4V: "85 kg (Twin)",
    spec4SubUk: "Композитна основа",
    spec4SubEn: "Carbon-composite core",
    breakthroughUk:
      "Понад 15 років безперервного живлення в умовах суворої радіації геосинхронної орбіти з деградацією фотоелементів менше ніж 1.2% на рік.",
    breakthroughEn:
      "Sustained 15+ years of continuous high-power delivery in GEO space environment with annual solar cell degradation below 1.2%.",
    statusUk: "СТАТУС: НОМІНАЛЬНЕ ЖИВЛЕННЯ 1450 ВТ",
    statusEn: "STATUS: 1450 W BUS NOMINAL",
    contractor: "NASA Goddard Space Flight Center",
    rangeInfo: "6.5 м розмах • 1,450 Вт",
  },
  {
    key: "hga",
    num: "05",
    acronym: "HGA",
    pinLeft: "74%",
    pinTop: "68%",
    badgeOrg: "HGA // GSFC & WHITE SANDS",
    badgeTypeUk: "ЗВ'ЯЗОК KA-ДІАПАЗОНУ 130 МБІТ/С",
    badgeTypeEn: "KA-BAND 130 MBPS DOWNLINK",
    titleUk: "Подвійні параболічні антени Ka-діапазону (26 ГГц)",
    titleEn: "Dual Steerable Ka-Band High-Gain Antennas",
    descUk:
      "Дві поворотні параболічні тарілки діаметром 0.75 м на висувних штангах. Працюють на частоті 26 ГГц, безперервно скидаючи потік 130 Мбіт/с на дві 18-метрові антени станції White Sands у Нью-Мексико.",
    descEn:
      "Twin steerable 0.75-meter parabolic reflectors transmitting on 26 GHz Ka-band directly to dedicated 18-meter ground dishes at White Sands Complex, New Mexico, at an unbroken 130 Mbps rate.",
    spec1KUk: "ЧАСТОТА ПЕРЕДАЧА:",
    spec1KEn: "CARRIER FREQUENCY:",
    spec1V: "26.0 GHz (Ka-Band)",
    spec1SubUk: "Високошвидкісний канал",
    spec1SubEn: "High-rate science link",
    spec2KUk: "ШВИДКІСТЬ ПЕРЕДАЧІ:",
    spec2KEn: "DATA THROUGHPUT:",
    spec2V: "130 Mbps (Continuous)",
    spec2SubUk: "1.5 TB даних щодоби",
    spec2SubEn: "1.5 TB daily volume",
    spec3KUk: "НАЗЕМНИЙ ТЕРМІНАЛ:",
    spec3KEn: "GROUND STATION:",
    spec3V: "White Sands (NM, USA)",
    spec3SubUk: "2× 18-метрові тарілки",
    spec3SubEn: "Twin 18m dedicated dishes",
    spec4KUk: "ДІАМЕТР ТАРІЛКИ:",
    spec4KEn: "DISH DIAMETER:",
    spec4V: "0.75 m (Carbon-SiC)",
    spec4SubUk: "Двовісні кардани",
    spec4SubEn: "Dual-axis actuators",
    breakthroughUk:
      "Найбільший безперервний потік наукових даних серед усіх місій в історії NASA: передано понад 450 000 000 повнокадрових 4K-зображень.",
    breakthroughEn:
      "Highest continuous data throughput of any science mission in NASA history, successfully relaying over 450 million full-resolution 4K frames.",
    statusUk: "СТАТУС: ЛІНК 130 МБІТ/С АКТИВНИЙ",
    statusEn: "STATUS: 130 MBPS UNBROKEN",
    contractor: "NASA GSFC & White Sands Complex",
    rangeInfo: "26 ГГц Ka-band • 130 Мбіт/с",
  },
  {
    key: "guidance",
    num: "06",
    acronym: "GUIDANCE",
    pinLeft: "55%",
    pinTop: "24%",
    badgeOrg: "GUIDANCE // OPTICAL BENCH",
    badgeTypeUk: "ГІД-ТЕЛЕСКОПИ ТА СЕНСОРИ КРАЮ ДИСКА",
    badgeTypeEn: "GUIDE TELESCOPES & FINE SUN SENSORS",
    titleUk: "Оптична система суб-кутового наведення на Сонце",
    titleEn: "Precision Solar Guide Telescopes (GT)",
    descUk:
      "Комплекс датчиків сонячного лімба, встановлений безпосередньо на оптичній платформі AIA. Відстежує край диска Сонця з частотою сотні герц, усуваючи мікровібрації до рівня менше 0.1 кутової секунди.",
    descEn:
      "Limb-tracking optical sensor suite mounted rigidly on the AIA optical bench feeding high-bandwidth steering signals to internal secondary mirrors to cancel micro-vibrations below 0.1 arcsecond.",
    spec1KUk: "ТОЧНІСТЬ НАВЕДЕННЯ:",
    spec1KEn: "POINTING JITTER:",
    spec1V: "< 0.1 arcsecond",
    spec1SubUk: "Суб-піксельна стабільність",
    spec1SubEn: "Sub-pixel stability",
    spec2KUk: "ЧАСТОТА КОМПЕНСАЦІЇ:",
    spec2KEn: "CONTROL LOOP:",
    spec2V: "100 Hz (Real-time)",
    spec2SubUk: "П'єзо-актуатори дзеркал",
    spec2SubEn: "Piezo-driven mirror tip/tilt",
    spec3KUk: "ОПТИЧНИЙ БЕНЧ:",
    spec3KEn: "OPTICAL BENCH:",
    spec3V: "Вуглепластик CFRP",
    spec3SubUk: "Нульове теплове розширення",
    spec3SubEn: "Zero-expansion composite",
    spec4KUk: "ДАТЧИКИ ОРІЄНТАЦІЇ:",
    spec4KEn: "STAR TRACKERS:",
    spec4V: "2× автономні камери",
    spec4SubUk: "Зоряна тріангуляція",
    spec4SubEn: "Galactic celestial fix",
    breakthroughUk:
      "Досягнення стабільності наведення, достатньої для різких 4K-зображень сонячних спалахів навіть під час роботи маневрових двигунів корекції орбіти.",
    breakthroughEn:
      "Preserves sub-pixel image sharpness during orbital stationkeeping maneuvers via high-bandwidth piezo secondary mirror stabilization.",
    statusUk: "СТАТУС: СУБ-АРКСЕКУНДНИЙ ЛОК",
    statusEn: "STATUS: SUB-ARCSECOND LOCK",
    contractor: "Lockheed Martin & NASA GSFC",
    rangeInfo: "< 0.1 arcsec • 100 Hz",
  },
  {
    key: "bus",
    num: "07",
    acronym: "BUS",
    pinLeft: "50%",
    pinTop: "60%",
    badgeOrg: "BUS // GODDARD SPACE FLIGHT CENTER",
    badgeTypeUk: "СЕРВІСНА ПЛАТФОРМА ТА ТЕРМОРЕГУЛЯЦІЯ",
    badgeTypeEn: "GSFC MODULAR SPACECRAFT BUS",
    titleUk: "Бортова платформа обсерваторії NASA GSFC",
    titleEn: "GSFC Modular Spacecraft Bus & Avionics",
    descUk:
      "Восьмикутна алюмінієво-стільникова рама з теплоізоляцією MLI, бортовим комп'ютером на базі процесора RAD750 та двокомпонентною рушійною установкою (гідразин + окислювач) для утримання геосинхронної орбіти.",
    descEn:
      "Octagonal aluminum honeycomb structure wrapped in multi-layer insulation foil, powered by dual RAD750 flight computers and a bipropellant propulsion module keeping SDO pinned in its GEO slot.",
    spec1KUk: "СУХА / СТАРТОВА МАСА:",
    spec1KEn: "DRY / WET MASS:",
    spec1V: "1,700 / 3,100 kg",
    spec1SubUk: "1,400 кг палива на старті",
    spec1SubEn: "1,400 kg bipropellant",
    spec2KUk: "БОРТОВИЙ ПРОЦЕСОР:",
    spec2KEn: "FLIGHT COMPUTER:",
    spec2V: "BAE RAD750 (133 MHz)",
    spec2SubUk: "Радіаційно стійкий",
    spec2SubEn: "Radiation-hardened",
    spec3KUk: "БОРТОВА ПАМ'ЯТЬ:",
    spec3KEn: "SOLID-STATE RECORDER:",
    spec3V: "140 Gigabits SSR",
    spec3SubUk: "Буфер на випадок втрати лінку",
    spec3SubEn: "Emergency science buffer",
    spec4KUk: "ОРБІТАЛЬНЕ ЖИТТЯ:",
    spec4KEn: "OPERATIONAL LIFETIME:",
    spec4V: "15+ років (Розширено)",
    spec4SubUk: "Запас палива до 2030+",
    spec4SubEn: "Propellant margin to 2030+",
    breakthroughUk:
      "Бездоганна 15-річна надійність: жодного збою головного комп'ютера чи критичної втрати орієнтації протягом понад 5500 днів у відкритому космосі.",
    breakthroughEn:
      "Flawless 15-year avionics resilience across 5,500 continuous days on station without a single flight computer reboot or loss of solar lock.",
    statusUk: "СТАТУС: БАЗОВИЙ БОРТ АКТИВНИЙ",
    statusEn: "STATUS: AVIONICS NOMINAL",
    contractor: "NASA Goddard Space Flight Center",
    rangeInfo: "RAD750 • 3.1 тонна на старті",
  },
];

export default function SdoInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeKey, setActiveKey] = useState("aia");
  const current = SDO_PAYLOAD_DATA.find((i) => i.key === activeKey) || SDO_PAYLOAD_DATA[0];

  return (
    <div className="psp-wrap" style={{ marginBottom: 48 }}>
      {/* Header */}
      <div
        className="psp-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
          borderBottom: "1px solid var(--sdo-border)",
          paddingBottom: 20,
          marginBottom: 24,
        }}
      >
        <div>
          <div className="psp-badge psp-badge-gold" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse gold" />
            <span>{isUk ? "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // РОЗДІЛ 05" : "SPACECRAFT ARCHITECTURE // PAYLOAD SUITE // SECTION 05"}</span>
          </div>
          <h2 className="psp-section-title">
            {isUk ? "Анатомія Сонячної Обсерваторії:" : "Anatomy of the Solar Observatory:"} <br />
            <span className="psp-glow-text" style={{ color: "var(--sdo-accent, #F59E0B)" }}>
              {isUk ? "Наукові Інструменти та Підсистеми SDO на Орбіті" : "SDO Scientific Instruments & Spacecraft Subsystems"}
            </span>
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "Науковий комплекс SDO складається з трьох ключових приладів (AIA, HMI та EVE), змонтованих на прецизійній оптичній платформі з оптичною стабілізацією < 0.1 кутової секунди, та високошвидкісного каналу зв'язку Ka-діапазону 130 Мбіт/с."
              : "SDO's scientific payload comprises AIA, HMI, and EVE mounted on a zero-expansion composite optical bench with sub-0.1 arcsec optical stabilization and dedicated 130 Mbps Ka-band microwave downlink antennas."}
          </p>
        </div>

        {/* 3 Metric Pills */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>LAUNCH / DRY MASS:</span>
            <span style={{ color: "var(--sdo-accent, #F59E0B)", fontWeight: 700 }}>3,100 / 1,700 {isUk ? "кг" : "kg"}</span>
          </div>
          <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>SOLAR ARRAY OUTPUT:</span>
            <span style={{ color: "#38bdf8", fontWeight: 700 }}>1,450 W (Dual Wings)</span>
          </div>
          <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "8px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--text-dim)" }}>ORBITAL STATION:</span>
            <span style={{ color: "#ffffff", fontWeight: 700 }}>GEO (35,789 km, 28.5°)</span>
          </div>
        </div>
      </div>

      {/* Responsive Grid Instrument Selector Tabs (All 7 items always fit cleanly) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 8,
          marginBottom: 24,
        }}
      >
        {SDO_PAYLOAD_DATA.map((inst) => {
          const isActive = activeKey === inst.key;
          return (
            <button
              key={inst.key}
              type="button"
              className={`psp-preset-btn ${isActive ? "active" : ""}`}
              style={{
                fontSize: 11.5,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                padding: "8px 10px",
                borderColor: isActive ? "var(--sdo-accent, #F59E0B)" : undefined,
                color: isActive ? "var(--sdo-accent, #F59E0B)" : undefined,
                background: isActive ? "rgba(245, 158, 11, 0.14)" : "rgba(18, 20, 39, 0.6)",
                borderRadius: 8,
                transition: "all 0.18s ease",
              }}
              onClick={() => setActiveKey(inst.key)}
            >
              <span
                className={`psp-dot ${isActive ? "pulse" : ""}`}
                style={{
                  background: isActive ? "var(--sdo-accent, #F59E0B)" : "var(--text-dim)",
                  width: 6,
                  height: 6,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontWeight: isActive ? 700 : 500, whiteSpace: "nowrap" }}>
                {`${inst.num} ${inst.acronym}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Interactive HUD Display & Dossier */}
      <div className="mission-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28, alignItems: "stretch" }}>
        {/* Left Column: Schematic Frame with Crosshairs & Pins */}
        <div className="sdo-glass-panel" style={{ padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* Top HUD Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--sdo-border)", marginBottom: 14, fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--sdo-accent, #F59E0B)", fontWeight: 700 }}>
              <span className="psp-dot pulse gold" />
              <span>OBSERVATORY_ANATOMY // NASA_GSFC_SDO_GEO</span>
            </div>
            <div style={{ color: "var(--text-dim)" }}>
              FOV: <strong style={{ color: "#fff" }}>360° SPHERICAL</strong> • <span style={{ color: "var(--sdo-accent)" }}>SUN-LOCK 24/7</span>
            </div>
          </div>

          {/* Interactive Schematic Viewport */}
          <div
            style={{
              minHeight: 410,
              position: "relative",
              borderRadius: 14,
              overflow: "hidden",
              background: "radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.08) 0%, rgba(7, 9, 19, 0.75) 75%)",
              border: "1px solid rgba(245, 158, 11, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="/sdo/images/preview.png"
              alt="SDO Spacecraft Anatomy"
              style={{
                maxHeight: 330,
                maxWidth: "90%",
                objectFit: "contain",
                filter: "drop-shadow(0 0 25px rgba(245, 158, 11, 0.25))",
              }}
            />

            {/* Central HUD Crosshair Rings */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  border: "1px solid rgba(245, 158, 11, 0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    border: "1px dashed rgba(245, 158, 11, 0.25)",
                  }}
                />
              </div>
            </div>

            {/* Interactive Pins */}
            {SDO_PAYLOAD_DATA.map((inst) => {
              const isSelected = activeKey === inst.key;
              return (
                <div
                  key={inst.key}
                  className="sdo-pin-target"
                  style={{
                    position: "absolute",
                    left: inst.pinLeft,
                    top: inst.pinTop,
                    transform: isSelected ? "translate(-50%, -50%) scale(1.18)" : "translate(-50%, -50%)",
                    zIndex: isSelected ? 20 : 10,
                    cursor: "pointer",
                  }}
                  onClick={() => setActiveKey(inst.key)}
                >
                  {isSelected ? (
                    <div className="sdo-active-badge">
                      <span className="sdo-badge-dot" />
                      <span>{`${inst.num} ${inst.acronym}`}</span>
                    </div>
                  ) : (
                    <div className="sdo-mini-target">
                      <span>{inst.num}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Telemetry Ticker */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, marginTop: 14, borderTop: "1px solid var(--sdo-border)", fontSize: 11, fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "#f59e0b", fontWeight: 700 }}>LOCK: {current.acronym} • {current.contractor}</span>
            <span style={{ color: "var(--text-dim)" }}>POINTING: 000.00° SUN-LOCK | KA-BAND: 130 Mbps</span>
          </div>
        </div>

        {/* Right Column: Instrument Dossier Card */}
        <div className="sdo-glass-panel" style={{ padding: 26, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, borderBottom: "1px solid var(--sdo-border)", paddingBottom: 10 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#f59e0b", fontWeight: 700 }}>
                {current.badgeOrg}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(245, 158, 11, 0.1)", padding: "3px 8px", borderRadius: 4 }}>
                {isUk ? current.badgeTypeUk : current.badgeTypeEn}
              </span>
            </div>

            <h3 style={{ fontSize: 22, fontWeight: 800, color: "#fff", lineHeight: 1.3, marginBottom: 10 }}>
              {isUk ? current.titleUk : current.titleEn}
            </h3>

            <p style={{ fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.6, marginBottom: 20 }}>
              {isUk ? current.descUk : current.descEn}
            </p>

            {/* 4 Technical Metric Boxes */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)" }}>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{isUk ? current.spec1KUk : current.spec1KEn}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--sdo-accent, #F59E0B)" }}>{current.spec1V}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? current.spec1SubUk : current.spec1SubEn}</div>
              </div>

              <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)" }}>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{isUk ? current.spec2KUk : current.spec2KEn}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{current.spec2V}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? current.spec2SubUk : current.spec2SubEn}</div>
              </div>

              <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)" }}>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{isUk ? current.spec3KUk : current.spec3KEn}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#38bdf8" }}>{current.spec3V}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? current.spec3SubUk : current.spec3SubEn}</div>
              </div>

              <div style={{ background: "rgba(10, 12, 24, 0.75)", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--sdo-border)" }}>
                <div style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>{isUk ? current.spec4KUk : current.spec4KEn}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }}>{current.spec4V}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{isUk ? current.spec4SubUk : current.spec4SubEn}</div>
              </div>
            </div>

            {/* Flagship Discovery Box */}
            <div
              style={{
                background: "rgba(245, 158, 11, 0.08)",
                border: "1px solid rgba(245, 158, 11, 0.28)",
                borderRadius: 12,
                padding: "14px 18px",
                marginBottom: 20,
              }}
            >
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#f59e0b", fontWeight: 700, marginBottom: 4 }}>
                ★ {isUk ? "ФЛАГМАНСЬКЕ ВІДКРИТТЯ & МІСІЯ" : "FLAGSHIP DISCOVERY & MISSION HIGHLIGHT"}
              </div>
              <div style={{ fontSize: 12.5, color: "#e2e8f0", lineHeight: 1.5 }}>
                {isUk ? current.breakthroughUk : current.breakthroughEn}
              </div>
            </div>
          </div>

          {/* Action Button: Highlight in 3D Model */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", marginBottom: 12 }}>
              <span style={{ color: "#10b981", fontWeight: 700 }}>● {isUk ? current.statusUk : current.statusEn}</span>
              <span style={{ color: "var(--text-dim)" }}>Downlink: 130 Mbps Ka-Band</span>
            </div>
            <button
              type="button"
              className="psp-btn psp-btn-gold"
              onClick={() => onOpen3D && onOpen3D(current.key)}
              style={{
                width: "100%",
                padding: "12px 18px",
                fontSize: 12.5,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                borderRadius: 10,
                background: "var(--sdo-accent, #F59E0B)",
                color: "#070913",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 0 20px rgba(245, 158, 11, 0.4)",
              }}
            >
              <span>⛶</span>
              <span>{isUk ? `ПІДСВІТИТИ ${current.acronym} В 3D МОДЕЛІ` : `HIGHLIGHT ${current.acronym} IN 3D MODEL`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
