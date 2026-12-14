import { useState } from "react";
import { useTranslation } from "react-i18next";
import MissionSectionHeader from "../../components/missions/MissionSectionHeader";

const BRIEFING = "https://www.jaxa.jp/projects/files/youtube/hayabusa2-extended-mission/jaxa_doc01_20261117.pdf";
const FLYBY = "https://www.hayabusa2.jaxa.jp/topics/20260705_flyby/";
const stages = [
  {
    date: "05.07.2026",
    title: ["Torifune flyby", "Проліт Торіфуне"],
    text: [
      "Hayabusa2 passed about 400 m above the asteroid’s surface at a relative speed of 5.3 km/s. Camera observations revealed its two-lobed shape. The flyby tested autonomous tracking in a rapidly changing view.",
      "Hayabusa2 пройшов приблизно за 400 м над поверхнею астероїда з відносною швидкістю 5,3 км/с. Знімки показали, що тіло складається з двох частин. Проліт дав змогу випробувати автономне наведення за швидкої зміни ракурсу.",
    ],
    source: FLYBY,
  },
  {
    date: "17.11.2026",
    title: ["JAXA revises the flight plan", "JAXA змінює план польоту"],
    text: [
      "Reduced ion-engine performance limited how much the probe could change its velocity. The team changed the extension from the 1998 KY26 rendezvous to a fast flyby of 2015 BM510 within the spacecraft’s remaining capabilities.",
      "Через зниження ефективності іонних двигунів зонд уже не міг набрати потрібну для 1998 KY26 зміну швидкості. Команда спланувала швидкісний проліт 2015 BM510 з урахуванням ресурсу апарата.",
    ],
    source: BRIEFING,
  },
  {
    date: ["April 2028 · planned", "Квітень 2028 · заплановано"],
    title: ["2015 BM510 flyby", "Проліт 2015 BM510"],
    text: [
      "Ground observations suggest a D-type near-Earth asteroid around 17–74 m across, with a rotation period of about 49 minutes. Close imaging could constrain its shape and look for boulders, depending on distance and illumination.",
      "За наземними спостереженнями це навколоземний астероїд типу D розміром приблизно 17–74 м. Він обертається за 49 хвилин. Знімання зблизька може уточнити форму та показати валуни, залежно від відстані й освітлення.",
    ],
    source: BRIEFING,
  },
];

export default function Hayabusa2ExtendedMission() {
  const { i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const lang = uk ? 1 : 0;
  const [selected, setSelected] = useState(2);
  const stage = stages[selected];

  return <div className="wrap">
    <MissionSectionHeader eyebrow="JAXA · Hayabusa2♯" title={uk ? "Від Торіфуне до 2015 BM510" : "From Torifune to 2015 BM510"}
      description={uk ? "Перебіг продовженої місії після повернення зразків Рюґу." : "The extended mission after the Ryugu sample return."} />
    <div className="mission-time-buttons" role="group" aria-label={uk ? "Етап польоту" : "Flight milestone"}>
      {stages.map((item, index) => <button type="button" className="btn ghost" key={item.date} aria-pressed={selected === index}
        onClick={() => setSelected(index)}>{item.title[lang]}</button>)}
    </div>
    <article className="card" aria-live="polite">
      <p className="eyebrow">{Array.isArray(stage.date) ? stage.date[lang] : stage.date}</p>
      <h3>{stage.title[lang]}</h3>
      <p>{stage.text[lang]}</p>
      <a className="section-link" href={stage.source} target="_blank" rel="noopener noreferrer">{uk ? "Звіт JAXA" : "JAXA report"} ↗</a>
    </article>
  </div>;
}
