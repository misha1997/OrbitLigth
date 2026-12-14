import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import MissionDialog from "../../components/missions/MissionDialog";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import { enhanceEuclidModel } from "./euclidModelEnhancer";
import "../../styles/iss3d.css";

const MODEL_URL = "/euclid/models/euclid.glb";

const INSTRUMENTS_3D = [
  {
    key: "telescope",
    num: "01",
    acronym: "KORSCH SiC",
    position: [0.0, 0.35, 0.0],
    nameUk: "1.2-м Телескоп Корша з Карбіду Кремнію (SiC)",
    nameEn: "1.2m Korsch Silicon Carbide (SiC) Telescope",
    tagUk: "ГОЛОВНА НАДСТАБІЛЬНА ОПТИЧНА СИСТЕМА",
    tagEn: "PRIMARY ULTRA-STABLE OPTICAL ASSEMBLY",
    contractor: "Airbus Defence & Space (Toulouse)",
    specsUk: "Апертура 1.20 м • f/20.4 • Фокусна відстань 24.5 м • Поле 0.53 deg²",
    specsEn: "1.20m aperture • f/20.4 • Effective focal length 24.5m • 0.53 deg² FOV",
    descUk:
      "Оптична тридзеркальна анастигматична система (TMA) Корша. Усі дзеркала M1, M2, M3 та опорна конструкція виготовлені із суцільного спіченого карбіду кремнію (SiC). Забезпечує diffraction-limited чіткість і нульове теплове розширення при пасивних кріогенних температурах космосу (-140 °C).",
    descEn:
      "Three-mirror anastigmat (TMA) Korsch telescope manufactured entirely from sintered silicon carbide (SiC). Delivers diffraction-limited imagery across an expansive 0.53 deg² field of view with extraordinary thermal stability at cryogenic -140 °C.",
  },
  {
    key: "vis",
    num: "02",
    acronym: "VIS",
    position: [0.18, 0.12, 0.22],
    nameUk: "Оптична Камера 609 Мегапікселів (VIS)",
    nameEn: "Visible Imager (VIS — 609 Megapixels)",
    tagUk: "ГІГАНТСЬКИЙ ОПТИЧНИЙ ДЕТЕКТОР (550–900 НМ)",
    tagEn: "GIGAPIXEL OPTICAL FOCAL PLANE (550–900 NM)",
    contractor: "Mullard Space Science Laboratory (MSSL / UCL) & CEA",
    specsUk: "36 ПЗЗ Teledyne e2v CCD273-84 • 0.1\" / піксель • -120 °C • 24.5 mag",
    specsEn: "36 Teledyne e2v CCD273-84 • 0.1 arcsec/px • -120 °C • 24.5 mag limit",
    descUk:
      "Одна з найбільших цифрових камер, коли-небудь запущених у космос: матриця з 36 високочутливих ПЗЗ-чипів формує 609 мегапікселів. Вимірює мізерні систематичні спотворення форми (космічний зсув) 1.5 мільярда далеких галактик для побудови 3D-томографії темної матерії.",
    descEn:
      "One of the largest digital cameras ever flown in space, comprising 36 4k×4k CCDs generating 609 Megapixels. Measures the sub-pixel cosmic shear distortion of 1.5 billion distant galaxies to reconstruct the 3D cosmic web of dark matter.",
  },
  {
    key: "nisp",
    num: "03",
    acronym: "NISP",
    position: [-0.18, 0.12, 0.22],
    nameUk: "Інфрачервоний Спектрофотометр (NISP)",
    nameEn: "Near-Infrared Spectrometer & Photometer (NISP)",
    tagUk: "КРІОГЕННИЙ ІЧ-СПЕКТРОМЕТР (920–2000 НМ)",
    tagEn: "CRYOGENIC NIR SPECTROPHOTOMETER (920–2000 NM)",
    contractor: "Laboratoire d'Astrophysique de Marseille (LAM) & NASA JPL",
    specsUk: "16 Teledyne H2RG (65 MP) • 93 Кельвіна (-180 °C) • Фільтри Y, J, H • R~250",
    specsEn: "16 Teledyne H2RG (65 MP) • 93 Kelvin (-180 °C) • Y, J, H filters • R~250",
    descUk:
      "Кріогенний інструмент із 16 матрицями Teledyne HAWAII-2RG. Здійснює широкосмугову фотометрію у смугах Y, J, H та безщілинну спектроскопію за допомогою 4 грізмів, вимірюючи точні спектроскопічні червоні зсуви 35 мільйонів галактик для вивчення прискореного розширення Всесвіту (BAO).",
    descEn:
      "Cryogenic near-infrared instrument combining 16 Teledyne HAWAII-2RG detectors cooled to 93 K. Features Y, J, H broadband filters and slitless grisms to measure spectroscopic redshifts of 35 million galaxies for Baryon Acoustic Oscillations (BAO).",
  },
  {
    key: "svm",
    num: "04",
    acronym: "SVM & SHIELD",
    position: [0.0, -0.38, 0.0],
    nameUk: "Сервісний Модуль (SVM) та Сонцезахисний Екран",
    nameEn: "Service Module (SVM) & Thermal Sunshield",
    tagUk: "СЛУЖБОВА ПЛАТФОРМА ТА ЗВ'ЯЗОК K-BAND",
    tagEn: "SPACECRAFT BUS, SUNSHIELD & K-BAND TELEMETRY",
    contractor: "Thales Alenia Space (Italy) & SENER",
    specsUk: "Маса 2 160 кг • Батарея GaAs 2 430 Вт • Азотні мікрорушії < 25 mas • K-Band 75 Мбіт/с",
    specsEn: "Mass 2,160 kg • GaAs array 2,430 W • Cold gas micro-thrusters < 25 mas • K-Band 75 Mbps",
    descUk:
      "Основа космічного апарата. Вміщує сонцезахисний екран, що захищає телескоп від Сонця і Землі, сонячні батареї GaAs, систему орієнтації на холодному газі (азоті) без вібрацій маховиків та високошвидкісну K-band антену (26 ГГц), яка скидає 850 Гбіт стиснутих 609-Мп кадрів щодня на станції ESTRACK.",
    descEn:
      "Spacecraft bus housing the multi-layer sunshield, triple-junction GaAs solar arrays, cold-gas nitrogen micro-thrusters for jitter-free pointing (<25 mas), and a high-rate 26 GHz K-band transmitter downlinking ~850 Gbit daily to ESA ESTRACK 35m stations.",
  },
];

