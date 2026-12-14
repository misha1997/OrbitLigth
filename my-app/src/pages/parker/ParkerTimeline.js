import MissionTimeline from "../../components/missions/MissionTimeline";
import { useTranslation } from "react-i18next";

const EVENTS = [
  {
    key: "t1",
    category: "launch",
    typeUk: "СТАРТ ТА ВІДЛІТ",
    typeEn: "LAUNCH & DEPARTURE",
    speedUk: "342 000 км/год",
    speedEn: "342,000 km/h",
    badgeColor: "var(--gold)",
    metrics: [
      { labelUk: "Ракета-носій", labelEn: "Launch Vehicle", val: "Delta IV Heavy" },
      { labelUk: "Майданчик", labelEn: "Site", val: "CCAFS SLC-37B" },
      { labelUk: "Енергія C3", labelEn: "Escape Energy", val: "154 km²/s²" },
    ],
  },
  {
    key: "t2",
    category: "flybys",
    typeUk: "ГРАВІТАЦІЙНИЙ МАНЕВР 1",
    typeEn: "GRAVITY ASSIST 1",
    speedUk: "468 000 км/год",
    speedEn: "468,000 km/h",
    badgeColor: "var(--psp-cyan)",
    metrics: [
      { labelUk: "Висота над Венерою", labelEn: "Venus Altitude", val: "2,548 km" },
      { labelUk: "Зрізання енергії", labelEn: "Speed Reduction", val: "-1.2 km/s" },
      { labelUk: "Перигелій 2", labelEn: "Next Perihelion", val: "24.8M km (0.166 AU)" },
    ],
  },
  {
    key: "t3",
    category: "records",
    typeUk: "ПЕРШИЙ ПЕРИГЕЛІЙ",
    typeEn: "FIRST PERIHELION",
    speedUk: "343 180 км/год",
    speedEn: "343,180 km/h",
    badgeColor: "var(--psp-flare)",
    metrics: [
      { labelUk: "Дистанція до Сонця", labelEn: "Solar Distance", val: "24.8M km (35.7 Rs)" },
      { labelUk: "Попередній рекорд", labelEn: "Previous Record", val: "Helios 2 (1976)" },
      { labelUk: "Температура щита", labelEn: "Front TPS", val: "437 °C" },
    ],
  },
  {
    key: "t4",
    category: "records",
    typeUk: "ІСТОРИЧНИЙ ПРОРИВ // ДОТИК ДО СОНЦЯ",
    typeEn: "HISTORIC BREAKTHROUGH // TOUCHING THE SUN",
    speedUk: "532 000 км/год",
    speedEn: "532,000 km/h",
    badgeColor: "var(--psp-flare)",
    metrics: [
      { labelUk: "Критична межа", labelEn: "Critical Surface", val: "Alfvén Point (18.8 Rs)" },
      { labelUk: "Середовище", labelEn: "Environment", val: "Sub-Alfvénic Corona" },
      { labelUk: "Відкриття", labelEn: "Key Discovery", val: "Magnetic Switchbacks" },
    ],
  },
  {
    key: "t5",
    category: "flybys",
    typeUk: "ФІНАЛЬНИЙ МАНЕВР ВЕНЕРИ 7",
    typeEn: "FINAL VENUS FLYBY 7",
    speedUk: "635 000 км/год",
    speedEn: "635,000 km/h",
    badgeColor: "var(--psp-cyan)",
    metrics: [
      { labelUk: "Орбітальний період", labelEn: "Orbital Period", val: "88 days" },
      { labelUk: "Резонанс", labelEn: "Resonance", val: "Venus 5:1 Lock" },
      { labelUk: "Ціль", labelEn: "Target", val: "0.04 AU Final Orbit" },
    ],
  },
  {
    key: "t6",
    category: "records",
    typeUk: "РЕКОРДНЕ ЗБЛИЖЕННЯ // РЕКОРД ЛЮДСТВА",
    typeEn: "RECORD CLOSEST APPROACH // HUMANITY RECORD",
    speedUk: "692 000 км/год (192.2 км/с)",
    speedEn: "692,000 km/h (192.2 km/s)",
    badgeColor: "var(--gold)",
    metrics: [
      { labelUk: "Перигелій", labelEn: "Perihelion", val: "6.16M km (0.041 AU / 9.86 Rs)" },
      { labelUk: "Температура щита", labelEn: "Shield Temp", val: "1,370 °C" },
      { labelUk: "Оцінка температури за щитом", labelEn: "Design temperature behind the shield", val: "≈ 30 °C" },
    ],
  },
];

export default function ParkerTimeline() {
  const { t, i18n } = useTranslation();
  const uk = i18n.language === "uk";
  const categories = [
    { id: "all", label: uk ? "Усі етапи" : "All stages" },
    { id: "flybys", label: uk ? "Гравітаційні маневри" : "Venus gravity assists" },
    { id: "records", label: uk ? "Рекорди та занурення" : "Records & coronal dives" },
  ];
  const events = EVENTS.map(event => ({
    id: event.key, category: event.category, color: event.badgeColor,
    year: t("parker.timeline." + event.key + "_num"),
    displayDate: t("parker.timeline." + event.key + "_tag"),
    title: t("parker.timeline." + event.key + "_title"),
    description: t("parker.timeline." + event.key + "_body"),
    type: uk ? event.typeUk : event.typeEn,
    metrics: [{ label: uk ? "Швидкість" : "Speed", value: uk ? event.speedUk : event.speedEn },
      ...event.metrics.map(metric => ({ label: uk ? metric.labelUk : metric.labelEn, value: metric.val }))],
  }));
  return <MissionTimeline embedded eyebrow={uk ? "Віхи місії" : "Mission milestones"}
    title={uk ? "Хронологія місії: Дотик до Сонця" : "Mission Timeline: Touching the Sun"}
    events={events} categories={categories} />;
}
