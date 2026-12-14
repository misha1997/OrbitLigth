import { useState } from "react";
import { useTranslation } from "react-i18next";
import SectionHead from "../primitives/SectionHead";
import "../../styles/mission-discovery.css";

const MARKERS = {
  perseverance: [[60, 65], [39, 39], [51, 73], [25, 25]],
  cassini: [[45, 48], [64, 61], [83, 26], [23, 75]],
  osirisrex: [[14, 73], [49, 42], [79, 73], [83, 23]],
  gaia: [[25, 43], [51, 35], [72, 59], [44, 72]],
  kepler: [[22, 30], [52, 33], [79, 58], [35, 76]],
  spitzer: [[21, 37], [50, 28], [78, 54], [40, 77]],
  pioneer10: [[12, 70], [34, 53], [57, 36], [85, 19]],
  pioneer11: [[12, 70], [47, 42], [76, 67], [85, 18]],
  galileo: [[17, 69], [48, 64], [77, 30], [76, 78]],
  curiosity: [[18, 75], [36, 60], [64, 32], [80, 69]],
  rosetta: [[14, 27], [47, 53], [63, 76], [79, 27]],
  dawn: [[14, 71], [42, 35], [76, 59], [79, 83]],
  messenger: [[18, 70], [45, 38], [75, 45], [82, 75]],
  magellan: [[20, 68], [48, 36], [74, 52], [80, 80]],
  bepicolombo: [[18, 70], [45, 38], [75, 45], [82, 75]],
  hayabusa2: [[16, 72], [46, 38], [74, 50], [82, 78]],
  swift: [[20, 35], [50, 30], [78, 55], [42, 75]],
  euclid: [[22, 40], [52, 32], [76, 56], [45, 74]],
};

const MAP_LABELS = { perseverance: "JEZERO / 18.4° N · 77.5° E", cassini: "SATURN SYSTEM / 2004–2017", osirisrex: "BENNU / SAMPLE RETURN / 2016–2023", gaia: "GAIA / ASTROMETRY · PHOTOMETRY · SPECTROSCOPY", kepler: "KEPLER / TRANSIT PHOTOMETRY / K2", spitzer: "SPITZER / INFRARED UNIVERSE / 2003–2020" };
MAP_LABELS.pioneer10 = "PIONEER 10 / EARTH · ASTEROID BELT · JUPITER";
MAP_LABELS.pioneer11 = "PIONEER 11 / EARTH · JUPITER · SATURN";
MAP_LABELS.galileo = "GALILEO / JUPITER SYSTEM / 1989–2003";
MAP_LABELS.curiosity = "CURIOSITY / GALE CRATER · MOUNT SHARP";
MAP_LABELS.rosetta = "ROSETTA / 67P · PHILAE / 2004–2016";
MAP_LABELS.dawn = "DAWN / VESTA · CERES / 2007–2018";
MAP_LABELS.messenger = "MESSENGER / MERCURY ORBIT / 2004–2015";
MAP_LABELS.magellan = "MAGELLAN / VENUS RADAR MAPPER / 1989–1994";
MAP_LABELS.bepicolombo = "BEPICOLOMBO / MERCURY DUAL ORBITER / ESA · JAXA";
MAP_LABELS.hayabusa2 = "HAYABUSA2 / RYUGU SAMPLE RETURN · 1998 KY26";
MAP_LABELS.swift = "SWIFT / NEIL GEHRELS OBSERVATORY / GRB HUNTER";
MAP_LABELS.euclid = "EUCLID / DARK UNIVERSE SURVEY / L2 ORBIT";

