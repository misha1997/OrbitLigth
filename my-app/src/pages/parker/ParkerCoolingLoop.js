import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const CUTAWAY_IMAGE_HD =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAiHaUs3ESIT7f8CRJ9wAjBPTXK8X6kMS5KiOPrrd05F4cnImSPUgcgb1HGhf55jJtd3ByB8c1gN9lsE7qDrRk3XHIhqY9WQW2oq2TMAI3C3h1KQDRq5K5Md_vANTYPaG2HwKbUIVxikPUEH6plPxEJJZs6A7TcNhDGhhkj7UKVPPNMRtShrpqlKqwBZvd6rYLQsvI0EOknCIvdJvnR1ZPsuNyWa454aDU8SdZLWyyu=s0";

const CAD_COMPONENTS = [
  {
    num: "1",
    pin: { x: 18, y: 40 },
    titleUk: "1. Фотоелементи GaAs (Triple-Junction)",
    titleEn: "1. Triple-Junction GaAs Solar Cells",
    tag: "GaAs",
    descUk:
      "Високоефективні трикаскадні сонячні елементи арсеніду галію із сапфіровим оптичним склом, стійким до сонячного ультрафіолету.",
    descEn:
      "High-efficiency triple-junction gallium arsenide cells topped with sapphire optical glass resistant to intense solar UV.",
    color: "var(--psp-cyan)",
    metricUk: "КПД > 31% @ +80°C • Сапфір 0.5 мм",
    metricEn: "Eff > 31% @ +80°C • Sapphire 0.5 mm",
  },
  {
    num: "2",
    pin: { x: 16, y: 72 },
    titleUk: "2. Мідно-графітовий термоінтерфейс (TIM)",
    titleEn: "2. Copper-Graphite TIM Thermal Interface",
    tag: "CU-GRAPHITE",
    descUk:
      "Забезпечує надвисоку поперечну теплопровідність для миттєвого відведення пікового теплового потоку від кремнієвої підкладки до трубок.",
    descEn:
      "Provides ultra-high transverse thermal conductivity to rapidly transfer concentrated heat flux into cooling channels.",
    color: "var(--gold)",
    metricUk: "λ = 650 Вт/(м·К) • Товщина 120 мкм",
    metricEn: "λ = 650 W/(m·K) • 120 µm thickness",
  },
  {
    num: "3",
    pin: { x: 35, y: 56 },
    titleUk: "3. Титановий змійовик охолодження (Ø 4.5 мм)",
    titleEn: "3. Grade-5 Titanium Serpent Tube (Ø 4.5 mm)",
    tag: "Ti GRADE 5",
    descUk:
      "Змійовикові суцільнотягнені трубки витримують робочий тиск до 15 bar; циркуляція деіонізованої води відбувається під тиском 3.8 bar без закипання.",
    descEn:
      "Seamless drawn serpentine tubing rated to 15 bar burst pressure; circulates water at 3.8 bar avoiding vapor cavitation.",
    color: "var(--psp-cyan)",
    metricUk: "Ti-6Al-4V • Pном 3.8 bar • Ткип +161°C",
    metricEn: "Ti-6Al-4V • Pnom 3.8 bar • Tboil +161°C",
  },
  {
    num: "4",
    pin: { x: 42, y: 78 },
    titleUk: "4. Гнучкі плетені аерокосмічні муфти",
    titleEn: "4. Flexible Braided Aerospace Couplers",
    tag: "BRAIDED COUPLERS",
    descUk:
      "Компенсують термічне розширення та вібраційне навантаження при колосальних температурних градієнтах до 1000°C на поворотному шарнірі крила.",
    descEn:
      "Accommodate thermal expansion and hinge flexing under extreme gradients up to 1000°C across the wing articulation joint.",
    color: "#10b981",
    metricUk: "Плетений Inconel 718 • ΔL ±8.2 мм",
    metricEn: "Inconel 718 Braid • ΔL ±8.2 mm",
  },
];

const COOLING_MODES = {
  perihelion: {
    inT: 32.0,
    outT: 86.0,
    delta: 54.0,
    press: 3.82,
    flow: 2.4,
    heat: 6240,
    rpm: 4200,
    angleUk: "75° у тіні",
    angleEn: "75° Retracted",
    btnUk: "Перигелій 2024 (6.2 кВт)",
    btnEn: "Perihelion 2024 (6.2 kW)",
  },
  nominal: {
    inT: 24.0,
    outT: 48.0,
    delta: 24.0,
    press: 3.75,
    flow: 1.6,
    heat: 2850,
    rpm: 2800,
    angleUk: "45° частково",
    angleEn: "45° Partial",
    btnUk: "Номінальний політ",
    btnEn: "Nominal Cruise",
  },
  aphelion: {
    inT: 12.0,
    outT: 18.0,
    delta: 6.0,
    press: 3.68,
    flow: 0.8,
    heat: 650,
    rpm: 1400,
    angleUk: "0° повністю відкриті",
    angleEn: "0° Fully Exposed",
    btnUk: "Афелій 1 AU (Антифриз)",
    btnEn: "Aphelion 1 AU (Heater)",
  },
};

