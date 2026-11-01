import { useState } from "react";
import { useTranslation } from "react-i18next";
import LocalizedLink from "../../components/primitives/LocalizedLink";

const SOURCES = [
  {
    id: "fox-2016-ssr",
    code: "NASA-PSP-01",
    org: "Space Science Reviews",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ОГЛЯД МІСІЇ",
    badgeEn: "MISSION ARCHITECTURE",
    titleUk: "The Solar Probe Plus Mission: Перший візит людства до нашої зорі",
    titleEn: "The Solar Probe Plus Mission: Humanity's First Visit to Our Star",
    author: "N. J. Fox, M. C. Velli, S. D. Bale, R. A. Howard, J. C. Kasper, D. J. McComas, et al.",
    year: "2016",
    doi: "10.1007/s11214-015-0211-6",
    url: "https://doi.org/10.1007/s11214-015-0211-6",
    descUk:
      "Офіційна монографія розробників місії: повний інженерний опис теплового екрана TPS, балістичної схеми 7 гравітаційних маневрів біля Венери та наукового корисного навантаження зонда.",
    descEn:
      "Comprehensive peer-reviewed mission blueprint detailing thermal protection mechanics (TPS), 7-Venus gravity-assist orbital design, and scientific investigations.",
  },
  {
    id: "kasper-2021-prl",
    code: "PRL-2021-ALFVEN",
    org: "Physical Review Letters",
    badgeUk: "ВХІД У СОНЯЧНУ КОРОНУ",
    badgeEn: "TOUCHING THE SUN",
    titleUk: "Parker Solar Probe входить у магнітно доміновану сонячну корону",
    titleEn: "Parker Solar Probe Enters the Magnetically Dominated Solar Corona",
    author: "J. C. Kasper, D. L. Klein, P. C. Lichko, J. Huang, C. H. K. Chen, et al.",
    year: "2021",
    doi: "10.1103/PhysRevLett.127.255101",
    url: "https://doi.org/10.1103/PhysRevLett.127.255101",
    descUk:
      "Епохальна стаття про перший в історії перетин точки Альфвена на відстані 18.8 R☉: прямі вимірювання плазми чашею Фарадея SPC, що підтвердили перебування всередині атмосфери Сонця.",
    descEn:
      "Historic publication documenting human crossing of the Alfvén critical surface at 18.8 solar radii via in-situ Solar Probe Cup (SPC) plasma measurements.",
  },
  {
    id: "bale-2019-nature",
    code: "NATURE-FIELDS-01",
    org: "Nature",
    badgeUk: "ВІДКРИТТЯ СВІТЧБЕКІВ",
    badgeEn: "SWITCHBACKS DISCOVERY",
    titleUk: "Структурований повільний сонячний вітер з екваторіальної корональної діри",
    titleEn: "Highly structured slow solar wind emerging from an equatorial coronal hole",
    author: "S. D. Bale, K. K. Badman, J. W. Bonnell, P. R. Harvey, P. Louarn, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1818-7",
    url: "https://doi.org/10.1038/s41586-019-1818-7",
    descUk:
      "Відкриття інструментом FIELDS екстремальних S-подібних розворотів магнітного поля Сонця (switchbacks), які пояснили походження раптових прискорень сонячного вітру.",
    descEn:
      "Discovery of magnetic switchbacks by FIELDS: rapid S-shaped reversals of the solar magnetic field accompanied by violent co-rotational plasma jets.",
  },
  {
    id: "howard-2019-nature",
    code: "NATURE-WISPR-01",
    org: "Nature",
    badgeUk: "3D ОПТИКА СОНЯЧНОГО ВІТРУ",
    badgeEn: "WISPR CORONAL IMAGING",
    titleUk: "Близькі спостереження еволюції сонячного вітру та динамічні корональні структури",
    titleEn: "Near-Sun observations of an evolving solar wind display dynamic coronal features",
    author: "R. A. Howard, A. Vourlidas, V. Bothmer, R. C. Colaninno, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1807-x",
    url: "https://doi.org/10.1038/s41586-019-1807-x",
    descUk:
      "Перші оптичні зображення корональних стримерів зблизька, спостереження зародження безпилової зони та 3D-динаміка корональних викидів маси (CME).",
    descEn:
      "Pioneering optical imaging of coronal streamers, detection of the predicted dust-free sublimation zone, and 3D propagation of coronal mass ejections.",
  },
  {
    id: "mccomas-2019-nature",
    code: "NATURE-ISIS-01",
    org: "Nature",
    badgeUk: "ЕНЕРГІЙНІ ЧАСТИНКИ",
    badgeEn: "ENERGETIC PARTICLES",
    titleUk: "Дослідження середовища сонячних енергійних частинок комплексом ISʘIS",
    titleEn: "Probing the energetic particle environment near the Sun with Parker Solar Probe",
    author: "D. J. McComas, E. R. Christian, C. M. S. Cohen, A. C. Cummings, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1811-1",
    url: "https://doi.org/10.1038/s41586-019-1811-1",
    descUk:
      "Реєстрація ізотопів гелію-3 та високоенергійних іонів, що прискорюються в найнижчих шарах корони під час крихітних сонячних мікроспалахів.",
    descEn:
      "Direct detection of Helium-3 enhancements and energized coronal ions accelerated near the Sun during miniature flare reconnection events.",
  },
  {
    id: "nasa-cdaweb",
    code: "NASA-SPDF-CDA",
    org: "NASA SPDF / CDAWeb",
    badgeUk: "ВІДКРИТИЙ АРХІВ ПЕРВИННИХ ДАНИХ",
    badgeEn: "OPEN SCIENCE ARCHIVE",
    titleUk: "Публічний науковий архів даних Parker Solar Probe (CDAWeb & PDS)",
    titleEn: "Parker Solar Probe Public Science Data Repository (CDAWeb & PDS)",
    author: "NASA Goddard Space Flight Center & Johns Hopkins Applied Physics Laboratory",
    year: "2018–2026",
    doi: "10.48322/2q4k-9n12",
    url: "https://cdaweb.gsfc.nasa.gov/",
    descUk:
      "Офіційне сховище відкритих каліброваних даних NASA: часові ряди напруженості магнітного поля, густини плазми, спектрограми радіохвиль і сирі FITS-знімки WISPR.",
    descEn:
      "NASA's primary open-access calibrated science repository: high-cadence magnetograms, ion velocity distributions, radio power spectra, and calibrated FITS frames.",
  },
];

