const pioneer = {
  drawing: "M92 53Q150 113 208 53H92Z M148 39V81 M123 100H175L188 137H112Z M112 126L54 145H35 M188 126L246 145H266 M125 121L76 93M148 138V168",
  parts: [
    [50, 30, "High-gain dish", "Спрямована антена", "The dish transmitted data and received commands. The probe spun for stability while keeping its antenna axis aimed toward Earth.", "Тарілка передавала дані й приймала команди. Апарат стабілізувався обертанням і тримав вісь антени спрямованою на Землю."],
    [18, 72, "Radioisotope power", "Радіоізотопне живлення", "Generators mounted on booms supplied electricity far from the Sun. Their declining output eventually limited radio operations.", "Генератори на виносних штангах забезпечували електрику далеко від Сонця. Зі зниженням їхньої потужності можливості радіозв’язку скоротилися."],
  ],
};

export const ARCHIVED_MISSION_ANATOMY = {
  cassini: {
    source: "https://science.nasa.gov/mission/cassini/spacecraft/cassini-orbiter/",
    drawing: "M86 49Q150 115 214 49H86Z M150 35V80 M122 92H176L188 143H111Z M113 106L66 135L41 154 M181 115L234 137 M131 143L123 166H175L168 143 M104 97L65 102L52 120H94Z",
    parts: [
      [50, 28, "High-gain antenna", "Спрямована антена", "The large dish linked Cassini to Earth and served as the antenna for radar studies of Titan.", "Велика тарілка забезпечувала зв’язок із Землею і працювала як антена радара для досліджень Титана."],
      [24, 54, "Huygens probe", "Зонд «Гюйгенс»", "The attached probe separated at Saturn and descended through Titan’s atmosphere, returning measurements during its descent and after landing.", "Зонд відокремився біля Сатурна й спустився крізь атмосферу Титана, передаючи вимірювання під час спуску та після посадки."],
      [48, 63, "Remote-sensing instruments", "Прилади дистанційних спостережень", "The ISS cameras and several spectrometers studied the rings, clouds and moons in different bands of light.", "Камери ISS і кілька спектрометрів досліджували кільця, хмари та супутники в різних діапазонах світла."],
    ],
  },
  osirisrex: {
    source: "https://science.nasa.gov/mission/osiris-rex/in-depth/",
    drawing: "M111 83H187V150H111Z M111 102L45 80L28 105L111 130 M187 102L250 80L271 105L187 130 M120 83Q149 36 179 83Z M144 150L176 169L222 152L244 168 M232 169H257 M113 110H187",
    parts: [
      [50, 35, "Sample return capsule", "Капсула повернення зразків", "A heat shield and parachutes protected the material from Bennu as the capsule returned through Earth’s atmosphere.", "Теплозахисний екран і парашути захищали матеріал Бенну під час повернення капсули крізь атмосферу Землі."],
      [74, 79, "TAGSAM sampling arm", "Рука відбору зразків TAGSAM", "The arm touched the surface briefly. A burst of nitrogen moved loose material into the collection head.", "Рука коротко торкнулася поверхні. Потік азоту перемістив сипкий матеріал у головку пробовідбірника."],
      [44, 58, "OCAMS imaging suite", "Комплекс камер OCAMS", "Three cameras mapped the asteroid and documented the collection event, including the surface around the sampling site.", "Три камери картографували астероїд і документували відбір зразків, зокрема поверхню навколо місця контакту."],
    ],
  },
  gaia: {
    source: "https://www.esa.int/Science_Exploration/Space_Science/Gaia/Spacecraft_overview",
    drawing: "M92 102L109 52Q150 31 190 52L208 102H92Z M117 66L144 84M171 64L145 84 M113 103H186V145H113Z M31 149L111 132H187L267 149L195 174H103Z M50 156H246 M65 159L128 143 M233 159L172 143",
    parts: [
      [41, 32, "Twin telescopes", "Два телескопи", "Two viewing directions fed a common focal plane. Repeated crossings of the same stars made precise position and motion measurements possible.", "Два напрями спостереження сходилися в спільній фокальній площині. Повторні вимірювання тих самих зір давали їхні точні положення й рухи."],
      [51, 45, "CCD focal plane", "Фокальна площина з ПЗЗ", "The shared detector array recorded star images as Gaia rotated. Timing the transit across the detectors constrained each star’s direction.", "Спільна матриця записувала зображення зір під час обертання Gaia. Час проходження через детектори допомагав визначити напрямок на зорю."],
      [81, 77, "Sunshield", "Сонцезахисний екран", "The deployable shield kept direct sunlight off the payload and carried solar cells on its illuminated side.", "Розгортний екран захищав прилади від прямого сонячного світла. На освітленому боці були сонячні елементи."],
    ],
  },
  kepler: {
    source: "https://science.nasa.gov/resource/kepler-spacecraft/",
    drawing: "M110 39Q150 22 189 39V125L202 135V160H97V135L110 125Z M110 39Q150 58 189 39 M119 63Q150 74 180 63 M119 101H180 M120 116H179 M99 147L59 154L76 95L110 78 M202 147L235 140L219 94L189 78",
    parts: [
      [49, 20, "Schmidt photometer", "Фотометр Шмідта", "Its wide field allowed the spacecraft to monitor a large set of stars in the same pointing.", "Широке поле зору давало змогу стежити за великою кількістю зір одночасно."],
      [50, 51, "Detector array", "Матриця детекторів", "The detectors measured small changes in stellar brightness over time. Repeating dips could indicate a planet crossing a star.", "Детектори вимірювали невеликі зміни яскравості зір. Повторювані спади могли вказувати на проходження планети перед зорею."],
      [49, 74, "Reaction wheels", "Маховики орієнтації", "The wheels kept images stable on the detectors. After failures, the K2 mission balanced solar pressure with the remaining wheels and thruster corrections.", "Маховики утримували зображення на детекторах. Після відмов місія K2 урівноважувала сонячний тиск рештою маховиків і корекціями двигунами."],
    ],
  },
  pioneer10: {
    ...pioneer, source: "https://science.nasa.gov/mission/pioneer-10/",
    parts: [...pioneer.parts, [51, 57, "Imaging photopolarimeter", "Фотополяриметр", "The instrument used the spinning platform to scan Jupiter and measured brightness and polarisation in reflected light.", "Прилад використовував обертання апарата для сканування Юпітера та вимірював яскравість і поляризацію відбитого світла."]],
  },
  pioneer11: {
    ...pioneer, source: "https://science.nasa.gov/mission/pioneer-11/",
    parts: [...pioneer.parts, [51, 57, "Fields and particles instruments", "Прилади полів і частинок", "Measurements of particles and magnetic fields revealed changes at the boundaries of Jupiter’s magnetosphere and helped characterise the environment near Saturn.", "Вимірювання частинок і магнітного поля виявили зміни на межах магнітосфери Юпітера й допомогли описати середовище біля Сатурна."]],
  },
  galileo: {
    source: "https://science.nasa.gov/mission/galileo/",
    drawing: "M97 51Q148 107 201 51M97 51L148 44L201 51M148 40V103M114 108H182V142H114Z M114 121L49 131L24 150 M182 121L255 106L280 91 M122 143Q148 193 174 143Z M126 152H171",
    parts: [
      [49, 28, "Communications antennas", "Антени зв’язку", "The large umbrella antenna failed to deploy fully. Engineers used the low-gain link with compression and revised observing plans to return data.", "Велика антена не розгорнулася повністю. Команда використала малоспрямовану антену, стискання даних і перероблений план спостережень."],
      [50, 80, "Atmospheric probe", "Атмосферний зонд", "The separate entry probe measured the composition and conditions of Jupiter’s atmosphere during descent.", "Відокремлений зонд під час спуску вимірював склад і фізичні умови в атмосфері Юпітера."],
      [77, 56, "Magnetometer boom", "Штанга магнітометра", "The boom kept magnetic sensors away from the spacecraft’s own electrical systems. Measurements around Europa supported the presence of a conductive layer beneath its ice.", "Штанга віддаляла сенсори від електричних систем апарата. Вимірювання біля Європи свідчили про провідний шар під кригою."],
    ],
  },
  rosetta: {
    source: "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Science_from_the_Orbiter",
    drawing: "M118 76H185V145H118Z M118 101H24V124H118 M185 101H278V124H185 M46 101V124 M70 101V124 M94 101V124 M208 101V124 M232 101V124 M256 101V124 M134 76V48 M119 47Q147 69 173 47Z M141 145V160H166V145 M134 160L124 180 M172 160L182 180",
    parts: [
      [24, 56, "Solar arrays", "Сонячні панелі", "Two long solar wings provided power during the cruise and during observations near comet 67P.", "Дві довгі сонячні батареї давали енергію під час перельоту та спостережень біля комети 67P."],
      [50, 53, "Orbiter instruments", "Прилади орбітального апарата", "OSIRIS imaged the comet’s nucleus. ROSINA measured gases and ions around the comet as activity changed along its orbit.", "OSIRIS знімав ядро комети. ROSINA вимірювала гази та іони навколо комети, коли її активність змінювалася вздовж орбіти."],
      [51, 81, "Philae lander", "Посадковий модуль Philae", "Philae separated from Rosetta to make measurements on the surface, including the composition and physical properties of local material.", "Philae відокремився від Rosetta й виконав вимірювання на поверхні, зокрема складу та фізичних властивостей речовини."],
    ],
  },
  dawn: {
    source: "https://www.jpl.nasa.gov/news/press_kits/dawn-launch.pdf#page=21",
    drawing: "M119 81H179V133H119Z M119 101H19V123H119 M179 101H280V123H179 M44 101V123 M69 101V123 M94 101V123 M204 101V123 M229 101V123 M254 101V123 M128 81V65 M120 63Q144 81 165 63Z M131 133V150H167V133 M137 151L132 169 M162 151L165 169",
    parts: [
      [24, 56, "Solar arrays", "Сонячні батареї", "Long solar arrays supplied electrical power for the probe and its ion propulsion system.", "Довгі сонячні батареї забезпечували енергію для зонда та його іонних двигунів."],
      [48, 75, "Ion propulsion", "Іонна рушійна установка", "The engines accelerated xenon ions to produce a small thrust over long intervals. That made it possible to orbit both Vesta and Ceres.", "Двигуни розганяли іони ксенону, створюючи малу тягу протягом тривалого часу. Це дало змогу вийти на орбіти Вести й Церери."],
      [50, 49, "Mapping instruments", "Прилади картографування", "Framing cameras mapped surface features. A visible and infrared spectrometer helped identify minerals on Vesta and Ceres.", "Камери картографували рельєф. Спектрометр видимого й інфрачервоного діапазонів допомагав визначати мінерали на Весті та Церері."],
    ],
  },
};
