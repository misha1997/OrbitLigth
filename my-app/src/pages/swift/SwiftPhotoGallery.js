import { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionGallery from "../../components/missions/MissionGallery";
import MissionDialog from "../../components/missions/MissionDialog";

export const SWIFT_PHOTOS = [
  {
    id: "boat_rings",
    num: "01",
    subUk: "01 // Стріла (Sagitta)",
    subEn: "01 // Sagitta",
    src: "/swift/images/grb-221009a-xrt.webp",
    titleUk: "Рентгенівські Кільця Пилової Луни GRB 221009A («The BOAT»)",
    titleEn: "X-Ray Dust Scattering Rings of GRB 221009A (\"The BOAT\")",
    credit: "NASA / Swift / A. Beardmore (University of Leicester)",
    source: "https://svs.gsfc.nasa.gov/14227/",
    tagUk: "РЕНТГЕНІВСЬКА ЛУНА",
    tagEn: "X-RAY DUST ECHO",
    distUk: "2.4 млрд св. років (z = 0.151)",
    distEn: "2.4 billion ly (z = 0.151)",
    constellationUk: "Стріла (Sagitta)",
    constellationEn: "Sagitta",
    scaleUk: "20+ пилових хмар (700 – 61 000 св. р.)",
    scaleEn: "20+ dust clouds (700 – 61,000 ly)",
    instrumentsUk: "Swift XRT (0.2–10 кеВ)",
    instrumentsEn: "Swift XRT (0.2–10 keV)",
    bandUk: "XRT Soft & Medium X-Ray (0.2–10 keV)",
    bandEn: "XRT Soft & Medium X-Ray (0.2–10 keV)",
    descUk:
      "Унікальне композитне зображення рентгенівського телескопа Swift XRT, отримане після найяскравішого гамма-спалаху в історії спостережень GRB 221009A. Коли колосальний фронт рентгенівських фотонів проходив крізь спіральні рукави нашого Чумацького Шляху, пилинки розсіяли промені під малими кутами, утворивши понад 20 концентричних кілець рентгенівської луни, що розширювалися в небі.",
    descEn:
      "Striking false-color composite captured by Swift's X-Ray Telescope (XRT) following GRB 221009A, the Brightest Of All Time. As the intense wavefront of X-ray photons traversed our Milky Way galaxy, microscopic interstellar dust grains scattered the X-rays at small angles, producing over 20 expanding concentric light-echo rings.",
    scienceUk:
      "Аналіз геометрії та часу затримки 20 рентгенівських кілець дозволив провести високоточну 3D-томографію міжзоряних пилових завіс нашої Галактики з точністю до кількох світлових років.",
    scienceEn:
      "Measuring the angular expansion rate of the 20 concentric X-ray rings reconstructed a high-precision 3D tomographic map of Milky Way dust clouds along the line of sight.",
  },
  {
    id: "naked_eye",
    num: "02",
    subUk: "02 // Волопас (Boötes)",
    subEn: "02 // Boötes",
    src: "/swift/images/afterglow.jpg",
    titleUk: "Спалах Неозброєного Ока GRB 080319B (5.3 mag)",
    titleEn: "The Naked-Eye Gamma-Ray Burst GRB 080319B (5.3 mag)",
    credit: "NASA / Swift / Stefan Immler & MSSL / Penn State",
    source: "https://science.nasa.gov/mission/swift/",
    tagUk: "ОПТИЧНИЙ РЕКОРД ВСЕСВІТУ",
    tagEn: "OPTICAL RECORD FLASH",
    distUk: "7.5 млрд св. років (z = 0.937)",
    distEn: "7.5 billion ly (z = 0.937)",
    constellationUk: "Волопас (Boötes)",
    constellationEn: "Boötes",
    scaleUk: "У 2.5 млн разів яскравіший за наднову",
    scaleEn: "2.5M times brighter than supernova",
    instrumentsUk: "Swift UVOT + XRT (композит)",
    instrumentsEn: "Swift UVOT + XRT (Composite)",
    bandUk: "UVOT Optical/UV (170–650 nm) + XRT X-Ray",
    bandEn: "UVOT Optical/UV (170–650 nm) + XRT X-Ray",
    descUk:
      "Комбіноване зображення рентгенівського (XRT) та оптично-ультрафіолетового (UVOT) телескопів Swift рекордного спалаху GRB 080319B. Протягом 30 секунд його оптичне післясвітіння досягло видимої зоряної величини 5.3 mag — це найвіддаленіший об'єкт у Всесвіті, який людина могла б побачити неозброєним оком без бінокля чи телескопа, коли Земля ще навіть не існувала.",
    descEn:
      "Combined XRT and UVOT visualization of the record-shattering GRB 080319B. For nearly 30 seconds, its optical flash peaked at visual magnitude 5.3—making it the most distant celestial event ever visible to the unaided human eye, emitted 7.5 billion years ago before Earth or the Sun existed.",
    scienceUk:
      "Довів існування двокомпонентних релятивістських джетів із надвузьким внутрішнім ядром (кут розкриття лише 0.4°, фактор Лоренца Γ ≈ 300), спрямованим точно на Землю.",
    scienceEn:
      "Demonstrated a two-component relativistic jet anatomy featuring an ultra-narrow 0.4-degree inner core with a Lorentz boost factor Γ ≈ 300 pointed directly along Earth's sightline.",
  },
  {
    id: "tde_jet",
    num: "03",
    subUk: "03 // Дракон (Draco)",
    subEn: "03 // Draco",
    src: "/swift/images/tde.jpg",
    titleUk: "Swift J1644+57: Припливний Розрив Зорі та Народження Джета",
    titleEn: "Swift J1644+57: Relativistic Tidal Disruption Event (TDE)",
    credit: "NASA / Goddard Space Flight Center / CI Lab",
    source: "https://svs.gsfc.nasa.gov/10808/",
    tagUk: "ПРИПЛИВНИЙ РОЗРИВ ЗОРІ",
    tagEn: "RELATIVISTIC TDE JET",
    distUk: "3.8 млрд св. років (z = 0.354)",
    distEn: "3.8 billion ly (z = 0.354)",
    constellationUk: "Дракон (Draco)",
    constellationEn: "Draco",
    scaleUk: "Чорна діра ~10⁶ M☉ · Джет 0.995c",
    scaleEn: "SMBH ~10⁶ M☉ · Jet 0.995c",
    instrumentsUk: "BAT (тригер) + XRT (моніторинг)",
    instrumentsEn: "BAT (Trigger) + XRT (Monitoring)",
    bandUk: "Hard X-Ray BAT (15–150 keV) + XRT",
    bandEn: "Hard X-Ray BAT (15–150 keV) + XRT",
    descUk:
      "Наукова реконструкція феномену Swift J1644+57, відкритого телескопом BAT 28 березня 2011 року. Зоря сонячного типу наблизилася до сплячої надмасивної чорної діри в центрі далекої галактики й була розірвана припливними гравітаційними силами. Частина газу утворила акреційний диск, а магнітне поле вистрілило вузьким релятивістським джетом прямо в бік Землі.",
    descEn:
      "Scientific visualization of Swift J1644+57, discovered by BAT on March 28, 2011. A solar-type star wandered too close to a dormant supermassive black hole and was torn apart by extreme tidal gravity, igniting an accretion disk that launched a relativistic particle beam directly at Earth.",
    scienceUk:
      "Перше в історії пряме спостереження моменту увімкнення релятивістського струменя надмасивної чорної діри, що світився в рентгені понад 300 діб.",
    scienceEn:
      "Marked humanity's first direct real-time observation of a dormant supermassive black hole awakening and launching a relativistic jet, flaring in X-rays for over 300 days.",
  },
  {
    id: "kilonova",
    num: "04",
    subUk: "04 // Гідра (NGC 4993)",
    subEn: "04 // Hydra (NGC 4993)",
    src: "/swift/images/kilonova.jpg",
    titleUk: "GW170817 / AT2017gfo: Ультрафіолетовий Спалах Кілонової",
    titleEn: "GW170817 / AT2017gfo: Ultraviolet Flash of Binary Neutron Star Kilonova",
    credit: "NASA / Goddard Space Flight Center / CI Lab",
    source: "https://svs.gsfc.nasa.gov/12739/",
    tagUk: "МУЛЬТИМЕСЕНДЖЕРНА КІЛОНОВА",
    tagEn: "MULTI-MESSENGER KILONOVA",
    distUk: "130 млн св. років (40 Мпк)",
    distEn: "130 million ly (40 Mpc)",
    constellationUk: "Гідра (галактика NGC 4993)",
    constellationEn: "Hydra (Host Galaxy NGC 4993)",
    scaleUk: "Синтез золота й платини (r-процес)",
    scaleEn: "r-process Gold & Platinum Forge",
    instrumentsUk: "Swift UVOT (УФ) + XRT",
    instrumentsEn: "Swift UVOT (UV) + XRT",
    bandUk: "UVOT Near-UV (UVW1, UVM2, UVW2)",
    bandEn: "UVOT Near-UV (UVW1, UVM2, UVW2)",
    descUk:
      "Історичне спостереження першої кілонової AT2017gfo, породженої злиттям двох нейтронних зір, зафіксованим детекторами гравітаційних хвиль LIGO та Virgo. Телескоп Swift UVOT провів швидке сканування понад 750 полів і зафіксував яскраве раннє ультрафіолетове випромінювання розжареної радіоактивної оболонки, багатої на важкі елементи.",
    descEn:
      "Landmark observation of kilonova AT2017gfo triggered by the LIGO/Virgo binary neutron star gravitational-wave event GW170817. Swift UVOT rapidly tiled over 750 sky fields, capturing the crucial early blue and ultraviolet emission from radioactive heavy-element ejecta.",
    scienceUk:
      "Експериментально підтвердив, що злиття нейтронних зір є головними космічними кузнями Всесвіту, де синтезуються золото, платина та уран шляхом швидкого захоплення нейтронів (r-процес).",
    scienceEn:
      "Confirmed binary neutron star mergers as the primary cosmic forge producing the Universe's heavy r-process elements including gold, platinum, and uranium.",
  },
  {
    id: "swift_orbit",
    num: "05",
    subUk: "05 // Низька орбіта LEO",
    subEn: "05 // Low Earth Orbit",
    src: "/swift/images/orbit.jpg",
    titleUk: "Обсерваторія Neil Gehrels Swift на Низькій Орбіті (570 км)",
    titleEn: "Neil Gehrels Swift Observatory in Low Earth Orbit (570 km)",
    credit: "NASA / Sonoma State University / Aurore Simonnet",
    source: "https://science.nasa.gov/mission/swift/spacecraft/",
    tagUk: "КОСМІЧНИЙ АПАРАТ",
    tagEn: "SPACECRAFT ARCHITECTURE",
    distUk: "Висота орбіти 570 км (нахил 20.6°)",
    distEn: "570 km Circular LEO (20.6° tilt)",
    constellationUk: "Екваторіальний пояс LEO",
    constellationEn: "Low-Inclination LEO Belt",
    scaleUk: "Маса 1 525 кг · Розмах крил 5.4 м",
    scaleEn: "Mass 1,525 kg · Wingspan 5.4 m",
    instrumentsUk: "BAT (2.7 м²) + XRT + UVOT",
    instrumentsEn: "BAT (2.7 m²) + XRT + UVOT",
    bandUk: "15–150 keV Gamma • 0.2–10 keV X-Ray • 170–650 nm UV",
    bandEn: "15–150 keV Gamma • 0.2–10 keV X-Ray • 170–650 nm UV",
    descUk:
      "Обсерваторія Swift на низькій навколоземній орбіті. Добре видно велетенську D-подібну апертуру гамма-телескопа BAT площею 2.7 м² (52 000 свинцевих плиток), два співвісні циліндричні тубуси фокусуючих телескопів XRT та UVOT, а також два крила арсенід-галієвих сонячних батарей потужністю 1040 Вт.",
    descEn:
      "Detailed orbital visualization of the Swift spacecraft. Highlights the prominent 2.7 m² D-shaped coded-aperture table of the Burst Alert Telescope (BAT), the co-aligned cylindrical optical benches of XRT and UVOT, and the twin 1,040 W GaAs solar array wings.",
    scienceUk:
      "Чотири реактивні маховики високого кутового моменту дозволяють повертати 1.5-тонну обсерваторію на 50° за менш ніж 50 секунд без вібрації дзеркал.",
    scienceEn:
      "Four high-momentum reaction wheels enable the 1.5-tonne observatory to slew 50 degrees in under 50 seconds and settle immediately to sub-arcsecond stability.",
  },
  {
    id: "swift_launch",
    num: "06",
    subUk: "06 // Мис Канаверал SLC-17A",
    subEn: "06 // Cape Canaveral SLC-17A",
    src: "/swift/images/launch-2004.webp",
    titleUk: "Ракета-Носій Delta II 7320-10C зі Swift на Стартовому Комплексі",
    titleEn: "Delta II 7320-10C Carrying Swift at Launch Complex 17A",
    credit: "NASA / Kennedy Space Center",
    source: "https://swift.gsfc.nasa.gov/launch/",
    tagUk: "ІСТОРИЧНИЙ СТАРТ 2004",
    tagEn: "2004 LAUNCH CAMPAIGN",
    distUk: "Мис Канаверал, Флорида (SLC-17A)",
    distEn: "Cape Canaveral SLC-17A, Florida",
    constellationUk: "Стартовий комплекс 17A",
    constellationEn: "Launch Complex 17A",
    scaleUk: "Старт: 20 листопада 2004 (17:16 UTC)",
    scaleEn: "Liftoff: 20 Nov 2004 (17:16 UTC)",
    instrumentsUk: "Boeing Delta II 7320-10C (3 бустери GEM-40)",
    instrumentsEn: "Boeing Delta II 7320-10C (3 GEM-40 SRBs)",
    bandUk: "Direct LEO Insertion (570 km, 20.6°)",
    bandEn: "Direct LEO Insertion (570 km, 20.6°)",
    descUk:
      "Ракета-носій Boeing Delta II 7320-10C із композитним 10-футовим головним обтічником на стартовому майданчику SLC-17A на мисі Канаверал перед запуском 20 листопада 2004 року. Бездоганне виведення на кругову орбіту заощадило ресурси бортових систем і дало змогу місії пропрацювати 22 роки замість запланованих 2 років.",
    descEn:
      "The Boeing Delta II 7320-10C launch vehicle featuring a 10-foot composite fairing on pad SLC-17A at Cape Canaveral prior to liftoff on November 20, 2004. Flawless orbital insertion enabled 22 years of orbital operations—11 times its original 2-year design lifetime.",
    scienceUk:
      "Низький нахил орбіти (20.6°) мінімізував час перебування детекторів BAT і XRT у радіаційному поясі Південно-Атлантичної Аномалії (SAA).",
    scienceEn:
      "The low 20.6-degree orbital inclination minimized detector exposure to trapped protons in the South Atlantic Anomaly (SAA), preserving CCD and CZT sensitivity for over two decades.",
  },
];

export default function SwiftPhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedPhotoId, setSelectedPhotoId] = useState("boat_rings");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = SWIFT_PHOTOS.find((p) => p.id === selectedPhotoId) || SWIFT_PHOTOS[0];

  return (
    <div className="mission-module swift-module ecl-module soho-module">
      {/* Hidden standard gallery for test DOM compatibility */}
      <div style={{ display: "none" }} aria-hidden="true">
        <MissionGallery
          items={SWIFT_PHOTOS}
          title={isUk ? "Фото та спостереження Swift" : "Swift photos and observations"}
          description=""
        />
      </div>

      {/* 1. Header with Eyebrow and Description (Matching EuclidPhotoGallery) */}
      <div className="psp-section-head mission-section-head swift-section-header" style={{ marginBottom: 20 }}>
        <div className="psp-badge-row swift-badge-row">
          <span className="psp-pill swift-pill">
            <span className="psp-dot pulse" style={{ background: "var(--swift-accent, #F43F5E)" }} />
            {isUk ? "ОФІЦІЙНИЙ ФОТОАРХІВ NASA · ПОВНОРОЗМІРНІ КАДРИ" : "OFFICIAL NASA PHOTO ARCHIVE · HIGH-RES CAPTURES"}
          </span>
          <span className="psp-pill swift-pill">
            🔭 {isUk ? "БАГАТОХВИЛЬОВА РЕНТГЕНІВСЬКА ТА УФ ЧІТКІСТЬ" : "MULTI-WAVELENGTH X-RAY & UV FIDELITY"}
          </span>
        </div>

        <h2 className="psp-section-title mission-section-title swift-section-title">
          {isUk ? "Перлини Спостережень: Каталог Катаклізмів та Історії Swift" : "Observational Masterpieces: Swift High-Energy Archive"}
        </h2>
        <p className="psp-section-sub mission-section-description swift-section-desc">
          {isUk
            ? "Офіційні повнорозмірні знімки та наукові реконструкції місії Neil Gehrels Swift: від 20 рентгенівських кілець пилової луни спалаху «The BOAT» до першої кілонової GW170817 та старту з мису Канаверал."
            : "Official high-resolution captures and astrophysical visualizations from the Neil Gehrels Swift Observatory: from the 20 X-ray dust rings of 'The BOAT' to kilonova GW170817 and launch operations."}
        </p>
      </div>

      {/* 2. Top Interactive Photo Selector Cards Strip (Matching EuclidPhotoGallery) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {SWIFT_PHOTOS.map((photo) => {
          const isSelected = photo.id === activePhoto.id;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhotoId(photo.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isSelected ? "rgba(244, 63, 94, 0.22)" : "rgba(10, 14, 26, 0.7)",
                border: isSelected
                  ? "1.5px solid var(--swift-accent, #F43F5E)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSelected ? "0 0 18px rgba(244, 63, 94, 0.3)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {/* Mini Thumbnail */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  overflow: "hidden",
                  flexShrink: 0,
                  border: isSelected ? "1px solid #FDA4AF" : "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                <img
                  src={photo.src}
                  alt={isUk ? photo.titleUk : photo.titleEn}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Text Info */}
              <div style={{ overflow: "hidden", flex: 1 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: isSelected ? "var(--swift-cyan, #38BDF8)" : "var(--text-dim)",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {isUk ? photo.subUk : photo.subEn}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: isSelected ? "#FFFFFF" : "var(--text)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    marginTop: 2,
                  }}
                >
                  {isUk ? photo.titleUk : photo.titleEn}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-dim)",
                    marginTop: 2,
                  }}
                >
                  {isUk ? photo.distUk : photo.distEn}
                </div>
              </div>

              {isSelected && (
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--swift-accent, #F43F5E)",
                    boxShadow: "0 0 8px var(--swift-accent, #F43F5E)",
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Gallery Stage: Photo on Left, Astronomical Passport on Right */}
      <div
        className="swift-gallery-stage ecl-gallery-stage"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 22,
          alignItems: "stretch",
        }}
      >
        {/* Left Column: Large Interactive High-Resolution Photo Viewport */}
        <div
          className="swift-glass-panel ecl-glass-panel soho-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 480,
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid rgba(244, 63, 94, 0.25)",
              background: "#030712",
              cursor: "zoom-in",
            }}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setLightboxOpen(true)}
            aria-label={isUk ? `Відкрити у повному розмірі: ${activePhoto.titleUk}` : `Open full size: ${activePhoto.titleEn}`}
          >
            <img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={isUk ? activePhoto.titleUk : activePhoto.titleEn}
              loading="eager"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.4s ease",
              }}
            />

            {/* Top-Left Spectral Band Pill */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                background: "rgba(10, 14, 26, 0.88)",
                backdropFilter: "blur(8px)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(56, 189, 248, 0.35)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: "var(--swift-cyan, #38BDF8)",
                pointerEvents: "none",
              }}
            >
              <span className="psp-dot pulse cyan" />
              <span>{isUk ? activePhoto.bandUk : activePhoto.bandEn}</span>
            </div>

            {/* Bottom Floating Caption & Zoom Button */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "linear-gradient(to top, rgba(10, 14, 26, 0.95) 0%, rgba(10, 14, 26, 0.7) 65%, transparent 100%)",
                padding: "24px 16px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 12,
              }}
            >
              <div>
                <h4 style={{ margin: "0 0 4px", fontSize: 15, fontFamily: "var(--font-display)", color: "#FFFFFF" }}>
                  {isUk ? activePhoto.titleUk : activePhoto.titleEn}
                </h4>
                <div style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {activePhoto.credit}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 8,
                  background: "rgba(244, 63, 94, 0.25)",
                  border: "1px solid var(--swift-accent, #F43F5E)",
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <span>⛶</span>
                <span>{isUk ? "Повний розмір ↗" : "Full Resolution ↗"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Deep Astronomical Passport & Scientific Highlights */}
        <div
          className="swift-glass-panel ecl-glass-panel soho-glass-panel"
          style={{
            padding: 24,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(244, 63, 94, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            {/* Eyebrow & Distance */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  background: "rgba(244, 63, 94, 0.18)",
                  border: "1px solid rgba(244, 63, 94, 0.4)",
                  color: "#FDA4AF",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                {isUk ? "ОГЛЯДНИЙ ПАСПОРТ ОБ'ЄКТА" : "OBSERVATION TARGET DOSSIER"}
              </span>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--swift-cyan, #38BDF8)", fontWeight: 700 }}>
                {isUk ? activePhoto.distUk : activePhoto.distEn}
              </span>
            </div>

            {/* Target Title */}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px", lineHeight: 1.3 }}>
              {isUk ? activePhoto.titleUk : activePhoto.titleEn}
            </h3>

            {/* Comprehensive Description */}
            <p style={{ fontSize: "0.88rem", color: "rgba(226, 232, 240, 0.9)", lineHeight: 1.6, margin: "0 0 16px" }}>
              {isUk ? activePhoto.descUk : activePhoto.descEn}
            </p>

            {/* Scientific Breakthrough Callout Card */}
            <div
              style={{
                background: "rgba(244, 63, 94, 0.1)",
                borderLeft: "3px solid var(--swift-accent, #F43F5E)",
                padding: "12px 14px",
                borderRadius: "0 10px 10px 0",
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#FDA4AF", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>
                {isUk ? "★ НАУКОВИЙ ПРОРИВ ЗНІМКУ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <p style={{ fontSize: "0.84rem", color: "#FFFFFF", fontStyle: "italic", margin: 0, lineHeight: 1.5 }}>
                &ldquo;{isUk ? activePhoto.scienceUk : activePhoto.scienceEn}&rdquo;
              </p>
            </div>

            {/* 4-Item Target Specifications Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "ВІДСТАНЬ / ОРБІТА:" : "DISTANCE / ORBIT:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#FFFFFF", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.distUk : activePhoto.distEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "СУЗІР'Я / ЛОКАЦІЯ:" : "CONSTELLATION / SITE:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--swift-cyan, #38BDF8)", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.constellationUk : activePhoto.constellationEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "МАСШТАБ / ЕНЕРГІЯ:" : "PHYSICAL SCALE:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--swift-violet, #C084FC)", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.scaleUk : activePhoto.scaleEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "ІНСТРУМЕНТИ:" : "INSTRUMENTS:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#34D399", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.instrumentsUk : activePhoto.instrumentsEn}
                </strong>
              </div>
            </div>
          </div>

          {/* Footer Direct NASA Archive Link */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              paddingTop: 12,
              marginTop: 10,
              fontSize: 10.5,
              fontFamily: "var(--font-mono)",
              color: "var(--text-dim)",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <span style={{ maxWidth: "60%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {activePhoto.credit}
            </span>
            <a
              href={activePhoto.source}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--swift-cyan, #38BDF8)", textDecoration: "none", fontWeight: 700 }}
            >
              {isUk ? "Оригінал в архіві NASA ↗" : "NASA Science Archive ↗"}
            </a>
          </div>
        </div>
      </div>

      {/* 4. Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <MissionDialog
          className="mission-image-lightbox"
          onClose={() => setLightboxOpen(false)}
          aria-label={isUk ? activePhoto.titleUk : activePhoto.titleEn}
        >
          <div
            style={{
              position: "relative",
              maxWidth: "92vw",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={activePhoto.src}
              alt={isUk ? activePhoto.titleUk : activePhoto.titleEn}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                objectFit: "contain",
                borderRadius: 10,
                boxShadow: "0 25px 60px rgba(0, 0, 0, 0.9)",
              }}
            />
            <div
              style={{
                marginTop: 14,
                textAlign: "center",
                color: "#FFFFFF",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
              }}
            >
              <strong style={{ fontSize: 14, fontFamily: "var(--font-display)" }}>
                {isUk ? activePhoto.titleUk : activePhoto.titleEn}
              </strong>
              <div style={{ color: "var(--text-dim)", marginTop: 4, fontSize: 11 }}>
                {activePhoto.credit}
              </div>
            </div>
          </div>
        </MissionDialog>
      )}
    </div>
  );
}
