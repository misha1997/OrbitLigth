import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const FLYBYS = [
  {
    id: "earth",
    nameUk: "Проліт 1: Земля",
    nameEn: "Flyby 1: Earth",
    date: "10 Apr 2020",
    altitude: "12,689 km",
    deltaV: "-3.7 km/s",
    body: "Earth",
    color: "#38bdf8",
    descUk: "Перший маневр гравітаційного сповільнення: зонд наблизився до Землі, скинув надлишкову швидкість і спрямував вектор орбіти до Венери.",
    descEn: "First gravitational deceleration maneuver: shed excess orbital energy to alter heliocentric inclination toward Venus."
  },
  {
    id: "venus1",
    nameUk: "Проліт 2: Венера 1",
    nameEn: "Flyby 2: Venus 1",
    date: "15 Oct 2020",
    altitude: "10,720 km",
    deltaV: "-2.6 km/s",
    body: "Venus",
    color: "#fcd34d",
    descUk: "Перше занурення в атмосферні шари та магнітохвіст Венери: перевірка магнітометра MGF та детекторів іонів.",
    descEn: "First Venusian encounter: sampled the induced magnetotail and tested the MGF magnetometer and ion sensors."
  },
  {
    id: "venus2",
    nameUk: "Проліт 3: Венера 2",
    nameEn: "Flyby 3: Venus 2",
    date: "10 Aug 2021",
    altitude: "552 km",
    deltaV: "-3.1 km/s",
    body: "Venus",
    color: "#fcd34d",
    descUk: "Надблизький проліт над нічним боком Венери: зафіксовано потік витоку іонів кисню та вуглецю під дією сонячного вітру.",
    descEn: "Ultra-close nightside skim at 552 km: measured the escaping planetary ion atmosphere driven by solar wind."
  },
  {
    id: "merc1",
    nameUk: "Проліт 4: Меркурій 1",
    nameEn: "Flyby 4: Mercury 1",
    date: "01 Oct 2021",
    altitude: "199 km",
    deltaV: "-0.8 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Історичний перший дотик до Меркурія до дня 101-річчя Джузеппе Коломбо: камери MCAM передали знімки рівнин і кратерів.",
    descEn: "Historic first Mercury encounter on Giuseppe Colombo's centenary: cameras captured vast volcanic lava plains."
  },
  {
    id: "merc2",
    nameUk: "Проліт 5: Меркурій 2",
    nameEn: "Flyby 5: Mercury 2",
    date: "23 Jun 2022",
    altitude: "200 km",
    deltaV: "-1.1 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Зближення над південним полюсом: картографування стародавнього ударного басейну Калоріс та кратера Чайковський.",
    descEn: "Flyby over the south pole: high-contrast imaging of ancient impact basin Caloris and crater Tchaikovsky."
  },
  {
    id: "merc3",
    nameUk: "Проліт 6: Меркурій 3",
    nameEn: "Flyby 6: Mercury 3",
    date: "19 Jun 2023",
    altitude: "235 km",
    deltaV: "-0.9 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Проліт над лінією термінатора: виявлено нові геологічні скиди та тектонічні лопатеві уступи в кратері Манро.",
    descEn: "Terminator skimming encounter: mapped tectonic lobate scarps and volcanic vents within crater Manley."
  },
  {
    id: "merc4",
    nameUk: "Проліт 7: Меркурій 4",
    nameEn: "Flyby 7: Mercury 4",
    date: "04 Sep 2024",
    altitude: "165 km",
    deltaV: "-1.3 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Рекордно низький проліт: висота лише 165 км над поверхнею; детальний огляд південних полярних кратерів.",
    descEn: "Record low flyby altitude at 165 km: unprecedented close-range spectroscopy of southern polar craters."
  },
  {
    id: "merc5",
    nameUk: "Проліт 8: Меркурій 5",
    nameEn: "Flyby 8: Mercury 5",
    date: "01 Dec 2024",
    altitude: "37,626 km",
    deltaV: "-0.6 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Гравітаційне підлаштування орбітального періоду для підготовки до фінального прольоту.",
    descEn: "Orbital period synchronization pass tuning the spacecraft for the final orbital rendezvous."
  },
  {
    id: "merc6",
    nameUk: "Проліт 9: Меркурій 6",
    nameEn: "Flyby 9: Mercury 6",
    date: "08 Jan 2025",
    altitude: "345 km",
    deltaV: "-0.5 km/s",
    body: "Mercury",
    color: "#94a3b8",
    descUk: "Фінальний дев'ятий гравітаційний маневр: перехід на траєкторію захоплення на полярну орбіту в листопаді 2026 року.",
    descEn: "Final 9th gravity assist: establishes the capture orbit trajectory for MOI in November 2026."
  }
];

