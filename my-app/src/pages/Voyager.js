import { useTranslation } from "react-i18next";
import { useSeo } from "../hooks/useSeo";
import { useApi } from "../hooks/useApi";
import { getMissionEphemeris } from "../lib/api";
import MissionTimeline from "../components/missions/MissionTimeline";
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

function VoyagerCards({ t, uk, ephemerides }) {
  const locale = uk ? "uk-UA" : "en-GB";
  const format = (value, maxDigits = 2) => value.toLocaleString(locale, { maximumFractionDigits: maxDigits });
  const probes = [
    { key: "voyager1", name: "Voyager 1", cls: "is-v1", dir: t("voyager.row.north"), ephem: ephemerides.voyager1 },
    { key: "voyager2", name: "Voyager 2", cls: "is-v2", dir: t("voyager.row.south"), ephem: ephemerides.voyager2 },
  ];

  return (
    <div className="voyager-live-grid" id="voyager-cards">
      {probes.map(({ key, name, cls, dir, ephem: { data, error, loading } }) => (
        <article className={`card voyager-probe-card ${cls}`} key={key}>
          <div className="voyager-probe-head">
            <h3>{name}</h3>
            <span className="voyager-probe-dir">{dir}</span>
          </div>
          {data?.available ? (
            <>
              <div className="v">
                {format(data.distance_center_km / AU_KM)} <span className="unit">{t("common.units.ao")}</span>
              </div>
              <div className="voyager-probe-metrics">
                <div>
                  <span>{uk ? "Відстань від Сонця" : "Distance from Sun"}</span>
                  <strong>{format(data.distance_center_km / 1e9, 2)} {uk ? "млрд км" : "B km"}</strong>
                </div>
                <div>
                  <span>{uk ? "Швидкість" : "Heliocentric speed"}</span>
                  <strong>{format(data.speed_center_kms, 2)} {t("common.units.km_s")}</strong>
                </div>
                {Number.isFinite(data.light_time_seconds) && (
                  <div>
                    <span>{uk ? "Сигнал в один бік" : "One-way light time"}</span>
                    <strong>{format(data.light_time_seconds / 3600, 2)} {uk ? "год" : "h"}</strong>
                  </div>
                )}
                {Number.isFinite(data.light_time_seconds) && (
                  <div>
                    <span>{uk ? "Команда + відповідь" : "Round-trip signal"}</span>
                    <strong>{format((data.light_time_seconds * 2) / 3600, 1)} {uk ? "год" : "h"}</strong>
                  </div>
                )}
              </div>
              <p className="mission-orbit-note">
                <time dateTime={new Date(data.as_of * 1000).toISOString()}>
                  {new Date(data.as_of * 1000).toLocaleString(locale, { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" })} UTC
                </time>
                {(data.stale || error) && ` · ${t("missionDetail.ui.live.stale")}`}
              </p>
            </>
          ) : (
            <p role="status">{t(loading ? "voyager.dataLoading" : "voyager.dataUnavailable")}</p>
          )}
        </article>
      ))}
    </div>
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
    <div className="active-mission mission-page voyager-page" style={{ "--active-mission-accent": "#4FD1C5", "--psp-accent": "#4FD1C5" }}>
      <section className="hero mission-hero voyager-hero" id="hero">
        <div className="psp-wrap">
          <div className="voyager-hero-grid">
            <div>
              <div className="mission-section-badge">{t("voyager.hero.eyebrow")}</div>
              <h1 className="mission-hero-title voyager-hero-title" dangerouslySetInnerHTML={{ __html: t("voyager.hero.title") }} />
              <p className="mission-hero-description">{t("voyager.hero.sub")}</p>
              <div className="mission-hero-actions">
                <a href="#instruments" className="mission-btn-primary">
                  {uk ? "Будова апарата ↓" : "Spacecraft anatomy ↓"}
                </a>
                <a href="#timeline" className="mission-btn-secondary">{t("voyager.hero.timeline")}</a>
                <a href="#compare" className="mission-btn-secondary">{t("voyager.hero.compare")}</a>
              </div>
            </div>
            <div className="voyager-hero-orbit">
              <OrbitMap ephemerides={ephemerides} />
            </div>
          </div>

          <div className="voyager-hero-legend">
            <div className="legend-row">
              <span className="legend-swatch" style={{ background: "var(--gold)" }} /> {t("voyager.legend.v1")}
            </div>
            <div className="legend-row">
              <span className="legend-swatch" style={{ background: "var(--teal)" }} /> {t("voyager.legend.v2")}
            </div>
            <div className="legend-row">
              <span className="legend-swatch" style={{ background: "var(--coral)", opacity: 0.7 }} /> {t("voyager.legend.helio")}
            </div>
          </div>
        </div>
      </section>

      <MissionPageNav mission="voyager" />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="NASA JPL Horizons" title={uk ? "Де зараз апарати" : "Where the probes are now"} />
          <VoyagerCards t={t} uk={uk} ephemerides={ephemerides} />
        </div>
      </section>

      <DsnNow />

      <VoyagerAnatomy />

      <MissionFlight mission="voyager" ephemerides={ephemerides} />

      <MissionTimeline
        eyebrow={t("voyager.s2.eyebrow")}
        title={t("voyager.s2.title")}
        events={[
          ...["t1", "t2", "t3", "t4", "t5", "t6"].map((key) => ({
            id: key,
            displayDate: t(`voyager.tl.${key}_tag`),
            title: t(`voyager.tl.${key}_title`),
            description: t(`voyager.tl.${key}_body`),
            year: t(`voyager.tl.${key}_num`),
          })),
          {
            id: "light-day",
            date: "2026-11-18",
            displayDate: "18.11.2026",
            title: uk ? "Voyager 1 за одну світлову добу від Землі" : "Voyager 1 reaches one light-day from Earth",
            description: uk ? "Радіосигнал долає цю відстань за 24 години в один бік." : "A radio signal takes 24 hours to travel that distance one way.",
          },
        ]}
      />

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

      <MissionGuide mission="voyager" />
      <MissionGuideGallery mission="voyager" />
      <MissionDataLinks mission="voyager" />
      <MissionNews mission="voyager" />
      <MissionGuideSources mission="voyager" />
    </div>
  );
}
