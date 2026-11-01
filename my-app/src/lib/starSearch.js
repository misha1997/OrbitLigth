import { CONSTELLATION_NAMES } from "./constellation_names";
import { STAR_CONSTELLATION_FORMS } from "./starConstellationForms";

function normalize(value) {
  return String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[’‘'`\s-]/g, "");
}

const GREEK_LETTERS = [
  ["α", "Alp", "Alpha", "Альфа", "Alf"], ["β", "Bet", "Beta", "Бета"],
  ["γ", "Gam", "Gamma", "Гамма", "Ґамма"], ["δ", "Del", "Delta", "Дельта"],
  ["ε", "Eps", "Epsilon", "Епсилон", "Епсілон"], ["ζ", "Zet", "Zeta", "Дзета", "Зета"],
  ["η", "Eta", "Eta", "Ета"], ["θ", "The", "Theta", "Тета"],
  ["ι", "Iot", "Iota", "Йота"], ["κ", "Kap", "Kappa", "Каппа"],
  ["λ", "Lam", "Lambda", "Лямбда"], ["μ", "Mu", "Mu", "Мю"],
  ["ν", "Nu", "Nu", "Ню"], ["ξ", "Xi", "Xi", "Ксі"],
  ["ο", "Omi", "Omicron", "Омікрон"], ["π", "Pi", "Pi", "Пі"],
  ["ρ", "Rho", "Rho", "Ро"], ["σ", "Sig", "Sigma", "Сигма"],
  ["τ", "Tau", "Tau", "Тау"], ["υ", "Ups", "Upsilon", "Іпсилон"],
  ["φ", "Phi", "Phi", "Фі"], ["χ", "Chi", "Chi", "Хі"],
  ["ψ", "Psi", "Psi", "Псі"], ["ω", "Ome", "Omega", "Омега"]
];

function designationNames(star) {
  if (!star.bayer || !star.const) return null;
  // HYG combines Flamsteed and Bayer designations, e.g. "52Tau Cet".
  // The inline catalogue stores just the Greek letter, e.g. "τ".
  const value = star.bayer.normalize("NFKD").replace(/\s/g, "");
  const compact = value.match(/^(?:\d+)?([a-z]{2,3})(\d*)([a-z]{3})$/i);
  const greek = value.match(/^([α-ω])(\d*)$/i);
  const flamsteed = value.match(/^(\d+)([a-z]{3})$/i);
  const key = star.const.toUpperCase();
  const forms = STAR_CONSTELLATION_FORMS[key];
  const nominative = CONSTELLATION_NAMES[key];
  const constNames = [...new Set([star.const, forms?.en, forms?.uk, nominative?.en, nominative?.uk, ...(forms?.aliases || [])].filter(Boolean))];
  if (flamsteed && flamsteed[2].toLowerCase() === star.const.toLowerCase()) {
    return {
      uk: `${flamsteed[1]} ${forms?.uk || star.const}`,
      en: `${flamsteed[1]} ${forms?.en || star.const}`,
      aliases: constNames.map(name => `${flamsteed[1]} ${name}`)
    };
  }
  const letter = GREEK_LETTERS.find(([symbol, abbr]) => greek
    ? symbol === greek[1].toLowerCase() : compact && abbr.toLowerCase() === compact[1].toLowerCase());
  if (!letter || (compact && compact[3].toLowerCase() !== star.const.toLowerCase())) return null;
  const suffix = (greek || compact)[2];
  const [, , en, uk] = letter;
  const number = value.match(/^(\d+)/)?.[1];
  // A query without a component number should find all numbered components,
  // while an explicit Alpha2/α² query continues to select just that component.
  const suffixes = suffix ? [suffix, ""] : [""];
  return {
    uk: `${uk}${suffix} ${forms?.uk || star.const}`,
    en: `${en}${suffix} ${forms?.en || star.const}`,
    aliases: letter.flatMap(value => suffixes.flatMap(component => constNames.map(name => `${value}${component} ${name}`)))
      .concat(number ? constNames.map(name => `${number} ${name}`) : [])
  };
}

// Index names and designations once, independently of the horizon, season and rendered LOD.
// The inline catalogue uses HIP identifiers; the compact catalogue uses HYG.
export function buildStarSearchIndex(stars = [], aliases = []) {
  const translations = new Map(aliases.filter(s => s.name_en).map(s => [normalize(s.name_en), s.name]));
  return stars.flatMap(source => {
    const compact = Array.isArray(source);
    if (compact && (source[0] === 0 || (!source[4] && !source[5]))) return []; // Skip the Sun and rows with no searchable designation.
    const star = compact ? {
      id: source[0], catalog: "HYG", ra: source[1], dec: source[2], mag: source[3],
      name_en: source[4], name: translations.get(normalize(source[4])) || source[4],
      bayer: source[5] || "", const: source[6] || ""
    } : { ...source, catalog: "HIP" };
    const designation = designationNames(star);
    const rawDesignation = compact ? star.bayer : `${star.bayer || ""} ${star.const || ""}`.trim();
    if (!star.name && !star.name_en) {
      if (!star.bayer) return [];
      star.name = designation?.uk || rawDesignation;
      star.name_en = designation?.en || rawDesignation;
    }
    const names = [...new Set([star.name, star.name_en, rawDesignation, ...(designation?.aliases || [])].filter(Boolean).map(normalize))];
    return [{ star, names }];
  });
}

export function searchStars(index, query, limit = 8) {
  const term = normalize(query);
  if (term.length < 2) return [];
  return index.flatMap(entry => {
    const rank = Math.min(...entry.names.map(name => name === term ? 0 : name.startsWith(term) ? 1 : name.includes(term) ? 2 : 3));
    return rank < 3 ? [{ star: entry.star, rank }] : [];
  }).sort((a, b) => a.rank - b.rank || a.star.mag - b.star.mag || a.star.id - b.star.id)
    .slice(0, limit).map(entry => entry.star);
}

export function starName(star, lang) {
  return (lang === "en" ? star.name_en || star.name : star.name || star.name_en) || `${star.catalog} ${star.id}`;
}
