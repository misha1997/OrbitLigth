const NASA = "https://science.nasa.gov/mission";

export const FLIGHT_CONTEXT = {
  spitzer: [
    "Spitzer orbited the Sun and gradually fell behind Earth. The scene turns with Earth so you can see the gap grow over the mission. Follow the dated samples to see how far the telescope had drifted by the time NASA decommissioned it in January 2020.",
    "Spitzer обертався навколо Сонця й поступово відставав від Землі. Сцена обертається разом із Землею, тож можна простежити, як збільшувалася відстань до телескопа аж до завершення місії в січні 2020 року.",
    "https://www.jpl.nasa.gov/news/press_kits/spitzer/quick-facts/",
  ],
  voyager: [
    "The two probes separate after their encounters with Saturn. Voyager 1’s passage by Titan took it out of the planets’ orbital plane. Voyager 2 continued to Uranus and Neptune. Choose a flyby to see the part of the sampled path around that date.",
    "Після зустрічей із Сатурном шляхи зондів розходяться. Проліт Титана вивів Voyager 1 із площини орбіт планет. Voyager 2 продовжив політ до Урана й Нептуна. Виберіть проліт, щоб побачити відповідну ділянку шляху.",
    `${NASA}/voyager/`,
  ],
  hubble: [
    "Hubble circles Earth roughly every 95 minutes. Earth regularly blocks part of the sky, so the observing schedule combines target visibility, sunlight restrictions and exposure time.",
    "Габбл обертається навколо Землі приблизно за 95 хвилин. Земля регулярно закриває частину неба, тому графік спостережень враховує видимість цілі, напрямок на Сонце й тривалість експозиції.",
    `${NASA}/hubble/observatory/`,
  ],
  jwst: [
    "Webb follows a halo orbit around the region of Sun–Earth L2. In the rotating view the Sun stays on the same side. This helps show how Webb keeps its sunshield between the instruments and the warm Sun–Earth–Moon side.",
    "Webb рухається гало-орбітою в області L2 системи Сонце—Земля. В обертовій системі відліку Сонце лишається з одного боку. Це допомагає зрозуміти, як екран відділяє холодні прилади від Сонця, Землі й Місяця.",
    "https://science.nasa.gov/asset/webb/webbs-orbit-at-sun-earth-lagrange-point-2-l2/",
  ],
  roman: [
    "The captured track begins during the transfer to L2. Near the end, focus on the telescope to see the commissioning leg. A wide field lets Roman survey large areas during successive observing windows.",
    "Запис починається під час перельоту до L2. Наприкінці наблизьте ділянку біля телескопа, щоб роздивитися етап налагодження. Широке поле зору дає Roman змогу оглядати великі ділянки неба за послідовні сеанси.",
    "https://science.nasa.gov/missions/roman-space-telescope/roman-commissioning/",
  ],
  parker: [
    "The Venus encounters lower Parker’s closest point to the Sun. Explore the recent orbits to see the repeated fast passes, or open the flight history to follow how the orbit changed since launch.",
    "Гравітаційні маневри біля Венери наблизили перигелій Parker до Сонця. На останніх орбітах видно повторні швидкі прольоти. Історія польоту показує, як орбіта змінювалася від запуску.",
    `${NASA}/parker-solar-probe/`,
  ],
  newhorizons: [
    "The Jupiter encounter shortened the journey to Pluto. After Pluto, the spacecraft continued to Arrokoth and now measures the outer heliosphere. The intervals around encounters use the dates present in the ephemeris.",
    "Маневр біля Юпітера скоротив шлях до Плутона. Далі апарат пролетів повз Аррокот і тепер досліджує зовнішню геліосферу. Для зближень переглядач показує відліки, доступні у файлі ефемерид.",
    `${NASA}/new-horizons/`,
  ],
  juno: [
    "The elongated polar orbit gives Juno a brief close view of Jupiter at each perijove. Select a point on the inward turn and use the close view to inspect that part of the orbit.",
    "Витягнута полярна орбіта дає Juno змогу ненадовго наближатися до Юпітера під час кожного перийовію. Виберіть відлік біля найближчої ділянки й роздивіться її в наближеному ракурсі.",
    "https://www.jpl.nasa.gov/missions/juno/",
  ],
  chandra: [
    "A deep elliptical Earth orbit keeps Chandra away from the radiation belts for much of each revolution. Those long observing intervals are valuable for gathering enough photons from faint X-ray sources.",
    "Завдяки витягнутій навколоземній орбіті Chandra проводить більшу частину оберту далеко від радіаційних поясів. Тривалі спостереження допомагають зібрати достатньо фотонів від тьмяних рентгенівських джерел.",
    "https://chandra.harvard.edu/about/",
  ],
  tess: [
    "TESS completes about two revolutions per lunar orbit. It takes long sequences of sky images farther from Earth and can transmit them during closer passes.",
    "За один оберт Місяця TESS робить приблизно два оберти. Далі від Землі він знімає тривалі серії кадрів, а під час ближчих прольотів передає їх на Землю.",
    `${NASA}/tess/`,
  ],
  europaclipper: [
    "The frame is centred on the Sun during the transfer. Dates on the timeline mark the Mars and Earth gravity assists. The displayed track stops at the last available sample. The Europa flyby sequence belongs to the later Jupiter phase.",
    "Під час перельоту траєкторію показано відносно Сонця. На часовій шкалі позначено маневри біля Марса й Землі. Лінія закінчується останнім доступним відліком. Серія прольотів Європи відбудеться вже на етапі роботи біля Юпітера.",
    `${NASA}/europa-clipper/mission-timeline/`,
  ],
  bepicolombo: [
    "The view is centred on Mercury. On 21 November 2026, the joined MPO and Mio spacecraft entered a 75-hour orbit after their thruster burn ended early. Once separated, Mio will study the magnetosphere while MPO maps the planet and probes its interior.",
    "Координати відлічуються від центра Меркурія. 21 листопада 2026 року зв’язка MPO та Mio вийшла на 75-годинну орбіту після дострокового завершення імпульсу. Після розділення Mio досліджуватиме магнітосферу, а MPO — поверхню й надра.",
    "https://bepicolombo.esac.esa.int/bscs-qla/home",
  ],
  hayabusa2: [
    "Follow the heliocentric flight from Ryugu to the capsule return and the Torifune flyby. The mission’s November 2026 update names 2015 BM510 as the planned next flyby target.",
    "Простежте геліоцентричний переліт від Рюґу до повернення капсули та прольоту Торіфуне. В оновленому плані місії від листопада 2026 року наступною ціллю прольоту визначено 2015 BM510.",
    "https://www.jaxa.jp/projects/files/youtube/hayabusa2-extended-mission/jaxa_doc01_20261117.pdf",
  ],
  euclid: [
    "Euclid’s large orbit near L2 gives its telescope a stable thermal environment for repeated survey exposures. In the rotating view, the apparent loop is the observed motion in a frame aligned with the Earth–Sun line.",
    "Велика орбіта біля L2 дає Euclid стабільні температурні умови для повторних знімків огляду. Петля в обертовому вигляді показує рух у системі відліку, орієнтованій уздовж лінії Земля—Сонце.",
    "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
  ],
  soho: [
    "SOHO follows an orbit around the sunward L1 region, where it can watch the Sun for long stretches. The rotating view keeps the direction toward the Sun fixed while showing the spacecraft’s actual sampled motion.",
    "SOHO рухається навколо області L1 з боку Сонця, звідки може спостерігати його тривалий час. В обертовій системі відліку напрямок до Сонця фіксований, а лінія показує рух за відліками ефемерид.",
    "https://soho.nascom.nasa.gov/about/",
  ],
  sdo: [
    "SDO’s inclined geosynchronous orbit has a period close to Earth’s sidereal rotation. The orbit supports long solar observing runs and a high-rate downlink to a dedicated ground station.",
    "Похила геосинхронна орбіта SDO має період, близький до зоряної доби Землі. Така орбіта дає змогу довго спостерігати Сонце й передавати великий потік даних на спеціалізовану наземну станцію.",
    "https://sdo.gsfc.nasa.gov/mission/",
  ],
  fermi: [
    "Fermi surveys the gamma-ray sky from low Earth orbit. As the observatory moves, Earth’s limb becomes a bright gamma-ray foreground that analysts account for when selecting observations.",
    "Fermi оглядає гамма-небо з низької навколоземної орбіти. Край земного диска є яскравим джерелом гамма-випромінювання, яке враховують під час відбору спостережень.",
    "https://fermi.gsfc.nasa.gov/ssc/data/analysis/documentation/Cicerone/Cicerone_Introduction/mission_overview.html",
  ],
  lro: [
    "The near-polar orbital geometry lets LRO pass over high latitudes while the Moon turns below. The narrow-angle cameras build a record of detailed strips that can be compared across observing passes.",
    "Майже полярна орбіта дає LRO змогу проходити над високими широтами, поки Місяць обертається під апаратом. Вузькокутні камери знімають детальні смуги, які можна зіставляти між прольотами.",
    `${NASA}/lro/`,
  ],
};
