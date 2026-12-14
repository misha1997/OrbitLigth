import { missionText } from "../../lib/missionText";
import MissionDialog from "../../components/missions/MissionDialog";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/iss3d.css";

const MODEL_URL = "/juno/models/juno.glb";

const INSTRUMENTS_3D = [
  {
    key: "mwr",
    num: "01",
    acronym: "MWR",
    position: [0.65, 0.1, -0.4],
    nameUk: "Мікрохвильовий радіометр MWR",
    nameEn: "Microwave Radiometer (MWR)",
    tagUk: "ГЛИБИННЕ ЗОНДУВАННЯ",
    tagEn: "DEEP SOUNDING",
    contractor: "NASA JPL",
    descUk: "6 рупорних антен на корпусі зонда для проникнення крізь хмари на глибину до 1000 бар (~550 км).",
    descEn: "Six antenna horns mounted on spacecraft body sounding deep into Jupiter's atmosphere down to 1000 bars.",
  },
  {
    key: "jiram",
    num: "02",
    acronym: "JIRAM",
    position: [-0.62, 0.15, -0.35],
    nameUk: "Інфрачервоний картограф полярних сяйв JIRAM",
    nameEn: "Jovian InfraRed Auroral Mapper (JIRAM)",
    tagUk: "ІНФРАЧЕРВОНА КАМЕРА",
    tagEn: "INFRARED IMAGER",
    contractor: "ASI / INAF",
    descUk: "Знімає полярні циклони та виверження вулканічних озер лави на супутнику Іо у діапазоні 2–5 мкм.",
    descEn: "Images polar cyclone arrays and volcanic lava lakes on Io across the 2–5 µm thermal infrared spectrum.",
  },
  {
    key: "mag",
    num: "03",
    acronym: "MAG",
    position: [1.8, 0.05, 1.2],
    nameUk: "Магнітометрична штанга MAG",
    nameEn: "Magnetometer Boom Suite (FGM)",
    tagUk: "3D МАГНІТОМЕТР",
    tagEn: "3D VECTOR DYNAMO",
    contractor: "NASA Goddard SFC",
    descUk: "Розташований на кінці однієї з трьох 9-метрових сонячних панелей для усунення магнітних завад зонда.",
    descEn: "Mounted at the tip of one of the three 9-meter solar arrays to isolate sensors from spacecraft interference.",
  },
  {
    key: "junocam",
    num: "04",
    acronym: "JunoCam",
    position: [0.12, -0.45, -0.55],
    nameUk: "Кольорова камера JunoCam",
    nameEn: "JunoCam Visible Light Imager",
    tagUk: "ОПТИЧНА КАМЕРА",
    tagEn: "CITIZEN SCIENCE",
    contractor: "MSSS",
    descUk: "Оптична камера високої роздільності, що створює легендарні знімки вихорів і штормів у колаборації з усім світом.",
    descEn: "High-resolution visible camera capturing world-famous swirling cloudscapes in open citizen-science collaboration.",
  },
  {
    key: "vault",
    num: "05",
    acronym: "VAULT",
    position: [0.0, 0.0, 0.0],
    nameUk: "Титанове радіаційне сховище (180 кг Ti)",
    nameEn: "Titanium Radiation Vault (180 kg)",
    tagUk: "РАДІАЦІЙНИЙ САХАРА",
    tagEn: "RADIATION SHIELD",
    contractor: "Lockheed Martin / NASA",
    descUk: "Саркофаг із суцільного титану товщиною 10 мм у центрі зонда, що послаблює смертельну радіацію Юпітера у 800 разів.",
    descEn: "A 10-mm thick solid titanium vault at spacecraft core reducing lethal radiation by a factor of 800x.",
  },
  {
    key: "hga",
    num: "06",
    acronym: "HGA",
    position: [0.0, 0.65, 0.0],
    nameUk: "Головна 2.5-метрова антена високого підсилення HGA",
    nameEn: "High-Gain Antenna (HGA 2.5 m)",
    tagUk: "ЗВ'ЯЗОК ТА GRAVITY SCIENCE",
    tagEn: "TELEMETRY & GRAVIMETRY",
    contractor: "Lockheed Martin / JPL",
    descUk: "Забезпечує зв'язок на відстанях понад 780 млн км та вимірює розмите ядро Юпітера за зміщенням частоти сигналу.",
    descEn: "Maintains DSN link over 780 million km and maps Jupiter's diffuse core via precision Doppler tracking.",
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
    camera.position.set(2.2, 1.4, 2.2);
    camera.near = 0.01;
    camera.far = 100;
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
    onLoaded();
  }, [camera, onLoaded]);

  useEffect(() => {
    if (selectedInstKey && controlsRef.current) {
      const targetInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);
      if (targetInst) {
        controlsRef.current.target.set(
          targetInst.position[0] * 0.4,
          targetInst.position[1] * 0.4,
          targetInst.position[2] * 0.4
        );
        controlsRef.current.update();
      }
    }
  }, [selectedInstKey]);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey);

  return (
    <>
      <primitive object={scene} />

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
                transform: isSelected ? "translate(-50%, -140%) scale(1.1)" : "translate(-50%, -140%)",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: isSelected ? "rgba(10, 8, 18, 0.95)" : "rgba(6, 8, 18, 0.8)",
                border: `1.5px solid ${isSelected ? "var(--juno-accent)" : "rgba(255, 255, 255, 0.3)"}`,
                borderRadius: 8,
                padding: "3px 8px",
                color: "#ffffff",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                fontWeight: 700,
                boxShadow: isSelected ? "0 0 14px var(--juno-accent)" : "none",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: isSelected ? "var(--juno-accent)" : "#ffffff",
                }}
              />
              <span>{inst.acronym}</span>
            </div>
          </Html>
        );
      })}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.05}
        minDistance={0.8}
        maxDistance={6.0}
      />
    </>
  );
}

