import { missionText } from "../../lib/missionText";
import MissionDialog from "../../components/missions/MissionDialog";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/tess/models/tess.glb";

const INSTRUMENTS_3D = [
  {
    key: "cam1",
    num: "01",
    acronym: "CAM 1",
    position: [-0.4, 0.4, -0.4],
    nameUk: "Ширококутна камера 1 (Базова екліптика)",
    nameEn: "Wide-Field Camera 1 (Ecliptic Base)",
    tagUk: "ОПТИЧНИЙ СЕНСОР",
    tagEn: "OPTICAL SENSOR",
    contractor: "MIT Kavli Institute",
    descUk: "7-лінзовий оптичний блок f/1.4 з чотирма CCD-матрицями CCID-80 для фотометрії зір екліптики.",
    descEn: "Custom 7-lens f/1.4 refractive optic with four CCID-80 CCDs monitoring the lowest ecliptic swath.",
  },
  {
    key: "cam4",
    num: "02",
    acronym: "CAM 4 (CVZ)",
    position: [0.4, 0.8, -0.2],
    nameUk: "Камера 4 (Полюс екліптики CVZ)",
    nameEn: "Camera 4 (Ecliptic Pole CVZ)",
    tagUk: "ЗОНА ТРИВАЛОГО ОГЛЯДУ",
    tagEn: "CONTINUOUS VIEWING",
    contractor: "MIT Kavli Institute",
    descUk: "Спрямована на полюс екліптики, безперервно спостерігаючи зону дії космічного телескопа James Webb.",
    descEn: "Points at the ecliptic pole continuous viewing zone, overlapping with the JWST field of regard.",
  },
  {
    key: "sunshade",
    num: "03",
    acronym: "BAFFLES",
    position: [0.0, 1.1, -0.3],
    nameUk: "Оптичні бленди захисту від світла Землі й Місяця",
    nameEn: "Stray Light Optical Sunshade Baffles",
    tagUk: "БЛЕНДИ ЗАХИСТУ",
    tagEn: "OPTICAL SHIELDS",
    contractor: "Orbital ATK",
    descUk: "Алюмінієві конічні бленди для запобігання засвіченню чутливих матриць відблисками Землі та Місяця.",
    descEn: "Specially calibrated light baffles keeping stray earthshine and moonshine off the detector focal planes.",
  },
  {
    key: "kaband",
    num: "04",
    acronym: "KA-BAND",
    position: [-0.85, 0.1, 0.3],
    nameUk: "Антена Ka-діапазону (100 Mbps скидання)",
    nameEn: "Ka-Band High-Gain Antenna (100 Mbps)",
    tagUk: "ШВИДКІСНИЙ ЗВ'ЯЗОК",
    tagEn: "HIGH-RATE TELEMETRY",
    contractor: "Orbital ATK / NASA DSN",
    descUk: "Параболічна антена 0.7 м для швидкісного скидання 1.3 ТБ наукових даних під час 16-годинного перигею.",
    descEn: "0.7-meter parabolic dish downloading 1.3 Terabytes of raw science per 16-hour perigee contact pass.",
  },
  {
    key: "solar",
    num: "05",
    acronym: "SOLAR",
    position: [1.8, -0.1, 0.0],
    nameUk: "Крила сонячних панелей (розмах 3.9 м)",
    nameEn: "Photovoltaic Solar Arrays (3.9 m span)",
    tagUk: "ЕЛЕКТРОЖИВЛЕННЯ",
    tagEn: "SOLAR POWER",
    contractor: "Northrop Grumman",
    descUk: "Два крила високоефективних фотоелементів GaAs, що генерують 415 Вт енергії для всіх систем апарата.",
    descEn: "Twin GaAs photovoltaic wings generating 415 Watts of continuous power for instruments and avionics.",
  },
  {
    key: "bus",
    num: "06",
    acronym: "LEOStar-2",
    position: [0.0, -0.4, 0.0],
    nameUk: "Платформа космічного апарата LEOStar-2",
    nameEn: "LEOStar-2 Spacecraft Bus",
    tagUk: "БАЗОВА ПЛАТФОРМА",
    tagEn: "SPACECRAFT PLATFORM",
    contractor: "Orbital ATK / Northrop Grumman",
    descUk: "Триосьова система просторової орієнтації з реактивними маховиками та зоряними датчиками для стабільного утримання цілей.",
    descEn: "3-axis stabilized bus using momentum wheels and star trackers maintaining pointing jitter under 3 arcseconds.",
  },
];

