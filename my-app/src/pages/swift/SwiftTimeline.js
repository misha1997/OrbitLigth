import { LocalizedMissionTimeline } from "../../components/missions/MissionTimeline";

const SWIFT_EVENTS = [
  {
    key: "launch",
    category: "launch",
    dateUk: "20 листопада 2004",
    dateEn: "20 Nov 2004",
    typeUk: "СТАРТ ТА ВИВЕДЕННЯ НА ОРБІТУ",
    typeEn: "LIFTOFF & INSERTION",
    titleUk: "Бездоганний запуск Delta II 7320 з мису Канаверал",
    titleEn: "Delta II 7320 Liftoff from Cape Canaveral SLC-17B",
    descUk:
      "Ракета-носій Boeing Delta II 7320-10C успішно вивела 1 525-кілограмову обсерваторію Swift на кругову низьку навколоземну орбіту (LEO) висотою 570 км із нахилом 20.6°.",
    descEn:
      "A Boeing Delta II 7320-10C rocket launched the 1,525 kg Swift observatory into a pristine 570 km circular low Earth orbit at a low 20.6° inclination.",
    color: "#F43F5E",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", valUk: "Delta II 7320-10C", valEn: "Delta II 7320-10C" },
      { labelUk: "Цільова орбіта", labelEn: "Target Orbit", valUk: "570 км LEO (20.6°)", valEn: "570 km LEO (20.6°)" },
      { labelUk: "Стартова маса", labelEn: "Spacecraft Mass", valUk: "1 525 кг", valEn: "1,525 kg" },
    ],
  },
  {
    key: "first_burst",
    category: "operations",
    dateUk: "17 грудня 2004",
    dateEn: "17 Dec 2004",
    typeUk: "ПЕРШИЙ СПАЛАХ ТА КАЛІБРУВАННЯ",
    typeEn: "FIRST AUTONOMOUS BURST",
    titleUk: "Перший гамма-спалах GRB 041217 та перевірка маски BAT",
    titleEn: "First Detection: GRB 041217 & BAT Coded Mask Commissioning",
    descUk:
      "Телескоп BAT успішно зафіксував свій перший космічний гамма-спалах. Бортовий комп'ютер за лічені секунди виконав деконволюцію тіньограми 52 000 свинцевих плиток, підтвердивши алгоритми автономного наведення.",
    descEn:
      "BAT captured its first cosmic gamma-ray burst. Flight processors deconvolved the 52,000 lead-tile shadowgram in seconds, validating the autonomous targeting flight software.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Час спрацювання", labelEn: "Trigger Latency", valUk: "< 6 секунд", valEn: "< 6 seconds" },
      { labelUk: "Точність BAT", labelEn: "BAT Precision", valUk: "1–4 кутові хвилини", valEn: "1–4 arcminutes" },
      { labelUk: "Плиток у масці", labelEn: "Lead Tiles", valUk: "52 000 елементів", valEn: "52,000 tiles" },
    ],
  },
  {
    key: "short_grb",
    category: "discoveries",
    dateUk: "9 травня 2005",
    dateEn: "9 May 2005",
    typeUk: "НАУКОВИЙ ПРОРИВ",
    typeEn: "SCIENTIFIC BREAKTHROUGH",
    titleUk: "Розкриття таємниці коротких спалахів: GRB 050509B",
    titleEn: "Short GRB Mystery Solved: GRB 050509B Discovery",
    descUk:
      "Swift уперше в історії локалізував рентгенівське післясвітіння короткого гамма-спалаху (< 2 секунд) на околиці еліптичної галактики, вперше експериментально підтвердивши гіпотезу злиття компактних зір.",
    descEn:
      "Swift pinpointed the first X-ray afterglow of a sub-2-second short GRB in an elliptical galaxy, cementing the hypothesis that short bursts originate from colliding compact stars.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Тривалість сплеску", labelEn: "Burst Duration", valUk: "0.04 секунди", valEn: "0.04 seconds" },
      { labelUk: "Тип спалаху", labelEn: "Class", valUk: "Короткий (Short-hard)", valEn: "Short-hard GRB" },
      { labelUk: "Локалізація XRT", labelEn: "XRT Error Circle", valUk: "9.3 кутові секунди", valEn: "9.3 arcsec" },
    ],
  },
  {
    key: "naked_eye",
    category: "discoveries",
    dateUk: "19 березня 2008",
    dateEn: "19 Mar 2008",
    typeUk: "СВІТОВИЙ РЕКОРД",
    typeEn: "WORLD RECORD",
    titleUk: "«Naked-Eye Burst» (GRB 080319B) на відстані 7.5 млрд св. р.",
    titleEn: "Record \"Naked-Eye Burst\" GRB 080319B at 7.5 Gly",
    descUk:
      "Найяскравіший оптичний об'єкт у Всесвіті за всю історію астрономії. Оптичний спалах досяг величини 5.3 mag і протягом 30 секунд був видимий неозброєним людським оком з відстані половини осяжного Всесвіту.",
    descEn:
      "The most luminous optical object ever witnessed. Peaking at magnitude 5.3, the burst was visible to the naked human eye for 30 seconds despite occurring 7.5 billion light-years away.",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Пікова яскравість", labelEn: "Peak Magnitude", valUk: "V = 5.3 mag (видимий оком)", valEn: "V = 5.3 mag (naked-eye)" },
      { labelUk: "Червоний зсув", labelEn: "Redshift", valUk: "z = 0.937 (7.5 млрд св. р.)", valEn: "z = 0.937 (7.5 Gly)" },
      { labelUk: "Еквівалент енергії", labelEn: "Isotropic Energy", valUk: "10⁵⁴ ерг", valEn: "10⁵⁴ erg" },
    ],
  },
  {
    key: "tde_jet",
    category: "discoveries",
    dateUk: "28 березня 2011",
    dateEn: "28 Mar 2011",
    typeUk: "ВІДКРИТТЯ НОВОГО ФЕНОМЕНУ",
    typeEn: "RELATIVISTIC PHENOMENON",
    titleUk: "Swift J1644+57: Народження релятивістського джета TDE",
    titleEn: "Swift J1644+57: Birth of a Relativistic TDE Jet",
    descUk:
      "Обсерваторія зафіксувала безпрецедентний рентгенівський спалах, коли надмасивна чорна діра масою в мільйон Сонць розірвала зорю, що підійшла занадто близько, і сформувала релятивістський джет, спрямований прямо на Землю.",
    descEn:
      "Swift detected an unprecedented high-energy outburst as a supermassive black hole devoured a passing star, launching a brand-new relativistic particle beam aimed toward Earth.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Маса чорної діри", labelEn: "Black Hole Mass", valUk: "~ 10⁶ сонячних мас", valEn: "~ 10⁶ Solar masses" },
      { labelUk: "Швидкість джета", labelEn: "Jet Velocity", valUk: "> 0.995c", valEn: "> 0.995c" },
      { labelUk: "Світіння в рентгені", labelEn: "Peak X-ray Flux", valUk: "У 10 000 разів вище норми", valEn: "10,000x quiescent" },
    ],
  },
  {
    key: "kilonova",
    category: "discoveries",
    dateUk: "17 серпня 2017",
    dateEn: "17 Aug 2017",
    typeUk: "МУЛЬТИМЕСЕНДЖЕРНИЙ ТРІУМФ",
    typeEn: "MULTI-MESSENGER MILESTONE",
    titleUk: "GW170817 / AT2017gfo: УФ- та рентгенівське відкриття кілонової",
    titleEn: "GW170817 / AT2017gfo: UV & X-ray Characterization of Kilonova",
    descUk:
      "Телескопи UVOT та XRT провели швидке автоматичне картографування області гравітаційно-хвильового сигналу LIGO/Virgo. UVOT зареєстрував яскравий синій ультрафіолетовий компонент кілонової, довівши утворення важких елементів (золота і платини).",
    descEn:
      "Swift UVOT and XRT rapidly tiled the LIGO/Virgo error box, capturing vital early ultraviolet light from the neutron star merger and confirming r-process nucleosynthesis of heavy elements.",
    color: "#10B981",
    metrics: [
      { labelUk: "Кількість полів", labelEn: "Tiled Fields", valUk: "750+ експозицій", valEn: "750+ pointings" },
      { labelUk: "УФ-спостереження", labelEn: "UV Detection", valUk: "УФ-пік у перші 24 години", valEn: "UV peak in first 24h" },
      { labelUk: "Відстань події", labelEn: "Distance", valUk: "130 млн св. років (NGC 4993)", valEn: "130 Mly (NGC 4993)" },
    ],
  },
  {
    key: "renaming",
    category: "operations",
    dateUk: "10 січня 2018",
    dateEn: "10 Jan 2018",
    typeUk: "ВШАНУВАННЯ ЛІДЕРА",
    typeEn: "MISSION RENAMING",
    titleUk: "Офіційне перейменування на честь доктора Ніла Герельса",
    titleEn: "NASA Renames Mission to Neil Gehrels Swift Observatory",
    descUk:
      "На засіданні Американського астрономічного товариства NASA офіційно перейменувала місію на честь її беззмінного головного наукового керівника Ніла Герельса (1952–2017), визнаючи його лідерство в дослідженні нестаціонарного Всесвіту.",
    descEn:
      "At the AAS meeting, NASA officially renamed the observatory the Neil Gehrels Swift Observatory to honor founding Principal Investigator Neil Gehrels (1952–2017).",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Науковий внесок", labelEn: "Scientific Leadership", valUk: "Головний дослідник (1998–2017)", valEn: "PI (1998–2017)" },
      { labelUk: "Агенція", labelEn: "Authority", valUk: "NASA Headquarters", valEn: "NASA Headquarters" },
      { labelUk: "Статус", labelEn: "Status", valUk: "Офіційна назва місії", valEn: "Official designation" },
    ],
  },
  {
    key: "the_boat",
    category: "discoveries",
    dateUk: "9 жовтня 2022",
    dateEn: "9 Oct 2022",
    typeUk: "ЕПОХАЛЬНИЙ СПАЛАХ",
    typeEn: "HISTORIC MONSTER BURST",
    titleUk: "GRB 221009A «The BOAT»: Найяскравіший гамма-спалах за 10 000 років",
    titleEn: "GRB 221009A \"The BOAT\": Brightest Of All Time",
    descUk:
      "Колосальний спалах повністю засліпив детектори багатьох космічних супутників. Телескоп Swift XRT зафіксував неймовірні концентричні рентгенівські кільця пилової луни, що відбивалися від міжзоряних пилових хмар у нашій Галактиці.",
    descEn:
      "The epochal burst saturated detectors worldwide. Swift XRT captured over 20 stunning concentric X-ray dust echo rings scattering off interstellar clouds in the Milky Way.",
    color: "#F43F5E",
    metrics: [
      { labelUk: "Рідкісність події", labelEn: "Event Frequency", valUk: "1 раз на 10 000 років", valEn: "1-in-10,000 year rate" },
      { labelUk: "Пилові кільця", labelEn: "X-ray Dust Rings", valUk: "20 концентричних оболонок", valEn: "20 concentric rings" },
      { labelUk: "Енергетичний вихід", labelEn: "Energy Release", valUk: "E_iso > 10⁵⁵ ерг", valEn: "E_iso > 10⁵⁵ erg" },
    ],
  },
  {
    key: "legacy",
    category: "operations",
    dateUk: "2024–2026+",
    dateEn: "2024–2026+",
    typeUk: "НАУКОВА СПАДЩИНА",
    typeEn: "MISSION LEGACY & ARCHIVE",
    titleUk: "22 роки безперервної служби: 1 650+ GRB та відкритий архів",
    titleEn: "22 Years of Relativistic Watch: 1,650+ GRBs & Open Science",
    descUk:
      "Обсерваторія завершила 22-річну активну фазу спостережень, виконавши понад 300 000 автономних перенаведень і передавши світовій науковій спільноті найбагатший у світі архів багатохвильових спостережень космічних вибухів.",
    descEn:
      "Swift concluded 22 years of active flight operations, logging over 300,000 autonomous slews and providing humanity with the gold-standard archive of multi-wavelength cosmic cataclysms.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Зареєстровано GRB", labelEn: "Cataloged GRBs", valUk: "1 650+ спалахів", valEn: "1,650+ detected" },
      { labelUk: "Автономних поворотів", labelEn: "Autonomous Slews", valUk: "300 000+ маневрів", valEn: "300,000+ slews" },
      { labelUk: "Публікацій за даними", labelEn: "Scientific Papers", valUk: "5 000+ рецензованих статей", valEn: "5,000+ refereed" },
    ],
  },
];

const filters = [["discoveries", "Відкриття", "Discoveries"], ["operations", "Робота апарата", "Operations"], ["launch", "Запуск", "Launch"]];

export default function SwiftTimeline({ isUk }) {
  return <>

    <LocalizedMissionTimeline isUk={isUk} entries={SWIFT_EVENTS} filters={filters}
      title={isUk ? "Хронологія Swift" : "Swift mission timeline"} />
  </>;
}
