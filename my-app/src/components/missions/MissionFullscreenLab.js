import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Html, OrbitControls, Stars, useGLTF } from "@react-three/drei";
import { useTranslation } from "react-i18next";
import * as THREE from "three";
import MissionDialog from "./MissionDialog";
import "../../styles/iss3d.css";
import "../../styles/telescope3d.css";

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Scene({ url, instruments, configuration, selected, showLabels, onSelect, onLoaded, reset, diameter }) {
  const { scene: cached } = useGLTF(url, "/draco/");
  const { camera, size } = useThree();
  const controls = useRef();
  const { model, positions, radius } = useMemo(() => {
    const clone = cached.clone(true);
    const bounds = new THREE.Box3();
    const meshBounds = [];
    clone.updateMatrixWorld(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      const index = meshBounds.length;
      child.visible = !configuration?.meshes || configuration.meshes.includes(index);
      const box = new THREE.Box3();
      if (child.visible) {
        if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
        box.copy(child.geometry.boundingBox).applyMatrix4(child.matrixWorld);
        bounds.union(box);
      }
      meshBounds.push(box);
    });

    const sphere = bounds.getBoundingSphere(new THREE.Sphere());
    const dimensions = bounds.getSize(new THREE.Vector3());
    const scale = diameter
      ? diameter / (Math.max(dimensions.x, dimensions.y, dimensions.z) || 1)
      : 1 / (sphere.radius || 1);
    const centered = new THREE.Group();
    centered.position.copy(sphere.center).negate();
    centered.add(clone);
    const normalized = new THREE.Group();
    normalized.scale.setScalar(scale);
    normalized.add(centered);

    const pins = new Map();
    instruments.forEach(({ key, meshes, position }) => {
      if (position) pins.set(key, position);
      if (!meshes) return;
      const partBounds = new THREE.Box3();
      meshes.forEach((index) => {
        const box = meshBounds[index];
        if (box && !box.isEmpty()) partBounds.union(box);
      });
      if (!partBounds.isEmpty()) {
        pins.set(key, partBounds.getCenter(new THREE.Vector3()).sub(sphere.center).multiplyScalar(scale).toArray());
      }
    });
    return { model: normalized, positions: pins, radius: sphere.radius * scale };
  }, [cached, instruments, configuration, diameter]);

  useEffect(() => {
    const vertical = THREE.MathUtils.degToRad(camera.fov / 2);
    const horizontal = Math.atan(Math.tan(vertical) * size.width / Math.max(1, size.height));
    const distance = 1.04 * radius / Math.sin(Math.max(0.01, Math.min(vertical, horizontal)));
    camera.position.set(1.9, 1.2, 1.9).setLength(Math.max(distance, 2.96));
    camera.near = 0.01;
    camera.far = 250;
    camera.updateProjectionMatrix();
    controls.current.target.set(0, 0, 0);
    controls.current.update();
    onLoaded();
  }, [camera, radius, size.width, size.height, configuration, onLoaded, reset]);

  useEffect(() => {
    const position = positions.get(selected) || [0, 0, 0];
    controls.current.target.fromArray(position).multiplyScalar(0.45);
    controls.current.update();
  }, [positions, selected, reset, size.width, size.height]);

  return (
    <>
      <primitive object={model} dispose={null} />
      {instruments.map(({ key, num, acronym }) => {
        const position = positions.get(key);
        const active = selected === key;
        if (!position || (!showLabels && !active)) return null;
        return (
          <Html key={key} position={position} zIndexRange={[30, 0]}>
            <button type="button" className={`iss3d-label${active ? " selected" : ""}`}
              tabIndex={-1} onClick={() => onSelect(key)}>
              <span>{num}</span>{acronym}
            </button>
          </Html>
        );
      })}
      <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={0.08} minDistance={0.5} maxDistance={50} />
    </>
  );
}

