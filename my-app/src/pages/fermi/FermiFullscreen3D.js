import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import MissionDialog from "../../components/missions/MissionDialog";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { enhanceFermiModel } from "./fermiModelEnhancer";
import "../../styles/iss3d.css";

const MODEL_URL = "/fermi/models/fermi.glb";

const INSTRUMENTS_3D = [
  {
    key: "lat",
    num: "01",
    acronym: "LAT",
    position: [0.0, 0.32, 0.0],
    nameUk: "Телескоп великої площі (Large Area Telescope)",
    nameEn: "Large Area Telescope (LAT)",
    tagUk: "ГОЛОВНИЙ ГАММА-СПЕКТРОМЕТР ТА ТРЕКЕР",
    tagEn: "PRIMARY GAMMA-RAY TRACKER & CALORIMETER",
    contractor: "SLAC / Stanford / NASA GSFC / INFN / CEA",
    specsUk: "20 МеВ – >300 ГеВ • Поле зору 2.4 ср • 3000 кг • 650 Вт",
    specsEn: "20 MeV – >300 GeV • Field of View 2.4 sr • 3,000 kg • 650 W",
    descUk:
      "Флагманський інструмент обсерваторії. 16 вежових модулів із кремнієвими мікросмужковими трекерами та калориметром із 1536 кристалів йодиду цезію (CsI). Фіксує народження електрон-позитронних пар при проникненні високоенергетичних гамма-квантів, визначаючи їхній напрямок із субградусною точністю.",
    descEn:
      "The flagship pair-conversion telescope comprising a 4×4 array of tower modules. Each tower features silicon-strip tracking planes interleaved with tungsten converter foils, backed by an 8.6 radiation length CsI calorimeter. Detects high-energy photons by tracking electron-positron conversion showers.",
  },
  {
    key: "gbm_nai",
    num: "02",
    acronym: "GBM NaI",
    position: [0.22, 0.06, 0.16],
    nameUk: "Детектори гамма-спалахів на йодиді натрію (GBM NaI)",
    nameEn: "Gamma-ray Burst Monitor NaI Detectors",
    tagUk: "НЕДОСЯЖНИЙ МОНІТОР СПАЛАХІВ (8 КЕВ – 1 МЕВ)",
    tagEn: "WIDE-FIELD BURST MONITORS (8 KEV – 1 MEV)",
    contractor: "MPE Garching & NASA MSFC",
    specsUk: "12 детекторів NaI(Tl) • 8 кеВ – 1 МеВ • Огляд усього неба >8.5 ср",
    specsEn: "12 NaI(Tl) crystals • 8 keV – 1 MeV • >8.5 sr sky coverage",
    descUk:
      "12 сцинтиляційних кристалів йодиду натрію з фотоелектронними помножувачами, розміщених по периметру корпусу під різними кутами. Зіставляючи відносні швидкості рахунку фотонів у різних кристалах, система миттєво локалізує гамма-спалах на небесній сфері за частки секунди.",
    descEn:
      "Twelve sodium iodide scintillation detectors oriented in different directions around the spacecraft body. By analyzing the relative photon count rates across illuminated crystals, GBM computes real-time celestial coordinates for transient gamma-ray bursts within fractions of a second.",
  },
  {
    key: "gbm_bgo",
    num: "03",
    acronym: "GBM BGO",
    position: [-0.22, 0.06, -0.16],
    nameUk: "Детектори високих енергій на германаті вісмуту (GBM BGO)",
    nameEn: "Bismuth Germanate High-Energy Detectors (BGO)",
    tagUk: "ЕНЕРГЕТИЧНИЙ МІСТОК (200 КЕВ – 40 МЕВ)",
    tagEn: "HIGH-ENERGY BRIDGE (200 KEV – 40 MEV)",
    contractor: "Max Planck Institute for Extraterrestrial Physics (MPE)",
    specsUk: "2 сцинтилятори BGO (Ø12.7 см × 12.7 см) • 200 кеВ – 40 МеВ",
    specsEn: "2 BGO crystals (Ø12.7 cm × 12.7 cm) • 200 keV – 40 MeV",
    descUk:
      "Два масивні кристали Bi₄Ge₃O₁₂, встановлені на протилежних боках космічного апарата. Забезпечують безперервне перекриття спектрального діапазону між низькоенергетичними детекторами NaI та початком діапазону телескопа LAT (20 МеВ).",
    descEn:
      "Two dense bismuth germanate scintillation crystals positioned on opposite sides of the bus. They bridge the critical spectral gap between low-energy NaI detectors and the 20 MeV lower cutoff of the LAT, recording full burst spectra from keV to tens of MeV.",
  },
  {
    key: "arrays",
    num: "04",
    acronym: "ARRAYS",
    position: [0.0, 0.04, 0.68],
    nameUk: "Поворотні сонячні панелі GaAs",
    nameEn: "Articulated Gallium Arsenide Solar Arrays",
    tagUk: "СИСТЕМА ЕЛЕКТРОЖИВЛЕННЯ (3100 ВТ)",
    tagEn: "PRIMARY ORBITAL POWER (3,100 W)",
    contractor: "Spectrum Astro / General Dynamics",
    specsUk: "Потужність 3,100 Вт • Потрійний каскад GaAs • Розмах ~15 метрів",
    specsEn: "3,100 W capacity • Triple-junction GaAs • Wingspan ~15 m",
    descUk:
      "Два поворотні одноосьові сонячні крила з високоефективними потрійними фотоелементами GaAs. Розраховані на екстремальні циклічні навантаження низької навколоземної орбіти (16 витків, заходи в тінь Землі кожні 96 хвилин). Живлять бортові суперкомп'ютери та кріосистеми.",
    descEn:
      "Two single-axis articulating wings featuring triple-junction GaAs solar cells. Engineered to withstand relentless thermal cycling in LEO (entering Earth's shadow every 96 minutes). Generates 3,100 W to power LAT trigger electronics, radiators, and TDRSS transceivers.",
  },
  {
    key: "hga",
    num: "05",
    acronym: "HGA",
    position: [0.18, -0.22, -0.16],
    nameUk: "Антена Ku-діапазону зв'язку TDRSS",
    nameEn: "Ku-band Steerable TDRSS High-Gain Antenna",
    tagUk: "НАДШВИДКИЙ КАНАЛ СПОВІЩЕНЬ ПРО СПАЛАХИ",
    tagEn: "REAL-TIME SPACE-TO-SPACE BURST RELAY",
    contractor: "General Dynamics C4 Systems",
    specsUk: "Частота ~15 ГГц (Ku-Band) • 40 Мбіт/с • Зв'язок через TDRSS за 10–15 сек",
    specsEn: "Frequency ~15 GHz (Ku-Band) • 40 Mbps • Relay via TDRSS in 10–15 sec",
    descUk:
      "Поворотна параболічна антена для прямого зв'язку з геостаціонарними супутниками-ретрансляторами NASA TDRSS. Дозволяє скидати координати нових гамма-спалахів на Землю менш ніж за 15 секунд після вибуху, піднімаючи по тривозі наземні оптичні телескопи ESO VLT та Keck.",
    descEn:
      "Steerable parabolic dish communicating directly with NASA's geosynchronous TDRSS relay fleet. Enables autonomous real-time broadcast of GRB trigger alerts to the global astronomical community via GCN within 10–15 seconds of gamma detection.",
  },
  {
    key: "star_trackers",
    num: "06",
    acronym: "TRACKERS",
    position: [-0.18, -0.08, 0.18],
    nameUk: "Зоряні датчики суб-кутової орієнтації",
    nameEn: "Autonomous Stellar Reference Sensors",
    tagUk: "ВИСОКОТОЧНЕ АСТРОМЕТРИЧНЕ НАВЕДЕННЯ",
    tagEn: "HIGH-PRECISION ATTITUDE DETERMINATION",
    contractor: "Sodern / General Dynamics",
    specsUk: "Точність < 5 кутових секунд • Частота оновлення 10 Гц • Подвійне резервування",
    specsEn: "Accuracy < 5 arcseconds • 10 Hz update rate • Dual-redundant optical heads",
    descUk:
      "Два автономні цифрові зоряні датчики, що безперервно звіряють видимі зоряні поля з каталогом із мільйонів зір. Забезпечують точність визначення орієнтації апарата краще 5 кутових секунд, що критично важливо для прив'язки гамма-фотонів до конкретних чорних дір та пульсарів.",
    descEn:
      "Dual autonomous CCD star cameras matching instantaneous star fields against an onboard catalog. Delivers real-time spacecraft attitude determination better than 5 arcseconds, enabling millimeter-level reconstruction of gamma photon arrival vectors.",
  },
  {
    key: "bus",
    num: "07",
    acronym: "BUS",
    position: [0.0, -0.24, 0.0],
    nameUk: "Службовий модуль та комп'ютери BAE RAD750",
    nameEn: "General Dynamics Spacecraft Bus & Avionics",
    tagUk: "БОРТОВА ПЛАТФОРМА ТА СИСТЕМИ ЖИТТЄЗАБЕЗПЕЧЕННЯ",
    tagEn: "AVIONICS, HYDRAZINE PROPULSION & BUS",
    contractor: "General Dynamics Advanced Information Systems",
    specsUk: "Стартова маса 4303 кг • Гідразинові двигуни RCS • Комп'ютери BAE RAD750",
    specsEn: "Launch mass 4,303 kg • Hydrazine RCS thrusters • Dual BAE RAD750 CPUs",
    descUk:
      "Основний каркас космічного апарата. Вміщує баки з гідразином для корекцій орбіти та підтримки висоти 550 км, радіаційно стійкі бортові комп'ютери RAD750, маховики орієнтації для постійного режиму rocking-огляду неба та твердотільний накопичувач пам'яті на 128 Гб.",
    descEn:
      "The hexagonal core structure containing hydrazine propellant tanks for orbital maintenance at 550 km, dual radiation-hardened BAE RAD750 flight computers, reaction wheel assemblies for continuous rocking sky scans, and a 128 Gb solid-state data recorder.",
  },
];

