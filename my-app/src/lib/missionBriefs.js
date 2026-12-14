// Short reading guides. Localized pairs are [English, Ukrainian].
const photo = (image, credit, source) => ({ image: `/parker/images/${image}.jpg`, credit, source });
const parkerSource = "https://science.nasa.gov/mission/parker-solar-probe/";
const parkerShield = "https://science.nasa.gov/missions/parker-solar-probe/10-things-to-know-about-parker-solar-probe/";
const mercuryIce = "https://science.nasa.gov/photojournal/water-ice-on-mercury/";
const mercuryCredit = "NASA / Johns Hopkins APL / Carnegie Institution of Washington";
const ryuguSource = "https://astrobiology.nasa.gov/news/results-from-ryugu/";
const euclidCredit = "ESA / Euclid / Euclid Consortium / NASA · J.-C. Cuillandre (CEA Paris-Saclay), G. Anselmi · CC BY-SA 3.0 IGO";

export const MISSION_BRIEFS = {
  parker: {
    agency: "NASA",
    intro: ["Parker samples the solar corona to learn how it heats up and how the solar wind accelerates.", "Parker досліджує сонячну корону зблизька, щоб з’ясувати, як вона нагрівається і що прискорює сонячний вітер."],
    facts: [["Target", "Ціль", "Solar corona", "Сонячна корона"], ["Heat shield", "Тепловий щит", "11.4 cm", "11,4 см"]],
    media: {
      model: { url: "/parker/models/parker.glb", direction: [1, 0.7, 1.2] },
      hero: "/parker/images/preview.jpg",
      sources: [{ label: "NASA · Parker Solar Probe", url: parkerSource }, { label: "NASA · Instruments", url: `${parkerSource}parker-solar-probe-instruments/` }],
      gallery: [photo("parker_corona_hd", "NASA / Johns Hopkins APL / Steve Gribben", parkerSource), photo("launch", "NASA / Bill Ingalls", parkerSource), photo("encapsulation", "NASA / Johns Hopkins APL", parkerSource)],
    },
    galleryTitles: [["Parker in the solar corona · illustration", "Parker у сонячній короні · ілюстрація"], ["Launch on Delta IV Heavy", "Запуск ракетою Delta IV Heavy"], ["Spacecraft inside its launch fairing", "Апарат у головному обтічнику"]],
    visual: {
      kind: "photo", title: ["How Parker stays cool", "Як Parker захищається від нагрівання"],
      description: ["A carbon composite shield faces the Sun. The instruments operate in the shadow behind it.", "Щит із вуглецевого композиту спрямований до Сонця. Прилади працюють у тіні за ним."],
      photo: photo("shield_installation", "NASA / Glenn Benson", "https://www.nasa.gov/image-article/heatshield-installed-parker-solar-probe/"),
      imageLabel: ["Installing Parker’s heat shield", "Монтаж теплового щита Parker"],
      readings: [["Sunward face", "Бік, повернутий до Сонця", "≈ 1,377 °C", "≈ 1 377 °C"], ["Instruments in shadow", "Прилади в тіні", "≈ 29 °C", "≈ 29 °C"]],
      note: ["NASA design temperatures. The photo shows assembly on Earth.", "Розрахункові температури NASA. На знімку — монтаж на Землі."],
      source: parkerShield,
    },
  },
  juno: {
    agency: "NASA",
    intro: ["Juno passes over Jupiter’s poles and probes the giant planet’s atmosphere, magnetic field and deep interior.", "Juno пролітає над полюсами Юпітера й досліджує атмосферу, магнітне поле та глибини газового гіганта."],
    facts: [["Arrival", "Прибуття", "2016"], ["Orbit", "Орбіта", "Polar", "Полярна"]],
    visual: {
      kind: "orbit", title: ["A close pass over Jupiter", "Близький проліт над Юпітером"],
      description: ["Compare the near and far ends of Juno’s elongated orbit.", "Порівняйте найближчу й найдальшу ділянки витягнутої орбіти Juno."],
      note: ["Schematic orbit. Distances and planet size are not to scale.", "Схема орбіти. Відстані та розмір планети показані не в масштабі."],
      source: "https://science.nasa.gov/mission/juno/juno-orbits/",
    },
  },
  chandra: {
    agency: "NASA · CXC",
    intro: ["Chandra observes X-rays from hot gas, supernova remnants and matter near black holes.", "Chandra спостерігає рентгенівське випромінювання гарячого газу, залишків наднових і речовини поблизу чорних дір."],
    facts: [["Light", "Діапазон", "X-rays", "Рентгенівський"], ["Optics", "Оптика", "4 mirror pairs", "4 пари дзеркал"]],
    visual: {
      kind: "optics", title: ["How Chandra focuses X-rays", "Як Chandra фокусує рентгенівські промені"],
      description: ["X-rays skim along nested mirrors. Two shallow reflections send them to the detector.", "Рентгенівські промені ковзають уздовж вкладених дзеркал. Після двох відбиттів під малими кутами вони потрапляють на детектор."],
      note: ["Schematic cross-section. Angles are exaggerated for clarity.", "Схематичний переріз. Кути перебільшено для наочності."],
      source: "https://chandra.harvard.edu/resources/illustrations/teleSchem.html",
    },
  },
  tess: {
    agency: "NASA · MIT",
    intro: ["TESS looks for planets around nearby bright stars by measuring small, repeated dips in starlight.", "TESS шукає планети біля яскравих сусідніх зір, вимірюючи невеликі повторювані спади їхньої яскравості."],
    facts: [["Cameras", "Камери", "4"], ["Method", "Метод", "Transit photometry", "Транзитна фотометрія"]],
    visual: {
      kind: "transit", title: ["A planet in the light curve", "Планета на кривій блиску"],
      description: ["Change the planet’s size to see how much starlight it blocks during a transit.", "Змініть розмір планети й подивіться, скільки світла зорі вона перекриває під час транзиту."],
      note: ["Illustrative transit across a uniformly bright star; the duration is held fixed. No observational data are used.", "Навчальна модель транзиту для рівномірно яскравої зорі з фіксованою тривалістю. Дані спостережень не використовуються."],
      source: "https://science.nasa.gov/mission/tess/",
    },
  },
  messenger: {
    agency: "NASA · Johns Hopkins APL",
    intro: ["The first spacecraft to orbit Mercury mapped its surface and found evidence of water ice in permanently shadowed polar craters.", "Перший апарат на орбіті Меркурія склав карту його поверхні й виявив ознаки водяного льоду в постійно затінених полярних кратерах."],
    facts: [["Mercury orbit", "Орбіта Меркурія", "2011–2015"], ["Finding", "Відкриття", "Polar water ice", "Водяний лід на полюсах"]],
    gallery: [{ image: "/messenger/images/mercury.jpg", credit: mercuryCredit, source: "https://images.nasa.gov/details/PIA16853", title: ["Mercury in enhanced colour", "Меркурій у підсилених кольорах"] }],
    visual: {
      kind: "photo", title: ["Water ice on Mercury", "Водяний лід на Меркурії"],
      photo: { image: "/messenger/images/north_pole_radar.jpg", credit: mercuryCredit, source: mercuryIce },
      description: ["Some crater floors near Mercury’s poles never see direct sunlight. Radar observations and MESSENGER measurements support the presence of ice there.", "На дно деяких кратерів біля полюсів Меркурія ніколи не потрапляє пряме сонячне світло. Радарні спостереження й вимірювання MESSENGER вказують на наявність льоду в цих місцях."],
      imageLabel: ["Mercury’s northern polar region", "Північна полярна область Меркурія"],
      note: ["Yellow marks radar-bright areas that show evidence of water ice.", "Жовтим позначено ділянки із сильним радарним відбиттям, де є ознаки водяного льоду."],
      source: "https://science.nasa.gov/photojournal/icy-view-of-prokofiev/",
    },
  },
  magellan: {
    agency: "NASA · JPL",
    intro: ["Magellan used radar to map Venus beneath its clouds and reveal volcanic plains, mountains and impact craters.", "Magellan за допомогою радара склав карту Венери під хмарами й роздивився вулканічні рівнини, гори та ударні кратери."],
    facts: [["Target", "Ціль", "Venus", "Венера"], ["Method", "Метод", "Radar mapping", "Радарне картографування"]],
    visual: {
      kind: "photo", index: 0, title: ["Venus beneath the clouds", "Венера під хмарами"],
      description: ["Radar echoes reveal features hidden to a visible-light camera. Brightness in a radar map depends on how strongly the surface returns the signal.", "Відбиті радіохвилі показують деталі, яких не бачить оптична камера. Яскравість радарної карти залежить від того, наскільки сильно поверхня відбиває сигнал."],
      imageLabel: ["Sif Mons · radar reconstruction", "Сіф Монс · радарна реконструкція"],
      imageSource: "https://science.nasa.gov/photojournal/venus-3-d-perspective-view-of-sif-mons/",
      note: ["A 3D view reconstructed from radar and elevation data. Colours are assigned.", "Тривимірний вигляд на основі радарних даних і висот. Кольори умовні."],
      source: "https://science.nasa.gov/mission/magellan/",
    },
  },
  bepicolombo: {
    agency: "ESA · JAXA",
    intro: ["BepiColombo brings two complementary orbiters to Mercury: one studies the planet, the other its magnetic surroundings.", "BepiColombo доправляє до Меркурія два орбітальні апарати: один вивчає саму планету, другий — її магнітне оточення."],
    facts: [["Target", "Ціль", "Mercury", "Меркурій"], ["Orbiters", "Орбітальні апарати", "MPO + Mio"]],
    visual: {
      kind: "orbiters", title: ["Two orbits, two viewpoints", "Дві орбіти, два погляди"],
      description: ["MPO maps the surface and interior; Mio samples fields and particles farther from the planet.", "MPO картографує поверхню та досліджує надра, а Mio вимірює поля й частинки далі від планети."],
      note: ["Schematic of the science orbits; shapes and sizes are illustrative.", "Схема наукових орбіт; форма й розміри умовні."],
      source: "https://www.esa.int/Science_Exploration/Space_Science/BepiColombo",
    },
  },
  hayabusa2: {
    agency: "JAXA",
    intro: ["Hayabusa2 collected material from asteroid Ryugu and brought it to Earth for laboratory analysis.", "Hayabusa2 зібрав речовину астероїда Рюґу й доставив її на Землю для лабораторного аналізу."],
    facts: [["Target", "Ціль", "Ryugu", "Рюґу"], ["Sample return", "Повернення зразків", "2020"]],
    gallery: [
      { image: "/hayabusa2/images/ryugu_onc.jpg", title: ["Ryugu seen by Hayabusa2", "Рюґу на знімках Hayabusa2"], source: ryuguSource,
        credit: "JAXA / University of Tokyo / Kochi University / Rikkyo University / Nagoya University / Chiba Institute of Technology / Meiji University / University of Aizu / AIST" },
      { image: "/hayabusa2/images/sample_nasa.jpg", title: ["A returned sample in the laboratory", "Доставлений зразок у лабораторії"], source: "https://www.nasa.gov/image-article/sample-of-asteroid-ryugu/", credit: "NASA" },
    ],
    visual: {
      kind: "sequence", icons: "samples", title: ["From Ryugu to the laboratory", "Від Рюґу до лабораторії"],
      description: ["Three stages explain how the sample made it to Earth.", "Три етапи показують, як зразки потрапили на Землю."],
      steps: [
        [["Survey the asteroid", "Обстежити астероїд"], ["Images helped the team choose sites for sampling.", "Знімки допомогли команді вибрати місця для відбору зразків."]],
        [["Collect material", "Зібрати речовину"], ["The spacecraft briefly touched the surface to collect particles.", "Апарат ненадовго торкнувся поверхні, щоб зібрати частинки."]],
        [["Return the samples", "Повернути зразки"], ["A sealed capsule carried the material through Earth’s atmosphere.", "Герметична капсула пронесла зразки крізь атмосферу Землі."]],
      ],
      source: "https://www.hayabusa2.jaxa.jp/en/",
    },
  },
  swift: {
    agency: "NASA",
    intro: ["The Neil Gehrels Swift Observatory caught gamma-ray bursts and quickly followed their fading light in X-rays, ultraviolet and visible light.", "Обсерваторія імені Ніла Герелса реєструвала гамма-сплески й швидко спостерігала їхнє згасання в рентгенівському, ультрафіолетовому та видимому світлі."],
    facts: [["Mission", "Місія", "2004–2026"], ["Targets", "Цілі", "Gamma-ray bursts", "Гамма-сплески"]],
    gallery: [
      { image: "/swift/images/bat.jpg", title: ["Swift hardware in a clean room", "Обладнання Swift у чистій кімнаті"], source: "https://swift.gsfc.nasa.gov/", credit: "NASA / GSFC" },
      { image: "/swift/images/afterglow.jpg", title: ["Swift during integration", "Swift під час складання"], source: "https://swift.gsfc.nasa.gov/", credit: "NASA / GSFC" },
    ],
    visual: {
      kind: "sequence", title: ["From burst to afterglow", "Від гамма-сплеску до післясвітіння"],
      description: ["Swift combined a wide-field trigger with fast pointing and follow-up observations.", "Swift поєднував пошук сплесків у широкому полі зору, швидкий розворот і подальші спостереження."],
      steps: [
        [["BAT detects the burst", "BAT виявляє сплеск"], ["The wide-field detector estimates where the gamma rays came from.", "Детектор із широким полем зору визначає напрямок, звідки надійшли гамма-промені."]],
        [["Swift turns", "Swift розвертається"], ["The spacecraft points its narrow-field telescopes at the source.", "Апарат спрямовує на джерело телескопи з вузьким полем зору."]],
        [["XRT and UVOT follow up", "XRT та UVOT спостерігають"], ["The telescopes track the fading afterglow in other wavelengths.", "Телескопи стежать за згасанням післясвітіння в інших діапазонах."]],
      ],
      source: "https://science.nasa.gov/mission/swift/",
    },
  },
  euclid: {
    agency: "ESA · Euclid Consortium",
    intro: ["Euclid measures galaxy shapes and distances to study how cosmic structure grew and how the expansion of the Universe changed.", "Euclid вимірює форми й відстані галактик, щоб зрозуміти, як формувалася структура Всесвіту та як змінювалося його розширення."],
    facts: [["Orbit", "Орбіта", "Sun–Earth L2", "Сонце — Земля, L2"], ["Instruments", "Прилади", "VIS + NISP"]],
    gallery: [{ image: "/euclid/images/perseus_esa.jpg", title: ["The Perseus galaxy cluster", "Скупчення галактик Персея"], credit: euclidCredit,
      source: "https://www.esa.int/media/euclid-s-view-of-the-perseus-cluster-of-galaxies-en-378044" }],
    visual: {
      kind: "lensing", title: ["How gravity changes galaxy shapes", "Як гравітація змінює видимі форми галактик"],
      description: ["Compare the same background galaxies before and after a foreground mass bends their light.", "Порівняйте ті самі фонові галактики до й після викривлення їхнього світла масою на передньому плані."],
      note: ["Illustration with exaggerated distortion. Euclid measures much subtler patterns across many galaxies.", "Схема з перебільшеним спотворенням. Euclid вимірює значно слабші зміни форми в багатьох галактиках."],
      source: "https://www.esa.int/media/weak-gravitational-lensing-how-euclid-maps-dark-matter",
    },
  },
};

export const briefText = (pair, isUk) => pair[isUk ? 1 : 0] ?? pair[0];