// Calibrated 3/4 isometric camera viewpoints
const INSTRUMENT_CAMERAS = {
  telescope: {
    cam: [2.0, 1.4, 2.0],
    target: [0.0, 0.25, 0.0],
  },
  vis: {
    cam: [2.1, 0.8, 1.7],
    target: [0.12, 0.1, 0.14],
  },
  nisp: {
    cam: [-2.1, 0.8, 1.7],
    target: [-0.12, 0.1, 0.14],
  },
  svm: {
    cam: [2.2, -0.6, 2.0],
    target: [0.0, -0.3, 0.0],
  },
};

function Model({ onLoaded, selectedInstKey, onSelectInst, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL);

  const scene = useMemo(() => {
    const clone = cached.clone(true);
    // Apply realistic space PBR materials, solar cell maps, and UVs
    enhanceEuclidModel(clone);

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

  useEffect(() => {
    if (onLoaded) onLoaded();
  }, [onLoaded]);

  const activePosition = useMemo(() => {
    const it = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);
    return it ? it.position : null;
  }, [selectedInstKey]);

  return (
    <group position={[0, 0, 0]}>
      <primitive object={scene} />

      {/* Holographic targeting wireframe sphere on selected subsystem */}
      {activePosition && (
        <mesh position={activePosition}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial
            color="#818CF8"
            transparent
            opacity={0.45}
            wireframe
          />
        </mesh>
      )}

      {INSTRUMENTS_3D.map((inst) => {
        const isSelected = selectedInstKey === inst.key;
        if (!showAllLabels && !isSelected) return null;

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
                  ? "translate(-50%, -50%) scale(1.1)"
                  : "translate(-50%, -50%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: isSelected
                  ? "rgba(10, 15, 30, 0.95)"
                  : "rgba(6, 10, 24, 0.85)",
                borderColor: isSelected
                  ? "var(--ecl-accent, #6366F1)"
                  : "rgba(99, 102, 241, 0.4)",
                color: isSelected ? "#fff" : "#cbd5e1",
                boxShadow: isSelected
                  ? "0 0 16px rgba(99, 102, 241, 0.75), 0 0 0 1px var(--ecl-accent, #6366F1)"
                  : "0 4px 12px rgba(0, 0, 0, 0.6)",
                padding: "4px 8px",
                borderRadius: 7,
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                userSelect: "none",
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
                    background: "var(--ecl-accent, #6366F1)",
                    boxShadow: "0 0 8px var(--ecl-accent, #6366F1)",
                    display: "inline-block",
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: 10,
                  color: isSelected ? "#F3E8FF" : "var(--ecl-accent, #818CF8)",
                }}
              >
                {inst.num}
              </span>
              {isSelected && (
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  {inst.acronym}
                </span>
              )}
            </div>
          </Html>
        );
      })}
    </group>
  );
}

