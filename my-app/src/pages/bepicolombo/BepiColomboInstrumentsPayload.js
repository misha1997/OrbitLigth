import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const suite = (id, name, orbiter, fullNameUk, fullNameEn, descUk, descEn) => ({
  id, name, orbiter, fullNameUk, fullNameEn, descUk, descEn,
  color: orbiter.startsWith("MPO") ? "#38bdf8" : "#c084fc",
});

export const INSTRUMENTS = [
  {
    id: "bela",
    name: "BELA",
    fullNameUk: "BepiColombo Laser Altimeter",
    fullNameEn: "BepiColombo Laser Altimeter",
    orbiter: "MPO (ESA)",
    color: "#38bdf8",
    spectral: "1 064 нм (Nd:YAG лазер, 10 Гц)",
    accuracy: "1 метр вертикальна точність",
    leadUk: "Швейцарія / Німеччина (DLR / Univ. of Bern)",
    leadEn: "Switzerland / Germany (DLR / Univ. of Bern)",
    descUk:
      "Випромінює наносекундні імпульси лазера до поверхні Меркурія, вимірюючи час повернення променя. BELA побудує цифрову модель рельєфу та виміряє сонячні припливні здуття кори Меркурія, що дозволить визначити розмір і в'язкість рідкого ядра.",
    descEn:
      "Fires 1064 nm Nd:YAG laser pulses at 10 Hz toward the surface, measuring round-trip transit time. BELA models planetary topography and registers tidal libration bulges to probe the molten interior core."
  },
  {
    id: "simbiosys",
    name: "SIMBIO-SYS",
    fullNameUk: "Spectrometers and Imagers for MPO BepiColombo",
    fullNameEn: "Spectrometers and Imagers for MPO BepiColombo",
    orbiter: "MPO (ESA)",
    color: "#4ade80",
    spectral: "400–2 000 нм (Оптика + Ближній ІЧ)",
    accuracy: "До 5 м/піксель (HRIC)",
    leadUk: "Італія / Франція (ASI / INAF)",
    leadEn: "Italy / France (ASI / INAF)",
    descUk:
      "Інтегрована оптична система, що об'єднує стереокамеру (STC), камеру високої роздільності (HRIC) та візуально-інфрачервоний гіперспектрометр (VIHI) для повного 3D- та мінералогічного картографування кратерів.",
    descEn:
      "Integrated imaging suite uniting a High Resolution Imaging Channel (HRIC, 5 m/px), Stereo Channel (STC), and Visual/Near-Infrared Imaging Spectrometer (VIHI) for 3D terrain and mineralogy."
  },
  {
    id: "mertis",
    name: "MERTIS",
    fullNameUk: "Mercury Radiometer and Thermal Infrared Spectrometer",
    fullNameEn: "Mercury Radiometer and Thermal Infrared Spectrometer",
    orbiter: "MPO (ESA)",
    color: "#f43f5e",
    spectral: "7–14 мкм (Тепловий ІЧ) + 7–40 мкм (Радіометр)",
    accuracy: "500 м спектральна роздільність",
    leadUk: "Німеччина (DLR / Univ. Münster)",
    leadEn: "Germany (DLR / Univ. Münster)",
    descUk:
      "Вимірює власне теплове випромінювання нагрітої поверхні Меркурія без охолоджуваних рідким газом детекторів (використовує неохолоджувані мікроболометри). Ідентифікує польові шпати, піроксени та олівін у лавових рівнинах.",
    descEn:
      "Operates uncooled microbolometers across 7–14 µm thermal infrared bands to identify silicate minerals (feldspar, pyroxene) and measure surface thermal inertia without cryogens."
  },
  {
    id: "mixs",
    name: "MIXS",
    fullNameUk: "Mercury Imaging X-ray Spectrometer",
    fullNameEn: "Mercury Imaging X-ray Spectrometer",
    orbiter: "MPO (ESA)",
    color: "#a855f7",
    spectral: "0.5–10 кеВ (Характеристичний рентген)",
    accuracy: "Мікроканальна рентгенівська оптика",
    leadUk: "Велика Британія (Univ. of Leicester)",
    leadEn: "United Kingdom (Univ. of Leicester)",
    descUk:
      "Перший телескоп з оптикою мікроканальних пластин біля Меркурія. Реєструє рентгенівську флуоресценцію, викликану сонячними спалахами, визначаючи вміст магнію, алюмінію, кремнію, сірки, кальцію та заліза в реголіті.",
    descEn:
      "Employs novel microchannel plate optics to focus solar flare-induced X-ray fluorescence, providing high-resolution atomic abundance maps of Mg, Al, Si, S, Ca, and Fe."
  },
  {
    id: "mgf",
    name: "MGF",
    fullNameUk: "Magnetic Field Investigation (Mio)",
    fullNameEn: "Magnetic Field Investigation (Mio)",
    orbiter: "Mio (JAXA)",
    color: "#fcd34d",
    spectral: "Тривісні феррозонди (до 128 Гц)",
    accuracy: "Чутливість 0.01 нТл",
    leadUk: "Австрія / Японія (IWF Graz / Univ. of Tokyo)",
    leadEn: "Austria / Japan (IWF Graz / Univ. of Tokyo)",
    descUk:
      "Встановлений на розкладній 4.4-метровій немагнітній штанзі обертового зонда Mio. Фіксує структуру власного дипольного магнітного поля планети та магнітопаузи під тиском сонячного вітру.",
    descEn:
      "Dual triaxial fluxgate magnetometers mounted on a 4.4 m boom aboard spinning orbiter Mio, mapping internal planetary dynamo harmonics and dynamic magnetospheric reconnection."
  },
  {
    id: "pwi",
    name: "PWI",
    fullNameUk: "Plasma Wave Investigation (Mio)",
    fullNameEn: "Plasma Wave Investigation (Mio)",
    orbiter: "Mio (JAXA)",
    color: "#06b6d4",
    spectral: "10 Гц – 10 МГц (Електричні та магнітні хвилі)",
    accuracy: "2 дротові антени по 15 м",
    leadUk: "Японія / Франція (Tohoku Univ. / LPP)",
    leadEn: "Japan / France (Tohoku Univ. / LPP)",
    descUk:
      "Розгортає дві 15-метрові дротові антени (WPT) для фіксації плазмових свистів, ленгмюрівських хвиль та взаємодії іонізованого газу екзосфери з міжпланетним магнітним полем.",
    descEn:
      "Deploys two 15-meter wire boom dipoles and search-coil sensors to record electric field plasma turbulence, whistler modes, and radio bursts in the hermean magnetosphere."
  },
  suite("isa", "ISA", "MPO (ESA)", "Італійський пружинний акселерометр", "Italian Spring Accelerometer",
    "Вимірює малі негравітаційні прискорення апарата. Це допомагає відокремити тиск випромінювання та інші збурення від дії гравітації.",
    "Measures small non-gravitational accelerations so radiation pressure and other disturbances can be separated from gravity."),
  suite("mpomag", "MPO-MAG", "MPO (ESA)", "Магнітометр MPO", "MPO Magnetometer",
    "Вимірює вектор магнітного поля. Спільні спостереження з Mio допоможуть розрізнити зміни поля в просторі й часі.",
    "Measures the magnetic-field vector. Joint observations with Mio help distinguish changes in space from changes over time."),
  suite("mgns", "MGNS", "MPO (ESA)", "Гамма- і нейтронний спектрометр", "Mercury Gamma-ray and Neutron Spectrometer",
    "Вимірює гамма-кванти й нейтрони від поверхні. Дані допоможуть картографувати хімічні елементи та шукати водень у полярних областях.",
    "Measures gamma rays and neutrons from the surface to map elemental composition and look for polar hydrogen."),
  suite("more", "MORE", "MPO (ESA)", "Радіонауковий експеримент", "Mercury Orbiter Radio Science Experiment",
    "Точне радіостеження за MPO дасть змогу досліджувати поле тяжіння, обертання та внутрішню будову Меркурія.",
    "Precision radio tracking of MPO probes Mercury’s gravity field, rotation and interior."),
  suite("phebus", "PHEBUS", "MPO (ESA)", "Ультрафіолетовий спектрометр екзосфери", "Probing of Hermean Exosphere by Ultraviolet Spectroscopy",
    "Розрізняє ультрафіолетові спектральні лінії, щоб встановити склад і розподіл речовини в розрідженій екзосфері.",
    "Distinguishes ultraviolet spectral lines to identify constituents of the tenuous exosphere and map their distribution."),
  suite("serena", "SERENA", "MPO (ESA)", "Аналізатор частинок екзосфери", "Search for Exospheric Refilling and Emitted Neutral Abundances",
    "Комплект детекторів реєструє нейтральні й заряджені частинки, що допомагає простежити обмін речовиною між поверхнею, екзосферою та сонячним вітром.",
    "Neutral and charged particle sensors trace exchanges between the surface, exosphere and solar wind."),
  suite("sixs", "SIXS", "MPO (ESA)", "Монітор сонячного рентгену й частинок", "Solar Intensity X-ray and Particle Spectrometer",
    "Вимірює сонячне рентгенівське випромінювання й енергійні частинки. Сонячний спектр потрібен для інтерпретації даних MIXS.",
    "Monitors solar X-rays and energetic particles. The solar spectrum helps interpret the surface fluorescence measured by MIXS."),
  suite("mppe", "MPPE", "Mio (JAXA)", "Експеримент із частинками плазми", "Mercury Plasma Particle Experiment",
    "Визначає енергії та напрямки руху частинок у магнітосфері й навколо неї.",
    "Measures particle energies and arrival directions in and around Mercury’s magnetosphere."),
  suite("msasi", "MSASI", "Mio (JAXA)", "Камера натрієвої екзосфери", "Mercury Sodium Atmospheric Spectral Imager",
    "Картографує натрієве світіння, щоб простежити, як змінюється натрій в екзосфері Меркурія.",
    "Images sodium emission to track changes in Mercury’s sodium exosphere."),
  suite("mdm", "MDM", "Mio (JAXA)", "Детектор пилу", "Mercury Dust Monitor",
    "Реєструє удари пилових частинок, щоб оцінити їхній потік поблизу Меркурія.",
    "Detects impacts from dust particles to measure the dust flux near Mercury."),
];

