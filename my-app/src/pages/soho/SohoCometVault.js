import { useState } from "react";

const COMET_FAMILIES = [
  {
    nameUk: "Родина Крейца (Kreutz Sungrazers)",
    nameEn: "Kreutz Sungrazer Family",
    pct: "85%",
    descUk: "Уламки велетенської протокомети діаметром понад 100 км, яка розпалася на тисячі фрагментів близько тисячі років тому. Мають спільну нахилену ретроградну орбіту та пролітають лише за кілька сотень тисяч кілометрів від фотосфери Сонця.",
    descEn: "Fragments of a giant ancient comet (>100 km) that broke apart about 1,000 years ago. They follow similar retrograde high-inclination orbits plunging within a few hundred thousand km of the Sun.",
    famousUk: "C/2011 W3 (Lovejoy), Комета Ікея-Секі (1965)",
    famousEn: "C/2011 W3 (Lovejoy), Ikeya-Seki (1965)",
  },
  {
    nameUk: "Група Мейєра (Meyer Group)",
    nameEn: "Meyer Group",
    pct: "6%",
    descUk: "Відкрита німецьким аматором Берндом Мейєром на кадрах SOHO LASCO. Ці комети мають надзвичайно високий нахил орбіти (~73°) та проходять перигелій на відстані 0.035 а.о. (~5.2 млн км).",
    descEn: "Discovered by German amateur Bernd Meyer in SOHO LASCO images. These comets have an extreme 73° orbital inclination and perihelion at 0.035 AU (~5.2M km).",
    famousUk: "Понад 250 комет відкрито на кадрах LASCO",
    famousEn: "Over 250 comets identified in LASCO feeds",
  },
  {
    nameUk: "Групи Марсдена та Крахта",
    nameEn: "Marsden & Kracht Groups",
    pct: "5%",
    descUk: "Короткоперіодичні комети з періодом обертання 3-6 років, які пов'язані з метеорними потоками Денні Арієтиди та кометою 96P/Machholz. Часто повертаються до Сонця повторно.",
    descEn: "Short-period comets (period 3–6 years) dynamically linked to the daytime Arietids meteor shower and comet 96P/Machholz, returning periodically.",
    famousUk: "Періодичні навколосонячні комети",
    famousEn: "Periodic sungrazing family",
  },
];

export default function SohoCometVault({ isUk }) {
  const [activeGroup, setActiveGroup] = useState(0);

  const group = COMET_FAMILIES[activeGroup];

  return (
    <div className="soho-glass-panel">
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "center" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="soho-inst-pill" style={{ background: "rgba(255, 138, 0, 0.15)", color: "var(--soho-solar)" }}>
              {isUk ? "ВЕЛИКИЙ АСТРОНОМІЧНИЙ ФЕНОМЕН" : "ASTRONOMICAL PHENOMENON"}
            </span>
          </div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, margin: "0 0 14px" }}>
            {isUk
              ? "Як коронограф LASCO відкрив понад 5000 комет"
              : "How LASCO Coronagraph Discovered 5,000+ Comets"}
          </h3>
          <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.6, margin: "0 0 18px" }}>
            {isUk
              ? "Коли SOHO запускали у 1995 році, вчені розраховували зафіксувати лише кілька випадкових комет. Але завдяки відкритому доступу до сирих кадрів LASCO C2/C3 через інтернет, тисячі астрономів-аматорів з усього світу (включно з Україною) почали виявляти крихітні яскраві точки, що летять назустріч сонячній загибелі."
              : "When SOHO launched in 1995, scientists expected only a few serendipitous comet detections. But by publishing raw LASCO C2/C3 frames online in real time, thousands of amateur astronomers worldwide began detecting faint moving points plunging towards solar destruction."}
          </p>

          <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
            {COMET_FAMILIES.map((f, i) => (
              <button
                key={f.nameEn}
                type="button"
                onClick={() => setActiveGroup(i)}
                style={{
                  background: activeGroup === i ? "rgba(252, 211, 77, 0.18)" : "rgba(18, 20, 39, 0.8)",
                  border: `1px solid ${activeGroup === i ? "var(--soho-accent)" : "rgba(255, 255, 255, 0.08)"}`,
                  borderRadius: 8,
                  padding: "8px 14px",
                  color: activeGroup === i ? "var(--soho-accent)" : "var(--text-dim)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  cursor: "pointer",
                }}
              >
                {f.pct} · {isUk ? f.nameUk.split(" ")[0] : f.nameEn.split(" ")[0]}
              </button>
            ))}
          </div>

          <div style={{ background: "rgba(9, 10, 20, 0.6)", border: "1px solid var(--soho-border)", borderRadius: 10, padding: 16 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, color: "var(--soho-accent)", marginBottom: 6 }}>
              {isUk ? group.nameUk : group.nameEn}
            </div>
            <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.55, margin: "0 0 10px" }}>
              {isUk ? group.descUk : group.descEn}
            </p>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gold)" }}>
              {isUk ? "Відомі представники:" : "Notable members:"} {isUk ? group.famousUk : group.famousEn}
            </div>
          </div>
        </div>

        {/* Big Counter Stat Visual */}
        <div style={{ background: "radial-gradient(circle, rgba(255, 138, 0, 0.15) 0%, rgba(9, 10, 20, 0.8) 75%)", border: "1px solid var(--soho-border)", borderRadius: 16, padding: "36px 28px", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-dim)" }}>
            {isUk ? "КАТАЛОГ SOHO SUNGRAZERS" : "SOHO SUNGRAZER ARCHIVE"}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 76px)", fontWeight: 800, color: "var(--soho-accent)", margin: "10px 0" }}>
            5,100+
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
            {isUk ? "Відкритих комет за всю історію" : "Comets Discovered to Date"}
          </div>
          <p style={{ fontSize: 12, color: "var(--text-dim)", margin: "0 auto", maxWidth: 360, lineHeight: 1.5 }}>
            {isUk
              ? "Більше 50% усіх комет, відомих людству з початку цивілізації, було відкрито однією цією місією!"
              : "Over 50% of all comets cataloged in human history were discovered by this single mission!"}
          </p>

          <div style={{ marginTop: 24 }}>
            <a
              href="https://sungrazer.nrl.navy.mil/"
              target="_blank"
              rel="noopener noreferrer"
              className="soho-btn-primary"
              style={{ fontSize: 12, padding: "10px 18px" }}
            >
              {isUk ? "Офіційний проєкт Sungrazer Project ↗" : "Official Sungrazer Project ↗"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