// Ergonomic 3/4 isometric camera viewpoints for each instrument
const INSTRUMENT_CAMERAS = {
  lat: {
    cam: [2.1, 1.4, 2.1],
    target: [0.0, 0.12, 0.0],
  },
  gbm_nai: {
    cam: [2.3, 0.9, 1.7],
    target: [0.14, 0.05, 0.1],
  },
  gbm_bgo: {
    cam: [-2.3, 0.9, -1.7],
    target: [-0.14, 0.05, -0.1],
  },
  arrays: {
    cam: [2.0, 1.3, 2.5],
    target: [0.0, 0.04, 0.35],
  },
  hga: {
    cam: [1.9, -0.6, -1.9],
    target: [0.12, -0.18, -0.1],
  },
  star_trackers: {
    cam: [-2.1, 0.6, 1.9],
    target: [-0.12, -0.06, 0.12],
  },
  bus: {
    cam: [2.3, -0.7, 2.1],
    target: [0.0, -0.2, 0.0],
  },
};

function Model({ onLoaded, selectedInstKey, onSelectInst, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL, "/draco/");

  const scene = useMemo(() => {
    const clone = cached.clone(true);
    // Apply realistic NASA space PBR materials, solar cell maps, and UVs
    enhanceFermiModel(clone);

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

      {/* Futuristic targeting wireframe sphere on active instrument */}
      {activePosition && (
        <mesh position={activePosition}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial
            color="#C084FC"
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
                transform: "translate(-50%, -50%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                background: isSelected
                  ? "rgba(10, 12, 26, 0.95)"
                  : "rgba(6, 8, 18, 0.85)",
                border: isSelected
                  ? "1px solid var(--fermi-accent, #C084FC)"
                  : "1px solid rgba(192, 132, 252, 0.4)",
                color: isSelected ? "#fff" : "#cbd5e1",
                boxShadow: isSelected
                  ? "0 0 14px rgba(192, 132, 252, 0.75)"
                  : "0 2px 8px rgba(0, 0, 0, 0.6)",
                padding: "3px 8px",
                borderRadius: 6,
                fontSize: 10,
                lineHeight: 1.2,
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
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "var(--fermi-accent, #C084FC)",
                    display: "inline-block",
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: 10,
                  color: isSelected ? "#F3E8FF" : "var(--fermi-accent, #C084FC)",
                }}
              >
                {inst.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  fontWeight: 600,
                  color: isSelected ? "#fff" : "#cbd5e1",
                }}
              >
                {inst.acronym}
              </span>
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

  // Reset to default comfortable 3/4 isometric viewpoint
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      camera.position.set(3.2, 1.8, 3.2);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetTick, camera]);

  // Focus on instrument with smooth easing and proper 3/4 isometric framing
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

