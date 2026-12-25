const nasa = "https://science.nasa.gov/mission";
const mast = "https://archive.stsci.edu/missions-and-data";
const voyagerStatus = `${nasa}/voyager/where-are-voyager-1-and-voyager-2-now/`;
const lroEarthrise = "https://science.nasa.gov/resource/nasa-releases-new-high-resolution-earthrise-image/";
const changeLanding = "https://science.nasa.gov/resource/first-look-change-4/";
const changePhoto = "https://science.nasa.gov/image-article/apod-2019-january-5-yutu-2-on-the-farside/";

// Localized entries use the order English, Ukrainian.
export const MISSION_FIELD_GUIDE = {
  spitzer: {
    data: [
      ["IRSA · Spitzer Heritage Archive", "https://irsa.ipac.caltech.edu/applications/Spitzer/SHA/", ["Search by target, coordinates or observing program. Open calibrated IRAC and MIPS images or infrared spectra from IRS.", "Шукайте за об’єктом, координатами або програмою спостережень. В архіві доступні відкалібровані зображення IRAC і MIPS та інфрачервоні спектри IRS."]],
      ["IRSA · Data access and documentation", "https://irsa.ipac.caltech.edu/data/SPITZER/docs/spitzerdataarchives/", ["Look up observing logs and instrument handbooks, and find the tools for accessing the archive programmatically.", "Перегляньте журнали спостережень і довідники приладів та знайдіть інструменти програмного доступу до архіву."]],
    ],
  },
  voyager: {
    questions: [
      [["Where does interstellar space start?", "Де починається міжзоряний простір?"], ["The heliopause is the boundary where the outward solar wind meets interstellar plasma. Voyager 1 crossed it in 2012 and Voyager 2 in 2018. Both remain far inside the region where the Sun’s gravity influences distant objects.", "Геліопауза — межа, де потік сонячного вітру зустрічається з міжзоряною плазмою. Voyager 1 перетнув її у 2012 році, Voyager 2 — у 2018-му. Обидва зонди ще залишаються в області, де гравітація Сонця впливає на віддалені тіла."]],
      [["How can a wave instrument measure density?", "Як хвильовий прилад визначає густину плазми?"], ["Disturbances cause the free electrons surrounding the spacecraft to oscillate. The plasma wave instrument detects these oscillations. Their frequency gives the local electron density.", "Збурення змушують вільні електрони поблизу апарата коливатися. Хвильовий прилад реєструє ці коливання, а їхня частота дає змогу визначити місцеву густину електронів."]],
      [["Why does a reply take about two days?", "Чому відповідь іде близько двох діб?"], ["Voyager 1 reached one light-day from Earth in November 2026. A command and the first response make two journeys, so light travel alone takes about 48 hours.", "У листопаді 2026 року Voyager 1 віддалився від Землі на одну світлову добу. Команда й перша відповідь долають цей шлях двічі, тому лише поширення сигналу триває близько 48 годин."]],
    ],
    sources: [["NASA · Voyager", `${nasa}/voyager/`], ["NASA · Mission and instrument status", voyagerStatus], ["NASA PDS · Voyager", "https://pds-rings.seti.org/voyager/"]],
    data: [
      ["NASA · Voyager status", voyagerStatus, ["Compare the spacecraft positions and see which instruments are still reporting.", "Порівняйте положення зондів і дізнайтеся, які прилади продовжують роботу."]],
      ["NASA · DSN Now", "https://eyes.nasa.gov/dsn/", ["See what ground antennas are tracking at the moment.", "Перевірте, з якими апаратами зараз працюють наземні антени."]],
    ],
    gallery: [
      { image: "/voyager/images/preview.jpg", title: ["Voyager assembly at JPL", "Складання Voyager у JPL"], credit: "NASA / JPL-Caltech", source: `${nasa}/voyager/`, desc: ["Engineers prepare a Voyager spacecraft in the cleanroom at Jet Propulsion Laboratory before its 1977 launch.", "Інженери готують апарат Voyager у чистій кімнаті Лабораторії реактивного руху (JPL) перед запуском 1977 року."] },
      { image: "/voyager/images/pale-blue-dot.webp", title: ["Pale Blue Dot · Voyager 1", "Бліда блакитна цятка · Voyager 1"], credit: "NASA / JPL-Caltech", source: "https://science.nasa.gov/photojournal/pale-blue-dot-revisited/", desc: ["Earth is the tiny bright speck inside the band of scattered sunlight.", "Земля — крихітна світла цятка в смузі розсіяного сонячного світла."] },
      { image: "/voyager/images/neptune.webp", title: ["Neptune · Voyager 2", "Нептун · Voyager 2"], credit: "NASA / JPL-Caltech", source: "https://science.nasa.gov/photojournal/neptune-full-disk-view/", desc: ["Voyager 2 captured the Great Dark Spot and bright companion clouds during its 1989 encounter.", "Під час прольоту 1989 року Voyager 2 зафіксував Велику темну пляму та яскраві хмари поблизу неї."] },
    ],
  },
  hubble: {
    events: [
      ["1990-04-24", ["Launch aboard Discovery", "Запуск на шатлі Discovery"], ["STS-31 deployed Hubble into low Earth orbit the following day.", "Наступного дня екіпаж STS-31 вивів Hubble на низьку навколоземну орбіту."]],
      ["1993-12", ["First servicing mission", "Перше обслуговування"], ["Astronauts installed corrective optics and the WFPC2 camera, restoring sharp focus.", "Астронавти встановили коригувальну оптику й камеру WFPC2, відновивши різкість зображень."]],
      ["2009-05", ["Final shuttle servicing", "Останнє обслуговування шатлом"], ["WFC3 and COS joined the observatory. The crew repaired ACS and STIS.", "Обсерваторія отримала WFC3 і COS. Екіпаж відремонтував ACS і STIS."]],
      ["2024-06", ["One-gyro science operations", "Наукова робота з одним гіроскопом"], ["Hubble resumed observations using one gyro for pointing and kept another in reserve.", "Hubble відновив спостереження, використовуючи один гіроскоп для наведення і зберігаючи ще один у резерві."]],
    ],
    questions: [
      [["Why observe in ultraviolet from orbit?", "Навіщо спостерігати ультрафіолет з орбіти?"], ["Air absorbs much of the ultraviolet light reaching Earth. Hubble can use this light to trace hot young stars, energetic gas and matter between galaxies.", "Атмосфера поглинає значну частину ультрафіолету, що дістається Землі. За цим випромінюванням Hubble вивчає молоді гарячі зорі, збуджений газ і речовину між галактиками."]],
      [["How does Hubble hold its aim?", "Як Hubble утримує наведення?"], ["Reaction wheels rotate the telescope. Gyroscopes measure rotation and fine guidance sensors lock onto guide stars for long exposures.", "Маховики повертають телескоп. Гіроскопи вимірюють обертання, а датчики точного наведення захоплюють опорні зорі для тривалих експозицій."]],
      [["What do the colours in a Hubble image show?", "Що показують кольори на знімках Hubble?"], ["A finished colour image combines exposures taken through filters. Assigned colours can separate emission from different elements and show structures that overlap in ordinary visible light.", "Кольорове зображення складають зі знімків, отриманих крізь різні фільтри. Умовні кольори можуть виділяти випромінювання різних елементів і структури, що накладаються у видимому світлі."]],
    ],
    sources: [["NASA · Hubble", `${nasa}/hubble/`], ["NASA · Servicing missions", `${nasa}/hubble/observatory/servicing-missions/`], ["STScI · Hubble archive", `${mast}/hubble`]],
    data: [["MAST · Hubble", `${mast}/hubble`, ["Find observations and download calibrated files with instrument, filter and exposure metadata.", "Знайдіть спостереження та завантажте відкалібровані файли з даними про прилад, фільтр і тривалість експозиції."]]],
  },
  jwst: {
    events: [
      ["2021-12-25", ["Launch from Kourou", "Запуск із Куру"], ["An Ariane 5 placed Webb on a transfer toward the Sun–Earth L2 region.", "Ariane 5 відправила Webb на траєкторію до області L2 системи Сонце—Земля."]],
      ["2022-01-08", ["Primary mirror deployed", "Головне дзеркало розгорнуто"], ["Both mirror wings were locked in position after deployment.", "Після розгортання обидві бічні секції дзеркала зафіксували."]],
      ["2022-01-24", ["L2 orbit insertion", "Вихід на орбіту навколо L2"], ["A final correction put Webb on its operating halo orbit.", "Остання корекція вивела Webb на робочу гало-орбіту."]],
      ["2022-07-12", ["First science images", "Перші наукові зображення"], ["The release included a deep field, star-forming regions and an exoplanet spectrum.", "До випуску ввійшли зображення глибокого поля, областей зореутворення та спектр екзопланети."]],
    ],
    questions: [
      [["Why does Webb observe infrared light?", "Чому Webb спостерігає в інфрачервоному діапазоні?"], ["Light from distant early galaxies is stretched into the infrared as the universe expands. Infrared measurements also reveal cool objects and regions hidden by dust.", "Через розширення Всесвіту світло далеких ранніх галактик зміщується в інфрачервоний діапазон. Такі вимірювання також показують холодні об’єкти й області, приховані пилом."]],
      [["How can Webb examine an exoplanet’s air?", "Як Webb досліджує атмосферу екзопланети?"], ["During a transit, some starlight passes through the planet’s atmosphere. Comparing spectra during and outside transit shows wavelengths absorbed by gases.", "Під час транзиту частина світла зорі проходить крізь атмосферу планети. Порівняння спектрів у транзиті та поза ним показує, які довжини хвиль поглинули гази."]],
      [["Is L2 a stationary parking spot?", "Чи стоїть телескоп нерухомо в точці L2?"], ["L2 marks a balance in a frame rotating with Earth around the Sun. Webb follows a three-dimensional halo orbit around that region and uses occasional corrections.", "L2 позначає рівновагу в системі відліку, що обертається разом із Землею навколо Сонця. Webb рухається просторовою гало-орбітою навколо цієї області й періодично коригує курс."]],
    ],
    sources: [["NASA · Webb", `${nasa}/webb/`], ["NASA · Webb’s orbit", `${nasa}/webb/orbit/`], ["STScI · Webb archive", `${mast}/jwst`]],
    data: [["MAST · Webb", `${mast}/jwst`, ["Search public images, spectra and time-series observations by target, instrument or observing program.", "Шукайте відкриті зображення, спектри й часові ряди за об’єктом, приладом або програмою спостережень."]]],
  },
  roman: {
    events: [
      ["2026-08-30", ["Launch aboard Falcon Heavy", "Запуск на Falcon Heavy"], ["Roman departed Kennedy Space Center LC-39A toward Sun–Earth L2, roughly eight months ahead of its baseline schedule.", "Roman вирушив із майданчика LC-39A Космічного центру Кеннеді до точки L2 приблизно на 8 місяців раніше початкового графіка."]],
      ["2026-10-22", ["Final commissioning phase begins", "Початок фінальної фази калібрування"], ["After WFI detector verification and optical alignment, teams began science commissioning exposures.", "Після перевірки детекторів WFI та вирівнювання оптики команда перейшла до тестових наукових експозицій."]],
      ["2026-12-07", ["First seven images unveiled at AGU26", "Представлено перші сім знімків на AGU26"], ["NASA released Roman’s debut panoramas: a 10-gigapixel Milky Way core mosaic, Carina Nebula, Orion Nebula, Fornax A, Abell 3128, LMC core, and a Beta Carinae coronagraph demonstration.", "NASA оприлюднила дебютні панорами Roman: 10-гігапіксельний центр Чумацького Шляху, туманності Кіля та Оріона, Піч A, Abell 3128, ВМХ і тест коронографа на Бета Кіля."]],
      ["2026-12-08", ["Arrival in Sun–Earth L2 halo orbit", "Вихід на робочу орбіту навколо L2"], ["A precise 6-second insertion burn using under 1 kg of propellant settled Roman into its operational quasi-halo orbit around L2.", "Точний 6-секундний маневр (<1 кг пального) вивів Roman на робочу квазігало-орбіту навколо точки L2."]],
      ["2026-12-22", ["Coronagraph exceeds 10-million× starlight-suppression goal", "Коронограф перевищив мету пригнічення світла (>10 млн×)"], ["The Coronagraph Instrument blocked light from Beta Carinae and 11 Ursae Minoris by a factor of over 10 million, surpassing its key technology-demonstration threshold.", "Коронограф CGI послабив світло Бета Кіля й 11 Малої Ведмедиці більш ніж у 10 мільйонів разів, перевершивши ключовий технологічний поріг."]],
      ["2027-01-01", ["Planned start of formal science operations", "Запланований старт регулярних наукових оглядів"], ["Core Community Surveys and general-observer science programmes formally begin at the start of 2027.", "На початку 2027 року стартують основні наукові огляди WFI та програми відкритих спостережень."]],
    ],
    questions: [
      [["How does Roman map dark matter?", "Як Roman картографує темну матерію?"], ["The masses between us and distant galaxies bend light slightly. Coherent distortions in many galaxy shapes show how matter is distributed along the lines of sight.", "Маса між нами й далекими галактиками трохи викривляє шлях світла. Узгоджені спотворення форми багатьох галактик показують розподіл речовини вздовж променів зору."]],
      [["How does microlensing reveal planets?", "Як мікролінзування виявляє планети?"], ["A foreground star temporarily magnifies light from a background star. A planet around the foreground star can add a short feature to the brightness curve.", "Ближча зоря тимчасово підсилює світло фонової зорі. Планета біля ближчої зорі може додати коротку особливість до кривої блиску."]],
      [["Why fly both WFI and a coronagraph?", "Навіщо Roman ширококутний прилад і коронограф?"], ["WFI records large areas for statistical surveys. The coronagraph observes individual systems to demonstrate high-contrast imaging — having already exceeded a 10-million× starlight suppression factor in December 2026.", "WFI знімає великі ділянки неба для статистичних оглядів. Коронограф спостерігає окремі системи для відпрацювання висококонтрастного знімання — у грудні 2026 року він уже перевершив поріг пригнічення світла зорі в понад 10 мільйонів разів."]],
    ],
    sources: [
      ["NASA · Roman First Images", `${nasa}/roman-space-telescope/first-images/`],
      ["NASA · Coronagraph achieves key goal", "https://science.nasa.gov/blogs/roman/2026/12/22/nasas-roman-coronagraph-achieves-key-goal/"],
      ["NASA · Arrival at L2", "https://science.nasa.gov/blogs/roman/2026/12/11/nasas-roman-completes-orbital-insertion-burn-arrives-at-l2/"],
      ["NASA · Commissioning", "https://science.nasa.gov/blogs/roman/2026/10/22/nasas-roman-space-telescope-enters-final-commissioning-phase/"],
    ],
    data: [
      ["NASA · Roman First Images Archive", `${nasa}/roman-space-telescope/first-images/`, ["Browse full-resolution mosaics and zoomable panoramas from Roman’s December 2026 unveiling.", "Перегляньте повнорозмірні мозаїки та панорами з грудневої презентації перших знімків Roman."]],
      ["STScI · Roman Science Operations Center", "https://www.stsci.edu/roman", ["Find documentation, data-access guidance and tools for working with survey products.", "Перегляньте документацію, інструкції з доступу до даних та інструменти для роботи з матеріалами оглядів."]],
    ],
  },
  newhorizons: {
    events: [
      ["2006-01-19", ["Launch from Cape Canaveral", "Запуск із мису Канаверал"], ["The spacecraft departed on a fast trajectory toward the outer Solar System.", "Зонд вирушив швидкою траєкторією до зовнішньої частини Сонячної системи."]],
      ["2007-02-28", ["Jupiter gravity assist", "Гравітаційний маневр біля Юпітера"], ["The flyby increased the spacecraft’s speed and gave the team a chance to rehearse observations.", "Проліт збільшив швидкість апарата й дав команді нагоду відпрацювати спостереження."]],
      ["2015-07-14", ["Pluto and its moons", "Плутон і його супутники"], ["The encounter revealed glaciers of nitrogen ice, varied terrain and layers of haze.", "Під час прольоту апарат виявив льодовики з азотного льоду, різноманітний рельєф і шари серпанку."]],
      ["2019-01-01", ["Arrokoth flyby", "Проліт Аррокота"], ["The close images resolved the two lobes of a primitive Kuiper Belt body.", "Знімки зблизька показали дві частини первісного тіла пояса Койпера."]],
    ],
  },
  juno: {
    events: [
      ["2011-08-05", ["Launch", "Запуск"], ["An Atlas V sent Juno on a five-year journey to Jupiter.", "Atlas V відправила Juno у п’ятирічну подорож до Юпітера."]],
      ["2013-10-09", ["Earth gravity assist", "Гравітаційний маневр біля Землі"], ["Juno returned past Earth to gain the speed needed for Jupiter.", "Juno знову пройшов біля Землі, щоб набрати потрібну швидкість для польоту до Юпітера."]],
      ["2016-07-05", ["Jupiter orbit insertion (UTC)", "Вихід на орбіту Юпітера (UTC)"], ["A braking burn captured Juno into an elongated orbit over the poles.", "Гальмівний імпульс вивів Juno на витягнуту полярну орбіту."]],
      ["2021-06-07", ["Ganymede flyby", "Проліт Ганімеда"], ["The close encounter returned data on the moon and shortened Juno’s orbital period.", "Зближення дало нові дані про супутник і скоротило період обертання Juno."]],
      ["2023-12-30", ["First close Io flyby", "Перший близький проліт Іо"], ["The extended mission brought Juno within about 1,500 km of the volcanic moon.", "Під час розширеної місії Juno пройшов приблизно за 1 500 км від вулканічного супутника."]],
    ],
  },
  chandra: {
    events: [
      ["1999-07-23", ["Launch aboard Columbia", "Запуск на шатлі Columbia"], ["STS-93 carried Chandra into space before an upper stage boosted the observatory.", "STS-93 доправив Chandra в космос, після чого розгінний блок підняв орбіту обсерваторії."]],
      ["1999-08", ["First X-ray observations", "Перші рентгенівські спостереження"], ["Early images resolved structure in Cassiopeia A, the debris from a stellar explosion.", "На перших зображеннях вдалося розрізнити структуру Кассіопеї A, залишку зоряного вибуху."]],
      ["2006-08", ["Bullet Cluster results", "Результати дослідження Скупчення Куля"], ["Chandra showed where the collision slowed the hot gas. Lensing mapped most of the mass elsewhere.", "Chandra показала, де зіткнення сповільнило гарячий газ. Гравітаційне лінзування виявило, що основна маса зосереджена в інших місцях."]],
      ["2024-07-23", ["25 years of observations", "25 років спостережень"], ["The Chandra team marked the anniversary with a collection of 25 images.", "Команда Chandra відзначила річницю добіркою з 25 зображень."]],
    ],
  },
  tess: {
    events: [
      ["2018-04-18", ["Launch", "Запуск"], ["A Falcon 9 carried TESS toward its high Earth orbit.", "Falcon 9 відправила TESS до високої навколоземної орбіти."]],
      ["2018-07-25", ["Science survey begins", "Початок наукового огляду"], ["TESS began recording brightness measurements in its first observing sector.", "TESS почав вимірювати блиск зір у першому секторі спостережень."]],
      ["2020-01", ["TOI 700 d announced", "Оголошено про TOI 700 d"], ["The Earth-size planet was identified in its star’s habitable zone. Follow-up by Spitzer helped confirm the transit.", "Планету розміром із Землю виявили в зоні придатності до життя її зорі. Додаткові спостереження Spitzer допомогли підтвердити транзит."]],
      ["2020-07", ["First extended survey", "Перший розширений огляд"], ["After the prime survey, TESS revisited parts of the sky and shortened the cadence of full-frame images.", "Після основного огляду TESS повторно спостерігав частини неба й скоротив інтервал між повнокадровими знімками."]],
    ],
  },
  euclid: {
    data: [
      ["ESA · Euclid Science Archive", "https://euclid.esac.esa.int/sas/", ["Explore public data releases and search calibrated imaging and catalogue products.", "Перегляньте публічні випуски й шукайте відкалібровані зображення та каталоги."]],
      ["ESA · DR1-Foundation", "https://euclid.esac.esa.int/dr/dr1/expsup/", ["Read the documentation for the November 2026 survey release and the data quality and selection notes.", "Прочитайте документацію до випуску за листопад 2026 року й пояснення щодо якості та відбору даних."]],
    ],
  },
  curiosity: {
    data: [
      ["NASA · Curiosity location map", `${nasa}/msl-curiosity/location-map/`, ["Trace the rover’s route in Gale Crater and follow its climb up Mount Sharp.", "Простежте маршрут ровера в кратері Ґейл і підйом на гору Шарп."]],
    ],
  },
  perseverance: {
    data: [
      ["NASA · Perseverance location map", `${nasa}/mars-2020-perseverance/location-map/`, ["Explore the route through Jezero Crater from an orbital base map.", "Дослідіть маршрут кратером Єзеро на карті з орбітальних знімків."]],
    ],
  },
  lro: {
    name: ["Lunar Reconnaissance Orbiter", "Lunar Reconnaissance Orbiter"],
    tagline: ["A close look at the Moon", "Місяць зблизька"],
    intro: ["LRO maps lunar terrain, temperatures and radiation. Its observations reveal changes on the surface and help mission teams evaluate landing sites, slopes and potential resources such as polar ice.", "LRO картографує місячний рельєф, температуру й радіацію. Спостереження показують зміни поверхні й допомагають оцінювати місця посадки, схили та потенційні ресурси, зокрема полярний лід."],
    badge: ["NASA · Lunar orbiter", "NASA · Місячний орбітальний апарат"],
    gallery: [
      { image: "/lro/images/preview.jpg", title: ["LRO in lunar orbit · illustration", "LRO на орбіті Місяця · ілюстрація"], credit: "NASA / GSFC", source: "https://science.nasa.gov/lunar-science/programs/lunar-reconnaissance-orbiter/" },
      { image: "/lro/images/earthrise.jpg", title: ["Earthrise over Compton crater", "Схід Землі над кратером Комптон"], credit: "NASA / GSFC / Arizona State University", source: lroEarthrise, desc: ["Composite of narrow-angle detail and wide-angle colour from October 2015.", "Композиція з вузькокутних деталей і ширококутних кольорових даних за жовтень 2015 року."] },
    ],
    events: [
      ["2009-06-18", ["Launch with LCROSS", "Запуск разом із LCROSS"], ["An Atlas V carried both spacecraft toward the Moon.", "Atlas V відправила обидва апарати до Місяця."]],
      ["2009-06-23", ["Lunar orbit insertion", "Вихід на орбіту Місяця"], ["LRO fired its engine on the lunar far side to enter orbit.", "LRO увімкнув двигун над зворотним боком Місяця й вийшов на орбіту."]],
      ["2011-11", ["Global elevation mapping", "Глобальна карта висот"], ["NASA released a near-global terrain map built from laser ranges.", "NASA опублікувала майже глобальну карту рельєфу, побудовану за лазерними вимірюваннями."]],
      ["2015-10-12", ["Earthrise observations", "Знімання сходу Землі"], ["LROC captured views later combined into a colour Earthrise over the Moon.", "Камери LROC отримали кадри, з яких згодом склали кольорове зображення сходу Землі над Місяцем."]],
    ],
    questions: [
      [["Why are some polar craters permanently dark?", "Чому деякі полярні кратери залишаються в темряві?"], ["The Sun stays low on the lunar polar horizon. The walls of some deep craters block direct sunlight year-round. Diviner measures these cold environments and helps identify sites where ice could persist.", "Біля місячних полюсів Сонце підіймається невисоко. Стінки деяких глибоких кратерів цілий рік затуляють пряме сонячне світло. Diviner вимірює температуру й допомагає знайти місця, де може зберігатися лід."]],
      [["Why combine a camera with a laser altimeter?", "Навіщо поєднувати камеру й лазерний висотомір?"], ["A camera records reflectance and shadows. Timing returning laser pulses gives a separate measurement of surface height. Combining these data helps identify slopes and obstacles for landing.", "Камера реєструє відбивну здатність і тіні. Час повернення лазерного імпульсу дає окремий вимір висоти. Поєднання цих даних показує схили й перешкоди на місці посадки."]],
      [["How can LRO spot recent impacts?", "Як LRO помічає свіжі сліди зіткнень?"], ["Scientists compare repeat images taken under similar lighting. A new crater and its ejecta stand out when the older and newer views are aligned.", "Дослідники зіставляють повторні знімки з подібним освітленням. Після вирівнювання кадрів стають помітними новий кратер і викинута з нього речовина."]],
    ],
    sources: [["NASA · LRO", `${nasa}/lro/`], ["NASA · Spacecraft and instruments", `${nasa}/lro/spacecraft-and-instruments/`], ["NASA · Mission history", `${nasa}/lro/about/`]],
    data: [["LROC · QuickMap", "https://quickmap.lroc.asu.edu/", ["Compare lunar imagery and terrain layers, including landing sites and previously mapped features.", "Порівняйте шари знімків і рельєфу Місяця, зокрема місця посадок і картографовані об’єкти."]], ["NASA PDS · LRO", "https://pds-geosciences.wustl.edu/missions/lro/", ["Download instrument products, calibration information and supporting documentation.", "Завантажте дані приладів, відомості про калібрування та супровідну документацію."]]],
  },
  change4: {
    name: ["Chang’e 4 and Yutu-2", "Chang’e 4 і Yutu-2"],
    tagline: ["First landing on the lunar far side", "Перша посадка на зворотному боці Місяця"],
    intro: ["The lander and its rover reached Von Kármán crater in the South Pole–Aitken basin in January 2019. Yutu-2 examined rocks and surface layers while Queqiao relayed the mission’s communications. Recent operating status is unconfirmed.", "Посадковий апарат із ровером дістався кратера фон Кармана в басейні Південний полюс — Ейткен у січні 2019 року. Yutu-2 вивчав породи й поверхневі шари, а Queqiao ретранслював зв’язок місії. Поточний стан роботи апаратів не підтверджено."],
    badge: ["CNSA · Lander and rover", "CNSA · Посадковий апарат і ровер"],
    gallery: [
      { image: "/change4/images/preview.jpg", title: ["Yutu-2 photographed from the lander", "Yutu-2 на знімку з посадкового апарата"], credit: "CNSA", source: changePhoto },
      { image: "/change4/images/landing.jpg", title: ["Landing region seen from lunar orbit", "Район посадки з місячної орбіти"], credit: "NASA / GSFC / Arizona State University", source: changeLanding },
    ],
    events: [
      ["2018-05-20", ["Queqiao launch", "Запуск Queqiao"], ["The relay launched ahead of the landing mission to establish communications over the far side.", "Ретранслятор запустили до посадкової місії, щоб забезпечити зв’язок зі зворотним боком Місяця."]],
      ["2018-12-07", ["Chang’e 4 launch (UTC)", "Запуск Chang’e 4 (UTC)"], ["A Long March 3B carried the lander and Yutu-2 into space.", "Ракета Long March 3B вивела в космос посадковий апарат і Yutu-2."]],
      ["2019-01-03", ["Landing and rover deployment", "Посадка й виїзд ровера"], ["Chang’e 4 became the first spacecraft to land softly on the far side. Yutu-2 then rolled down the lander’s ramps.", "Chang’e 4 першим здійснив м’яку посадку на зворотному боці Місяця. Згодом Yutu-2 з’їхав із платформи по пандусах."]],
      ["2020-02", ["First subsurface profiles published", "Опубліковано перші профілі підповерхневих шарів"], ["A study using Yutu-2 radar traced layers in the deposits beneath the traverse.", "Дослідження за даними радара Yutu-2 простежило шари відкладів під маршрутом ровера."]],
    ],
    questions: [
      [["Why does the far side need a relay?", "Навіщо на зворотному боці потрібен ретранслятор?"], ["The Moon’s body blocks the direct radio path from the landing site to Earth. An orbit near the Earth–Moon L2 region lets Queqiao see both sides of the link.", "Тіло Місяця перекриває прямий радіозв’язок від місця посадки до Землі. Орбіта поблизу L2 системи Земля—Місяць дає Queqiao змогу підтримувати обидві ланки зв’язку."]],
      [["What is buried beneath the rover’s tracks?", "Що приховано під маршрутом ровера?"], ["Radar echoes mark changes in materials. The time between echoes helps estimate the thickness of regolith and deposits from earlier impacts.", "Відбиті радарні сигнали позначають переходи між матеріалами. Час між відгуками допомагає оцінити товщину реголіту й відкладів від давніх зіткнень."]],
      [["What makes Von Kármán crater useful?", "Чим цікавий кратер фон Кармана?"], ["The crater’s floor lies within a giant ancient impact basin. Its surface records a mixture of local material and debris excavated by other impacts, so geological context is essential when interpreting the rover’s spectra.", "Дно кратера лежить усередині давнього гігантського ударного басейну. На поверхні змішані місцеві породи й викиди інших зіткнень, тому для тлумачення спектрів ровера потрібен геологічний контекст."]],
    ],
    sources: [["NASA · Lunar mission record", "https://science.nasa.gov/moon/missions/"], ["LROC · Orbital view of the landing site", changeLanding], ["Science Advances · Radar profiles", "https://doi.org/10.1126/sciadv.aay6898"]],
    data: [["LROC · Landing site observations", changeLanding, ["Compare the lander’s location with the walls and floor of Von Kármán crater.", "Зіставте місце посадки зі стінками й дном кратера фон Кармана."]]],
  },
};