function CameraRig({ selectedInstKey, resetTick }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      camera.position.set(2.8, 1.8, 2.8);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetTick, camera]);

  useEffect(() => {
    if (!selectedInstKey || !controlsRef.current) return;

    let targetCamPos;
    let targetLook;

    if (INSTRUMENT_CAMERAS[selectedInstKey]) {
      const cfg = INSTRUMENT_CAMERAS[selectedInstKey];
      targetCamPos = new THREE.Vector3(...cfg.cam);
      targetLook = new THREE.Vector3(...cfg.target);
    } else {
      const it = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);
      if (!it) return;
      const [tx, ty, tz] = it.position;
      const isoX = tx !== 0 ? Math.sign(tx) * 1.8 : 2.0;
      const isoZ = tz !== 0 ? Math.sign(tz) * 1.8 : 2.0;
      targetCamPos = new THREE.Vector3(tx + isoX, Math.max(ty, 0) + 1.2, tz + isoZ);
      targetLook = new THREE.Vector3(tx * 0.3, ty * 0.3, tz * 0.3);
    }

    let progress = 0;
    const startCam = camera.position.clone();
    const startTar = controlsRef.current.target.clone();

    const animId = setInterval(() => {
      progress += 0.05;
      if (progress >= 1) {
        camera.position.copy(targetCamPos);
        if (controlsRef.current) {
          controlsRef.current.target.copy(targetLook);
          controlsRef.current.update();
        }
        clearInterval(animId);
      } else {
        const ease = 0.5 - 0.5 * Math.cos(Math.PI * progress);
        camera.position.lerpVectors(startCam, targetCamPos, ease);
        if (controlsRef.current) {
          controlsRef.current.target.lerpVectors(startTar, targetLook, ease);
          controlsRef.current.update();
        }
      }
    }, 16);

    return () => clearInterval(animId);
  }, [selectedInstKey, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan
      enableZoom
      enableRotate
      minDistance={1.2}
      maxDistance={10.0}
      dampingFactor={0.08}
    />
  );
}

