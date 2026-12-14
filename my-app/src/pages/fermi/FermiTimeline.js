import MissionTimeline from "../../components/missions/MissionTimeline";

const FERMI_EVENTS = [
  {
    key: "launch",
    category: "launch",
    year: "2008",
    dateUk: "11 червня 2008",
    dateEn: "11 Jun 2008",
    typeUk: "СТАРТ ТА ВИВЕДЕННЯ НА ОРБІТУ",
    typeEn: "LIFTOFF & INSERTION",
    titleUk: "Старт Delta II 7920H та вихід на 550-км орбіту LEO",
    titleEn: "Delta II 7920H Liftoff & 550 km LEO Insertion",
    descUk:
      "Ракета Delta II компанії United Launch Alliance успішно стартувала з мису Канаверал (SLC-17B). Апарат GLAST масою 4303 кг було виведено на кругову низьку навколоземну орбіту висотою 550 км із нахилом 25.6°.",
    descEn:
      "A United Launch Alliance Delta II 7920H rocket launched from Cape Canaveral SLC-17B, placing the 4,303 kg GLAST observatory into a circular low Earth orbit at 550 km altitude and 25.6° inclination.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", val: "Delta II 7920H-10C" },
      { labelUk: "Висота орбіти", labelEn: "Orbital Altitude", val: "550 km (LEO)" },
      { labelUk: "Стартова маса", labelEn: "Launch Mass", val: "4,303 kg" },
    ],
  },
  {
    key: "first_light",
    category: "launch",
    year: "2008",
    dateUk: "26 серпня 2008",
    dateEn: "26 Aug 2008",
    typeUk: "FIRST LIGHT ТА НАЙМЕНУВАННЯ",
    typeEn: "FIRST LIGHT & RENAMING",
    titleUk: "Перейменування на честь Енріко Фермі та First Light Map",
    titleEn: "Renaming for Enrico Fermi & First Light All-Sky Map",
    descUk:
      "NASA офіційно перейменувала місію GLAST на честь видатного фізика Енріко Фермі, основоположника теорії прискорення космічних променів. Оприлюднено першу гамма-карту неба, складену лише за 95 годин спостережень.",
    descEn:
      "NASA officially rechristened GLAST the Fermi Gamma-ray Space Telescope in tribute to Enrico Fermi. Inaugural First Light observations delivered an all-sky map matching decades of earlier space missions in just 95 hours.",
    color: "#38BDF8",
    metrics: [
      { labelUk: "Час спостережень", labelEn: "Exposure Time", val: "95 годин" },
      { labelUk: "Поле огляду", labelEn: "Survey Cadence", val: "100% неба / 3 години" },
      { labelUk: "Прилади", labelEn: "Payload", val: "LAT + GBM активні" },
    ],
  },
  {
    key: "bubbles",
    category: "discoveries",
    year: "2010",
    dateUk: "9 листопада 2010",
    dateEn: "9 Nov 2010",
    typeUk: "ФЛАГМАНСЬКЕ ВІДКРИТТЯ",
    typeEn: "FLAGSHIP DISCOVERY",
    titleUk: "Відкриття гігантських «Бульбашок Фермі»",
    titleEn: "Discovery of Monumental 25,000 ly Fermi Bubbles",
    descUk:
      "Аналіз даних телескопа LAT виявив дві гігантські надуті структури гамма-випромінювання, що симетрично височіють на 25 000 світлових років над і під ядром Чумацького Шляху. Це свідчить про колосальне виверження надмасивної чорної діри Стрілець A* мільйони років тому.",
    descEn:
      "Astrophysicists analyzing Fermi LAT data discovered two gigantic bilobular gamma-ray bubbles spanning 25,000 light-years above and below the Milky Way center, revealing ancient energetic jet outflows from Sagittarius A*.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Розмах бульбашок", labelEn: "Total Extent", val: "50,000 св. років" },
      { labelUk: "Діапазон енергії", labelEn: "Energy Window", val: "1 – 100 GeV" },
      { labelUk: "Джерело", labelEn: "Source Engine", val: "Sagittarius A* Core" },
    ],
  },
  {
    key: "crab_flare",
    category: "discoveries",
    year: "2011",
    dateUk: "Квітень 2011",
    dateEn: "April 2011",
    typeUk: "ЕКСТРЕМАЛЬНА ФІЗИКА ПЛАЗМИ",
    typeEn: "EXTREME PLASMA PHYSICS",
    titleUk: "Небачені спалахи Крабоподібної туманності",
    titleEn: "Furious Synchrotron Flares from Crab Nebula",
    descUk:
      "Fermi зафіксував гамма-спалах у Крабоподібній туманності, під час якого потік фотонів підскочив у 30 разів за лічені дні. Це довело наявність надшвидкого магнітного перез'єднання у вітрі пульсара, що перевищує класичну межу радіаційних втрат.",
    descEn:
      "Fermi recorded astonishing gamma-ray flares where the Crab Nebula's flux surged 30-fold within days, demonstrating explosive magnetic reconnection far exceeding classical electrodynamic radiation-reaction limits.",
    color: "#F59E0B",
    metrics: [
      { labelUk: "Зростання потоку", labelEn: "Flux Increase", val: "30-кратне" },
      { labelUk: "Фотонна енергія", labelEn: "Photon Energy", val: "до 500 MeV" },
      { labelUk: "Механізм", labelEn: "Mechanism", val: "Магнітне перез'єднання" },
    ],
  },
  {
    key: "gw170817",
    category: "multimessenger",
    year: "2017",
    dateUk: "17 серпня 2017",
    dateEn: "17 Aug 2017",
    typeUk: "МУЛЬТИМЕСЕНДЖЕРНИЙ ПРОРИВ",
    typeEn: "MULTI-MESSENGER BREAKTHROUGH",
    titleUk: "Злиття нейтронних зір: GW170817 та GRB 170817A",
    titleEn: "Colliding Neutron Stars: GW170817 & GRB 170817A",
    descUk:
      "Детектор Fermi GBM зафіксував спалах гамма-променів через 1.7 секунди після того, як обсерваторії гравітаційних хвиль LIGO та Virgo зареєстрували сигнал від зіткнення двох нейтронних зір на відстані 130 млн св. років. Це стало першим спільним детектуванням світла і гравітації.",
    descEn:
      "Fermi GBM detected a short gamma-ray burst a mere 1.7 seconds after LIGO/Virgo intercepted gravitational waves from two inspiraling neutron stars 130 Mly away, proving binary mergers produce short GRBs and kilonovae.",
    color: "#10B981",
    metrics: [
      { labelUk: "Затримка світла", labelEn: "Time Delay", val: "1.7 секунди" },
      { labelUk: "Тривалість T90", labelEn: "T90 Duration", val: "0.5 секунди" },
      { labelUk: "Швидкість гравітації", labelEn: "Speed of Gravity", val: "c ± 3×10⁻¹⁵" },
    ],
  },
  {
    key: "the_boat",
    category: "discoveries",
    year: "2022",
    dateUk: "9 жовтня 2022",
    dateEn: "9 Oct 2022",
    typeUk: "НАЙПОТУЖНІШИЙ СПАЛАХ В ІСТОРІЇ",
    typeEn: "BRIGHTEST OF ALL TIME",
    titleUk: "«The BOAT» (GRB 221009A) — Спалах тисячоліття",
    titleEn: "\"The BOAT\" (GRB 221009A) — The Burst of a Millennium",
    descUk:
      "Fermi зареєстрував найяскравіший гамма-спалах за всю історію спостережень, який трапляється раз на 10 000 років. Потужність спалаху засліпила більшість орбітальних детекторів, а телескоп LAT зафіксував фотон із рекордною енергією 99.3 ГеВ.",
    descEn:
      "Fermi recorded the Brightest Of All Time (\"The BOAT\"), a once-in-10,000-year cosmological collapsar explosion at z = 0.151, detecting photons up to 99.3 GeV and perturbing Earth's upper atmospheric conductivity.",
    color: "#EF4444",
    metrics: [
      { labelUk: "Рекордний фотон", labelEn: "Record Photon", val: "99.3 GeV (LAT)" },
      { labelUk: "Ізотропна енергія", labelEn: "Equivalent Energy", val: "~10⁵⁵ ерг" },
      { labelUk: "Рідкісність події", labelEn: "Event Frequency", val: "1 на 10,000 років" },
    ],
  },
  {
    key: "extended_catalog",
    category: "catalog",
    year: "2024–2026+",
    dateUk: "2024–2026+",
    dateEn: "2024–2026+",
    typeUk: "РОЗШИРЕНА МІСІЯ ТА КАТАЛОГ",
    typeEn: "EXTENDED MISSION & CATALOG",
    titleUk: "16+ років на орбіті: Каталог 4FGL-DR4 та темна матерія",
    titleEn: "16+ Years in Flight: 4FGL-DR4 Catalog & Dark Matter Limits",
    descUk:
      "Телескоп Fermi продовжує роботу в бездоганному технічному стані. Опубліковано четвертий каталог точкових джерел 4FGL-DR4, що містить понад 7 000 об'єктів. Спостереження карликових галактик встановили найсуворіші у світі обмеження на масу частинок темної матерії.",
    descEn:
      "Fermi operates in peak extended health, releasing the 4FGL-DR4 catalog with over 7,000 high-energy sources while providing the world's strictest astrophysical bounds on dark matter WIMP self-annihilation cross-sections.",
    color: "#C084FC",
    metrics: [
      { labelUk: "Джерел у каталозі", labelEn: "Catalog Sources", val: "> 7,000 (4FGL)" },
      { labelUk: "Орбітальних витків", labelEn: "Orbital Passes", val: "> 90,000 LEO" },
      { labelUk: "Науковий статус", labelEn: "Science Status", val: "Активна місія 2026+" },
    ],
  },
];

