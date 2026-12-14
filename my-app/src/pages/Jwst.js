import MissionGallery from "../components/missions/MissionGallery";
import MissionSectionHeader from "../components/missions/MissionSectionHeader";
import "../styles/mission-design.css";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionAnatomySection, MissionGuide, MissionChronology, MissionGuideSources, MissionDataLinks } from "../components/missions/MissionFieldGuide";
import MissionNews from "../components/missions/MissionNews";
// James Webb Space Telescope page — same structure as Hubble.js (hero with
// live 3D preview, mission stats, MAST image gallery filtered to JWST,
// instrument cards, fun facts). See Hubble.js's header comment for the
// shared patterns this mirrors.
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import "../styles/telescope3d.css"; // For .tele3d-hero-* (hero 3D preview + loading placeholder)
import SectionHead from "../components/primitives/SectionHead";
import FeatureRow from "../components/primitives/FeatureRow";
import { useApi } from "../hooks/useApi";
import { getMastHubbleJwst } from "../lib/api";
import RecentlyObservedJwst from "../components/jwst/RecentlyObservedJwst";

const JwstHeroPreview = lazy(() => import("./JwstHeroPreview"));
const JwstFullscreen = lazy(() => import("./JwstFullscreen"));

const INSTR_BODY_STYLE = { fontSize: "1rem", lineHeight: 1.4, color: "var(--text)", marginTop: 8, fontWeight: 400 };
const SCI_VALUE_STYLE = { fontSize: 20 };
const INSTRUMENTS = ["i1", "i2", "i3", "i4"];
const DEPLOYMENT = ["d1", "d2", "d3", "d4"];
const SCIENCE = ["sci1", "sci2", "sci3"];
// All four instruments are active — unlike Hubble's mix of active/retired,
// JWST's design distinguishes them by role/agency, not operational status.
// Curated first-light milestones (July 2022) — separate from the live
// "recent observations" gallery below. Gradient tiles, same treatment as
// Hubble.js originally used before real photos were dropped in; swap in
// /jwst/images/*.jpg the same way once available.
const ICONIC = [
  { key: "ic1", tag: "2022", image: "/jwst/images/carina.jpg" },
  { key: "ic2", tag: "2022", image: "/jwst/images/smacs.jpg" },
  { key: "ic3", tag: "2022", image: "/jwst/images/southern_ring.jpg" },
  { key: "ic4", tag: "2022", image: "/jwst/images/pillars.jpg" },
  { key: "ic5", tag: "2022", image: "/jwst/images/stephans.jpg" },
  { key: "ic6", tag: "2022", image: "/jwst/images/wasp96b.jpg" },
];