function CloseIcon({ size }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function MissionFullscreenLab({
  name, title = name, agency, subtitles, url, instruments, initial, diameter, configurations = [], onClose,
}) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [loaded, setLoaded] = useState(false);
  const [selected, select] = useState(initial);
  const [showLabels, setShowLabels] = useState(true);
  const [reset, setReset] = useState(0);
  const [configuration, setConfiguration] = useState(configurations[0]);
  const available = configuration?.parts
    ? instruments.filter((item) => configuration.parts.includes(item.key))
    : instruments;
  const part = available.find((item) => item.key === selected);
  const onLoaded = useCallback(() => setLoaded(true), []);
  const unavailable = (
    <div className="iss3d-loading iss3d-model-error" role="status">
      {isUk ? "Не вдалося показати 3D-модель." : "The 3D model could not be displayed."}
    </div>
  );

  return (
    <MissionDialog className="iss3d-wrap mission-model-fullscreen mission-fullscreen-lab"
      aria-label={`${name} · 3D`} onClose={onClose}>
      <div className="iss3d-canvas-wrap">
        <SceneBoundary fallback={unavailable}>
          <Canvas frameloop="demand" dpr={[1, 1.5]} fallback={unavailable}
            gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 }}
            camera={{ fov: 42, position: [1.9, 1.2, 1.9] }}
            onPointerMissed={() => select(null)}>
            <color attach="background" args={["#050711"]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[6, 8, 8]} intensity={3} color="#FFFBEB" />
            <directionalLight position={[-6, -4, -6]} intensity={0.8} color="#38BDF8" />
            <directionalLight position={[0, 6, -4]} intensity={0.6} color="#FCD34D" />
            <Stars radius={200} depth={80} count={3500} factor={3.5} saturation={0} fade speed={0.4} />
            <Suspense fallback={null}>
              <Scene url={url} diameter={diameter} instruments={instruments} configuration={configuration}
                selected={selected} showLabels={showLabels} onSelect={select} onLoaded={onLoaded} reset={reset} />
            </Suspense>
          </Canvas>
        </SceneBoundary>
        {!loaded && <div className="iss3d-loading iss3d-model-progress" role="status">
          <span className="tele3d-spinner" aria-hidden="true" />
          <span>{isUk ? `ЗАВАНТАЖЕННЯ 3D-МОДЕЛІ ${name}…` : `LOADING ${name} 3D MODEL…`}</span>
        </div>}
      </div>

      <div className="iss3d-top-bar">
        <div>
          <div className="iss3d-title">{title} · 3D <span className="iss3d-agency">{agency}</span></div>
          <div className="iss3d-sub">{subtitles?.[isUk ? "uk" : "en"] ||
            (isUk ? "Інтерактивний 360° огляд апарата та його приладів" : "Interactive 360° spacecraft and instrument inspection")}</div>
        </div>
        <button type="button" className="iss3d-btn iss3d-btn-close" onClick={onClose}
          aria-label={isUk ? "Закрити" : "Close"}><CloseIcon size={15} /></button>
      </div>

      <div className="iss3d-panel">
        {part && (
          <div className="iss3d-card">
            <button type="button" className="iss3d-card-close" onClick={() => select(null)}
              aria-label={isUk ? "Сховати картку" : "Close card"}><CloseIcon size={12} /></button>
            <div className="iss3d-card-meta">
              <span className="iss3d-card-num">{`${part.num} // ${part.acronym}`}</span>
              <span>{isUk ? part.tagUk : part.tagEn}</span>
            </div>
            <h3>{isUk ? part.nameUk : part.nameEn}</h3>
            {part.contractor && <div className="iss3d-contractor">{part.contractor}</div>}
            {part.specsEn && <div className="iss3d-specs">{isUk ? part.specsUk : part.specsEn}</div>}
            <p>{isUk ? part.descUk : part.descEn}</p>
            {part.source && <a className="iss3d-contractor" href={part.source} target="_blank" rel="noreferrer">
              {isUk ? "Схема і першоджерело" : "Diagram and primary source"} ↗
            </a>}
          </div>
        )}

        <div className="iss3d-hint">
          {isUk ? "Ліва кнопка миші: обертання • Коліщатко: наближення • Права кнопка: панорамування"
            : "Left Click: Rotate • Scroll: Zoom • Right Click: Pan view"}
        </div>

        <div className="iss3d-controls">
          <button type="button" className="iss3d-btn" onClick={() => { select(null); setReset((value) => value + 1); }}>
            ↺ {isUk ? "Скинути ракурс" : "Reset Orbit"}
          </button>
          <button type="button" className={`iss3d-btn${showLabels ? " on" : ""}`}
            onClick={() => setShowLabels((value) => !value)}>
            🏷️ {showLabels ? (isUk ? "Сховати мітки" : "Hide Labels") : (isUk ? "Показати всі мітки" : "Show All Labels")}
          </button>
          {configurations.length > 0 && (
            <select className="iss3d-btn" value={configuration.id}
              aria-label={isUk ? "Конфігурація" : "Configuration"}
              onChange={(event) => {
                const next = configurations.find((item) => item.id === event.target.value);
                setConfiguration(next);
                if (next.parts && !next.parts.includes(selected)) select(next.parts[0]);
              }}>
              {configurations.map((item) => <option key={item.id} value={item.id}>{isUk ? item.uk : item.en}</option>)}
            </select>
          )}
          <div className="iss3d-instruments">
            {available.map(({ key, num, acronym }) => (
              <button key={key} type="button" className={`iss3d-btn${selected === key ? " on" : ""}`}
                aria-pressed={selected === key} onClick={() => select(key)}><span>{num}</span> {acronym}</button>
            ))}
          </div>
        </div>
      </div>
    </MissionDialog>
  );
}