function DiscoveryMap({ mission, selected, onSelect, content }) {
  const mars = mission === "perseverance";
  return <figure className={`mission-discovery-map ${mars ? "is-mars" : ""} is-${mission}`}>
    <div className="mission-discovery-drawing">
      <svg viewBox="0 0 800 500" role="img" aria-label={content.description}>
        <defs>
          <radialGradient id={`${mission}-world`} cx="35%" cy="25%"><stop stopColor={mars ? "#d8a380" : "#eedeb8"} /><stop offset="1" stopColor={mars ? "#593c32" : "#76634c"} /></radialGradient>
          <pattern id={`${mission}-stars`} width="89" height="71" patternUnits="userSpaceOnUse"><circle cx="15" cy="22" r="1" fill="#ffffff60" /><circle cx="63" cy="49" r="0.7" fill="#ffffff30" /></pattern>
        </defs>
        <rect width="800" height="500" fill={`url(#${mission}-stars)`} />
        {mission === "rosetta" ? <g>
          <path d="M112 135Q190 80 270 181T480 300" fill="none" stroke="#9ccfd275" strokeWidth="2" strokeDasharray="6 9" />
          <path d="m64 124 35-12 3 31-32 10Zm83-17 41-12 3 31-39 12Z" fill="#426878" stroke="#9ccfd280" />
          <path d="m103 112 35-5 14 34-39 10Z" fill="#d8d0b5" /><ellipse cx="128" cy="112" rx="13" ry="8" fill="#e4e2d0" />
          <path d="M230 272 251 216 297 188 345 199 382 229 413 210 444 217 464 258 453 302 415 325 389 302 346 337 286 330 250 309Z" fill="#777f7c" stroke="#cbd3c080" strokeWidth="3" />
          <path d="m251 216 46 39-67 17 116 65-13-68 49-40 7 73 64-44M297 188l36 81 80-59M286 330l47-61 82 56" fill="none" stroke="#cbd3c035" strokeWidth="2" />
          <g fill="#353e3c"><ellipse cx="290" cy="279" rx="19" ry="11" /><ellipse cx="332" cy="222" rx="13" ry="8" /><ellipse cx="427" cy="266" rx="12" ry="17" /></g>
          <path d="M447 292Q480 337 504 376" fill="none" stroke="#d8d3a780" strokeWidth="2" strokeDasharray="4 6" />
          <g transform="translate(510 380)"><path d="m-13-13 22-2 7 21-25 5Z" fill="#ddcf9e" /><path d="m-8 8-17 15m34-17 19 12M0 10l-2 20" stroke="#d8cfb0" strokeWidth="3" /><path d="m-31 24 10 0m44-4 10 0m-39 12 10 0" stroke="#9ccfd2" strokeWidth="2" /></g>
          <path d="M443 218Q499 140 587 86M450 230Q557 181 677 156M421 210Q453 112 496 62" fill="none" stroke="#c7e7e640" strokeWidth="15" />
          <path d="M443 218Q499 140 587 86M450 230Q557 181 677 156M421 210Q453 112 496 62" fill="none" stroke="#c7e7e680" strokeWidth="3" />
          <circle cx="690" cy="74" r="21" fill="#f0cd83" /><path d="m650 74-20 0m47 42-8 17m-5-85-12-13" stroke="#f0cd8360" strokeWidth="2" />
        </g> : mission === "dawn" ? <g>
          <path d="M112 355Q170 125 336 175T608 295" fill="none" stroke="#b8a5e390" strokeWidth="2" strokeDasharray="6 9" />
          <g transform="translate(112 355)"><path d="m-56-12 38-6 2 26-39 6m67-32 40-5 2 26-39 6" fill="#526d9a" stroke="#c0b5dc90" /><path d="m-16-15 28-4 5 32-30 4Z" fill="#c8b690" /><ellipse cx="0" cy="-19" rx="14" ry="8" fill="#e4dbc8" /><path d="M-5 18 0 58 5 18" fill="#9ccfe980" /></g>
          <path d="m266 143 26-31 49-11 48 23 23 37-13 43-41 30-47-4-36-37Z" fill="#8d8582" stroke="#c6b9a580" strokeWidth="2" />
          <path d="M278 174Q335 155 399 179M281 188Q334 174 396 190M292 203Q338 189 385 204" fill="none" stroke="#c4b5a455" strokeWidth="5" />
          <path d="m313 213 28-24 32 23" fill="#beb09b" /><circle cx="307" cy="145" r="12" fill="#625d59" />
          <circle cx="608" cy="295" r="83" fill="#85888b" stroke="#c6c9ca60" strokeWidth="2" />
          <g fill="#62676d" stroke="#c4c8c733"><circle cx="573" cy="270" r="19" /><circle cx="636" cy="326" r="23" /><circle cx="631" cy="266" r="14" /><circle cx="570" cy="326" r="11" /></g>
          <circle cx="621" cy="273" r="6" fill="#e7e5d8" /><circle cx="630" cy="278" r="3" fill="#e7e5d8" />
          <ellipse cx="608" cy="295" rx="123" ry="98" transform="rotate(-30 608 295)" fill="none" stroke="#b8a5e360" strokeWidth="2" strokeDasharray="5 8" />
          <path d="m685 359 15-3 4 14-15 4Z" fill="#d7c8a0" /><path d="m667 361 18-3m19-3 19-3" stroke="#7d90b6" strokeWidth="9" />
        </g> : mission === "messenger" ? <g>
          <circle cx="400" cy="250" r="105" fill="#6d6a68" stroke="#a39e9a40" strokeWidth="3" />
          <g fill="#4e4b49" stroke="#3d3a38">
            <circle cx="360" cy="220" r="38" />
            <circle cx="430" cy="290" r="24" />
            <circle cx="445" cy="210" r="18" />
            <circle cx="340" cy="300" r="15" />
          </g>
          <ellipse cx="360" cy="220" rx="46" ry="46" fill="none" stroke="#d49b4b60" strokeWidth="2" strokeDasharray="4 4" />
          <ellipse cx="360" cy="220" rx="55" ry="55" fill="none" stroke="#d49b4b40" strokeWidth="1.5" strokeDasharray="3 5" />
          <circle cx="400" cy="148" r="8" fill="#d9f2f8" opacity="0.9" />
          <circle cx="388" cy="154" r="5" fill="#d9f2f8" opacity="0.75" />
          <ellipse cx="390" cy="210" rx="220" ry="120" transform="rotate(-65 390 210)" fill="none" stroke="#fcd34d80" strokeWidth="2" strokeDasharray="6 7" />
          <g transform="translate(485 110)">
            <path d="M-12 -18 L12 -18 L8 18 L-8 18 Z" fill="#ecd899" stroke="#fcd34d" />
            <rect x="-6" y="-8" width="12" height="16" fill="#333842" />
            <line x1="0" y1="-8" x2="0" y2="-28" stroke="#fcd34d" strokeWidth="2" />
          </g>
        </g> : mission === "magellan" ? <g>
          <circle cx="400" cy="250" r="115" fill="#b07d3b" stroke="#eab36850" strokeWidth="6" />
          <path d="M310 170 Q400 210 490 170 M290 230 Q400 270 510 230 M305 290 Q400 330 495 290 M330 340 Q400 375 470 340" fill="none" stroke="#fbd27845" strokeWidth="8" strokeDasharray="2 6" />
          <circle cx="430" cy="235" r="12" fill="#d97736" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="360" cy="280" r="9" fill="#c26a2b" stroke="#f59e0b" strokeWidth="1.5" />
          <g transform="translate(230 140)">
            <ellipse cx="0" cy="0" rx="24" ry="15" transform="rotate(-30)" fill="#d1d5db" stroke="#9ca3af" strokeWidth="2" />
            <line x1="0" y1="0" x2="16" y2="10" stroke="#f59e0b" strokeWidth="3" />
            <rect x="14" y="6" width="18" height="14" fill="#ca8a04" />
            <path d="M10 5 L130 90 L110 115 Z" fill="#fbbf2418" stroke="#fbbf2430" strokeDasharray="3 4" />
          </g>
          <ellipse cx="380" cy="250" rx="230" ry="135" transform="rotate(-20 380 250)" fill="none" stroke="#fbbf2470" strokeWidth="2" strokeDasharray="5 7" />
        </g> : mars ? <g>
          <ellipse cx="425" cy="255" rx="295" ry="210" fill={`url(#${mission}-world)`} stroke="#d6a07c55" strokeWidth="22" />
          <ellipse cx="425" cy="255" rx="265" ry="185" fill="none" stroke="#e3b79630" strokeWidth="2" />
          <path d="M180 25 205 78 242 118 312 195 274 221 252 203 236 174 209 160 192 122 166 82" fill="#735346" stroke="#d5ac8b60" strokeWidth="2" />
          <path d="m242 118 125 68-35 70-60-35Z" fill="#c4937055" stroke="#e1b08b90" />
          <path d="m247 127 91 70m-86-59 66 75m-59-66 32 69" fill="none" stroke="#e6b68b70" strokeWidth="2" />
          <path d="M480 325 Q430 310 408 365 T312 195 T200 125" fill="none" stroke="#f1c09a88" strokeWidth="2" strokeDasharray="6 9" />
          <g fill="#d9ae8c50"><ellipse cx="530" cy="186" rx="28" ry="12" /><ellipse cx="580" cy="280" rx="17" ry="9" /><ellipse cx="380" cy="290" rx="21" ry="11" /></g>
        </g> : mission === "osirisrex" ? <g>
          <path d="M112 365Q180 65 392 210T632 365M632 365Q740 310 664 115" fill="none" stroke="#c9a87680" strokeWidth="2" strokeDasharray="7 8" />
          <circle cx="112" cy="365" r="42" fill="#46708e" /><path d="m85 342 22 6 4 22 23 8-10 19-23-10-5-20-17-8Z" fill="#8eb7ab" />
          <path d="m337 129 69-10 67 46 15 68-42 63-75 5-49-53-8-72Z" fill="#77716c" stroke="#b0a398" strokeWidth="2" />
          <path d="m337 129 42 55 27-65 25 92 42-46-27 131-67-112-57 64 109-37 57 22" fill="none" stroke="#c9b9a044" strokeWidth="2" />
          <g fill="#494744"><ellipse cx="357" cy="213" rx="13" ry="9" /><ellipse cx="429" cy="166" rx="11" ry="8" /><ellipse cx="415" cy="260" rx="18" ry="9" /></g>
          <path d="m468 105 27 11-8 22-27-11Zm43 18 27 11-8 22-27-11Z" fill="#405d89" stroke="#a5b3c7" />
          <path d="m493 124 12 6-25 50" fill="none" stroke="#d5bd8e" strokeWidth="5" />
          <path d="m599 372 32-20 34 20-12 13h-43Z" fill="#d6ba98" stroke="#a88a67" strokeWidth="2" />
          <path d="m648 98 29-8 22 18-6 27-30 5-21-17Z" fill="#908175" />
          <circle cx="632" cy="365" r="66" fill="none" stroke="#c9a87630" />
        </g> : mission === "gaia" ? <g>
          <ellipse cx="400" cy="245" rx="335" ry="175" fill="#211b3d" stroke="#b4a0ed55" strokeWidth="2" />
          <path d="M72 231Q230 133 399 227T727 251" fill="none" stroke="#9d86d140" strokeWidth="74" />
          <path d="M78 224Q230 166 399 235T721 249" fill="none" stroke="#d0bced55" strokeWidth="20" />
          {Array.from({ length: 80 }, (_, index) => {
            const angle = index * 2.39996, radius = Math.sqrt((index + 1) / 81);
            return <circle key={index} cx={400 + Math.cos(angle) * radius * 315} cy={245 + Math.sin(angle) * radius * 158} r={1.2 + (index % 4) * 0.6} fill={index % 3 ? "#dfd2f0" : "#8fc6e3"} opacity={0.4 + (index % 3) * 0.2} />;
          })}
          <path d="m400 175 40-20-9 17m9-17-20-1m136 140 35 17-17 3m17-3-9-18" fill="none" stroke="#b4a0ed" strokeWidth="2" />
          <path d="m163 200 37 30 37-30m-37-30v60" fill="none" stroke="#b4a0ed80" strokeWidth="2" />
          <path d="m309 354 16-13 15 9 13-32 16 27 15-6 13 13" fill="none" stroke="#c7b3eb" strokeWidth="2" />
        </g> : mission === "kepler" ? <g>
          <path d="M176 150 416 165 632 290 280 380" fill="none" stroke="#b2a2de65" strokeWidth="2" strokeDasharray="6 9" />
          <path d="m96 89 160 22-10 116-160-23Z" fill="#29253e" stroke="#b2a2de80" strokeWidth="2" />
          {Array.from({ length: 12 }, (_, index) => <rect key={index} x={110 + index % 4 * 31} y={119 + Math.floor(index / 4) * 27} width="19" height="17" fill="#b2a2de55" />)}
          <circle cx="416" cy="165" r="67" fill="#e6bd7a" /><circle cx="447" cy="173" r="14" fill="#25263f" stroke="#cdbbe4" />
          <ellipse cx="632" cy="290" rx="98" ry="43" transform="rotate(-28 632 290)" fill="none" stroke="#b2a2de70" strokeWidth="2" />
          <circle cx="632" cy="290" r="23" fill="#d0a061" /><path d="m550 310 11 7-6 13-11-7Z" fill="#b2a2de" />
          <path d="M167 336V421H392" stroke="#b2a2de50" fill="none" />
          <path d="M173 357h20l9 38h21l9-38h42l9 38h21l9-38h42l9 38h21l9-38h10" fill="none" stroke="#c5b6ec" strokeWidth="3" />
        </g> : mission === "spitzer" ? <g>
          <path d="M168 185 400 140 624 270 320 385" fill="none" stroke="#e6a17b60" strokeWidth="2" strokeDasharray="6 9" />
          <g fill="#ad6f6140" stroke="#e6a17b40"><ellipse cx="156" cy="184" rx="89" ry="60" /><ellipse cx="197" cy="168" rx="61" ry="42" /><ellipse cx="124" cy="211" rx="51" ry="35" /></g>
          <path d="M313 168Q330 73 415 95T471 191Q425 228 358 196" fill="#d7785a25" stroke="#d5947560" strokeWidth="2" />
          <circle cx="400" cy="140" r="24" fill="#f5c991" /><path d="M400 102V178M362 140H438" stroke="#f5c99180" strokeWidth="2" />
          <ellipse cx="624" cy="270" rx="106" ry="54" transform="rotate(-23 624 270)" fill="none" stroke="#e6a17b60" strokeWidth="2" />
          <circle cx="624" cy="270" r="28" fill="#d6a076" /><circle cx="689" cy="235" r="11" fill="#91a4bd" /><circle cx="546" cy="312" r="8" fill="#c58e75" />
          <path d="M219 407H430M235 407Q264 263 302 407M274 407Q328 319 390 407" fill="none" stroke="#dfae88" strokeWidth="3" />
          <path d="M268 286V415M335 330V415" stroke="#b4c1dd70" strokeDasharray="4 6" />
        </g> : mission === "galileo" ? <g>
          <path d="M136 345Q120 125 350 185T410 270Q340 440 608 390" fill="none" stroke="#dfac7870" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx="136" cy="345" r="25" fill="#527990" /><path d="m118 330 20 7 5 20-19 6-8-17Z" fill="#a2baaa" />
          <ellipse cx="410" cy="270" rx="205" ry="130" transform="rotate(-23 410 270)" fill="none" stroke="#b3a4d540" />
          <circle cx="410" cy="270" r="79" fill="#cfad84" /><path d="M338 242Q410 262 482 242M332 272Q410 292 488 272M344 307Q410 319 476 307" fill="none" stroke="#8f6d5c" strokeWidth="10" /><ellipse cx="446" cy="301" rx="21" ry="10" fill="#ad6b54" />
          <circle cx="616" cy="150" r="32" fill="#d5c9b4" /><path d="m595 133 28 23-15 16m-3-50 10 25 19 7" fill="none" stroke="#a38478" strokeWidth="2" />
          <circle cx="713" cy="217" r="23" fill="#98938a" /><circle cx="656" cy="337" r="20" fill="#d6ac66" /><path d="m647 329 9 4 3 9" fill="none" stroke="#a25742" strokeWidth="4" />
          <path d="m270 167 24 4-5 35-24-4Z" fill="#c4a074" /><path d="m281 185-35-11m35 11 30-18m-31 33 7 28" stroke="#d5c9b4" strokeWidth="3" />
          <path d="m374 315 15-8 15 8-7 10h-16Z" fill="#e4d2b1" /><path d="m389 298v10" stroke="#e4d2b1" />
        </g> : mission === "curiosity" ? <g>
          <path d="M0 295 104 239 184 270 302 185 388 241 512 104 670 248 800 201V500H0Z" fill="#6c4b3c" />
          <path d="m302 185 45 65 41-9 124-137 67 111 45 3 46 30" fill="none" stroke="#c6987155" strokeWidth="5" />
          <path d="M0 343Q203 286 358 342T800 328V500H0Z" fill="#9b7051" />
          <path d="M0 390Q202 333 383 392T800 380M0 432Q230 375 462 429T800 425" stroke="#d2a37b50" strokeWidth="3" fill="none" />
          <path d="m210 307 109-35 51 35-114 45Z" fill="#ba9474" stroke="#6c4b3c" strokeWidth="2" /><path d="m238 302 51 20 48-33m-63-10 15 43-20 20" fill="none" stroke="#ead3a6" strokeWidth="2" />
          <path d="M144 375Q195 383 288 300T512 160Q576 219 640 345" fill="none" stroke="#f0cca680" strokeWidth="2" strokeDasharray="6 8" />
          <g transform="translate(627 320)"><path d="m-38-8 56-4 14 29-61 2Z" fill="#ddd0b6" /><path d="M0-10v-35h19v11H0M-32 9l-25 20 5 21" fill="none" stroke="#dfcba9" strokeWidth="5" /><g fill="#343034" stroke="#c3b096" strokeWidth="3"><circle cx="-28" cy="28" r="12" /><circle cx="0" cy="29" r="12" /><circle cx="29" cy="25" r="12" /></g></g>
        </g> : mission === "pioneer10" || mission === "pioneer11" ? <g>
          <circle cx="96" cy="350" r="25" fill="#527990" /><path d="m80 332 15 8 6 21 15 7-15 5-16-14Z" fill="#9ab6a8" />
          {Array.from({ length: 38 }, (_, index) => <circle key={index} cx={220 + (index % 6) * 19} cy={110 + index * 9 % 250} r={1.5 + index % 3} fill="#c5ae8670" />)}
          <path d={mission === "pioneer10" ? "M96 350Q215 350 272 265T456 180Q550 145 680 95" : "M96 350Q220 330 376 210Q340 85 220 100T608 335Q685 240 680 90"} fill="none" stroke="#e0c292b0" strokeWidth="3" strokeDasharray="7 8" />
          <g transform={mission === "pioneer10" ? "translate(456 180)" : "translate(376 210)"}>
            <circle r="48" fill="#c4a078" /><path d="M-44-16Q0-4 44-16M-48 4Q0 18 48 4M-40 26Q0 34 40 26" fill="none" stroke="#876953" strokeWidth="8" />
            <ellipse cx="18" cy="18" rx="12" ry="6" fill="#ad6858" />
          </g>
          {mission === "pioneer11" && <g transform="translate(608 335)"><ellipse rx="94" ry="31" transform="rotate(-25)" fill="none" stroke="#d8c29b90" strokeWidth="13" /><circle r="38" fill="#d2bb91" /><path d="M-80 37Q5 20 82-36" fill="none" stroke="#d8c29b" strokeWidth="10" /></g>}
          <path d="m660 75 30 10-10 30-30-10Z" fill="#d7c4a5" /><path d="m665 80 15 5-5 15-15-5Z" fill="#756552" />
          <path d="M618 71 641 78M616 95 637 95M637 119 648 107" stroke="#c7b59270" strokeWidth="2" />
        </g> : <g>
          <ellipse cx="360" cy="240" rx="252" ry="95" transform="rotate(-24 360 240)" fill="none" stroke="#c6ae8070" strokeWidth="39" />
          <ellipse cx="360" cy="240" rx="216" ry="78" transform="rotate(-24 360 240)" fill="none" stroke="#e3cfac50" strokeWidth="12" />
          <circle cx="360" cy="240" r="105" fill={`url(#${mission}-world)`} />
          <path d="M263 210q97 36 194 0M257 239q103 38 206 0M264 273q96 32 192 0" fill="none" stroke="#ac916755" strokeWidth="11" />
          <path d="M158 347Q350 380 576 176" fill="none" stroke="#eed8b6a0" strokeWidth="26" />
          <path d="M150 337Q350 370 581 165" fill="none" stroke="#6f6148" strokeWidth="4" />
          <circle cx="664" cy="130" r="41" fill="#c29b59" stroke="#ddb97855" strokeWidth="12" />
          <circle cx="184" cy="375" r="22" fill="#cbdde3" />
          <path d="m175 392-15 36m25-31 4 35m4-37 22 29" fill="none" stroke="#b2e0f280" strokeWidth="3" />
          <ellipse cx="360" cy="240" rx="340" ry="184" fill="none" stroke="#e4d7be30" strokeDasharray="5 10" />
        </g>}
      </svg>
      {content.stops.map((stop, index) => <button key={stop.name} type="button" className="mission-map-marker"
        style={{ left: `${MARKERS[mission][index][0]}%`, top: `${MARKERS[mission][index][1]}%` }}
        aria-label={`${index + 1}. ${stop.name}`} aria-pressed={selected === index} aria-controls={`${mission}-destination`}
        onClick={() => onSelect(index)}>{String(index + 1).padStart(2, "0")}</button>)}
      <span className="mission-map-coordinate" aria-hidden="true">{MAP_LABELS[mission]}</span>
    </div>
    <figcaption>{content.note}</figcaption>
  </figure>;
}