export default function JunoFullscreen3D({ initialInstKey = "mwr", onClose }) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";

  const [loading, setLoading] = useState(true);
  const [selectedInstKey, setSelectedInstKey] = useState(initialInstKey);
  const [showAllLabels, setShowAllLabels] = useState(true);

  const selectedInst = INSTRUMENTS_3D.find((i) => i.key === selectedInstKey) || INSTRUMENTS_3D[0];



  return (
    <MissionDialog className="mission-model-dialog" onClose={onClose} aria-label="Juno · 3D"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "radial-gradient(circle at center, #0a0d1f 0%, #03040a 100%)",
        display: "flex",
        flexDirection: "column",
        userSelect: "none",
      }}
      role="dialog"
      aria-modal="true"
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 24px",
          background: "rgba(10, 8, 18, 0.9)",
          borderBottom: "1px solid var(--border)",
          zIndex: 10,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="juno-dot pulse accent" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--juno-accent)", letterSpacing: "0.08em" }}>
            JUNO 3D LAB // EXPLORING JUPITER
          </span>
          <span className="juno-badge juno-badge-cyan mission-badge" style={{ fontSize: 9.5, padding: "2px 8px" }}>
            HIGH-PRECISION 3D CAD
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            className={`juno-preset-btn ${showAllLabels ? "active" : ""}`}
            onClick={() => setShowAllLabels((s) => !s)}
            style={{ fontSize: 11 }}
          >
            {missionText(showAllLabels ? (isUk ? "Мітки: ВКЛ" : "Pins: ON") : (isUk ? "Мітки: ВИКЛ" : "Pins: OFF"), isUk)}
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid var(--border)",
              color: "#ffffff",
              borderRadius: 8,
              padding: "6px 14px",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            ✕ {missionText(isUk ? "Закрити" : "Close", isUk)}
          </button>
        </div>
      </div>

      {/* Main 3D Canvas */}
      <div style={{ flex: 1, position: "relative" }}>
        {loading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--juno-accent)",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              zIndex: 5,
            }}
          >
            <span className="juno-dot pulse accent" style={{ marginRight: 8 }} />
            {missionText(isUk ? "Завантаження 3D-моделі Juno…" : "Loading Juno 3D Model…", isUk)}
          </div>
        )}

        <Canvas frameloop="demand">
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} />
          <directionalLight position={[-5, -4, -5]} intensity={0.5} color="#e8a374" />
          <Stars radius={100} depth={50} count={2500} factor={4} saturation={0.5} fade />
          <Suspense fallback={null}>
            <Model
              onLoaded={() => setLoading(false)}
              selectedInstKey={selectedInstKey}
              onSelectInst={(k) => setSelectedInstKey(k)}
              showAllLabels={showAllLabels}
            />
          </Suspense>
        </Canvas>

        {/* Selected Component Floating Card Bottom-Left */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 24,
            maxWidth: 380,
            background: "rgba(10, 8, 18, 0.9)",
            backdropFilter: "blur(14px)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 18,
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--juno-accent)", fontWeight: 700 }}>
              {missionText(isUk ? selectedInst.tagUk : selectedInst.tagEn, isUk)}
            </span>
            <span style={{ fontSize: 9.5, fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              {missionText(selectedInst.contractor, isUk)}
            </span>
          </div>
          <h4 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "#ffffff", margin: "0 0 6px" }}>
            {missionText(selectedInst.acronym, isUk)} — {missionText(isUk ? selectedInst.nameUk : selectedInst.nameEn, isUk)}
          </h4>
          <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, margin: "0 0 12px" }}>
            {missionText(isUk ? selectedInst.descUk : selectedInst.descEn, isUk)}
          </p>

          <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
            {INSTRUMENTS_3D.map((inst) => (
              <button
                key={inst.key}
                type="button"
                className={`juno-preset-btn ${selectedInstKey === inst.key ? "active" : ""}`}
                style={{ fontSize: 9.5, padding: "3px 8px" }}
                onClick={() => setSelectedInstKey(inst.key)}
              >
                {missionText(inst.acronym, isUk)}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Hint Bottom-Right */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            right: 24,
            background: "rgba(10, 8, 18, 0.8)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "6px 12px",
            borderRadius: 8,
            fontSize: 10,
            fontFamily: "var(--font-mono)",
            color: "var(--text-dim)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          {missionText(isUk ? "Обертання: ЛКМ • Масштаб: Коліщатко • Панорамування: ПКМ" : "Rotate: LMB • Zoom: Scroll • Pan: RMB", isUk)}
        </div>
      </div>
    </MissionDialog>
  );
}
