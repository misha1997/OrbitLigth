import MissionImage from "../../components/missions/MissionImage";
import { missionText } from "../../lib/missionText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const SPECTRAL_MODES = {
  optical: {
    nameUk: "Оптичний (Тіньовий)",
    nameEn: "Optical Visible (Shadows)",
    badgeUk: "КАМЕРА MDIS WAC/NAC",
    badgeEn: "MDIS CAMERA WAC/NAC",
    descUk:
      "Оптичні знімки камери MDIS показують північні приполярні кратери у глибокій вічній тіні. Оскільки нахил осі обертання Меркурія становить майже 0° (0.03°), дно глибоких полярних кратерів ніколи не бачить сонячного світла протягом мільярдів років.",
    descEn:
      "MDIS monochrome visible photography reveals polar impact basins shrouded in perpetual pitch-black shadow. Because Mercury's axial tilt is essentially zero (0.03°), sunlight grazes crater rims horizontally, permanently shielding crater floors for billions of years.",
  },
  laser: {
    nameUk: "MLA Лазерне Відбиття",
    nameEn: "MLA Laser Reflectance (1064 nm)",
    badgeUk: "ЛАЗЕРНИЙ АЛЬТИМЕТР MLA",
    badgeEn: "LASER ALTIMETER MLA",
    descUk:
      "Інфрачервоний лазерний альтиметр MLA посилав 1064-нм імпульси у темряву. Відбиття від дна кратерів Прокоф'єв та Кандінський виявилося аномально високим (>30% альбедо), що точно збіглося з радіолокаційними даними з Землі про поклади водяного льоду.",
    descEn:
      "Firing 1064 nm infrared laser pulses into the abyss, the MLA altimeter recorded extraordinary optical reflectance (>30% albedo) inside Prokofiev and Kandinsky craters, perfectly aligning with Earth-based Arecibo radar reflections of pure water ice.",
  },
  neutrons: {
    nameUk: "Нейтронний водневий спектр",
    nameEn: "Epithermal Neutron Flux (GRNS)",
    badgeUk: "НЕЙТРОННИЙ СПЕКТРОМЕТР GRNS",
    badgeEn: "NEUTRON SPECTROMETER GRNS",
    descUk:
      "Спектрометр GRNS зафіксував різке падіння потоку надтеплових нейтронів над північним полюсом. Водень є ідеальним сповільнювачем нейтронів — ці дані остаточно довели наявність шару чистого водяного льоду товщиною до кількох метрів.",
    descEn:
      "The GRNS spectrometer detected a profound suppression of epithermal neutron leakage over the north pole. Hydrogen atoms efficiently moderate and absorb neutrons, providing irrefutable empirical proof of pure water ice deposits meters deep.",
  },
  thermal: {
    nameUk: "Теплові пастки (<100 K)",
    nameEn: "Thermal Cold Traps (<100 K)",
    badgeUk: "МОДЕЛЬ ТЕПЛОВОГО БАЛАНСУ",
    badgeEn: "THERMAL EQUILIBRIUM MODEL",
    descUk:
      "У той час як на освітленій поверхні Меркурія температура досягає +430 °C, у полярних кратерах панує вічний холод нижче -173 °C (<100 K). За таких умов водяний лід стабільний у вакуумі протягом мільярдів років без випаровування.",
    descEn:
      "While sunlit plains roast at +430 °C, permanent crater shadows plunge below -173 °C (<100 K). In these cryogenic vacuum cold traps, water ice remains thermodynamically stable against sublimation across billions of years.",
  },
};

const HOTSPOTS = [
  {
    id: "prokofiev",
    nameUk: "Кратер Прокоф'єв (Ø 112 км)",
    nameEn: "Prokofiev Crater (Ø 112 km)",
    tagUk: "ГОЛОВНИЙ РЕЗЕРВУАР ЛЬОДУ",
    tagEn: "PRIMARY ICE RESERVOIR",
    detailsUk:
      "Найбільший полярний кратер із доведеними покладами водяного льоду. Лід на глибині вкритий 10-сантиметровим шаром темного багатого на вуглець леткого матеріалу.",
    detailsEn:
      "Largest crater hosting confirmed water ice reservoirs. Subsurface ice is insulated by a 10-cm thick dark mantle of complex carbon-rich organic volatiles.",
    statsUk: "Товщина льоду: >1.5 м · Т: 85 K (-188 °C)",
    statsEn: "Ice Thickness: >1.5 m · Temp: 85 K (-188 °C)",
  },
  {
    id: "kandinsky",
    nameUk: "Кратер Кандінський (Ø 60 км)",
    nameEn: "Kandinsky Crater (Ø 60 km)",
    tagUk: "ВІДКРИТИЙ ПОВЕРХНЕВИЙ ЛІД",
    tagEn: "EXPOSED SURFACE ICE",
    detailsUk:
      "Кратер розташований на 88° пн. ш. Альтиметр MLA зафіксував відкритий поверхневий водяний лід прямо на дні без пилового покриву.",
    detailsEn:
      "Located at 88° N latitude. Altimeter MLA confirmed pure, uninsulated surface water frost glistening directly on the crater floor.",
    statsUk: "Відбиття MLA: >38% · Т: 70 K (-203 °C)",
    statsEn: "MLA Albedo: >38% · Temp: 70 K (-203 °C)",
  },
  {
    id: "tolkien",
    nameUk: "Кратер Толкін (Ø 50 км)",
    nameEn: "Tolkien Crater (Ø 50 km)",
    tagUk: "ПЕРМАФРОСТНА ПАСТКА",
    tagEn: "PERMAFROST TRAP",
    detailsUk:
      "Названий на честь автора «Володаря перснів». Глибокі терасові схили забезпечують 100% захист від сонячного опромінення.",
    detailsEn:
      "Named in honor of J.R.R. Tolkien. Deep terraced crater ramparts provide 100% permanent screening from solar direct and scattered irradiance.",
    statsUk: "Оцінка маси води: ~10⁹ тонн",
    statsEn: "Estimated Water Mass: ~10⁹ tons",
  },
];

