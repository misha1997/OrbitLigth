import { useState } from "react";
import { useTranslation } from "react-i18next";

export const INSTRUMENTS = [
  {
    id: "sam",
    key: "sam",
    num: "01",
    name: "SAM",
    acronym: "SAM",
    pinLeft: "68.8%",
    pinTop: "81.5%",
    fullNameUk: "Sampler Mechanism (Забірний Ріг)",
    fullNameEn: "Sampler Mechanism (1m Collection Horn)",
    badgeOrg: "SAM // JAXA / ISAS & NEC",
    badgeTypeUk: "БАЛІСТИЧНИЙ МЕХАНІЗМ ЗАБОРУ ЗРАЗКІВ",
    badgeTypeEn: "PYROTECHNIC REGOLITH SAMPLER HORN",
    titleUk: "SAM: 1-Метровий Забірний Ріг та Танталовий Проектор",
    titleEn: "SAM: 1-Meter Sampler Horn & Tantalum Projectile Gun",
    descUk:
      "Метровий розкладний алюмінієвий ріг із конічним розтрубом і лазерним датчиком LRF-S2. У момент мілісекундного торкання поверхні Рюґу піропатрон вистрілює 5-грамову танталову кулю зі швидкістю 300 м/с, піднімаючи у невагомості фонтан подрібненого реголіту прямо у трисекційний вакуумний контейнер (Камери A, B, C).",
    descEn:
      "A 1-meter collapsible cylindrical horn with a conical collection catcher. At millisecond surface contact, a pyrotechnic projector fires a 5-gram tantalum bullet at 300 m/s to shatter boulders and channel ejected regolith into a 3-chamber vacuum-sealed carousel.",
    spec1KUk: "БАЛІСТИЧНИЙ СНАРЯД:",
    spec1KEn: "PROJECTILE BULLET:",
    spec1VUk: "3 × 5 г Тантал (Ta)",
    spec1VEn: "3 × 5 g Tantalum (Ta)",
    spec1SubUk: "Дульна швидкість 300 м/с",
    spec1SubEn: "300 m/s muzzle velocity",
    spec2KUk: "ВАКУУМНІ КАМЕРИ:",
    spec2KEn: "VACUUM CHAMBERS:",
    spec2VUk: "3 секції (A, B, C)",
    spec2VEn: "3 Chambers (A, B, C)",
    spec2SubUk: "Газонепроникний метал-ущільнювач",
    spec2SubEn: "Gas-tight metal seal",
    spec3KUk: "ДОВЖИНА РОГА:",
    spec3KEn: "HORN DIMENSIONS:",
    spec3VUk: "1.02 м × Ø 20 см",
    spec3VEn: "1.02 m × Ø 20 cm",
    spec3SubUk: "Згинальний демпфер удару",
    spec3SubEn: "Compliant impact damper",
    spec4KUk: "ЗІБРАНИЙ УРОЖАЙ:",
    spec4KEn: "RETURNED YIELD:",
    spec4VUk: "5.424 грама",
    spec4VEn: "5.424 grams",
    spec4SubUk: "У 54 рази більше норми (0.1 г)",
    spec4SubEn: "54× above 0.1 g requirement",
    breakthroughUk:
      "Двічі здійснив бездоганний контактний відбір поверхневих та підземних порід астероїда C-типу, доставивши на Землю 5.424 г реголіту та первинного позаземного газу.",
    breakthroughEn:
      "Executed two flawless touch-and-go collections of surface and excavated subsurface regolith, returning 5.424 g of solids and volatile gases to Earth.",
    statusUk: "СТАТУС: КАПСУЛА ДОСТАВЛЕНА У ВУМЕРІ (100% УСПІХ)",
    statusEn: "STATUS: CAPSULE RECOVERED IN WOOMERA (100% SUCCESS)",
    contractor: "JAXA / ISAS & NEC Corporation",
    rangeInfoUk: "300 м/с Ta • 5.424 г",
    rangeInfoEn: "300 m/s Ta • 5.424 g",
    spectral: "Танталовий проектор куль (300 м/с)",
    accuracy: "3 камери (A, B, C) вакуумної герметизації",
    leadUk: "JAXA / ISAS",
    leadEn: "JAXA / ISAS",
    color: "#f59e0b",
  },
  {
    id: "sci",
    key: "sci",
    num: "02",
    name: "SCI & DCAM3",
    acronym: "SCI",
    pinLeft: "59.8%",
    pinTop: "57.5%",
    fullNameUk: "Small Carry-on Impactor & DCAM3",
    fullNameEn: "Small Carry-on Impactor & DCAM3 Camera",
    badgeOrg: "SCI // JAXA & NIPPON OIL &FATS",
    badgeTypeUk: "КУМУЛЯТИВНИЙ УДАРНИК І КАМЕРА СПОСТЕРЕЖЕННЯ",
    badgeTypeEn: "SHAPED-CHARGE KINETIC IMPACTOR & SUB-CAMERA",
    titleUk: "SCI & DCAM3: Кінетичний Ударник та Відокремлювана Камера",
    titleEn: "SCI & DCAM3: Kinetic Impactor & Deployable Camera",
    descUk:
      "Відділюваний модуль масою 18 кг із зарядом вибухівки HMX (4.5 кг) та мідною лінзою (2.5 кг). На висоті 500 м над Рюґу вибух сформував компактне мідне ядро, що вдарило по астероїду зі швидкістю 2 000 м/с і вибило 14.5-метровий кратер Omusubi-Kororin, тоді як автономна камера DCAM3 знімала викид із відстані 1 км.",
    descEn:
      "An 18 kg detachable cylinder packing 4.5 kg of HMX explosive behind a 2.5 kg copper liner. Detonated 500 m above Ryugu, it formed an explosively forged copper projectile striking at 2,000 m/s to excavate a 14.5 m crater filmed live by deployable sub-camera DCAM3.",
    spec1KUk: "МІДНИЙ УДАРНИК:",
    spec1KEn: "COPPER LINER MASS:",
    spec1VUk: "2.5 кг (чиста Cu)",
    spec1VEn: "2.5 kg (pure Cu)",
    spec1SubUk: "Кумулятивне ударне ядро EFP",
    spec1SubEn: "Explosively formed penetrator",
    spec2KUk: "ШВИДКІСТЬ УДАРУ:",
    spec2KEn: "IMPACT VELOCITY:",
    spec2VUk: "2 000 м/с (2 км/с)",
    spec2VEn: "2,000 m/s (2 km/s)",
    spec2SubUk: "Заряд 4.5 кг октогену HMX",
    spec2SubEn: "4.5 kg HMX shaped charge",
    spec3KUk: "ШТУЧНИЙ КРАТЕР:",
    spec3KEn: "EXCAVATED CRATER:",
    spec3VUk: "Ø 14.5 м × 2.3 м",
    spec3VEn: "Ø 14.5 m × 2.3 m",
    spec3SubUk: "Кратер Omusubi-Kororin",
    spec3SubEn: "Omusubi-Kororin crater",
    spec4KUk: "КАМЕРА DCAM3:",
    spec4KEn: "DCAM3 SUB-SATELLITE:",
    spec4VUk: "74° × 74° FOV",
    spec4VEn: "74° × 74° FOV",
    spec4SubUk: "Зйомка шлейфу з дистанції 1 км",
    spec4SubEn: "1 km standoff ejecta imaging",
    breakthroughUk:
      "Вперше в історії космонавтики створив штучний ударний кратер на астероїді та оголив вікові підповерхневі породи для подальшого забору.",
    breakthroughEn:
      "Created humanity's first artificial impact crater on an asteroid, exposing pristine subsurface layers and proving low cohesion in rubble-pile bodies.",
    statusUk: "СТАТУС: УДАР ВИКОНАНО 5 КВІТНЯ 2019 (НОМІНАЛ)",
    statusEn: "STATUS: IMPACT EXECUTED 5 APR 2019 (NOMINAL)",
    contractor: "JAXA / Kobe University / Chiba Tech",
    rangeInfoUk: "2.5 кг Cu @ 2 км/с • Ø 14.5 м",
    rangeInfoEn: "2.5 kg Cu @ 2 km/s • Ø 14.5 m",
    spectral: "2.5 кг Cu кумулятивне ядро (2 000 м/с)",
    accuracy: "Штучний кратер Ø 14.5 м",
    leadUk: "Університет Кобе / JAXA",
    leadEn: "Kobe University / JAXA",
    color: "#f43f5e",
  },
  {
    id: "onct",
    key: "onct",
    num: "03",
    name: "ONC-T",
    acronym: "ONC-T",
    pinLeft: "65.2%",
    pinTop: "64.5%",
    fullNameUk: "Optical Navigation Camera - Telescopic",
    fullNameEn: "Optical Navigation Camera - Telescopic (ONC-T/W1/W2)",
    badgeOrg: "ONC // UNIV OF TOKYO & JAXA",
    badgeTypeUk: "7-КАНАЛЬНИЙ ОПТИЧНИЙ ТЕЛЕСКОП ТА КАМЕРИ НАВЕДЕННЯ",
    badgeTypeEn: "7-BAND MULTISPECTRAL IMAGER & WIDE NAV CAMERAS",
    titleUk: "ONC-T / W1 / W2: Мультиспектральний Оптичний Комплекс",
    titleEn: "ONC-T / W1 / W2: Optical Navigation & Multispectral Suite",
    descUk:
      "Комплекс із телескопічної камери ONC-T із 7 вузькосмуговими фільтрами (від ультрафіолету 390 нм до ближнього ІЧ 950 нм) та двох ширококутних навігаційних камер ONC-W1 і W2. Забезпечив картографування Рюґу, автономне відстеження світлових маркерів при посадці та зйомку астероїда Торіфуне з 400 метрів.",
    descEn:
      "Suite combining the 7-filter telescopic multispectral imager ONC-T (390–950 nm) with wide-angle stereo navigation cameras ONC-W1 and W2. Mapped Ryugu's global morphology, guided sub-meter landings, and resolved asteroid Torifune during the 2026 flyby.",
    spec1KUk: "СПЕКТРАЛЬНІ КАНАЛИ:",
    spec1KEn: "SPECTRAL FILTERS:",
    spec1VUk: "7 смуг (390–950 нм)",
    spec1VEn: "7 bands (390–950 nm)",
    spec1SubUk: "ul, b, v, Na, w, x, p фільтри",
    spec1SubEn: "ul, b, v, Na, w, x, p wheel",
    spec2KUk: "МАТРИЦЯ ТА КУТ:",
    spec2KEn: "CCD & FIELD OF VIEW:",
    spec2VUk: "1024×1024 • 6.35° FOV",
    spec2VEn: "1024×1024 • 6.35° FOV",
    spec2SubUk: "Роздільність до 1 мм/піксель",
    spec2SubEn: "Down to 1 mm/px at touchdown",
    spec3KUk: "ШИРОКОКУТНІ КАМЕРИ:",
    spec3KEn: "WIDE NAV CAMERAS:",
    spec3VUk: "ONC-W1 & W2 (65°)",
    spec3VEn: "ONC-W1 & W2 (65°)",
    spec3SubUk: "Захоплення Target Marker",
    spec3SubEn: "Autonomous Target Marker lock",
    spec4KUk: "АЛЬБЕДО РЮҐУ:",
    spec4KEn: "MEASURED ALBEDO:",
    spec4VUk: "0.045 (4.5% відбиття)",
    spec4VEn: "0.045 (4.5% reflectance)",
    spec4SubUk: "Одне з найтемніших тіл",
    spec4SubEn: "Among darkest solar system bodies",
    breakthroughUk:
      "Виявив стратиграфію свіжих блакитних та вивітрених червоних порід Рюґу й передав чіткі кадри астероїда (98943) Торіфуне з відстані 400 м у липні 2026 року.",
    breakthroughEn:
      "Unveiled Ryugu's thermal reddening history and captured high-resolution close-up frames of asteroid (98943) Torifune from 400 m altitude in July 2026.",
    statusUk: "СТАТУС: ОПТИКА АКТИВНА В МІСІЇ #SHIN",
    statusEn: "STATUS: OPTICS ACTIVE IN #SHIN EXTENDED CRUISE",
    contractor: "University of Tokyo / Rikkyo Univ / JAXA",
    rangeInfoUk: "390 — 950 нм • 7 фільтрів",
    rangeInfoEn: "390 — 950 nm • 7 Filters",
    spectral: "390–1 050 нм (7 кольорових фільтрів)",
    accuracy: "1 024 × 1 024 Si CCD (до 1 мм/піксель при посадці)",
    leadUk: "Токійський університет / JAXA",
    leadEn: "University of Tokyo / JAXA",
    color: "#38bdf8",
  },
  {
    id: "nirs3",
    key: "nirs3",
    num: "04",
    name: "NIRS3 & TIR",
    acronym: "NIRS3",
    pinLeft: "60.5%",
    pinTop: "37.5%",
    fullNameUk: "Near-IR Spectrometer & Thermal Imager",
    fullNameEn: "Near-IR Spectrometer (NIRS3) & Thermal Imager (TIR)",
    badgeOrg: "NIRS3 & TIR // AIZU UNIV & AIST",
    badgeTypeUk: "ІЧ-СПЕКТРОМЕТР ГІДРОКСИЛУ ТА ТЕПЛОВІЗОР",
    badgeTypeEn: "NEAR-IR HYDROXYL SPECTROMETER & THERMAL IMAGER",
    titleUk: "NIRS3 & TIR: Спектрометр Води (2.72 мкм) та Тепловізор",
    titleEn: "NIRS3 & TIR: Hydroxyl IR Spectrometer & Thermal Radiometer",
    descUk:
      "Інфрачервоний спектрометр NIRS3 (1.8–3.2 мкм, матриця InAs з охолодженням до 185 K) та тепловізійний болометр TIR (8–12 мкм). NIRS3 відкрив повсюдну лінію поглинання ОН-груп (2.72 мкм) у філосилікатах Рюґу, а TIR довів високу мікропористість валунів (>50%).",
    descEn:
      "Pairs the NIRS3 1.8–3.2 µm InAs spectrometer with the TIR 8–12 µm uncooled microbolometer thermal imager. NIRS3 mapped global 2.72 µm hydroxyl (–OH) hydration bands while TIR revealed >50% microporosity across Ryugu's boulders.",
    spec1KUk: "ДІАПАЗОН NIRS3:",
    spec1KEn: "NIRS3 BANDPASS:",
    spec1VUk: "1.8 — 3.2 мкм (InAs)",
    spec1VEn: "1.8 — 3.2 µm (InAs)",
    spec1SubUk: "Лінія гідроксилу 2.72 мкм –OH",
    spec1SubEn: "2.72 µm –OH hydration feature",
    spec2KUk: "ТЕПЛОВІЗОР TIR:",
    spec2KEn: "TIR THERMAL BAND:",
    spec2VUk: "8 — 12 мкм (328×248)",
    spec2VEn: "8 — 12 µm (328×248)",
    spec2SubUk: "Діапазон 150 – 460 K (±0.5 K)",
    spec2SubEn: "150 – 460 K range (±0.5 K)",
    spec3KUk: "ТЕПЛОВА ІНЕРЦІЯ:",
    spec3KEn: "THERMAL INERTIA:",
    spec3VUk: "~300 tiu (J·m⁻²·K⁻¹·s⁻⁰·⁵)",
    spec3VEn: "~300 tiu (J·m⁻²·K⁻¹·s⁻⁰·⁵)",
    spec3SubUk: "Пористість породи > 50%",
    spec3SubEn: "Boulder microporosity > 50%",
    spec4KUk: "КРІОРАДІАТОР NIRS3:",
    spec4KEn: "PASSIVE COOLING:",
    spec4VUk: "185 K (-88 °C)",
    spec4VEn: "185 K (-88 °C)",
    spec4SubUk: "Низький рівень теплового шуму",
    spec4SubEn: "Low dark-current thermal floor",
    breakthroughUk:
      "Довів, що материнське тіло Рюґу зазнало інтенсивної водної зміни, але зберегло первинні гідратовані філосилікати як на поверхні, так і на глибині.",
    breakthroughEn:
      "Established that Ryugu's parent planetesimal experienced extensive aqueous alteration, preserving 2.72 µm hydrated phyllosilicates across both surface and subsurface.",
    statusUk: "ІНФРАЧЕРВОНІ СПЕКТРИ ПОВЕРХНІ",
    statusEn: "SURFACE INFRARED SPECTRA",
    contractor: "University of Aizu / AIST / Hokkaido Univ",
    rangeInfoUk: "1.8–3.2 мкм NIRS3 • 8–12 мкм TIR",
    rangeInfoEn: "1.8–3.2 µm NIRS3 • 8–12 µm TIR",
    spectral: "1.8–3.2 мкм (NIRS3) та 8–12 мкм (TIR)",
    accuracy: "Роздільність 18 нм (NIRS3) / ±0.5 K (TIR)",
    leadUk: "Університет Айдзу / AIST / JAXA",
    leadEn: "University of Aizu / AIST / JAXA",
    color: "#10b981",
  },
  {
    id: "lidar",
    key: "lidar",
    num: "05",
    name: "LIDAR",
    acronym: "LIDAR",
    pinLeft: "76.2%",
    pinTop: "61.5%",
    fullNameUk: "Laser Altimeter (Лазерний Висотомір)",
    fullNameEn: "Laser Altimeter & Gravity Mapper (LIDAR)",
    badgeOrg: "LIDAR // NAOJ & CHIBA TECH & NEC",
    badgeTypeUk: "ІМПУЛЬСНИЙ ЛАЗЕРНИЙ ДАЛЕКОМІР І ТОПОГРАФ",
    badgeTypeEn: "Nd:YAG PULSED LASER ALTIMETER & TOPOGRAPHER",
    titleUk: "LIDAR: Лазерний Висотомір і Гравітаційний Топограф",
    titleEn: "LIDAR: Nd:YAG Laser Altimeter & 3D Gravity Mapper",
    descUk:
      "Імпульсний твердотільний лазер Nd:YAG (1064 нм, тривалість імпульсу 6 нс), що вимірює час прольоту світла до поверхні астероїда в діапазоні від 25 км до 30 метрів. Забезпечив 3D-модель форми Рюґу, виміряв його масу (4.5 × 10¹¹ кг) і керував автономним спуском до висоти захоплення рога.",
    descEn:
      "Pulsed Nd:YAG laser altimeter (1064 nm, 15 mJ pulses) measuring time-of-flight ranges from 25 km down to 30 meters. Constructed Ryugu's 3D shape model, measured its 4.5 × 10¹¹ kg mass via free-fall gravity experiments, and guided autonomous descent.",
    spec1KUk: "ДОВЖИНА ХВИЛІ ЛАЗЕРА:",
    spec1KEn: "LASER WAVELENGTH:",
    spec1VUk: "1 064 нм (Nd:YAG)",
    spec1VEn: "1,064 nm (Nd:YAG)",
    spec1SubUk: "Енергія імпульсу 15 мДж (1 Гц)",
    spec1SubEn: "15 mJ pulse energy at 1 Hz",
    spec2KUk: "ДІАПАЗОН ВИМІРЮВАНЬ:",
    spec2KEn: "OPERATING RANGE:",
    spec2VUk: "30 м — 25 км",
    spec2VEn: "30 m — 25 km",
    spec2SubUk: "Похибка дистанції ±0.5 м",
    spec2SubEn: "±0.5 m ranging accuracy",
    spec3KUk: "ПРИЙМАЛЬНЕ ДЗЕРКАЛО:",
    spec3KEn: "RECEIVER TELESCOPE:",
    spec3VUk: "Ø 11 см (Карбід кремнію)",
    spec3VEn: "Ø 11 cm (SiC Cassegrain)",
    spec3SubUk: "Лавинний фотодіод InGaAs APD",
    spec3SubEn: "InGaAs avalanche photodiode",
    spec4KUk: "МАСА АСТЕРОЇДА РЮҐУ:",
    spec4KEn: "MEASURED RYUGU MASS:",
    spec4VUk: "4.50 × 10¹¹ кг",
    spec4VEn: "4.50 × 10¹¹ kg",
    spec4SubUk: "Густина 1.19 ± 0.02 г/см³",
    spec4SubEn: "Bulk density 1.19 ± 0.02 g/cm³",
    breakthroughUk:
      "Створив глобальну 3D-топографічну карту та визначив гравітаційне поле Рюґу, забезпечивши дві посадки з субметровою точністю без участі операторів із Землі.",
    breakthroughEn:
      "Constructed Ryugu's 3D topographic shape and gravity field model, enabling two autonomous sub-meter touchdowns with 20-minute radio light-time delay.",
    statusUk: "СТАТУС: ДАЛЕКОМІР 100% НОМІНАЛ",
    statusEn: "STATUS: LASER ALTIMETER 100% NOMINAL",
    contractor: "NAOJ / Chiba Institute of Technology / NEC",
    rangeInfoUk: "1 064 нм • 30 м – 25 км",
    rangeInfoEn: "1,064 nm • 30 m – 25 km",
    spectral: "1 064 нм (Nd:YAG лазерні імпульси)",
    accuracy: "Точність дистанції ±0.5 м",
    leadUk: "Національна астрономічна обсерваторія Японії (NAOJ)",
    leadEn: "National Astronomical Observatory of Japan (NAOJ)",
    color: "#a855f7",
  },
  {
    id: "engines",
    key: "engines",
    num: "06",
    name: "μ10 ION & HGA",
    acronym: "μ10 ION",
    pinLeft: "70.6%",
    pinTop: "48.5%",
    fullNameUk: "μ10 Microwave Xenon Ion Engines & Dual HGA",
    fullNameEn: "μ10 Microwave Xenon Ion Engines & X/Ka-Band HGA",
    badgeOrg: "IES // JAXA / ISAS & NEC",
    badgeTypeUk: "4 МІКРОХВИЛЬОВІ ІОННІ ДВИГУНИ ТА ПЛОСКІ АНТЕНИ",
    badgeTypeEn: "4 MICROWAVE XENON ION THRUSTERS & FLAT-PANEL HGA",
    titleUk: "μ10 IES & HGA: Ксенонові Іонні Двигуни та Плоскі Антени X/Ka",
    titleEn: "μ10 IES & HGA: Microwave Xenon Ion Thrusters & X/Ka-Band Array",
    descUk:
      "Маршова електроракетна установка з 4 безелектродних мікрохвильових іонних двигунів μ10 (тяга до 10 мН кожен, питомий імпульс 3 200 с, запас ксенону 66 кг) та дві інноваційні плоскі фазовані антени високого підсилення (X-band 8.4 ГГц та Ka-band 32 ГГц).",
    descEn:
      "Four cathode-less microwave-discharge xenon ion engines (μ10, up to 10 mN each, Isp 3,200 s, 66 kg Xe tank) paired with twin ultra-lightweight flat-panel radial-line slot antennas for simultaneous X-band (8.4 GHz) and Ka-band (32 GHz) deep space links.",
    spec1KUk: "ІОННА ТЯГА μ10:",
    spec1KEn: "μ10 ION THRUST:",
    spec1VUk: "28 мН (3 з 4 двигунів)",
    spec1VEn: "28 mN (3 of 4 simultaneous)",
    spec1SubUk: "10 мН на 1 двигун (4.2 ГГц ЕЦР)",
    spec1SubEn: "10 mN per thruster (4.2 GHz ECR)",
    spec2KUk: "ПИТОМИЙ ІМПУЛЬС:",
    spec2KEn: "SPECIFIC IMPULSE:",
    spec2VUk: "3 000 — 3 200 с",
    spec2VEn: "3,000 — 3,200 s",
    spec2SubUk: "Запас 66 кг ксенону (Δv > 2 км/с)",
    spec2SubEn: "66 kg Xenon fuel (Δv > 2 km/s)",
    spec3KUk: "СОНЯЧНІ КРИЛА:",
    spec3KEn: "SOLAR ARRAY POWER:",
    spec3VUk: "2.6 кВт (при 1 а.о.)",
    spec3VEn: "2.6 kW (at 1 AU)",
    spec3SubUk: "Трикаскадні фотоелементи",
    spec3SubEn: "Triple-junction solar panels",
    spec4KUk: "ПЛОСКІ АНТЕНИ HGA:",
    spec4KEn: "DUAL FLAT-PANEL HGA:",
    spec4VUk: "X-Band & Ka-Band (32 ГГц)",
    spec4VEn: "X-Band & Ka-Band (32 GHz)",
    spec4SubUk: "Щілинні антени RLSA Ø 0.9 м",
    spec4SubEn: "Ø 0.9 m RLSA planar arrays",
    breakthroughUk:
      "Під час перельотів іонні двигуни поступово змінювали швидкість зонда. Зниження їхньої ефективності у 2026 році вплинуло на вибір наступної цілі.",
    breakthroughEn:
      "The ion engines gradually changed the probe’s velocity during cruise. Reduced engine performance in 2026 affected the choice of the next target.",
    statusUk: "ІОННА КРЕЙСЕРСЬКА ТЯГА",
    statusEn: "ION PROPULSION FOR CRUISE",
    contractor: "JAXA / ISAS & NEC Space Systems",
    rangeInfoUk: "4×10 мН Ксенон • X/Ka HGA",
    rangeInfoEn: "4×10 mN Xenon • X/Ka HGA",
    spectral: "4.2 ГГц ЕЦР іонізація ксенону + 32 ГГц Ka-Band",
    accuracy: "Питомий імпульс 3 200 с • Δv > 2 000 м/с",
    leadUk: "JAXA / ISAS",
    leadEn: "JAXA / ISAS",
    color: "#fcd34d",
  },
];

