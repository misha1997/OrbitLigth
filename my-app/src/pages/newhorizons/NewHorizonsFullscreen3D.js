import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/newhorizons/models/new-horizons.glb";

const INSTRUMENTS_3D = [
  {
    key: "lorri",
    num: "01",
    acronym: "LORRI",
    position: [-0.65, 0.2, 0.65],
    nameUk: "Камера дальнього спостереження високої роздільності LORRI",
    nameEn: "Long-Range Reconnaissance Imager",
    tagUk: "ОПТИЧНИЙ ТЕЛЕСКОП",
    tagEn: "OPTICAL TELESCOPE",
    contractor: "Johns Hopkins APL",
    specsUk: "20.8 см апертура • ПЗЗ 1024×1024 • 0.35–0.85 µm • 5.8 Вт",
    specsEn: "20.8 cm aperture • 1024×1024 CCD • 0.35–0.85 µm • 5.8 W",
    descUk:
      "Телескоп системи Річі-Кретьєна без рухомих механізмів фокусування, спроєктований для надчіткої зйомки крізь кріогенний холод глибокого космосу. Надав перші детальні знімки активних конвекційних комірок рівнини Супутника та контактних часток Аррокота.",
    descEn:
      "Ritchey-Chrétien reflector telescope operating in cryogenic temperatures with no moving focus parts. Captured detailed imagery of Sputnik Planitia convective cells and contact lobes of Arrokoth.",
  },
  {
    key: "ralph",
    num: "02",
    acronym: "Ralph",
    position: [0.65, 0.15, 0.65],
    nameUk: "Мультиспектральна камера MVIC та ІЧ-спектрометр LEISA",
    nameEn: "Multispectral Visible Imaging Camera (MVIC) & LEISA",
    tagUk: "СПЕКТРОМЕТР КОЛЬОРУ ТА ІЧ",
    tagEn: "COLOR / IR SPECTROMETER",
    contractor: "Ball Aerospace & SwRI",
    specsUk: "0.4–2.5 µm • 7 ПЗЗ-смуг • Смуга огляду 5.7° • 7.1 Вт",
    specsEn: "0.4–2.5 µm • 7 CCD strips • 5.7° swath • 7.1 W",
    descUk:
      "Головний кольоровий інструмент, що склав карти розподілу замерзлого азоту (N₂), метану (CH₄), чадного газу (CO) та водяного льоду на Плутоні й Хароні.",
    descEn:
      "Primary color and infrared composition mapper that revealed global distributions of nitrogen, methane, carbon monoxide, and water-ice bedrocks.",
  },
  {
    key: "alice",
    num: "03",
    acronym: "Alice",
    position: [0.45, 0.45, 0.65],
    nameUk: "Ультрафіолетовий спектрограф Alice",
    nameEn: "Ultraviolet Imaging Spectrograph",
    tagUk: "УЛЬТРАФІОЛЕТОВИЙ СПЕКТРОМЕТР",
    tagEn: "ULTRAVIOLET SPECTROMETER",
    contractor: "Southwest Research Institute",
    specsUk: "52–187 nm • Щілина 4.0° × 0.1° • 4.4 Вт • 4.5 кг",
    specsEn: "52–187 nm • 4.0° × 0.1° slot • 4.4 W • 4.5 kg",
    descUk:
      "Дослідив структуру та хімічний склад атмосфери під час сонячних і зоряних затемнень. Виявив шаруватий блакитний серпанок Плутона заввишки понад 200 км і низьку швидкість втрати атмосфери.",
    descEn:
      "Probed atmospheric structure and composition using solar/stellar occultations, detecting the layered 200-km-tall blue haze and measuring low atmospheric escape rates.",
  },
  {
    key: "rex",
    num: "04",
    acronym: "REX",
    position: [0, 1.35, 0.1],
    nameUk: "Радіонауковий комплекс REX",
    nameEn: "Radio Science Experiment",
    tagUk: "РАДІОНАУКОВИЙ ЕКСПЕРИМЕНТ",
    tagEn: "RADIO SCIENCE EXPERIMENT",
    contractor: "Stanford University & JHU-APL",
    specsUk: "X-діапазон 4.2 ГГц • 2.1-метрова антена High-Gain • 2.1 Вт",
    specsEn: "4.2 GHz X-Band • 2.1m High-Gain Antenna • 2.1 W",
    descUk:
      "Інтегрований у комунікаційний тракт антени комплекс, що виміряв точний поверхневий атмосферний тиск Плутона (1.1 Паскаля, ~1/100 000 земного) та мікрохвильове теплове випромінювання поверхні.",
    descEn:
      "Integrated into the telecommunications dish architecture, REX measured Pluto's exact surface pressure (1.1 Pa) and mapped surface thermal microwave emissions.",
  },
  {
    key: "swap",
    num: "05",
    acronym: "SWAP",
    position: [-0.95, 0.35, -0.4],
    nameUk: "Аналізатор сонячного вітру біля Плутона",
    nameEn: "Solar Wind Around Pluto",
    tagUk: "АНАЛІЗАТОР СОНЯЧНОГО ВІТРУ",
    tagEn: "SOLAR WIND ANALYZER",
    contractor: "Southwest Research Institute",
    specsUk: "0.035–7.5 кеВ • Віяло 276° × 10° • 5.5 Вт • 3.3 кг",
    specsEn: "0.035–7.5 keV • 276° × 10° fan • 5.5 W • 3.3 kg",
    descUk:
      "Реєструє сонячний вітер та іони, визначаючи масштаби витоку атмосфери. Довів, що взаємодія Плутона з плазмою сонячного вітру нагадує кометну чи марсіанську.",
    descEn:
      "Monitored solar wind ions and electrons, detecting a compact bow shock and wake resembling the plasma interactions of Mars or a comet.",
  },
  {
    key: "pepssi",
    num: "06",
    acronym: "PEPSSI",
    position: [-0.75, 0.7, -0.75],
    nameUk: "Спектрометр часток високих енергій PEPSSI",
    nameEn: "Pluto Energetic Particle Spectrometer Science Investigation",
    tagUk: "СПЕКТРОМЕТР ЕНЕРГІЙНИХ ЧАСТОК",
    tagEn: "ENERGETIC PARTICLE SPECTROMETER",
    contractor: "Johns Hopkins APL",
    specsUk: "25–1000 кеВ іони • Час-пролітний детектор • 2.5 Вт • 1.5 кг",
    specsEn: "25–1000 keV ions • Time-of-flight array • 2.5 W • 1.5 kg",
    descUk:
      "Фіксує високоенергетичні іони азоту й метану, які вириваються з гравітаційного поля планети у міжпланетний простір, надавши еталон вивітрювання атмосфери в поясі Койпера.",
    descEn:
      "Detected energetic nitrogen and methane ions escaping Pluto's gravitational well, providing benchmarks for outer solar system atmospheric stripping.",
  },
  {
    key: "sdc",
    num: "07",
    acronym: "SDC",
    position: [0.1, -0.25, 0.75],
    nameUk: "Студентський лічильник космічного пилу Венеції Берні",
    nameEn: "Venetia Burney Student Dust Counter",
    tagUk: "ДЕТЕКТОР УДАРІВ ПИЛУ",
    tagEn: "DUST IMPACT DETECTOR",
    contractor: "Univ. of Colorado LASP Students",
    specsUk: "Субмікрон – 10 мкм • PVDF плівковий сенсор • 5.0 Вт • 1.9 кг",
    specsEn: "Submicron to 10 µm • PVDF film sensor • 5.0 W • 1.9 kg",
    descUk:
      "Спроєктований студентами прилад, що зафіксував понад 21 400 мікрометеороїдних ударів на відстанях до 58 а.о., відкривши несподівано високу щільність пилу в поясі Койпера.",
    descEn:
      "Student-built instrument recording over 21,400 dust grain collisions up to 58 AU, revealing that the Kuiper Belt contains dense dust disks far beyond predictions.",
  },
];