export default function BepiColomboInstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedId, setSelectedId] = useState("bela");
  const active = INSTRUMENTS.find((inst) => inst.id === selectedId) || INSTRUMENTS[0];

  return (
    <div className="bepi-wrap">
      <div className="bepi-section-head mission-section-head">
        <div className="bepi-badge bepi-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="bepi-dot pulse accent" />
          <span>{isUk ? "11 КОМПЛЕКТІВ MPO · 5 КОМПЛЕКТІВ MIO" : "11 MPO SUITES · 5 MIO SUITES"}</span>
        </div>
        <h2 className="bepi-section-title mission-section-title">
          {missionText(isUk ? "Інструментальний Комплекс BepiColombo" : "BepiColombo Scientific Instrument Suite", isUk)}
        </h2>
        <p className="bepi-section-sub mission-section-description">
          {missionText(isUk
            ? "Спільний європейсько-японський арсенал інструментів охоплює повний спектр від ультрафіолетового й теплового рентгенівського аналізу порід до лазерної альтиметрії та хвиль космічної плазми."
            : "A synergistic European-Japanese sensor suite bridging laser surface altimetry, high-resolution hyperspectral cameras, X-ray spectroscopy, and 3D magnetospheric plasma wave antennas.", isUk)}
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {INSTRUMENTS.map((inst) => {
          const isSel = inst.id === selectedId;
          return (
            <button
              key={inst.id}
              type="button"
              aria-pressed={isSel}
              onClick={() => setSelectedId(inst.id)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                background: isSel ? "rgba(56, 189, 248, 0.2)" : "rgba(18, 20, 42, 0.6)",
                border: isSel ? `1px solid ${inst.color}` : "1px solid var(--border)",
                color: isSel ? "#FFFFFF" : "var(--text-dim)",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.18s ease"
              }}
            >
              {missionText(inst.name, isUk)}
            </button>
          );
        })}
      </div>

      {/* Details Card */}
      <div className="bepi-glass-panel mission-panel" style={{ padding: "26px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14, marginBottom: 18 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className="bepi-dot" style={{ background: active.color, boxShadow: `0 0 10px ${active.color}` }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>
                {missionText(active.orbiter, isUk)}
                {active.leadEn && <> · {missionText(isUk ? active.leadUk : active.leadEn, isUk)}</>}
              </span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "#FFFFFF", margin: 0 }}>
              {missionText(active.name, isUk)} — <span style={{ color: active.color }}>{missionText(isUk ? active.fullNameUk : active.fullNameEn, isUk)}</span>
            </h3>
          </div>

          {onOpen3D && (
            <button
              type="button"
              className="bepi-btn-secondary mission-btn-secondary"
              onClick={() => onOpen3D(active.id)}
              style={{ padding: "8px 14px", fontSize: 12 }}
            >
              <span>⛶</span>
              <span>{missionText(isUk ? "Показати в 3D" : "Open spacecraft model", isUk)}</span>
            </button>
          )}
        </div>

        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 20px" }}>
          {missionText(isUk ? active.descUk : active.descEn, isUk)}
        </p>

        {active.spectral && <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 14 }}>
          <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 16px", borderRadius: 10, border: "1px solid var(--border)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "СПЕКТРАЛЬНИЙ ДІАПАЗОН" : "SPECTRAL RANGE", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "var(--bepi-cyan)", marginTop: 4 }}>
              {missionText(active.spectral, isUk)}
            </div>
          </div>

          <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 16px", borderRadius: 10, border: "1px solid var(--border)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase" }}>
              {missionText(isUk ? "ЧУТЛИВІСТЬ / ТОЧНІСТЬ" : "ACCURACY / RESOLUTION", isUk)}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "var(--bepi-gold)", marginTop: 4 }}>
              {missionText(active.accuracy, isUk)}
            </div>
          </div>
        </div>}
      </div>
    </div>
  );
}