export default function ParkerSourcesVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [copiedId, setCopiedId] = useState(null);

  const copyDoi = (source) => {
    const text = `${source.author} (${source.year}). "${source.titleEn}". ${source.org}. DOI: https://doi.org/${source.doi}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(source.id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  return (
    <div className="psp-wrap">
      {/* Header */}
      <div className="psp-section-head">
        <div className="psp-badge psp-badge-gold">
          <span className="psp-dot pulse gold" />
          <span>{isUk ? "ВЕРИФІКОВАНА НАУКА // РОЗДІЛ 06" : "PEER-REVIEWED SCIENCE // SECTION 06"}</span>
          <span>•</span>
          <span style={{ color: "var(--psp-accent)" }}>
            {isUk ? "РЕЄСТР АКАДЕМІЧНИХ ДЖЕРЕЛ" : "ACADEMIC CITATION REGISTRY"}
          </span>
        </div>
        <h2 className="psp-section-title">
          {isUk ? "Офіційні наукові джерела" : "Authoritative Scientific Sources"}
        </h2>
        <p className="psp-section-sub">
          {isUk
            ? "Усі розрахунки перигеліїв, показники теплового щита, зафіксовані швидкості та фізичні параметри корони Parker Solar Probe верифіковані на основі відкритих даних NASA, Лабораторії прикладної фізики JHU та рецензованих публікацій у Nature та Physical Review Letters."
            : "All perihelion dynamics, thermal tolerances, speed records, and coronal plasma measurements are rigorously cross-referenced against official NASA repositories, JHU-APL records, and seminal peer-reviewed papers in Nature and PRL."}
        </p>
      </div>

      {/* Trust / Integrity HUD Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
          padding: "18px 24px",
          borderRadius: 16,
          background: "rgba(14, 10, 24, 0.7)",
          border: "1px solid rgba(255, 119, 0, 0.25)",
          marginBottom: 32,
        }}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 24 }}>🛡️</span>
          <div>
            <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }}>
              {isUk ? "Академічна достовірність" : "Peer-Reviewed Integrity"}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)" }}>
              {isUk ? "Публікації Nature, PRL та Space Science Reviews" : "Nature, PRL & Space Sci Rev literature"}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 24 }}>📡</span>
          <div>
            <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }}>
              {isUk ? "Первинні архіви NASA" : "Direct NASA SPDF Archives"}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)" }}>
              {isUk ? "Відкриті дані CDAWeb, PDS та JHU-APL" : "Calibrated CDAWeb, PDS & JHU telemetry"}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 24 }}>🔗</span>
          <div>
            <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }}>
              {isUk ? "Постійні ідентифікатори DOI" : "Persistent DOI Identifiers"}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-dim)" }}>
              {isUk ? "Прямі посилання Crossref & DataCite" : "Direct Crossref & DataCite permalinks"}
            </div>
          </div>
        </div>
      </div>

      {/* Sources 3-Column Grid */}
      <div className="psp-sources-grid">
        {SOURCES.map((s) => (
          <div key={s.id} className="psp-source-card">
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    background: "rgba(255, 119, 0, 0.15)",
                    border: "1px solid rgba(255, 119, 0, 0.35)",
                    color: "var(--psp-accent)",
                  }}
                >
                  {s.org}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {s.code}
                </span>
              </div>

              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)", fontWeight: 700, marginBottom: 6 }}>
                {isUk ? s.badgeUk : s.badgeEn}
              </div>

              <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.35, margin: "0 0 8px", color: "var(--text)" }}>
                {isUk ? s.titleUk : s.titleEn}
              </h4>

              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 10 }}>
                {s.author} ({s.year})
              </div>

              <p style={{ fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 16px" }}>
                {isUk ? s.descUk : s.descEn}
              </p>
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="psp-source-doi"
              >
                <span>DOI:</span>
                <span>{s.doi}</span>
                <span>↗</span>
              </a>

              <button
                type="button"
                className="psp-preset-btn"
                style={{
                  fontSize: 10,
                  padding: "4px 10px",
                  borderColor: copiedId === s.id ? "var(--psp-accent)" : undefined,
                  color: copiedId === s.id ? "var(--psp-accent)" : undefined,
                }}
                onClick={() => copyDoi(s)}
              >
                {copiedId === s.id
                  ? isUk ? "✓ Скопійовано" : "✓ Copied"
                  : isUk ? "Цитувати" : "Cite"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation & Back to Catalog Action */}
      <div
        style={{
          marginTop: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          borderTop: "1px solid var(--border)",
          paddingTop: 28,
        }}
      >
        <LocalizedLink to="missions" className="psp-btn-primary" style={{ textDecoration: "none" }}>
          ← {isUk ? "Повернутися до каталогу місій" : "Back to Missions Catalogue"}
        </LocalizedLink>

        <a
          href="#hero"
          className="psp-btn-secondary"
          style={{ textDecoration: "none" }}
        >
          ↑ {isUk ? "Вгору до огляду Parker Solar Probe" : "Back to Top"}
        </a>
      </div>
    </div>
  );
}
