// Coordinates match the simplified spacecraft drawings in MissionAnatomy.
export const MISSION_ANATOMY = {
  spitzer: {
    drawing: "M110 42Q150 28 185 43V122L173 141H121L110 122Z M110 43Q148 60 185 43 M117 72L175 105 M120 103Q145 119 174 103 M120 125H175 M105 141H190V171H105Z M119 171L131 188H167L179 171 M190 49H216V138H190 M195 57H211 M195 74H211 M195 91H211 M195 108H211 M195 125H211",
    parts: [
      [48, 51, "Beryllium telescope", "Берилієвий телескоп", "The 85 cm primary mirror focused infrared light toward the instruments. Beryllium kept the mirror light and stable at cryogenic temperatures.", "Головне дзеркало діаметром 85 см спрямовувало інфрачервоне світло до приладів. Берилій робив дзеркало легким і стійким за кріогенних температур."],
      [55, 63, "Helium cryostat", "Гелієвий кріостат", "Liquid helium cooled the focal-plane instruments during the cold mission. In 2009, the remaining IRAC channels continued operating with passive cooling.", "Рідкий гелій охолоджував прилади у фокальній площині під час холодної фази. У 2009 році два канали IRAC продовжили роботу завдяки пасивному охолодженню."],
      [70, 42, "Solar array and shield", "Сонячна панель і екран", "The solar array powered the spacecraft and shaded the cryogenic telescope assembly from sunlight.", "Сонячна панель живила апарат і затінювала кріогенний телескоп від прямого сонячного світла."],
      [49, 82, "Spacecraft bus", "Службовий модуль", "The warm service module housed electronics, communications and pointing systems. Thermal isolation kept its heat away from the telescope.", "Теплий службовий модуль містив електроніку, системи зв’язку й наведення. Теплоізоляція зменшувала нагрівання телескопа від цього модуля."],
    ],
  },
  voyager: {
    drawing: "M65 54Q119 113 173 54L65 54Z M119 77V104 M96 105H143L149 139H90Z M143 119L244 154 M172 130L180 106 M211 142L220 117 M93 120L42 168 M95 114L67 91 M119 140V180",
    parts: [
      [38, 29, "High-gain antenna", "Антена високого підсилення", "The 3.7 m dish concentrates a weak radio beam toward Earth. At interstellar distances, large ground antennas combine sensitivity to recover faint signals.", "Антена діаметром 3,7 м спрямовує слабкий радіосигнал до Землі. Щоб прийняти його з міжзоряних відстаней, наземна мережа використовує великі антени."],
      [72, 74, "Radioisotope generators", "Радіоізотопні генератори", "Three generators convert heat from plutonium-238 decay into electricity. As their output declines, controllers retire individual instruments to conserve power.", "Три генератори перетворюють тепло розпаду плутонію-238 на електрику. Зі зниженням потужності команда вимикає окремі прилади."],
      [17, 76, "Magnetometer boom", "Штанга магнітометра", "The long boom moves sensors away from the spacecraft’s own magnetic interference. The field direction helps distinguish solar and interstellar environments.", "Довга штанга віддаляє сенсори від магнітних завад самого апарата. Напрямок поля допомагає розрізняти сонячне та міжзоряне середовища."],
      [41, 61, "Spacecraft bus", "Службовий модуль", "The central bus carries avionics, radio equipment and the thrusters that maintain the antenna’s pointing.", "У центральному модулі містяться бортові комп’ютери, радіообладнання і двигуни, які утримують антену спрямованою на Землю."],
    ],
  },
  hubble: {
    drawing: "M111 35H182V70L199 82V166H92V82L111 70Z M92 111H20V153H92 M199 111H278V153H199 M111 50H182 M92 84H199 M92 144H199 M127 166V182H166V166",
    parts: [
      [50, 20, "Aperture door", "Кришка апертури", "The front door protects the optical system when needed. Light enters the open tube and reaches a 2.4 m primary mirror.", "Передня кришка захищає оптику. Крізь відкритий тубус світло потрапляє на головне дзеркало діаметром 2,4 м."],
      [49, 52, "Primary and secondary mirrors", "Головне й вторинне дзеркала", "Hubble’s two mirrors direct ultraviolet, visible and near-infrared light through the primary mirror’s centre to the instruments behind it.", "Два дзеркала спрямовують ультрафіолетове, видиме й ближнє інфрачервоне світло через центральний отвір до приладів позаду головного дзеркала."],
      [79, 64, "Solar arrays", "Сонячні панелі", "The two arrays generate electricity in daylight. Batteries keep the observatory working in Earth’s shadow.", "Панелі виробляють електрику на освітленій ділянці орбіти. У тіні Землі обсерваторія працює від акумуляторів."],
      [50, 78, "Instrument bay", "Відсік наукових приладів", "Astronauts installed WFC3 and COS in 2009. WFC3 images broad fields, while COS reads ultraviolet spectra of faint targets.", "У 2009 році астронавти встановили WFC3 і COS. WFC3 знімає великі ділянки неба, а COS вимірює ультрафіолетові спектри тьмяних об’єктів."],
    ],
  },
  jwst: {
    drawing: "M150 33L187 53L187 91L150 111L113 91V53Z M113 53L89 65V93L113 106 M187 53L211 65V93L187 106 M150 33V111 M113 53L187 91 M187 53L113 91 M150 72L228 52L244 61 M31 148L122 127L268 149L183 179Z M35 158L180 188L264 158 M126 172V187H162V175",
    parts: [
      [46, 37, "Primary mirror", "Головне дзеркало", "Eighteen gold-coated beryllium segments form a 6.5 m mirror. Actuators adjust each segment so the telescope focuses as one optical surface.", "Вісімнадцять позолочених берилієвих сегментів утворюють дзеркало діаметром 6,5 м. Приводи вирівнюють сегменти, щоб вони працювали як єдина оптична поверхня."],
      [79, 28, "Secondary mirror", "Вторинне дзеркало", "A deployable support holds the secondary mirror in front of the primary. It sends the reflected light back into the aft optics and instruments.", "Розкладна опора утримує вторинне дзеркало перед головним. Воно відбиває світло назад до оптики й приладів."],
      [69, 79, "Five-layer sunshield", "П’ятишаровий сонцезахисний екран", "Separated reflective layers let heat escape sideways. The shield keeps sunlight and infrared radiation from the warm spacecraft bus away from the cold optics.", "Між відбивними шарами є проміжки, крізь які тепло відводиться вбік. Екран захищає холодну оптику від Сонця й тепла службового модуля."],
      [47, 89, "Spacecraft bus", "Службовий модуль", "The warm side hosts power, communication and attitude control. A dedicated cryocooler keeps the mid-infrared instrument MIRI colder than the other instruments.", "На теплому боці розташовані системи живлення, зв’язку й орієнтації. Окрема холодильна установка охолоджує середньоінфрачервоний прилад MIRI сильніше за решту."],
    ],
  },
  roman: {
    drawing: "M113 39H183L198 65V143L181 170H114L99 143V65Z M113 40L85 23L61 38L99 65 M183 40L219 24L236 42L198 65 M100 65H198 M101 111H195 M116 170L101 188H199L182 170",
    parts: [
      [22, 17, "Sunshade and solar array", "Сонцезахисний екран і сонячна батарея", "The structure shades the telescope and supplies electrical power. It deployed shortly after launch.", "Конструкція затінює телескоп і забезпечує його електроенергією. Її розгорнули невдовзі після запуску."],
      [50, 44, "2.4 m telescope", "Телескоп із дзеркалом 2,4 м", "The telescope feeds the wide-field imager and the coronagraph. Roman’s optical design is optimized for a large field of view.", "Телескоп подає світло до ширококутної камери й коронографа. Його оптика розрахована на велике поле зору."],
      [40, 72, "Wide Field Instrument", "Ширококутний прилад WFI", "Its mosaic of 18 infrared detectors captures large areas of sky in a single exposure. The instrument can take images and slitless spectra.", "Мозаїка з 18 інфрачервоних детекторів охоплює велику ділянку неба за одну експозицію. Прилад може робити знімки й отримувати безщілинні спектри."],
      [60, 78, "Coronagraph Instrument", "Коронограф CGI", "Masks and deformable mirrors suppress a star’s glare to demonstrate techniques for directly imaging faint companions.", "Маски й деформівні дзеркала послаблюють світло зорі, щоб випробувати технології прямого спостереження тьмяних супутників."],
    ],
  },
  europaclipper: {
    drawing: "M120 88H180L196 113V150L175 172H125L104 150V113Z M105 116H21V146H105 M195 116H279V146H195 M94 52Q150 89 206 52Z M150 76V88 M175 172L244 185 M202 177L213 159",
    parts: [
      [50, 29, "High-gain antenna", "Антена високого підсилення", "The dish returns science data through NASA’s Deep Space Network. Doppler shifts in the radio signal also help investigate gravity during flybys.", "Антена передає дані через мережу далекого космічного зв’язку NASA. Доплерівський зсув сигналу також допомагає досліджувати гравітацію під час прольотів."],
      [19, 66, "Solar arrays and REASON", "Сонячні батареї та радар REASON", "The broad arrays collect sunlight at Jupiter. Antennas for the REASON radar extend from them to probe the icy shell.", "Великі панелі збирають сонячне світло біля Юпітера. Від них відходять антени радара REASON, який зондуватиме крижану оболонку."],
      [50, 67, "Radiation vault", "Радіаційно захищений відсік", "Metal walls shield sensitive electronics. The trajectory limits the time Clipper spends in the strongest radiation belts.", "Металеві стінки захищають чутливу електроніку. Траєкторія обмежує час перебування в найінтенсивніших радіаційних поясах."],
      [79, 90, "Magnetometer boom", "Штанга магнітометра", "Sensors far from the bus measure Jupiter’s changing magnetic field and look for the response of a conductive ocean inside Europa.", "Датчики, віддалені від корпусу, вимірюють змінне поле Юпітера й шукають відгук провідного океану всередині Європи."],
    ],
  },
  perseverance: {
    drawing: "M70 105H218L247 143L215 155H66Z M115 105V54H145V70H127V105 M83 139L55 172 M215 141L246 172 M137 151V173 M218 118L254 94L275 118L261 129 M67 106L45 92L31 105L60 119 M40 173a16 16 0 1 0 32 0a16 16 0 1 0-32 0 M121 174a16 16 0 1 0 32 0a16 16 0 1 0-32 0 M229 173a16 16 0 1 0 32 0a16 16 0 1 0-32 0",
    parts: [
      [43, 31, "Mastcam-Z and SuperCam", "Mastcam-Z і SuperCam", "The zoom stereo cameras map the terrain. SuperCam can assess targets at a distance with laser-induced spectroscopy and other measurements.", "Стереокамери зі змінною фокусною відстанню картографують місцевість. SuperCam аналізує віддалені цілі, зокрема за допомогою лазерної спектроскопії."],
      [87, 53, "Robotic arm and drill", "Маніпулятор і бур", "A coring drill collects solid rock samples. PIXL and SHERLOC map elemental and molecular evidence on selected surfaces nearby.", "Бур відбирає керни з порід. PIXL і SHERLOC картографують елементний і молекулярний склад вибраних ділянок поверхні."],
      [51, 65, "Sample handling", "Система обробки зразків", "Mechanisms inside the rover transfer, inspect and seal sample tubes. Some tubes were placed on the surface at Three Forks as a backup depot.", "Механізми всередині ровера переміщують, перевіряють і герметизують пробірки. Частину пробірок залишили в районі Трі-Форкс як резервне сховище."],
      [16, 51, "Radioisotope generator", "Радіоізотопний генератор", "The MMRTG supplies power and usable heat through Martian days and nights.", "MMRTG постачає електроенергію й корисне тепло вдень і вночі."],
    ],
  },
  curiosity: {
    drawing: "M66 105H207L239 142L213 154H66Z M118 105V54H150V69H131V105 M82 143L55 172 M214 143L246 172 M136 151V173 M209 120L253 93L277 117L258 129 M65 106L47 86L32 96L53 117 M40 173a16 16 0 1 0 32 0a16 16 0 1 0-32 0 M121 174a16 16 0 1 0 32 0a16 16 0 1 0-32 0 M229 173a16 16 0 1 0 32 0a16 16 0 1 0-32 0",
    parts: [
      [45, 31, "Mastcam and ChemCam", "Mastcam і ChemCam", "Mastcam places rocks in their geological context. ChemCam fires a laser at a small spot and reads the light from the resulting plasma.", "Mastcam показує породи в геологічному контексті. ChemCam спрямовує лазер на малу ділянку й вимірює спектр утвореної плазми."],
      [87, 54, "Arm, drill and MAHLI", "Маніпулятор, бур і MAHLI", "The turret carries a drill for powdered samples and a close-up camera that resolves grains, textures and veins.", "На головці маніпулятора є бур для отримання порошку та камера MAHLI, яка показує окремі зерна, текстури й прожилки."],
      [48, 65, "SAM and CheMin", "SAM і CheMin", "SAM analyses gases and organic compounds. CheMin uses X-ray diffraction to identify minerals in powdered rock.", "SAM аналізує гази й органічні сполуки. CheMin визначає мінерали в порошку за дифракцією рентгенівських променів."],
      [15, 51, "MMRTG and heat transport", "MMRTG і система перенесення тепла", "Curiosity uses a radioisotope generator to produce electricity. A fluid loop distributes some of its waste heat to components.", "Радіоізотопний генератор виробляє електрику. Рідинний контур передає частину залишкового тепла компонентам ровера."],
    ],
  },
  lro: {
    drawing: "M99 82L173 66L207 96V159L132 176L99 144Z M99 82L132 110L207 96 M132 110V176 M99 110L20 130L20 159L99 141 M183 64L204 43 M164 29Q211 63 250 38L164 29Z M146 176L153 189H183L189 165",
    parts: [
      [71, 20, "High-gain antenna", "Антена високого підсилення", "The movable dish downlinks science observations during ground-station passes.", "Рухома антена передає наукові спостереження під час сеансів зв’язку з наземними станціями."],
      [16, 72, "Solar array", "Сонячна батарея", "The array powers observations during sunlight. Batteries supply the spacecraft during lunar eclipse and shadow periods.", "Сонячна батарея живить прилади на освітлених ділянках орбіти. У тіні апарат працює від акумуляторів."],
      [52, 88, "LROC camera system", "Система камер LROC", "Two narrow-angle cameras resolve local detail. A wide-angle camera builds regional and global views in multiple bands.", "Дві вузькокутні камери розрізняють дрібні деталі. Ширококутна камера створює регіональні та глобальні знімки в кількох спектральних смугах."],
      [63, 72, "LOLA laser altimeter", "Лазерний висотомір LOLA", "LOLA times reflected laser pulses to measure elevation. Its mapping supports studies of slopes, terrain and persistent polar shadows.", "LOLA визначає висоту за часом повернення лазерних імпульсів. За його картами вивчають схили, рельєф і постійно затінені полярні ділянки."],
    ],
  },
  change4: {
    drawing: "M60 103H209L244 145H60Z M123 103V54H152V68H135V103 M72 110L25 79L14 94L57 130 M210 105L253 73L278 89L239 126 M79 143L47 172 M148 145V172 M219 145L252 172 M33 174a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M134 173a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M238 174a14 14 0 1 0 28 0a14 14 0 1 0-28 0",
    parts: [
      [45, 31, "Panoramic cameras", "Панорамні камери", "The mast offers stereo views for interpreting rocks and estimating the slopes and distances along the rover’s route.", "Камери на щоглі дають стереозображення порід і допомагають оцінювати нахили та відстані вздовж маршруту."],
      [84, 46, "Solar panels", "Сонячні панелі", "The panels supply electrical power during the lunar day. Operations are planned around the long night and extreme temperatures.", "Панелі виробляють електроенергію протягом місячного дня. Роботу планують з огляду на довгу ніч і різкі перепади температури."],
      [50, 69, "Lunar Penetrating Radar", "Георадар LPR", "The radar records echoes from below the surface. Changes in the return signal reveal boundaries within the regolith and older deposits.", "Радар приймає відбиті сигнали з-під поверхні. Зміни відгуку показують межі шарів реголіту й давніших відкладів."],
      [83, 88, "Six-wheel chassis", "Шестиколісне шасі", "The rover uses independently driven wheels and articulated suspension to negotiate loose material and small obstacles.", "Колеса з окремими приводами та шарнірна підвіска допомагають долати сипкий ґрунт і невеликі перешкоди."],
    ],
  },
};