export default function BepiColomboTrajectorySimulator() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [selectedIdx, setSelectedIdx] = useState(3);
  const active = FLYBYS[selectedIdx];

  return (
    <div className="bepi-wrap">
      <div className="bepi-section-head mission-section-head">
        <div className="bepi-badge bepi-badge-accent mission-badge" style={{ marginBottom: 12 }}>
          <span className="bepi-dot pulse accent" />
          <span>{missionText(isUk ? "ГРАВІТАЦІЙНА БАЛІСТИКА // 9 МАНЕВРІВ" : "GRAVITATIONAL BALLISTICS // 9 FLYBYS", isUk)}</span>
        </div>
        <h2 className="bepi-section-title mission-section-title">
          {missionText(isUk ? "Траєкторія 9 Прольотів та Іонного Гальмування" : "9-Flyby Trajectory & Ion Braking Path", isUk)}
        </h2>
        <p className="bepi-section-sub mission-section-description">
          {missionText(isUk
            ? "Щоб спуститися в найглибшу гравітаційну яму Сонця до орбіти Меркурія, BepiColombo використовує унікальний балістичний резонанс: 1 проліт Землі, 2 Венери та 6 Меркурія разом із безперервною тягою ксенонових іонних двигунів T6."
            : "Descending into the Sun's deep gravitational potential to reach Mercury requires an extraordinary orbital choreography: 1 Earth, 2 Venus, and 6 Mercury gravity assists combined with low-thrust solar electric ion propulsion.", isUk)}
        </p>
      </div>

      {/* Flyby Step Selector Buttons */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 12,
          marginBottom: 20
        }}
      >
        {FLYBYS.map((item, idx) => {
          const isSel = idx === selectedIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                flex: "0 0 auto",
                padding: "8px 14px",
                borderRadius: 8,
                background: isSel ? "rgba(56, 189, 248, 0.2)" : "rgba(18, 20, 42, 0.6)",
                border: isSel ? "1px solid var(--bepi-accent)" : "1px solid var(--border)",
                color: isSel ? "#FFFFFF" : "var(--text-dim)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                cursor: "pointer",
                transition: "all 0.18s ease"
              }}
            >
              <div style={{ fontWeight: 700 }}>{missionText(isUk ? item.nameUk : item.nameEn, isUk)}</div>
              <div style={{ fontSize: 9.5, opacity: 0.75, marginTop: 2 }}>{missionText(item.date, isUk)}</div>
            </button>
          );
        })}
      </div>

      {/* Interactive Display Card */}
      <div className="bepi-glass-panel mission-panel" style={{ padding: "24px 28px" }}>
        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 28, alignItems: "center" }}>
          {/* Orbital Schematic SVG */}
          <div style={{ background: "rgba(9, 10, 20, 0.6)", borderRadius: 12, padding: 20, border: "1px solid var(--border)" }}>
            <svg viewBox="0 0 500 320" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fde047" stopOpacity="1" />
                  <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Sun in center */}
              <circle cx="250" cy="160" r="14" fill="url(#sunGlow)" />
              <text x="250" y="190" textAnchor="middle" fill="var(--bepi-gold)" fontSize="10" fontFamily="var(--font-mono)">SUN</text>

              {/* Mercury Orbit (0.38 AU) */}
              <ellipse cx="250" cy="160" rx="70" ry="60" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              <text x="325" y="160" fill="#94a3b8" fontSize="9" fontFamily="var(--font-mono)">Mercury (0.38 AU)</text>

              {/* Venus Orbit (0.72 AU) */}
              <ellipse cx="250" cy="160" rx="140" ry="120" fill="none" stroke="#fcd34d" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
              <text x="395" y="160" fill="#fcd34d" fontSize="9" fontFamily="var(--font-mono)">Venus (0.72 AU)</text>

              {/* Earth Orbit (1.0 AU) */}
              <ellipse cx="250" cy="160" rx="210" ry="150" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="5 5" opacity="0.3" />
              <text x="445" y="270" fill="#38bdf8" fontSize="9" fontFamily="var(--font-mono)">Earth (1.0 AU)</text>

              {/* Dynamic Inward Spiral Trajectory */}
              <path
                d="M 460,160 C 460,260 270,300 160,240 C 90,200 110,80 200,60 C 290,40 370,100 370,180 C 370,240 290,270 210,240 C 150,210 160,130 210,110 C 260,90 310,120 310,160 C 310,195 275,215 240,205 C 205,195 200,150 230,135 C 260,120 285,140 285,160"
                fill="none"
                stroke="var(--bepi-accent)"
                strokeWidth="2"
                strokeDasharray="6 4"
                opacity="0.85"
              />

              {/* Active Marker Position */}
              <g transform={`translate(${
                active.body === "Earth" ? "450, 160" :
                active.body === "Venus" ? "370, 120" :
                "295, 145"
              })`}>
                <circle cx="0" cy="0" r="10" fill={active.color} opacity="0.3" />
                <circle cx="0" cy="0" r="5" fill={active.color} />
                <circle cx="0" cy="0" r="9" fill="none" stroke="#FFFFFF" strokeWidth="1.5">
                  <animate attributeName="r" values="5;14;5" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="14" y="4" fill="#FFFFFF" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">
                  {missionText(active.body.toUpperCase(), isUk)}
                </text>
              </g>
            </svg>
          </div>

          {/* Details Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span className="bepi-dot accent" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, color: "var(--bepi-accent)" }}>
                {missionText(isUk ? active.nameUk : active.nameEn, isUk)}
              </span>
            </div>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "10px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ДАТА МАНЕВРУ" : "MANEUVER DATE", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                  {missionText(active.date, isUk)}
                </div>
              </div>

              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "10px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ВИСОТА ПРОЛЬОТУ" : "ENCOUNTER ALTITUDE", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--bepi-gold)", marginTop: 4 }}>
                  {missionText(active.altitude, isUk)}
                </div>
              </div>

              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "10px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ГАЛЬМУВАННЯ (ΔV)" : "VELOCITY REDUCTION (ΔV)", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--bepi-cyan)", marginTop: 4 }}>
                  {missionText(active.deltaV, isUk)}
                </div>
              </div>

              <div style={{ background: "rgba(9, 10, 20, 0.5)", padding: "10px 14px", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
                  {missionText(isUk ? "ГРАВІТАЦІЙНИЙ ВУЗОЛ" : "GRAVITY NODE", isUk)}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: active.color, marginTop: 4 }}>
                  {missionText(active.body, isUk)}
                </div>
              </div>
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk ? active.descUk : active.descEn, isUk)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
