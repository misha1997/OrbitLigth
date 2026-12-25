import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import SectionHead from "../components/primitives/SectionHead";
import LocalizedLink from "../components/primitives/LocalizedLink";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import MissionGallery from "../components/missions/MissionGallery";
import MissionBibliography, { missionSourceFromLink } from "../components/missions/MissionBibliography";
import MissionNews from "../components/missions/MissionNews";
import { MissionGuide, MissionChronology, MissionDataLinks } from "../components/missions/MissionFieldGuide";
import RomanAnatomy from "../components/roman/RomanAnatomy";
import "../styles/mission-design.css";
import "../styles/telescope3d.css";
import "../styles/mission-editorial.css";
import "../styles/roman.css";

const RomanHeroPreview = lazy(() => import("./RomanHeroPreview"));
const RomanFullscreen = lazy(() => import("./RomanFullscreen"));

const CORONAGRAPH_SOURCE = "https://science.nasa.gov/blogs/roman/2026/12/22/nasas-roman-coronagraph-achieves-key-goal/";
const L2_ARRIVAL_SOURCE = "https://science.nasa.gov/blogs/roman/2026/12/11/nasas-roman-completes-orbital-insertion-burn-arrives-at-l2/";
const FIRST_IMAGES_RELEASE = "https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/";
const FIRST_IMAGES_PORTAL = "https://science.nasa.gov/mission/roman-space-telescope/first-images/";
const COMMISSIONING_SOURCE = "https://science.nasa.gov/blogs/roman/2026/10/22/nasas-roman-space-telescope-enters-final-commissioning-phase/";

const UPDATES = [
  { key: "coronagraph", date: "2026-12-22", url: CORONAGRAPH_SOURCE, latest: true },
  { key: "l2Arrival", date: "2026-12-08", url: L2_ARRIVAL_SOURCE },
  { key: "firstImages", date: "2026-12-07", url: FIRST_IMAGES_RELEASE },
  { key: "commissioning", date: "2026-10-22", url: COMMISSIONING_SOURCE },
];

const FIRST_IMAGE_ITEMS = [
  {
    id: "first-milky-way",
    category: "first",
    src: "/roman/images/first_milky_way.jpg",
    date: "2026-12-07",
    credit: "NASA / STScI / Caltech-IPAC",
    source: FIRST_IMAGES_PORTAL,
    titleUk: "Ядро Чумацького Шляху (10-гігапіксельна мозаїка)",
    titleEn: "Milky Way Core (10-Gigapixel Mosaic)",
    descUk: "Мозаїка з 28 полів зору WFI фіксує близько 300 мільйонів зір крізь щільні пилові хмари поблизу центру нашої Галактики.",
    descEn: "A 28-field WFI mosaic resolving roughly 300 million stars through dense interstellar dust toward the center of our galaxy.",
  },
  {
    id: "first-orion",
    category: "first",
    src: "/roman/images/first_orion.jpg",
    date: "2026-12-07",
    credit: "NASA / STScI / Caltech-IPAC",
    source: FIRST_IMAGES_PORTAL,
    titleUk: "Туманність Оріона (M42)",
    titleEn: "Orion Nebula (M42)",
    descUk: "Інфрачервона панорама з восьми полів зору розкриває молоді зорі, протопланетні диски й пилові структури в найближчих «зоряних яслах».",
    descEn: "An eight-field infrared panorama peeling back cosmic dust to reveal newborn stars and planet-forming regions.",
  },
  {
    id: "first-fornax-a",
    category: "first",
    src: "/roman/images/first_fornax_a.jpg",
    date: "2026-12-07",
    credit: "NASA / STScI / Caltech-IPAC",
    source: FIRST_IMAGES_PORTAL,
    titleUk: "Галактика Піч A (Fornax A)",
    titleEn: "Ghostly Galaxy Fornax A",
    descUk: "Один кадр WFI охоплює гігантську еліптичну галактику й примарні зоряні оболонки, утворені давніми злиттями галактик.",
    descEn: "A single WFI frame capturing the giant elliptical galaxy and faint stellar shells sculpted by ancient galactic mergers.",
  },
  {
    id: "first-abell-3128",
    category: "first",
    src: "/roman/images/first_abell_3128.jpg",
    date: "2026-12-07",
    credit: "NASA / STScI / Caltech-IPAC",
    source: FIRST_IMAGES_PORTAL,
    titleUk: "Скупчення галактик Abell 3128",
    titleEn: "Abell 3128 Galaxy Cluster",
    descUk: "Глибоке поле на відстані ~800 млн світлових років демонструє масштаб, у якому Roman картографуватиме розподіл темної матерії.",
    descEn: "A deep-field view roughly 800 million light-years away showcasing how Roman will map dark matter through weak lensing.",
  },
  {
    id: "first-coronagraph",
    category: "first",
    src: "/roman/images/first_coronagraph.jpg",
    date: "2026-12-22",
    credit: "NASA / JPL-Caltech",
    source: CORONAGRAPH_SOURCE,
    titleUk: "Коронограф CGI: пригнічення світла >10 млн×",
    titleEn: "Coronagraph CGI: >10 Million× Starlight Suppression",
    descUk: "Калібрування адаптивних дзеркал на Бета Кіля та перевірка на зорі 11 Малої Ведмедиці перевершили ключову технологічну мету коронографа.",
    descEn: "Deformable-mirror calibration on Beta Carinae and verification on 11 Ursae Minoris exceeded the Coronagraph’s baseline threshold.",
  },
];

