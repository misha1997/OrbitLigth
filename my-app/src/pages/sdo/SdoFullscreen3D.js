import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import MissionDialog from "../../components/missions/MissionDialog";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/sdo/models/sdo.glb";

const INSTRUMENTS_3D = [
  {
    key: "aia",
    num: "01",
    acronym: "AIA",
    position: [0.08, 0.12, 0.44],
    nameUk: "Комплекс 4 телескопів екстремального УФ (AIA)",
    nameEn: "Atmospheric Imaging Assembly (AIA)",
    tagUk: "4-ТЕЛЕСКОПНИЙ 4K МАСИВ",
    tagEn: "4-TELESCOPE 4K ARRAY",
    contractor: "Lockheed Martin LMSAL",
    specsUk: "4 телескопи • 10 довжин хвиль • 4096×4096 • 115 кг • 120 Вт",
    specsEn: "4 telescopes • 10 bands • 4096×4096 • 115 kg • 120 W",
    descUk:
      "Чотири co-aligned телескопи Річі-Кретьєна. Синхронно знімають повний диск Сонця у 10 довжинах хвиль кожні 12 секунд за температур від 20 000 до 20 000 000 K.",
    descEn:
      "Four co-aligned normal-incidence Cassegrain telescopes recording full-disk solar EUV images across 10 temperature bands every 12 seconds in 4K.",
  },
  {
    key: "hmi",
    num: "02",
    acronym: "HMI",
    position: [-0.08, 0.12, 0.44],
    nameUk: "Прилад геліосейсмології та векторних магнітограм (HMI)",
    nameEn: "Helioseismic and Magnetic Imager (HMI)",
    tagUk: "ГЕЛІОСЕЙСМОЛОГ ТА МАГНІТОГРАФ",
    tagEn: "HELIOSEISMIC & VECTOR MAGNETOGRAPH",
    contractor: "Stanford University & Lockheed Martin",
    specsUk: "Лінія Fe I 6173 Å • Векторне поле ±5G • 73 кг • 95 Вт",
    specsEn: "Fe I 6173 Å line • Vector field ±5G • 73 kg • 95 W",
    descUk:
      "Телескоп діаметром 14 см з фільтрами Ліо. Вимірює зсуви Доплера та векторне магнітне поле, складаючи карти зворотного боку Сонця методом сейсмічної голографії.",
    descEn:
      "Precision 14 cm telescope measuring photospheric Doppler velocities and vector magnetic fields, reconstructing sunspots on the Sun's far side.",
  },
  {
    key: "eve",
    num: "03",
    acronym: "EVE",
    position: [0.0, -0.12, 0.42],
    nameUk: "Спектрофотометр мінливості екстремального УФ (EVE)",
    nameEn: "Extreme Ultraviolet Variability Experiment (EVE)",
    tagUk: "ЕКСТРЕМАЛЬНИЙ УФ СПЕКТРОМЕТР",
    tagEn: "EXTREME UV SPECTROMETER",
    contractor: "LASP University of Colorado Boulder",
    specsUk: "Діапазон 1–105 нм • Спектральна роздільність 0.1 нм • 59 кг",
    specsEn: "1–105 nm range • 0.1 nm spectral resolution • 59 kg",
    descUk:
      "Вимірює абсолютний спектральний потік випромінювання сонячної корони кожні 10 секунд для вивчення впливу сонячної активності на верхні шари іоносфери Землі.",
    descEn:
      "Measures total EUV irradiance variations with 10-second cadence to quantify solar driver effects on Earth's thermosphere and ionosphere.",
  },
  {
    key: "arrays",
    num: "04",
    acronym: "ARRAYS",
    position: [0.55, 0.0, -0.10],
    nameUk: "Двоклинові сонячні панелі GaAs",
    nameEn: "Deployable GaAs Solar Wings",
    tagUk: "ЕНЕРГОЖИВЛЕННЯ ОБСЕРВАТОРІЇ",
    tagEn: "SOLAR POWER GENERATION",
    contractor: "NASA Goddard Space Flight Center",
    specsUk: "Потужність 1450 Вт • Арсенід галію • Розмах крил 6.25 м",
    specsEn: "1,450 W capacity • Gallium Arsenide • 6.25 m wingspan",
    descUk:
      "Два крила з фотоелементів потрійного переходу на основі GaAs. Забезпечують безперервне живлення 1450 Вт для всіх 4 телескопів та радіокомплексу зв'язку.",
    descEn:
      "Dual triple-junction GaAs solar array wings generating 1,450 Watts of continuous power for instruments and Ka-band downlink transmitters.",
  },
  {
    key: "hga",
    num: "05",
    acronym: "HGA",
    position: [0.0, 0.60, 0.04],
    nameUk: "Високошвидкісні антени Ka-діапазону (130 Мбіт/с)",
    nameEn: "Dual Ka-Band High Gain Dish Antennas",
    tagUk: "МІКРОХВИЛЬОВИЙ ТЕЛЕМЕТРИЧНИЙ ЛІНК",
    tagEn: "MICROWAVE DOWNLINK TELEMETRY",
    contractor: "NASA GSFC / White Sands Complex",
    specsUk: "Частота 26 ГГц • Швидкість 130 Мбіт/с • Діаметр Ø 0.75 м",
    specsEn: "26 GHz frequency • 130 Mbps throughput • Ø 0.75 m dishes",
    descUk:
      "Дві повноповоротні параболічні антени, що безперервно стежать за станцією White Sands у Нью-Мексико, передаючи 1.5 терабайта сирих 4K-зображень щодоби.",
    descEn:
      "Twin steerable parabolic dish antennas locked on NASA's White Sands Ground Station in New Mexico, sustaining continuous 130 Mbps transmission.",
  },
  {
    key: "guidance",
    num: "06",
    acronym: "GUIDANCE",
    position: [0.0, 0.02, 0.45],
    nameUk: "Система суб-кутової стабілізації та телескопи наведення",
    nameEn: "Fine Guidance Telescopes & Reaction Wheels",
    tagUk: "ОПТИЧНА СТАБІЛІЗАЦІЯ <0.1″",
    tagEn: "OPTICAL STABILIZATION <0.1″",
    contractor: "NASA Goddard Space Flight Center",
    specsUk: "Частота 100 Гц • П'єзоактуатори вторинних дзеркал • 4 маховики",
    specsEn: "100 Hz servo loop • Secondary mirror piezo actuators • 4 reaction wheels",
    descUk:
      "Чотири телескопи наведення відстежують край диска Сонця на 100 Гц, керуючи п'єзоелектричними приводами вторинних дзеркал для компенсації вібрацій апарата до <0.1″.",
    descEn:
      "Guide telescopes track the solar limb at 100 Hz, commanding piezo actuators on secondary mirrors to eliminate jitter down to sub-0.1 arcsecond.",
  },
  {
    key: "bus",
    num: "07",
    acronym: "BUS",
    position: [0.0, 0.0, -0.28],
    nameUk: "Службовий модуль та комп'ютер RAD750",
    nameEn: "GSFC Modular Spacecraft Bus & Avionics",
    tagUk: "БОРТОВА ПЛАТФОРМА ТА КОРПУС",
    tagEn: "AVIONICS & CORE BUS",
    contractor: "NASA Goddard Space Flight Center",
    specsUk: "Суха маса 1,700 кг • Паливо 1,400 кг • Процесор RAD750 133 МГц",
    specsEn: "Dry mass 1,700 kg • Propellant 1,400 kg • RAD750 133 MHz CPU",
    descUk:
      "Восьмикутний каркас із золотою теплоізоляцією MLI, радіаційно стійким комп'ютером RAD750 та 1400 кг палива для утримання геосинхронної станції до 2030+ року.",
    descEn:
      "Octagonal MLI gold-insulated bus housing radiation-hardened RAD750 flight computers and bipropellant thrusters ensuring station keeping through 2030+.",
  },
];