export default function Hayabusa2InstrumentsPayload({ onOpen3D }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [activeKey, setActiveKey] = useState("sam");

  const current =
    INSTRUMENTS.find((i) => i.key === activeKey || i.id === activeKey) ||
    INSTRUMENTS[0];

  return (
    <div className="mission-module hyb2-module soho-module ecl-module">
      {/* 1. Section Header (Matching Euclid, SOHO, SDO & Swift) */}
      <div className="mission-section-head" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span className="psp-badge hyb2-badge hyb2-badge-accent soho-badge-gold">
            <span className="psp-dot pulse hyb2-dot accent" />
            <span>
              {isUk
                ? "АНАТОМІЯ АПАРАТА // ЗАБІРНИЙ РІГ, ІМПАКТОР ТА ІОННА ТЯГА"
                : "SPACECRAFT ANATOMY // SAMPLER HORN, IMPACTOR & ION THRUST"}
            </span>
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--hyb2-cyan, #38BDF8)" }}>
            JAXA ASTEROID SAMPLE-RETURN ARCHITECTURE
          </span>
        </div>

        <h2 className="psp-section-title mission-section-title hyb2-section-title">
          {isUk
            ? "Анатомія та Науковий Комплекс Зонда Hayabusa2"
            : "Anatomy & Science Instrument Suite of Hayabusa2"}
        </h2>
        <p className="psp-section-sub mission-section-description hyb2-section-desc">
          {isUk
            ? "Від балістичного рога SAM та мідного кумулятивного ударника SCI до лазерного висотоміра LIDAR, ІЧ-спектрометра гідроксилу NIRS3 та чотирьох мікрохвильових іонних двигунів μ10."
            : "From the pyrotechnic SAM collector horn and SCI copper kinetic impactor to LIDAR laser altimetry, NIRS3 hydroxyl spectroscopy, and four μ10 xenon ion engines."}
        </p>
      </div>

      {/* 2. Spacecraft Top Metrics Strip (Matching Euclid, SOHO & Swift Standard) */}
      <div
        className="hyb2-glass-panel psp-glass-panel soho-glass-panel ecl-glass-panel"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          padding: "14px 20px",
          marginBottom: 20,
          background: "rgba(10, 14, 26, 0.75)",
          borderColor: "rgba(245, 158, 11, 0.25)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="hyb2-dot pulse accent" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "СТАРТОВА / СУХА МАСА:" : "LAUNCH / DRY MASS:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#FFFFFF" }}>609 / 490 kg</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="hyb2-dot pulse cyan" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ІОННА ТЯГА μ10:" : "μ10 ION PROPULSION:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--hyb2-cyan, #38BDF8)" }}>28 mN (Isp 3,200 s)</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="hyb2-dot pulse gold" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ПОТУЖНІСТЬ СБ:" : "SOLAR ARRAY OUTPUT:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--hyb2-gold, #FCD34D)" }}>2,600 W (1 AU)</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="hyb2-dot pulse emerald" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "ДОСТАВЛЕНИЙ ЗРАЗОК:" : "RETURNED SAMPLE:"}
          </span>
          <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#10B981" }}>5.424 g (54× Goal)</strong>
        </div>
      </div>

      {/* 3. Instrument Selection Button Grid */}
      <div
        className="soho-tabs-nav ecl-tabs-nav"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {INSTRUMENTS.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              className={`soho-inst-btn ecl-inst-btn ${isActive ? "active" : ""}`}
              onClick={() => setActiveKey(item.key)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "12px 15px",
                borderRadius: 12,
                cursor: "pointer",
                textAlign: "left",
                background: isActive ? "rgba(245, 158, 11, 0.22)" : "rgba(10, 14, 26, 0.6)",
                border: isActive ? "1.5px solid var(--hyb2-accent, #F59E0B)" : "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: isActive ? "0 0 20px rgba(245, 158, 11, 0.25)" : "none",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: isActive ? "var(--hyb2-gold)" : "var(--text-dim)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                {isActive && <span className="hyb2-dot pulse accent" />}
              </div>
              <strong style={{ fontSize: 12.5, color: isActive ? "#FFFFFF" : "var(--text)", fontFamily: "var(--font-display)" }}>
                {isUk ? item.titleUk.split(": ")[1] || item.titleUk : item.titleEn.split(": ")[1] || item.titleEn}
              </strong>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? item.rangeInfoUk : item.rangeInfoEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Main 2-Column HUD Cockpit Display */}
      <div
        className="hyb2-instrument-cockpit ecl-instrument-cockpit soho-instrument-cockpit"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Left: Spacecraft Schematic Viewport Stage */}
        <div
          className="hyb2-glass-panel psp-glass-panel psp-instrument-stage soho-glass-panel"
          style={{
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(245, 158, 11, 0.3)",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--hyb2-gold, #FCD34D)", textTransform: "uppercase" }}>
                {isUk ? "СХЕМА АПАРАТА // 2D ТОПОЛОГІЯ HAYABUSA2" : "SPACECRAFT SCHEMATIC // 2D TOPOLOGY VIEW"}
              </span>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                {isUk ? "Клікніть на мітку для інспекції" : "Click targeting pin to inspect"}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 9",
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(245, 158, 11, 0.25)",
                background: "radial-gradient(circle at center, #1C1608 0%, #030712 100%)",
              }}
            >
              <img
                src="/hayabusa2/images/preview.jpg"
                alt={isUk ? "Схема міжпланетного зонда Hayabusa2" : "Hayabusa2 spacecraft schematic"}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center center",
                  opacity: 0.94,
                  filter: "drop-shadow(0 0 35px rgba(245, 158, 11, 0.28))",
                  pointerEvents: "none",
                }}
              />

              {/* HUD Reticles centered on Hayabusa2 Spacecraft (x=68.5%, y=51.5%) */}
              <svg
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.34 }}
                viewBox="0 0 600 338"
                preserveAspectRatio="none"
              >
                <circle cx="411" cy="174" r="115" fill="none" stroke="var(--hyb2-accent, #F59E0B)" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="411" cy="174" r="64" fill="none" stroke="var(--hyb2-cyan, #38BDF8)" strokeWidth="0.9" />
                <circle cx="411" cy="174" r="165" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" strokeDasharray="2 4" />
                <line x1="411" y1="14" x2="411" y2="324" stroke="rgba(245, 158, 11, 0.22)" strokeWidth="0.8" />
                <line x1="20" y1="174" x2="580" y2="174" stroke="rgba(245, 158, 11, 0.22)" strokeWidth="0.8" />
              </svg>

              {/* Interactive Glowing Pins */}
              {INSTRUMENTS.map((inst) => {
                const isActive = inst.key === activeKey;
                return (
                  <button
                    key={inst.key}
                    type="button"
                    className="soho-pin-target hyb2-pin-target"
                    style={{
                      position: "absolute",
                      left: inst.pinLeft,
                      top: inst.pinTop,
                      transform: "translate(-50%, -50%)",
                      cursor: "pointer",
                      background: "none",
                      border: "none",
                      padding: 0,
                      zIndex: isActive ? 20 : 6,
                    }}
                    onClick={() => setActiveKey(inst.key)}
                    title={`${inst.num} ${inst.acronym}: ${isUk ? inst.titleUk : inst.titleEn}`}
                  >
                    {isActive ? (
                      <div className="soho-active-badge hyb2-active-badge">
                        <span className="soho-badge-dot pulse" />
                        <span>{inst.num}</span>
                        <span>{inst.acronym}</span>
                      </div>
                    ) : (
                      <div className="soho-mini-target hyb2-mini-target">
                        <span>{inst.num}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Status Banner (below 16:9 schematic so it never overlaps SAM horn tip) */}
            <div
              style={{
                marginTop: 12,
                background: "rgba(10, 14, 26, 0.88)",
                backdropFilter: "blur(10px)",
                padding: "9px 14px",
                borderRadius: 10,
                border: "1px solid rgba(245, 158, 11, 0.3)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
              }}
            >
              <div style={{ color: "var(--hyb2-gold, #FCD34D)", display: "flex", alignItems: "center", gap: 6 }}>
                <span className="psp-dot pulse gold" />
                <span style={{ fontWeight: 700 }}>LOCK:</span>
                <span>{`${current.acronym} • ${current.contractor}`}</span>
              </div>
              <div style={{ color: "var(--hyb2-cyan)", display: "flex", gap: 12 }}>
                <span>PROPULSION: 4× μ10 Xe</span>
                <span style={{ color: "var(--text-dim)" }}>|</span>
                <span>SAMPLE: 5.424 G</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry HUD Bar (3 Cells matching SOHO & Euclid) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              fontSize: 10,
              fontFamily: "var(--font-mono)",
            }}
          >
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>ION PROPULSION:</span>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>4 × μ10 Xenon (28 mN)</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>SAMPLING SYSTEM:</span>
              <span style={{ color: "var(--hyb2-gold, #FCD34D)", fontWeight: 700 }}>1m Horn + 300 m/s Ta</span>
            </div>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 8, borderRadius: 8, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <span style={{ color: "var(--text-dim)", display: "block" }}>DEEP SPACE LINK:</span>
              <span style={{ color: "var(--hyb2-cyan, #38BDF8)", fontWeight: 700 }}>X-Band & 32 GHz Ka</span>
            </div>
          </div>
        </div>

        {/* Right: Deep Technical Dossier for Active Instrument */}
        <div
          className="hyb2-glass-panel psp-glass-panel psp-instrument-panel soho-glass-panel"
          style={{
            padding: 22,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "rgba(10, 14, 26, 0.85)",
            borderColor: "rgba(245, 158, 11, 0.3)",
          }}
        >
          <div>
            {/* Dossier Header Badges */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "10px 14px",
                paddingBottom: 12,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--font-mono)",
                  color: "var(--hyb2-gold, #FCD34D)",
                  background: "rgba(245, 158, 11, 0.15)",
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid rgba(245, 158, 11, 0.3)",
                  lineHeight: 1.3,
                }}
              >
                {current.badgeOrg}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--hyb2-cyan, #38BDF8)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  paddingTop: 4,
                  lineHeight: 1.3,
                }}
              >
                {isUk ? current.badgeTypeUk : current.badgeTypeEn}
              </span>
            </div>

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "#FFFFFF", margin: "0 0 10px", lineHeight: 1.3 }}>
              {isUk ? current.titleUk : current.titleEn}
            </h3>

            <p style={{ fontSize: "0.88rem", color: "rgba(226, 232, 240, 0.88)", lineHeight: 1.55, margin: "0 0 16px" }}>
              {isUk ? current.descUk : current.descEn}
            </p>

            {/* 2x2 Metric Data Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 10,
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec1KUk : current.spec1KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--hyb2-gold, #FCD34D)", marginTop: 2 }}>
                  {isUk ? current.spec1VUk : current.spec1VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec1SubUk : current.spec1SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec2KUk : current.spec2KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {isUk ? current.spec2VUk : current.spec2VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec2SubUk : current.spec2SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec3KUk : current.spec3KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--hyb2-cyan, #38BDF8)", marginTop: 2 }}>
                  {isUk ? current.spec3VUk : current.spec3VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec3SubUk : current.spec3SubEn}
                </div>
              </div>

              <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 10, borderRadius: 10, border: "1px solid rgba(255, 255, 255, 0.06)" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? current.spec4KUk : current.spec4KEn}
                </div>
                <div style={{ fontSize: "1.02rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#34D399", marginTop: 2 }}>
                  {isUk ? current.spec4VUk : current.spec4VEn}
                </div>
                <div style={{ fontSize: 9, color: "var(--text-dim)", marginTop: 2 }}>
                  {isUk ? current.spec4SubUk : current.spec4SubEn}
                </div>
              </div>
            </div>

            {/* Scientific Breakthrough Callout */}
            <div
              style={{
                background: "rgba(245, 158, 11, 0.1)",
                padding: 12,
                borderRadius: 12,
                border: "1px solid rgba(245, 158, 11, 0.3)",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--hyb2-gold)", textTransform: "uppercase", marginBottom: 4 }}>
                {isUk ? "★ ФЛАГМАНСЬКЕ ВІДКРИТТЯ & МІСІЯ" : "★ SCIENTIFIC BREAKTHROUGH"}
              </div>
              <p style={{ fontSize: "0.82rem", color: "rgba(226, 232, 240, 0.95)", margin: 0, lineHeight: 1.45 }}>
                {isUk ? current.breakthroughUk : current.breakthroughEn}
              </p>
            </div>
          </div>

          {/* Action Row & Status Strip */}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255, 255, 255, 0.08)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, fontFamily: "var(--font-mono)", flexWrap: "wrap", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#34D399", fontWeight: 700 }}>
                <span className="psp-dot pulse" style={{ background: "#34D399", width: 7, height: 7 }} />
                <span>{isUk ? current.statusUk : current.statusEn}</span>
              </span>
              <span style={{ color: "var(--text-dim)" }}>Telemetry Pkt: 0x4859</span>
            </div>

            <button
              type="button"
              className="psp-btn-primary hyb2-btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 20px",
                fontSize: 12,
                cursor: "pointer",
              }}
              onClick={() => onOpen3D && onOpen3D(current.id)}
            >
              <span>⛶</span>
              <span>{isUk ? `ПІДСВІТИТИ ${current.acronym} В 3D МОДЕЛІ` : `HIGHLIGHT ${current.acronym} IN 3D`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom Flagship Scientific Payloads Strip */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--hyb2-accent, #F59E0B)", textTransform: "uppercase" }}>
            {isUk ? "ФЛАГМАНСЬКИЙ НАУКОВИЙ КОМПЛЕКС HAYABUSA2" : "FLAGSHIP SCIENTIFIC PAYLOAD SUITE"}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
            {isUk ? "Дистанційний і контактний стек JAXA, ISAS, NAOJ та DLR/CNES" : "Remote & Contact Asteroid Stack by JAXA, ISAS, NAOJ & DLR/CNES"}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 14,
          }}
        >
          {INSTRUMENTS.map((item) => (
            <div
              key={item.key}
              className="hyb2-glass-panel soho-glass-panel"
              style={{
                padding: 16,
                background: "rgba(10, 14, 26, 0.7)",
                borderRadius: 12,
                border: item.key === activeKey ? "1.5px solid var(--hyb2-accent, #F59E0B)" : "1px solid rgba(255, 255, 255, 0.08)",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onClick={() => setActiveKey(item.key)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--hyb2-gold)", fontWeight: 700 }}>
                  {item.num}{" // "}{item.acronym}
                </span>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
                  {isUk ? item.spec4VUk : item.spec4VEn}
                </span>
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, color: "#FFFFFF", margin: "0 0 6px" }}>
                {isUk ? item.titleUk.split(": ")[1] || item.titleUk : item.titleEn.split(": ")[1] || item.titleEn}
              </h4>
              <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "0 0 10px", lineHeight: 1.45 }}>
                {isUk ? item.descUk.slice(0, 105) + "…" : item.descEn.slice(0, 105) + "…"}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "var(--font-mono)", borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: 8 }}>
                <span style={{ color: "var(--text-dim)" }}>{isUk ? "Діапазон:" : "Band:"}</span>
                <span style={{ color: "var(--hyb2-cyan)" }}>{isUk ? item.rangeInfoUk : item.rangeInfoEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
