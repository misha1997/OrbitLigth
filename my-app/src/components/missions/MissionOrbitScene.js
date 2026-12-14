import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";

const GRID = "#48617a";

function overviewDirection(geometry, view) {
  if (view === "top") return new THREE.Vector3(0, 1, 0.001);
  const direction = new THREE.Vector3(0.24, 0.96, 0.63).normalize();
  if (!geometry.includeBody || geometry.radius < 0.4) return direction;
  const center = new THREE.Vector3(...geometry.center);
  const current = new THREE.Vector3();
  const next = new THREE.Vector3();
  const normal = new THREE.Vector3();
  for (let index = 1; index < geometry.path.length; index += 1) {
    current.set(...geometry.path[index - 1]).sub(center);
    next.set(...geometry.path[index]).sub(center);
    normal.add(current.cross(next));
  }
  if (normal.lengthSq() < 0.01) return direction;
  normal.normalize();
  if (normal.dot(direction) < 0) normal.negate();
  return direction.lerp(normal, 0.66).normalize();
}

function CameraRig({ geometry, fit, zoom, view }) {
  const controls = useRef(null);
  const { camera, size, invalidate } = useThree();
  const previousZoom = useRef(zoom);
  useLayoutEffect(() => {
    if (!controls.current || !size.width || !size.height) return;
    const aspect = size.width / size.height;
    const tilt = overviewDirection(geometry, view);
    const points = [...geometry.path, ...geometry.earth].map(position => new THREE.Vector3(...position));
    const bounds = new THREE.Box3().setFromPoints(points);
    camera.up.set(0, view === "top" ? 0 : 1, view === "top" ? -1 : 0);
    if (geometry.includeBody) {
      const center = new THREE.Vector3(...geometry.center);
      const radius = Math.max(0.16, geometry.radius);
      const right = new THREE.Vector3().crossVectors(camera.up, tilt).normalize();
      const up = new THREE.Vector3().crossVectors(tilt, right).normalize();
      for (const axis of [right, up, tilt]) {
        points.push(center.clone().addScaledVector(axis, radius), center.clone().addScaledVector(axis, -radius));
      }
      bounds.expandByPoint(center.clone().addScalar(radius));
      bounds.expandByPoint(center.clone().addScalar(-radius));
    }
    const center = bounds.getCenter(new THREE.Vector3());
    const right = new THREE.Vector3().crossVectors(camera.up, tilt).normalize();
    const up = new THREE.Vector3().crossVectors(tilt, right).normalize();
    const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = points.reduce((required, point) => {
      const relative = point.sub(center);
      const extent = Math.max(Math.abs(relative.dot(right)) / aspect, Math.abs(relative.dot(up)));
      return Math.max(required, relative.dot(tilt) + 1.21 * extent / tangent);
    }, 1.5);
    camera.position.copy(center).addScaledVector(tilt, distance);
    controls.current.target.copy(center);
    camera.updateProjectionMatrix();
    controls.current.update();
    invalidate();
  }, [camera, fit, geometry, invalidate, size.width, size.height, view]);
  useLayoutEffect(() => {
    const factor = 1.35 ** (previousZoom.current - zoom);
    previousZoom.current = zoom;
    const target = controls.current?.target;
    if (!target || factor === 1) return;
    const offset = camera.position.clone().sub(target);
    camera.position.copy(target).add(offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, 0.9, 260)));
    controls.current.update();
    invalidate();
  }, [camera, invalidate, zoom]);
  return <OrbitControls ref={controls} makeDefault enableZoom={false} enableRotate={view !== "top"} enableDamping
    minDistance={0.9} maxDistance={260} />;
}

function TexturedBody({ texture, radius, position }) {
  const map = useTexture(`/textures/${texture}.jpg`);
  return <mesh position={position}>
    <sphereGeometry args={[radius, 48, 36]} />
    {texture === "sun" ? <meshBasicMaterial map={map} /> : <meshStandardMaterial map={map} roughness={0.88} />}
  </mesh>;
}

