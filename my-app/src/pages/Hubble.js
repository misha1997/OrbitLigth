import MissionGallery from "../components/missions/MissionGallery";
import MissionSectionHeader from "../components/missions/MissionSectionHeader";
import "../styles/mission-design.css";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionAnatomySection, MissionGuide, MissionChronology, MissionGuideSources, MissionDataLinks } from "../components/missions/MissionFieldGuide";
import MissionNews from "../components/missions/MissionNews";
import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import "../styles/telescope3d.css"; // For .tele3d-hero-* (hero 3D preview + loading placeholder)
import SectionHead from "../components/primitives/SectionHead";
import FeatureRow from "../components/primitives/FeatureRow";
import LocalizedLink from "../components/primitives/LocalizedLink";
import { useApi } from "../hooks/useApi";
import { getMastHubbleJwst } from "../lib/api";
import RecentlyObserved from "../components/hubble/RecentlyObserved";

// three.js/@react-three/fiber/drei are heavy — lazy-load so the base page
// bundle stays light (same reasoning as Iss.js's IssStationHeroPreview).
const HubbleHeroPreview = lazy(() => import("./HubbleHeroPreview"));
const HubbleFullscreen = lazy(() => import("./HubbleFullscreen"));

const INSTR_BODY_STYLE = { fontSize: "1rem", lineHeight: 1.4, color: "var(--text)", marginTop: 8, fontWeight: 400 };
const SCI_VALUE_STYLE = { fontSize: 20 };
const INSTRUMENTS = ["i1", "i2", "i3", "i4", "i5"];
const VS_ROWS = ["launch", "mirror", "location", "band", "cooling", "servicing"];
const SERVICING = ["sm1", "sm2", "sm3", "sm4"];
const SCIENCE = ["sci1", "sci2", "sci3"];
// Install year + operational status — richer than the "what it does" cards
// below; NICMOS is the one instrument that's aboard but no longer used.
const INSTR_STATUS = [
  { key: "wfc3", year: 2009, active: true },
  { key: "acs", year: 2002, active: true },
  { key: "cos", year: 2009, active: true },
  { key: "stis", year: 1997, active: true },
  { key: "nicmos", year: 1997, active: false },
];
// Curated historic milestones — deliberately separate from the live "recent
// observations" gallery below, which can't surface older landmark images.
// Gradient tiles (not real photos), matching the design reference's own
// placeholder treatment.
const ICONIC = [
  { key: "ic1", tag: "1995–2014", image: "/hubble/images/pillars.jpg" },
  { key: "ic2", tag: "1995", image: "/hubble/images/deep_field.jpg" },
  { key: "ic3", tag: "2004", image: "/hubble/images/ultra_deep_field.jpg" },
  { key: "ic4", tag: "2009", image: "/hubble/images/butterfly.jpg" },
  { key: "ic5", tag: "1999", image: "/hubble/images/abell2218.jpg" },
  { key: "ic6", tag: "1994", image: "/hubble/images/jupiter_sl9.jpg" },
];

