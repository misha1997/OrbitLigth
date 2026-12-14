import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "watanabe-2019-ryugu-shape",
    code: "SCIENCE-RYUGU-01",
    org: "Science",
    badgeUk: "УСТАНОВЧА ПРАЦЯ МІСІЇ",
    badgeEn: "FOUNDATIONAL MISSION PAPER",
    titleUk: "Hayabusa2 arrives at the carbonaceous asteroid 162173 Ryugu — a spinning top-shaped rubble pile",
    titleEn: "Hayabusa2 arrives at the carbonaceous asteroid 162173 Ryugu — a spinning top-shaped rubble pile",
    author: "S. Watanabe, M. Hirabayashi, N. Hirata, Y. Tsuda, et al.",
    year: "2019",
    doi: "10.1126/science.aav8032",
    url: "https://doi.org/10.1126/science.aav8032",
    descUk:
      "Фундаментальна публікація про геометрію Рюгу (екваторіальний діаметр 896 м), низьку середню густину 1.19 г/см³ та макропористість понад 50% (структура «купа щебеню», розкручена ефектом YORP).",
    descEn:
      "Foundational paper detailing Ryugu's 896 m spinning-top geometry, low 1.19 g/cm³ bulk density, and >50% macroporosity rubble-pile structure reshaped by YORP rotational spin-up."
  },
  {
    id: "hayabusa2-extension-update",
    org: "JAXA",
    author: "JAXA",
    titleUk: "Оновлений план місії Hayabusa2♯",
    titleEn: "Revised Hayabusa2♯ mission plan",
    year: "2026",
    url: "https://www.jaxa.jp/projects/files/youtube/hayabusa2-extended-mission/jaxa_doc01_20261117.pdf",
    descUk: "Брифінг про стан двигунів зонда та запланований проліт 2015 BM510.",
    descEn: "Briefing on the probe’s propulsion and the planned 2015 BM510 flyby.",
  },
  {
    id: "arakawa-2020-sci-crater",
    code: "SCIENCE-SCI-CRATER",
    org: "Science",
    badgeUk: "ШТУЧНИЙ КРАТЕР SCI",
    badgeEn: "SCI ARTIFICIAL CRATER",
    titleUk: "An artificial impact on the asteroid (162173) Ryugu formed a crater in the gravity-dominated regime",
    titleEn: "An artificial impact on the asteroid (162173) Ryugu formed a crater in the gravity-dominated regime",
    author: "M. Arakawa, T. Saiki, K. Wada, K. Ogawa, et al.",
    year: "2020",
    doi: "10.1126/science.aaz1701",
    url: "https://doi.org/10.1126/science.aaz1701",
    descUk:
      "Результати експерименту ударника SCI (2 кг міді на 2 км/с): утворення кратера Омусубі діаметром 14.5 м у гравітаційно-керованому режимі довело відсутність монолітного зчеплення в поверхневому шарі Рюгу.",
    descEn:
      "Results of the SCI kinetic impactor experiment (2 kg copper at 2 km/s): formation of the 14.5 m Omusubi crater in the gravity-dominated regime proved negligible cohesion in Ryugu's upper regolith."
  },
  {
    id: "yokoyama-2022-ci-chondrite",
    code: "SCIENCE-CI-SAMPLE",
    org: "Science",
    badgeUk: "ПЕРВИННИЙ CI-ХОНДРИТ",
    badgeEn: "PRISTINE CI CHONDRITE",
    titleUk: "Samples returned from the asteroid Ryugu are similar to Ivuna-type carbonaceous meteorites",
    titleEn: "Samples returned from the asteroid Ryugu are similar to Ivuna-type carbonaceous meteorites",
    author: "T. Yokoyama, K. Nagashima, I. Nakai, E. D. Young, et al.",
    year: "2022",
    doi: "10.1126/science.abn7850",
    url: "https://doi.org/10.1126/science.abn7850",
    descUk:
      "Ізотопний і хімічний аналіз 5.424 г доставленого реголіту довів, що Рюгу складається з найбільш первинної речовини класу CI-хондритів (Івуна-тип), яка зазнала водної зміни при ~37 °C через 5.2 млн років після CAI.",
    descEn:
      "Isotopic and chemical analysis of the 5.424 g returned regolith proved Ryugu consists of the most chemically pristine CI (Ivuna-type) chondrite material, aqueously altered at ~37 °C just 5.2 Myr after CAIs."
  },
  {
    id: "oba-2023-uracil-rna",
    code: "NATURE-URACIL-B3",
    org: "Nature Communications",
    badgeUk: "УРАЦИЛ РНК ТА ВІТАМІН B3",
    badgeEn: "RNA URACIL & VITAMIN B3",
    titleUk: "Uracil in the carbonaceous asteroid (162173) Ryugu",
    titleEn: "Uracil in the carbonaceous asteroid (162173) Ryugu",
    author: "Y. Oba, T. Koga, Y. Takano, N. O. Ogawa, et al.",
    year: "2023",
    doi: "10.1038/s41467-023-36904-3",
    url: "https://doi.org/10.1038/s41467-023-36904-3",
    descUk:
      "Пряме виявлення урацилу (6–32 ppb, азотистої основи РНК) та ніацину / вітаміну B3 (49–99 ppb) в екстрактах зразків з камер A і C, що підтвердило екзогенну доставку компонентів РНК на ранню Землю.",
    descEn:
      "Direct detection of RNA nucleobase uracil (6–32 ppb) and metabolic cofactor niacin / vitamin B3 (49–99 ppb) in Chambers A & C extracts, confirming exogenous delivery of RNA components to early Earth."
  },
  {
    id: "kitazato-2019-nirs3",
    code: "SCIENCE-NIRS3-OH",
    org: "Science",
    badgeUk: "ІЧ-СПЕКТРОСКОПІЯ NIRS3",
    badgeEn: "NIRS3 HYDRATION SPECTRUM",
    titleUk: "The surface composition of asteroid 162173 Ryugu from Hayabusa2 near-infrared spectroscopy",
    titleEn: "The surface composition of asteroid 162173 Ryugu from Hayabusa2 near-infrared spectroscopy",
    author: "K. Kitazato, R. E. Milliken, T. Iwata, M. Abe, et al.",
    year: "2019",
    doi: "10.1126/science.aav7432",
    url: "https://doi.org/10.1126/science.aav7432",
    descUk:
      "Спектроскопія NIRS3 виявила повсюдну лінію гідроксильної групи –OH на 2.72 мкм у магнієвих філосилікатах по всій поверхні Рюгу при екстремально низькому геометричному альбедо 0.045.",
    descEn:
      "NIRS3 near-infrared spectroscopy revealed a ubiquitous 2.72 µm hydroxyl (–OH) absorption band in Mg-rich phyllosilicates across all of Ryugu alongside an exceptionally dark 0.045 geometric albedo."
  },
  {
    id: "morota-2020-subsurface",
    code: "SCIENCE-TD1-TD2",
    org: "Science",
    badgeUk: "СТРАТИГРАФІЯ TD1 / TD2",
    badgeEn: "TD1 / TD2 STRATIGRAPHY",
    titleUk: "Sample collection from asteroid (162173) Ryugu by Hayabusa2: Implications for surface evolution",
    titleEn: "Sample collection from asteroid (162173) Ryugu by Hayabusa2: Implications for surface evolution",
    author: "T. Morota, S. Sugita, Y. Cho, M. Kanamaru, et al.",
    year: "2020",
    doi: "10.1126/science.aaz6306",
    url: "https://doi.org/10.1126/science.aaz6306",
    descUk:
      "Стратиграфічний аналіз першого (TD1) та другого (TD2) тачдаунів: червонуваті поверхневі зерна відбивають короткочасний сонячний нагрів під час давнього зближення Рюгу з Сонцем, тоді як синюваті надра залишилися незміненими.",
    descEn:
      "Stratigraphic analysis of TD1 and TD2 touchdowns showing reddish surface grains record a past close solar orbital excursion, while bluish subsurface material remained pristine."
  },
  {
    id: "jaxa-darts-archive",
    code: "JAXA-DARTS-PDS4",
    org: "JAXA / ISAS",
    badgeUk: "ВІДКРИТИЙ АРХІВ МІСІЇ",
    badgeEn: "OPEN SCIENCE ARCHIVE",
    titleUk: "JAXA DARTS Hayabusa2 Science Data Archive & ESCuC Sample Catalog",
    titleEn: "JAXA DARTS Hayabusa2 Science Data Archive & ESCuC Sample Catalog",
    author: "JAXA ISAS Curation & Science Team",
    year: "2021",
    url: "https://www.darts.isas.jaxa.jp/planet/project/hayabusa2/",
    descUk:
      "Офіційний відкритий репозиторій каліброваних знімків ONC, спектрів NIRS3, теплових карт TIR, альтиметрії LIDAR та мінералогічного каталогу зерен Рюгу в центрі ESCuC.",
    descEn:
      "Official open repository of calibrated ONC FITS imagery, NIRS3 spectra, TIR thermal maps, LIDAR point clouds, and the ESCuC Ryugu particle curation catalog."
  }
];

export default function Hayabusa2SourcesVault() {
  return (
    <MissionSourcesVault
      sources={SOURCES}
      agency="JAXA / ISAS"
      archive="JAXA DARTS & ESCuC Archive"
      description={{
        uk: "Рецензовані публікації команд JAXA ISAS, DLR/CNES MASCOT та центру курації зразків ESCuC у журналах Science і Nature Communications.",
        en: "Peer-reviewed publications by the JAXA ISAS, DLR/CNES MASCOT, and ESCuC curation teams in Science and Nature Communications."
      }}
    />
  );
}
