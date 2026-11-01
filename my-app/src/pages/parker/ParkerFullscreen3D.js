import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/parker/models/parker.glb";

const INSTRUMENTS_3D = [
  {
    key: "tps",
    num: "01",
    acronym: "TPS",
    position: [0, 0.28, -0.88],
    nameUk: "Теплозахисний екран TPS (Thermal Protection System)",
    nameEn: "Thermal Protection System (TPS Heat Shield)",
    tagUk: "ВУГЛЕЦЕВИЙ ТЕПЛОВИЙ ЩИТ",
    tagEn: "CARBON COMPOSITE SHIELD",
    contractor: "Johns Hopkins APL",
    specsUk: "2.4 м діаметр • 11.4 см товщина • до 1377°C • 73 кг",
    specsEn: "2.4 m diameter • 11.4 cm thickness • up to 1377°C • 73 kg",
    descUk:
      "Високотехнологічний композитний щит з вуглецевої піни між двома шарами армованого вуглець-вуглецю, вкритий білою оксидною керамікою. Витримує понад 1370°C сонячного потоку, зберігаючи прилади позаду при комфортних +28°C.",
    descEn:
      "High-tech carbon-foam composite sandwiched between carbon-carbon sheets and coated in white alumina ceramic. Withstands 1,377°C solar flux while keeping instruments behind it at a mild 28°C.",
  },
  {
    key: "fields",
    num: "02",
    acronym: "FIELDS",
    position: [0.35, -0.28, -0.72],
    nameUk: "Комплекс електромагнітних полів FIELDS",
    nameEn: "Electromagnetic Fields Investigation (FIELDS)",
    tagUk: "ПЛАЗМОВІ Й МАГНІТНІ ПОЛЯ",
    tagEn: "PLASMA & MAGNETIC FIELDS",
    contractor: "UC Berkeley Space Sciences Lab",
    specsUk: "5 ніобієвих антен • 2 ферозонди • 1 індукційний датчик • 16.5 Вт",
    specsEn: "5 niobium antennas • 2 fluxgate MAGs • 1 search-coil • 16.5 W",
    descUk:
      "Вимірює електричні та магнітні поля, радіохвилі, плазмові хвилі та густину електронів. Здійснив фундаментальне відкриття 'світчбеків' (switchbacks) — різких S-подібних петель у сонячному магнітному полі.",
    descEn:
      "Measures electric and magnetic fields, radio waves, plasma waves, and density. Made the groundbreaking discovery of magnetic switchbacks — rapid S-shaped zig-zags in the solar magnetic field.",
  },
  {
    key: "sweap",
    num: "03",
    acronym: "SWEAP",
    position: [-0.32, 0.42, -0.78],
    nameUk: "Плазмовий комплекс сонячного вітру SWEAP",
    nameEn: "Solar Wind Electrons Alphas and Protons (SWEAP)",
    tagUk: "ПЛАЗМОВИЙ АНАЛІЗАТОР",
    tagEn: "SOLAR WIND PLASMA",
    contractor: "Univ. of Michigan & Smithsonian SAO",
    specsUk: "Чаша Фарадея (SPC) • 2 аналізатори SPAN • енергія 50 еВ – 100 кеВ",
    specsEn: "Solar Probe Cup (SPC) • 2 SPAN analyzers • energy 50 eV – 100 keV",
    descUk:
      "Містить унікальну чашу Фарадея SPC з вольфраму й сапфіру, яка визирає прямо в сонячний вітер без захисту щита при температурах понад 1000°C і безпосередньо зафіксувала перехід точки Альфвена.",
    descEn:
      "Features the unique tungsten-and-sapphire Solar Probe Cup (SPC), which peers directly into the supersonic solar wind past the heat shield at 1000°C+, officially detecting the Alfvén transition.",
  },
  {
    key: "wispr",
    num: "04",
    acronym: "WISPR",
    position: [-0.38, 0.12, -0.25],
    nameUk: "Ширококутний оптичний телескоп WISPR",
    nameEn: "Wide-field Imager for Solar PRobe (WISPR)",
    tagUk: "ОПТИЧНА КАМЕРА КОРОНИ",
    tagEn: "CORONAL OPTICAL TELESCOPE",
    contractor: "Naval Research Laboratory (NRL)",
    specsUk: "2 CMOS камери • поле 95° • діапазон 400–700 нм • 4.8 Вт",
    specsEn: "2 CMOS cameras • 95° FOV • 400–700 nm band • 4.8 W",
    descUk:
      "Єдиний оптичний телескоп зонда, захищений у тіні щита й спрямований убік. Отримує перші в історії 3D-зображення корональних викидів маси (CME), стримерів сонячного вітру та теплового випромінювання поверхні Венери.",
    descEn:
      "The sole optical telescope aboard, peering sideways from the shadow of the heat shield. Captured historic 3D images of coronal mass ejections, solar wind streamers, and Venus nightside thermal emission.",
  },
  {
    key: "isis",
    num: "05",
    acronym: "ISʘIS",
    position: [0.32, -0.22, 0.08],
    nameUk: "Комплекс енергійних сонячних частинок ISʘIS",
    nameEn: "Integrated Science Investigation of the Sun (ISʘIS)",
    tagUk: "СПЕКТРОМЕТР ЕНЕРГІЙНИХ ЧАСТИНОК",
    tagEn: "ENERGETIC PARTICLE SUITE",
    contractor: "Princeton University & SwRI",
    specsUk: "EPI-Lo + EPI-Hi • від 20 кеВ до 100 МеВ/нуклон • 16.5 кг",
    specsEn: "EPI-Lo + EPI-Hi • 20 keV to 100 MeV/nucleon • 16.5 kg",
    descUk:
      "Реєструє сонячні енергійні частинки високих енергій (SEP) під час сонячних спалахів і ударних хвиль від СМЕ, розкриваючи механізми їхнього прискорення безпосередньо біля джерела.",
    descEn:
      "Detects high-energy solar energetic particles (SEPs) accelerated by solar flares and CME shockwaves, unraveling particle acceleration mechanisms directly at the source.",
  },
  {
    key: "mag",
    num: "06",
    acronym: "MAG",
    position: [0.02, 0.02, 0.95],
    nameUk: "Ферозондовий та індукційний магнітометр на штанзі",
    nameEn: "Magnetometer Boom & Search-Coil",
    tagUk: "МАГНІТОМЕТРИЧНА ШТАНГА",
    tagEn: "MAGNETOMETER BOOM",
    contractor: "NASA Goddard Space Flight Center",
    specsUk: "3.5 м розгортана штанга • чутливість 0.01 нТл • до 140 000 нТл",
    specsEn: "3.5 m deployable boom • 0.01 nT sensitivity • up to 140,000 nT",
    descUk:
      "Штанга довжиною 3.5 метри виносить надчутливі магнітометри якомога далі від магнітних завад самого зонда, що дозволяє вловлювати найдрібніші коливання силових ліній магнітного поля Сонця.",
    descEn:
      "Extends 3.5 meters away from spacecraft electrical interference to capture minute fluctuations in the Sun's coronal magnetic field lines.",
  },
  {
    key: "arrays",
    num: "07",
    acronym: "ARRAYS",
    position: [0.78, -0.12, 0.12],
    nameUk: "Сонячні батареї з рідинним охолодженням",
    nameEn: "Liquid-Cooled Solar Array Wings",
    tagUk: "ЕНЕРГОЖИВЛЕННЯ ЗОНДА",
    tagEn: "PHOTOVOLTAIC & LIQUID COOLING",
    contractor: "Johns Hopkins APL",
    specsUk: "Водяне охолодження під тиском • складання під кут у тінь • 343 Вт",
    specsEn: "Pressurized water cooling • variable shadow retraction • 343 W",
    descUk:
      "У перигелії панелі майже повністю ховаються в тінь теплозахисного екрана, висуваючи лише невеликі кінчики елементів. Циркуляція води під тиском відводить надлишкове тепло до охолоджувальних радіаторів.",
    descEn:
      "During perihelion, the wings retract deep into the heat shield's shadow, exposing only small tips to sunlight while pressurized water carries excess heat to cooling radiators.",
  },
];