export default function Hubble() {
  const { t, i18n } = useTranslation();
  useSeo();
  const [show3D, setShow3D] = useState(false);

  const { data: mastData, loading: mastLoading, error: mastError, refetch: retryPhotos } = useApi(getMastHubbleJwst);
  const photos = ((mastData || []).filter((p) => p.collection === "HST")).slice(0, 12);

  return (
    <div className="active-mission mission-page" style={{ "--active-mission-accent": "#E8B94D", "--psp-accent": "#E8B94D" }}>
      <section className="hero mission-hero" id="hero">
        <div className="psp-wrap mission-hero-grid">
          <div style={{ maxWidth: 680 }}>
            <div className="mission-section-badge"><span className="dot live" /> {t("hubble.hero.eyebrow")}</div>
            <h1 className="mission-hero-title" dangerouslySetInnerHTML={{ __html: t("hubble.hero.title") }} />
            <p className="mission-hero-description">{t("hubble.hero.sub")}</p>

            <div className="mission-hero-facts mission-hero-facts--four" id="facts" aria-label={t("hubble.s1.title")}>
              {[["launch", t("hubble.card.launchValue")], ["orbit", "LEO"], ["mirror", "2.4", true], ["observations", "1.6+", true]].map(([fact, value, hasUnit]) => (
                <div className="mission-hero-fact" key={fact}>
                  <span className="mission-fact-label">{t(`hubble.card.${fact}`)}</span>
                  <strong className="mission-fact-value">{value}{hasUnit && <> <span>{t(`hubble.card.${fact}Unit`)}</span></>}</strong>
                  <small>{t(`hubble.card.${fact}Foot`)}</small>
                </div>
              ))}
            </div>
            <div className="mission-hero-actions">
              <a href="#gallery" className="mission-btn-primary">{t("hubble.hero.galleryCta")}</a>
              <a href="#flight-path" className="mission-btn-secondary">{i18n.language === "uk" ? "3D-траєкторія" : "3D trajectory"} →</a>
            </div>
          </div>
          <Suspense fallback={<div className="tele3d-hero-placeholder"><span className="tele3d-spinner" /></div>}>
            <HubbleHeroPreview onOpenFullscreen={() => setShow3D(true)} />
          </Suspense>
        </div>
      </section>
      <MissionPageNav mission="hubble" />
      <MissionFlight mission="hubble" aliases={["orbit"]} />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.recentlyObserved.eyebrow")} title={t("hubble.recentlyObserved.title")} />
          <p className="section-sub">{t("hubble.recentlyObserved.sub")}</p>
          <RecentlyObserved />
        </div>
      </section>

      <section className="section" id="vs-jwst" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.vsJwst.eyebrow")} title={t("hubble.vsJwst.title")} />
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>{t("hubble.vsJwst.param")}</th>
                  <th>{t("hubble.vsJwst.hubbleCol")}</th>
                  <th>{t("hubble.vsJwst.jwstCol")}</th>
                </tr>
              </thead>
              <tbody>
                {VS_ROWS.map((r) => (
                  <tr key={r}>
                    <td>{t(`hubble.vsJwst.${r}_label`)}</td>
                    <td className="mono">{t(`hubble.vsJwst.${r}_hubble`)}</td>
                    <td className="mono">{t(`hubble.vsJwst.${r}_jwst`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-sub" style={{ marginTop: 14, marginBottom: 0 }}>
            {t("hubble.vsJwst.note")} <LocalizedLink to="jwst" className="section-link">{t("hubble.vsJwst.jwstLink")} →</LocalizedLink>
          </p>
        </div>
      </section>

      <section id="gallery" className="section mission-section">
        <div className="psp-wrap">
          <MissionGallery title={t("hubble.iconic.title")} showDescriptions items={ICONIC.map(item => ({
            id: item.key, src: item.image, date: item.tag,
            title: t(`hubble.iconic.${item.key}_title`), desc: t(`hubble.iconic.${item.key}_body`),
          }))} />
          <div className="mission-gallery-archive">
            <MissionSectionHeader eyebrow={t("hubble.gallery.eyebrow")} title={t("hubble.gallery.title")} description={t("hubble.gallery.sub")} />
            {mastLoading && !mastData && <p className="section-sub">{t("hubble.gallery.loading")}</p>}
            {!mastLoading && photos.length === 0 && <p className="section-sub">{t("hubble.gallery.empty")}</p>}
            {mastError && <button type="button" className="mission-btn-secondary" onClick={retryPhotos}>{t("news.retry")}</button>}
            {photos.length > 0 && <MissionGallery showHeading={false} items={photos.map(photo => ({
              src: photo.jpeg_url, source: photo.jpeg_url, title: photo.target,
              desc: photo.coords, credit: [photo.instrument, photo.date].filter(Boolean).join(" · "),
            }))} labels={{ close: t("hubble.gallery.close"), next: t("hubble.gallery.next"), previous: t("hubble.gallery.prev") }} />}
          </div>
        </div>
      </section>

      <section className="section" id="servicing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.servicing.eyebrow")} title={t("hubble.servicing.title")} />
          {SERVICING.map((s) => (
            <FeatureRow key={s} tag={t(`hubble.servicing.${s}_tag`)} title={t(`hubble.servicing.${s}_title`)} num={t(`hubble.servicing.${s}_num`)}>
              {t(`hubble.servicing.${s}_body`)}
            </FeatureRow>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.instruments.eyebrow")} title={t("hubble.instruments.title")} />
          <p className="section-sub">{t("hubble.instruments.sub")}</p>
          <div className="grid cols-3">
            {INSTRUMENTS.map((k) => (
              <div className="card" key={k}>
                <div className="k">{t(`hubble.instruments.${k}_title`)}</div>
                <div className="v" style={INSTR_BODY_STYLE}>{t(`hubble.instruments.${k}_body`)}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: "8px 22px", marginTop: 16 }}>
            {INSTR_STATUS.map((it) => (
              <div className="mission-row" key={it.key}>
                <span
                  className={it.active ? "dot live" : undefined}
                  style={it.active ? undefined : { width: 7, height: 7, borderRadius: "50%", background: "var(--text-dim)", display: "inline-block" }}
                />
                <span className="nm">{t(`hubble.instrStatus.${it.key}`)}</span>
                <span className="ag">{t("hubble.instrStatus.installed", { year: it.year })}</span>
                <span className="yr" />
                <span className={"st" + (it.active ? " active" : " retired")}>
                  {it.active ? t("hubble.instrStatus.active") : t("hubble.instrStatus.retired")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.science.eyebrow")} title={t("hubble.science.title")} />
          <div className="grid cols-3">
            {SCIENCE.map((s) => (
              <div className="card" key={s}>
                <div className="k">{t(`hubble.science.${s}_title`)}</div>
                <div className="v" style={SCI_VALUE_STYLE}>{t(`hubble.science.${s}_value`)}</div>
                <div className="foot">{t(`hubble.science.${s}_body`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="future" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={t("hubble.future.eyebrow")} title={t("hubble.future.title")} />
          <div className="grid cols-2">
            <div className="card" style={{ padding: 22 }}>
              <div className="k">{t("hubble.future.decayTitle")}</div>
              <div style={{ marginTop: 10, fontSize: "13.5px", color: "var(--text-dim)", lineHeight: 1.7 }}>{t("hubble.future.decayBody")}</div>
            </div>
            <div className="card" style={{ padding: 22 }}>
              <div className="k">{t("hubble.future.proposalTitle")}</div>
              <div style={{ marginTop: 10, fontSize: "13.5px", color: "var(--text-dim)", lineHeight: 1.7 }}>{t("hubble.future.proposalBody")}</div>
            </div>
          </div>

          <p className="mission-editorial-note"><a className="section-link" href="https://science.nasa.gov/missions/hubble/nasa-explores-potential-commercial-servicing-for-hubble-telescope/" target="_blank" rel="noopener noreferrer">{t("hubble.future.source")} ↗</a></p>
        </div>
      </section>

      <MissionGuide mission="hubble" />

      {show3D && (
        <Suspense fallback={null}>
          <HubbleFullscreen onClose={() => setShow3D(false)} />
        </Suspense>
      )}

      <MissionAnatomySection mission="hubble" />
      <MissionChronology mission="hubble" />
      <MissionGuideSources mission="hubble" />
      <MissionDataLinks mission="hubble" />
      <MissionNews mission="hubble" />
    </div>
  );
}
