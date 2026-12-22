// Voyager page: original OrbitLight hero with floating trajectory diagram,
// live distance cards, DSN status, timeline, comparison table, RTG power,
// Golden Record, interactive spacecraft anatomy, and flight explorer.
import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import { useApi } from "../hooks/useApi";
import { getMissionEphemeris } from "../lib/api";
import MissionPageNav from "../components/missions/MissionPageNav";
import MissionFlight from "../components/missions/MissionFlight";
import { MissionGuide, MissionGuideGallery, MissionGuideSources, MissionDataLinks } from "../components/missions/MissionFieldGuide";
import MissionNews from "../components/missions/MissionNews";
import SectionHead from "../components/primitives/SectionHead";
import FeatureRow from "../components/primitives/FeatureRow";
import OrbitMap from "../components/voyager/OrbitMap";
import DsnNow from "../components/voyager/DsnNow";
import VoyagerAnatomy from "../components/voyager/VoyagerAnatomy";
import "../styles/mission-design.css";
import "../styles/voyager.css";

const AU_KM = 149597870.7;
const SEC_PER_YEAR = 365.25 * 86400;

function VoyagerCards({ t, uk, ephemerides }) {
  const locale = uk ? "uk-UA" : "en-GB";
  const fmt = (value, digits = 1) => value.toLocaleString(locale, { maximumFractionDigits: digits });
  const v1 = ephemerides.voyager1?.data;
  const v2 = ephemerides.voyager2?.data;
  const loading = Boolean(ephemerides.voyager1?.loading || ephemerides.voyager2?.loading);
  const error = Boolean(ephemerides.voyager1?.error || ephemerides.voyager2?.error);
  const available = Boolean(v1?.available && v2?.available);

  if (!available) {
    return (
      <div id="voyager-cards">
        <p role="status">{t(loading ? "voyager.dataLoading" : "voyager.dataUnavailable")}</p>
      </div>
    );
  }

  const au1 = v1.distance_center_km / AU_KM;
  const au2 = v2.distance_center_km / AU_KM;
  const lh1 = Number.isFinite(v1.light_time_seconds) ? fmt(v1.light_time_seconds / 3600, 1) : null;
  const lh2 = Number.isFinite(v2.light_time_seconds) ? fmt(v2.light_time_seconds / 3600, 1) : null;
  const auYr1 = Number.isFinite(v1.speed_center_kms) ? fmt((v1.speed_center_kms * SEC_PER_YEAR) / AU_KM, 1) : null;
  const auYr2 = Number.isFinite(v2.speed_center_kms) ? fmt((v2.speed_center_kms * SEC_PER_YEAR) / AU_KM, 1) : null;

  const cards = [
    { k: t("voyager.cards.v1"), val: fmt(au1, 1), unit: t("common.units.ao"), foot: lh1 != null ? t("voyager.cards.lightHours", { n: lh1 }) : "—" },
    { k: t("voyager.cards.v2"), val: fmt(au2, 1), unit: t("common.units.ao"), foot: lh2 != null ? t("voyager.cards.lightHours", { n: lh2 }) : "—" },
    { k: t("voyager.cards.speedV1"), val: Number.isFinite(v1.speed_center_kms) ? fmt(v1.speed_center_kms, 1) : "—", unit: t("common.units.km_s"), foot: auYr1 != null ? t("voyager.cards.auPerYear", { n: auYr1 }) : "—" },
    { k: t("voyager.cards.speedV2"), val: Number.isFinite(v2.speed_center_kms) ? fmt(v2.speed_center_kms, 1) : "—", unit: t("common.units.km_s"), foot: auYr2 != null ? t("voyager.cards.auPerYear", { n: auYr2 }) : "—" },
  ];

  return (
    <>
      <div className="grid cols-4" id="voyager-cards">
        {cards.map((c, i) => (
          <div className="card" key={i}>
            <div className="k">{c.k}</div>
            <div className="v">{c.val}{c.unit && <span className="unit">{c.unit}</span>}</div>
            <div className="foot">{c.foot}</div>
          </div>
        ))}
      </div>
      {(v1.stale || v2.stale || error) && (
        <p className="mission-editorial-note">{t("missionDetail.ui.live.stale")}</p>
      )}
    </>
  );
}

