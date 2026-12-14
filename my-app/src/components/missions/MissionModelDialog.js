import { Component, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import MissionDialog from "./MissionDialog";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, Stars, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import "../../styles/telescope3d.css";
import "../../styles/mission-model.css";
import ModelCredit from "./ModelCredit";
import { useTranslation } from "react-i18next";
import { missionText } from "../../lib/missionText";
import { enhanceFermiModel } from "../../pages/fermi/fermiModelEnhancer";
import { enhanceEuclidModel } from "../../pages/euclid/euclidModelEnhancer";

export class ModelBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Model({ url, direction = [1, 0.7, 1.2], interactive, resetKey, onLoaded, reducedMotion, part, visibleMeshes }) {
  const { scene: cached } = useGLTF(url, "/draco/");
  // Clone the hierarchy but keep the cached geometry/textures shared. The
  // preview and fullscreen scene must never reparent or dispose one another.
  const scene = useMemo(() => {
    const clone = cached.clone(true);
    if (url && url.includes("fermi")) {
      enhanceFermiModel(clone);
    } else if (url && url.includes("euclid")) {
      enhanceEuclidModel(clone);
    }
    // Remove detached helper nodes or lights at extreme offsets (e.g. [-40.7, 0, 0])
    const toRemove = [];
    let meshIndex = 0;
    clone.traverse((child) => {
      if (child.isMesh) {
        child.userData.missionMeshIndex = meshIndex++;
        if (visibleMeshes && !visibleMeshes.includes(child.userData.missionMeshIndex)) toRemove.push(child);
      }
      if (child.name && (child.name.startsWith("Hemi") || child.position.x < -10)) {
        toRemove.push(child);
      }
    });
    toRemove.forEach((c) => c.parent && c.parent.remove(c));

    const bounds = new THREE.Box3();
    let hasMesh = false;
    clone.traverse((child) => {
      if (child.isMesh) {
        bounds.expandByObject(child);
        hasMesh = true;
      }
    });
    if (!hasMesh) {
      bounds.setFromObject(clone);
    }
    const sphere = bounds.getBoundingSphere(new THREE.Sphere());
    const centered = new THREE.Group();
    centered.position.copy(sphere.center).negate();
    centered.add(clone);
    const normalized = new THREE.Group();
    normalized.scale.setScalar(1 / Math.max(sphere.radius, 0.0001));
    normalized.add(centered);
    return normalized;
  }, [cached, url, visibleMeshes]);
  const highlight = useMemo(() => {
    if (!part?.meshes?.length) return null;
    scene.updateMatrixWorld(true);
    const bounds = new THREE.Box3();
    scene.traverse(child => {
      if (child.isMesh && part.meshes.includes(child.userData.missionMeshIndex)) bounds.expandByObject(child);
    });
    return bounds.isEmpty() ? null : new THREE.Box3Helper(bounds.expandByScalar(0.012), "#7de1fb");
  }, [part, scene]);
  useEffect(() => () => highlight?.dispose(), [highlight]);
  const { camera, size } = useThree();
  const controls = useRef(null);
  const orbit = useRef(null);

  useLayoutEffect(() => {
    const verticalFov = THREE.MathUtils.degToRad(camera.fov);
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * size.width / size.height);
    const distance = 1.12 / Math.sin(Math.min(verticalFov, horizontalFov) / 2);
    const dir = direction || [1, 0.7, 1.2];
    const view = new THREE.Vector3(...dir).normalize();
    camera.position.copy(view).multiplyScalar(distance);
    camera.near = 0.01;
    camera.far = 100;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    orbit.current = { angle: Math.atan2(view.z, view.x), height: view.y * distance, radius: Math.hypot(view.x, view.z) * distance };
    if (controls.current) {
      controls.current.target.set(0, 0, 0);
      controls.current.update();
    }
    onLoaded();
  }, [camera, direction, size.width, size.height, resetKey, onLoaded, scene]);

  useFrame((_, delta) => {
    if (interactive || reducedMotion || !orbit.current) return;
    const view = orbit.current;
    view.angle += Math.min(delta, 0.1) * 0.15;
    camera.position.set(Math.cos(view.angle) * view.radius, view.height, Math.sin(view.angle) * view.radius);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <primitive object={scene} dispose={null} />
      {highlight && <primitive object={highlight} />}
      {interactive && <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={0.08} minDistance={1.25} maxDistance={20} />}
    </>
  );
}

export function ModelCanvas({ model, interactive = false, resetKey = 0, onLoaded, ui, reducedMotion = false, active = true, fallback, part, visibleMeshes }) {
  return (
    <Canvas camera={{ fov: 42, position: [3, 2, 3], near: 0.01, far: 100 }} dpr={[1, 1.5]}
      frameloop={interactive || reducedMotion || !active ? "demand" : "always"}
      fallback={fallback || <span>{ui.unavailable}</span>}>
      {interactive && <color attach="background" args={["#05060d"]} />}
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 4]} intensity={2.2} />
      <directionalLight position={[-6, -3, -5]} intensity={0.65} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={2} position={[5, 0, 5]} rotation={[0, -Math.PI / 4, 0]} scale={[8, 8, 1]} />
        <Lightformer intensity={1.5} position={[-5, 1, -5]} rotation={[0, Math.PI * 3 / 4, 0]} scale={[6, 6, 1]} />
      </Environment>
      {interactive && <Stars radius={35} depth={30} count={1800} factor={2} saturation={0} fade speed={reducedMotion ? 0 : 0.3} />}
      <Suspense fallback={null}>
        <Model url={model.url} direction={model.direction} interactive={interactive} resetKey={resetKey}
          onLoaded={onLoaded} reducedMotion={reducedMotion || !active} part={part} visibleMeshes={visibleMeshes} />
      </Suspense>
    </Canvas>
  );
}

