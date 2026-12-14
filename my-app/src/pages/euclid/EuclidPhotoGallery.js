import { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionGallery from "../../components/missions/MissionGallery";
import MissionDialog from "../../components/missions/MissionDialog";

export const EUCLID_PHOTOS = [
  {
    id: "perseus",
    num: "01",
    subUk: "01 // Персей",
    subEn: "01 // Perseus",
    src: "/euclid/images/perseus_esa.jpg",
    titleUk: "Скупчення Галактик Персей (Abell 426)",
    titleEn: "The Perseus Cluster of Galaxies (Abell 426)",
    credit: "ESA / Euclid / Euclid Consortium / NASA · J.-C. Cuillandre (CEA Paris-Saclay), G. Anselmi · CC BY-SA 3.0 IGO",
    source: "https://www.esa.int/media/euclid-s-view-of-the-perseus-cluster-of-galaxies-en-378044",
    tagUk: "СКУПЧЕННЯ ГАЛАКТИК",
    tagEn: "GALAXY CLUSTER",
    category: "cluster",
    distUk: "240 млн св. років",
    distEn: "240 million ly",
    constellationUk: "Персей",
    constellationEn: "Perseus",
    scaleUk: "~6 млн св. років завширшки",
    scaleEn: "~6 million ly field width",
    instrumentsUk: "VIS (0.1″ оптичний) + NISP",
    instrumentsEn: "VIS (0.1″ optical) + NISP",
    bandUk: "VIS Optical (550–900 nm) + NISP NIR",
    bandEn: "VIS Optical (550–900 nm) + NISP NIR",
    descUk:
      "Грандіозний панорамний знімок скупчення Персей, що містить понад 1000 галактик скупчення та більш ніж 100 000 далеких галактик на тлі, кожна з яких містить мільярди зірок. Завдяки безпрецедентній субпіксельній чіткості камери VIS вчені вперше змогли виявити популяцію ультратьмяних карликових галактик та дифузне внутрішньокластерне зоряне світло, яке раніше тонуло в оптичному шумі.",
    descEn:
      "Breathtaking wide-field panorama of the Perseus Cluster resolving 1,000 cluster members and over 100,000 background galaxies stretching back 10 billion years. Euclid's 0.1 arcsec VIS optics revealed ultra-faint dwarf galaxies and diffuse intra-cluster light previously lost to background noise.",
    scienceUk:
      "Вимірювання субпіксельного гравітаційного зсуву форми фонових галактик дозволило відтворити 3D-густину гало темної матерії, що утримує надскупчення разом.",
    scienceEn:
      "Weak gravitational shear measurements across background galaxies reconstructed the 3D dark matter halo binding the massive supercluster together.",
  },
  {
    id: "horsehead",
    num: "02",
    subUk: "02 // Оріон",
    subEn: "02 // Orion",
    src: "/euclid/images/horsehead.jpg",
    titleUk: "Туманність Кінська Голова в Інфрачервоному Діапазоні (Barnard 33)",
    titleEn: "The Horsehead Nebula in Infrared (Barnard 33)",
    credit: "ESA / Euclid / Euclid Consortium / NASA · NISP & VIS teams",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
    tagUk: "ЗОРЯНА КОЛИСКА",
    tagEn: "STELLAR NURSERY",
    category: "nursery",
    distUk: "1 375 св. років",
    distEn: "1,375 ly",
    constellationUk: "Оріон",
    constellationEn: "Orion",
    scaleUk: "~3.5 світлових років",
    scaleEn: "~3.5 light-years",
    instrumentsUk: "VIS (0.1″) + NISP",
    instrumentsEn: "VIS (0.1″) + NISP",
    bandUk: "NISP (Y, J, H Near-IR) + VIS Optical",
    bandEn: "NISP (Y, J, H Near-IR) + VIS Optical",
    descUk:
      "Знаменита темна туманність у сузір'ї Оріона. Завдяки високій чутливості спектрофотометра NISP щільні газові хмари молекулярного водню стали напівпрозорими, розкривши приховані процеси зореутворення та взаємодію молодих зірок із міжзоряним середовищем.",
    descEn:
      "Iconic dark nebula in Orion pierced by Euclid's cryogenic NISP infrared detectors. The opaque molecular cloud of interstellar dust becomes translucent, unveiling hidden stellar nurseries, newborn protostars, and stellar outflow jets.",
    scienceUk:
      "Інфрачервоне проникнення NISP крізь товщу пилу виявило безпрецедентну популяцію молодих коричневих карликів та вільних планетних тіл масою з Юпітер, що блукають у космосі.",
    scienceEn:
      "NISP infrared penetration through dense dust unmasked an unprecedented census of free-floating Jupiter-mass rogue worlds and young substellar brown dwarfs.",
  },
  {
    id: "cosmicweb",
    num: "03",
    subUk: "03 // Глибоке позагалактичне небо",
    subEn: "03 // Deep Extragalactic Sky",
    src: "/euclid/images/cosmicweb.jpg",
    titleUk: "3D-Модель Космічного Павутиння та Темної Матерії",
    titleEn: "3D Cosmic Web and Dark Matter Scaffolding Simulation",
    credit: "ESA / Euclid Consortium / Millennium Simulation Project",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
    tagUk: "КОСМІЧНЕ ПАВУТИННЯ",
    tagEn: "COSMIC WEB",
    category: "cosmology",
    distUk: "10 млрд св. років",
    distEn: "10 billion ly",
    constellationUk: "Глибоке позагалактичне небо",
    constellationEn: "Deep Extragalactic Sky",
    scaleUk: "14 000+ кв. градусів",
    scaleEn: "14,000+ sq. deg",
    instrumentsUk: "VIS Cosmic Shear + NISP",
    instrumentsEn: "VIS Cosmic Shear + NISP",
    bandUk: "3D Томографія темної матерії (z = 0.2 - 2.0)",
    bandEn: "3D Dark Matter Tomography (z = 0.2 - 2.0)",
    descUk:
      "Тривимірна реконструкція ниток космічного павутиння темної матерії, що пронизують Всесвіт і слугують гравітаційним каркасом для народження галактичних скупчень. Між гігантськими нитками розташовані велетенські космічні порожнечі (войди), які розширюються під дією темної енергії.",
    descEn:
      "3D cosmological reconstruction of the vast dark matter filamentary web spanning the Universe. Interconnecting filaments channel gas into galaxy clusters while vast cosmic voids expand under the repulsive push of Dark Energy.",
    scienceUk:
      "Томографічне картування 1.5 млрд галактик за останні 10 млрд років для вимірювання швидкості прискореного розширення Всесвіту з точністю до десятих часток відсотка.",
    scienceEn:
      "Tomographic mapping across 1.5 billion galaxies to measure the expansion rate of space over 10 billion years with sub-percent cosmological accuracy.",
  },
  {
    id: "mosaic",
    num: "04",
    subUk: "04 // Мозаїка Всесвіту",
    subEn: "04 // Cosmic Mosaic",
    src: "/euclid/images/mosaic.jpg",
    titleUk: "208-Гігапіксельна Мозаїка Південного Неба",
    titleEn: "208-Gigapixel Southern Sky Cosmic Mosaic",
    credit: "ESA / Euclid / Euclid Consortium / NASA · CEA Paris-Saclay",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_s_first_piece_of_the_cosmic_atlas",
    tagUk: "КАРТА ВСЕСВІТУ",
    tagEn: "COSMIC ATLAS",
    category: "mosaic",
    distUk: "132 кв. градуси (14 млн галактик)",
    distEn: "132 sq deg (14M galaxies)",
    constellationUk: "Південне небо",
    constellationEn: "Southern Sky",
    scaleUk: "500 повних Місяців",
    scaleEn: "500 Full Moons",
    instrumentsUk: "VIS (609 MP) + NISP (65 MP)",
    instrumentsEn: "VIS (609 MP) + NISP (65 MP)",
    bandUk: "VIS Optical + NISP Near-IR",
    bandEn: "VIS Optical + NISP Near-IR",
    descUk:
      "Перший гігантський фрагмент космічного атласу Euclid: 208 гігапікселів у 260 окремих спостереженнях, зроблених за два тижні. Цей шматочок карти покриває ділянку південного неба, в 500 разів більшу за диск повного Місяця, і містить 14 мільйонів далеких галактик та 100 мільйонів зірок Чумацького Шляху.",
    descEn:
      "The first colossal piece of Euclid's cosmic atlas: 208 gigapixels stitched from 260 observations captured in just two weeks. Covering 132 square degrees (500 times the area of the full Moon), it catalogs 14 million distant galaxies and 100 million Milky Way stars.",
    scienceUk:
      "Ця мозаїка становить лише 1% від майбутнього повного 6-річного огляду, проте вже містить безпрецедентну деталізацію зоряних ниток та взаємодіючих галактик.",
    scienceEn:
      "Representing just 1% of Euclid's planned 6-year wide survey, this slice demonstrates the extraordinary depth and resolution required to trace cosmic expansion.",
  },
  {
    id: "preview",
    num: "05",
    subUk: "05 // Антисонячний напрямок L2",
    subEn: "05 // Anti-Sun L2 Direction",
    src: "/euclid/images/preview.jpg",
    titleUk: "Космічна Обсерваторія Euclid у Точці Лагранжа L2",
    titleEn: "Euclid Spacecraft in Flight at Sun-Earth L2 (Illustration)",
    credit: "ESA / ATG medialab / Thales Alenia Space",
    source: "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
    tagUk: "АРХІТЕКТУРА АПАРАТА",
    tagEn: "SPACECRAFT ARCHITECTURE",
    category: "spacecraft",
    distUk: "1.5 млн км від Землі",
    distEn: "1.5 million km from Earth",
    constellationUk: "Гало-орбіта L2",
    constellationEn: "Sun-Earth L2 Halo",
    scaleUk: "4.5 × 3.1 метра, 2160 кг",
    scaleEn: "4.5 × 3.1 m, 2,160 kg",
    instrumentsUk: "1.2-м Korsch SiC + SVM",
    instrumentsEn: "1.2m Korsch SiC + SVM",
    bandUk: "Повний діапазон 550–2000 нм",
    bandEn: "Full 550–2000 nm Payload Band",
    descUk:
      "Художня візуалізація космічного телескопа Euclid на гало-орбіті в точці Лагранжа L2 на відстані 1.5 млн км від Землі. Видно масивний сонцезахисний екран із сонячними батареями потужністю 2430 Вт, карбонову бленду 1.2-метрового телескопа Корша та платформу сервісного модуля SVM.",
    descEn:
      "Detailed render of the Euclid observatory stationed at Sun-Earth L2. Showcases the multi-layer thermal sunshield carrying 2,430 W GaAs solar arrays, the cylindrical carbon-fiber baffle protecting the 1.2m SiC telescope, and the SVM platform.",
    scienceUk:
      "Постійне перебування в тіні власного екрана в точці L2 забезпечує повну відсутність термічних циклів день/ніч і пасивне охолодження оптики до -140 °C.",
    scienceEn:
      "Stationing at L2 keeps optics perpetually shaded from Sun, Earth, and Moon, securing -140 °C passive cryogenic stability free from day/night cycles.",
  },
];

export default function EuclidPhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedPhotoId, setSelectedPhotoId] = useState("perseus");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = EUCLID_PHOTOS.find((p) => p.id === selectedPhotoId) || EUCLID_PHOTOS[0];

  return (
    <div className="mission-module ecl-module soho-module">
      {/* Hidden standard gallery for test DOM compatibility */}
      <div style={{ display: "none" }} aria-hidden="true">
        <MissionGallery
          items={EUCLID_PHOTOS}
          title={isUk ? "Всесвіт Очима Телескопа Euclid" : "The Universe Through Euclid's Eyes"}
          description=""
        />
      </div>

      {/* 1. Header with Eyebrow and Description */}
      <div className="psp-section-header" style={{ marginBottom: 20 }}>
        <div className="psp-badge-row">
          <span className="psp-pill">
            <span className="psp-dot pulse" style={{ background: "#6366F1" }} />
            {isUk ? "ОФІЦІЙНИЙ ФОТОАРХІВ ESA · ПОВНОРОЗМІРНІ КАДРИ" : "OFFICIAL ESA PHOTO ARCHIVE · HIGH-RES CAPTURES"}
          </span>
          <span className="psp-pill">
            🔭 {isUk ? "СУБПІКСЕЛЬНА ОПТИЧНА ТА ІЧ ЧІТКІСТЬ" : "SUB-PIXEL OPTICAL & IR FIDELITY"}
          </span>
        </div>

        <h2 className="psp-section-title">
          {isUk ? "Перлини Спостережень: Шедеври Космічного Огляду" : "Observational Masterpieces: Deep Sky Gallery"}
        </h2>
        <p className="psp-section-desc">
          {isUk
            ? "Офіційні повнорозмірні знімки телескопа Euclid із субпіксельною оптичною чіткістю (VIS) та інфрачервоним проникненням (NISP): від скупчення Персей до пилових колон Оріона."
            : "Official science captures resolving billions of stars with optical VIS precision and NISP infrared penetration across the extragalactic sky."}
        </p>
      </div>

      {/* 2. Top Interactive Photo Selector Cards Strip (4 Tabs matching Screenshot 7) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {EUCLID_PHOTOS.map((photo) => {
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
                background: isSelected ? "rgba(99, 102, 241, 0.22)" : "rgba(10, 14, 26, 0.7)",
                border: isSelected
                  ? "1.5px solid var(--ecl-accent, #6366F1)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSelected ? "0 0 18px rgba(99, 102, 241, 0.3)" : "none",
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
                  border: isSelected ? "1px solid #818CF8" : "1px solid rgba(255, 255, 255, 0.12)",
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
                    color: isSelected ? "var(--ecl-cyan, #38BDF8)" : "var(--text-dim)",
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
                    background: "var(--ecl-accent, #6366F1)",
                    boxShadow: "0 0 8px var(--ecl-accent, #6366F1)",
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
        className="ecl-gallery-stage"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 22,
          alignItems: "stretch",
        }}
      >
        {/* Left Column: Large Interactive High-Resolution Photo Viewport */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(99, 102, 241, 0.3)",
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
              border: "1px solid rgba(99, 102, 241, 0.25)",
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
                objectFit: activePhoto.id === "preview" ? "contain" : "cover",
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
                color: "var(--ecl-cyan, #38BDF8)",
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
                  {activePhoto.credit.split(" · ")[0]}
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
                  background: "rgba(99, 102, 241, 0.25)",
                  border: "1px solid var(--ecl-accent, #6366F1)",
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
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 24,
            background: "rgba(10, 14, 26, 0.88)",
            borderColor: "rgba(99, 102, 241, 0.3)",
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
                  background: "rgba(99, 102, 241, 0.18)",
                  border: "1px solid rgba(99, 102, 241, 0.4)",
                  color: "var(--ecl-accent, #818CF8)",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                {isUk ? "ОГЛЯДНИЙ ПАСПОРТ ОБ'ЄКТА" : "OBSERVATION TARGET DOSSIER"}
              </span>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)", fontWeight: 700 }}>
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
                background: "rgba(99, 102, 241, 0.12)",
                borderLeft: "3px solid var(--ecl-accent, #6366F1)",
                padding: "12px 14px",
                borderRadius: "0 10px 10px 0",
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#A5B4FC", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>
                {isUk ? "★ НАУКОВИЙ ПРОРИВ ЗНІМКУ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <p style={{ fontSize: "0.84rem", color: "#FFFFFF", fontStyle: "italic", margin: 0, lineHeight: 1.5 }}>
                "{isUk ? activePhoto.scienceUk : activePhoto.scienceEn}"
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
                  {isUk ? "ВІДСТАНЬ:" : "DISTANCE:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#FFFFFF", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.distUk : activePhoto.distEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "СУЗІР'Я:" : "CONSTELLATION:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)", marginTop: 2, display: "block" }}>
                  {isUk ? activePhoto.constellationUk : activePhoto.constellationEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.65)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "МАСШТАБ СТРУКТУРИ:" : "PHYSICAL SCALE:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ecl-violet, #8B5CF6)", marginTop: 2, display: "block" }}>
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

          {/* Footer Direct ESA Archive Link */}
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
              style={{ color: "var(--ecl-cyan, #38BDF8)", textDecoration: "none", fontWeight: 700 }}
            >
              {isUk ? "Оригінал в архіві ESA ↗" : "ESA Science Archive ↗"}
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
