import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";

const getGalleryItems = (isUk) => [
  {
    id: "pluto",
    category: "pluto",
    image: "/newhorizons/images/pluto.jpg",
    thumb: "/newhorizons/images/pluto.jpg",
    title: isUk ? "Серце Плутона: Рівнина Супутника" : "Pluto's Heart: Sputnik Planitia",
    instrument: "LORRI / Ralph MVIC",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Знаменита глобальна кольорова мозаїка Плутона, отримана під час історичного зближення на відстані 12 500 км. Чітко видно велетенський льодовик у формі серця (Tombaugh Regio), активні конвекційні полігони азотного льоду та темні височини плями Ктулху вздовж екватора."
      : "Iconic high-resolution global true-color mosaic of Pluto taken at 12,500 km closest approach. It reveals the heart-shaped Tombaugh Regio, actively turning nitrogen-ice polygon convection cells in Sputnik Planitia, and equatorial tholin-rich highlands of Cthulhu Macula.",
    resolution: "400 м/піксель",
    distance: "12,500 км",
  },
  {
    id: "charon",
    category: "pluto",
    image: "/newhorizons/images/charon.jpg",
    thumb: "/newhorizons/images/charon.jpg",
    title: isUk ? "Харон: Каньйони Сереніті та Мордор" : "Charon: Serenity Chasma & Mordor",
    instrument: "LORRI / Ralph MVIC",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Найбільший супутник Плутона здивував вчених драматичним тектонічним розломом Serenity Chasma глибиною до 9 км (у чотири рази глибшим за Великий Каньйон), рівнинами Вулкана та характерною червонувато-бурою полярною шапкою Mordor Macula з осілих толінів."
      : "Pluto’s giant moon captured in stunning detail. Displays the dramatic Serenity Chasma tectonic canyon system plunging up to 9 km deep (4× deeper than the Grand Canyon), Vulcan Planitia plains, and the striking reddish-brown Mordor Macula tholin deposit.",
    resolution: "830 м/піксель",
    distance: "29,000 км",
  },
  {
    id: "haze",
    category: "pluto",
    image: "/newhorizons/images/pluto_haze.jpg",
    thumb: "/newhorizons/images/pluto_haze.jpg",
    title: isUk ? "Блакитний атмосферний серпанок" : "Pluto's Atmospheric Blue Haze",
    instrument: "Ralph MVIC / Alice UV",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Знімок Плутона у контровому світлі Сонця через 15 хвилин після максимального зближення. Сонячні промені підсвічують понад 20 окремих дискретних шарів фотохімічного серпанку, що підіймаються на висоту понад 200 км і розсіюють синє світло подібно до земного неба."
      : "Backlit crescent of Pluto captured 15 minutes after closest approach as New Horizons looked back toward the Sun. Unveils more than 20 distinct, horizontal photochemical haze layers stretching over 200 km high, scattering sunlight with a distinctive pale blue tint.",
    resolution: "1.1 км/піксель",
    distance: "16,650 км",
  },
  {
    id: "sputnik-hd",
    category: "pluto",
    image: "/newhorizons/images/sputnik_planitia_hd.jpg",
    thumb: "/newhorizons/images/sputnik_planitia_hd.jpg",
    title: isUk ? "Тектоніка та лід рівнини Супутника" : "Tectonics & Glaciers of Sputnik Planitia",
    instrument: "LORRI Boresight",
    date: isUk ? "14 липня 2015" : "July 14, 2015",
    year: "2015",
    credit: "NASA / Johns Hopkins APL / SwRI",
    desc: isUk
      ? "Макро-деталізація кордону між азотними льодовиками та скелястими водяно-крижаними масивами гір Тенцинга й Гілларі. Гладкі блоки азоту повільно циркулюють під впливом внутрішнього тепла Плутона, ховаючи під собою сліди кратерів."
      : "High-resolution swath along the margin between nitrogen glaciers and soaring water-ice massifs of Tenzing and Hillary Montes. Massive polygonal slabs continuously overturn via buoyant heat convection, wiping away crater scars every few hundred thousand years.",
    resolution: "77 м/піксель",
    distance: "12,500 км",
  },
  {
    id: "spacecraft",
    category: "craft",
    image: "/newhorizons/images/spacecraft.jpg",
    thumb: "/newhorizons/images/spacecraft.jpg",
    title: isUk ? "Зонд у чистому ангарі KSC перед пуском" : "New Horizons in Cleanroom at KSC",
    instrument: "Kennedy Space Center Payload Ops",
    date: isUk ? "4 листопада 2005" : "November 4, 2005",
    year: "2005",
    credit: "NASA / KSC / Kim Shiflett",
    desc: isUk
      ? "Фінальна підготовка New Horizons у висотному монтажному корпусі космічного центру імені Кеннеді у Флориді. Видно велику 2.1-метрову параболічну антену високого підсилення, золотисту термоізоляційну ковдру з майлару та монтований ядерний РІТЕГ генератор."
      : "Final processing of New Horizons inside the Spacecraft Assembly and Encapsulation Facility at Kennedy Space Center, Florida. Prominently showing the 2.1-meter high-gain antenna dish, gold multilayer insulation, and nuclear GPHS-RTG power unit.",
    resolution: "Лабораторне фото",
    distance: "Земля (Флорида)",
  },
  {
    id: "probe-render",
    category: "craft",
    image: "/newhorizons/images/newhorizons_probe.jpg",
    thumb: "/newhorizons/images/newhorizons_probe.jpg",
    title: isUk ? "New Horizons у далекому поясі Койпера" : "New Horizons in the Outer Kuiper Belt",
    instrument: "NASA Scientific Visualization Studio",
    date: isUk ? "2019 / 2026" : "2019 / 2026",
    year: "2026",
    credit: "NASA / JHU-APL / SVS",
    desc: isUk
      ? "Художня візуалізація космічного апарата на міжзоряному рубежі за орбітами Плутона та Аррокота. Зонд пронизує первинний пиловий диск поясу Койпера на швидкості 13.78 км/с, спрямовуючи радіопромінь антени точно на Землю."
      : "Scientific rendering of the spacecraft navigating the frozen reaches beyond Pluto and Arrokoth at 58 AU. Hurtling along a hyperbolic escape trajectory at 13.78 km/s relative to the Sun, targeting its high-gain antenna back to Earth's DSN.",
    resolution: "Телеметрична 3D-модель",
    distance: "> 58 AU (8.7 млрд км)",
  },
];