export default function FermiTimeline({ isUk }) {
  const categories = [
    { id: "all", label: isUk ? "Усі події" : "All Milestones" },
    { id: "launch", label: isUk ? "Запуск і перше світло" : "Launch & First Light" },
    { id: "discoveries", label: isUk ? "Головні відкриття" : "Major Discoveries" },
    { id: "multimessenger", label: isUk ? "Мультимесенджерні сигнали" : "Multi-Messenger" },
    { id: "catalog", label: isUk ? "Каталог і 2026+" : "Catalog & 2026+" },
  ];
  const events = FERMI_EVENTS.map(event => ({
    id: event.key, year: event.year, displayDate: isUk ? event.dateUk : event.dateEn,
    title: isUk ? event.titleUk : event.titleEn, type: isUk ? event.typeUk : event.typeEn,
    description: isUk ? event.descUk : event.descEn, category: event.category, color: event.color,
    metrics: event.metrics.map(metric => ({ label: isUk ? metric.labelUk : metric.labelEn, value: metric.val })),
  }));

  return <MissionTimeline eyebrow={isUk ? "Хроніка місії Fermi" : "Fermi mission chronology"}
    title={isUk ? "Хронологія місії від запуску до спалаху тисячоліття" : "Mission Timeline: From Liftoff to the BOAT"}
    description={isUk ? "Головні наукові та інженерні віхи обсерваторії Fermi." : "Key scientific and engineering milestones of the Fermi Gamma-ray Space Telescope."}
    events={events} categories={categories} />;
}