const BUILD_PHOTOS = [
  { key: "ic1", image: "mirror.jpg" },
  { key: "ic3", image: "full_stack.jpg" },
  { key: "ic6", image: "pad.jpg" },
];

const SOURCES = [
  ["NASA · Roman Mission Portal", "https://science.nasa.gov/mission/roman-space-telescope/"],
  ["NASA · Roman First Images (Dec 7, 2026)", FIRST_IMAGES_PORTAL],
  ["NASA · Coronagraph achieves key goal (Dec 22, 2026)", CORONAGRAPH_SOURCE],
  ["NASA · Arrival at Sun–Earth L2 (Dec 11, 2026)", L2_ARRIVAL_SOURCE],
  ["NASA · Commissioning", COMMISSIONING_SOURCE],
  ["NASA · Core Community Surveys", "https://science.nasa.gov/mission/roman-space-telescope/core-community-surveys/"],
  ["NASA · Observatory technical details", "https://science.nasa.gov/mission/roman-space-telescope/observatory-technical/"],
];

export default function Roman() {
  const { t, i18n } = useTranslation();
  const uk = i18n.language === "uk";
  useSeo();
  const [show3D, setShow3D] = useState(false);
  const [showReplay, setShowReplay] = useState(false);
  const surveys = t("roman.surveys.items", { returnObjects: true });

  const galleryItems = [
    ...FIRST_IMAGE_ITEMS,
    ...BUILD_PHOTOS.map((item) => ({
      id: item.key,
      category: "build",
      src: `/roman/images/${item.image}`,
      date: t(`roman.iconic.${item.key}_tag`),
      credit: "NASA",
      title: t(`roman.iconic.${item.key}_title`),
      desc: t(`roman.iconic.${item.key}_body`),
    })),
  ];

  const galleryCategories = [
    { id: "first", label: uk ? "Перші знімки · грудень 2026" : "First images · Dec 2026" },
    { id: "build", label: uk ? "Складання і запуск · 2025–2026" : "Build & launch · 2025–2026" },
  ];

  return (
    <div className="active-mission mission-page roman-page" style={{ "--active-mission-accent": "#e8b94d", "--psp-accent": "#e8b94d" }}>
      <section className="hero" id="hero">
        <div className="wrap hero-grid">
          <div style={{ maxWidth: 640 }}>
            <div className="eyebrow">{t("roman.hero.eyebrow")}</div>
            <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t("roman.hero.title") }} />
            <p className="hero-sub">{t("roman.hero.sub")}</p>
            <div className="hero-actions">
              <a href="#status" className="btn primary">{t("roman.status.cta")}</a>
              <a href="#science" className="btn ghost">{t("roman.surveys.cta")}</a>
              <a href="#instruments" className="btn ghost">{uk ? "Будова апарата" : "Spacecraft"}</a>
            </div>
          </div>
          <Suspense fallback={<div className="tele3d-hero-placeholder"><span className="tele3d-spinner" /></div>}>
            <RomanHeroPreview onOpenFullscreen={() => setShow3D(true)} />
          </Suspense>
        </div>
      </section>

      <MissionPageNav mission="roman" />

      <section className="section" id="facts">
        <div className="wrap">
          <SectionHead eyebrow={t("roman.s1.eyebrow")} title={t("roman.s1.title")} />
          <div className="grid cols-4">
            {[["mirror", "2.4"], ["fov", "100"], ["distance", "1.5"], ["lifespan", "5"]].map(([key, value]) => (
              <div className="card" key={key}>
                <div className="k">{t(`roman.card.${key}`)}</div>
                <div className="v">{value}<span className="unit">{t(`roman.card.${key}Unit`)}</span></div>
                <p className="foot">{t(`roman.card.${key}Foot`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="status">
        <div className="wrap">
          <SectionHead eyebrow={t("roman.status.eyebrow")} title={t("roman.status.title")} sub={t("roman.status.sub")} />
          <p className="mission-editorial-note">
            <time dateTime="2026-12-22">{t("roman.status.updated")}</time>
          </p>
          <div className="roman-status-grid">
            {UPDATES.map(({ key, date, url, latest }) => (
              <article className={`card roman-status-card${latest ? " is-latest" : ""}`} key={key}>
                <time className="k" dateTime={date}>{t(`roman.status.${key}.date`)}</time>
                <h3>{t(`roman.status.${key}.title`)}</h3>
                <p>{t(`roman.status.${key}.body`)}</p>
                <a href={url} className="section-link" target="_blank" rel="noopener noreferrer">
                  {t("roman.status.source")} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RomanAnatomy onOpen3D={() => setShow3D(true)} />

      <section className="section" id="science">
        <div className="wrap">
          <SectionHead eyebrow={t("roman.science.eyebrow")} title={t("roman.surveys.title")} sub={t("roman.surveys.intro")} />
          <div className="grid cols-3">
            {surveys.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p className="mission-editorial-highlight">{item.method}</p>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mission-editorial-note">
            {t("roman.surveys.note")}{" "}
            <a className="section-link" href={SOURCES[5][1]} target="_blank" rel="noopener noreferrer">NASA ↗</a>
          </p>
        </div>
      </section>

      <MissionFlight mission="roman" aliases={["orbit"]} />

      <section id="gallery" className="section">
        <div className="wrap">
          <MissionGallery
            title={t("roman.iconic.title")}
            categories={galleryCategories}
            showDescriptions
            items={galleryItems}
          />
          <p className="mission-editorial-note">{t("roman.iconic.note")} · {t("roman.iconic.credit")}</p>
        </div>
      </section>

      <section className="section" id="launch">
        <div className="wrap">
          <details className="mission-editorial-disclosure card" onToggle={(event) => setShowReplay(event.currentTarget.open)}>
            <summary>{t("roman.launch.title")} · {t("roman.launch.dateValue")}</summary>
            <p>{t("roman.launch.sub")}</p>
            <p className="mission-editorial-note">{t("roman.launch.note")}</p>
            {showReplay && (
              <div className="video-embed-16x9">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/bDjpzqRFllY"
                  title={t("roman.launch.title")}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            )}
            <a className="section-link" href="https://science.nasa.gov/mission/roman-space-telescope/roman-launch/" target="_blank" rel="noopener noreferrer">
              NASA · {t("roman.launch.eyebrow")} ↗
            </a>
          </details>
        </div>
      </section>

      <MissionGuide mission="roman" />
      <MissionChronology mission="roman" />
      <MissionDataLinks mission="roman" />
      <MissionNews mission="roman" />
      <MissionBibliography
        title={t("missionDetail.ui.sources")}
        sources={SOURCES.map(([label, url]) => ({ ...missionSourceFromLink(label, url), linkLabel: label }))}
        footer={<LocalizedLink to="hubble" className="btn ghost">{t("roman.vsHubble.hubbleLink")} →</LocalizedLink>}
      />
      {show3D && <Suspense fallback={null}><RomanFullscreen onClose={() => setShow3D(false)} /></Suspense>}
    </div>
  );
}