export default function ParkerCoolingLoop() {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [activeMode, setActiveMode] = useState("perihelion");
  const data = COOLING_MODES[activeMode];

  // In-Card CAD Zoom & Pan State
  const [cardZoom, setCardZoom] = useState(1);
  const [cardPan, setCardPan] = useState({ x: 0, y: 0 });
  const [isCardDragging, setIsCardDragging] = useState(false);
  const cardDragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [activeComponent, setActiveComponent] = useState(null);

  // Fullscreen CAD Inspector Modal State
  const [isCadModalOpen, setIsCadModalOpen] = useState(false);
  const [modalZoom, setModalZoom] = useState(1.25);
  const [modalPan, setModalPan] = useState({ x: 0, y: 0 });
  const [isModalDragging, setIsModalDragging] = useState(false);
  const modalDragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [showPins, setShowPins] = useState(true);

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  // In-Card Zoom handlers
  const handleCardZoomChange = (delta) => {
    setCardZoom((prev) => {
      const next = clamp(Number((prev + delta).toFixed(1)), 1, 2.5);
      if (next === 1) setCardPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetCardZoom = () => {
    setCardZoom(1);
    setCardPan({ x: 0, y: 0 });
  };

  const handleCardWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    handleCardZoomChange(delta);
  };

  const handleCardMouseDown = (e) => {
    if (cardZoom <= 1) return;
    setIsCardDragging(true);
    cardDragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: cardPan.x,
      panY: cardPan.y,
    };
  };

  const handleCardMouseMove = (e) => {
    if (!isCardDragging || cardZoom <= 1) return;
    const dx = e.clientX - cardDragStart.current.x;
    const dy = e.clientY - cardDragStart.current.y;
    const maxBound = (cardZoom - 1) * 260;
    setCardPan({
      x: clamp(cardDragStart.current.panX + dx, -maxBound, maxBound),
      y: clamp(cardDragStart.current.panY + dy, -maxBound * 0.6, maxBound * 0.6),
    });
  };

  const handleCardMouseUp = () => {
    setIsCardDragging(false);
  };

  // Focus component
  const focusComponent = (comp) => {
    setActiveComponent(comp.num);
    const targetZoom = Math.max(cardZoom, 1.7);
    setCardZoom(targetZoom);
    const panFactor = (targetZoom - 1) * 220;
    const targetX = clamp((50 - comp.pin.x) * 0.02 * panFactor, -panFactor, panFactor);
    const targetY = clamp((50 - comp.pin.y) * 0.02 * panFactor, -panFactor * 0.6, panFactor * 0.6);
    setCardPan({ x: targetX, y: targetY });

    if (isCadModalOpen) {
      const mZoom = Math.max(modalZoom, 1.8);
      setModalZoom(mZoom);
      const mFactor = (mZoom - 1) * 360;
      setModalPan({
        x: clamp((50 - comp.pin.x) * 0.02 * mFactor, -mFactor, mFactor),
        y: clamp((50 - comp.pin.y) * 0.02 * mFactor, -mFactor * 0.6, mFactor * 0.6),
      });
    }
  };

  // Fullscreen Modal Zoom & Pan handlers
  const handleModalWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setModalZoom((prev) => {
      const next = clamp(Number((prev + delta).toFixed(2)), 1, 3.5);
      if (next === 1) setModalPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleModalMouseDown = (e) => {
    setIsModalDragging(true);
    modalDragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: modalPan.x,
      panY: modalPan.y,
    };
  };

  const handleModalMouseMove = (e) => {
    if (!isModalDragging) return;
    const dx = e.clientX - modalDragStart.current.x;
    const dy = e.clientY - modalDragStart.current.y;
    const maxBound = (modalZoom - 1) * 500;
    setModalPan({
      x: clamp(modalDragStart.current.panX + dx, -maxBound, maxBound),
      y: clamp(modalDragStart.current.panY + dy, -maxBound * 0.65, maxBound * 0.65),
    });
  };

  const handleModalMouseUp = () => {
    setIsModalDragging(false);
  };

  const resetModalZoom = () => {
    setModalZoom(1);
    setModalPan({ x: 0, y: 0 });
  };

  // Keydown listener for modal
  useEffect(() => {
    if (!isCadModalOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsCadModalOpen(false);
      if (e.key === "+" || e.key === "=") setModalZoom((z) => clamp(Number((z + 0.25).toFixed(2)), 1, 3.5));
      if (e.key === "-" || e.key === "_") setModalZoom((z) => clamp(Number((z - 0.25).toFixed(2)), 1, 3.5));
      if (e.key === "0") resetModalZoom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCadModalOpen]);

  return (
    <div className="psp-wrap">
      {/* Header */}
      <div
        className="psp-section-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div className="psp-badge psp-badge-cyan" style={{ marginBottom: 12 }}>
            <span className="psp-dot pulse cyan" />
            <span>
              {isUk
                ? "THERMAL MANAGEMENT & HYDRAULIC SUBSYSTEM // ACTIVE COOLING · SECTION 04.B"
                : "THERMAL MANAGEMENT & HYDRAULICS // SECTION 04.B"}
            </span>
          </div>
          <h2 className="psp-section-title">
            {isUk
              ? "Замкнений Водяний Контур Охолодження"
              : "Closed-Loop Hydraulic Cooling Subsystem"} <br />
            <span className="psp-glow-text" style={{ color: "var(--psp-cyan)" }}>
              {isUk
                ? "Сонячних Батарей (3.7 л H₂O)"
                : "Solar Array Wings (3.7 L H₂O)"}
            </span>
          </h2>
          <p className="psp-section-sub">
            {isUk
              ? "У момент рекордного занурення в перигелій сонячні батареї Parker ховаються в конус тіні теплового щита TPS під кутом 75°–80°. Щоб відвести понад 6.2 кВт екстремальної теплової потужності, NASA створило замкнену гідравлічну систему високого тиску з деіонізованою водою (3.8–4.2 bar під азотним акумулятором N₂), що циркулює через тіньові радіатори у відкритий космічний вакуум."
              : "During perihelion plunges, Parker's solar arrays retract deep into the shadow cone of the TPS heat shield at a 75°–80° angle. To dissipate over 6.2 kW of extreme thermal flux, NASA engineered a closed-loop hydraulic system with deionized water (pressurized at 3.8–4.2 bar by an N₂ accumulator) circulating through shadow radiators into vacuum."}
          </p>
        </div>

        {/* Mode Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase" }}>
            {isUk ? "Гідрорежим:" : "Hydraulic Mode:"}
          </span>
          <div style={{ display: "flex", gap: 6, background: "rgba(10, 8, 18, 0.8)", padding: 4, borderRadius: 12, border: "1px solid var(--border)" }}>
            {Object.entries(COOLING_MODES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                className={`psp-preset-btn ${activeMode === key ? "active" : ""}`}
                style={{ fontSize: 11 }}
                onClick={() => setActiveMode(key)}
              >
                {isUk ? item.btnUk : item.btnEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Technical Cutaway: Photovoltaic Winglet Array with HD Zoom & CAD Inspection */}
      <div className="psp-glass-panel" style={{ padding: 24, marginBottom: 32, border: "1px solid rgba(0, 240, 255, 0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid var(--border)", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", marginBottom: 4 }}>
              <span className="psp-dot pulse cyan" />
              <span style={{ fontWeight: 700, letterSpacing: "0.08em" }}>
                3D TECHNICAL CUTAWAY // PHOTOVOLTAIC WINGLET ARRAY
              </span>
              <span>•</span>
              <span style={{ color: "var(--gold)" }}>CAD CUTAWAY SPECIFICATION</span>
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {isUk
                ? "3D Технічний Розріз: Сонячне Крило з Титановим Змійовиком"
                : "3D Technical Cutaway: Solar Array Wing with Titanium Cooling Coils"}
            </h3>
          </div>
          <div style={{ display: "flex", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(0, 240, 255, 0.1)", border: "1px solid rgba(0, 240, 255, 0.4)", color: "var(--psp-cyan)" }}>
              1376×768 OCTANE MASTER (HD)
            </span>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255, 255, 255, 0.05)", border: "1px solid var(--border)", color: "var(--text-dim)" }}>
              {isUk ? "МАСШТАБ: 1:1 МАКРО" : "SCALE 1:1 MACRO"}
            </span>
            <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255, 119, 0, 0.1)", border: "1px solid rgba(255, 119, 0, 0.3)", color: "var(--psp-accent)" }}>
              {isUk ? "ΔT КОНТУРУ" : "LOOP ΔT"}: +54 °C
            </span>
            <button
              type="button"
              className="cad-ctrl-btn active"
              onClick={() => setIsCadModalOpen(true)}
              style={{ padding: "6px 12px", gap: 6 }}
            >
              <span>⛶</span>
              <span>{isUk ? "CAD-інспектор" : "CAD Inspector"}</span>
            </button>
          </div>
        </div>

        <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 24, alignItems: "center" }}>
          {/* Left: Interactive Render Image with Zoom, Pan & Hotspot Pins */}
          <div className="cad-viewer-container">
            {/* Top-Left Telemetry Badges */}
            <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 8, flexWrap: "wrap", zIndex: 10 }}>
              <span style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", padding: "4px 8px", borderRadius: 6, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", border: "1px solid rgba(0,240,255,0.4)" }}>
                {isUk ? "ВИТРАТА H₂O" : "H₂O FLOW"}: {data.flow} {isUk ? "л/хв" : "L/min"} · {data.press.toFixed(2)} bar
              </span>
              <span style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", padding: "4px 8px", borderRadius: 6, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--gold)", border: "1px solid rgba(255,183,3,0.4)" }}>
                {isUk ? "ТИСК РОЗРИВУ: >15 BAR" : "BURST PRESSURE: >15 BAR"}
              </span>
            </div>

            {/* Top-Right In-Card Zoom & Inspection Toolbar */}
            <div className="cad-zoom-controls-bar">
              <button
                type="button"
                className="cad-ctrl-btn"
                onClick={() => handleCardZoomChange(-0.25)}
                disabled={cardZoom <= 1}
                aria-label={isUk ? "Зменшити" : "Zoom out"}
                title={isUk ? "Зменшити" : "Zoom out"}
              >
                −
              </button>
              <span className="cad-scale-pill">
                {Math.round(cardZoom * 100)}%
              </span>
              <button
                type="button"
                className="cad-ctrl-btn"
                onClick={() => handleCardZoomChange(0.25)}
                disabled={cardZoom >= 2.5}
                aria-label={isUk ? "Збільшити" : "Zoom in"}
                title={isUk ? "Збільшити" : "Zoom in"}
              >
                +
              </button>
              {cardZoom > 1 && (
                <button
                  type="button"
                  className="cad-ctrl-btn"
                  onClick={resetCardZoom}
                  title={isUk ? "Скинути зум" : "Reset zoom"}
                >
                  ↺
                </button>
              )}
              <button
                type="button"
                className="cad-ctrl-btn"
                onClick={() => setIsCadModalOpen(true)}
                title={isUk ? "Відкрити на весь екран" : "Fullscreen inspector"}
                style={{ marginLeft: 4, color: "var(--psp-cyan)" }}
              >
                ⛶
              </button>
            </div>

            {/* Interactive Zoomable Viewport Stage */}
            <div
              className="cad-viewer-stage"
              onWheel={handleCardWheel}
              onMouseDown={handleCardMouseDown}
              onMouseMove={handleCardMouseMove}
              onMouseUp={handleCardMouseUp}
              onMouseLeave={handleCardMouseUp}
              onDoubleClick={() => (cardZoom > 1 ? resetCardZoom() : setCardZoom(1.8))}
              style={{
                cursor: cardZoom > 1 ? (isCardDragging ? "grabbing" : "grab") : "zoom-in",
              }}
              title={
                cardZoom > 1
                  ? isUk
                    ? "Перетягуйте для панорамування • Подвійний клік щоб скинути"
                    : "Drag to pan • Double click to reset"
                  : isUk
                    ? "Подвійний клік або коліщатко для зуму"
                    : "Double click or scroll to zoom"
              }
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  transform: `translate(${cardPan.x}px, ${cardPan.y}px) scale(${cardZoom})`,
                  transformOrigin: "center center",
                  transition: isCardDragging ? "none" : "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
              >
                <img
                  src={CUTAWAY_IMAGE_HD}
                  alt="Detailed 3D technical cutaway of Parker Solar Probe photovoltaic winglet with titanium cooling coil"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    pointerEvents: "none",
                  }}
                />

                {/* Hotspot Pins in Card */}
                {CAD_COMPONENTS.map((comp) => {
                  const isActive = activeComponent === comp.num;
                  return (
                    <button
                      key={comp.num}
                      type="button"
                      className={`cad-hotspot-pin ${isActive ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        focusComponent(comp);
                      }}
                      style={{
                        left: `${comp.pin.x}%`,
                        top: `${comp.pin.y}%`,
                        backgroundColor: comp.color,
                        color: comp.color === "var(--gold)" ? "#000000" : "#ffffff",
                      }}
                      title={`${comp.titleUk} (${comp.specUk})`}
                    >
                      {comp.num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom HUD Bar */}
            <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", fontSize: 10, fontFamily: "var(--font-mono)", zIndex: 10, flexWrap: "wrap", gap: 8 }}>
              <span style={{ color: "#10b981", display: "flex", alignItems: "center", gap: 6 }}>
                <span className="psp-dot pulse" style={{ background: "#10b981" }} />
                <span>{isUk ? `АКТИВНА ТЕПЛОВА ЕМІСІЯ: ${(data.heat / 1000).toFixed(1)} кВт` : `HEAT EMISSION: ${(data.heat / 1000).toFixed(1)} kW`}</span>
              </span>
              <span style={{ color: "var(--psp-cyan)", cursor: "pointer" }} onClick={() => setIsCadModalOpen(true)}>
                {isUk ? "⛶ Клікніть для CAD-інспектора" : "⛶ Click for CAD Inspector"}
              </span>
            </div>
          </div>

          {/* Right: 4 Engineering Component Cards with Interactive Focus */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CAD_COMPONENTS.map((card) => {
              const isSelected = activeComponent === card.num;
              return (
                <div
                  key={card.num}
                  onClick={() => focusComponent(card)}
                  style={{
                    background: isSelected ? "rgba(0, 240, 255, 0.12)" : "rgba(10, 8, 18, 0.6)",
                    padding: 12,
                    borderRadius: 12,
                    border: `1px solid ${isSelected ? card.color : "rgba(255,255,255,0.08)"}`,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: isSelected ? `0 0 16px ${card.color}33` : "none",
                  }}
                  title={isUk ? "Клікніть щоб сфокусувати на схемі" : "Click to focus in viewer"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: card.color }}>
                      <span className="psp-dot" style={{ background: card.color }} />
                      <span>{isUk ? card.titleUk : card.titleEn}</span>
                    </div>
                    <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(255,255,255,0.05)", padding: "2px 6px", borderRadius: 4 }}>
                      {card.tag}
                    </span>
                  </div>
                  <p style={{ fontSize: 11, color: "var(--text-dim)", margin: "0 0 6px", lineHeight: 1.4 }}>
                    {isUk ? card.descUk : card.descEn}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, fontFamily: "var(--font-mono)", color: card.color }}>
                    <span>{isUk ? card.metricUk : card.metricEn}</span>
                    <span style={{ opacity: 0.8 }}>{isSelected ? "●" : "🔍"} {isUk ? "ФОКУС" : "FOCUS"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen CAD Inspection Modal */}
      {isCadModalOpen && (
        <div
          className="cad-modal-overlay"
          onClick={() => setIsCadModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          {/* Modal Header */}
          <div className="cad-modal-header" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="psp-dot pulse cyan" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--psp-cyan)", letterSpacing: "0.08em" }}>
                  CAD 3D INSPECTOR // PHOTOVOLTAIC WINGLET ARRAY
                </span>
              </div>
              <span className="cad-hud-badge">
                1376×768 OCTANE MASTER (HD)
              </span>
              <span className="cad-hud-badge" style={{ color: "var(--gold)", borderColor: "rgba(255,183,3,0.3)" }}>
                H₂O: {data.flow} Л/ХВ @ {data.press.toFixed(2)} BAR
              </span>
            </div>

            {/* Modal Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <div className="cad-zoom-controls-bar" style={{ position: "static" }}>
                <button
                  type="button"
                  className="cad-ctrl-btn"
                  onClick={() => setModalZoom((z) => clamp(Number((z - 0.25).toFixed(2)), 1, 3.5))}
                  title={isUk ? "Зменшити (-)" : "Zoom out"}
                >
                  −
                </button>
                <span className="cad-scale-pill">
                  {Math.round(modalZoom * 100)}%
                </span>
                <button
                  type="button"
                  className="cad-ctrl-btn"
                  onClick={() => setModalZoom((z) => clamp(Number((z + 0.25).toFixed(2)), 1, 3.5))}
                  title={isUk ? "Збільшити (+)" : "Zoom in"}
                >
                  +
                </button>
                {[1, 1.5, 2, 2.5].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`cad-ctrl-btn ${modalZoom === preset ? "active" : ""}`}
                    onClick={() => {
                      setModalZoom(preset);
                      if (preset === 1) setModalPan({ x: 0, y: 0 });
                    }}
                    style={{ fontSize: 10, padding: "3px 6px" }}
                  >
                    {Math.round(preset * 100)}%
                  </button>
                ))}
                <button
                  type="button"
                  className="cad-ctrl-btn"
                  onClick={resetModalZoom}
                  title={isUk ? "Скинути (0)" : "Reset"}
                >
                  ↺
                </button>
              </div>

              <button
                type="button"
                className={`cad-ctrl-btn ${showPins ? "active" : ""}`}
                onClick={() => setShowPins((prev) => !prev)}
                style={{ padding: "6px 10px" }}
                title={isUk ? "Перемкнути мітки компонентів" : "Toggle pins"}
              >
                {showPins ? (isUk ? "Мітки: ВКЛ" : "Pins: ON") : (isUk ? "Мітки: ВИКЛ" : "Pins: OFF")}
              </button>

              <button
                type="button"
                className="cad-ctrl-btn"
                onClick={() => setIsCadModalOpen(false)}
                style={{ fontSize: 14, padding: "6px 12px", background: "rgba(255,255,255,0.08)", color: "#ffffff" }}
                aria-label={isUk ? "Закрити (Esc)" : "Close (Esc)"}
                title={isUk ? "Закрити (Esc)" : "Close (Esc)"}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Modal Main Body */}
          <div className="cad-modal-body" onClick={(e) => e.stopPropagation()}>
            {/* Left: Infinite Interactive Canvas */}
            <div
              className={`cad-modal-canvas ${isModalDragging ? "dragging" : ""}`}
              onWheel={handleModalWheel}
              onMouseDown={handleModalMouseDown}
              onMouseMove={handleModalMouseMove}
              onMouseUp={handleModalMouseUp}
              onMouseLeave={handleModalMouseUp}
              onDoubleClick={() => (modalZoom > 1 ? resetModalZoom() : setModalZoom(2))}
            >
              <div
                style={{
                  position: "relative",
                  width: "90%",
                  maxWidth: 1376,
                  aspectRatio: "1376 / 768",
                  transform: `translate(${modalPan.x}px, ${modalPan.y}px) scale(${modalZoom})`,
                  transformOrigin: "center center",
                  transition: isModalDragging ? "none" : "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(0, 240, 255, 0.15)",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                <img
                  src={CUTAWAY_IMAGE_HD}
                  alt="High resolution 3D CAD cutaway of Parker Solar Probe photovoltaic winglet"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    pointerEvents: "none",
                  }}
                />

                {/* Hotspot Pins in Modal */}
                {showPins &&
                  CAD_COMPONENTS.map((comp) => {
                    const isActive = activeComponent === comp.num;
                    return (
                      <button
                        key={comp.num}
                        type="button"
                        className={`cad-hotspot-pin ${isActive ? "active" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          focusComponent(comp);
                        }}
                        style={{
                          left: `${comp.pin.x}%`,
                          top: `${comp.pin.y}%`,
                          backgroundColor: comp.color,
                          color: comp.color === "var(--gold)" ? "#000000" : "#ffffff",
                        }}
                        title={`${comp.titleUk} (${comp.specUk})`}
                      >
                        {comp.num}
                      </button>
                    );
                  })}
              </div>

              {/* Instruction Hint */}
              <div className="cad-instruction-hint">
                {isUk
                  ? "Коліщатко миші: зум (100%–350%) • Перетягування: огляд • Подвійний клік: перемикання зуму • Esc: закрити"
                  : "Mouse wheel: zoom (100%–350%) • Drag: pan • Double click: toggle zoom • Esc: close"}
              </div>
            </div>

            {/* Right: Technical Inspector Drawer */}
            <div className="cad-modal-drawer">
              <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 14 }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
                  {isUk ? "СПЕЦИФІКАЦІЯ ВУЗЛІВ WINGLET" : "WINGLET ASSEMBLY SPEC"}
                </span>
                <p style={{ fontSize: 12, color: "var(--text-dim)", margin: "4px 0 0" }}>
                  {isUk
                    ? "Клікніть на будь-який компонент нижче, щоб автоматично сфокусувати та збільшити його на CAD-схемі."
                    : "Click any component below to smoothly focus and zoom to its CAD location."}
                </p>
              </div>

              {CAD_COMPONENTS.map((card) => {
                const isSelected = activeComponent === card.num;
                return (
                  <div
                    key={card.num}
                    onClick={() => focusComponent(card)}
                    style={{
                      background: isSelected ? "rgba(0, 240, 255, 0.15)" : "rgba(255,255,255,0.03)",
                      padding: 14,
                      borderRadius: 12,
                      border: `1px solid ${isSelected ? card.color : "rgba(255,255,255,0.08)"}`,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: card.color }}>
                        <span className="psp-dot" style={{ background: card.color }} />
                        <span>{isUk ? card.titleUk : card.titleEn}</span>
                      </div>
                      <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", background: "rgba(255,255,255,0.06)", padding: "2px 6px", borderRadius: 4 }}>
                        {card.tag}
                      </span>
                    </div>
                    <p style={{ fontSize: 11.5, color: "var(--text-dim)", margin: "0 0 8px", lineHeight: 1.5 }}>
                      {isUk ? card.descUk : card.descEn}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10, fontFamily: "var(--font-mono)", color: card.color }}>
                      <span>{isUk ? card.metricUk : card.metricEn}</span>
                      <span style={{ fontWeight: 700 }}>{isSelected ? (isUk ? "● АКТИВНО" : "● ACTIVE") : (isUk ? "🔍 ФОКУС" : "🔍 FOCUS")}</span>
                    </div>
                  </div>
                );
              })}

              {/* Telemetry Summary Card in Drawer */}
              <div style={{ marginTop: "auto", background: "rgba(0,0,0,0.5)", padding: 14, borderRadius: 12, border: "1px solid rgba(0, 240, 255, 0.2)" }}>
                <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginBottom: 6, textTransform: "uppercase" }}>
                  {isUk ? "Гідравлічний режим:" : "Hydraulic Regime:"}
                </div>
                <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1fr 1fr", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}>
                  <div>
                    <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{isUk ? "ПОТІК" : "FLOW"}</span>
                    <span style={{ color: "var(--psp-cyan)", fontWeight: 700 }}>{data.flow} л/хв</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{isUk ? "ТИСК" : "PRESS"}</span>
                    <span style={{ color: "var(--teal)", fontWeight: 700 }}>{data.press.toFixed(2)} bar</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{isUk ? "ТЕПЛО" : "HEAT"}</span>
                    <span style={{ color: "var(--gold)", fontWeight: 700 }}>{(data.heat / 1000).toFixed(1)} кВт</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-dim)", display: "block", fontSize: 9 }}>{isUk ? "Т ВИХОДУ" : "T OUT"}</span>
                    <span style={{ color: "var(--coral)", fontWeight: 700 }}>+{data.outT}°C</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Hydraulic Circuit View & Specs */}
      <div className="mission-grid" style={{ display: "grid", "--mission-columns": "1.2fr 0.8fr", gap: 32, alignItems: "start", marginBottom: 32 }}>
        {/* Animated SVG Hydraulic Circuit Diagram */}
        <div className="psp-glass-panel" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)" }}>
              <span className="psp-dot pulse cyan" />
              <span style={{ fontWeight: 700, textTransform: "uppercase" }}>
                {isUk ? "SCHEMATIC // ACTIVE H₂O CIRCULATION LOOP" : "SCHEMATIC // ACTIVE H₂O CIRCULATION LOOP"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f2fe" }} />
                <span>{isUk ? `ХОЛОДНИЙ ТРАКТ (+${data.inT}°C)` : `COLD LINE (+${data.inT}°C)`}</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b" }} />
                <span>{isUk ? `ГАРЯЧИЙ ТРАКТ (+${data.outT}°C)` : `HOT LINE (+${data.outT}°C)`}</span>
              </span>
            </div>
          </div>

          {/* Continuous Closed-Loop SVG Circuit */}
          <div style={{ background: "var(--panel-solid)", borderRadius: 16, padding: 8, border: "1px solid var(--border)", position: "relative" }}>
            <svg id="coolingLoopSvg" viewBox="0 0 880 500" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <linearGradient id="coldFluidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--psp-cyan)" />
                  <stop offset="100%" stopColor="var(--teal)" />
                </linearGradient>
                <linearGradient id="hotFluidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--gold)" />
                  <stop offset="100%" stopColor="var(--coral)" />
                </linearGradient>
                <radialGradient id="coreReservoirGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--psp-cyan)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--panel-solid)" stopOpacity="0.95" />
                </radialGradient>
              </defs>

              {/* Background boundary frame */}
              <rect x="12" y="12" width="856" height="476" rx="16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* CONTINUOUS CLOSED-LOOP HYDRAULIC PATHS */}
              {/* 1. COLD LINE: Reservoir (x=205, y=287) -> Pumps (y=385) -> Solar Arrays bottom (x=688, y=320) */}
              <path
                className="flow-cold"
                d="M 205 287 L 205 385 L 688 385 L 688 320"
                fill="none"
                stroke="var(--psp-cyan)"
                strokeWidth="4"
              />

              {/* 2. HOT LINE: Solar Arrays top (x=688, y=175) -> Radiators right (x=480, y=115) */}
              <path
                className="flow-hot"
                d="M 688 175 L 688 115 L 480 115"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="4"
              />

              {/* 3. COLD RETURN: Radiators left (x=290, y=115) -> Reservoir top-right inlet (x=205, y=195) */}
              <path
                className="flow-cold"
                d="M 290 115 L 205 115 L 205 195"
                fill="none"
                stroke="var(--teal)"
                strokeWidth="4"
              />

              {/* Flow Direction Chevrons */}
              {/* Cold feed down */}
              <polygon points="205,335 200,327 210,327" fill="var(--psp-cyan)" />
              {/* Cold feed right into pumps */}
              <polygon points="245,385 237,380 237,390" fill="var(--psp-cyan)" />
              {/* Cold feed up into solar array */}
              <polygon points="688,348 683,356 693,356" fill="var(--psp-cyan)" />
              {/* Hot return up out of solar array */}
              <polygon points="688,148 683,156 693,156" fill="var(--gold)" />
              {/* Hot return left into radiators */}
              <polygon points="502,115 510,110 510,120" fill="var(--gold)" />
              {/* Cold return left out of radiators */}
              <polygon points="248,115 256,110 256,120" fill="var(--teal)" />
              {/* Cold return down into reservoir */}
              <polygon points="205,160 200,152 210,152" fill="var(--teal)" />

              {/* RESERVOIR H₂O (75, 195) */}
              <g transform="translate(75, 195)">
                <rect x="0" y="0" width="155" height="92" rx="14" fill="url(#coreReservoirGrad)" stroke="var(--psp-cyan)" strokeWidth="2" />
                <text x="15" y="24" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "РЕЗЕРВУАР H₂O" : "H₂O RESERVOIR"}
                </text>
                {/* 100% Status Badge Placed Cleanly in Top Right */}
                <rect x="104" y="10" width="40" height="18" rx="9" fill="var(--psp-cyan)" fillOpacity="0.2" stroke="var(--psp-cyan)" strokeWidth="1" />
                <text x="124" y="23" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="bold" textAnchor="middle">
                  100%
                </text>
                <text x="15" y="55" fill="#ffffff" fontFamily="var(--font-display)" fontSize="17" fontWeight="bold" id="svgResVol">
                  {isUk ? "3.70 л" : "3.70 L"}
                </text>
                <text x="15" y="74" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Деіонізована H₂O" : "Deionized H₂O"}
                </text>
              </g>

              {/* NITROGEN ACCUMULATOR N₂ (75, 75) */}
              <g transform="translate(75, 75)">
                <rect x="0" y="0" width="155" height="75" rx="12" fill="var(--panel-solid)" stroke="var(--teal)" strokeDasharray="3 3" strokeWidth="1.5" />
                <text x="14" y="22" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "АКУМУЛЯТОР N₂" : "N₂ ACCUMULATOR"}
                </text>
                <text x="14" y="44" fill="#ffffff" fontFamily="var(--font-mono)" fontSize="14" fontWeight="bold" id="svgN2Press">
                  {`${data.press.toFixed(2)} bar`}
                </text>
                <text x="14" y="60" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Компенсатор тиску" : "Pressure Buffer"}
                </text>
              </g>
              <line x1="150" y1="150" x2="150" y2="195" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="2 2" />

              {/* PUMP A (265, 345) */}
              <g transform="translate(265, 345)">
                <rect x="0" y="0" width="125" height="80" rx="14" fill="var(--panel-solid)" stroke="var(--psp-cyan)" strokeWidth="1.8" />
                <circle cx="28" cy="40" r="15" fill="var(--psp-cyan)" fillOpacity="0.15" stroke="var(--psp-cyan)" strokeWidth="2" className="pump-active-pulse" />
                <circle cx="28" cy="40" r="5" fill="var(--teal)" />
                <text x="50" y="32" fill="#ffffff" fontFamily="var(--font-display)" fontSize="11" fontWeight="bold">
                  {isUk ? "ПОМПА A" : "PUMP A"}
                </text>
                <text x="50" y="47" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "АКТИВНА" : "ACTIVE"}
                </text>
                <text x="50" y="63" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9" id="svgPumpRpm">
                  {`${data.rpm.toLocaleString()} ${isUk ? "об/хв" : "RPM"}`}
                </text>
              </g>

              {/* PUMP B (415, 345) */}
              <g transform="translate(415, 345)">
                <rect x="0" y="0" width="125" height="80" rx="14" fill="var(--panel-solid)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
                <circle cx="28" cy="40" r="15" fill="none" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="28" cy="40" r="4" fill="var(--gold)" />
                <text x="50" y="32" fill="#cbd5e1" fontFamily="var(--font-display)" fontSize="11" fontWeight="bold">
                  {isUk ? "ПОМПА B" : "PUMP B"}
                </text>
                <text x="50" y="47" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "РЕЗЕРВ" : "STANDBY"}
                </text>
                <text x="50" y="63" fill="#64748b" fontFamily="var(--font-mono)" fontSize="9">
                  Hot-Standby
                </text>
              </g>

              {/* SOLAR ARRAYS (605, 175) */}
              <g transform="translate(605, 175)">
                <rect x="0" y="0" width="165" height="145" rx="16" fill="var(--panel-solid)" stroke="var(--gold)" strokeWidth="2" />
                <rect x="12" y="10" width="141" height="34" rx="8" fill="var(--gold)" fillOpacity="0.1" />
                <text x="20" y="26" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "СОНЯЧНІ БАТАРЕЇ" : "SOLAR ARRAYS"}
                </text>
                <text x="20" y="38" fill="#ffffff" fontFamily="var(--font-display)" fontSize="10" fontWeight="bold">
                  {isUk ? "Сонячна батарея" : "Solar array"}
                </text>
                <text x="16" y="70" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "Кут: " : "Angle: "}
                  <tspan fill="var(--gold)" fontWeight="bold" id="svgSolarAngle">
                    {isUk ? data.angleUk : data.angleEn}
                  </tspan>
                </text>
                <text x="16" y="90" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="10">
                  {isUk ? "Теплове навантаж.:" : "Thermal load:"}
                </text>
                <text x="16" y="110" fill="var(--gold)" fontFamily="var(--font-display)" fontSize="15" fontWeight="bold" id="svgHeatLoad">
                  {`${(data.heat / 1000).toFixed(1)} ${isUk ? "кВт тепла" : "kW heat"}`}
                </text>
                <text x="16" y="130" fill="var(--coral)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" id="svgTOutPin">
                  {isUk ? `Т виходу: +${data.outT}°C` : `T Out: +${data.outT}°C`}
                </text>
              </g>

              {/* 4× SHADOW RADIATORS (290, 60) */}
              <g transform="translate(290, 60)">
                <rect x="0" y="0" width="190" height="120" rx="16" fill="var(--panel-solid)" stroke="var(--teal)" strokeWidth="1.8" />
                <text x="14" y="24" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold">
                  {isUk ? "4× ТІНЬОВІ РАДІАТОРИ" : "4× SHADOW RADIATORS"}
                </text>
                <text x="14" y="38" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  Deep Space Shadow Radiators
                </text>
                {/* Internal Heat Dissipation Fins */}
                <g stroke="var(--psp-cyan)" strokeOpacity="0.7" strokeWidth="1.5">
                  <line x1="24" y1="50" x2="24" y2="85" />
                  <line x1="52" y1="50" x2="52" y2="85" />
                  <line x1="80" y1="50" x2="80" y2="85" />
                  <line x1="108" y1="50" x2="108" y2="85" />
                  <line x1="136" y1="50" x2="136" y2="85" />
                  <line x1="164" y1="50" x2="164" y2="85" />
                </g>
                {/* Radiator Internal Manifold Conduit */}
                <line x1="0" y1="55" x2="190" y2="55" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.3" />
                <text x="14" y="102" fill="#94a3b8" fontFamily="var(--font-mono)" fontSize="9">
                  {isUk ? "Скидання у космос: " : "Space dump: "}
                  <tspan fill="var(--psp-cyan)" fontWeight="bold">-270°C</tspan>
                </text>
                <text x="14" y="114" fill="var(--teal)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" id="svgTInPin">
                  {isUk ? `Т повернення: +${data.inT}°C` : `Return T: +${data.inT}°C`}
                </text>
              </g>

              {/* FLOW RATE CALLOUT ON COLD FEED LINE (552, 371) - Positioned in the gap between Pump B and Solar Array */}
              <g transform="translate(552, 371)">
                <rect x="0" y="0" width="126" height="28" rx="6" fill="#090a14" stroke="var(--psp-cyan)" strokeWidth="1.2" />
                <text x="63" y="18" fill="var(--psp-cyan)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle" id="svgFlowRate">
                  {`${data.flow.toFixed(1)} ${isUk ? "л/хв" : "L/min"} · +${data.inT}°C IN`}
                </text>
              </g>

              {/* DELTA T CALLOUT ON HOT RETURN LINE (515, 68) - Floating cleanly ABOVE the pipe */}
              <g transform="translate(515, 68)">
                <rect x="0" y="0" width="150" height="28" rx="6" fill="#090a14" stroke="var(--gold)" strokeWidth="1.2" />
                <text x="75" y="18" fill="var(--gold)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="bold" textAnchor="middle" id="svgDeltaTPin">
                  {`ΔT: +${data.delta}°C · +${data.outT}°C OUT`}
                </text>
                {/* Pin drop to hot conduit line at y=115 */}
                <line x1="75" y1="28" x2="75" y2="47" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="2 2" />
                <circle cx="75" cy="47" r="2.5" fill="var(--gold)" />
              </g>
            </svg>
          </div>

          {/* 4 Cards Under Diagram */}
          <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(4, 1fr)", gap: 12, marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ПОМПА A (ОБЕРТИ):" : "PUMP A SPEED:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-cyan)" }} id="cardPumpSpeed">
                {`${data.rpm.toLocaleString()} RPM`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ПОТІК ВОДИ:" : "COOLANT FLOW:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text)" }} id="cardFlowSpeed">
                {`${data.flow.toFixed(1)} ${isUk ? "л / хв" : "L / min"}`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "ТЕПЛОВЕ СКИДАННЯ:" : "HEAT DISSIPATION:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--psp-accent)" }} id="cardHeatDissipation">
                {`${data.heat.toLocaleString()} W`}
              </span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                {isUk ? "РЕЗЕРВУАР:" : "RESERVOIR:"}
              </span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--teal)" }}>
                {isUk ? "3.70 л (100%)" : "3.70 L (100%)"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Key Telemetry Cards & Engineering Rationale */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="psp-glass-panel" style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)", paddingBottom: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--psp-cyan)", letterSpacing: "0.08em", fontWeight: 700 }}>
                {isUk ? "РОЗРАХУНКОВІ ПАРАМЕТРИ ОХОЛОДЖЕННЯ" : "MODELLED COOLING PARAMETERS"}
              </span>
              <span className="psp-dot pulse" style={{ background: "var(--teal)" }} />
            </div>

            <div className="mission-grid" style={{ display: "grid", "--mission-columns": "repeat(2, 1fr)", gap: 12 }}>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА ВХОДУ" : "INLET TEMPERATURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-cyan)", display: "block", marginTop: 4 }}>
                  {`+${data.inT.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Охолоджена магістраль" : "Cooled return line"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА ВИХОДУ" : "OUTLET TEMPERATURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--gold)", display: "block", marginTop: 4 }}>
                  {`+${data.outT.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Нагрів від батарей" : "Warmed by solar array"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ДЕЛТА ПЕРЕПАДУ ΔT" : "TEMPERATURE DELTA ΔT"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "#ffffff", display: "block", marginTop: 4 }}>
                  {`+${data.delta.toFixed(1)} °C`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--psp-cyan)", marginTop: 2, display: "block" }}>
                  {isUk ? "Ефективність 98.4%" : "Efficiency 98.4%"}
                </span>
              </div>

              <div style={{ background: "rgba(255,255,255,0.03)", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТИСК МАГІСТРАЛІ" : "CIRCUIT PRESSURE"}
                </span>
                <span style={{ fontSize: "1.35rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--psp-cyan)", display: "block", marginTop: 4 }}>
                  {`${data.press.toFixed(2)} bar`}
                </span>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", marginTop: 2, display: "block" }}>
                  {isUk ? "Подушка азоту N₂" : "Nitrogen N₂ cushion"}
                </span>
              </div>
            </div>

            <div style={{ marginTop: 14, background: "rgba(0,0,0,0.6)", borderRadius: 12, padding: "10px 14px", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", display: "block", textTransform: "uppercase" }}>
                  {isUk ? "ТЕМПЕРАТУРА КИПІННЯ ПРИ 3.8 BAR" : "BOILING POINT AT 3.8 BAR"}
                </span>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--teal)", marginTop: 2, display: "block" }}>
                  {isUk ? "+161.2 °C (Запас безпеки +75.2°C)" : "+161.2 °C (Safety Margin +75.2°C)"}
                </span>
              </div>
              <span style={{ padding: "4px 8px", borderRadius: 6, background: "rgba(79, 209, 197, 0.15)", border: "1px solid rgba(79, 209, 197, 0.3)", color: "var(--teal)", fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                {isUk ? "ФАЗА: РІДИНА" : "PHASE: LIQUID"}
              </span>
            </div>
          </div>

          {/* Why Water? NASA Rationale */}
          <div className="psp-glass-panel" style={{ padding: 22, borderLeft: "3px solid var(--psp-accent)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--gold)", textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>
              <span className="psp-dot" style={{ background: "var(--gold)" }} />
              <span>{isUk ? "Чому саме деіонізована вода (3.7 л H₂O)?" : "Why Deionized Water (3.7 L H₂O)?"}</span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 10px" }}>
              {isUk
                ? "Замість токсичних фреонів, спиртів чи рідкого натрію, інженери APL вибрали всього 3.7 літра деіонізованої води з кількох ключових причин:"
                : "Instead of toxic freons, alcohols, or liquid metals, APL engineers selected 3.7 liters of pure deionized water for critical advantages:"}
            </p>
            <ul style={{ fontSize: "0.82rem", color: "var(--text-dim)", lineHeight: 1.5, margin: 0, paddingLeft: 16 }}>
              <li style={{ marginBottom: 6 }}>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Теплоємність: " : "Heat Capacity: "}</strong>
                {isUk ? "4,184 Дж/(кг·К) — найвища питома теплоємність серед усіх доступних стабільних рідин." : "4,184 J/(kg·K) — highest specific heat capacity among stable liquid media."}
              </li>
              <li style={{ marginBottom: 6 }}>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Радіаційна стійкість: " : "Radiation Stability: "}</strong>
                {isUk ? "H₂O не деградує та не утворює осаду під потужним потоком космічного випромінювання." : "Water does not polymerize or deposit sludge under intense ionizing radiation."}
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>{isUk ? "Тиск 3.8 bar: " : "3.8 bar Pressure: "}</strong>
                {isUk ? "Підвищений тиск запобігає закипанню аж до +160 °C, гарантуючи відсутність парових пробок." : "Pressurization elevates boiling threshold above 160°C, preventing vapor cavitation."}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