export default function Jwst() {
  const { t, i18n } = useTranslation();
  useSeo();
  const [show3D, setShow3D] = useState(false);

  const { data: mastData, loading: mastLoading, error: mastError, refetch: retryPhotos } = useApi(getMastHubbleJwst);
  const photos = ((mastData || []).filter((p) => p.collection === "JWST")).slice(0, 12);

  return (
    <div className="active-mission mission-page" style={{ "--active-mission-accent": "#D9A066", "--psp-accent": "#D9A066" }}>
      <section className="hero mission-hero" id="hero">
        <div className="psp-wrap mission-hero-grid">
          <div style={{ maxWidth: 680 }}>
            <div className="mission-section-badge"><span className="dot live" /> {t("jwst.hero.eyebrow")}</div>
            <h1 className="mission-hero-title" dangerouslySetInnerHTML={{ __html: t("jwst.hero.title") }} />
            <p className="mission-hero-description">{t("jwst.hero.sub")}</p>

            <div className="mission-hero-facts" id="facts" aria-label={t("jwst.s1.title")}>
              {[["launch", t("jwst.card.launchValue")], ["distance", "1.5", true], ["mirror", "6.5", true], ["segments", "18", true], ["sunshield", "21×14", true], ["lifespan", "~20", true]].map(([fact, value, hasUnit]) => (
                <div className="mission-hero-fact" key={fact}>
                  <span className="mission-fact-label">{t(`jwst.card.${fact}`)}</span>
                  <strong className="mission-fact-value">{value}{hasUnit && <> <span>{t(`jwst.card.${fact}Unit`)}</span></>}</strong>
                  <small>{t(`jwst.card.${fact}Foot`)}</small>
                </div>
              ))}
            </div>
            <div className="mission-hero-actions">
              <a href="#gallery" className="mission-btn-primary">{t("jwst.hero.galleryCta")}</a>
              <a href="#flight-path" className="mission-btn-secondary">{i18n.language === "uk" ? "3D-траєкторія" : "3D trajectory"} →</a>
            </div>
          </div>
          <Suspense fallback={<div className="tele3d-hero-placeholder"><span className="tele3d-spinner" /></div>}>
            <JwstHeroPreview onOpenFullscreen={() => setShow3D(true)} />
          </Suspense>
        </div>
      </section>
      <MissionPageNav mission="jwst" />
      <MissionFlight mission="jwst" />

      <section className="section" id="l2" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.l2.eyebrow")} title={t("jwst.l2.title")} />
          <p className="section-sub">{t("jwst.l2.intro")}</p>

          <div className="grid cols-3">
            <div className="card">
              <div className="k">{t("jwst.l2.stability_title")}</div>
              <div className="v" style={SCI_VALUE_STYLE}>{t("jwst.l2.stability_value")}</div>
              <div className="foot">{t("jwst.l2.stability_body")}</div>
            </div>
            <div className="card">
              <div className="k">{t("jwst.l2.servicing_title")}</div>
              <div className="v" style={SCI_VALUE_STYLE}>{t("jwst.l2.servicing_value")}</div>
              <div className="foot">{t("jwst.l2.servicing_body")}</div>
            </div>
            <div className="card">
              <div className="k">{t("jwst.l2.period_title")}</div>
              <div className="v" style={SCI_VALUE_STYLE}>{t("jwst.l2.period_value")}</div>
              <div className="foot">{t("jwst.l2.period_body")}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="deployment" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.deployment.eyebrow")} title={t("jwst.deployment.title")} />
          {DEPLOYMENT.map((d) => (
            <FeatureRow key={d} tag={t(`jwst.deployment.${d}_tag`)} title={t(`jwst.deployment.${d}_title`)} num={t(`jwst.deployment.${d}_num`)}>
              {t(`jwst.deployment.${d}_body`)}
            </FeatureRow>
          ))}
          <p className="section-sub" style={{ marginTop: 14, marginBottom: 0, fontSize: 11 }}>{t("jwst.deployment.note")}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.recentlyObserved.eyebrow", "Останні дані")} title={t("jwst.recentlyObserved.title", "Що нещодавно спостерігав JWST")} />
          <p className="section-sub">{t("jwst.recentlyObserved.sub", "Остання загальнодоступна ціль з архіву MAST.")}</p>
          <RecentlyObservedJwst />
        </div>
      </section>

      <section id="gallery" className="section mission-section">
        <div className="psp-wrap">
          <MissionGallery title={t("jwst.iconic.title")} showDescriptions items={ICONIC.map(item => ({
            id: item.key, src: item.image, date: item.tag,
            title: t(`jwst.iconic.${item.key}_title`), desc: t(`jwst.iconic.${item.key}_body`),
          }))} />
          <div className="mission-gallery-archive">
            <MissionSectionHeader eyebrow={t("jwst.gallery.eyebrow")} title={t("jwst.gallery.title")} description={t("jwst.gallery.sub")} />
            {mastLoading && !mastData && <p className="section-sub">{t("jwst.gallery.loading")}</p>}
            {!mastLoading && photos.length === 0 && <p className="section-sub">{t("jwst.gallery.empty")}</p>}
            {mastError && <button type="button" className="mission-btn-secondary" onClick={retryPhotos}>{t("news.retry")}</button>}
            {photos.length > 0 && <MissionGallery showHeading={false} items={photos.map(photo => ({
              src: photo.jpeg_url, source: photo.jpeg_url, title: photo.target,
              desc: photo.coords, credit: [photo.instrument, photo.date].filter(Boolean).join(" · "),
            }))} labels={{ close: t("jwst.gallery.close"), next: t("jwst.gallery.next"), previous: t("jwst.gallery.prev") }} />}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.science.eyebrow")} title={t("jwst.science.title")} />
          <div className="grid cols-3">
            {SCIENCE.map((s) => (
              <div className="card" key={s}>
                <div className="k">{t(`jwst.science.${s}_title`)}</div>
                <div className="v" style={SCI_VALUE_STYLE}>{t(`jwst.science.${s}_value`)}</div>
                <div className="foot">{t(`jwst.science.${s}_body`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.instruments.eyebrow")} title={t("jwst.instruments.title")} />
          <p className="section-sub">{t("jwst.instruments.sub")}</p>
          <div className="grid cols-4">
            {INSTRUMENTS.map((k) => (
              <div className="card" key={k}>
                <div className="k">{t(`jwst.instruments.${k}_title`)}</div>
                <div className="v" style={INSTR_BODY_STYLE}>{t(`jwst.instruments.${k}_body`)}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="section" id="vs-hubble" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("jwst.vsHubble.eyebrow")} title={t("jwst.vsHubble.title")} />
          <FeatureRow to="hubble" tag={t("jwst.vsHubble.tag")} title={t("jwst.vsHubble.rowTitle")} num={t("jwst.vsHubble.num")}>
            {t("jwst.vsHubble.body")}
          </FeatureRow>
        </div>
      </section>

      <MissionGuide mission="jwst" />

      {show3D && (
        <Suspense fallback={null}>
          <JwstFullscreen onClose={() => setShow3D(false)} />
        </Suspense>
      )}

      <MissionAnatomySection mission="jwst" />
      <MissionChronology mission="jwst" />
      <MissionGuideSources mission="jwst" />
      <MissionDataLinks mission="jwst" />
      <MissionNews mission="jwst" />
    </div>
  );
}
