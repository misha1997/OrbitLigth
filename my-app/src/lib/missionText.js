import values from "../i18n/mission-values.en.json";

const months = { січня: 0, лютого: 1, березня: 2, квітня: 3, травня: 4, червня: 5, липня: 6, серпня: 7, вересня: 8, жовтня: 9, листопада: 10, грудня: 11 };
// Legacy scientific tables use source-language values as keys. Translate at
// their display boundary, keeping the underlying measurements unchanged.
export function missionText(value, isUk) {
  if (typeof value !== "string") return value;
  const date = value.trim().match(/^(\d{1,2})\s+([А-Яа-яіїєґІЇЄҐ]+)\s+(\d{4})$/u);
  if (date && months[date[2].toLowerCase()] !== undefined) {
    return new Intl.DateTimeFormat(isUk ? "uk-UA" : "en-GB", { dateStyle: "medium", timeZone: "UTC" })
      .format(new Date(Date.UTC(Number(date[3]), months[date[2].toLowerCase()], Number(date[1]))));
  }
  if (isUk) return value;
  if (Object.prototype.hasOwnProperty.call(values, value.trim())) return values[value.trim()];
  // Units also occur in numeric template literals and abbreviated card labels.
  return value.replace(/млн км/g, "million km").replace(/км\/год/g, "km/h").replace(/км/g, "km")
    .replace(/мм/g, "mm").replace(/нм/g, "nm").replace(/кг/g, "kg").replace(/Вт/g, "W")
    .replace(/ГГц/g, "GHz").replace(/МГц/g, "MHz").replace(/Гц/g, "Hz");
}
