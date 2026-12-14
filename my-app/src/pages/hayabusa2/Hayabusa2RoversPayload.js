import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const ROVERS = [
  {
    id: "minerva1a",
    name: "MINERVA-II1A (HIBUKI)",
    agency: "JAXA / Aizu Univ.",
    mass: "1.1 кг",
    mobility: "Стрибки за рахунок внутрішніх маховиків",
    mobilityEn: "Internal torquer flywheel hopping",
    sensors: "Стереокамери, термометри",
    descUk: "Перший в історії ровер, що успішно пересувався поверхнею астероїда в умовах мікрогравітації. Здійснив десятки стрибків заввишки до 15 метрів, зависаючи у польоті на 15 хвилин.",
    descEn: "First rover in history to successfully navigate an asteroid in microgravity. Hopped up to 15 meters high, soaring for 15 minutes per leap."
  },
  {
    id: "minerva1b",
    name: "MINERVA-II1B (TOUHOU)",
    agency: "JAXA / Tokyo Univ.",
    mass: "1.1 кг",
    mobility: "Обертовий ексцентриковий привід",
    mobilityEn: "Eccentric mass actuator",
    sensors: "Ширококутні камери, фотодіоди",
    descUk: "Близнюк ровера HIBUKI. Разом вони передали понад 600 висококонтрастних знімків темних валунів і реголіту з роздільністю до кількох міліметрів.",
    descEn: "Twin sister craft to HIBUKI. Transmitted over 600 close-up surface frames of dark boulders with millimeter-scale optical fidelity."
  },
  {
    id: "mascot",
    name: "MASCOT",
    agency: "DLR (Німеччина) / CNES (Франція)",
    mass: "9.6 кг",
    mobility: "Поворотний важіль (17 годин роботи)",
    mobilityEn: "Swing arm hopper (17-hour battery)",
    sensors: "MicrOmega, MAG, CAM, MARA",
    descUk: "Європейський посадковий модуль-куб розміром 30 см. Оснащений інфрачервоним мікроскопом MicrOmega та магнітометром, він провів 17 годин автономних досліджень до вичерпання батареї.",
    descEn: "European 30 cm landing cube packing the MicrOmega hyperspectral microscope, magnetometer, and radiometer during a 17-hour battery-powered mission."
  }
];

export default function Hayabusa2RoversPayload() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedId, setSelectedId] = useState("minerva1a");
  const active = ROVERS.find((r) => r.id === selectedId) || ROVERS[0];

  return (
    <div className="hyb2-wrap">
      <div className="hyb2-section-head mission-section-head">
        <div className="hyb2-badge hyb2-badge-gold mission-badge" style={{ marginBottom: 12 }}>
          <span className="hyb2-dot pulse gold" />
          <span>{missionText(isUk ? "МІКРОГРАВІТАЦІЙНИЙ ДЕСАНТ // СТРИБУЧІ РОВЕРИ" : "MICROGRAVITY LANDERS // HOPPING ROVERS", isUk)}</span>
        </div>
        <h2 className="hyb2-section-title mission-section-title">
          {missionText(isUk ? "Ровери MINERVA-II та Посадковий Модуль MASCOT" : "MINERVA-II Hopping Rovers & MASCOT Lander", isUk)}
        </h2>
        <p className="hyb2-section-sub mission-section-description">
          {missionText(isUk
            ? "Гравітація на Рюґу у 80 000 разів слабша за земну. Колеса просто пробуксовували б або викидали ровер у відкритий космос. Інженери JAXA та DLR розробили унікальні ровери, що пересуваються стрибками за допомогою обертання внутрішніх маховиків."
            : "Surface gravity on Ryugu is 80,000 times weaker than Earth's. Wheels would simply spin in vacuum or launch vehicles into escape trajectories. JAXA and DLR pioneered flywheel-actuated hopping rovers.", isUk)}
        </p>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
        {ROVERS.map((r) => {
          const isSel = r.id === selectedId;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                background: isSel ? "rgba(245, 158, 11, 0.2)" : "rgba(18, 20, 42, 0.65)",
                border: isSel ? "1px solid var(--hyb2-accent)" : "1px solid var(--border)",
                color: isSel ? "#FFFFFF" : "var(--text-dim)",
                fontFamily: "var(--font-display)",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.18s ease"
              }}
            >
              {missionText(r.name, isUk)}
            </button>
          );
        })}
      </div>

      <div className="hyb2-glass-panel mission-panel" style={{ padding: "26px" }}>
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 28, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className="hyb2-dot accent" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)" }}>{missionText(active.agency, isUk)}</span>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "#FFFFFF", margin: "0 0 12px" }}>
              {missionText(active.name, isUk)}
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)", margin: "0 0 20px" }}>
              {missionText(isUk ? active.descUk : active.descEn, isUk)}
            </p>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 12 }}>
              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "МАСА РОВЕРА" : "ROVER MASS", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "var(--hyb2-gold)", marginTop: 4 }}>
                  {missionText(active.mass, isUk)}
                </div>
              </div>

              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "12px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ПРИНЦИП РУХУ" : "MOBILITY MECHANISM", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--hyb2-accent)", marginTop: 4 }}>
                  {missionText(isUk ? active.mobility : active.mobilityEn, isUk)}
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Hopper SVG */}
          <div style={{ background: "rgba(9, 10, 20, 0.7)", borderRadius: 12, padding: 24, border: "1px solid var(--border)", textAlign: "center" }}>
            <svg viewBox="0 0 260 200" style={{ width: "100%", maxWidth: 220, margin: "0 auto", display: "block" }}>
              {/* Asteroid Surface Curve */}
              <path d="M 10,170 Q 130,150 250,170" fill="none" stroke="#64748b" strokeWidth="2" />
              {/* Parabolic hopping arc */}
              <path d="M 50,165 Q 130,40 210,165" fill="none" stroke="var(--hyb2-accent)" strokeWidth="2" strokeDasharray="4 3" />
              {/* Hopping Rover Box in Air */}
              <g transform="translate(130, 65)">
                <rect x="-16" y="-14" width="32" height="28" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                <circle cx="0" cy="0" r="6" fill="#fcd34d" />
                <line x1="-12" y1="-14" x2="-20" y2="-22" stroke="#fcd34d" strokeWidth="2" />
                <line x1="12" y1="-14" x2="20" y2="-22" stroke="#fcd34d" strokeWidth="2" />
              </g>
              <text x="130" y="185" textAnchor="middle" fill="var(--hyb2-accent)" fontSize="11" fontFamily="var(--font-mono)">
                {missionText(isUk ? "СТРИБОК У МІКРОГРАВІТАЦІЇ" : "MICROGRAVITY HOP", isUk)}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