export default function MissionDiscovery({ mission, content }) {
  const [selected, setSelected] = useState(0);
  const { t } = useTranslation();
  const stop = content.stops[selected];
  return <section className="section" id="trajectory"><div className="wrap">
    <SectionHead eyebrow={content.eyebrow} title={content.title} sub={content.intro} />
    <div className="mission-destination-buttons" role="group" aria-label={content.choose}>
      {content.stops.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index}
        aria-controls={`${mission}-destination`} onClick={() => setSelected(index)}><span>0{index + 1}</span>{item.name}</button>)}
    </div>
    <div className="mission-discovery-grid">
      <DiscoveryMap mission={mission} selected={selected} onSelect={setSelected} content={content} />
      <article className="card mission-destination" id={`${mission}-destination`} aria-live="polite" aria-atomic="true">
        <div className="eyebrow">{content.detailLabel} / 0{selected + 1}</div>
        <h3>{stop.name}</h3><p>{stop.body}</p>
        <div className="mission-destination-fact"><strong>{stop.fact}</strong><span>{stop.factLabel}</span></div>
        <p>{stop.question}</p><a className="section-link" href={stop.source} target="_blank" rel="noopener noreferrer">{t("missionDetail.ui.readResearch")} ↗</a>
      </article>
    </div>
  </div></section>;
}