function Model({ onLoaded, selectedInstKey, showAllLabels }) {
  const { scene: cached } = useGLTF(MODEL_URL);

  const scene = useMemo(() => {
    const clone = cached.clone(true);
    const bounds = new THREE.Box3();
    clone.traverse((child) => {
      if (child.isMesh) {
        bounds.expandByObject(child);
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    const center = new THREE.Vector3();
    bounds.getCenter(center);
    const size = new THREE.Vector3();
    bounds.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 4.8 / maxDim;

    clone.scale.setScalar(scale);
    clone.position.sub(center.clone().multiplyScalar(scale));
    return clone;
  }, [cached]);

  useEffect(() => {
    if (onLoaded) onLoaded();
  }, [onLoaded]);

  return (
    <group>
      <primitive object={scene} />

      {INSTRUMENTS_3D.map((inst) => {
        const isSelected = selectedInstKey === inst.key;
        if (!isSelected && !showAllLabels) return null;

        return (
          <group key={inst.key} position={inst.position}>
            <Html center distanceFactor={8} zIndexRange={[100, 0]}>
              <div
                style={{
                  background: isSelected ? "var(--tess-accent, #10b981)" : "rgba(9, 10, 20, 0.85)",
                  color: isSelected ? "#090a14" : "#ffffff",
                  border: `1.5px solid ${isSelected ? "#ffffff" : "var(--tess-accent, #10b981)"}`,
                  borderRadius: 6,
                  padding: "4px 8px",
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono, monospace)",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  boxShadow: "0 0 12px rgba(16, 185, 129, 0.4)",
                  cursor: "pointer",
                }}
              >
                {inst.acronym}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

function CameraRig({ targetInstKey }) {
  const { camera } = useThree();

  useEffect(() => {
    if (!targetInstKey) {
      camera.position.set(4.8, 2.8, 4.6);
      camera.lookAt(0, 0, 0);
      return;
    }

    const inst = INSTRUMENTS_3D.find((i) => i.key === targetInstKey);
    if (inst) {
      const [ix, iy, iz] = inst.position;
      camera.position.set(ix * 1.5 + 2.4, iy * 1.5 + 1.8, iz * 1.5 + 2.4);
      camera.lookAt(ix, iy, iz);
    }
  }, [targetInstKey, camera]);

  return null;
}

export default function TessFullscreen3D({ initialInstrument = "cam1", onClose }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [selectedInstKey, setSelectedInstKey] = useState(initialInstrument);
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const controlsRef = useRef(null);



  const activeInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey) || INSTRUMENTS_3D[0];

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
    setSelectedInstKey(null);
  };

  return (
    <MissionDialog className="mission-model-dialog iss3d-modal" onClose={onClose} aria-label="Tess · 3D"
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#080914",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          padding: "14px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(18, 20, 42, 0.85)",
          borderBottom: "1px solid var(--border)",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="tess-dot pulse accent" />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--text)" }}>
            {missionText(isUk ? "3D Лабораторія TESS Spacecraft" : "TESS Spacecraft 3D Model Lab", isUk)}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gold)" }}>
            NASA / MIT 3D ASSET
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            className="tess-preset-btn"
            onClick={() => setShowAllLabels(!showAllLabels)}
          >
            {missionText(showAllLabels ? (isUk ? "Сховати мітки" : "Hide Labels") : (isUk ? "Показати мітки" : "Show Labels"), isUk)}
          </button>
          <button
            type="button"
            className="tess-preset-btn"
            onClick={handleResetCamera}
          >
            {missionText(isUk ? "Скинути ракурс" : "Reset View", isUk)}
          </button>
          <button
            type="button"
            className="tess-btn-secondary mission-btn-secondary"
            onClick={onClose}
            style={{ padding: "6px 14px", fontSize: 12 }}
          >
            ✕ {missionText(isUk ? "Закрити" : "Close", isUk)}
          </button>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div style={{ flex: 1, position: "relative", width: "100%", height: "100%" }}>
        {isLoading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              background: "#080914",
              zIndex: 5,
              color: "var(--tess-accent)",
              fontFamily: "var(--font-mono)",
            }}
          >
            <span className="tess-dot pulse accent" style={{ width: 14, height: 14 }} />
            <span>{missionText(isUk ? "Завантаження 3D моделі TESS (1.69 MB)…" : "Loading TESS 3D Model (1.69 MB)…", isUk)}</span>
          </div>
        )}

        <Canvas frameloop="demand" camera={{ position: [4.8, 2.8, 4.6], fov: 42 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 15, 10]} intensity={1.5} />
          <directionalLight position={[-10, -5, -10]} intensity={0.4} color="#06b6d4" />
          <pointLight position={[0, 4, 0]} intensity={0.8} color="#10b981" />
          <Stars radius={100} depth={50} count={2500} factor={4} saturation={0.5} fade />

          <Suspense fallback={null}>
            <Model
              onLoaded={() => setIsLoading(false)}
              selectedInstKey={selectedInstKey}
              showAllLabels={showAllLabels}
            />
          </Suspense>

          <CameraRig targetInstKey={selectedInstKey} />
          <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.08} minDistance={2.0} maxDistance={18} />
        </Canvas>

        {/* Bottom Instrument Selector Overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(18, 20, 42, 0.9)",
            backdropFilter: "blur(14px)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "12px 16px",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            maxWidth: "92vw",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {INSTRUMENTS_3D.map((inst) => (
            <button
              key={inst.key}
              type="button"
              className={`tess-preset-btn ${selectedInstKey === inst.key ? "active" : ""}`}
              onClick={() => setSelectedInstKey(inst.key)}
            >
              <span>{missionText(inst.num, isUk)}. {missionText(inst.acronym, isUk)}</span>
            </button>
          ))}
        </div>

        {/* Floating Dossier for Active Instrument */}
        {activeInst && (
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 24,
              maxWidth: 340,
              background: "rgba(18, 20, 42, 0.92)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              borderRadius: 12,
              padding: 16,
              zIndex: 10,
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span className="tess-badge tess-badge-accent mission-badge">
                {missionText(isUk ? activeInst.tagUk : activeInst.tagEn, isUk)}
              </span>
              <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--gold)" }}>
                {missionText(activeInst.contractor, isUk)}
              </span>
            </div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, margin: "0 0 6px", color: "var(--text)" }}>
              {missionText(isUk ? activeInst.nameUk : activeInst.nameEn, isUk)}
            </h4>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 12.5, lineHeight: 1.5, color: "var(--text-dim)", margin: 0 }}>
              {missionText(isUk ? activeInst.descUk : activeInst.descEn, isUk)}
            </p>
          </div>
        )}
      </div>
    </MissionDialog>
  );
}

useGLTF.preload(MODEL_URL);
