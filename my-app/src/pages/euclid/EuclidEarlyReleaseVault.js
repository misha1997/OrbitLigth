import { useState } from "react";
import { useTranslation } from "react-i18next";

export const ERO_TARGETS = [
  {
    id: "perseus",
    num: "01",
    nameUk: "Скупчення Галактик Персей (Abell 426)",
    nameEn: "Perseus Galaxy Cluster (Abell 426)",
    imageSrc: "/euclid/images/perseus_esa.jpg",
    thumbSrc: "/euclid/images/perseus_esa.thumb.webp",
    distUk: "240 млн св. років",
    distEn: "240 million ly",
    constellationUk: "Персей",
    constellationEn: "Perseus",
    objectsUk: "1 000 галактик скупчення + 100 000 фонових галактик",
    objectsEn: "1,000 cluster galaxies + 100,000 background galaxies",
    bandInfo: "VIS (550–900 nm) + NISP (Y, J, H)",
    scaleUk: "Ширина поля: ~6 млн світлових років",
    scaleEn: "Field width: ~6 million light-years",
    credit: "ESA / Euclid / Euclid Consortium / NASA · J.-C. Cuillandre (CEA)",
    highlightUk:
      "Революційний панорамний знімок, на якому за один кадр зафіксовано понад 100 000 галактик, що тягнуться на 10 мільярдів років углиб космічного часу. Euclid вперше виявив тьмяні карликові галактики та дифузне внутрішньокластерне зоряне сяйво.",
    highlightEn:
      "A revolutionary wide-field view capturing over 100,000 galaxies stretching across 10 billion years of cosmic time in a single pointing, revealing faint dwarf galaxies and diffuse intra-cluster light.",
    fullDescUk:
      "Скупчення Персей — одна з наймасивніших відомих гравітаційних структур у Всесвіті. Надзвичайна роздільна здатність камери VIS (0.1 кутової секунди) у поєднанні з кріогенним інфрачервоним діапазоном NISP дозволила астрономам дослідити гало темної матерії, що утримує скупчення разом.",
    fullDescEn:
      "The Perseus Cluster is among the most massive gravitationally bound structures known. Euclid's 0.1 arcsec resolution combined with near-infrared imaging mapped the diffuse stellar halo and dark matter potential binding the cluster together.",
  },
  {
    id: "horsehead",
    num: "02",
    nameUk: "Туманність Кінська Голова (Barnard 33)",
    nameEn: "The Horsehead Nebula (Barnard 33)",
    imageSrc: "/euclid/images/horsehead.jpg",
    thumbSrc: "/euclid/images/horsehead.thumb.webp",
    distUk: "1 375 св. років",
    distEn: "1,375 ly",
    constellationUk: "Оріон",
    constellationEn: "Orion",
    objectsUk: "Зоряні колиски, коричневі карлики та планети-вигнанці",
    objectsEn: "Stellar nurseries, brown dwarfs & rogue planets",
    bandInfo: "NISP (Y, J, H Near-IR) + VIS Optical",
    scaleUk: "Розмір стовпа: ~3.5 світлових років",
    scaleEn: "Pillar height: ~3.5 light-years",
    credit: "ESA / Euclid / Euclid Consortium / NASA · NISP & VIS teams",
    highlightUk:
      "Інфрачервоне проникнення NISP крізь товщу пилу виявило безпрецедентну популяцію молодих коричневих карликів та вільних планетних тіл масою з Юпітер, що блукають у космосі.",
    highlightEn:
      "NISP's infrared vision pierced the dense dust curtains to uncover a vast population of young brown dwarfs and free-floating Jupiter-mass rogue planetary candidates.",
    fullDescUk:
      "Знаменита темна туманність у сузір'ї Оріона. Завдяки високій чутливості спектрофотометра NISP щільні газові хмари молекулярного водню стали напівпрозорими, розкривши приховані процеси зореутворення та взаємодію молодих зірок із міжзоряним середовищем.",
    fullDescEn:
      "An iconic dark absorption nebula in Orion. NISP's infrared penetration transformed the dense molecular hydrogen cloud into a luminous nursery, exposing proto-stellar outflows and stellar birth mechanisms.",
  },
  {
    id: "cosmicweb",
    num: "03",
    nameUk: "3D-Модель Космічного Павутиння та Темної Матерії",
    nameEn: "3D Cosmic Web Dark Matter Scaffolding",
    imageSrc: "/euclid/images/cosmicweb.jpg",
    thumbSrc: "/euclid/images/cosmicweb.thumb.webp",
    distUk: "10 млрд св. років",
    distEn: "10 billion ly",
    constellationUk: "Глибоке позагалактичне небо",
    constellationEn: "Deep Extragalactic Sky",
    objectsUk: "Гравітаційні нитки (філаменти) та космічні пустоти (войди)",
    objectsEn: "Gravitational filaments & massive cosmic voids",
    bandInfo: "Космологічна реконструкція (VIS Cosmic Shear)",
    scaleUk: "Охоплення: 14 000+ кв. градусів",
    scaleEn: "Coverage: 14,000+ sq. degrees",
    credit: "ESA / Euclid Consortium / Millennium Cosmological Simulation",
    highlightUk:
      "Тривимірна реконструкція невидимої структури Всесвіту: гігантські нитки темної матерії з'єднують надскупчення галактик, оточуючи велетенські порожнечі діаметром у сотні мільйонів світлових років.",
    highlightEn:
      "3D cosmological reconstruction of the invisible cosmic web: vast dark matter filaments interconnecting galaxy clusters while enclosing hundred-million-light-year voids.",
    fullDescUk:
      "Основне наукове покликання Euclid — реконструювати це космічне павутиння через вимірювання форми 1.5 мільярда галактик. Слабке гравітаційне лінзування дозволяє побудувати точну тривимірну карту густини маси за останні 10 мільярдів років еволюції Всесвіту.",
    fullDescEn:
      "Euclid's prime mission is charting this invisible cosmic scaffolding. By analyzing cosmic shear across 1.5 billion galaxies, Euclid produces 3D tomographic mass maps spanning 10 billion years of cosmic evolution.",
  },
  {
    id: "preview",
    num: "04",
    nameUk: "Космічна Обсерваторія Euclid у Точці L2",
    nameEn: "Euclid Spacecraft Stationed at Sun-Earth L2",
    imageSrc: "/euclid/images/preview.jpg",
    thumbSrc: "/euclid/images/preview.thumb.webp",
    distUk: "1.5 млн км від Землі",
    distEn: "1.5 million km from Earth",
    constellationUk: "Антисонячний напрямок L2",
    constellationEn: "Anti-Solar Sun-Earth L2",
    objectsUk: "1.2-м SiC Телескоп, сонцезахисний екран та модуль SVM",
    objectsEn: "1.2m SiC telescope, sunshield & SVM platform",
    bandInfo: "Світлина космічного апарата на гало-орбіті",
    scaleUk: "Габарити апарата: 4.5 × 3.1 метра",
    scaleEn: "Spacecraft size: 4.5 × 3.1 meters",
    credit: "ESA / ATG medialab / Thales Alenia Space",
    highlightUk:
      "Розміщення в точці Лагранжа L2 гарантує відсутність змін дня і ночі та підтримує стабільну кріогенну температуру дзеркал (-140 °C) завдяки золотистому сонцезахисному екрану.",
    highlightEn:
      "Operating at Sun-Earth L2 ensures 24/7 thermal stability free from day/night cycles, passively chilling the optics down to -140 °C behind a protective gold sunshield.",
    fullDescUk:
      "Апарат масою 2160 кг перебуває на гало-орбіті навколо точки Лагранжа L2 системи Сонце-Земля. Телескоп постійно спрямований у глибокий космос, а сонцезахисний екран надійно блокує випромінювання Сонця, Землі та Місяця.",
    fullDescEn:
      "The 2,160-kg spacecraft sweeps through a halo orbit around Sun-Earth L2, perpetually shielded from solar and terrestrial heat to preserve sub-pixel optical stability.",
  },
];

export default function EuclidEarlyReleaseVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedTargetId, setSelectedTargetId] = useState("perseus");

  const target = ERO_TARGETS.find((t) => t.id === selectedTargetId) || ERO_TARGETS[0];

  return (
    <div className="mission-module ecl-module soho-module">
      {/* 1. Header */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="psp-badge ecl-badge ecl-badge-accent soho-badge-gold">
            <span className="psp-dot pulse ecl-dot cyan" />
            <span>{isUk ? "ГАЛЕРЕЯ ПЕРШИХ ЗНІМКІВ // EARLY RELEASE OBSERVATIONS (ERO)" : "EARLY RELEASE OBSERVATIONS (ERO) // SCIENTIFIC VAULT"}</span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
            ESA & EUCLID CONSORTIUM RELEASES
          </span>
        </div>
        <h2 className="psp-section-title mission-section-title ecl-section-title">
          {isUk ? "Перлини Спостережень: Шедеври Космічного Огляду" : "Landmark First Light Treasures of Euclid"}
        </h2>
        <p className="psp-section-sub mission-section-description ecl-section-desc">
          {isUk
            ? "Офіційні повнорозмірні знімки телескопа Euclid із субпіксельною оптичною чіткістю (VIS) та інфрачервоним проникненням (NISP): від скупчення Персей до пилових колон Оріона."
            : "Official high-resolution imaging from the Euclid Space Telescope combining VIS sub-pixel optical sharpness and NISP infrared penetration from Perseus to the Orion star nurseries."}
        </p>
      </div>

      {/* 2. Target Selector Cards with REAL MINI THUMBNAILS */}
      <div
        className="ecl-ero-nav"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {ERO_TARGETS.map((t) => {
          const isSel = t.id === selectedTargetId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTargetId(t.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isSel ? "rgba(99, 102, 241, 0.22)" : "rgba(10, 14, 26, 0.6)",
                border: isSel ? "1.5px solid var(--ecl-accent, #6366F1)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isSel ? "0 0 20px rgba(99, 102, 241, 0.25)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {/* Photo Thumbnail */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 8,
                  overflow: "hidden",
                  flexShrink: 0,
                  border: isSel ? "1.5px solid var(--ecl-cyan)" : "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                <img
                  src={t.imageSrc}
                  alt={isUk ? t.nameUk : t.nameEn}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>

              <div style={{ overflow: "hidden", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                  <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: isSel ? "var(--ecl-cyan)" : "var(--text-dim)", fontWeight: 700 }}>
                    {t.num}{" // "}{isUk ? t.constellationUk : t.constellationEn}
                  </span>
                  {isSel && <span className="ecl-dot pulse indigo" />}
                </div>
                <strong
                  style={{
                    display: "block",
                    fontSize: 12.5,
                    fontFamily: "var(--font-display)",
                    color: isSel ? "#FFFFFF" : "var(--text)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {isUk ? t.nameUk.split(" (")[0] : t.nameEn.split(" (")[0]}
                </strong>
                <span style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                  {isUk ? t.distUk : t.distEn}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Main 2-Column Photo Inspection Cockpit */}
      <div
        className="ecl-instrument-cockpit"
        style={{
          display: "grid",
          gridTemplateColumns: "1.25fr 0.75fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {/* Left: Large High-Res Photo Viewport with Inspection Controls */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 16,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ position: "relative", width: "100%", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(99, 102, 241, 0.25)" }}>
            <img
              src={target.imageSrc}
              alt={isUk ? target.nameUk : target.nameEn}
              style={{
                width: "100%",
                height: 420,
                objectFit: "cover",
                display: "block",
                filter: "contrast(1.05) brightness(1.02)",
              }}
            />

            {/* Top-Left Spectral Passband Badge */}
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                background: "rgba(10, 14, 26, 0.85)",
                backdropFilter: "blur(8px)",
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid rgba(56, 189, 248, 0.35)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: "var(--ecl-cyan, #38BDF8)",
              }}
            >
              <span className="psp-dot pulse cyan" />
              <span>{target.bandInfo}</span>
            </div>

            {/* Bottom Photo Caption Overlay */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "linear-gradient(to top, rgba(10, 14, 26, 0.95) 0%, rgba(10, 14, 26, 0.6) 70%, transparent 100%)",
                padding: "24px 16px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, color: "#FFFFFF", margin: "0 0 4px" }}>
                  {isUk ? target.nameUk : target.nameEn}
                </h3>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {target.credit}
                </span>
              </div>

              <a
                href={target.imageSrc}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "#FFFFFF",
                  background: "rgba(99, 102, 241, 0.4)",
                  border: "1px solid rgba(99, 102, 241, 0.6)",
                  padding: "6px 12px",
                  borderRadius: 6,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>⛶</span>
                <span>{isUk ? "Повний розмір ↗" : "Full Resolution ↗"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Astronomical Passport & Deep Scientific Dossier */}
        <div
          className="ecl-glass-panel soho-glass-panel"
          style={{
            padding: 22,
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(99, 102, 241, 0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 10,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ecl-accent, #818CF8)",
                  background: "rgba(99, 102, 241, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                }}
              >
                {isUk ? "ОГЛЯДНИЙ ПАСПОРТ ОБ'ЄКТА" : "ASTRONOMICAL PASSPORT"}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan)" }}>
                {isUk ? target.distUk : target.distEn}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px" }}>
              {isUk ? target.nameUk : target.nameEn}
            </h3>

            <p style={{ fontSize: "0.88rem", color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? target.fullDescUk : target.fullDescEn}
            </p>

            {/* Scientific Highlight Banner */}
            <div
              style={{
                background: "rgba(99, 102, 241, 0.1)",
                borderLeft: "3px solid var(--ecl-accent, #6366F1)",
                padding: "12px 14px",
                borderRadius: "0 8px 8px 0",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#A5B4FC", fontWeight: 700, marginBottom: 2 }}>
                {isUk ? "★ НАУКОВИЙ ПРОРИВ ЗНІМКУ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <div style={{ fontSize: "0.82rem", color: "#FFFFFF", fontStyle: "italic", lineHeight: 1.45 }}>
                "{isUk ? target.highlightUk : target.highlightEn}"
              </div>
            </div>

            {/* 4-Item Data Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "ВІДСТАНЬ:" : "DISTANCE:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#FFFFFF" }}>
                  {isUk ? target.distUk : target.distEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "СУЗІР'Я:" : "CONSTELLATION:"}
                </span>
                <strong style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ecl-cyan, #38BDF8)" }}>
                  {isUk ? target.constellationUk : target.constellationEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "МАСШТАБ СТРУКТУРИ:" : "PHYSICAL SCALE:"}
                </span>
                <strong style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ecl-violet, #8B5CF6)" }}>
                  {isUk ? target.scaleUk.split(": ")[1] || target.scaleUk : target.scaleEn.split(": ")[1] || target.scaleEn}
                </strong>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                  {isUk ? "ІНСТРУМЕНТИ:" : "INSTRUMENTS:"}
                </span>
                <strong style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "#34D399" }}>
                  VIS (0.1″) + NISP
                </strong>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid rgba(255, 255, 255, 0.08)", fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            ESA / EUCLID CONSORTIUM · EARLY RELEASE OBSERVATIONS VAULT
          </div>
        </div>
      </div>
    </div>
  );
}