function Guide({ radius, origin, name }) {
  const points = useMemo(() => Array.from({ length: 129 }, (_, index) => {
    const angle = index * Math.PI / 64;
    return [origin[0] + radius * Math.cos(angle), origin[1], origin[2] + radius * Math.sin(angle)];
  }), [origin, radius]);
  return <>
    <Line points={points} color={GRID} transparent opacity={0.58} lineWidth={1} />
    <Html position={points[18]} center style={{ pointerEvents: "none" }}><span className="orbit-label orbit-label-guide">{name}</span></Html>
  </>;
}

function ReferenceBody({ radius, position }) {
  return <mesh position={position}><sphereGeometry args={[radius, 36, 24]} />
    <meshStandardMaterial color="#a78c74" roughness={0.95} />
  </mesh>;
}

export default function MissionOrbitScene({ geometry, selected, accent, fit, zoom, view, lang, libration, showRange }) {
  const localIndex = Math.max(0, Math.min(selected - geometry.start, geometry.path.length - 1));
  const active = geometry.path[localIndex];
  const earth = geometry.earth[localIndex];
  const travelled = useMemo(() => geometry.path.slice(0, localIndex + 1), [geometry.path, localIndex]);
  const bodyRadius = Math.max(0.16, geometry.radius);
  return (
    <Canvas className="mission-orbit-scene" camera={{ position: [10, 20, 18], fov: 44, near: 0.015, far: 355 }} dpr={[1, 1.5]} frameloop="demand">
      <color attach="background" args={["#060d17"]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[-9, 16, 9]} intensity={2.5} />
      <Stars radius={85} depth={35} count={850} factor={2.1} saturation={0} speed={0} fade />
      <CameraRig geometry={geometry} fit={fit} zoom={zoom} view={view} />
      {geometry.guides.map(guide => <Guide key={guide.radius} radius={guide.radius * geometry.scale}
        origin={geometry.center} name={guide.label[lang]} />)}
      {geometry.includeBody && <>
        {geometry.planet.texture ? <Suspense fallback={<ReferenceBody radius={bodyRadius} position={geometry.center} />}>
          <TexturedBody texture={geometry.planet.texture} radius={bodyRadius} position={geometry.center} />
        </Suspense> : <ReferenceBody radius={bodyRadius} position={geometry.center} />}
        {geometry.planet.texture === "saturn" && <mesh position={geometry.center} rotation={[Math.PI / 2.4, 0, 0]}>
          <ringGeometry args={[bodyRadius * 1.42, bodyRadius * 2.35, 72]} />
          <meshBasicMaterial color="#b9a589" opacity={0.52} transparent side={THREE.DoubleSide} depthWrite={false} />
        </mesh>}
        <Html position={[geometry.center[0], geometry.center[1] + bodyRadius * 0.84, geometry.center[2]]} center style={{ pointerEvents: "none" }}>
          <span className="orbit-label orbit-label-body">{geometry.planet.label[lang]}</span>
        </Html>
      </>}
      {geometry.librationPoint && <>
        <mesh position={geometry.librationPoint}><sphereGeometry args={[0.16, 12, 12]} /><meshBasicMaterial color="#e7b974" /></mesh>
        <Html position={geometry.librationPoint} center style={{ pointerEvents: "none" }}><span className="orbit-label orbit-label-body">{libration}</span></Html>
      </>}
      {earth && <>
        <mesh position={earth}><sphereGeometry args={[0.16, 20, 16]} /><meshBasicMaterial color="#5ab5ed" /></mesh>
        <Html position={earth} center style={{ pointerEvents: "none" }}>
          <span className="orbit-label orbit-label-body">{lang ? "Земля" : "Earth"}</span>
        </Html>
      </>}
      <Line points={geometry.path} color="#7597ac" lineWidth={2} transparent opacity={0.62} />
      {travelled.length > 1 && <>
        <Line points={travelled} color={accent} transparent opacity={0.14} lineWidth={8} />
        <Line points={travelled} color={accent} lineWidth={2.75} />
      </>}
      {(showRange || earth) && <Line points={[earth || geometry.center, active]} color={accent} opacity={0.48} transparent dashed dashSize={0.18}
        gapSize={0.16} lineWidth={1} />}
      <Html position={active} center zIndexRange={[32, 0]} style={{ pointerEvents: "none" }}>
        <span className="orbit-probe-marker" aria-hidden="true" />
      </Html>
    </Canvas>
  );
}