export default function FermiFullscreen3D({ initialInstrument = "lat", onClose }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedInstKey, setSelectedInstKey] = useState(initialInstrument);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    setSelectedInstKey(initialInstrument || "lat");
  }, [initialInstrument]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

  const handleSelect = (key) => {
    setSelectedInstKey(key);
  };

  return (
    <MissionDialog
      className="iss3d-wrap mission-model-fullscreen"
      onClose={onClose}
      aria-label={isUk ? "Fermi 3D Explorer" : "Fermi 3D Explorer"}
    >
      <div className="iss3d-canvas-wrap">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          key={resetTick}
          gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 }}
          camera={{ fov: 42, position: [3.2, 1.8, 3.2] }}
          onPointerMissed={() => setSelectedInstKey(null)}
        >
          <color attach="background" args={["#060714"]} />
          {/* Omni-directional balanced illumination to reveal rich PBR surfaces */}
          <ambientLight intensity={1.1} color="#ffffff" />
          <directionalLight position={[10, 14, 10]} intensity={2.8} color="#ffffff" />
          <directionalLight position={[-10, 8, -10]} intensity={1.6} color="#93c5fd" />
          <directionalLight position={[0, -10, 0]} intensity={1.0} color="#cbd5e1" />
          <directionalLight position={[-10, 0, 10]} intensity={1.4} color="#fef08a" />
          <directionalLight position={[10, 0, -10]} intensity={1.4} color="#c084fc" />
          <Environment resolution={128}>
            <Lightformer intensity={3} position={[0, 5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[10, 10, 1]} />
            <Lightformer intensity={2} position={[5, 0, 5]} rotation={[0, -Math.PI / 4, 0]} scale={[8, 8, 1]} />
            <Lightformer intensity={1.5} position={[-5, 1, -5]} rotation={[0, Math.PI * 3 / 4, 0]} scale={[6, 6, 1]} />
          </Environment>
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
          <span>{isUk ? "ЗАВАНТАЖЕННЯ 3D МОДЕЛІ FERMI..." : "LOADING FERMI 3D MODEL..."}</span>
        </div>
      )}

      {/* Top HUD Bar with Centered SVG Close Button */}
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
                background: "var(--fermi-accent, #C084FC)",
                boxShadow: "0 0 10px var(--fermi-accent, #C084FC)",
              }}
            />
            <span>FERMI SPACE TELESCOPE · 3D</span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--fermi-accent, #C084FC)",
                border: "1px solid rgba(192, 132, 252, 0.4)",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              NASA GSFC / SLAC
            </span>
          </div>
          <div
            className="iss3d-sub"
            style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 4 }}
          >
            {isUk
              ? "Інтерактивний 360° огляд гамма-обсерваторії та підсвічування наукових приладів"
              : "Interactive 360° inspection of Fermi instruments, trackers & bus anatomy"}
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
            background: "rgba(10, 12, 26, 0.92)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(192, 132, 252, 0.35)",
            borderRadius: 14,
            padding: "20px 22px",
            color: "#fff",
            zIndex: 10,
            boxShadow: "0 12px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(139, 92, 246, 0.15)",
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
                background: "rgba(139, 92, 246, 0.2)",
                color: "var(--fermi-accent, #C084FC)",
                border: "1px solid rgba(192, 132, 252, 0.4)",
                fontWeight: 700,
              }}
            >
              {`${selectedInst.num} // ${selectedInst.acronym}`}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--teal, #06B6D4)",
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
              color: "#a78bfa",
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
              borderLeft: "3px solid var(--fermi-accent, #C084FC)",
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
          background: "rgba(10, 12, 26, 0.85)",
          backdropFilter: "blur(12px)",
          padding: "6px 12px",
          borderRadius: 24,
          border: "1px solid rgba(192, 132, 252, 0.25)",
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
            background: showAllLabels ? "rgba(139, 92, 246, 0.25)" : "rgba(255,255,255,0.06)",
            border: showAllLabels
              ? "1px solid rgba(192, 132, 252, 0.5)"
              : "1px solid rgba(255,255,255,0.1)",
            color: showAllLabels ? "#C084FC" : "#fff",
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
                  ? "var(--fermi-accent, #C084FC)"
                  : "rgba(255,255,255,0.05)",
              color: selectedInstKey === inst.key ? "#060714" : "#cbd5e1",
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

useGLTF.preload(MODEL_URL, "/draco/");