function Model({ onLoaded, selectedInstKey, onSelectInst, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL);

  const scene = useMemo(() => {
    const clone = cached.clone(true);
    const bounds = new THREE.Box3();
    clone.traverse((child) => {
      if (child.isMesh) {
        bounds.expandByObject(child);
        if (child.material) {
          child.castShadow = true;
          child.receiveShadow = true;
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            m.roughness = 0.32;
            m.metalness = Math.min(m.metalness || 0.4, 0.75);
          });
        }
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

      {activePosition && (
        <mesh position={activePosition}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial
            color="#F59E0B"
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
                  ? "translate(-50%, -50%) scale(1.12)"
                  : "translate(-50%, -50%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: isSelected
                  ? "rgba(10, 12, 26, 0.95)"
                  : "rgba(6, 8, 18, 0.85)",
                borderColor: isSelected
                  ? "var(--sdo-accent, #F59E0B)"
                  : "rgba(245, 158, 11, 0.4)",
                color: isSelected ? "#fff" : "#cbd5e1",
                boxShadow: isSelected
                  ? "0 0 20px rgba(245, 158, 11, 0.65), 0 0 0 1px var(--sdo-accent, #F59E0B)"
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
                    background: "var(--sdo-accent, #F59E0B)",
                    boxShadow: "0 0 8px var(--sdo-accent, #F59E0B)",
                    display: "inline-block",
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: 10,
                  color: isSelected ? "var(--sdo-solar, #FF8A00)" : "var(--sdo-accent, #F59E0B)",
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
    </group>
  );
}

function CameraRig({ selectedInstKey, resetTick }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      camera.position.set(2.4, 1.6, 2.4);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetTick, camera]);

  useEffect(() => {
    if (!selectedInstKey) return;
    const it = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);
    if (!it) return;

    const [tx, ty, tz] = it.position;
    const dir = new THREE.Vector3(tx, ty, tz).normalize();
    if (dir.lengthSq() < 0.001) dir.set(1, 0.7, 1).normalize();

    const targetPos = new THREE.Vector3(
      tx + dir.x * 1.65,
      ty + dir.y * 1.65 + 0.35,
      tz + dir.z * 1.65
    );

    let start = null;
    const startPos = camera.position.clone();
    const duration = 650;

    const animateCam = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : -1 + (4 - 2 * progress) * progress;

      camera.position.lerpVectors(startPos, targetPos, eased);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(new THREE.Vector3(tx * 0.4, ty * 0.4, tz * 0.4), eased);
        controlsRef.current.update();
      }

      if (progress < 1) {
        requestAnimationFrame(animateCam);
      }
    };
    requestAnimationFrame(animateCam);
  }, [selectedInstKey, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan
      enableZoom
      enableRotate
      minDistance={1.0}
      maxDistance={12.0}
      dampingFactor={0.08}
    />
  );
}

