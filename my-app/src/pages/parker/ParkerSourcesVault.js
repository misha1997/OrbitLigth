import MissionSourcesVault from "../../components/missions/MissionSourcesVault";

const SOURCES = [
  {
    id: "fox-2016-ssr",
    code: "NASA-PSP-01",
    org: "Space Science Reviews",
    badgeUk: "ФУНДАМЕНТАЛЬНИЙ ОГЛЯД МІСІЇ",
    badgeEn: "MISSION ARCHITECTURE",
    titleUk: "The Solar Probe Plus Mission: Перший візит людства до нашої зорі",
    titleEn: "The Solar Probe Plus Mission: Humanity's First Visit to Our Star",
    author: "N. J. Fox, M. C. Velli, S. D. Bale, R. A. Howard, J. C. Kasper, D. J. McComas, et al.",
    year: "2016",
    doi: "10.1007/s11214-015-0211-6",
    url: "https://doi.org/10.1007/s11214-015-0211-6",
    descUk:
      "Офіційна монографія розробників місії: повний інженерний опис теплового екрана TPS, балістичної схеми 7 гравітаційних маневрів біля Венери та наукового корисного навантаження зонда.",
    descEn:
      "Comprehensive peer-reviewed mission blueprint detailing thermal protection mechanics (TPS), 7-Venus gravity-assist orbital design, and scientific investigations.",
  },
  {
    id: "kasper-2021-prl",
    code: "PRL-2021-ALFVEN",
    org: "Physical Review Letters",
    badgeUk: "ВХІД У СОНЯЧНУ КОРОНУ",
    badgeEn: "TOUCHING THE SUN",
    titleUk: "Parker Solar Probe входить у магнітно доміновану сонячну корону",
    titleEn: "Parker Solar Probe Enters the Magnetically Dominated Solar Corona",
    author: "J. C. Kasper, D. L. Klein, P. C. Lichko, J. Huang, C. H. K. Chen, et al.",
    year: "2021",
    doi: "10.1103/PhysRevLett.127.255101",
    url: "https://doi.org/10.1103/PhysRevLett.127.255101",
    descUk:
      "Епохальна стаття про перший в історії перетин точки Альфвена на відстані 18.8 R☉: прямі вимірювання плазми чашею Фарадея SPC, що підтвердили перебування всередині атмосфери Сонця.",
    descEn:
      "Historic publication documenting human crossing of the Alfvén critical surface at 18.8 solar radii via in-situ Solar Probe Cup (SPC) plasma measurements.",
  },
  {
    id: "bale-2019-nature",
    code: "NATURE-FIELDS-01",
    org: "Nature",
    badgeUk: "ВІДКРИТТЯ СВІТЧБЕКІВ",
    badgeEn: "SWITCHBACKS DISCOVERY",
    titleUk: "Структурований повільний сонячний вітер з екваторіальної корональної діри",
    titleEn: "Highly structured slow solar wind emerging from an equatorial coronal hole",
    author: "S. D. Bale, K. K. Badman, J. W. Bonnell, P. R. Harvey, P. Louarn, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1818-7",
    url: "https://doi.org/10.1038/s41586-019-1818-7",
    descUk:
      "Відкриття інструментом FIELDS екстремальних S-подібних розворотів магнітного поля Сонця (switchbacks), які пояснили походження раптових прискорень сонячного вітру.",
    descEn:
      "Discovery of magnetic switchbacks by FIELDS: rapid S-shaped reversals of the solar magnetic field accompanied by violent co-rotational plasma jets.",
  },
  {
    id: "howard-2019-nature",
    code: "NATURE-WISPR-01",
    org: "Nature",
    badgeUk: "3D ОПТИКА СОНЯЧНОГО ВІТРУ",
    badgeEn: "WISPR CORONAL IMAGING",
    titleUk: "Близькі спостереження еволюції сонячного вітру та динамічні корональні структури",
    titleEn: "Near-Sun observations of an evolving solar wind display dynamic coronal features",
    author: "R. A. Howard, A. Vourlidas, V. Bothmer, R. C. Colaninno, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1807-x",
    url: "https://doi.org/10.1038/s41586-019-1807-x",
    descUk:
      "Перші оптичні зображення корональних стримерів зблизька, спостереження зародження безпилової зони та 3D-динаміка корональних викидів маси (CME).",
    descEn:
      "Pioneering optical imaging of coronal streamers, detection of the predicted dust-free sublimation zone, and 3D propagation of coronal mass ejections.",
  },
  {
    id: "mccomas-2019-nature",
    code: "NATURE-ISIS-01",
    org: "Nature",
    badgeUk: "ЕНЕРГІЙНІ ЧАСТИНКИ",
    badgeEn: "ENERGETIC PARTICLES",
    titleUk: "Дослідження середовища сонячних енергійних частинок комплексом ISʘIS",
    titleEn: "Probing the energetic particle environment near the Sun with Parker Solar Probe",
    author: "D. J. McComas, E. R. Christian, C. M. S. Cohen, A. C. Cummings, et al.",
    year: "2019",
    doi: "10.1038/s41586-019-1811-1",
    url: "https://doi.org/10.1038/s41586-019-1811-1",
    descUk:
      "Реєстрація ізотопів гелію-3 та високоенергійних іонів, що прискорюються в найнижчих шарах корони під час крихітних сонячних мікроспалахів.",
    descEn:
      "Direct detection of Helium-3 enhancements and energized coronal ions accelerated near the Sun during miniature flare reconnection events.",
  },
  {
    id: "nasa-cdaweb",
    code: "NASA-SPDF-CDA",
    org: "NASA SPDF / CDAWeb",
    badgeUk: "ВІДКРИТИЙ АРХІВ ПЕРВИННИХ ДАНИХ",
    badgeEn: "OPEN SCIENCE ARCHIVE",
    titleUk: "Публічний науковий архів даних Parker Solar Probe (CDAWeb & PDS)",
    titleEn: "Parker Solar Probe Public Science Data Repository (CDAWeb & PDS)",
    author: "NASA Goddard Space Flight Center & Johns Hopkins Applied Physics Laboratory",
    year: "2018–2026",
    doi: "10.48322/2q4k-9n12",
    url: "https://cdaweb.gsfc.nasa.gov/",
    descUk:
      "Офіційне сховище відкритих каліброваних даних NASA: часові ряди напруженості магнітного поля, густини плазми, спектрограми радіохвиль і сирі FITS-знімки WISPR.",
    descEn:
      "NASA's primary open-access calibrated science repository: high-cadence magnetograms, ion velocity distributions, radio power spectra, and calibrated FITS frames.",
  },
];

export default function ParkerSourcesVault() {
  return <MissionSourcesVault sources={SOURCES} agency="NASA / Johns Hopkins APL" archive="Parker Solar Probe"
    description={["Офіційні документи та статті про апарат, сонячний вітер і вимірювання корони.", "Mission documentation and papers on the spacecraft, solar wind and coronal measurements."]} />;
}
