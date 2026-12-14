import { missionText } from "../../lib/missionText";
import MissionDialog from "../../components/missions/MissionDialog";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/chandra/models/chandra.glb";

const INSTRUMENTS_3D = [
  {
    key: "acis",
    num: "01",
    acronym: "ACIS",
    position: [0.0, -0.4, 3.6],
    nameUk: "ПЗЗ-спектрометр ACIS (10 матриць)",
    nameEn: "ACIS CCD Imaging Spectrometer",
    tagUk: "ГОЛОВНИЙ ДЕТЕКТОР",
    tagEn: "PRIMARY SPECTROMETER",
    contractor: "Penn State / MIT",
    descUk: "Кремнієві матриці у фокальній площині для одночасного визначення координат, часу та енергії фотонів (0.2–10 кеВ).",
    descEn: "10-chip silicon focal plane array measuring X-ray photon position, arrival timestamp, and energy across 0.2–10 keV.",
  },
  {
    key: "hrma",
    num: "02",
    acronym: "HRMA",
    position: [0.0, 0.1, -2.8],
    nameUk: "Дзеркальна збірка Вольтера-I HRMA (4 пари)",
    nameEn: "HRMA Wolter-I Optics (4 Shell Pairs)",
    tagUk: "РЕНТГЕНІВСЬКА ОПТИКА",
    tagEn: "X-RAY OPTICS",
    contractor: "Eastman Kodak / TRW",
    descUk: "4 вкладені циліндричні пари параболоїд-гіперболоїд із дзеркального скла Zerodur з чистим іридієвим покриттям під кутом ковзання < 1°.",
    descEn: "Four nested pairs of Zerodur mirrors coated in pure iridium focusing X-rays via shallow grazing incidence under 1°.",
  },
  {
    key: "hetg",
    num: "03",
    acronym: "HETG",
    position: [0.0, 0.0, -1.2],
    nameUk: "Дифракційні ґратки високих енергій HETG",
    nameEn: "High Energy Transmission Grating (HETG)",
    tagUk: "ДИФРАКЦІЙНА СПЕКТРОСКОПІЯ",
    tagEn: "TRANSMISSION GRATINGS",
    contractor: "MIT Kavli Institute",
    descUk: "336 золотих мікроґраток, що вводяться позаду дзеркал для надвисокої спектральної роздільності E/ΔE до 1000.",
    descEn: "336 gold transmission grating facets providing high-resolution spectroscopy to measure Doppler velocities down to 50 km/s.",
  },
  {
    key: "solar",
    num: "04",
    acronym: "SOLAR",
    position: [2.6, 0.0, -0.6],
    nameUk: "Крила сонячних батарей (розмах 19.5 м)",
    nameEn: "Photovoltaic Solar Arrays (19.5 m span)",
    tagUk: "ЕЛЕКТРОЖИВЛЕННЯ",
    tagEn: "SOLAR POWER",
    contractor: "TRW Space & Electronics",
    descUk: "Дві двосекційні поворотні сонячні панелі, що генерують понад 2 кВт електроенергії для живлення всіх систем обсерваторії.",
    descEn: "Twin articulated silicon solar arrays delivering >2 kW electrical power to thermal heaters, computers, and instruments.",
  },
  {
    key: "pcad",
    num: "05",
    acronym: "PCAD",
    position: [0.8, 0.5, -2.2],
    nameUk: "Зоряний аспектний датчик ACA / PCAD",
    nameEn: "Aspect Camera Assembly (ACA / PCAD)",
    tagUk: "ЗОРЯНЕ НАВЕДЕННЯ",
    tagEn: "ASPECT TRACKER",
    contractor: "Ball Aerospace",
    descUk: "11.2-сантиметровий оптичний телескоп, що безперервно стежить за зорями поля для реконструкції координат фотонів з точністю 0.14″.",
    descEn: "11.2 cm optical star camera linking X-ray photons to celestial coordinates with 0.14 arcsecond pointing stability.",
  },
  {
    key: "hga",
    num: "06",
    acronym: "HGA",
    position: [-0.9, -0.7, -1.8],
    nameUk: "Антена зв'язку S-діапазону HGA",
    nameEn: "S-Band Telemetry Dish (HGA)",
    tagUk: "РАДІОЗВ'ЯЗОК",
    tagEn: "DSN COMMUNICATIONS",
    contractor: "TRW / Marshall SFC",
    descUk: "Забезпечує радіоканал на частоті 2.2 ГГц для скидання 1.8 Гбіт наукових даних за сеанс через NASA Deep Space Network.",
    descEn: "Directs 2.2 GHz S-band carrier downlinking up to 1.8 Gbits of telemetry per pass to NASA's Deep Space Network.",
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
    const scale = 5.2 / maxDim;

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
                  background: isSelected ? "var(--chandra-accent, #38bdf8)" : "rgba(9, 10, 20, 0.85)",
                  color: isSelected ? "#090a14" : "#ffffff",
                  border: `1.5px solid ${isSelected ? "#ffffff" : "var(--chandra-accent, #38bdf8)"}`,
                  borderRadius: 6,
                  padding: "4px 8px",
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono, monospace)",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  boxShadow: "0 0 12px rgba(56, 189, 248, 0.4)",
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
      camera.position.set(5.5, 3.2, 5.0);
      camera.lookAt(0, 0, 0);
      return;
    }

    const inst = INSTRUMENTS_3D.find((i) => i.key === targetInstKey);
    if (inst) {
      const [ix, iy, iz] = inst.position;
      camera.position.set(ix * 1.5 + 2.5, iy * 1.5 + 2.0, iz * 1.5 + 2.5);
      camera.lookAt(ix, iy, iz);
    }
  }, [targetInstKey, camera]);

  return null;
}

