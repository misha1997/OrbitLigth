import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";

const getGalleryItems = (isUk) => [
  {
    id: "corona",
    category: "mission",
    image: "/parker/images/parker_corona_hd.jpg",
    thumb: "/parker/images/parker_corona_hd.jpg",
    title: isUk ? "Зонд Parker занурюється у сонячну корону" : "Parker Plunging into the Solar Corona",
    instrument: "WISPR / SWEAP / FIELDS",
    date: isUk ? "28 квітня 2021" : "April 28, 2021",
    year: "2021",
    credit: "NASA / Johns Hopkins APL / Steve Gribben",
    desc: isUk
      ? "Художня візуалізація першого в історії прориву крізь критичну поверхню Альфвена на відстані 18.8 радіусів Сонця. Апарат увійшов у намагнічену корону із температурами понад 1 000 000 °C, де сонячний вітер ще не відірвався від гравітації зірки."
      : "Visual representation of humankind's first direct transit beneath the Alfvén critical surface at 18.8 solar radii. The probe immersed directly into the million-degree magnetized corona where solar wind plasma remains magnetically bound to the Sun.",
    detail: "18.8 R☉ (13.0M km)",
    tag: isUk ? "ПРОРИВ В АТМОСФЕРУ СОНЦЯ" : "TOUCHING THE SUN",
  },
  {
    id: "heat-shield",
    category: "tech",
    image: "/parker/images/heat_shield.jpg",
    thumb: "/parker/images/heat_shield.jpg",
    title: isUk ? "Монтаж 11.4-см теплового щита TPS" : "11.4 cm TPS Heat Shield Installation",
    instrument: "Thermal Protection System (TPS)",
    date: isUk ? "21 вересня 2017" : "September 21, 2017",
    year: "2017",
    credit: "NASA / Johns Hopkins APL / Ed Whitman",
    desc: isUk
      ? "Інженери APL та NASA закріплюють 2.4-метровий вуглецево-композитний теплозахисний щит (TPS) вагою лише 73 кг. Щит складається з армованої вуглецевої піни між шарами композиту та витримує нагрівання до 1370 °C, підтримуючи за собою температуру +30 °C."
      : "APL and NASA technicians mount the 2.4-meter carbon-composite Thermal Protection System (TPS) weighing only 73 kg. Built from 11.4 cm thick carbon foam core sandwiched between carbon-carbon sheets, withstanding 1,370 °C while avionics stay at +30 °C.",
    detail: "1,370 °C → +30 °C",
    tag: isUk ? "ТЕРМОЗАХИСТ" : "THERMAL SHIELD",
  },
  {
    id: "launch",
    category: "launch",
    image: "/parker/images/launch.jpg",
    thumb: "/parker/images/launch.jpg",
    title: isUk ? "Нічний старт ракети Delta IV Heavy" : "Delta IV Heavy Night Liftoff",
    instrument: "ULA Delta IV Heavy + Star 48BV",
    date: isUk ? "12 серпня 2018" : "August 12, 2018",
    year: "2018",
    credit: "NASA / Bill Ingalls",
    desc: isUk
      ? "Величний нічний запуск надважкої триблочної ракети Delta IV Heavy зі стартового комплексу 37 на мисі Канаверал. Завдяки третьому твердопаливному ступеню Star 48BV зонд отримав колосальну характеристичну енергію C3 = 154 км²/с² для прямих прольотів до Венери."
      : "Dramatic nighttime launch of the massive triple-core Delta IV Heavy from Space Launch Complex 37 at Cape Canaveral. Assisted by a Star 48BV solid upper stage, Parker achieved unprecedented C3 escape energy of 154 km²/s² directly toward Venus.",
    detail: "C3 = 154 км²/с²",
    tag: isUk ? "СТАРТ МІСІЇ" : "LAUNCH MILESTONE",
  },
  {
    id: "encapsulation",
    category: "tech",
    image: "/parker/images/encapsulation.jpg",
    thumb: "/parker/images/encapsulation.jpg",
    title: isUk ? "Інкапсуляція зонда в головний обтічник" : "Payload Fairing Encapsulation",
    instrument: "Astrotech Space Operations Facility",
    date: isUk ? "17 липня 2018" : "July 17, 2018",
    year: "2018",
    credit: "NASA / Johns Hopkins APL",
    desc: isUk
      ? "Космічний апарат Parker Solar Probe закривають усередину захисного аеродинамічного обтічника ракети-носія перед транспортуванням на стартовий майданчик. На передньому плані видно білу керамічну поверхню теплового щита TPS з оксиду алюмінію."
      : "Parker Solar Probe enclosed within the aerodynamic composite payload fairing at the Astrotech facility in Titusville before pad transport. The pristine white alumina ceramic facecoat of the TPS heat shield is clearly visible.",
    detail: "Чиста кімната KSC",
    tag: isUk ? "ПІДГОТОВКА ДО СТАРТУ" : "INTEGRATION",
  },
  {
    id: "antenna",
    category: "tech",
    image: "/parker/images/antenna_deployment.jpg",
    thumb: "/parker/images/antenna_deployment.jpg",
    title: isUk ? "Розгортання антени зв'язку високого підсилення" : "High-Gain Antenna Articulation Tests",
    instrument: "HGA Ka/X-Band Deep Space Dish",
    date: isUk ? "15 листопада 2017" : "November 15, 2017",
    year: "2017",
    credit: "Johns Hopkins University Applied Physics Laboratory",
    desc: isUk
      ? "Випробування механізму повороту параболічної антени високого підсилення у вібраційному корпусі APL. Антена автоматично ховається за тепловий екран під час перигелію і повертається до Землі після виходу із сонячного пекла для скидання терабайтів даних."
      : "Articulation and vibration testing of the steerable high-gain reflector antenna dish at the APL acoustic facility. The antenna retracts behind the shadow of the heat shield during blistering perihelion and re-points to Earth during cool cruise.",
    detail: "Канал зв'язку Ka/X",
    tag: isUk ? "РАДІОЗВ'ЯЗОК DSN" : "DSN TELECOMM",
  },
  {
    id: "lift-mate",
    category: "launch",
    image: "/parker/images/lift_and_mate.jpg",
    thumb: "/parker/images/lift_and_mate.jpg",
    title: isUk ? "Стикування зі ступенем Star 48BV" : "Mating with Star 48BV Solid Motor",
    instrument: "Payload Processing Facility",
    date: isUk ? "25 червня 2018" : "June 25, 2018",
    year: "2018",
    credit: "NASA / Johns Hopkins APL",
    desc: isUk
      ? "Підйом та прецизійне стикування зонда з розгінним твердопаливним блоком Star 48BV. Цей ступінь забезпечив додаткову дельту швидкості, необхідну для подолання орбітального моменту обертання Землі й спрямування апарата у внутрішню Сонячну систему."
      : "Precision crane lift and mechanical mating of Parker Solar Probe atop the Star 48BV solid motor. This stage delivered the decisive delta-v required to strip away Earth's 30 km/s orbital momentum and fling the probe toward the Sun.",
    detail: "Delta-V Boost",
    tag: isUk ? "РОЗГІННИЙ БЛОК" : "ROCKET MATING",
  },
];