export default function MissionModelDialog({
  model, name, stats = [], ui, onClose, reducedMotion = false,
  parts = [], configurations = [], initialPart, poster,
}) {
  const { i18n } = useTranslation();
  const isUk = i18n.language === "uk";
  const [loaded, setLoaded] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [partId, setPartId] = useState(initialPart || parts[0]?.id);
  const [configId, setConfigId] = useState(configurations[0]?.id);
  const config = configurations.find(item => item.id === configId);
  const visibleParts = config?.parts ? parts.filter(item => config.parts.includes(item.id)) : parts;
  const part = visibleParts.find(item => item.id === partId) || visibleParts[0];
  const lang = isUk ? "uk" : "en";
  const onLoaded = useCallback(() => setLoaded(true), []);
  const fallback = <div className="mission-model-error" role="status">
    {poster && <img src={poster} alt={name} onLoad={onLoaded} onError={onLoaded} />}
    <p>{ui.unavailable}</p>
  </div>;
  return (
    <MissionDialog className="tele3d-wrap mission-model-fullscreen" aria-label={`${name} · 3D`}
      onClose={onClose}>
      <ModelBoundary fallback={fallback}>
        <div className="tele3d-canvas-wrap">
          <ModelCanvas model={model} interactive resetKey={resetKey} onLoaded={onLoaded} ui={ui}
            reducedMotion={reducedMotion} part={part} visibleMeshes={config?.meshes} fallback={poster ? fallback : undefined} />
        </div>
        {!loaded && <div className="tele3d-loading" role="status">{ui.loading}</div>}
      </ModelBoundary>
      <div className="tele3d-top-bar">
        <div><div className="tele3d-title">{name} · 3D</div><div className="tele3d-sub">{ui.subtitle}</div><ModelCredit credit={model?.credit} /></div>
        <button type="button" className="tele3d-btn" onClick={onClose} aria-label={ui.close}>✕</button>
      </div>
      {part ? <div className="tele3d-facts mission-model-parts">
        {configurations.length > 0 && <label>{isUk ? "Конфігурація" : "Configuration"}
          <select value={configId} onChange={event => setConfigId(event.target.value)}>
            {configurations.map(item => <option key={item.id} value={item.id}>{item[lang]}</option>)}
          </select>
        </label>}
        <label>{isUk ? "Модуль або прилад" : "Module or instrument"}
          <select value={part.id} onChange={event => setPartId(event.target.value)}>
            {visibleParts.map(item => <option key={item.id} value={item.id}>{item[lang]}</option>)}
          </select>
        </label>
        <p aria-live="polite">{part.description[lang]}</p>
        {part.source && <a href={part.source} target="_blank" rel="noreferrer">{isUk ? "Схема і першоджерело" : "Diagram and primary source"}</a>}
      </div> : stats.length > 0 && <div className="tele3d-facts">
        <h3>{ui.facts}</h3>
        {stats.map((stat) => <div className="row" key={stat.label}><span>{missionText(stat.label, isUk)}</span><span>{missionText(stat.value, isUk)}</span></div>)}
      </div>}
      <div className="tele3d-hint">{ui.hint}</div>
      <button type="button" className="tele3d-btn mission-model-reset" onClick={() => setResetKey(key => key + 1)}>↺ {ui.reset}</button>
    </MissionDialog>
  );
}