function Model({ onLoaded, selectedInstKey, onSelectInst, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL);

  const scene = useMemo(() => {
    const clone = cached.clone(true);
    // Remove detached lights or helper nodes exported at far offset [-40.7, 0, 0]
    const toRemove = [];
    clone.traverse((child) => {
      if (child.name && (child.name.startsWith("Hemi") || child.position.x < -10)) {
        toRemove.push(child);
      }
    });
    toRemove.forEach((c) => c.parent && c.parent.remove(c));

    // Calculate exact bounding box of actual spacecraft meshes
    const bounds = new THREE.Box3();
    clone.traverse((child) => {
      if (child.isMesh) {
        bounds.expandByObject(child);
      }
    });

    const sphere = bounds.getBoundingSphere(new THREE.Sphere());
    const centered = new THREE.Group();
    if (sphere.radius > 0) {
      centered.position.copy(sphere.center).negate();
    }
    centered.add(clone);

    const normalized = new THREE.Group();
    if (sphere.radius > 0) {
      normalized.scale.setScalar(1 / sphere.radius);
    }
    normalized.add(centered);
    return normalized;
  }, [cached]);

  const { camera } = useThree();
  const controlsRef = useRef(null);

  useEffect(() => {
    camera.position.set(2.4, 1.4, 2.4);
    camera.near = 0.01;
    camera.far = 100;
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
    onLoaded();
  }, [camera, onLoaded]);

  // Smoothly point towards selected instrument when selection changes
  useEffect(() => {
    if (selectedInstKey && controlsRef.current) {
      const targetInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);
      if (targetInst) {
        controlsRef.current.target.set(
          targetInst.position[0] * 0.45,
          targetInst.position[1] * 0.45,
          targetInst.position[2] * 0.45
        );
        controlsRef.current.update();
      }
    }
  }, [selectedInstKey]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

  return (
    <>
      <primitive object={scene} />

      {/* 3D HTML Pins / Labels */}
      {(showAllLabels ? INSTRUMENTS_3D : selectedInst ? [selectedInst] : []).map((inst) => {
        const isSelected = inst.key === selectedInstKey;
        return (
          <Html
            key={inst.key}
            position={inst.position}
            zIndexRange={[30, 0]}
            style={{ pointerEvents: "auto" }}
          >
            <div
              className={`iss3d-label ${isSelected ? "selected" : ""}`}
              style={{
                cursor: "pointer",
                pointerEvents: "auto",
                transform: isSelected
                  ? "translate(-50%, -140%) scale(1.12)"
                  : "translate(-50%, -140%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: isSelected
                  ? "rgba(10, 8, 18, 0.95)"
                  : "rgba(6, 8, 18, 0.8)",
                borderColor: isSelected
                  ? "var(--psp-accent, #FF7700)"
                  : "rgba(255, 119, 0, 0.35)",
                color: isSelected ? "#fff" : "var(--text-dim)",
                boxShadow: isSelected
                  ? "0 0 20px rgba(255, 119, 0, 0.6), 0 0 0 1px var(--psp-accent, #FF7700)"
                  : "0 4px 12px rgba(0, 0, 0, 0.5)",
                padding: "4px 9px",
                borderRadius: 8,
                transition: "all 0.2s ease",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectInst(inst.key);
              }}
            >
              {isSelected && (
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--psp-accent, #FF7700)",
                    boxShadow: "0 0 8px var(--psp-accent, #FF7700)",
                    display: "inline-block",
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: 10,
                  color: isSelected ? "var(--gold)" : "var(--psp-accent, #FF7700)",
                }}
              >
                {inst.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: isSelected ? 700 : 500,
                }}
              >
                {inst.acronym}
              </span>
            </div>
          </Html>
        );
      })}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={0.5}
        maxDistance={25}
      />
    </>
  );
}