export default function ChandraFullscreen3D({ initialInstrument = "acis", onClose }) {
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
    <MissionDialog className="mission-model-dialog iss3d-modal" onClose={onClose} aria-label="Chandra · 3D"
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
          <span className="chandra-dot pulse cyan" />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--text)" }}>
            {missionText(isUk ? "3D Лабораторія Chandra X-ray Observatory" : "Chandra X-ray Observatory 3D Model Lab", isUk)}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gold)" }}>
            NASA / CXC 3D ASSET
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            className="chandra-preset-btn"
            onClick={() => setShowAllLabels(!showAllLabels)}
          >
            {missionText(showAllLabels ? (isUk ? "Сховати мітки" : "Hide Labels") : (isUk ? "Показати мітки" : "Show Labels"), isUk)}
          </button>
          <button
            type="button"
            className="chandra-preset-btn"
            onClick={handleResetCamera}
          >
            {missionText(isUk ? "Скинути ракурс" : "Reset View", isUk)}
          </button>
          <button
            type="button"
            className="chandra-btn-secondary mission-btn-secondary"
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
              color: "var(--chandra-accent)",
              fontFamily: "var(--font-mono)",
            }}
          >
            <span className="chandra-dot pulse cyan" style={{ width: 14, height: 14 }} />
            <span>{missionText(isUk ? "Завантаження 3D моделі Chandra (948 KB)…" : "Loading Chandra 3D Model (948 KB)…", isUk)}</span>
          </div>
        )}

        <Canvas frameloop="demand" camera={{ position: [5.5, 3.2, 5.0], fov: 42 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 15, 10]} intensity={1.6} />
          <directionalLight position={[-10, -5, -10]} intensity={0.4} color="#38bdf8" />
          <pointLight position={[0, 4, 0]} intensity={0.8} color="#a855f7" />
          <Stars radius={100} depth={50} count={2500} factor={4} saturation={0.5} fade />

          <Suspense fallback={null}>
            <Model
              onLoaded={() => setIsLoading(false)}
              selectedInstKey={selectedInstKey}
              showAllLabels={showAllLabels}
            />
          </Suspense>

          <CameraRig targetInstKey={selectedInstKey} />
          <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.08} minDistance={2.5} maxDistance={20} />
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
              className={`chandra-preset-btn ${selectedInstKey === inst.key ? "active" : ""}`}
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
              border: "1px solid rgba(56, 189, 248, 0.3)",
              borderRadius: 12,
              padding: 16,
              zIndex: 10,
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span className="chandra-badge chandra-badge-accent mission-badge">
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