export default function SdoFullscreen3D({ initialInstrument = "aia", onClose }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedInstKey, setSelectedInstKey] = useState(initialInstrument);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    setSelectedInstKey(initialInstrument || "aia");
  }, [initialInstrument]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

  const handleSelect = (key) => {
    setSelectedInstKey(key);
  };

  return (
    <MissionDialog
      className="iss3d-wrap mission-model-fullscreen"
      onClose={onClose}
      aria-label={isUk ? "SDO 3D Explorer" : "SDO 3D Explorer"}
    >
      <div className="iss3d-canvas-wrap">
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          key={resetTick}
          gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 }}
          camera={{ fov: 42, position: [2.4, 1.6, 2.4] }}
          onPointerMissed={() => setSelectedInstKey(null)}
        >
          <color attach="background" args={["#050711"]} />
          <ambientLight intensity={0.55} />
          <directionalLight position={[6, 8, 8]} intensity={3.0} color="#FFFBEB" />
          <directionalLight position={[-6, -4, -6]} intensity={0.8} color="#38BDF8" />
          <directionalLight position={[0, 6, -4]} intensity={0.6} color="#F59E0B" />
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
          <span>{isUk ? "ЗАВАНТАЖЕННЯ 3D МОДЕЛІ SDO..." : "LOADING SDO 3D MODEL..."}</span>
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
            <span>SDO OBSERVATORY · 3D</span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--sdo-accent, #F59E0B)",
                border: "1px solid rgba(245, 158, 11, 0.4)",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              NASA GSFC
            </span>
          </div>
          <div className="iss3d-sub" style={{ marginTop: 4 }}>
            {isUk
              ? "Інтерактивний 360° огляд сонячної обсерваторії та підсвічування наукових приладів"
              : "Interactive 360° solar observatory inspection & instrument highlighting"}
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

      {/* Selected Instrument Info HUD Card */}
      {selectedInst && (
        <div
          className="iss3d-card"
          onClick={(e) => e.stopPropagation()}
          style={{
            width: 340,
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "calc(100vh - 170px)",
            overflowY: "auto",
            background: "rgba(10, 12, 26, 0.94)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            boxShadow:
              "0 16px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(245, 158, 11, 0.2)",
            backdropFilter: "blur(12px)",
            padding: "16px 18px",
            boxSizing: "border-box",
          }}
        >
          <button
            type="button"
            className="iss3d-card-close"
            onClick={() => setSelectedInstKey(null)}
            aria-label={isUk ? "Сховати картку" : "Close card"}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "auto" }}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span
              className="iss3d-card-num"
              style={{
                borderColor: "var(--sdo-accent, #F59E0B)",
                color: "var(--sdo-accent, #F59E0B)",
                padding: "2px 8px",
                fontSize: 11,
              }}
            >
              {`${selectedInst.num} // ${selectedInst.acronym}`}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--sdo-accent, #F59E0B)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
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
              color: "var(--sdo-accent, #F59E0B)",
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
              background: "rgba(245, 158, 11, 0.1)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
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
                    ? "var(--sdo-accent, #F59E0B)"
                    : "rgba(255, 255, 255, 0.15)",
                color: selectedInstKey === inst.key ? "var(--sdo-accent, #F59E0B)" : "var(--text)",
              }}
              onClick={() => handleSelect(inst.key)}
            >
              <span style={{ color: "var(--sdo-accent, #F59E0B)", marginRight: 3 }}>
                {inst.num}
              </span>{" "}
              {inst.acronym}
            </button>
          ))}
        </div>
      </div>
    </MissionDialog>
  );
}

useGLTF.preload(MODEL_URL);