export default function MessengerPolarIceVault() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeSpectral, setActiveSpectral] = useState("laser");
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);
  const [zoomLevel, setZoomLevel] = useState(1);

  const mode = SPECTRAL_MODES[activeSpectral];

  return (
    <div className="msgr-wrap">
      {/* Header */}
      <div className="msgr-section-head mission-section-head">
        <div className="msgr-badge msgr-badge-cyan mission-badge" style={{ marginBottom: 12 }}>
          <span className="msgr-dot pulse cyan" />
          <span>{missionText(isUk ? "МУЛЬТИСПЕКТРАЛЬНЕ СХОВИЩЕ // РОЗДІЛ 04" : "MULTISPECTRAL VAULT // SECTION 04", isUk)}</span>
        </div>
        <h2 className="msgr-section-title mission-section-title">
          {missionText(isUk ? "Водяний Лід у Вічній Тіні Полярних Кратерів" : "Water Ice in Perpetual Polar Crater Shadows", isUk)}
        </h2>
        <p className="msgr-section-sub mission-section-description">
          {missionText(isUk
            ? "Найбільше наукове відкриття MESSENGER: попри те, що Меркурій — найближча до Сонця планета, на його полюсах сховані трильйони кілограмів чистого водяного льоду та органічних сполук."
            : "MESSENGER's crown-jewel discovery: despite orbiting closest to the Sun, Mercury's perpetual polar cold traps preserve trillions of kilograms of water ice and complex organic volatiles.", isUk)}
        </p>
      </div>

      {/* Spectral Filter Selector Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {Object.keys(SPECTRAL_MODES).map((k) => {
          const item = SPECTRAL_MODES[k];
          const active = activeSpectral === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setActiveSpectral(k)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: 600,
                padding: "8px 14px",
                borderRadius: 8,
                border: active ? "1px solid var(--msgr-accent)" : "1px solid var(--border)",
                background: active ? "rgba(56, 189, 248, 0.18)" : "rgba(18, 20, 42, 0.6)",
                color: active ? "#fff" : "var(--text-dim)",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {missionText(isUk ? item.nameUk : item.nameEn, isUk)}
            </button>
          );
        })}
      </div>

      {/* Interactive Vault Stage */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "start" }}>
        {/* Left: 4K Image Explorer with Filter & Hotspots */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 16, position: "relative" }}>
          {/* Top Stage Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: "1px solid var(--border)",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
            }}
          >
            <span style={{ color: "var(--msgr-cyan)", fontWeight: 700 }}>
              {missionText(isUk ? mode.badgeUk : mode.badgeEn, isUk)}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, z - 0.25))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                -
              </button>
              <span style={{ color: "var(--text-dim)" }}>{missionText(zoomLevel.toFixed(2), isUk)}×</span>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2, z + 0.25))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Interactive Image Frame */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 8,
              aspectRatio: "16 / 10",
              background: "#030712",
            }}
          >
            <MissionImage
              src="/messenger/images/north_pole_radar.jpg"
              alt={isUk ? "Північна полярна область Меркурія" : "Mercury’s northern polar region"}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                transform: `scale(${zoomLevel})`,
                transition: "transform 0.2s ease",
              }}
            />

          </div>
          <p className="mission-reference-note">{isUk ? "Жовтим позначено ділянки із сильним радарним відбиттям. Кнопки нижче відкривають описи кратерів." : "Yellow indicates radar-bright deposits. The buttons below open descriptions of individual craters."}<br /><a className="section-link" href="https://science.nasa.gov/photojournal/water-ice-on-mercury/" target="_blank" rel="noopener noreferrer">{isUk ? "Меркурій · NASA / Johns Hopkins APL / Carnegie Institution of Washington" : "Mercury polar radar map · NASA / Johns Hopkins APL / Carnegie Institution of Washington"} ↗</a></p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            {HOTSPOTS.map(item => <button type="button" key={item.id} className="mission-btn-secondary"
              aria-pressed={activeHotspot.id === item.id} onClick={() => setActiveHotspot(item)}>
              {isUk ? item.nameUk : item.nameEn}
            </button>)}
          </div>
        </div>

        {/* Right: Analytical Inspection Panel */}
        <div className="msgr-glass-panel mission-panel" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="msgr-dot pulse cyan" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--msgr-cyan)", fontWeight: 700 }}>
              {missionText(isUk ? activeHotspot.tagUk : activeHotspot.tagEn, isUk)}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "#fff", margin: "0 0 10px" }}>
            {missionText(isUk ? activeHotspot.nameUk : activeHotspot.nameEn, isUk)}
          </h3>

          <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)", margin: "0 0 16px" }}>
            {missionText(isUk ? activeHotspot.detailsUk : activeHotspot.detailsEn, isUk)}
          </p>

          <div
            style={{
              padding: "10px 14px",
              background: "rgba(34, 211, 238, 0.08)",
              border: "1px solid rgba(34, 211, 238, 0.25)",
              borderRadius: 8,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#fff",
              marginBottom: 16,
            }}
          >
            {missionText(isUk ? activeHotspot.statsUk : activeHotspot.statsEn, isUk)}
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--msgr-gold)", marginBottom: 6, fontWeight: 700 }}>
              {missionText(isUk ? "ПОЯСНЕННЯ РЕЖИМУ СПЕКТРУ:" : "SPECTRAL MODE INSIGHT:", isUk)}
            </div>
            <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk ? mode.descUk : mode.descEn, isUk)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