function Model({ selectedKey, onSelect, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL);
  const scene = useMemo(() => cached.clone(), [cached]);
  const { camera } = useThree();
  const controlsRef = useRef(null);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const dist = sphere.radius * 2.5;
    camera.position.set(
      sphere.center.x + dist * 0.6,
      sphere.center.y + dist * 0.45,
      sphere.center.z + dist * 0.75
    );
    camera.near = Math.max(sphere.radius / 200, 0.01);
    camera.far = sphere.radius * 80;
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.copy(sphere.center);
      controlsRef.current.update();
    }
  }, [scene, camera]);

  // Smoothly point towards selected instrument when selection changes
  useEffect(() => {
    if (selectedKey && controlsRef.current) {
      const targetInst = INSTRUMENTS_3D.find((i) => i.key === selectedKey);
      if (targetInst) {
        controlsRef.current.target.set(
          targetInst.position[0] * 0.5,
          targetInst.position[1],
          targetInst.position[2] * 0.5
        );
        controlsRef.current.update();
      }
    }
  }, [selectedKey]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedKey);

  return (
    <>
      <primitive object={scene} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={0.5}
        maxDistance={25}
      />

      {/* 3D HTML Pins / Labels */}
      {(showAllLabels ? INSTRUMENTS_3D : selectedInst ? [selectedInst] : []).map(
        (inst) => (
          <Html
            key={inst.key}
            position={inst.position}
            zIndexRange={[20, 0]}
            style={{ pointerEvents: "auto" }}
          >
            <div
              className={`iss3d-label ${selectedKey === inst.key ? "selected" : ""}`}
              style={{
                cursor: "pointer",
                transform:
                  selectedKey === inst.key
                    ? "translate(-50%, -140%) scale(1.12)"
                    : "translate(-50%, -140%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background:
                  selectedKey === inst.key
                    ? "rgba(10, 16, 32, 0.95)"
                    : "rgba(6, 8, 18, 0.8)",
                borderColor:
                  selectedKey === inst.key
                    ? "var(--teal)"
                    : "rgba(127, 168, 217, 0.3)",
                color: selectedKey === inst.key ? "#fff" : "var(--text-dim)",
                boxShadow:
                  selectedKey === inst.key
                    ? "0 0 20px rgba(79, 209, 197, 0.55), 0 0 0 1px var(--teal)"
                    : "0 4px 12px rgba(0, 0, 0, 0.5)",
                padding: "4px 9px",
                borderRadius: 8,
                transition: "all 0.2s ease",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(inst.key);
              }}
            >
              {selectedKey === inst.key && (
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--teal)",
                    boxShadow: "0 0 8px var(--teal)",
                    display: "inline-block",
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: 10,
                  color: selectedKey === inst.key ? "var(--gold)" : "var(--nh-accent)",
                }}
              >
                {inst.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: selectedKey === inst.key ? 700 : 500,
                }}
              >
                {inst.acronym}
              </span>
            </div>
          </Html>
        )
      )}
    </>
  );
}

