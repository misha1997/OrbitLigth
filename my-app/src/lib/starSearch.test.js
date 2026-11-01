import { buildStarSearchIndex, searchStars, starName } from "./starSearch";
import { readFileSync } from "fs";
import { join } from "path";
import { STAR_CONSTELLATION_FORMS } from "./starConstellationForms";

const aliases = [{ id: 32349, name: "Сіріус", name_en: "Sirius" }];
const stars = [
  [0, 0, 0, -26, "Sol", "", ""],
  [32263, 101.28, -16.71, -1.44, "Sirius", "9Alp CMa", "CMa"],
  [2, 0, 0, 4, "Sirius Companion", "", "CMa"],
  [3, 0, 0, 1, "Café's Star", "", ""],
  [4, 0, 0, 2, "", "", ""]
];
const sky = JSON.parse(readFileSync(join(__dirname, "../../public/data/celestial_data.json"), "utf8"));
const fullCatalog = JSON.parse(readFileSync(join(__dirname, "../../public/data/real_stars.json"), "utf8"));

test("matches either language and ranks exact names first without mixing HIP and HYG IDs", () => {
  const index = buildStarSearchIndex(stars, aliases);
  expect(index).toHaveLength(3);
  expect(searchStars(index, "  СІРІУС  ")[0]).toMatchObject({ id: 32263, catalog: "HYG", name: "Сіріус" });
  expect(searchStars(index, "SIRIUS").map(s => s.id)).toEqual([32263, 2]);
  expect(searchStars(index, "cafes")[0].id).toBe(3);
  expect(searchStars(index, "s")).toEqual([]);
  expect(searchStars(index, "missing")).toEqual([]);
  expect(searchStars(index, "sirius", 1)).toHaveLength(1);
  expect(starName(searchStars(index, "сіріус")[0], "en")).toBe("Sirius");
});

test("keeps the inline catalogue's HIP identity and searches its localised name", () => {
  const [star] = searchStars(buildStarSearchIndex(aliases), "Sirius");
  expect(star).toMatchObject({ id: 32349, catalog: "HIP" });
  expect(starName(star, "uk")).toBe("Сіріус");
});

test("finds Tau Ceti in both real catalogues by Ukrainian, English and Bayer/Flamsteed designations", () => {
  const inline = sky.stars;
  const full = fullCatalog;
  const miniIndex = buildStarSearchIndex(inline);
  const fullIndex = buildStarSearchIndex(full, inline);
  for (const query of ["Тау Кита", "тау-кита", "Tau Ceti", "Tau Cet", "τ Cet", "τCet"]) {
    expect(searchStars(miniIndex, query)[0]).toMatchObject({ id: 8102, catalog: "HIP", const: "Cet" });
    expect(searchStars(fullIndex, query)[0]).toMatchObject({ id: 8087, catalog: "HYG", const: "Cet" });
  }
  const [tau] = searchStars(fullIndex, "52 Cet");
  expect(tau).toMatchObject({ id: 8087, mag: 3.49 });
  expect(starName(tau, "uk")).toBe("Тау Кита");
  expect(starName(tau, "en")).toBe("Tau Ceti");
  expect(inline.find(star => star.id === 8102).name).toBe(""); // Indexing must not mutate the shared catalogue.
});

test("full Ukrainian and Latin Bayer forms are searchable for all 88 catalogue constellations", () => {
  expect(Object.keys(STAR_CONSTELLATION_FORMS).sort()).toEqual(sky.constellations.map(c => c.id.toUpperCase()).sort());
  const compact = sky.constellations.map((c, i) => [i + 1, 0, 0, 1, null, `Alp ${c.id}`, c.id]);
  const inline = sky.constellations.map((c, i) => ({ id: i + 1, ra: 0, dec: 0, mag: 1, bayer: "α", const: c.id }));
  for (const index of [buildStarSearchIndex(compact), buildStarSearchIndex(inline)]) {
    sky.constellations.forEach((c, i) => {
      const forms = STAR_CONSTELLATION_FORMS[c.id.toUpperCase()];
      for (const query of [`Альфа ${forms.uk}`, `Alpha ${forms.en}`, `α ${c.id}`]) {
        expect(searchStars(index, query)[0]).toMatchObject({ id: i + 1, const: c.id });
      }
    });
  }
});

test("real stars retain their identity across proper names, full constellation names and numbered components", () => {
  const full = buildStarSearchIndex(fullCatalog, sky.stars);
  const mini = buildStarSearchIndex(sky.stars);
  for (const [query, hyg, hip] of [
    ["Епсилон Ерідана", 16496, 16537], ["Epsilon Eridani", 16496, 16537],
    ["Бета Оріона", 24378, 24436], ["Beta Orionis", 24378, 24436],
    ["Альфа Ліри", 90979, 91262], ["Alpha Lyrae", 90979, 91262],
    ["Альфа2 Центавра", 71453, 71681], ["α² Cen", 71453, 71681]
  ]) {
    expect(searchStars(full, query)[0]).toMatchObject({ id: hyg, catalog: "HYG" });
    expect(searchStars(mini, query)[0]).toMatchObject({ id: hip, catalog: "HIP" });
  }
  for (const query of ["Альфа Центавра", "Альфа Кентавра", "Alpha Centauri", "α Cen"]) {
    expect(searchStars(full, query).map(s => s.id)).toEqual([71456, 71453]);
    expect(searchStars(mini, query).map(s => s.id)).toEqual([71683, 71681]);
  }
  expect(searchStars(full, "Мю1 Скорпіона")[0]).toMatchObject({ id: 82263, name_en: "Xamidimura" });
  expect(searchStars(full, "Mu 1 Scorpii")[0].id).toBe(82263);
  expect(searchStars(full, "51 Пегаса")[0]).toMatchObject({ id: 112997, name_en: "Helvetios" });
  expect(searchStars(full, "51 Pegasi")[0].id).toBe(112997);
  expect(searchStars(full, "55 Рака")[0]).toMatchObject({ id: 43464, name_en: "Copernicus" });
  expect(searchStars(full, "55 Cancri")[0].id).toBe(43464);
});

test("Bayer aliases preserve proper names and component numbers without conflating nearby stars", () => {
  const index = buildStarSearchIndex([
    [1, 0, 0, 2, "Diphda", "16Bet Cet", "Cet"],
    [2, 0, 0, 0, null, "Alp1Cen", "Cen"],
    [3, 0, 0, 1, null, "Alp2Cen", "Cen"],
    [4, 0, 0, 5, null, "55 Cnc", "Cnc"]
  ]);
  expect(searchStars(index, "Beta Ceti")[0].name_en).toBe("Diphda");
  expect(searchStars(index, "Alpha2 Cen").map(star => star.id)).toEqual([3]);
  expect(searchStars(index, "α1 Cen").map(star => star.id)).toEqual([2]);
  expect(searchStars(index, "55 Cnc")[0].id).toBe(4);
});