export default function ParkerPhotoGallery() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const items = getGalleryItems(isUk);

  const [activeFilter, setActiveFilter] = useState("all");
  const [photoIndex, setPhotoIndex] = useState(null);

  const filteredItems = activeFilter === "all"
    ? items
    : items.filter((item) => item.category === activeFilter);

  const currentPhoto = photoIndex !== null ? filteredItems[photoIndex] : null;

  const changePhoto = useCallback(
    (direction) => {
      setPhotoIndex((prev) => {
        if (prev === null) return null;
        const count = filteredItems.length;
        return (prev + direction + count) % count;
      });
    },
    [filteredItems.length]
  );

  useEffect(() => {
    if (photoIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPhotoIndex(null);
      else if (e.key === "ArrowLeft") changePhoto(-1);
      else if (e.key === "ArrowRight") changePhoto(1);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [photoIndex, changePhoto]);

  return (
    <div className="psp-wrap">
      {/* Section Header */}
      <div className="psp-section-head">
        <div className="psp-badge psp-badge-accent" style={{ marginBottom: 14 }}>
          <span className="psp-dot pulse accent" />
          <span>{isUk ? "ФОТОГАЛЕРЕЯ МІСІЇ // ХРОНІКА ВІД ЗЕМЛІ ДО СОНЦЯ" : "MISSION PHOTO GALLERY // EARTH TO THE SUN"}</span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "Хроніка дотику до Сонця:" : "Chronicles of Touching the Sun:"} <br />
          <span style={{ color: "var(--psp-accent)" }}>
            {isUk ? "Фотоархів Parker Solar Probe" : "Parker Solar Probe Photo Archive"}
          </span>
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "Офіційні знімки NASA та лабораторії APL: від виготовлення унікального 11.4-сантиметрового щита TPS та нічного запуску Delta IV Heavy до роботизованого занурення в корону Сонця."
            : "Official NASA and JHU-APL photographic archives: documenting the crafting of the revolutionary 11.4 cm TPS heat shield, Delta IV Heavy night launch, and direct immersion into the solar corona."}
        </p>

        {/* Filter Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
          <button
            type="button"
            className={activeFilter === "all" ? "psp-btn-primary" : "psp-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("all"); setPhotoIndex(null); }}
          >
            {isUk ? "Всі фотографії (6)" : "All Images (6)"}
          </button>
          <button
            type="button"
            className={activeFilter === "mission" ? "psp-btn-primary" : "psp-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("mission"); setPhotoIndex(null); }}
          >
            {isUk ? "Корона та місія" : "Corona & Flight"}
          </button>
          <button
            type="button"
            className={activeFilter === "tech" ? "psp-btn-primary" : "psp-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("tech"); setPhotoIndex(null); }}
          >
            {isUk ? "Технології та щит (3)" : "Technology & Shield (3)"}
          </button>
          <button
            type="button"
            className={activeFilter === "launch" ? "psp-btn-primary" : "psp-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("launch"); setPhotoIndex(null); }}
          >
            {isUk ? "Пуск та ракета (2)" : "Launch & Rocket (2)"}
          </button>
        </div>
      </div>

      {/* Grid of Photo Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {filteredItems.map((photo, index) => (
          <article
            key={photo.id}
            className="iconic-img-card psp-card"
            style={{ display: "flex", flexDirection: "column", overflow: "hidden", margin: 0 }}
          >
            <button
              type="button"
              className="photo"
              onClick={() => setPhotoIndex(index)}
              style={{
                border: "none",
                padding: 0,
                width: "100%",
                height: 240,
                backgroundImage: `url(${photo.thumb})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                cursor: "zoom-in",
                position: "relative",
                display: "block",
              }}
              aria-label={isUk ? `Збільшити: ${photo.title}` : `Enlarge: ${photo.title}`}
            >
              <span className="tag" style={{ background: "rgba(18, 20, 42, 0.85)", border: "1px solid var(--border)", color: "var(--psp-accent)" }}>
                {photo.year} • {photo.tag}
              </span>
            </button>
            <div className="body" style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <h4 style={{ margin: "0 0 8px", fontSize: 16, color: "var(--text)" }}>{photo.title}</h4>
                <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: "var(--text-dim)" }}>
                  {photo.desc}
                </p>
              </div>
              <div style={{ marginTop: 14, paddingTop: 10, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                <span>{photo.date}</span>
                <button
                  type="button"
                  onClick={() => setPhotoIndex(index)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--psp-accent)",
                    cursor: "pointer",
                    fontSize: 11,
                    fontFamily: "var(--font-mono)",
                    padding: 0,
                  }}
                >
                  {isUk ? "Збільшити ⛶" : "Enlarge ⛶"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Cinema-Grade 2-Column Photo Modal / Lightbox */}
      {currentPhoto && (
        <div
          className="photo-modal"
          onClick={() => setPhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
        >
          <div className="photo-modal-inner" onClick={(e) => e.stopPropagation()}>
            {/* Left: Expansive Image Viewer with Navigation */}
            <div className="photo-modal-img">
              <img src={currentPhoto.image} alt={currentPhoto.title} />

              <span className="photo-modal-counter">
                {photoIndex + 1} / {filteredItems.length}
              </span>

              <button
                type="button"
                className="photo-modal-close"
                onClick={() => setPhotoIndex(null)}
                aria-label={isUk ? "Закрити" : "Close"}
              >
                ✕
              </button>

              <button
                type="button"
                className="photo-modal-nav prev"
                onClick={() => changePhoto(-1)}
                aria-label={isUk ? "Попереднє фото" : "Previous photo"}
              >
                ‹
              </button>

              <button
                type="button"
                className="photo-modal-nav next"
                onClick={() => changePhoto(1)}
                aria-label={isUk ? "Наступне фото" : "Next photo"}
              >
                ›
              </button>
            </div>

            {/* Right: Technical Dossier & Description */}
            <div className="photo-modal-info">
              <div>
                <div className="cat">
                  <span className="psp-badge" style={{ padding: "3px 8px" }}>{currentPhoto.year}</span>
                  <span style={{ color: "var(--psp-accent)", fontWeight: 700 }}>{currentPhoto.tag}</span>
                </div>

                <h3>{currentPhoto.title}</h3>
                <div className="d">{currentPhoto.date}</div>

                <p>{currentPhoto.desc}</p>

                <div className="photo-modal-specs">
                  <div className="photo-modal-spec-item">
                    <span className="k">{isUk ? "Прилад / Комплекс" : "Instrument"}</span>
                    <span className="v" style={{ color: "var(--psp-accent)" }}>{currentPhoto.instrument}</span>
                  </div>
                  <div className="photo-modal-spec-item">
                    <span className="k">{isUk ? "Параметр" : "Key Metric"}</span>
                    <span className="v" style={{ color: "var(--gold)" }}>{currentPhoto.detail}</span>
                  </div>
                </div>
              </div>

              <div className="photo-modal-credit">
                <span>{currentPhoto.credit}</span>
                <a
                  href={currentPhoto.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="psp-btn-secondary"
                  style={{ padding: "6px 14px", fontSize: 11, textDecoration: "none" }}
                >
                  {isUk ? "Оригінал ↗" : "Full Res ↗"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