export default function NewHorizonsFullscreen3D({
  initialInstrument = "lorri",
  onClose,
}) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedKey, setSelectedKey] = useState(initialInstrument || "lorri");
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedKey);

  return createPortal(
    <div
      className="iss3d-wrap"
      role="dialog"
      aria-modal="true"
      aria-label={
        isUk
          ? "Інтерактивна 3D-модель New Horizons"
          : "New Horizons Interactive 3D Model"
      }
    >
      <div className="iss3d-canvas-wrap">
        <Canvas
          key={resetTick}
          camera={{ fov: 45, position: [3, 2, 4] }}
          onPointerMissed={() => setSelectedKey(null)}
        >
          <color attach="background" args={["#03050c"]} />
          <ambientLight intensity={0.9} />
          <directionalLight position={[6, 8, 5]} intensity={2.4} />
          <directionalLight position={[-6, -4, -6]} intensity={0.6} />
          <directionalLight position={[0, -5, 2]} intensity={0.3} />
          <Stars
            radius={180}
            depth={60}
            count={3500}
            factor={3.5}
            saturation={0}
            fade
            speed={0.4}
          />
          <Suspense fallback={null}>
            <Model
              selectedKey={selectedKey}
              onSelect={setSelectedKey}
              showAllLabels={showAllLabels}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Top Header Bar */}
      <div className="iss3d-top-bar">
        <div>
          <div
            className="iss3d-title"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>NEW HORIZONS · 3D</span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--teal)",
                border: "1px solid rgba(79, 209, 197, 0.4)",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              NASA / APL / SwRI
            </span>
          </div>
          <div className="iss3d-sub" style={{ marginTop: 4 }}>
            {isUk
              ? "Інтерактивний 360° огляд апарата та підсвічування наукових приладів"
              : "Interactive 360° spacecraft inspection & instrument highlighting"}
          </div>
        </div>
        <button
          className="iss3d-btn iss3d-btn-close"
          onClick={onClose}
          aria-label={isUk ? "Закрити" : "Close"}
          style={{ width: 36, height: 36 }}
        >
          ✕
        </button>
      </div>

      {/* Selected Instrument Info HUD Card */}
      {selectedInst && (
        <div
          className="iss3d-card"
          onClick={(e) => e.stopPropagation()}
          style={{
            width: 320,
            background: "rgba(12, 14, 28, 0.88)",
            border: "1px solid rgba(127, 168, 217, 0.35)",
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.7), 0 0 20px rgba(79, 209, 197, 0.15)",
          }}
        >
          <button
            className="iss3d-card-close"
            onClick={() => setSelectedKey(null)}
            aria-label={isUk ? "Сховати картку" : "Close card"}
          >
            ✕
          </button>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <span className="iss3d-card-num" style={{ borderColor: "var(--teal)", color: "var(--teal)" }}>
              {`${selectedInst.num} // ${selectedInst.acronym}`}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--gold)",
                letterSpacing: "0.06em",
              }}
            >
              {isUk ? selectedInst.tagUk : selectedInst.tagEn}
            </span>
          </div>

          <h3 style={{ fontSize: 15, margin: "0 0 6px", lineHeight: 1.35, color: "#fff" }}>
            {isUk ? selectedInst.nameUk : selectedInst.nameEn}
          </h3>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--nh-accent)",
              marginBottom: 8,
            }}
          >
            {selectedInst.contractor}
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              color: "rgba(255, 255, 255, 0.8)",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              padding: "5px 8px",
              borderRadius: 6,
              marginBottom: 10,
            }}
          >
            {isUk ? selectedInst.specsUk : selectedInst.specsEn}
          </div>

          <p style={{ fontSize: 12, lineHeight: 1.6, color: "var(--text-dim)", margin: 0 }}>
            {isUk ? selectedInst.descUk : selectedInst.descEn}
          </p>
        </div>
      )}

      {/* Hint & Navigation Instruction */}
      <div className="iss3d-hint">
        {isUk
          ? "Ліва кнопка миші: обертання • Коліщатко: наближення • Права кнопка: панорамування"
          : "Left Click: Rotate • Scroll: Zoom • Right Click: Pan view"}
      </div>

      {/* Bottom Controls Bar & Quick Instrument Switcher */}
      <div className="iss3d-controls">
        <button
          className="iss3d-btn"
          onClick={() => {
            setSelectedKey(null);
            setResetTick((n) => n + 1);
          }}
        >
          ↺ {isUk ? "Скинути ракурс" : "Reset View"}
        </button>

        <button
          className={`iss3d-btn ${showAllLabels ? "on" : ""}`}
          onClick={() => setShowAllLabels((v) => !v)}
        >
          🏷️{" "}
          {showAllLabels
            ? isUk
              ? "Сховати мітки"
              : "Hide Labels"
            : isUk
            ? "Показати всі мітки"
            : "Show All Labels"}
        </button>

        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {INSTRUMENTS_3D.map((inst) => (
            <button
              key={inst.key}
              className={`iss3d-btn ${selectedKey === inst.key ? "on" : ""}`}
              style={{
                fontSize: 11,
                padding: "0 10px",
                height: 32,
                borderColor:
                  selectedKey === inst.key
                    ? "var(--teal)"
                    : "rgba(255, 255, 255, 0.15)",
                color: selectedKey === inst.key ? "var(--teal)" : "var(--text)",
              }}
              onClick={() => setSelectedKey(inst.key)}
            >
              <span style={{ color: "var(--gold)", marginRight: 3 }}>
                {inst.num}
              </span>{" "}
              {inst.acronym}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

useGLTF.preload(MODEL_URL);
