import { useState } from "react";
import MissionImage from "./MissionImage";

const maatSource = "https://www.nasa.gov/solar-system/nasas-magellan-data-reveals-volcanic-activity-on-venus/";
const maatFigure = "/magellan/images/maat-1991-radar-comparison.webp";
const venus = [
  { uk: "Радар", en: "Radar", src: "/magellan/images/venus-radar.webp", source: "https://space.jpl.nasa.gov/tmaps/venus.html",
    credit: "NASA / JPL / Caltech / USGS",
    noteUk: "Радарна мозаїка. Яскравість залежить від шорсткості, нахилу та кута огляду. Темні прогалини можуть відповідати ділянкам без даних.",
    noteEn: "Radar mosaic. Brightness depends on roughness, slope and viewing angle. Dark gaps can indicate missing coverage." },
  { uk: "Висота", en: "Elevation", src: "/magellan/images/venus-topography.webp", source: "https://www.nasa.gov/history/35-years-ago-sts-30-launches-magellan-to-venus/",
    credit: "USGS / NASA", noteUk: "Кольори відображають рельєф Венери за радарною альтиметрією Magellan. Масштаб і легенда належать оригінальній карті.",
    noteEn: "Colours represent Venusian topography from Magellan radar altimetry. Scale and legend are those of the original map." },
  { uk: "Гравітація", en: "Gravity", src: "/magellan/images/venus-gravity.webp", source: "https://nssdc.gsfc.nasa.gov/planetary/factsheet.html",
    credit: "NASA / NSSDCA", noteUk: "Карта аномалій сили тяжіння у вільному повітрі за даними циклів 4 і 5. Зміни швидкості апарата вимірювали за доплерівським зсувом радіосигналу.",
    noteEn: "Free-air gravity anomalies from cycles 4 and 5. Radio Doppler tracking measured changes in spacecraft velocity." },
];
const wideSource = "https://science.nasa.gov/photojournal/water-ice-data-exploration-wide-tool/";
const wideFigure = "/messenger/images/wide-polar-evidence.webp";
const mercury = [
  { uk: "Радар", en: "Radar", crop: [0, 0, 324, 362],
    noteUk: "Червоне — сильне відбиття наземного радара всередині кратера. Це підказка щодо льоду, яку зіставили з іншими вимірюваннями.",
    noteEn: "Red marks a bright Earth-based radar return inside the crater. Other measurements were used to test whether it indicated ice." },
  { uk: "Рельєф", en: "Topography", crop: [328, 0, 338, 362],
    noteUk: "Лазерний висотомір MLA виміряв рельєф. Геометрія дна й стінок визначає, куди може потрапляти сонячне світло.",
    noteEn: "The MLA laser altimeter measured the topography. The shape of the floor and walls determines where sunlight can reach." },
  { uk: "Тінь", en: "Shadow", crop: [0, 366, 324, 354],
    noteUk: "Синя область на дні лишається в тіні. Її межі порівнюють з радарним відбиттям, щоб знайти холодну пастку.",
    noteEn: "The blue area on the floor stays in shadow. Comparing its extent with the radar return identifies a candidate cold trap." },
  { uk: "Температура", en: "Temperature", crop: [328, 366, 338, 354],
    noteUk: "Темно-сині тони позначають холодніші ділянки у тепловій моделі. Нейтронні вимірювання водню дають додатковий доказ на ширшому масштабі.",
    noteEn: "Dark blue shows colder areas in the thermal model. Neutron measurements of hydrogen provide independent evidence at a broader scale." },
];
const maat = [
  { uk: "Лютий 1991", en: "February 1991", crop: [536, 58, 441, 214],
    noteUk: "У першому проході жерло мало майже круглу форму й площу близько 2,2 км².",
    noteEn: "The first pass showed a nearly circular vent covering about 2.2 km²." },
  { uk: "Жовтень 1991", en: "October 1991", crop: [536, 273, 441, 205],
    noteUk: "Через вісім місяців жерло приблизно подвоїлося за площею й змінило форму. Дослідники перевірили вплив різних кутів огляду моделюванням.",
    noteEn: "Eight months later the vent had roughly doubled in area and changed shape. The researchers modelled the effect of different viewing angles." },
];

function Options({ items, selected, setSelected, isUk, label }) {
  return <div className="mission-research-links" role="group" aria-label={label}>
    {items.map((item, index) => <button key={item.en} className="btn ghost" type="button"
      aria-pressed={selected === index} onClick={() => setSelected(index)}>{item[isUk ? "uk" : "en"]}</button>)}
  </div>;
}

function FigureCrop({ src, alt, crop: [x, y, width, height], imageWidth }) {
  return <div className="mission-evidence-crop" style={{ aspectRatio: `${width} / ${height}` }}>
    <img src={src} alt={alt} loading="lazy" decoding="async" style={{
      width: `${imageWidth / width * 100}%`,
      left: `${-x / width * 100}%`,
      top: `${-y / height * 100}%`,
    }} />
  </div>;
}

export function VenusEvidence({ isUk }) {
  const [layer, setLayer] = useState(0);
  const [pass, setPass] = useState(0);
  const lang = isUk ? "uk" : "en";
  const map = venus[layer];
  const observation = maat[pass];
  return <section id="venus-maps" className="mission-research">
    <h2>{isUk ? "Три карти Венери" : "Three maps of Venus"}</h2>
    <Options items={venus} selected={layer} setSelected={setLayer} isUk={isUk} label={isUk ? "Тип карти" : "Map type"} />
    <figure className="mission-science-figure">
      <MissionImage src={map.src} alt={map[lang]} />
      <figcaption><p>{isUk ? map.noteUk : map.noteEn}</p><a href={map.source}>{map.credit}</a></figcaption>
    </figure>
    <h3>{isUk ? "Маат Монс за два прольоти" : "Maat Mons across two radar passes"}</h3>
    <Options items={maat} selected={pass} setSelected={setPass} isUk={isUk} label={isUk ? "Радарний прохід" : "Radar pass"} />
    <figure className="mission-science-figure mission-science-closeup">
      <FigureCrop src={maatFigure} alt={observation[lang]} crop={observation.crop} imageWidth={985} />
      <figcaption>
        <p>{isUk ? observation.noteUk : observation.noteEn}</p>
        <a href={maatSource}>{isUk ? "Обидва кадри й методика · Robert Herrick / UAF" : "Both passes and methods · Robert Herrick / UAF"}</a>
      </figcaption>
    </figure>
  </section>;
}

export function MercuryEvidence({ isUk }) {
  const [layer, setLayer] = useState(0);
  const map = mercury[layer];
  return <section id="mercury-ice-evidence" className="mission-research">
    <h2>{isUk ? "Чотири свідчення в одному кратері" : "Four lines of evidence in one crater"}</h2>
    <p>{isUk ? "Полярний кратер діаметром 24 км, центр 83,8° пн. ш., 31,7° сх. д." : "A 24 km polar crater centred at 83.8° N, 31.7° E."}</p>
    <Options items={mercury} selected={layer} setSelected={setLayer} isUk={isUk} label={isUk ? "Шар спостережень" : "Evidence layer"} />
    <figure className="mission-science-figure mission-science-closeup">
      <FigureCrop src={wideFigure} alt={map[isUk ? "uk" : "en"]} crop={map.crop} imageWidth={666} />
      <figcaption><p>{isUk ? map.noteUk : map.noteEn}</p>
        <a href={wideSource}>NASA / Johns Hopkins APL / Carnegie Institution of Washington · PIA18958</a>
      </figcaption>
    </figure>
  </section>;
}
