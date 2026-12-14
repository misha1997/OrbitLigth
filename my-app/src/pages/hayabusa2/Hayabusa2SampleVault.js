import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const FINDINGS = [
  {
    id: "amino",
    titleUk: "Понад 20 типів амінокислот",
    titleEn: "Over 20 Distinct Amino Acids",
    formula: "NH₂–CH₂–COOH (glycine)",
    importanceUk: "У зразках знайдено амінокислоти. Їхній склад допомагає досліджувати абіотичну хімію вуглецевих астероїдів.",
    importanceEn: "The amino acids in the samples provide evidence for studying abiotic chemistry on carbonaceous asteroids."
  },
  {
    id: "uracil",
    titleUk: "Урацил (Азотиста основа РНК)",
    titleEn: "Uracil (RNA Nitrogenous Base)",
    formula: "C₄H₄N₂O₂ (Піримідинова основа)",
    importanceUk: "Урацил виявили безпосередньо в доставлених зразках. Це показує, що одна з основ РНК може бути присутня в позаземному матеріалі.",
    importanceEn: "Uracil was detected directly in returned samples, showing that an RNA nucleobase can occur in extraterrestrial material."
  },
  {
    id: "water",
    titleUk: "Ізотопи первинної води (D/H)",
    titleEn: "Primordial Water Isotopes (D/H)",
    formula: "H₂O в решітці філосилікатів",
    importanceUk: "Водневі ізотопи й водовмісні мінерали допомагають відтворити взаємодію породи з водою в материнському тілі Рюґу.",
    importanceEn: "Hydrogen isotopes and hydrated minerals constrain water–rock interactions in Ryugu’s parent body."
  },
  {
    id: "presolar",
    titleUk: "Досонячні реліктові зерна",
    titleEn: "Presolar Stardust Nanograins",
    formula: "SiC, Графіт, Наноалмази",
    importanceUk: "Мікроскопічні кристали карбіду кремнію, викувані в атмосферах червоних гігантів і вибухах наднових ще до народження нашої Сонячної системи 4.6 млрд років тому.",
    importanceEn: "Microscopic silicon carbide stardust forged in asymptotic giant branch stars and supernovae predating the Sun."
  }
];

export default function Hayabusa2SampleVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedId, setSelectedId] = useState("amino");
  const active = FINDINGS.find((f) => f.id === selectedId) || FINDINGS[0];

  return (
    <div className="hyb2-wrap">
      <div className="hyb2-section-head mission-section-head">
        <div className="hyb2-badge hyb2-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="hyb2-dot pulse accent" />
          <span>{missionText(isUk ? "ЛАБОРАТОРНИЙ АНАЛІЗ // 5.4 ГРАМА ЗРАЗКІВ" : "LABORATORY ANALYSIS // 5.4 G RETURNED", isUk)}</span>
        </div>
        <h2 className="hyb2-section-title mission-section-title">
          {missionText(isUk ? "Сховище Зразків Рюґу та Молекули Життя" : "Ryugu Sample Science & Prebiotic Chemistry", isUk)}
        </h2>
        <p className="hyb2-section-sub mission-section-description">
          {missionText(isUk
            ? "У грудні 2020 року повертальна капсула Hayabusa2 доставила на Землю 5.4 грама незайманого ґрунту астероїда Рюґу. Аналіз у чистих кімнатах ISAS/JAXA відкрив безпрецедентне багатство добіологічної органіки."
            : "In December 2020, Hayabusa2 delivered 5.4 grams of pristine asteroid material. Cleanroom curation at ISAS/JAXA revealed unprecedented prebiotic organic complexity and primordial water.", isUk)}
        </p>
      </div>

      <div className="hyb2-glass-panel mission-panel" style={{ padding: "26px" }}>
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 24, alignItems: "center" }}>
          {/* Findings List */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {FINDINGS.map((item) => {
              const isSel = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  style={{
                    padding: "14px 18px",
                    borderRadius: 10,
                    background: isSel ? "rgba(245, 158, 11, 0.15)" : "rgba(9, 10, 20, 0.6)",
                    border: isSel ? "1px solid var(--hyb2-accent)" : "1px solid var(--border)",
                    color: isSel ? "#FFFFFF" : "var(--text-dim)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.18s ease"
                  }}
                >
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: isSel ? "var(--hyb2-gold)" : "#FFFFFF" }}>
                    {missionText(isUk ? item.titleUk : item.titleEn, isUk)}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--hyb2-accent)", marginTop: 4 }}>
                    {missionText(item.formula, isUk)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Column */}
          <div style={{ background: "rgba(9, 10, 20, 0.75)", padding: "24px", borderRadius: 12, border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span className="hyb2-dot gold" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--hyb2-gold)", fontWeight: 700 }}>
                {missionText(active.formula, isUk)}
              </span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#FFFFFF", margin: "0 0 12px" }}>
              {missionText(isUk ? active.titleUk : active.titleEn, isUk)}
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 16px" }}>
              {missionText(isUk ? active.importanceUk : active.importanceEn, isUk)}
            </p>
            <div style={{ background: "rgba(18, 20, 42, 0.7)", padding: "10px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--text-dim)" }}>
                {missionText(isUk ? "МІСЦЕ АНАЛІЗУ: " : "CURATION: ", isUk)}
              </span>
              <strong style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--hyb2-gold)" }}>
                JAXA Extraterrestrial Sample Curation Center (ESCuC)
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
