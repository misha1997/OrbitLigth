import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import "../styles/telescope3d.css";

const MODEL_URL = "/parker/models/parker.glb";
const ORBIT_SPEED = 0.15; // rad/s

function Scene({ onLoaded }) {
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
  const angleRef = useRef(0);

  useEffect(() => {
    camera.position.set(2.0, 1.2, 2.0);
    camera.near = 0.01;
    camera.far = 100;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    onLoaded();
  }, [camera, onLoaded]);

  useFrame((_, delta) => {
    angleRef.current += delta * ORBIT_SPEED;
    const dist = 2.4;
    camera.position.set(
      Math.cos(angleRef.current) * dist,
      1.1,
      Math.sin(angleRef.current) * dist
    );
    camera.lookAt(0, 0, 0);
  });

  return <primitive object={scene} />;
}

export default function ParkerHeroPreview({ onOpenFullscreen }) {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="tele3d-hero-wrap">
      <Canvas camera={{ fov: 42, position: [2.0, 1.2, 2.0] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 8, 4]} intensity={2.2} />
        <directionalLight position={[-6, -3, -5]} intensity={0.6} />
        <Suspense fallback={null}>
          <Scene onLoaded={() => setLoaded(true)} />
        </Suspense>
      </Canvas>
      {!loaded && (
        <div className="tele3d-hero-loading">
          <span className="tele3d-spinner" />
        </div>
      )}
      <button
        type="button"
        className="tele3d-hero-cta"
        onClick={onOpenFullscreen}
        aria-label={t("hubble.hero.open3dLabel") || "3D"}
      >
        <span className="tele3d-hero-cta-ico">⛶</span>
        <span>{t("hubble.hero.open3d") || "3D"}</span>
      </button>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