export default function EuclidFullscreen3D({ initialInstrument = "telescope", onClose }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedInstKey, setSelectedInstKey] = useState(initialInstrument);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    setSelectedInstKey(initialInstrument || "telescope");
  }, [initialInstrument]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

  const handleSelect = (key) => {
    setSelectedInstKey(key);
  };

  return (
    <MissionDialog
      className="iss3d-wrap mission-model-fullscreen"
      onClose={onClose}
      aria-label={isUk ? "Euclid 3D Explorer" : "Euclid 3D Explorer"}
    >
      <div className="iss3d-canvas-wrap">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          key={resetTick}
          gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 }}
          camera={{ fov: 42, position: [2.8, 1.8, 2.8] }}
          onPointerMissed={() => setSelectedInstKey(null)}
        >
          <color attach="background" args={["#030712"]} />
          <ambientLight intensity={0.9} color="#ffffff" />
          <directionalLight position={[10, 14, 10]} intensity={2.6} color="#ffffff" />
          <directionalLight position={[-10, 8, -10]} intensity={1.5} color="#c7d2fe" />
          <directionalLight position={[0, -10, 0]} intensity={0.9} color="#94a3b8" />
          <directionalLight position={[-10, 0, 10]} intensity={1.2} color="#fef08a" />
          <directionalLight position={[10, 0, -10]} intensity={1.2} color="#818cf8" />
          <Stars radius={200} depth={80} count={3500} factor={3.5} saturation={0} fade speed={0.4} />
          <Suspense fallback={null}>
            <Model
              onLoaded={() => setLoaded(true)}
              selectedInstKey={selectedInstKey}
              onSelectInst={handleSelect}
              showAllLabels={showAllLabels}
            />
          </Suspense>
          <CameraRig selectedInstKey={selectedInstKey} resetTick={resetTick} />
        </Canvas>
      </div>

      {!loaded && (
        <div className="iss3d-loading">
          <span className="tele3d-spinner" />
          <span>{isUk ? "ЗАВАНТАЖЕННЯ 3D МОДЕЛІ EUCLID..." : "LOADING EUCLID 3D MODEL..."}</span>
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
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--ecl-accent, #6366F1)",
                boxShadow: "0 0 10px var(--ecl-accent, #6366F1)",
              }}
            />
            <span>EUCLID SPACE TELESCOPE · 3D</span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--ecl-accent, #818CF8)",
                border: "1px solid rgba(99, 102, 241, 0.4)",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              ESA / EUCLID CONSORTIUM / NASA
            </span>
          </div>
          <div
            className="iss3d-sub"
            style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 4 }}
          >
            {isUk
              ? "Інтерактивний 360° огляд телескопа Корша, камер VIS/NISP та сонцезахисного екрана"
              : "Interactive 360° inspection of Euclid SiC optics, VIS, NISP and sunshield anatomy"}
          </div>
        </div>

        <button
          type="button"
          className="iss3d-btn iss3d-btn-close"
          onClick={onClose}
          aria-label={isUk ? "Закрити" : "Close"}
          style={{ width: 36, height: 36, padding: 0 }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "auto" }}>
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Selected Instrument Detail Panel (Sidebar) */}
      {selectedInst && (
        <div
          className="iss3d-inst-card"
          style={{
            position: "absolute",
            top: 75,
            right: 20,
            maxWidth: 390,
            background: "rgba(10, 15, 30, 0.92)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(99, 102, 241, 0.35)",
            borderRadius: 14,
            padding: "20px 22px",
            color: "#fff",
            zIndex: 10,
            boxShadow: "0 12px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(99, 102, 241, 0.15)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                padding: "3px 8px",
                borderRadius: 4,
                background: "rgba(99, 102, 241, 0.2)",
                color: "var(--ecl-accent, #818CF8)",
                border: "1px solid rgba(99, 102, 241, 0.4)",
                fontWeight: 700,
              }}
            >
              {`${selectedInst.num} // ${selectedInst.acronym}`}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--ecl-cyan, #38BDF8)",
                letterSpacing: 0.5,
              }}
            >
              {isUk ? selectedInst.tagUk : selectedInst.tagEn}
            </span>
            <button
              type="button"
              onClick={() => setSelectedInstKey(null)}
              style={{
                background: "transparent",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                fontSize: 18,
                lineHeight: 1,
                padding: "2px 6px",
              }}
              title={isUk ? "Закрити картку" : "Close card"}
            >
              ×
            </button>
          </div>

          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              lineHeight: 1.35,
              margin: "0 0 6px 0",
              color: "#fff",
            }}
          >
            {isUk ? selectedInst.nameUk : selectedInst.nameEn}
          </h3>

          <div
            style={{
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              color: "#818cf8",
              marginBottom: 12,
            }}
          >
            {selectedInst.contractor}
          </div>

          <div
            style={{
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              color: "#cbd5e1",
              background: "rgba(255,255,255,0.04)",
              padding: "6px 10px",
              borderRadius: 6,
              marginBottom: 12,
              borderLeft: "3px solid var(--ecl-accent, #6366F1)",
            }}
          >
            {isUk ? selectedInst.specsUk : selectedInst.specsEn}
          </div>

          <p
            style={{
              fontSize: 13,
              lineHeight: 1.6,
              color: "#e2e8f0",
              margin: 0,
            }}
          >
            {isUk ? selectedInst.descUk : selectedInst.descEn}
          </p>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div
        className="iss3d-bottom-bar"
        style={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
          zIndex: 10,
          background: "rgba(10, 15, 30, 0.85)",
          backdropFilter: "blur(12px)",
          padding: "6px 12px",
          borderRadius: 24,
          border: "1px solid rgba(99, 102, 241, 0.25)",
        }}
      >
        <button
          type="button"
          onClick={() => setResetTick((t) => t + 1)}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            padding: "5px 12px",
            borderRadius: 16,
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
          }}
        >
          ↺ {isUk ? "Скинути ракурс" : "Reset View"}
        </button>

        <button
          type="button"
          onClick={() => setShowAllLabels((v) => !v)}
          style={{
            background: showAllLabels ? "rgba(99, 102, 241, 0.25)" : "rgba(255,255,255,0.06)",
            border: showAllLabels
              ? "1px solid rgba(99, 102, 241, 0.5)"
              : "1px solid rgba(255,255,255,0.1)",
            color: showAllLabels ? "#818CF8" : "#fff",
            padding: "5px 12px",
            borderRadius: 16,
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
          }}
        >
          🏷️ {showAllLabels ? (isUk ? "Сховати мітки" : "Hide Labels") : (isUk ? "Показати мітки" : "Show Labels")}
        </button>

        {INSTRUMENTS_3D.map((inst) => (
          <button
            key={inst.key}
            type="button"
            onClick={() => handleSelect(inst.key)}
            style={{
              background:
                selectedInstKey === inst.key
                  ? "var(--ecl-accent, #6366F1)"
                  : "rgba(255,255,255,0.05)",
              color: selectedInstKey === inst.key ? "#ffffff" : "#cbd5e1",
              border: "none",
              padding: "5px 10px",
              borderRadius: 14,
              fontSize: 11,
              fontWeight: selectedInstKey === inst.key ? 700 : 500,
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
            }}
          >
            {inst.num} {inst.acronym}
          </button>
        ))}
      </div>
    </MissionDialog>
  );
}

useGLTF.preload(MODEL_URL);