export default function ParkerFullscreen3D({ onClose, initialInstrument = "tps" }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [loaded, setLoaded] = useState(false);
  const [selectedInstKey, setSelectedInstKey] = useState(initialInstrument);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [resetTick, setResetTick] = useState(0);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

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

  const handleSelect = (key) => {
    setSelectedInstKey(key);
  };

  return createPortal(
    <div
      className="iss3d-wrap"
      role="dialog"
      aria-modal="true"
      aria-label={isUk ? "Parker Solar Probe 3D" : "Parker Solar Probe 3D Explorer"}
    >
      <div className="iss3d-canvas-wrap">
        <Canvas
          key={resetTick}
          camera={{ fov: 42, position: [2.4, 1.4, 2.4] }}
          onPointerMissed={() => setSelectedInstKey(null)}
        >
          <color attach="background" args={["#04030a"]} />
          <ambientLight intensity={0.9} />
          <directionalLight position={[8, 12, 6]} intensity={2.4} color="#FFF2E0" />
          <directionalLight position={[-8, -4, -8]} intensity={0.6} color="#FF7700" />
          <directionalLight position={[0, -5, 2]} intensity={0.3} />
          <Stars radius={200} depth={80} count={4000} factor={3.5} saturation={0} fade speed={0.4} />
          <Suspense fallback={null}>
            <Model
              onLoaded={() => setLoaded(true)}
              selectedInstKey={selectedInstKey}
              onSelectInst={handleSelect}
              showAllLabels={showAllLabels}
            />
          </Suspense>
        </Canvas>
      </div>

      {!loaded && (
        <div className="iss3d-loading">
          <span className="tele3d-spinner" />
          <span>{isUk ? "ЗАВАНТАЖЕННЯ 3D МОДЕЛІ PARKER..." : "LOADING PARKER 3D MODEL..."}</span>
        </div>
      )}

      {/* Top HUD Bar */}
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
            <span>PARKER SOLAR PROBE · 3D</span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--psp-accent, #FF7700)",
                border: "1px solid rgba(255, 119, 0, 0.4)",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              NASA / JHU-APL
            </span>
          </div>
          <div className="iss3d-sub" style={{ marginTop: 4 }}>
            {isUk
              ? "Інтерактивний 360° огляд сонячного зонда та підсвічування наукових приладів"
              : "Interactive 360° solar probe inspection & instrument highlighting"}
          </div>
        </div>
        <button
          type="button"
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
            width: 330,
            background: "rgba(10, 8, 18, 0.92)",
            border: "1px solid rgba(255, 119, 0, 0.35)",
            boxShadow:
              "0 16px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 119, 0, 0.2)",
            backdropFilter: "blur(10px)",
          }}
        >
          <button
            type="button"
            className="iss3d-card-close"
            onClick={() => setSelectedInstKey(null)}
            aria-label={isUk ? "Сховати картку" : "Close card"}
          >
            ✕
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span
              className="iss3d-card-num"
              style={{
                borderColor: "var(--psp-accent, #FF7700)",
                color: "var(--psp-accent, #FF7700)",
              }}
            >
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
              color: "var(--psp-cyan)",
              marginBottom: 8,
            }}
          >
            {selectedInst.contractor}
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              color: "rgba(255, 255, 255, 0.85)",
              background: "rgba(255, 119, 0, 0.1)",
              border: "1px solid rgba(255, 119, 0, 0.25)",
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

      {/* Navigation Hint */}
      <div className="iss3d-hint">
        {isUk
          ? "Ліва кнопка миші: обертання • Коліщатко: наближення • Права кнопка: панорамування"
          : "Left Click: Rotate • Scroll: Zoom • Right Click: Pan view"}
      </div>

      {/* Bottom Controls Bar & Quick Instrument Switcher */}
      <div className="iss3d-controls">
        <button
          type="button"
          className="iss3d-btn"
          onClick={() => {
            setSelectedInstKey(null);
            setResetTick((n) => n + 1);
          }}
        >
          ↺ {isUk ? "Скинути ракурс" : "Reset Orbit"}
        </button>

        <button
          type="button"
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
              type="button"
              className={`iss3d-btn ${selectedInstKey === inst.key ? "on" : ""}`}
              style={{
                fontSize: 11,
                padding: "0 10px",
                height: 32,
                borderColor:
                  selectedInstKey === inst.key
                    ? "var(--psp-accent, #FF7700)"
                    : "rgba(255, 255, 255, 0.15)",
                color: selectedInstKey === inst.key ? "var(--psp-accent, #FF7700)" : "var(--text)",
              }}
              onClick={() => handleSelect(inst.key)}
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