function CompareTable({ t }) {
  const rows = [
    { p: t("voyager.row.launch"), a: t("voyager.row.launchV1"), b: t("voyager.row.launchV2") },
    { p: t("voyager.row.helio"), a: "25.08.2012", b: "05.11.2018" },
    { p: t("voyager.row.planets"), a: t("voyager.row.planetsV1"), b: t("voyager.row.planetsV2") },
    { p: t("voyager.row.dir"), a: t("voyager.row.north"), b: t("voyager.row.south") },
  ];
  return (
    <table className="data">
      <thead>
        <tr>
          <th>{t("voyager.compare.col")}</th>
          <th>{t("voyager.compare.v1")}</th>
          <th>{t("voyager.compare.v2")}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td>{r.p}</td>
            <td className="hl">{r.a}</td>
            <td className="hl2">{r.b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Voyager() {
  const { t, i18n } = useTranslation();
  const uk = i18n.language === "uk";
  useSeo();
  const voyager1 = useApi(() => getMissionEphemeris("voyager1"), { interval: 3600000 });
  const voyager2 = useApi(() => getMissionEphemeris("voyager2"), { interval: 3600000 });
  const ephemerides = { voyager1, voyager2 };

  return (
    <div className="active-mission mission-page voyager-page" style={{ "--active-mission-accent": "#e8b94d", "--psp-accent": "#e8b94d" }}>
      <section className="hero" id="hero">
        <div className="wrap hero-grid" style={{ marginBottom: 20 }}>
          <div>
            <div className="eyebrow">{t("voyager.hero.eyebrow")}</div>
            <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t("voyager.hero.title") }} />
            <p className="hero-sub">{t("voyager.hero.sub")}</p>
            <div className="hero-actions">
              <a href="#timeline" className="btn primary">{t("voyager.hero.timeline")}</a>
              <a href="#compare" className="btn ghost">{t("voyager.hero.compare")}</a>
              <a href="#instruments" className="btn ghost">{uk ? "Будова апарата" : "Spacecraft"}</a>
            </div>
          </div>
          <div className="orbit-wrap">
            <OrbitMap ephemerides={ephemerides} />
          </div>
        </div>
        <div className="wrap" style={{ marginTop: 8 }}>
          <div className="voyager-hero-legend">
            <div className="legend-row"><span className="legend-swatch" style={{ background: "var(--gold)" }} /> {t("voyager.legend.v1")}</div>
            <div className="legend-row"><span className="legend-swatch" style={{ background: "var(--teal)" }} /> {t("voyager.legend.v2")}</div>
            <div className="legend-row"><span className="legend-swatch" style={{ background: "var(--coral)", opacity: 0.6 }} /> {t("voyager.legend.helio")}</div>
          </div>
        </div>
      </section>

      <MissionPageNav mission="voyager" />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t("voyager.s1.eyebrow")} title={t("voyager.s1.title")} />
          <VoyagerCards t={t} uk={uk} ephemerides={ephemerides} />
        </div>
      </section>

      <DsnNow />

      <VoyagerAnatomy />

      <section className="section" id="timeline">
        <div className="wrap">
          <SectionHead eyebrow={t("voyager.s2.eyebrow")} title={t("voyager.s2.title")} />
          <FeatureRow tag={t("voyager.tl.t1_tag")} title={t("voyager.tl.t1_title")} num={t("voyager.tl.t1_num")}>{t("voyager.tl.t1_body")}</FeatureRow>
          <FeatureRow tag={t("voyager.tl.t2_tag")} title={t("voyager.tl.t2_title")} num={t("voyager.tl.t2_num")}>{t("voyager.tl.t2_body")}</FeatureRow>
          <FeatureRow tag={t("voyager.tl.t3_tag")} title={t("voyager.tl.t3_title")} num={t("voyager.tl.t3_num")}>{t("voyager.tl.t3_body")}</FeatureRow>
          <FeatureRow tag={t("voyager.tl.t4_tag")} title={t("voyager.tl.t4_title")} num={t("voyager.tl.t4_num")}>{t("voyager.tl.t4_body")}</FeatureRow>
          <FeatureRow tag={t("voyager.tl.t5_tag")} title={t("voyager.tl.t5_title")} num={t("voyager.tl.t5_num")}>{t("voyager.tl.t5_body")}</FeatureRow>
          <FeatureRow tag={t("voyager.tl.t6_tag")} title={t("voyager.tl.t6_title")} num={t("voyager.tl.t6_num")}>{t("voyager.tl.t6_body")}</FeatureRow>
          <FeatureRow
            tag="18.11.2026"
            title={uk ? "Voyager 1 за одну світлову добу від Землі" : "Voyager 1 reaches one light-day from Earth"}
            num={uk ? "24 год сигналу" : "24 h light time"}
          >
            {uk ? "Радіосигнал долає цю відстань за 24 години в один бік." : "A radio signal takes 24 hours to travel that distance one way."}
          </FeatureRow>
        </div>
      </section>

      <section className="section" id="compare">
        <div className="wrap">
          <SectionHead eyebrow={t("voyager.s3.eyebrow")} title={t("voyager.s3.title")} />
          <CompareTable t={t} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t("voyager.s4.eyebrow")} title={t("voyager.s4.title")} />
          <div className="grid cols-2">
            <div className="card">
              <div className="k">{t("voyager.rtg.v1")}</div>
              <div className="foot" style={{ marginTop: 12 }}>{t("voyager.rtg.v1Body")}</div>
            </div>
            <div className="card">
              <div className="k">{t("voyager.rtg.v2")}</div>
              <div className="foot" style={{ marginTop: 12 }}>{t("voyager.rtg.v2Body")}</div>
            </div>
          </div>
          <p className="mission-editorial-note">
            {t("voyager.powerNote")}{" "}
            <a
              className="section-link"
              href="https://science.nasa.gov/blogs/voyager/2025/03/05/nasa-turns-off-2-voyager-science-instruments-to-extend-mission/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("voyager.powerSource")} ↗
            </a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t("voyager.s5.eyebrow")} title={t("voyager.s5.title")} />
          <FeatureRow tag={t("voyager.gold.tag")} title={t("voyager.gold.title")} num={t("voyager.gold.num")}>
            {t("voyager.gold.body")}
          </FeatureRow>
        </div>
      </section>

      <MissionFlight mission="voyager" ephemerides={ephemerides} />
      <MissionGuide mission="voyager" />
      <MissionGuideGallery mission="voyager" />
      <MissionDataLinks mission="voyager" />
      <MissionNews mission="voyager" />
      <MissionGuideSources mission="voyager" />
    </div>
  );
}