export default function NewHorizonsPhotoGallery() {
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
    <div className="nh-wrap">
      {/* Section Header */}
      <div className="nh-section-head">
        <div className="nh-badge nh-badge-gold" style={{ marginBottom: 14 }}>
          <span className="nh-dot pulse gold" />
          <span>{isUk ? "ФОТОГАЛЕРЕЯ МІСІЇ // ЗНІМКИ LORRI ТА RALPH" : "MISSION PHOTO GALLERY // LORRI & RALPH"}</span>
        </div>
        <h2 className="nh-section-title">
          {isUk ? "Портрети далеких світів:" : "Portraits of Distant Worlds:"} <br />
          <span className="nh-glow-text" style={{ color: "var(--nh-accent)" }}>
            {isUk ? "Архів знімків New Horizons" : "New Horizons Imagery Archive"}
          </span>
        </h2>
        <p className="nh-section-sub">
          {isUk
            ? "Найчіткіші та найважливіші історичні кадри, зроблені оптичним телескопом LORRI, мультиспектральним комплексом Ralph та камерами підтримки польоту з 2005 по 2026 роки."
            : "The sharpest and most consequential imagery captured by the LORRI reflector telescope, Ralph multi-spectral imager, and mission support teams from launch to the outer Kuiper Belt."}
        </p>

        {/* Filter Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
          <button
            type="button"
            className={activeFilter === "all" ? "nh-btn-primary" : "nh-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("all"); setPhotoIndex(null); }}
          >
            {isUk ? "Всі фотографії (6)" : "All Images (6)"}
          </button>
          <button
            type="button"
            className={activeFilter === "pluto" ? "nh-btn-primary" : "nh-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("pluto"); setPhotoIndex(null); }}
          >
            {isUk ? "Плутон та Харон (4)" : "Pluto & Charon (4)"}
          </button>
          <button
            type="button"
            className={activeFilter === "craft" ? "nh-btn-primary" : "nh-btn-secondary"}
            style={{ padding: "8px 16px", fontSize: 12 }}
            onClick={() => { setActiveFilter("craft"); setPhotoIndex(null); }}
          >
            {isUk ? "Апарат та пуск (2)" : "Spacecraft & Launch (2)"}
          </button>
        </div>
      </div>

      {/* Grid of Photo Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {filteredItems.map((photo, index) => (
          <article
            key={photo.id}
            className="iconic-img-card nh-glass-panel"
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
              <span className="tag" style={{ background: "rgba(18, 20, 42, 0.85)", border: "1px solid var(--border)", color: "var(--nh-accent)" }}>
                {photo.year} • {photo.instrument}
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
                    color: "var(--teal)",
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
                  <span className="nh-badge" style={{ padding: "3px 8px" }}>{currentPhoto.year}</span>
                  <span style={{ color: "var(--teal)", fontWeight: 700 }}>{currentPhoto.instrument}</span>
                </div>

                <h3>{currentPhoto.title}</h3>
                <div className="d">{currentPhoto.date}</div>

                <p>{currentPhoto.desc}</p>

                <div className="photo-modal-specs">
                  <div className="photo-modal-spec-item">
                    <span className="k">{isUk ? "Роздільність" : "Resolution"}</span>
                    <span className="v" style={{ color: "var(--nh-accent)" }}>{currentPhoto.resolution}</span>
                  </div>
                  <div className="photo-modal-spec-item">
                    <span className="k">{isUk ? "Дистанція" : "Distance"}</span>
                    <span className="v" style={{ color: "var(--teal)" }}>{currentPhoto.distance}</span>
                  </div>
                </div>
              </div>

              <div className="photo-modal-credit">
                <span>{currentPhoto.credit}</span>
                <a
                  href={currentPhoto.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nh-btn-secondary"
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
